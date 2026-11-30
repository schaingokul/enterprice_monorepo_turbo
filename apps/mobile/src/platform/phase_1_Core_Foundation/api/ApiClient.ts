import {
  ApiError,
  AuthProvider,
  HttpClient,
  HttpRequest,
  HttpResponse,
  Logger,
  NetworkMonitor,
  RequestInterceptor,
  ResponseInterceptor,
  RetryPolicy,
} from './contracts';

export interface ApiClientOptions {
  httpClient: HttpClient;

  retryPolicy: RetryPolicy;

  networkMonitor: NetworkMonitor;

  requestInterceptors?: RequestInterceptor[];

  responseInterceptors?: ResponseInterceptor[];

  logger?: Logger;

  authProvider?: AuthProvider;
}

export class ApiClient {
  private readonly httpClient: HttpClient;

  private readonly retryPolicy: RetryPolicy;

  private readonly networkMonitor: NetworkMonitor;

  private readonly requestInterceptors: RequestInterceptor[];

  private readonly responseInterceptors: ResponseInterceptor[];

  private readonly logger?: Logger;

  constructor(options: ApiClientOptions) {
    this.httpClient = options.httpClient;

    this.retryPolicy = options.retryPolicy;

    this.networkMonitor = options.networkMonitor;

    this.requestInterceptors =
      options.requestInterceptors ?? [];

    this.responseInterceptors =
      options.responseInterceptors ?? [];

    this.logger = options.logger;
  }

  async request<
    TResponse,
    TBody = unknown,
  >(
    request: HttpRequest<TBody>,
  ): Promise<HttpResponse<TResponse>> {
    const preparedRequest =
      await this.applyRequestInterceptors(request);

    await this.ensureNetwork();

    let attempt = 0;

    while (true) {
      try {
        const response =
          await this.httpClient.request<
            TResponse,
            TBody
          >(preparedRequest);

        const finalResponse =
          await this.applyResponseInterceptors(
            response,
          );

        this.logger?.debug(
          `[API] Request successful: ${preparedRequest.method} ${preparedRequest.url}`,
        );

        return finalResponse;
      } catch (error) {
        const apiError = this.normalizeError(error);

        const shouldRetry =
          this.retryPolicy.shouldRetry({
            attempt,
            error: apiError,
            request: preparedRequest,
          });

        if (!shouldRetry) {
          this.logger?.error(
            `[API] Request failed: ${preparedRequest.method} ${preparedRequest.url}`,
            apiError,
          );

          throw apiError;
        }

        const delay =
          this.retryPolicy.getDelay({
            attempt,
            error: apiError,
            request: preparedRequest,
          });

        this.logger?.warn(
          `[API] Retrying request. Attempt ${attempt + 1}`,
          {
            url: preparedRequest.url,
            delay,
            error: apiError,
          },
        );

        await this.delay(delay);

        attempt++;
      }
    }
  }

  async get<TResponse>(
    url: string,
    options?: Omit<
      HttpRequest,
      'method' | 'url'
    >,
  ): Promise<HttpResponse<TResponse>> {
    return this.request<TResponse>({
      ...options,

      method: 'GET',

      url,
    });
  }

  async post<
    TResponse,
    TBody = unknown,
  >(
    url: string,
    body?: TBody,
    options?: Omit<
      HttpRequest<TBody>,
      'method' | 'url' | 'body'
    >,
  ): Promise<HttpResponse<TResponse>> {
    return this.request<TResponse, TBody>({
      ...options,

      method: 'POST',

      url,

      body,
    });
  }

  async put<
    TResponse,
    TBody = unknown,
  >(
    url: string,
    body?: TBody,
    options?: Omit<
      HttpRequest<TBody>,
      'method' | 'url' | 'body'
    >,
  ): Promise<HttpResponse<TResponse>> {
    return this.request<TResponse, TBody>({
      ...options,

      method: 'PUT',

      url,

      body,
    });
  }

  async patch<
    TResponse,
    TBody = unknown,
  >(
    url: string,
    body?: TBody,
    options?: Omit<
      HttpRequest<TBody>,
      'method' | 'url' | 'body'
    >,
  ): Promise<HttpResponse<TResponse>> {
    return this.request<TResponse, TBody>({
      ...options,

      method: 'PATCH',

      url,

      body,
    });
  }

  async delete<TResponse>(
    url: string,
    options?: Omit<
      HttpRequest,
      'method' | 'url'
    >,
  ): Promise<HttpResponse<TResponse>> {
    return this.request<TResponse>({
      ...options,

      method: 'DELETE',

      url,
    });
  }

  private async applyRequestInterceptors<TBody>(
    request: HttpRequest<TBody>,
  ): Promise<HttpRequest<TBody>> {
    let result = request;

    for (const interceptor of this.requestInterceptors) {
      result =
        await interceptor.onRequest(result);
    }

    return result;
  }

  private async applyResponseInterceptors<TData>(
    response: HttpResponse<TData>,
  ): Promise<HttpResponse<TData>> {
    let result = response;

    for (const interceptor of this.responseInterceptors) {
      result =
        await interceptor.onResponse(result);
    }

    return result;
  }

  private async ensureNetwork(): Promise<void> {
    if (!this.networkMonitor.isConnected()) {
      await this.networkMonitor.waitUntilConnected();
    }
  }

  private normalizeError(
    error: unknown,
  ): ApiError {
    if (error instanceof ApiError) {
      return error;
    }

    return new ApiError({
      message:
        error instanceof Error
          ? error.message
          : 'Unknown API error',

      type: 'UNKNOWN',
    });
  }

  private async delay(
    milliseconds: number,
  ): Promise<void> {
    if (milliseconds <= 0) {
      return;
    }

    await new Promise<void>((resolve) => {
      setTimeout(resolve, milliseconds);
    });
  }
}