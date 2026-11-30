
import { Serializer } from './Serializer';

export class BinarySerializer implements Serializer<string, Uint8Array> {
  /**
   * Converts a string into UTF-8 bytes.
   */
  serialize(data: string): Uint8Array {
    const encoded = encodeURIComponent(data);
    const bytes: number[] = [];

    for (let i = 0; i < encoded.length; i++) {
      if (encoded[i] === '%') {
        bytes.push(parseInt(encoded.substring(i + 1, i + 3), 16));
        i += 2;
      } else {
        bytes.push(encoded.charCodeAt(i));
      }
    }

    return new Uint8Array(bytes);
  }

  /**
   * Converts UTF-8 bytes back into a string.
   */
  deserialize(data: Uint8Array): string {
    let encoded = '';

    for (let i = 0; i < data.length; i++) {
      encoded += `%${data[i].toString(16).padStart(2, '0')}`;
    }

    return decodeURIComponent(encoded);
  }
}
