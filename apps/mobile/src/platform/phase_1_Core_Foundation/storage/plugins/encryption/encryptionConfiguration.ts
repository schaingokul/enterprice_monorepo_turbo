import { DevelopmentEncryptionKeyResolver } from
  '../../plugins/encryption/DevelopmentEncryptionKeyResolver';

// Import your existing development secret source here.
import { developmentEncryptionSecrets } from
  './developmentEncryptionSecrets';

export function createEncryptionKeyResolver() {
  return new DevelopmentEncryptionKeyResolver(
    developmentEncryptionSecrets,
  );
}