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

// Refresh state & queue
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

// Response interceptor
AXIOS_INSTANCE.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // Avoid loops on auth endpoints
    if (originalRequest.url?.includes('/auth/login') || originalRequest.url?.includes('/auth/refresh')) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      // Handle concurrent 401s
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => AXIOS_INSTANCE(originalRequest))
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Silent refresh call
        await AXIOS_INSTANCE.post('/api/auth/refresh');
        processQueue(null);
        return AXIOS_INSTANCE(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Global error notifications
    const status = error.response?.status;
    const isAuthPath = originalRequest?.url?.includes('/auth/');

    if (!isAuthPath) {
      if (status >= 500) toast.error('Server error. Try again later.');
      else if (status === 403) toast.error('Access denied.');
    }

    return Promise.reject(error);
  }
);

// Orval wrapper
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