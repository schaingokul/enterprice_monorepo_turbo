
import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
  pbkdf2Sync,
} from 'react-native-quick-crypto';

import { Buffer } from '@craftzdog/react-native-buffer';

export interface EncryptionStrategy {
  encrypt(data: string): string;
  decrypt(encrypted: string): string;
}

export class AESEncryption implements EncryptionStrategy {
  private readonly secretKey: string;

  private readonly algorithm = 'aes-256-gcm';
  private readonly keyLength = 32;// 256 bits
  private readonly saltLength = 16;// 128 bits
  private readonly ivLength = 12;// 96 bits
  private readonly tagLength = 16;// 128 bits
  private readonly iterations = 600000;

  constructor(secretKey: string) {
    if (!secretKey || secretKey.trim().length === 0) {
      throw new Error('Encryption secret key cannot be empty.');
    }

    this.secretKey = secretKey;
  }

  private deriveKey(salt: Buffer): Buffer {
    return pbkdf2Sync(
      this.secretKey,
      salt,
      this.iterations,
      this.keyLength,
      'sha256',
    );
  }

  encrypt(data: string): string {
    if (typeof data !== 'string') {
      throw new Error('Encryption input must be a string.');
    }

    const salt = randomBytes(this.saltLength);
    const iv = randomBytes(this.ivLength);
    const key = this.deriveKey(salt);

    const cipher = createCipheriv(
      this.algorithm,
      key,
      iv,
    );

    const encrypted = Buffer.concat([
      cipher.update(data, 'utf8'),
      cipher.final(),
    ]);

    const authTag = cipher.getAuthTag();

    return [
      'v1',
      salt.toString('base64'),
      iv.toString('base64'),
      authTag.toString('base64'),
      encrypted.toString('base64'),
    ].join(':');
  }

  decrypt(encrypted: string): string {
    if (typeof encrypted !== 'string' || !encrypted) {
      throw new Error('Encrypted input must be a valid string.');
    }

    const parts = encrypted.split(':');

    if (parts.length !== 5 || parts[0] !== 'v1') {
      throw new Error('Invalid or unsupported encrypted data format.');
    }

    const [, saltEncoded, ivEncoded, tagEncoded, dataEncoded] = parts;

    const salt = Buffer.from(saltEncoded, 'base64');
    const iv = Buffer.from(ivEncoded, 'base64');
    const authTag = Buffer.from(tagEncoded, 'base64');
    const ciphertext = Buffer.from(dataEncoded, 'base64');

    if (
      salt.length !== this.saltLength ||
      iv.length !== this.ivLength ||
      authTag.length !== this.tagLength
    ) {
      throw new Error('Invalid encrypted data parameters.');
    }

    const key = this.deriveKey(salt);

    const decipher = createDecipheriv(
      this.algorithm,
      key,
      iv,
    );

    decipher.setAuthTag(authTag);

    const decrypted = Buffer.concat([
      decipher.update(ciphertext),
      decipher.final(),
    ]);

    return decrypted.toString('utf8');
  }
}
