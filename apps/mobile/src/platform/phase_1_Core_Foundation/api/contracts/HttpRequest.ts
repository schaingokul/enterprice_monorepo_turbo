export type HttpMethod =
  | 'GET'
  | 'POST'
  | 'PUT'
  | 'PATCH'
  | 'DELETE';

export type QueryValue =
  | string
  | number
  | boolean
  | null
  | undefined;

export interface HttpRequest<TBody = unknown> {
  method: HttpMethod;

  url: string;

  headers?: Record<string, string>;

  query?: Record<string, QueryValue>;

  body?: TBody;

  timeout?: number;
}