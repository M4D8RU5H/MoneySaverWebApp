import axios, { type AxiosRequestConfig, AxiosError } from 'axios';
import { toast } from 'sonner';

export const AXIOS_INSTANCE = axios.create({
  baseURL: 'https://localhost:7101',
  
  paramsSerializer: {
    serialize: (params) => {
      const searchParams = new URLSearchParams();
      
      Object.entries(params).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((v) => {
            if (v !== null && v !== undefined) {
              searchParams.append(key, v.toString());
            }
          });
        } else if (value !== null && value !== undefined) {
          searchParams.append(key, value.toString());
        }
      });
      
      return searchParams.toString();
    }
  }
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