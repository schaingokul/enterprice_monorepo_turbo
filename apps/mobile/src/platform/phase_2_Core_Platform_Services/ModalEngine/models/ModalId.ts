
declare const modalIdBrand: unique symbol;

export type ModalId = string & {
  readonly [modalIdBrand]: true;
};

/**
 * Creates a validated ModalId.
 */
export function createModalId(value: string): ModalId {
  const normalizedValue = value.trim();

  if (!normalizedValue) {
    throw new Error(
      '[ModalId] Modal ID cannot be empty.',
    );
  }

  return normalizedValue as ModalId;
}

// Usage:
// import { createModalId } from './ModalId';

// const modalId = createModalId('leave-request');