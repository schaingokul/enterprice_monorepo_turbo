import { JsonSerializer } from './JsonSerializer';
import { BinarySerializer } from './BinarySerializer';
import { CompressionSerializer } from './CompressionSerializer';
import { EncryptionSerializer } from './EncryptionSerializer';

export class SerializerPipeline {
  private readonly json = new JsonSerializer();
  private readonly binary = new BinarySerializer();
  private readonly compression = new CompressionSerializer();
  private readonly encryption = new EncryptionSerializer();

  serialize(data: unknown): Uint8Array {
    const json = this.json.serialize(data);
    const binary = this.binary.serialize(json);
    const compressed = this.compression.serialize(binary);
    return this.encryption.serialize(compressed);
  }

  deserialize(data: Uint8Array): unknown {
    const decrypted = this.encryption.deserialize(data);
    const decompressed = this.compression.deserialize(decrypted);
    const json = this.binary.deserialize(decompressed);
    return this.json.deserialize(json);
  }
}
