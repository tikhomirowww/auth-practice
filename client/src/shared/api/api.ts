import axios, { type AxiosRequestConfig } from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (error: any) => void;
}> = [];

const processQueue = (error: any, tokenAvailable = false) => {
  failedQueue.forEach((p) => {
    if (error) p.reject(error);
    else p.resolve(tokenAvailable);
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (
    error: any & { config: AxiosRequestConfig & { _retry?: boolean } }
  ) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue the request while refresh is in progress
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => api(originalRequest));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await api.get("/auth/refresh-tokens", { withCredentials: true });
        isRefreshing = false;
        processQueue(null, true);
        return api(originalRequest);
      } catch (refreshError) {
        isRefreshing = false;
        processQueue(refreshError, false);
        // Redirect to login or reject
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
