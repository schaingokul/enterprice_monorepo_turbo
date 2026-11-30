/**
 * Built-in serializer types.
 */
export type BuiltInSerializerType =
  | 'json'
  | 'binary'
  | 'compression';

/**
 * Supported built-in and custom serializers.
 */
export type SerializerType =
  | BuiltInSerializerType
  | (string & {});