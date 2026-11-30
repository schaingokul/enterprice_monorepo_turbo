export interface ICipherProvider {
  encrypt(
    key: Uint8Array,
    data: Uint8Array,
    iv: Uint8Array,
    aad?: Uint8Array
  ): Promise<{
    ciphertext: Uint8Array;
    authTag: Uint8Array;
  }>;

  decrypt(
    key: Uint8Array,
    ciphertext: Uint8Array,
    iv: Uint8Array,
    authTag: Uint8Array,
    aad?: Uint8Array
  ): Promise<Uint8Array>;
}