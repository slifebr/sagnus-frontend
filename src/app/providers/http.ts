import { createHttpClient } from '@/shared/lib/http';
import { authSelectors } from '@/features/auth/store/auth.store';

export const http = createHttpClient({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  getAccessToken: authSelectors.getAccessToken,
  onUnauthorized: () => {
    // importante: não chamar navegação aqui (infra não navega)
    authSelectors.logout();
  },
});
