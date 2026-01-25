import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';
import type { HttpClientConfig } from './http.types';
import { installInterceptors } from './interceptors';

export type HttpClient = {
  get<T>(url: string, config?: AxiosRequestConfig): Promise<T>;
  post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>;
  put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>;
  patch<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T>;
  delete<T>(url: string, config?: AxiosRequestConfig): Promise<T>;
  raw: AxiosInstance; // opcional: escape hatch (evitar usar nas features)
};

export function createHttpClient(cfg: HttpClientConfig): HttpClient {
  const instance = axios.create({
    baseURL: cfg.baseURL,
    timeout: cfg.timeoutMs ?? 25_000,
    withCredentials: false, // ajustar se usar cookies/samesite
  });

  installInterceptors({
    axios: instance,
    getAccessToken: cfg.getAccessToken,
    onUnauthorized: cfg.onUnauthorized,
  });

  return {
    raw: instance,
    async get<T>(url, config) {
      const res = await instance.get<T>(url, config);
      return res.data;
    },
    async post<T>(url, data, config) {
      const res = await instance.post<T>(url, data, config);
      return res.data;
    },
    async put<T>(url, data, config) {
      const res = await instance.put<T>(url, data, config);
      return res.data;
    },
    async patch<T>(url, data, config) {
      const res = await instance.patch<T>(url, data, config);
      return res.data;
    },
    async delete<T>(url, config) {
      const res = await instance.delete<T>(url, config);
      return res.data;
    },
  };
}
