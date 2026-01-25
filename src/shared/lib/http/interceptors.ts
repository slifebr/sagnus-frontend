// src/shared/lib/http/interceptors.ts
import type { AxiosInstance } from 'axios';
import { mapAxiosError } from '@/shared/lib/errors/errorMapper';

function createRequestId(): string {
  // Ajuste 2 (opcional): fallback simples para ambientes sem crypto.randomUUID()
  // Se você tiver certeza do target (Chrome/Edge modernos), pode deixar só o randomUUID.
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function installInterceptors(params: {
  axios: AxiosInstance;
  getAccessToken?: () => string | null;
  onUnauthorized?: () => void;
}) {
  const { axios, getAccessToken, onUnauthorized } = params;

  // Ajuste 3: evita loop/chamadas repetidas do onUnauthorized em cascata
  let handlingUnauthorized = false;

  axios.interceptors.request.use((config) => {
    const requestId = createRequestId();

    config.headers = config.headers ?? {};
    config.headers['X-Request-Id'] = requestId;
    config.headers['Accept'] = 'application/json';

    // Ajuste 1 (recomendado): não forçar JSON se for FormData (upload/multipart),
    // e não sobrescrever se já tiver Content-Type definido.
    const hasContentType =
      typeof (config.headers as any)['Content-Type'] !== 'undefined' ||
      typeof (config.headers as any)['content-type'] !== 'undefined';

    const isFormData =
      typeof FormData !== 'undefined' && config.data instanceof FormData;

    if (config.data != null && !isFormData && !hasContentType) {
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
        // Ajuste 3: só dispara uma vez até você resetar o estado (geralmente no logout)
        if (!handlingUnauthorized) {
          handlingUnauthorized = true;
          try {
            onUnauthorized?.();
          } finally {
            // Observação importante:
            // Em alguns fluxos você pode querer NÃO resetar aqui, para impedir qualquer
            // outra tentativa até o usuário realmente relogar.
            //
            // Se preferir resetar depois (ex: após logout completo), remova esta linha
            // e resete via API (ex: exportar um resetHandlingUnauthorized()).
            //
            // Para ERP, o mais seguro é manter TRUE até o logout/reload:
            // handlingUnauthorized = true (e não voltar para false automaticamente).
          }
        }
      }

      return Promise.reject(appError);
    }
  );
}
