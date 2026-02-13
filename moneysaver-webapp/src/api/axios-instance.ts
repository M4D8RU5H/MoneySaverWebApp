import axios, { type AxiosRequestConfig, AxiosError } from 'axios';
import { toast } from 'sonner';

export const AXIOS_INSTANCE = axios.create({
  baseURL: 'https://localhost:7101',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  paramsSerializer: {
    serialize: (params) => {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((v) => {
            if (v !== null && v !== undefined) searchParams.append(key, v.toString());
          });
        } else if (value !== null && value !== undefined) {
          searchParams.append(key, value.toString());
        }
      });
      return searchParams.toString();
    }
  }
});

let isRefreshing = false;
let failedQueue: RetryQueueItem[] = [];

interface RetryQueueItem {
  resolve: (value?: any) => void;
  reject: (error?: any) => void;
}

const processQueue = (error: any) => {
  failedQueue.forEach((prom) => error ? prom.reject(error) : prom.resolve());
  failedQueue = [];
};

AXIOS_INSTANCE.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<any>) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
    const status = error.response?.status;
    const url = originalRequest.url || "";

    // 1. ODBLOKOWANIE LOGOWANIA I REJESTRACJI
    // Jeśli błąd występuje podczas logowania, odświeżania lub rejestracji - nie rób redirectu!
    if (url.includes('/auth/login') || url.includes('/auth/register') || url.includes('/auth/refresh')) {
      return Promise.reject(error);
    }

    // 2. DETEKCJA MARTWEJ SESJI (Błąd "User not found")
    const errorMessage = error.response?.data?.detail || "";
    if (status === 404 && (errorMessage.includes("User") || errorMessage.includes("exist"))) {
      // Jeśli jesteśmy tutaj, to znaczy że mamy ciacho, ale user w bazie zniknął
      localStorage.clear();
      sessionStorage.clear();
      
      // WYMUSZAMY REFRESH - to pomoże przeglądarce "zauważyć" usunięcie ciasteczek z backendu
      window.location.href = "/login";
      return Promise.reject(error);
    }

    // 3. OBSŁUGA REFRESH (401)
    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      if (isRefreshing) {
         // ... (reszta Twojej logiki kolejkowania)
      }
      
      isRefreshing = true;
      try {
        await AXIOS_INSTANCE.post('/api/auth/refresh');
        return AXIOS_INSTANCE(originalRequest);
      } catch (refreshError) {
        window.location.href = "/login";
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export const axiosInstance = <T>(
  config: AxiosRequestConfig,
  options?: AxiosRequestConfig
): Promise<T> => {
  return AXIOS_INSTANCE({
    ...config,
    ...options,
    headers: { ...config.headers, ...options?.headers },
  }).then(({ data }) => data);
};

export type ErrorType<Error> = AxiosError<Error>;