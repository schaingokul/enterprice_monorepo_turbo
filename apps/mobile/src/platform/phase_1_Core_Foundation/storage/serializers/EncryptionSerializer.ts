import { Serializer } from './Serializer';

export class EncryptionSerializer
  implements Serializer<Uint8Array, Uint8Array>
{
  serialize(data: Uint8Array): Uint8Array {
    return data;
  }

  deserialize(data: Uint8Array): Uint8Array {
    return data;
  }
}
