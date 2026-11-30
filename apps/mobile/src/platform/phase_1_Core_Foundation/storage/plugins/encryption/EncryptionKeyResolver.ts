export interface EncryptionKeyResolver {
  resolve(keyReference: string): Promise<string>;
}