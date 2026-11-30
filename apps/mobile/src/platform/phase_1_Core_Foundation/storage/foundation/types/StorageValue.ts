/**
 * Primitive values supported by the storage engine.
 */
export type StoragePrimitive = string | number | boolean | bigint | null | Date;

/**
 * Binary values supported by the storage engine.
 */
export type StorageBinary = Uint8Array | ArrayBuffer | Blob;

/**
 * Object supported by the storage engine.
 */
export type StorageObject = {
  [key: string]: StorageValue | undefined;
};

/**
 * Any value that can be stored by the storage engine.
 */
export type StorageValue =
  | StoragePrimitive
  | StorageBinary
  | StorageValue[]
  | StorageObject;