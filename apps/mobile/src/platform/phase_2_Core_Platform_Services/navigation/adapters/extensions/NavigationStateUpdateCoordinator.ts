
import type {
  NavigationUpdatePlan,
} from '../../configuration/NavigationUpdatePlan';

import type {
  NavigationCompatibilityChecker,
} from '../../configuration/NavigationCompatibilityChecker';

import {
  NavigationStatePreserver,
  type NavigationStatePreservationPlan,
} from '../../state/NavigationStatePreserver';

import type {
  NavigationStateSnapshot,
} from '../../state/NavigationStateSnapshot';

import {
  NavigationStateInspector,
} from './NavigationStateInspector';

import {
  type ReconcilerNavigationState,
} from './NavigationStateReconciler';

import type {
  NavigationStateAdapter,
} from './NavigationStateAdapter';

export type NavigationStateUpdateStatus =
  | 'prepared'
  | 'fallback-required'
  | 'state-unavailable'
  | 'incompatible'
  | 'failed';

export interface NavigationStateUpdateResult<TState> {
  readonly status: NavigationStateUpdateStatus;

  readonly previousVersion: number;
  readonly targetVersion: number;

  readonly snapshot?: NavigationStateSnapshot<TState>;

  readonly preservationPlan?: NavigationStatePreservationPlan;

  readonly reconciliation?: CoordinatedNavigationReconciliationResult;

  readonly activeRoutePath?: readonly string[];

  readonly reasons: readonly string[];

  readonly error?: Error;
}

export interface NavigationStateUpdateCoordinatorOptions {
  readonly rootNavigatorName: string;
}

export interface CoordinatedNavigationReconciliationResult {
  readonly state: ReconcilerNavigationState;
  readonly changed: boolean;
  readonly removedPaths: readonly string[];
  readonly addedPaths: readonly string[];
  readonly preservedActiveRoute: boolean;
}

export class NavigationStateUpdateCoordinator<
  TState extends ReconcilerNavigationState,
