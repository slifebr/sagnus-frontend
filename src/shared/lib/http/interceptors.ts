import type { AxiosInstance } from 'axios';
import { mapAxiosError } from '@/shared/lib/errors/errorMapper';

function createRequestId(): string {
  // simples e suficiente p/ correlation no começo
  return crypto.randomUUID();
}

export function installInterceptors(params: {
  axios: AxiosInstance;
  getAccessToken?: () => string | null;
  onUnauthorized?: () => void;
}) {
  const { axios, getAccessToken, onUnauthorized } = params;

  axios.interceptors.request.use((config) => {
    const requestId = createRequestId();

    config.headers = config.headers ?? {};
    config.headers['X-Request-Id'] = requestId;
    config.headers['Accept'] = 'application/json';

    // Somente setar Content-Type quando enviar body (axios já faz muitas vezes)
    // mas manter explícito não atrapalha
    if (config.data != null) {
      config.headers['Content-Type'] = 'application/json';
    }

    const token = getAccessToken?.();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
  });

  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      const appError = mapAxiosError(error);
      if (appError.kind === 'AUTH') {
        onUnauthorized?.();
      }
      return Promise.reject(appError);
    }
  );
}
