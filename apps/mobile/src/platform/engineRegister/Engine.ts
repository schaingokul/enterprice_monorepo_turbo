export interface Engine {
  readonly name: string;

  initialize?(): void | Promise<void>;

  dispose?(): void | Promise<void>;
}