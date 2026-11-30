import { HttpResponse } from './HttpResponse';

export interface ResponseInterceptor {
  onResponse<TData>(
    response: HttpResponse<TData>,
  ): Promise<HttpResponse<TData>>;
}