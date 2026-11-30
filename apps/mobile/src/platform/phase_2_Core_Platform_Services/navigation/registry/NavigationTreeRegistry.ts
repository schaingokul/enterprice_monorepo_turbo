// New
import type {
  NavigationNode,
  ScreenNode,
  NavigationTree,
  Navigator,
} from '../models';

import { ScreenRegistry } from './ScreenRegistry';
import { NavigatorRegistry } from './NavigatorRegistry';
import { NavigationRegistry } from './NavigationRegistry';

export class NavigationTreeRegistry {
  private readonly trees = new Map<string, NavigationTree>();

  constructor(
    private readonly screenRegistry: ScreenRegistry,
    private readonly navigatorRegistry: NavigatorRegistry,
    private readonly navigationRegistry: NavigationRegistry,
  ) {}

  /**
   * Register and retain the complete navigation tree.
   */
  registerTree(tree: NavigationTree): void {

    this.validateTree(tree);

    const treeName = tree.root.name;

    // if (!treeName) {
    //   throw new Error(
    //     'Cannot register navigation tree: root navigator name is missing.',
    //   );
    // }

    this.registerNavigator(tree.root);
    this.trees.set(treeName, tree);
   
  }

  /**
   * Replace a previously registered tree and remove registry
   * entries that no longer belong to it. This module currently
   * uses globally named routes, so replacement is intended for
   * the active application tree.
   */
  replaceTree(
    tree: NavigationTree,
    previousTree: NavigationTree,
  ): void {
    this.validateTree(tree);

    const previousNames = this.collectNames(previousTree);
    const nextNames = this.collectNames(tree);

    for (const name of previousNames.screens) {
      if (!nextNames.screens.has(name)) {
        this.navigationRegistry.unregister(name);
      }
    }

    for (const name of previousNames.navigators) {
      if (!nextNames.navigators.has(name)) {
        this.navigatorRegistry.unregister(name);
      }
    }

    if (previousTree.root.name !== tree.root.name) {
      this.trees.delete(previousTree.root.name);
    }

    this.registerNavigator(tree.root);
    this.trees.set(tree.root.name, tree);
  }

  /**
   * Retrieve a previously registered navigation tree.
   */
  getTree(name: string): NavigationTree | undefined {
    return this.trees.get(name);
  }

  /**
   * Check whether a navigation tree exists.
   */
  hasTree(name: string): boolean {
    return this.trees.has(name);
  }

  /**
   * Get all registered navigation trees.
   */
  getAllTrees(): NavigationTree[] {
    return Array.from(this.trees.values());
  }

  /**
   * Validate the tree before registration.
   */
  private validateTree(tree: NavigationTree): void {
    if (!tree?.root) {
      throw new Error(
        '[NavigationTreeRegistry] Cannot register tree: root navigator is missing.',
      );
    }

    if (
      typeof tree.root.name !== 'string' ||
      !tree.root.name.trim() ||
      tree.root.name !== tree.root.name.trim()
    ) {
      throw new Error(
        '[NavigationTreeRegistry] Cannot register tree: root navigator name is missing.',
      );
    }

    const navigatorNames = new Set<string>();
    const routeNames = new Set<string>();
    const activeNavigators = new WeakSet<object>();

    if (tree.root.type !== 'stack') {
      throw new Error(
        '[NavigationTreeRegistry] Root navigator must be a stack.',
      );
    }

    const validateNavigator = (navigator: Navigator): void => {
      if (activeNavigators.has(navigator)) {
        throw new Error(
          `[NavigationTreeRegistry] Circular navigator reference detected at "${navigator.name}".`,
        );
      }

      if (!navigator.name?.trim()) {
        throw new Error(
          '[NavigationTreeRegistry] Navigator name is required.',
        );
      }

      if (navigatorNames.has(navigator.name)) {
        throw new Error(
          `[NavigationTreeRegistry] Duplicate navigator name: ${navigator.name}`,
        );
      }

      navigatorNames.add(navigator.name);

      if (!Array.isArray(navigator.children)) {
        throw new Error(
          `[NavigationTreeRegistry] Children must be an array in navigator: ${navigator.name}`,
        );
      }

      activeNavigators.add(navigator);

      navigator.children.forEach((child: NavigationNode) => {
        if (child.type === 'screen') {
          if (!child.name?.trim()) {
            throw new Error(
              `[NavigationTreeRegistry] Screen name is required in navigator: ${navigator.name}`,
            );
          }

          if (!child.component) {
            throw new Error(
              `[NavigationTreeRegistry] Screen component is missing: ${child.name}`,
            );
          }

          if (routeNames.has(child.name)) {
            throw new Error(
              `[NavigationTreeRegistry] Ambiguous route name: ${child.name}`,
            );
          }

          routeNames.add(child.name);

          for (const subTab of child.subTabs ?? []) {
            if (!subTab.name?.trim() || !subTab.component) {
              throw new Error(
                `[NavigationTreeRegistry] Legacy subTab must have a name and component: ${subTab.name ?? '(unnamed)'}`,
              );
            }

            if (routeNames.has(subTab.name)) {
              throw new Error(
                `[NavigationTreeRegistry] Ambiguous route name: ${subTab.name}`,
              );
            }

            routeNames.add(subTab.name);
          }

          return;
        }

        if (child.type === 'navigator') {
          if (routeNames.has(child.navigator.name)) {
            throw new Error(
              `[NavigationTreeRegistry] Ambiguous route name: ${child.navigator.name}`,
            );
          }

          routeNames.add(child.navigator.name);
          validateNavigator(child.navigator);
          return;
        }

        throw new Error(
          `[NavigationTreeRegistry] Unsupported navigation node in navigator: ${navigator.name}`,
        );
      });

      activeNavigators.delete(navigator);
    };

    validateNavigator(tree.root);
  }

  private collectNames(tree: NavigationTree): {
    screens: Set<string>;
    navigators: Set<string>;
  } {
    const screens = new Set<string>();
    const navigators = new Set<string>();

    const visit = (navigator: Navigator): void => {
      navigators.add(navigator.name);

      for (const child of navigator.children) {
        if (child.type === 'screen') {
          screens.add(child.name);
          child.subTabs?.forEach((subTab) => screens.add(subTab.name));
        } else if (child.type === 'navigator') {
          visit(child.navigator);
        }
      }
    };

    visit(tree.root);
    return { screens, navigators };
  }


  /**
   * Register navigator and screen nodes recursively.
   */
  private registerNavigator(navigator: Navigator): void {
    this.navigatorRegistry.register(navigator);

    navigator.children.forEach((child: NavigationNode) => {
      if (child.type === 'screen') {
        this.registerScreen(child);
        child.subTabs?.forEach((subTab) => this.registerScreen(subTab));

        return;
      }

      if (child.type === 'navigator') {
          this.registerNavigator(child.navigator);
      }
    });
  }

  private registerScreen(screen: ScreenNode): void {
    if (this.navigationRegistry.has(screen.name)) {
      this.navigationRegistry.update(screen);
    } else {
      this.navigationRegistry.register(screen);
    }
  }

  /**
   * Clear registered trees and navigation registries.
   */
  clear(): void {
    this.trees.clear();

    this.screenRegistry.clear();
    this.navigatorRegistry.clear();
    this.navigationRegistry.clear();
  }
}
