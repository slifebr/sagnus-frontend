import { createHttpClient } from '@/shared/lib/http';

export const http = createHttpClient({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  // Sprint 0.6 vai injetar getAccessToken e onUnauthorized
});
