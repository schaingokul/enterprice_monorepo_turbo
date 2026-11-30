
import type { ISerializer } from '../foundation';

export class SerializerRegistry {
  private readonly serializers = new Map<string, ISerializer>();

  /**
   * Register a serializer using a unique name.
   */
  register(name: string, serializer: ISerializer): void {
    if (!name || name.trim() !== name) {
      throw new Error(
        'Serializer name must be a non-empty string without surrounding whitespace',
      );
    }

    if (!serializer) {
      throw new Error('Invalid serializer');
    }

    if (this.serializers.has(name)) {
      throw new Error(
        `Serializer "${name}" is already registered`,
      );
    }

    this.serializers.set(name, serializer);
  }

  /**
   * Retrieve a serializer by name.
   */
  get(name: string): ISerializer | undefined {
    return this.serializers.get(name);
  }

  /**
   * Retrieve a serializer or throw if not registered.
   */
  getOrThrow(name: string): ISerializer {
    const serializer = this.get(name);

    if (!serializer) {
      throw new Error(
        `Serializer "${name}" is not registered`,
      );
    }

    return serializer;
  }

  /**
   * Check whether a serializer is registered.
   */
  has(name: string): boolean {
    return this.serializers.has(name);
  }

  /**
   * Remove a serializer registration.
   */
  remove(name: string): boolean {
    return this.serializers.delete(name);
  }

  /**
   * List registered serializer names.
   */
  list(): string[] {
    return Array.from(this.serializers.keys());
  }

  /**
   * Retrieve all registered serializers.
   */
  getAll(): ISerializer[] {
    return Array.from(this.serializers.values());
  }

  /**
   * Clear all serializer registrations.
   */
  clear(): void {
    this.serializers.clear();
  }
}
