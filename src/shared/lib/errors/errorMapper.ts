import type { AxiosError } from 'axios';
import { AppError } from './AppError';

function extractRequestId(headers: unknown): string | undefined {
  const h = headers as Record<string, string | undefined> | undefined;
  return h?.['x-request-id'] ?? h?.['X-Request-Id'];
}

export function mapAxiosError(err: unknown): AppError {
  // AxiosError tem isAxiosError = true
  const ax = err as AxiosError<any>;

  // Sem response = falha de rede / timeout / CORS etc.
  if (!ax?.response) {
    const msg =
      ax?.code === 'ECONNABORTED'
        ? 'Tempo limite de conexão. Tente novamente.'
        : 'Falha de rede. Verifique sua conexão.';
    return new AppError({
      kind: 'NETWORK',
      message: msg,
      details: { code: ax?.code, message: ax?.message },
      cause: err,
    });
  }

  const status = ax.response.status;
  const requestId = extractRequestId(ax.response.headers);

  // Tente ler padrão típico de erro de API (ajustaremos quando backend definir)
  const data = ax.response.data as any;
  const backendCode: string | undefined = data?.code ?? data?.errorCode;
  const backendMessage: string | undefined = data?.message ?? data?.error?.message;

  // Validação (ex: 400/422)
  const violations =
    Array.isArray(data?.violations)
      ? data.violations
          .filter((v: any) => v?.field && v?.message)
          .map((v: any) => ({ field: String(v.field), message: String(v.message) }))
      : undefined;

  if (status === 401 || status === 403) {
    return new AppError({
      kind: 'AUTH',
      message: 'Sua sessão expirou ou você não tem permissão.',
      status,
      code: backendCode,
      requestId,
      details: data,
      cause: err,
    });
  }

  if (status === 404) {
    return new AppError({
      kind: 'NOT_FOUND',
      message: 'Recurso não encontrado.',
      status,
      code: backendCode,
      requestId,
      details: data,
      cause: err,
    });
  }

  if (status === 409) {
    return new AppError({
      kind: 'CONFLICT',
      message: backendMessage ?? 'Conflito ao processar a operação.',
      status,
      code: backendCode,
      requestId,
      details: data,
      cause: err,
    });
  }

  if (status === 400 || status === 422) {
    return new AppError({
      kind: 'VALIDATION',
      message: backendMessage ?? 'Existem campos inválidos. Verifique e tente novamente.',
      status,
      code: backendCode,
      requestId,
      violations,
      details: data,
      cause: err,
    });
  }

  if (status >= 500) {
    return new AppError({
      kind: 'SERVER',
      message: 'Erro no servidor. Tente novamente mais tarde.',
      status,
      code: backendCode,
      requestId,
      details: data,
      cause: err,
    });
  }

  return new AppError({
    kind: 'UNKNOWN',
    message: backendMessage ?? 'Erro inesperado.',
    status,
    code: backendCode,
    requestId,
    details: data,
    cause: err,
  });
}
