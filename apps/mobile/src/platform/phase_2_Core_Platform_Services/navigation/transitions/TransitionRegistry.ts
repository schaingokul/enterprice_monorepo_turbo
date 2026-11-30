
import type {
  TransitionScreenIdentity,
  TransitionScreenController,
} from './TransitionTypes';


export interface TransitionRegistration {
  identity: TransitionScreenIdentity;
  controller: TransitionScreenController;
}


export class TransitionRegistry {

  /**
   * Primary registry.
   * Route key uniquely identifies a screen instance.
   */
  private readonly registrations = new Map<
    string,
    TransitionRegistration
  >();


  /**
   * Register a screen controller.
   *
   * Returns an unregister function that should be
   * called when the screen registration is removed.
   */
  register(
    identity: TransitionScreenIdentity,
    controller: TransitionScreenController,
  ): () => void {


    if (!identity.routeName?.trim()) {
      throw new Error(
        '[TransitionRegistry] Cannot register a screen without a routeName.',
      );
    }

     if (!identity.routeKey?.trim()) {
      throw new Error(
        `[TransitionRegistry] Cannot register "${identity.routeName}" without a routeKey.`,
      );
    }

    const routeKey = identity.routeKey;

    const registration: TransitionRegistration = {
      identity: { ...identity },
      controller,
    };

    this.registrations.set(routeKey, registration);

    return () => {

      const currentRegistration =
        this.registrations.get(routeKey);

      /**
       * Only unregister if the current registration
       * belongs to this controller.
       *
       * This prevents an old cleanup from removing
       * a newer registration for the same route key.
       */
       if (currentRegistration === registration) {
        this.registrations.delete(routeKey);
      }
    };
  }

   /**
   * Compare only identity fields supplied by the caller.
   */
  private matchesIdentity(
    registered: TransitionScreenIdentity,
    requested: TransitionScreenIdentity,
  ): boolean {

    return (
      registered.routeName === requested.routeName &&
      (
        requested.treeName === undefined ||
        registered.treeName === undefined ||
        registered.treeName === requested.treeName
      ) &&
      (
        requested.navigatorName === undefined ||
        registered.navigatorName === undefined ||
        registered.navigatorName === requested.navigatorName
      ) &&
      (
        requested.navigatorType === undefined ||
        registered.navigatorType === undefined ||
        registered.navigatorType === requested.navigatorType
      )
    );
  }


  /**
   * Find a controller by exact route key.
   */
  getByRouteKey(
    routeKey: string,
  ): TransitionScreenController | undefined {

    return this.registrations.get(routeKey)?.controller;
  }


  /**
   * Find a controller using screen identity.
   *
   * Route key is the preferred lookup method.
   * Route name fallback is allowed only when unique.
   */
get(
    identity: TransitionScreenIdentity,
  ): TransitionScreenController | undefined {

    if (identity.routeKey) {
      const registration =
        this.registrations.get(identity.routeKey);

      if (!registration) {
        return undefined;
      }

      // Validate any additional supplied identity fields.
      return this.matchesIdentity(
        registration.identity,
        identity,
      )
        ? registration.controller
        : undefined;
    }

      const matches = Array.from(
      this.registrations.values(),
    ).filter(registration =>
      this.matchesIdentity(
        registration.identity,
        identity,
      ),
    );

    /**
     * Never guess when multiple screens have
     * the same route identity.
     */
    if (matches.length !== 1) {
      return undefined;
    }
    return matches[0].controller;
  }


  /**
   * Get the complete registration.
   */
  getRegistration(
    routeKey: string,
  ): TransitionRegistration | undefined {

    return this.registrations.get(routeKey);
  }


  /**
   * Check whether a route is registered.
   */
  has(routeKey: string): boolean {
    return this.registrations.has(routeKey);
  }


  /**
   * Get the number of registered screens.
   */
  size(): number {
    return this.registrations.size;
  }


  /**
   * Return all registered screen identities.
   */
  getRegisteredScreens(): TransitionScreenIdentity[] {

    return Array.from(
      this.registrations.values(),
      registration => ({ ...registration.identity }),
    );
  }


  /**
   * Remove a specific registration.
   */
  unregister(routeKey: string): boolean {

    return this.registrations.delete(routeKey);
  }


  /**
   * Clear all registrations.
   */
  clear(): void {

    this.registrations.clear();
  }

}
