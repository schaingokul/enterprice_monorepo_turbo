import {
  HttpRequest,
  RequestInterceptor,
} from '../contracts';

export class RequestIdInterceptor
  implements RequestInterceptor
{
  async onRequest<TBody>(
    request: HttpRequest<TBody>,
  ): Promise<HttpRequest<TBody>> {
    const requestId = this.generateRequestId();

    return {
      ...request,

      headers: {
        ...request.headers,

        'X-Request-ID': requestId,
      },
    };
  }

  private generateRequestId(): string {
    const timestamp = Date.now().toString(36);

    const random = Math.random()
      .toString(36)
      .substring(2, 10);

    return `${timestamp}-${random}`;
  }
}