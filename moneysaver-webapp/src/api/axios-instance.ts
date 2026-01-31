import axios, { type AxiosRequestConfig, AxiosError } from 'axios';
import { toast } from 'sonner'; 

export const AXIOS_INSTANCE = axios.create({ 
  baseURL: 'https://localhost:7101' 
});

AXIOS_INSTANCE.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = error.config?.url?.includes('/auth/login');
    const status = error.response?.status;

    if (status === 401 && !isLoginRequest) {
      localStorage.removeItem('token');
      window.location.href = '/login'; 
      return Promise.reject(error);
    }

    // Global error handlig for 500 and 403 error codes
    if (!isLoginRequest) {
      if (status >= 500) {
        toast.error('Błąd serwera. Spróbuj ponownie później.');
      } else if (status === 403) {
        toast.error('Brak uprawnień do wykonania tej akcji.');
      }
    }

    return Promise.reject(error);
  }
);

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