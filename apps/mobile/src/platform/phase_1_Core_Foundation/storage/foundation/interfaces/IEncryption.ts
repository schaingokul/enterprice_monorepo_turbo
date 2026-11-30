export type EncryptedData = Uint8Array;

export interface IEncryption {
  /**
   * Encrypt serialized data.
   */
  encrypt(value: Uint8Array): Promise<EncryptedData>;

  /**
   * Decrypt encrypted data.
   */
  decrypt(value: EncryptedData): Promise<Uint8Array>;

  /**
   * Check whether encryption is enabled.
   */
  isEnabled(): boolean;

  /**
   * Initialize the encryption service.
   */
  initialize(): Promise<void>;

  /**
   * Release encryption resources.
   */
  destroy(): Promise<void>;
}