> {

  private readonly inspector: NavigationStateInspector;

  private readonly preserver: NavigationStatePreserver;

  private readonly rootNavigatorName: string;

  constructor(
    private readonly stateAdapter: NavigationStateAdapter<TState>,
    private readonly compatibilityChecker: NavigationCompatibilityChecker,
    options: NavigationStateUpdateCoordinatorOptions,
  ) {
    this.inspector = new NavigationStateInspector();

    this.preserver = new NavigationStatePreserver();

    this.rootNavigatorName = options.rootNavigatorName.trim();

    if (!this.rootNavigatorName) {
      throw new Error(
        '[NavigationStateUpdateCoordinator] Root navigator name is required.',
      );
    }
  }

  /**
   * Prepare navigation state for a configuration update.
   *
   * This operation does not mutate the live navigation state.
   * It only produces a reconciliation result.
   */
  prepareUpdate(
    update: NavigationUpdatePlan,
  ): NavigationStateUpdateResult<TState> {

    const paths = [
      ...update.added,
      ...update.updated,
      ...update.removed,
      ...update.unchanged,
    ];

    if (
      paths.some(reference =>
        reference.path[0] !== this.rootNavigatorName,
      )
    ) {
      return this.createResult({
        status: 'failed',
        update,
        reasons: [
          `Navigation update paths must start at root navigator "${this.rootNavigatorName}".`,
        ],
      });
    }

    // ---------------------------------------------
    // 1. Check navigation state availability
    // ---------------------------------------------

    if (!this.stateAdapter.isStateAvailable()) {
      return this.createResult({
        status: 'state-unavailable',
        update,
        reasons: [
          'Navigation state is not currently available.',
        ],
      });
    }

    // ---------------------------------------------
    // 2. Capture the existing navigation state
    // ---------------------------------------------

    const snapshot = this.stateAdapter.captureSnapshot(
      update.previousVersion,
    );

    if (!snapshot) {
      return this.createResult({
        status: 'state-unavailable',
        update,
        reasons: [
          'Unable to capture the current navigation state.',
        ],
      });
    }

    // ---------------------------------------------
    // 3. Inspect the navigation hierarchy
    // ---------------------------------------------

    const inspection = this.inspector.inspect(
      snapshot.state,
    );

    if (!inspection.valid || !inspection.activeRoute) {
      return this.createResult({
        status: 'failed',
        update,
        snapshot,
        reasons: inspection.issues.map(
          issue => issue.message,
        ),
      });
    }

    // Tree paths include the root navigator; React Navigation's
    // root state starts at its first child route.
    const activeRoutePath = [
      this.rootNavigatorName,
      ...inspection.activeRoute.routePath,
    ];

    // ---------------------------------------------
    // 4. Check compatibility with the new tree
    // ---------------------------------------------

    const compatibility = this.compatibilityChecker.check(
      update,
      {
        currentRoutePath: activeRoutePath,

        activeRoutePaths: inspection.routes
          .filter(route => route.isActive)
          .map(route => [
            this.rootNavigatorName,
            ...route.routePath,
          ]),

        navigationStateAvailable: true,
      },
    );

    // ---------------------------------------------
    // 5. Decide what navigation state can survive
    // ---------------------------------------------

    const preservationPlan = this.preserver.createPlan(
      snapshot,
      update,
      compatibility,
    );

    if (preservationPlan.requiresFallback) {
      return this.createResult({
        status: 'fallback-required',
        update,
        snapshot,
        preservationPlan,
        activeRoutePath,
        reasons: [...preservationPlan.reasons],
      });
    }

    // ---------------------------------------------
    // 6. Reconcile the state against the new tree
    // ---------------------------------------------

    try {
      const reconciledState = this.stateAdapter.reconcileState(
        snapshot.state,
        {
          update,
          preservation: preservationPlan,
        },
      );

      const reconciliation: CoordinatedNavigationReconciliationResult =
        Object.freeze({
          state: reconciledState,
          changed: reconciledState !== snapshot.state,
          removedPaths: Object.freeze(
            update.removed.map(reference => reference.path.join('/')),
          ),
          addedPaths: Object.freeze(
            update.added.map(reference => reference.path.join('/')),
          ),
          preservedActiveRoute: true,
        });

      // -------------------------------------------
      // 7. Validate the reconciled active route
      // -------------------------------------------

      if (
        !this.stateAdapter.isActiveRouteValid(
          reconciliation.state as TState,
        )
      ) {
        return this.createResult({
          status: 'fallback-required',
          update,
          snapshot,
          preservationPlan,
          activeRoutePath,
          reasons: [
            'Reconciled navigation state has an invalid active route.',
          ],
        });
      }

      return this.createResult({
        status: 'prepared',
        update,
        snapshot,
        preservationPlan,
        reconciliation,
        activeRoutePath,
        reasons: [
          'Navigation state was successfully prepared for the configuration update.',
        ],
      });

    } catch (error) {
      return this.createResult({
        status: 'failed',
        update,
        snapshot,
        preservationPlan,
        activeRoutePath,
        reasons: [
          'Navigation state reconciliation failed.',
        ],
        error: this.toError(error),
      });
    }
  }

  // -----------------------------------------------
  // RESULT FACTORY
  // -----------------------------------------------

  private createResult(
    options: {
      status: NavigationStateUpdateStatus;
      update: NavigationUpdatePlan;
      snapshot?: NavigationStateSnapshot<TState>;
      preservationPlan?: NavigationStatePreservationPlan;
      reconciliation?: CoordinatedNavigationReconciliationResult;
      activeRoutePath?: readonly string[];
      reasons: readonly string[];
      error?: Error;
    },
  ): NavigationStateUpdateResult<TState> {

    return Object.freeze({
      status: options.status,

      previousVersion: options.update.previousVersion,

      targetVersion: options.update.nextVersion,

      snapshot: options.snapshot,

      preservationPlan: options.preservationPlan,

      reconciliation: options.reconciliation,

      activeRoutePath: options.activeRoutePath
        ? Object.freeze([...options.activeRoutePath])
        : undefined,

      reasons: Object.freeze([...options.reasons]),

      error: options.error,
    });
  }

  private toError(error: unknown): Error {
    return error instanceof Error
      ? error
      : new Error(String(error));
  }
}
