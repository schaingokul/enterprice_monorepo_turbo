
import type {
  StorageKey,
  StorageValue,
} from '../types';

/**
 * Individual validation issue.
 */
export interface ValidationIssue {
  readonly code: string;
  readonly message: string;
}

/**
 * Validation result.
 */
export interface ValidationResult {
  readonly valid: boolean;
  readonly errors: readonly ValidationIssue[];
}

/**
 * Storage validator contract.
 */
export interface IValidator {
  /**
   * Validate a storage key.
   */
  validateKey(key: StorageKey): ValidationResult;

  /**
   * Validate a storage value.
   */
  validateValue<T extends StorageValue>(
    value: T,
  ): ValidationResult;

  /**
   * Validate a key-value pair.
   */
  validate<T extends StorageValue>(
    key: StorageKey,
    value: T,
  ): ValidationResult;
}
