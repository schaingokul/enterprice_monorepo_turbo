import type {
  ScreenNode,
} from '../models';

import {
  ScreenRegistry,
  DefaultScreenRegistry,
} from './ScreenRegistry';

export interface NavigationRegistry {
  register(screen: ScreenNode): void;

  update(screen: ScreenNode): void;

  registerMany(
    screens: ScreenNode[],
  ): void;

  get(
    name: string,
  ): ScreenNode | undefined;

  has(name: string): boolean;

  unregister(name: string): void;

  clear(): void;

  getAll(): ScreenNode[];
}

export class DefaultNavigationRegistry
  implements NavigationRegistry
{
  private readonly screenRegistry: ScreenRegistry;

  constructor(
    screenRegistry: ScreenRegistry =
      new DefaultScreenRegistry(),
  ) {
    this.screenRegistry =
      screenRegistry;
  }

  register(
    screen: ScreenNode,
  ): void {
    this.screenRegistry.register(screen);
  }

  update(
  screen: ScreenNode,
): void {
  this.screenRegistry.update(screen);
}

  registerMany(
    screens: ScreenNode[],
  ): void {
    this.screenRegistry.registerMany(
      screens,
    );
  }

  get(
    name: string,
  ): ScreenNode | undefined {
    return this.screenRegistry.get(name);
  }

  has(name: string): boolean {
    return this.screenRegistry.has(name);
  }

  unregister(name: string): void {
    this.screenRegistry.unregister(name);
  }

  clear(): void {
    this.screenRegistry.clear();
  }

  getAll(): ScreenNode[] {
    return this.screenRegistry.getAll();
  }
}