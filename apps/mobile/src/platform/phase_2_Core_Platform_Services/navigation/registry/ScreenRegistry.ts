import type { ScreenNode } from '../models/NavigationNode';

/**
 * Contract for registering and managing screen definitions.
 */

export interface ScreenRegistry {
  register(screen: ScreenNode): void;

  update(screen: ScreenNode): void;

  registerMany(screens: ScreenNode[]): void;

  get(name: string): ScreenNode | undefined;

  has(name: string): boolean;

  unregister(name: string): void;

  clear(): void;

  getAll(): ScreenNode[];
}


/**
 * Default in-memory implementation of ScreenRegistry.
 */

export class DefaultScreenRegistry implements ScreenRegistry {
  private readonly screens = new Map<string, ScreenNode>();

  /**
   * Register a new screen.
   *
   * Throws if a screen with the same name already exists.
   */

  register(screen: ScreenNode): void {
    if (this.screens.has(screen.name)) {
      throw new Error(
        `Screen already registered: ${screen.name}`,
      );
    }

    this.screens.set(
      screen.name,
      screen,
    );
  }

  /**
   * Replace an existing screen definition.
   *
   * Throws if the screen has not been registered.
   */

    update(screen: ScreenNode): void {
    if (!this.screens.has(screen.name)) {
      throw new Error(
        `Cannot update unregistered screen: ${screen.name}`,
      );
    }

    this.screens.set(
      screen.name,
      screen,
    );
  }

    /**
   * Register multiple screens.
   */
  
  registerMany(
    screens: ScreenNode[],
  ): void {
    screens.forEach(screen =>
      this.register(screen),
    );
  }

  get(
    name: string,
  ): ScreenNode | undefined {
    return this.screens.get(name);
  }

  has(name: string): boolean {
    return this.screens.has(name);
  }

  unregister(name: string): void {
    this.screens.delete(name);
  }

  clear(): void {
    this.screens.clear();
  }

  getAll(): ScreenNode[] {
    return Array.from(
      this.screens.values(),
    );
  }
}