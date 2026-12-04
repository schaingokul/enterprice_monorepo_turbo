
export type ModalErrorCode =
  | 'MODAL_NOT_FOUND'
  | 'MODAL_ALREADY_OPEN'
  | 'MODAL_NOT_OPEN'
  | 'MODAL_REGISTRATION_FAILED'
  | 'MODAL_PRESENTATION_FAILED'
  | 'MODAL_DISMISSAL_FAILED'
  | 'MODAL_CONFIGURATION_INVALID'
  | 'MODAL_STACK_LIMIT_REACHED'
  | 'MODAL_OPERATION_FAILED';

export interface ModalErrorDetails {
  readonly modalId?: string;
  readonly componentKey?: string;
  readonly operation?: string;
  readonly cause?: unknown;
  readonly metadata?: Readonly<Record<string, unknown>>;
}

export class ModalError extends Error {
  readonly code: ModalErrorCode;
  readonly details?: ModalErrorDetails;

  constructor(
    message: string,
    code: ModalErrorCode,
    details?: ModalErrorDetails,
  ) {
    super(message);

    this.name = 'ModalError';
    this.code = code;
    this.details = details;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}


// Usage example
// import { ModalError } from './errors';

// try {
//   await modalEngine.open(request);
// } catch (error) {
//   if (error instanceof ModalError) {
//     console.log(error.code);
//     console.log(error.details);
//   }
// }