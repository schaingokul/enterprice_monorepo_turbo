
export interface ApiRetryConfiguration {
  enabled: boolean;
  maxRetries: number;
  retryDelayMs: number;
  maxRetryDelayMs: number;
}

export interface ApiConfiguration {
  baseUrl: string;
  timeoutMs: number;
  retry: ApiRetryConfiguration;
}