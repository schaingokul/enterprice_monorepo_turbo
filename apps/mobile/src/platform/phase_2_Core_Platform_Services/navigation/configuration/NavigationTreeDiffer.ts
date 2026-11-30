
import type {
  NavigationNode,
  NavigationTree,
  Navigator,
} from '../models';

import type {
  NavigationNodeReference,
  NavigationUpdatePlan,
} from './NavigationUpdatePlan';

import type {
  NavigationConfigurationSnapshot,
} from './NavigationConfigurationSnapshot';

/**
 * Internal representation of a flattened navigation node.
 */
interface FlattenedNavigationNode {
  readonly reference: NavigationNodeReference;
  readonly configuration: NavigationNode | Navigator;
}

/**
 * Compares navigation trees and produces an update plan.
 *
 * Node identity is determined by its complete hierarchical path.
 * Configuration equality is evaluated separately from identity.
 */
export class NavigationTreeDiffer {
  /**
   * Compare two configuration snapshots.
   */
  compare(
    previous: NavigationConfigurationSnapshot,
    next: NavigationConfigurationSnapshot,
  ): NavigationUpdatePlan {
    if (next.version <= previous.version) {
      throw new Error(
        '[NavigationTreeDiffer] Incoming configuration version must be greater than the previous version.',
      );
    }

    const previousNodes = this.flattenTree(previous.tree);
    const nextNodes = this.flattenTree(next.tree);

    const added: NavigationNodeReference[] = [];
    const updated: NavigationNodeReference[] = [];
    const removed: NavigationNodeReference[] = [];
    const unchanged: NavigationNodeReference[] = [];

    // Identify added and updated nodes.
    for (const [identity, nextNode] of nextNodes) {
      const previousNode = previousNodes.get(identity);

      if (!previousNode) {
        added.push(nextNode.reference);
        continue;
      }

      if (
        !this.areConfigurationsEqual(
          previousNode.configuration,
          nextNode.configuration,
          nextNode.reference.type,
        )
      ) {
        updated.push(nextNode.reference);
        continue;
      }

      unchanged.push(nextNode.reference);
    }

    // Identify removed nodes.
    for (const [identity, previousNode] of previousNodes) {
      if (!nextNodes.has(identity)) {
        removed.push(previousNode.reference);
      }
    }

    return {
      previousVersion: previous.version,
      nextVersion: next.version,
      added: this.sortReferences(added),
      updated: this.sortReferences(updated),
      removed: this.sortReferences(removed),
      unchanged: this.sortReferences(unchanged),
    };
  }

  /**
   * Flatten the navigation tree into path-based identities.
   */
  private flattenTree(
    tree: NavigationTree,
  ): Map<string, FlattenedNavigationNode> {
    if (!tree?.root) {
      throw new Error(
        '[NavigationTreeDiffer] Navigation tree root is missing.',
      );
    }

    const result = new Map<string, FlattenedNavigationNode>();

    const addNode = (
      reference: NavigationNodeReference,
      configuration: NavigationNode | Navigator,
    ): void => {
      const identity = this.getIdentity(reference.path);

      if (result.has(identity)) {
        throw new Error(
          `[NavigationTreeDiffer] Duplicate navigation node identity: ${reference.path.join(' / ')}`,
        );
      }

      result.set(identity, {
        reference,
        configuration,
      });
    };

    const visitNavigator = (
      navigator: Navigator,
      parentPath: readonly string[],
    ): void => {
      const navigatorPath = [...parentPath, navigator.name];

      addNode(
        {
          name: navigator.name,
          type: 'navigator',
          path: navigatorPath,
        },
        navigator,
      );

      if (!Array.isArray(navigator.children)) {
        throw new Error(
          `[NavigationTreeDiffer] Invalid children in navigator: ${navigator.name}`,
        );
      }

      for (const child of navigator.children) {
        if (child.type === 'screen') {
          const screenPath = [...navigatorPath, child.name];

          addNode(
            {
              name: child.name,
              type: 'screen',
              path: screenPath,
            },
            child,
          );

          continue;
        }

        if (child.type === 'navigator') {
          visitNavigator(child.navigator, navigatorPath);
          continue;
        }

        throw new Error(
          `[NavigationTreeDiffer] Unsupported navigation node in ${navigator.name}.`,
        );
      }
    };

    visitNavigator(tree.root, []);

    return result;
  }

