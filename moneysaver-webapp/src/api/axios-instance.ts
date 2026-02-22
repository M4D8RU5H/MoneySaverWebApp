import axios, { type AxiosRequestConfig, AxiosError } from 'axios';
import { toast } from 'sonner';

// prioritize docker environment variable, fallback to local https
const API_URL = import.meta.env.VITE_API_URL || 'https://localhost:7101';

export const AXIOS_INSTANCE = axios.create({
  baseURL: API_URL,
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
let failedQueue: any[] = [];

const processQueue = (error: any, token: any = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  
  failedQueue = [];
};

AXIOS_INSTANCE.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<any>) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
    const status = error.response?.status;
    const url = originalRequest.url || "";

    if (url.includes('/auth/login') || url.includes('/auth/register') || url.includes('/auth/refresh')) {
      return Promise.reject(error);
    }

    const errorMessage = error.response?.data?.detail || "";
    if (status === 404 && (errorMessage.includes("User") || errorMessage.includes("exist"))) {
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "/login";
      return Promise.reject(error);
    }

    if (status === 401 && !originalRequest._retry) {
      
      if (isRefreshing) {
        return new Promise(function(resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
        .then(() => {
          return AXIOS_INSTANCE(originalRequest);
        })
        .catch((err) => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await AXIOS_INSTANCE.post('/api/auth/refresh');
        
        processQueue(null);
        
        return AXIOS_INSTANCE(originalRequest);

      } catch (refreshError: any) {

        processQueue(refreshError, null);
        
        if (refreshError.response?.status === 401 || refreshError.response?.status === 403) {
            window.location.href = "/login";
        } else {
            toast.error("Wystąpił błąd odświeżania sesji. Spróbuj odświeżyć stronę.");
        }
        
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