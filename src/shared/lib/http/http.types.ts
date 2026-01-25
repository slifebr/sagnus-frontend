export type TokenProvider = () => string | null;

export type HttpClientConfig = {
  baseURL: string;
  timeoutMs?: number;
  getAccessToken?: TokenProvider;
  onUnauthorized?: () => void;
};
