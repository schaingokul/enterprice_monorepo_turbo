export interface Event<TPayload = unknown> {
  readonly type: string;

  readonly payload: TPayload;
}