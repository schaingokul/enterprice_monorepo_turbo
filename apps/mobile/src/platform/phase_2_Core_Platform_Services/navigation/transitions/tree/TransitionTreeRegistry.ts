import type {
  TransitionTree,
} from './TransitionTree';

/**
 * Stores application transition trees.
 *
 * The registry does not contain application-specific
 * configuration. Applications register their own trees.
 */
export class TransitionTreeRegistry {
  private readonly trees = new Map<string, TransitionTree>();

  /**
   * Register a transition tree.
   *
   * Registering a tree with an existing name replaces it.
   */
  register(tree: TransitionTree): void {
    if (!tree.name?.trim()) {
      throw new Error(
        'Transition tree name is required.',
      );
    }

    if (!Array.isArray(tree.navigators)) {
      throw new Error(
        `Navigators must be an array for transition tree "${tree.name}".`,
      );
    }

    this.trees.set(tree.name, tree);
  }

  /**
   * Retrieve a transition tree by name.
   */
  get(name: string): TransitionTree | undefined {
    return this.trees.get(name);
  }

  /**
   * Check whether a transition tree exists.
   */
  has(name: string): boolean {
    return this.trees.has(name);
  }

  /**
   * Remove a transition tree.
   */
  unregister(name: string): boolean {
    return this.trees.delete(name);
  }

  /**
   * Return all registered transition trees.
   */
  getAll(): TransitionTree[] {
    return Array.from(this.trees.values());
  }

  /**
   * Return the number of registered trees.
   */
  size(): number {
    return this.trees.size;
  }

  /**
   * Clear all registered transition trees.
   */
  clear(): void {
    this.trees.clear();
  }
}