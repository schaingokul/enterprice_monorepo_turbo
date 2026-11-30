
import type { NavigationUpdatePlan } from '../configuration/NavigationUpdatePlan';
import type { NavigationStateSnapshot } from './NavigationStateSnapshot';
import type {
  NavigationStatePreservationPlan,
} from './NavigationStatePreserver';

export interface ReconciliationResult<TState> {
  readonly success: boolean;
  readonly state: TState | null;
  readonly sourceSnapshotId: string;
  readonly targetConfigurationVersion: number;
  readonly removedRouteNames: readonly string[];
  readonly preservedRouteNames: readonly string[];
  readonly activeRoutePreserved: boolean;
  readonly requiresFallback: boolean;
  readonly reason?: string;
}

export interface NavigationStateReconcilerOptions<TState> {
  /**
   * Framework-specific state transformation.
   *
   * The callback must return a new state object.
   * It must not mutate the original navigation state.
   */
  readonly transformState: (
    state: TState,
    context: NavigationStateReconciliationContext,
  ) => TState;

  /**
   * Checks whether the resulting state still points to a valid route.
   */
  readonly isActiveRouteValid: (state: TState) => boolean;

  /**
   * Optional extraction of route names for diagnostics.
   */
  readonly getRouteNames?: (state: TState) => readonly string[];
}

export interface NavigationStateReconciliationContext {
  readonly update: NavigationUpdatePlan;
  readonly preservation: NavigationStatePreservationPlan;
}

export class NavigationStateReconciler {
  reconcile<TState>(
    snapshot: NavigationStateSnapshot<TState>,
    update: NavigationUpdatePlan,
    preservation: NavigationStatePreservationPlan,
    options: NavigationStateReconcilerOptions<TState>,
  ): ReconciliationResult<TState> {
    // 1. Validate input versions.
    if (
      snapshot.configurationVersion !== update.previousVersion
    ) {
      throw new Error(
        '[NavigationStateReconciler] Snapshot version mismatch.',
      );
    }

    if (
      preservation.sourceSnapshotId !== snapshot.snapshotId
    ) {
      throw new Error(
        '[NavigationStateReconciler] Preservation plan belongs to another snapshot.',
      );
    }

    if (
      preservation.targetConfigurationVersion !== update.nextVersion
    ) {
      throw new Error(
        '[NavigationStateReconciler] Target configuration version mismatch.',
      );
    }

    // 2. Handle cases where the existing state cannot be preserved.
    if (
      preservation.requiresFallback ||
      preservation.status === 'fallback-required' ||
      preservation.status === 'state-unavailable'
    ) {
      return this.createFailureResult(
        snapshot,
        update,
        'Existing navigation state cannot safely be preserved.',
      );
    }

    if (!preservation.preserveRootState) {
      return this.createFailureResult(
        snapshot,
        update,
        'Root navigation state preservation is disabled.',
      );
    }

    // 3. Reconcile the state using a framework-specific transformer.
    const context: NavigationStateReconciliationContext = {
      update,
      preservation,
    };

    const reconciledState = options.transformState(
      snapshot.state,
      context,
    );

    if (reconciledState == null) {
      return this.createFailureResult(
        snapshot,
        update,
        'State transformation returned an empty navigation state.',
      );
    }

    // 4. Verify that the active route remains valid.
    const activeRoutePreserved =
      options.isActiveRouteValid(reconciledState);

    if (
      preservation.preserveCurrentRoute &&
      !activeRoutePreserved
    ) {
      return this.createFailureResult(
        snapshot,
        update,
        'Reconciliation removed or invalidated the active route.',
      );
    }

    // 5. Collect diagnostics.
    const removedRouteNames = Object.freeze([
      ...new Set(preservation.removedRoutes),
    ]);

    const preservedRouteNames = Object.freeze([
      ...(options.getRouteNames?.(reconciledState) ?? []),
    ]);

    return Object.freeze({
      success: true,
      state: reconciledState,
      sourceSnapshotId: snapshot.snapshotId,
      targetConfigurationVersion: update.nextVersion,
      removedRouteNames,
      preservedRouteNames,
      activeRoutePreserved,
      requiresFallback: false,
    });
  }

  private createFailureResult<TState>(
    snapshot: NavigationStateSnapshot<TState>,
    update: NavigationUpdatePlan,
    reason: string,
  ): ReconciliationResult<TState> {
    return Object.freeze({
      success: false,
      state: null,
      sourceSnapshotId: snapshot.snapshotId,
      targetConfigurationVersion: update.nextVersion,
      removedRouteNames: Object.freeze([]),
      preservedRouteNames: Object.freeze([]),
      activeRoutePreserved: false,
      requiresFallback: true,
      reason,
    });
  }
}
