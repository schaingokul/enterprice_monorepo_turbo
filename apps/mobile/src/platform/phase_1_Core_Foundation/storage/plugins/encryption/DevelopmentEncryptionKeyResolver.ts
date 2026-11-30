import type { EncryptionKeyResolver } from './EncryptionKeyResolver';

export class DevelopmentEncryptionKeyResolver
  implements EncryptionKeyResolver
{
  constructor(
    private readonly keys: Readonly<Record<string, string>>,
  ) {}

  async resolve(keyReference: string): Promise<string> {
    const key = this.keys[keyReference];

    if (!key || !key.trim()) {
      throw new Error(
        `Encryption key "${keyReference}" is not configured.`,
      );
    }

    return key;
  }
}