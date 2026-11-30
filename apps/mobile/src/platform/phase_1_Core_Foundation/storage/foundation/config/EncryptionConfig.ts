
import type { StorageNamespace } from '../types';

/**
 * Supported encryption algorithms.
 */
export type EncryptionAlgorithm = 'AES-256-GCM';

/**
 * Encryption plugin configuration.
 */
export interface EncryptionConfig {
  /**
   * Enable the encryption layer.
   */
  readonly enabled: boolean;

  /**
   * Encryption algorithm.
   */
  readonly algorithm?: EncryptionAlgorithm;

  /**
   * Identifier or alias of the encryption key.
   * This is not the actual encryption key.
   */
  readonly keyId?: string;

  /**
   * Automatically rotate encryption keys.
   */
  readonly autoRotate?: boolean;

  /**
   * Key rotation interval in milliseconds.
   */
  readonly rotationInterval?: number;

  /**
   * Encrypt storage metadata when supported.
   */
  readonly encryptMetadata?: boolean;

  /**
   * Namespaces for which encryption is enabled.
   *
   * When omitted, encryption applies to all namespaces.
   */
  readonly namespaces?: readonly StorageNamespace[];

  /**
   * Reserved for an explicit binary encryption policy.
   * Normally all serialized payloads should be encrypted.
   */
  readonly encryptBinary?: boolean;
}
