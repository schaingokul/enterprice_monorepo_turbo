export interface AuthProvider {
  getAccessToken(): Promise<string | null>;

  refreshAccessToken(): Promise<string | null>;

  clearAuthentication(): Promise<void>;
}