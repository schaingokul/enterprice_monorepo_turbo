
import type { StorageNamespace } from '../foundation';

export class NamespaceRegistry {
  private readonly namespaces = new Set<StorageNamespace>();

  /**
   * Register a validated namespace.
   */
  register(namespace: StorageNamespace): void {
    if (
      typeof namespace !== 'string' ||
      !namespace ||
      namespace.trim() !== namespace
    ) {
      throw new Error('Invalid storage namespace');
    }

    if (this.namespaces.has(namespace)) {
      throw new Error(
        `Namespace "${namespace}" is already registered`,
      );
    }

    this.namespaces.add(namespace);
  }

  /**
   * Check whether a namespace is registered.
   */
  exists(namespace: StorageNamespace): boolean {
    return this.namespaces.has(namespace);
  }

  /**
   * Retrieve a namespace or return undefined.
   */
  get(namespace: StorageNamespace): StorageNamespace | undefined {
    return this.namespaces.has(namespace)
      ? namespace
      : undefined;
  }

  /**
   * Remove a registered namespace.
   */
  remove(namespace: StorageNamespace): boolean {
    return this.namespaces.delete(namespace);
  }

  /**
   * List all registered namespaces.
   */
  list(): StorageNamespace[] {
    return Array.from(this.namespaces);
  }

  /**
   * Get the number of registered namespaces.
   */
  count(): number {
    return this.namespaces.size;
  }

  /**
   * Check whether the registry is empty.
   */
  isEmpty(): boolean {
    return this.namespaces.size === 0;
  }

  /**
   * Clear all namespace registrations.
   */
  clear(): void {
    this.namespaces.clear();
  }
}