  /**
   * Compare node configuration without comparing navigator children.
   *
   * Children are independently compared using their own identities.
   */
  private areConfigurationsEqual(
    previous: NavigationNode | Navigator,
    next: NavigationNode | Navigator,
    type: NavigationNode['type'],
  ): boolean {
    if (previous === next) {
      return true;
    }

    if (type === 'navigator') {
      const previousNavigator = previous as Navigator;
      const nextNavigator = next as Navigator;

      return this.areValuesEqual(
        this.withoutChildren(previousNavigator),
        this.withoutChildren(nextNavigator),
      );
    }

    const previousScreen = previous as Extract<
      NavigationNode,
      { type: 'screen' }
    >;

    const nextScreen = next as Extract<
      NavigationNode,
      { type: 'screen' }
    >;

    // React component identity must be compared by reference.
    if (previousScreen.component !== nextScreen.component) {
      return false;
    }

    return this.areValuesEqual(
      this.withoutComponent(previousScreen),
      this.withoutComponent(nextScreen),
    );
  }

  /**
   * Remove children before comparing navigator configuration.
   * Child changes must not automatically mark the parent navigator
   * as updated.
   */
  private withoutChildren(
    navigator: Navigator,
  ): Record<string, unknown> {
    const { children: _children, ...configuration } = navigator;

    return configuration;
  }

  /**
   * Compare component identity separately from screen configuration.
   */
  private withoutComponent(
    screen: Extract<NavigationNode, { type: 'screen' }>,
  ): Record<string, unknown> {
    const { component: _component, ...configuration } = screen;

    return configuration;
  }

  /**
   * Structural comparison for configuration values.
   *
   * Functions and non-plain objects are compared by identity.
   * Plain objects and arrays are compared recursively.
   */
  private areValuesEqual(
    previous: unknown,
    next: unknown,
    visited = new WeakMap<object, WeakSet<object>>(),
  ): boolean {
    if (Object.is(previous, next)) {
      return true;
    }

    if (
      previous === null ||
      next === null ||
      typeof previous !== 'object' ||
      typeof next !== 'object'
    ) {
      return false;
    }

    const previousPrototype = Object.getPrototypeOf(previous);
    const nextPrototype = Object.getPrototypeOf(next);

    if (
      previousPrototype !== nextPrototype ||
      (
        !Array.isArray(previous) &&
        previousPrototype !== Object.prototype &&
        previousPrototype !== null
      )
    ) {
      return false;
    }

    let matchedObjects = visited.get(previous);

    if (matchedObjects?.has(next)) {
      return true;
    }

    if (!matchedObjects) {
      matchedObjects = new WeakSet<object>();
      visited.set(previous, matchedObjects);
    }

    matchedObjects.add(next);

    if (Array.isArray(previous)) {
      if (!Array.isArray(next) || previous.length !== next.length) {
        return false;
      }

      return previous.every((value, index) =>
        this.areValuesEqual(value, next[index], visited),
      );
    }

    const previousObject = previous as Record<string, unknown>;
    const nextObject = next as Record<string, unknown>;

    const previousKeys = Object.keys(previousObject);
    const nextKeys = Object.keys(nextObject);

    if (previousKeys.length !== nextKeys.length) {
      return false;
    }

    return previousKeys.every(
      key =>
        Object.prototype.hasOwnProperty.call(nextObject, key) &&
        this.areValuesEqual(
          previousObject[key],
          nextObject[key],
          visited,
        ),
    );
  }

  /**
   * Creates a stable identity from the complete navigation path.
   */
  private getIdentity(path: readonly string[]): string {
    return JSON.stringify(path);
  }

  /**
   * Produces deterministic output for easier testing and debugging.
   */
  private sortReferences(
    references: NavigationNodeReference[],
  ): NavigationNodeReference[] {
    return references.sort((a, b) =>
      this.getIdentity(a.path).localeCompare(
        this.getIdentity(b.path),
      ),
    );
  }
}
