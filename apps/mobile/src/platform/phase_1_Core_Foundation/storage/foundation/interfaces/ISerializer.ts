import type {
  StorageValue,
  SerializerType,
} from '../types';

/**
 * Supported serialized data formats.
 */
export type SerializedData = string | Uint8Array;

/**
 * Storage serializer contract.
 *
 * Responsibilities:
 * - Serialize storage values.
 * - Deserialize stored data.
 * - Identify supported value types.
 */

export interface ISerializer {
  /**
   * Unique serializer type.
   */
  readonly type: SerializerType;

  /**
   * Convert a storage value into a serialized format.
   */
  serialize<T extends StorageValue>(
    value: T,
  ): SerializedData | Promise<SerializedData>;

  /**
   * Convert serialized data back into its original value.
   */
  deserialize<T extends StorageValue>(
    value: SerializedData,
  ): T | Promise<T>;

  /**
   * Check whether the serializer supports a given value.
   */
  supports(value: unknown): boolean;
}