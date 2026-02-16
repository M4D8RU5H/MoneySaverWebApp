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

// --- LOGIKA KOLEJKI (Naprawa Race Condition) ---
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

    // 1. ODBLOKOWANIE LOGOWANIA I REJESTRACJI
    // Ignoruj błędy na endpointach auth, żeby nie zapętlić
    if (url.includes('/auth/login') || url.includes('/auth/register') || url.includes('/auth/refresh')) {
      return Promise.reject(error);
    }

    // 2. DETEKCJA MARTWEJ SESJI (Błąd "User not found")
    const errorMessage = error.response?.data?.detail || "";
    if (status === 404 && (errorMessage.includes("User") || errorMessage.includes("exist"))) {
      localStorage.clear();
      sessionStorage.clear();
      window.location.href = "/login";
      return Promise.reject(error);
    }

    // 3. OBSŁUGA REFRESH (401)
    if (status === 401 && !originalRequest._retry) {
      
      // A. JEŚLI REFRESH JUŻ TRWA -> DODAJ DO KOLEJKI
      if (isRefreshing) {
        return new Promise(function(resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
        .then(() => {
          // Kiedy refresh się uda, ponów to zapytanie
          return AXIOS_INSTANCE(originalRequest);
        })
        .catch((err) => {
          return Promise.reject(err);
        });
      }

      // B. JEŚLI JESTEŚMY PIERWSI -> ROZPOCZNIJ REFRESH
      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Wyślij TYLKO JEDEN request o refresh
        await AXIOS_INSTANCE.post('/api/auth/refresh');
        
        // Sukces: Przetwórz kolejkę oczekujących zapytań (odblokuj je)
        processQueue(null);
        
        // I ponów to zapytanie, które wywołało proces
        return AXIOS_INSTANCE(originalRequest);

      } catch (refreshError: any) {
        // Porażka: Odrzuć wszystkie oczekujące zapytania
        processQueue(refreshError, null);
        
        // --- NAPRAWA WYLOGOWYWANIA PRZY BŁĘDZIE 500 ---
        // Wyloguj TYLKO jeśli refresh token jest nieważny (401/403).
        // Jeśli to błąd serwera (500, timeout, SQL Exception), NIE wylogowuj.
        if (refreshError.response?.status === 401 || refreshError.response?.status === 403) {
            window.location.href = "/login";
        } else {
            // Opcjonalnie: Wyświetl toast z błędem technicznym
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