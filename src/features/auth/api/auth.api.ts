import { http } from '@/app/providers/http';

export type LoginRequest = { username: string; password: string };
export type LoginResponse = { accessToken: string; user: { id: string; name: string } };

export async function login(req: LoginRequest): Promise<LoginResponse> {
  return http.post<LoginResponse>('/auth/login', req);
}
