import {
  ApiError,
  HttpClient,
  HttpRequest,
  HttpResponse,
} from '../contracts';

export class FetchHttpClient implements HttpClient {
  private readonly baseUrl: string;

  private readonly defaultTimeout: number;

  constructor(options: {
    baseUrl: string;
    defaultTimeout?: number;
  }) {
    this.baseUrl = options.baseUrl.replace(/\/$/, '');

    this.defaultTimeout = options.defaultTimeout ?? 30000;
  }

  async request<TResponse, TBody = unknown>(
    request: HttpRequest<TBody>,
  ): Promise<HttpResponse<TResponse>> {
    const url = this.buildUrl(request);

    const controller = new AbortController();

    const timeout =
      request.timeout ?? this.defaultTimeout;

    let timedOut = false;

    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeout);

    try {
      const response = await fetch(url, {
        method: request.method,
        headers: request.headers,
        body: this.buildBody(request.body),
        signal: controller.signal,
      });

      const data =
        await this.parseResponse(response);

      const headers =
        this.parseHeaders(response.headers);

      const requestId =
        response.headers.get('X-Request-ID') ??
        response.headers.get('x-request-id') ??
        undefined;

      if (!response.ok) {
        throw this.createApiError(
          response.status,
          data,
          requestId,
        );
      }

      return {
        status: response.status,
        data: data as TResponse,
        headers,
        requestId,
      };
    } catch (error) {
      /*
       * Important:
       * Do not use DOMException here.
       *
       * React Native does not necessarily expose
       * DOMException as a TypeScript global.
       */
      if (timedOut) {
        throw new ApiError({
          message: 'Request timed out',
          type: 'TIMEOUT',
        });
      }

      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError({
        message:
          error instanceof Error
            ? error.message
            : 'Network request failed',

        type: 'NETWORK',
      });
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private buildUrl<TBody>(
    request: HttpRequest<TBody>,
  ): string {
    const path = request.url.startsWith('/')
      ? request.url
      : `/${request.url}`;

    const url = `${this.baseUrl}${path}`;

    if (!request.query) {
      return url;
    }

    const searchParams =
      new URLSearchParams();

    Object.entries(request.query).forEach(
      ([key, value]) => {
        if (
          value !== null &&
          value !== undefined
        ) {
          searchParams.append(
            key,
            String(value),
          );
        }
      },
    );

    const queryString =
      searchParams.toString();

    return queryString
      ? `${url}?${queryString}`
      : url;
  }

  private buildBody<TBody>(
    body: TBody | undefined,
  ): BodyInit_ | undefined {
    if (
      body === undefined ||
      body === null
    ) {
      return undefined;
    }

    if (
      typeof body === 'string' ||
      body instanceof FormData
    ) {
      return body;
    }

    return JSON.stringify(body);
  }

  private async parseResponse(
    response: Response,
  ): Promise<unknown> {
    const contentType =
      response.headers.get(
        'content-type',
      ) ?? '';

    if (
      contentType.includes(
        'application/json',
      )
    ) {
      return response.json();
    }

    const text =
      await response.text();

    return text || null;
  }

  private parseHeaders(
    headers: Headers,
  ): Record<string, string> {
    const result: Record<
      string,
      string
    > = {};

    headers.forEach(
      (value, key) => {
        result[key] = value;
      },
    );

    return result;
  }

  private createApiError(
    status: number,
    data: unknown,
    requestId?: string,
  ): ApiError {
    let type: ApiError['type'] =
      'UNKNOWN';

    if (status === 401) {
      type = 'AUTHENTICATION';
    } else if (status === 403) {
      type = 'AUTHORIZATION';
    } else if (status === 404) {
      type = 'NOT_FOUND';
    } else if (status === 409) {
      type = 'CONFLICT';
    } else if (
      status >= 400 &&
      status < 500
    ) {
      type = 'VALIDATION';
    } else if (status >= 500) {
      type = 'SERVER';
    }

    const message =
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof data.message === 'string'
        ? data.message
        : `Request failed with status ${status}`;

    return new ApiError({
      message,
      type,
      status,
      requestId,
      details:
        typeof data === 'object' &&
        data !== null
          ? (data as Record<
              string,
              unknown
            >)
          : undefined,
    });
  }
}