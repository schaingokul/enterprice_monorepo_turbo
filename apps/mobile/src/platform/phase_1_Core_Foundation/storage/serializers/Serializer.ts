export interface Serializer<TInput = any, TOutput = any> {
  serialize(data: TInput): TOutput;
  deserialize(data: TOutput): TInput;
}
