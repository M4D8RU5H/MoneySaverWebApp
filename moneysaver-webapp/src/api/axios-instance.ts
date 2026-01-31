// src/api/axios-instance.ts
import axios, { type AxiosRequestConfig, AxiosError } from 'axios';

// 1. Definicja instancji
export const AXIOS_INSTANCE = axios.create({ 
  baseURL: 'https://localhost:7101' 
});

// 2. TUTAJ DODAJESZ INTERCEPTOR
// Reaguje on na każdą odpowiedź z serwera
AXIOS_INSTANCE.interceptors.response.use(
  (response) => response,
  (error) => {
    // Jeśli serwer zwróci 401 (Unauthorized), sesja wygasła
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      // Przekierowanie "twarde" działa najlepiej w interceptorach poza Reactem
      window.location.href = '/login'; 
    }
    return Promise.reject(error);
  }
);

// 3. Funkcja mutatora dla Orvala
export const axiosInstance = <T>(
  config: AxiosRequestConfig,
  options?: AxiosRequestConfig
): Promise<T> => {
  const token = localStorage.getItem('token');

  return AXIOS_INSTANCE({
    ...config,
    ...options,
    headers: {
      ...config.headers,  
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  }).then(({ data }) => data);
};

export type ErrorType<Error> = AxiosError<Error>;