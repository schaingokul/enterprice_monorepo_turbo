export type DependencyErrorType =
  | 'NOT_FOUND'
  | 'ALREADY_REGISTERED'
  | 'INVALID_KEY';


export interface DependencyErrorOptions {
  message: string;
  type: DependencyErrorType;
}

export class DependencyError extends Error {
  readonly type: DependencyErrorType;

  constructor(options: DependencyErrorOptions) {
    super(options.message);

    this.name = 'DependencyError';

    this.type = options.type;

    // Helps preserve instanceof behaviour on older
    // JavaScript targets when extending built-in classes.
    Object.setPrototypeOf(this, new.target.prototype);

  }
}