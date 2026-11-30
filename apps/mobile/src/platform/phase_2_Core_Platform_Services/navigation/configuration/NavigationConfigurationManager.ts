
import type { NavigationTree } from '../models';

import {
  createNavigationConfigurationSnapshot,
} from './NavigationConfigurationSnapshot';

import type {
  NavigationConfigurationSnapshot,
} from './NavigationConfigurationSnapshot';

import {
  NavigationTreeValidator,
} from './NavigationTreeValidator';

import {
  NavigationTreeDiffer,
} from './NavigationTreeDiffer';

import type {
  NavigationUpdatePlan,
} from './NavigationUpdatePlan';

/**
 * A prepared update has been validated and compared,
 * but has not yet been committed.
 */
export interface PreparedNavigationUpdate {
  readonly previous: NavigationConfigurationSnapshot;
  readonly next: NavigationConfigurationSnapshot;
  readonly plan: NavigationUpdatePlan;
}

/**
 * Coordinates navigation configuration versions,
 * validation and comparison.
 *
 * This class does not modify registries or navigation state.
 */
export class NavigationConfigurationManager {
  private activeSnapshot?: NavigationConfigurationSnapshot;

  private readonly validator: NavigationTreeValidator;

  private readonly differ: NavigationTreeDiffer;

  constructor(
    validator?: NavigationTreeValidator,
    differ?: NavigationTreeDiffer,
  ) {
    this.validator =
      validator ?? new NavigationTreeValidator();

    this.differ =
      differ ?? new NavigationTreeDiffer();
  }

  /**
   * Initialize the first navigation configuration.
   */
  initialize(
    tree: NavigationTree,
  ): NavigationConfigurationSnapshot {
    if (this.activeSnapshot) {
      throw new Error(
        '[NavigationConfigurationManager] Configuration is already initialized.',
      );
    }

    this.validator.assertValid(tree);

    const snapshot =
      createNavigationConfigurationSnapshot(tree, 1);

    this.activeSnapshot = snapshot;

    return snapshot;
  }

  /** Validate an initial tree before other services mutate state. */
  assertValid(tree: NavigationTree): void {
    this.validator.assertValid(tree);
  }

  /**
   * Prepare a new configuration update.
   *
   * Does not modify the active configuration.
   */
  prepareUpdate(
    tree: NavigationTree,
  ): PreparedNavigationUpdate {
    const previous = this.activeSnapshot;

    if (!previous) {
      throw new Error(
        '[NavigationConfigurationManager] Initialize the configuration before preparing updates.',
      );
    }

    // Step 1: Validate the incoming tree.
    this.validator.assertValid(tree);

    // Step 2: Create the next configuration snapshot.
    const next = createNavigationConfigurationSnapshot(
      tree,
      previous.version + 1,
    );

    // Step 3: Compare old and new configurations.
    const plan = this.differ.compare(previous, next);

    return Object.freeze({
      previous,
      next,
      plan,
    });
  }

  /**
   * Commit a previously prepared snapshot.
   *
   * Uses optimistic concurrency protection to prevent
   * an outdated update from replacing a newer configuration.
   *
   * This commits the manager's configuration reference only.
   * Registry and runtime commits belong to the transaction layer.
   */
  commitSnapshot(
    prepared: PreparedNavigationUpdate,
  ): NavigationConfigurationSnapshot {
    const current = this.activeSnapshot;

    if (!current) {
      throw new Error(
        '[NavigationConfigurationManager] No active configuration exists.',
      );
    }

    if (
      current.version !== prepared.previous.version ||
      current !== prepared.previous
    ) {
      throw new Error(
        '[NavigationConfigurationManager] Stale configuration update. Active configuration has changed.',
      );
    }

    if (prepared.next.version !== current.version + 1) {
      throw new Error(
        '[NavigationConfigurationManager] Invalid next configuration version.',
      );
    }

    this.activeSnapshot = prepared.next;

    return prepared.next;
  }

  /**
   * Retrieve the currently committed configuration.
   */
  getCurrentSnapshot():
    | NavigationConfigurationSnapshot
    | undefined {
    return this.activeSnapshot;
  }

  /**
   * Get the current configuration version.
   */
  getVersion(): number {
    return this.activeSnapshot?.version ?? 0;
  }

  /**
   * Check whether initial configuration has been established.
   */
  isInitialized(): boolean {
    return this.activeSnapshot !== undefined;
  }
}
