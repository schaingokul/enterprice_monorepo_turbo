
import type { NavigationUpdatePlan } from '../configuration/NavigationUpdatePlan';
import type { NavigationCompatibilityResult } from '../configuration/NavigationCompatibilityChecker';
import type { NavigationStateSnapshot } from './NavigationStateSnapshot';

export type NavigationStatePreservationStatus =
  | 'preserve'
  | 'preserve-with-reconciliation'
  | 'fallback-required'
  | 'state-unavailable';

export interface NavigationStatePreservationPlan {
  readonly status: NavigationStatePreservationStatus;

  readonly sourceSnapshotId: string;
  readonly targetConfigurationVersion: number;

  readonly preserveRootState: boolean;
  readonly preserveCurrentRoute: boolean;
  readonly preserveStackHistory: boolean;
  readonly preserveActiveTab: boolean;
  readonly preserveRouteParams: boolean;

  readonly requiresReconciliation: boolean;
  readonly requiresFallback: boolean;

  readonly removedRoutes: readonly string[];
  readonly reasons: readonly string[];
}

export class NavigationStatePreserver {
  createPlan<TState>(
    snapshot: NavigationStateSnapshot<TState>,
    update: NavigationUpdatePlan,
    compatibility: NavigationCompatibilityResult,
  ): NavigationStatePreservationPlan {
    const reasons: string[] = [];

    // 1. Validate snapshot and update versions.
    if (snapshot.configurationVersion !== update.previousVersion) {
      throw new Error(
        '[NavigationStatePreserver] Snapshot version does not match the previous configuration version.',
      );
    }

    if (update.nextVersion <= update.previousVersion) {
      throw new Error(
        '[NavigationStatePreserver] Invalid target configuration version.',
      );
    }

    // 2. Navigation state is unavailable.
    if (
      compatibility.status === 'unknown' ||
      !compatibility.navigationStateCompatible
    ) {
      const stateUnavailable =
        compatibility.issues.some(
          issue => issue.code === 'NAVIGATION_STATE_UNAVAILABLE',
        );

      if (stateUnavailable) {
        return this.createResult({
          snapshot,
          update,
          status: 'state-unavailable',
          reasons: ['Navigation state is unavailable for compatibility analysis.'],
          preserveRootState: false,
          preserveCurrentRoute: false,
          preserveStackHistory: false,
          preserveActiveTab: false,
          preserveRouteParams: false,
          requiresReconciliation: false,
          requiresFallback: true,
        });
      }
    }

    // 3. Check whether the active route was removed.
    if (!compatibility.currentRoutePreserved) {
      reasons.push('The currently active route cannot be preserved.');

      return this.createResult({
        snapshot,
        update,
        status: 'fallback-required',
        reasons,
        preserveRootState: false,
        preserveCurrentRoute: false,
        preserveStackHistory: false,
        preserveActiveTab: false,
        preserveRouteParams: false,
        requiresReconciliation: true,
        requiresFallback: true,
      });
    }

    // 4. Determine whether removed routes affect inactive history.
    const removedRoutes = update.removed.map(
      reference => reference.name,
    );

    const hasRemovedRoutes = update.removed.length > 0;

    if (hasRemovedRoutes) {
      reasons.push(
        'Removed routes may exist in inactive navigation history and must be reconciled.',
      );
    }

    // 5. Updated current screen configuration does not necessarily
    // require resetting the navigation state.
    if (compatibility.currentScreenComponentUpdated) {
      reasons.push(
        'The current screen component changed. Route state can be retained, but local component state is not guaranteed.',
      );
    }

    const requiresReconciliation =
      hasRemovedRoutes ||
      compatibility.currentScreenComponentUpdated;

    return this.createResult({
      snapshot,
      update,
      status: requiresReconciliation
        ? 'preserve-with-reconciliation'
        : 'preserve',
      reasons,
      preserveRootState: true,
      preserveCurrentRoute: true,
      preserveStackHistory: !hasRemovedRoutes,
      preserveActiveTab: true,
      preserveRouteParams: true,
      requiresReconciliation,
      requiresFallback: false,
      removedRoutes,
    });
  }

  private createResult<TState>(options: {
    snapshot: NavigationStateSnapshot<TState>;
    update: NavigationUpdatePlan;
    status: NavigationStatePreservationStatus;
    reasons: string[];
    preserveRootState: boolean;
    preserveCurrentRoute: boolean;
    preserveStackHistory: boolean;
    preserveActiveTab: boolean;
    preserveRouteParams: boolean;
    requiresReconciliation: boolean;
    requiresFallback: boolean;
    removedRoutes?: string[];
  }): NavigationStatePreservationPlan {
    return Object.freeze({
      status: options.status,
      sourceSnapshotId: options.snapshot.snapshotId,
      targetConfigurationVersion: options.update.nextVersion,

      preserveRootState: options.preserveRootState,
      preserveCurrentRoute: options.preserveCurrentRoute,
      preserveStackHistory: options.preserveStackHistory,
      preserveActiveTab: options.preserveActiveTab,
      preserveRouteParams: options.preserveRouteParams,

      requiresReconciliation: options.requiresReconciliation,
      requiresFallback: options.requiresFallback,

      removedRoutes: Object.freeze([
        ...(options.removedRoutes ?? []),
      ]),
      reasons: Object.freeze([...options.reasons]),
    });
  }
}
