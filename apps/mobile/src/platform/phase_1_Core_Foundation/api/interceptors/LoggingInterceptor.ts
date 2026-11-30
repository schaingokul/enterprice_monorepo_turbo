import {
  HttpRequest,
  Logger,
  RequestInterceptor,
} from '../contracts';

export class LoggingInterceptor
  implements RequestInterceptor
{
  constructor(
    private readonly logger: Logger,
  ) {}

  async onRequest<TBody>(
    request: HttpRequest<TBody>,
  ): Promise<HttpRequest<TBody>> {
    this.logger.debug(
      `[API] ${request.method} ${request.url}`,
      {
        method: request.method,
        url: request.url,
        query: request.query,
      },
    );

    return request;
  }
}