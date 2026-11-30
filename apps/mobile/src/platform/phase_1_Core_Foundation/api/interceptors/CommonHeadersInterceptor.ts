import {
  HttpRequest,
  RequestInterceptor,
} from '../contracts';

export interface CommonHeaders {
  headers: Record<string, string>;
}

export class CommonHeadersInterceptor
  implements RequestInterceptor
{
  constructor(
    private readonly commonHeaders: CommonHeaders,
  ) {}

  async onRequest<TBody>(
    request: HttpRequest<TBody>,
  ): Promise<HttpRequest<TBody>> {
    return {
      ...request,

      headers: {
        ...this.commonHeaders.headers,
        ...request.headers,
      },
    };
  }
}