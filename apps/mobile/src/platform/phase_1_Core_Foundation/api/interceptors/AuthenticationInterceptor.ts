import {
  AuthProvider,
  HttpRequest,
  RequestInterceptor,
} from '../contracts';

export class AuthenticationInterceptor
  implements RequestInterceptor
{
  constructor(
    private readonly authProvider: AuthProvider,
  ) {}

  async onRequest<TBody>(
    request: HttpRequest<TBody>,
  ): Promise<HttpRequest<TBody>> {
    const token =
      await this.authProvider.getAccessToken();

    if (!token) {
      return request;
    }

    return {
      ...request,

      headers: {
        ...request.headers,

        Authorization: `Bearer ${token}`,
      },
    };
  }
}