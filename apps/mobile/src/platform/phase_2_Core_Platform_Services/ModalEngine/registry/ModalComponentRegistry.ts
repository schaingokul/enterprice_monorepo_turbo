
import type { ComponentType } from 'react';

import type { ModalComponentKey } from '../models/ModalRequest';

export interface ModalComponentDefinition<TProps = unknown> {
  readonly componentKey: ModalComponentKey;
  readonly component: ComponentType<TProps>;
  readonly displayName?: string;
}

/**
 * Internal definition supports components with different prop types.
 */
type StoredModalComponentDefinition =
  ModalComponentDefinition<any>;

export class ModalComponentRegistry {
  private readonly components = new Map<
    ModalComponentKey,
    StoredModalComponentDefinition
  >();

  register<TProps>(
    definition: ModalComponentDefinition<TProps>,
  ): void {
    const key = definition.componentKey.trim();

    if (!key) {
      throw new Error(
        '[ModalComponentRegistry] Component key cannot be empty.',
      );
    }

    if (this.components.has(key)) {
      throw new Error(
        `[ModalComponentRegistry] Component "${key}" is already registered.`,
      );
    }

    const storedDefinition: StoredModalComponentDefinition =
      Object.freeze({
        ...definition,
        componentKey: key,
      });

    this.components.set(key, storedDefinition);
  }

  get(
    componentKey: ModalComponentKey,
  ): StoredModalComponentDefinition | undefined {
    return this.components.get(componentKey);
  }

  has(componentKey: ModalComponentKey): boolean {
    return this.components.has(componentKey);
  }

  unregister(componentKey: ModalComponentKey): boolean {
    return this.components.delete(componentKey);
  }

  getAllKeys(): readonly ModalComponentKey[] {
    return Object.freeze([...this.components.keys()]);
  }

  clear(): void {
    this.components.clear();
  }

  get size(): number {
    return this.components.size;
  }
}
