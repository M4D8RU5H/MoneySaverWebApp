import axios, { type AxiosRequestConfig, AxiosError } from 'axios';

export const AXIOS_INSTANCE = axios.create({ 
  baseURL: 'https://localhost:7101' 
});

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
      Authorization: token ? `Bearer ${token}` : '',
      ...options?.headers,
    },
  }).then(({ data }) => data);
};

// Opcjonalnie typ błędu dla Twoich hooków
export type ErrorType<Error> = AxiosError<Error>;