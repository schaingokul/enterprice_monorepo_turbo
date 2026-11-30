
/**
 * Framework-independent representation of navigation state.
 *
 * The actual state object is supplied by the navigation adapter.
 */
export interface NavigationStateSnapshotOptions<TState = unknown> {
  /**
   * Actual navigation state captured from the adapter.
   *
   * React Navigation state is treated as immutable.
   * We retain its reference rather than cloning it.
   */
  readonly state: TState;

  /**
   * Configuration version associated with this state.
   */
  readonly configurationVersion: number;

  /**
   * Currently focused screen name.
   */
  readonly currentRouteName?: string;

  /**
   * Complete active navigation hierarchy.
   *
   * Example:
   * ['HRMSRoot', 'MainTabs', 'HomeStack', 'EmployeeProfile']
   */
  readonly currentRoutePath: readonly string[];

  /**
   * Active navigator hierarchy.
   *
   * Example:
   * ['HRMSRoot', 'MainTabs', 'HomeStack']
   */
  readonly activeNavigatorPath: readonly string[];

  /**
   * Active tab route, if applicable.
   */
  readonly activeTab?: string;

  /**
   * Current screen parameters.
   */
  readonly currentRouteParams?:Object;
}

/**
 * Immutable navigation state snapshot.
 */
export interface NavigationStateSnapshot<TState = unknown>
  extends NavigationStateSnapshotOptions<TState> {
  /**
   * Unique snapshot identifier.
   */
  readonly snapshotId: string;

  /**
   * Capture timestamp.
   */
  readonly capturedAt: number;
}

/**
 * Creates a navigation state snapshot.
 */
export function createNavigationStateSnapshot<TState>(
  options: NavigationStateSnapshotOptions<TState>,
): NavigationStateSnapshot<TState> {
  if (!options || typeof options !== 'object') {
    throw new Error(
      '[NavigationStateSnapshot] Snapshot options are required.',
    );
  }

  if (
    !Number.isInteger(options.configurationVersion) ||
    options.configurationVersion < 1
  ) {
    throw new Error(
      '[NavigationStateSnapshot] Invalid configuration version.',
    );
  }

  if (!Array.isArray(options.currentRoutePath)) {
    throw new Error(
      '[NavigationStateSnapshot] Current route path must be an array.',
    );
  }

  if (!Array.isArray(options.activeNavigatorPath)) {
    throw new Error(
      '[NavigationStateSnapshot] Active navigator path must be an array.',
    );
  }

  if (
    options.currentRoutePath.some(
      name => typeof name !== 'string' || !name.trim(),
    )
  ) {
    throw new Error(
      '[NavigationStateSnapshot] Invalid route path.',
    );
  }

  if (
    options.activeNavigatorPath.some(
      name => typeof name !== 'string' || !name.trim(),
    )
  ) {
    throw new Error(
      '[NavigationStateSnapshot] Invalid navigator path.',
    );
  }

  if (
    options.currentRouteName !== undefined &&
    (
      typeof options.currentRouteName !== 'string' ||
      !options.currentRouteName.trim()
    )
  ) {
    throw new Error(
      '[NavigationStateSnapshot] Invalid current route name.',
    );
  }

  if (
    options.currentRouteParams !== undefined &&
    (
      options.currentRouteParams === null ||
      typeof options.currentRouteParams !== 'object' ||
      Array.isArray(options.currentRouteParams)
    )
  ) {
    throw new Error(
      '[NavigationStateSnapshot] Invalid current route parameters.',
    );
  }

  if (
    options.currentRouteName &&
    options.currentRoutePath.length > 0 &&
    options.currentRoutePath[
      options.currentRoutePath.length - 1
    ] !== options.currentRouteName
  ) {
    throw new Error(
      '[NavigationStateSnapshot] Current route name does not match the route path.',
    );
  }

  const snapshotId =
    `navigation-state-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 9)}`;

  return Object.freeze({
    ...options,

    currentRoutePath: Object.freeze([
      ...options.currentRoutePath,
    ]),

    activeNavigatorPath: Object.freeze([
      ...options.activeNavigatorPath,
    ]),

    currentRouteParams: options.currentRouteParams
      ? Object.freeze({
          ...options.currentRouteParams,
        })
      : undefined,

    snapshotId,
    capturedAt: Date.now(),
  });
}
