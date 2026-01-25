import { http } from '@/app/providers/http' // Ajuste: path correto para o provider
import { API_ENDPOINTS } from '@/shared/lib/http/endpoints'
import type { User } from '../store/auth.types'

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user: User
}

export const authApi = {
  login: async (credentials: LoginRequest) => {
    return http.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials)
  },

  logout: async () => {
    return http.post<void>(API_ENDPOINTS.AUTH.LOGOUT)
  },

  refreshToken: async () => {
    return http.post<{ token: string }>(API_ENDPOINTS.AUTH.REFRESH)
  }
}
