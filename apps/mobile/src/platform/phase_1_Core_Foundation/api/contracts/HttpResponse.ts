export interface HttpResponse<TData = unknown> {
  status: number;

  data: TData;

  headers: Record<string, string>;

  requestId?: string;
}