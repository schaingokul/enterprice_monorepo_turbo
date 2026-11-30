import { HttpRequest } from './HttpRequest';

export interface RequestInterceptor {
  onRequest<TBody>(
    request: HttpRequest<TBody>,
  ): Promise<HttpRequest<TBody>>;
}