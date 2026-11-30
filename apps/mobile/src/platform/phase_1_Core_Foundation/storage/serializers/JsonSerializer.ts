import { Serializer } from './Serializer';

export class JsonSerializer implements Serializer<any, string> {
  serialize(data: any): string {
    return JSON.stringify(data);
  }

  deserialize(data: string): any {
    return JSON.parse(data);
  }
}
