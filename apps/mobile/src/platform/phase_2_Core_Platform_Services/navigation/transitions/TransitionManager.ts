
// import {TransitionRegistry} from './TransitionRegistry';

// import {
//   DEFAULT_TRANSITION_CONFIG,
//   type ScreenTransitionConfig,
// } from './TransitionConfig';

// import {
//   TransitionTreeResolver,
// } from './tree/TransitionTreeResolver';

// import type {
//   TransitionAnimationResult,
//   TransitionContext,
//   TransitionListener,
//   TransitionRequest,
//   TransitionScreenController,
//   TransitionScreenIdentity,
//   TransitionStatus,
//   TransitionMode,
// } from './TransitionTypes';

// /**
//  * Executes the actual navigation operation.
//  *
//  * NavigationEngine supplies this callback.
//  * TransitionManager does not directly call React Navigation.
//  */
// export type NavigationExecutor = () => Promise<unknown>;

// /**
//  * Resolves the currently focused screen.
//  */
// export type CurrentRouteResolver =
//   () => TransitionScreenIdentity | undefined;

// /**
//  * A screen controller together with its actual identity.
//  */
// interface ResolvedScreenController {
//   identity: TransitionScreenIdentity;
//   controller: TransitionScreenController;
// }

// export class TransitionManager {
//   private readonly registry: TransitionRegistry;

//   private readonly configResolver: TransitionTreeResolver;

//   private activeContext?: TransitionContext;

//   private active = false;

//   private readonly registrationTimeout: number;

//   private readonly preventConcurrentTransitions: boolean;

//   private readonly listeners = new Set<TransitionListener>();

//   constructor(
//     registry: TransitionRegistry,
//     configResolver: TransitionTreeResolver,
//   ) {
//     this.registry = registry;
//     this.configResolver = configResolver;

//     this.registrationTimeout =
//       DEFAULT_TRANSITION_CONFIG.registrationTimeout ?? 3000;

//     this.preventConcurrentTransitions =
//       DEFAULT_TRANSITION_CONFIG.preventConcurrentTransitions ?? true;
//   }

//   /**
//    * Execute navigation with transition coordination.
//    *
//    * The NavigationEngine supplies:
//    * - The navigation operation.
//    * - A resolver for the currently focused route.
//    *
//    * The manager coordinates outgoing and incoming animations.
//    */
//   async execute(
//     request: TransitionRequest,
//     navigate: NavigationExecutor,
//     resolveCurrentRoute: CurrentRouteResolver,
//     listener?: TransitionListener,
//   ): Promise<TransitionContext> {
//     const context: TransitionContext = {
//       request,
//       status: 'preparing',
//       startedAt: Date.now(),
//     };

//     if (listener) {
//       this.listeners.add(listener);
//     }

//     // --------------------------------------------
//     // PREVENT CONCURRENT TRANSITIONS
//     // --------------------------------------------

//     if (this.active) {
//       context.status = 'failed';

//       context.error = this.preventConcurrentTransitions
//         ? 'Another navigation transition is already running.'
//         : 'Concurrent transition execution is not supported yet.';

//       context.completedAt = Date.now();

//       this.notifyError(
//         context,
//         new Error(context.error),
//       );

//       this.removeListener(listener);

//       return context;
//     }

//     this.active = true;
//     this.activeContext = context;

//     try {
//       // --------------------------------------------
//       // GLOBAL TRANSITIONS DISABLED
//       // --------------------------------------------

//       if (!DEFAULT_TRANSITION_CONFIG.enabled) {
//         this.updateStatus(context, 'navigating');

//         await navigate();

//         this.updateStatus(context, 'completed');

//         return context;
//       }

//       // --------------------------------------------
//       // RESOLVE OUTGOING SCREEN CONFIGURATION
//       // --------------------------------------------

//       const outgoingIdentity = request.from;

//       const outgoingRegistration =
//         outgoingIdentity?.routeKey
//           ? this.registry.getRegistration(
//               outgoingIdentity.routeKey,
//             )
//           : undefined;

//       const resolvedOutgoingIdentity =
//         outgoingRegistration?.identity ?? outgoingIdentity;

//       const outgoingConfig = this.resolveScreenConfig(
//         resolvedOutgoingIdentity,
//       );

//       const outgoingController =
//         outgoingRegistration?.controller ??
//         this.getController(resolvedOutgoingIdentity);

//       const shouldAnimateExit =
//         outgoingConfig.enabled !== false &&
//         outgoingController !== undefined;

//       // --------------------------------------------
//       // RESOLVE TRANSITION MODE
//       // --------------------------------------------

//       const mode: TransitionMode =
//         outgoingConfig.mode ??
//         DEFAULT_TRANSITION_CONFIG.default.mode ??
//         'sequential';

//       // --------------------------------------------
//       // SEQUENTIAL MODE
//       // --------------------------------------------

//       if (mode === 'sequential') {
//         // Exit outgoing screen first.
//         if (shouldAnimateExit && outgoingController) {
//           this.updateStatus(context, 'exiting');

//           const exitResult =
//             await outgoingController.exit();

//           if (this.isCancelled(context)) {
//             return context;
//           }

//           if (!exitResult.finished) {
//             return this.cancelContext(
//               context,
//               exitResult,
//             );
//           }
//         }

//         // Navigate after outgoing animation.
//         this.updateStatus(context, 'navigating');

//         await navigate();

//         if (this.isCancelled(context)) {
//           return context;
//         }

//         // Resolve and animate incoming screen.
//         return await this.runIncomingAnimation(
//           context,
//           resolveCurrentRoute,
//         );
//       }

//       // --------------------------------------------
//       // PARALLEL MODE
//       // --------------------------------------------

//       this.updateStatus(context, 'exiting');

//       const exitPromise: Promise<TransitionAnimationResult> =
//         shouldAnimateExit && outgoingController
//           ? outgoingController.exit()
//           : Promise.resolve({
//               finished: true,
//             });

//       this.updateStatus(context, 'navigating');

//       const [exitResult] = await Promise.all([
//         exitPromise,
//         navigate(),
//       ]);

//       if (this.isCancelled(context)) {
//         return context;
//       }

//       if (!exitResult.finished) {
//         return this.cancelContext(
//           context,
//           exitResult,
//         );
//       }

//       return await this.runIncomingAnimation(
//         context,
//         resolveCurrentRoute,
//       );

//     } catch (error) {
//       if (this.isCancelled(context)) {
//         return context;
//       }

//       const normalizedError =
//         error instanceof Error
//           ? error
//           : new Error(String(error));

//       context.status = 'failed';

//       context.error = normalizedError.message;

//       context.completedAt = Date.now();

//       this.cancelScreenControllers(context);

//       this.notifyError(
//         context,
//         normalizedError,
//       );

//       return context;

//     } finally {
//       if (this.activeContext === context) {
//         this.activeContext = undefined;
//         this.active = false;
//       }

//       this.removeListener(listener);
//     }
//   }

//   // ==================================================
//   // CONFIGURATION RESOLUTION
//   // ==================================================

//   /**
//    * Resolve a screen's transition configuration.
//    *
//    * The application tree name and navigator identity
//    * must be supplied by the screen registration.
//    *
//    * If the identity is incomplete, use global defaults.
//    */
//   private resolveScreenConfig(
//     identity?: TransitionScreenIdentity,
//   ): ScreenTransitionConfig {
//     if (
//       !identity?.treeName ||
//       !identity.navigatorName ||
//       !identity.navigatorType
//     ) {
//       return DEFAULT_TRANSITION_CONFIG.default;
//     }

//     return this.configResolver.resolve(
//       identity.treeName,
//       identity.navigatorName,
//       identity.navigatorType,
//       identity.routeName,
//     );
//   }

//   // ==================================================
//   // INCOMING SCREEN
//   // ==================================================

//   /**
//    * Identify and animate the incoming screen.
//    *
//    * The actual focused route is resolved after navigation.
//    * Its route key is used to find the registered controller.
//    */
//   private async runIncomingAnimation(
//     context: TransitionContext,
//     resolveCurrentRoute: CurrentRouteResolver,
//   ): Promise<TransitionContext> {
//     this.updateStatus(context, 'entering');

//     const incoming =
//       await this.waitForController(
//         context,
//         resolveCurrentRoute,
//       );

//     if (this.isCancelled(context)) {
//       return context;
//     }

//     if (!incoming) {
//       throw new Error(
//         `Incoming screen "${context.request.to?.routeName ?? 'unknown'}" was not registered and focused within ${this.registrationTimeout}ms.`,
//       );
//     }

//     // Resolve the actual incoming screen's configuration.
//     const incomingRegistration =
//       incoming.identity.routeKey
//         ? this.registry.getRegistration(
//             incoming.identity.routeKey,
//           )
//         : undefined;

//     const resolvedIncomingIdentity =
//       incomingRegistration?.identity ?? incoming.identity;

//     const incomingConfig = this.resolveScreenConfig(
//       resolvedIncomingIdentity,
//     );

//     // Screen-level transitions may be disabled.
//     if (incomingConfig.enabled === false) {
//       this.updateStatus(context, 'completed');

//       return context;
//     }

//     const incomingController =
//       incomingRegistration?.controller ??
//       incoming.controller;

//     const enterResult =
//       await incomingController.enter();

//     if (this.isCancelled(context)) {
//       return context;
//     }

//     if (!enterResult.finished) {
//       return this.cancelContext(
//         context,
//         enterResult,
//       );
//     }

//     this.updateStatus(context, 'completed');

//     return context;
//   }

//   /**
//    * Wait until React Navigation reports the destination
//    * as the focused route and its controller is registered.
//    */
//   private async waitForController(
//     context: TransitionContext,
//     resolveCurrentRoute: CurrentRouteResolver,
//   ): Promise<ResolvedScreenController | undefined> {
//     const startedAt = Date.now();

//     const fromRouteKey =
//       context.request.from?.routeKey;

//     const target =
//       context.request.to;

//     while (
//       Date.now() - startedAt < this.registrationTimeout
//     ) {
//       if (this.isCancelled(context)) {
//         return undefined;
//       }

//       const currentRoute =
//         resolveCurrentRoute();

//       if (currentRoute) {
//         const expectedRouteMatches =
//           !target?.routeName ||
//           currentRoute.routeName === target.routeName;

//         const expectedKeyMatches =
//           !target?.routeKey ||
//           currentRoute.routeKey === target.routeKey;

//         const routeChanged =
//           !fromRouteKey ||
//           currentRoute.routeKey !== fromRouteKey;

//         if (
//           expectedRouteMatches &&
//           expectedKeyMatches &&
//           routeChanged
//         ) {
          
//           const registration = currentRoute.routeKey
//               ? this.registry.getRegistration(
//                   currentRoute.routeKey,
//                 )
//               : undefined;

//             if (registration) {
//               return {
//                 identity: registration.identity,
//                 controller: registration.controller,
//               };
//             }

//         }
//       }

//       await this.wait(50);
//     }

//     return undefined;
//   }

//   // ==================================================
//   // CONTROLLER MANAGEMENT
//   // ==================================================

//   /**
//    * Find a registered screen controller.
//    */
//   private getController(
//     identity?: TransitionScreenIdentity,
//   ): TransitionScreenController | undefined {
//     if (!identity) {
//       return undefined;
//     }

//     return this.registry.get(identity);
//   }

//   /**
//    * Cancel the active transition.
//    */
//   cancel(): void {
//     const context = this.activeContext;

//     if (!context) {
//       return;
//     }

//     this.cancelScreenControllers(context);

//     context.status = 'cancelled';

//     context.error = 'Transition cancelled.';

//     context.completedAt = Date.now();

//     this.notifyStatus(context);
//   }

//   /**
//    * Cancel outgoing and incoming controllers.
//    */
//   private cancelScreenControllers(
//     context: TransitionContext,
//   ): void {
//     const outgoing =
//       this.getController(context.request.from);

//     const incoming =
//       this.getController(context.request.to);

//     outgoing?.cancel();

//     if (incoming !== outgoing) {
//       incoming?.cancel();
//     }
//   }

//   /**
//    * Determine whether this execution was cancelled.
//    */
//   private isCancelled(
//     context: TransitionContext,
//   ): boolean {
//     return context.status === 'cancelled';
//   }

//   /**
//    * Convert an unsuccessful animation result
//    * into a cancelled transition.
//    */
//   private cancelContext(
//     context: TransitionContext,
//     result: TransitionAnimationResult,
//   ): TransitionContext {
//     context.status = 'cancelled';

//     context.error =
//       result.reason ??
//       'Transition animation was cancelled.';

//     context.completedAt = Date.now();

//     this.notifyStatus(context);

//     return context;
//   }

//   // ==================================================
//   // LIFECYCLE
//   // ==================================================

//   /**
//    * Update transition lifecycle.
//    */
//   private updateStatus(
//     context: TransitionContext,
//     status: TransitionStatus,
//   ): void {
//     context.status = status;

//     if (status === 'completed') {
//       context.completedAt = Date.now();

//       this.notifyComplete(context);

//       return;
//     }

//     this.notifyStatus(context);
//   }

//   /**
//    * Subscribe to transition lifecycle events.
//    */
//   addListener(
//     listener: TransitionListener,
//   ): () => void {
//     this.listeners.add(listener);

//     return () => {
//       this.listeners.delete(listener);
//     };
//   }

//   /**
//    * Get the active transition context.
//    */
//   getCurrentContext(): TransitionContext | undefined {
//     return this.activeContext;
//   }

//   /**
//    * Check whether a transition is active.
//    */
//   isTransitioning(): boolean {
//     return this.active;
//   }

//   /**
//    * Small asynchronous polling delay.
//    */
//   private wait(
//     milliseconds: number,
//   ): Promise<void> {
//     return new Promise(resolve => {
//       setTimeout(resolve, milliseconds);
//     });
//   }

//   /**
//    * Remove temporary listener.
//    */
//   private removeListener(
//     listener?: TransitionListener,
//   ): void {
//     if (listener) {
//       this.listeners.delete(listener);
//     }
//   }

//   // ==================================================
//   // LISTENER NOTIFICATIONS
//   // ==================================================

//   /**
//    * Notify status listeners.
//    */
//   private notifyStatus(
//     context: TransitionContext,
//   ): void {
//     this.listeners.forEach(listener => {
//       listener.onStatusChange?.(context);
//     });
//   }

//   /**
//    * Notify completion listeners.
//    */
//   private notifyComplete(
//     context: TransitionContext,
//   ): void {
//     this.notifyStatus(context);

//     this.listeners.forEach(listener => {
//       listener.onComplete?.(context);
//     });
//   }

//   /**
//    * Notify error listeners.
//    */
//   private notifyError(
//     context: TransitionContext,
//     error: Error,
//   ): void {
//     this.notifyStatus(context);

//     this.listeners.forEach(listener => {
//       listener.onError?.(context, error);
//     });
//   }
// }


import { TransitionRegistry } from './TransitionRegistry';

import {
  DEFAULT_TRANSITION_CONFIG,
  type ScreenTransitionConfig,
} from './TransitionConfig';

import {
  TransitionTreeResolver,
} from './tree/TransitionTreeResolver';

import type {
  TransitionAnimationResult,
  TransitionContext,
  TransitionListener,
  TransitionRequest,
  TransitionScreenController,
  TransitionScreenIdentity,
  TransitionStatus,
  TransitionMode,
} from './TransitionTypes';

import type { NavigatorType } from '../models/Navigator';

/**
 * Executes the actual navigation operation.
 *
 * NavigationEngine supplies this callback.
 * TransitionManager does not directly call React Navigation.
 */
export type NavigationExecutor = () => Promise<unknown>;

/**
 * Resolves the currently focused screen.
 */
export type CurrentRouteResolver =
  () => TransitionScreenIdentity | undefined;

/**
 * A screen controller together with its actual identity.
 */
interface ResolvedScreenController {
  identity: TransitionScreenIdentity;
  controller: TransitionScreenController;
}

export class TransitionManager {
  private readonly registry: TransitionRegistry;

  private readonly configResolver: TransitionTreeResolver;

  private activeContext?: TransitionContext;

  private active = false;

  private readonly registrationTimeout: number;

  private readonly preventConcurrentTransitions: boolean;

  private readonly listeners = new Set<TransitionListener>();

  private activeOutgoingController?: TransitionScreenController;

private activeIncomingController?: TransitionScreenController;

private executionListeners = new Map<
  TransitionContext,
  TransitionListener
>();

  constructor(
    registry: TransitionRegistry,
    configResolver: TransitionTreeResolver,
  ) {
    this.registry = registry;
    this.configResolver = configResolver;

    this.registrationTimeout =
      DEFAULT_TRANSITION_CONFIG.registrationTimeout ?? 3000;

    this.preventConcurrentTransitions =
      DEFAULT_TRANSITION_CONFIG.preventConcurrentTransitions ?? true;
  }

  // ==================================================
  // NAVIGATION EXECUTION
  // ==================================================

  /**
   * Execute navigation with transition coordination.
   *
   * Transitions are opt-in.
   * If neither screen requires a transition,
   * normal navigation is executed directly.
   */
  async execute(
  request: TransitionRequest,
  navigate: NavigationExecutor,
  resolveCurrentRoute: CurrentRouteResolver,
  listener?: TransitionListener,
): Promise<TransitionContext> {

  const context: TransitionContext = {
    request,
    status: 'preparing',
    startedAt: Date.now(),
  };

  // Register execution-specific listener.
  if (listener) {
    this.executionListeners.set(context, listener);
  }

  // --------------------------------------------
  // PREVENT CONCURRENT TRANSITIONS
  // --------------------------------------------

  if (this.active) {
    context.status = 'failed';

    context.error = this.preventConcurrentTransitions
      ? 'Another navigation transition is already running.'
      : 'Concurrent transition execution is not supported yet.';

    context.completedAt = Date.now();

    this.notifyError(
      context,
      new Error(context.error),
    );

    this.executionListeners.delete(context);

    return context;
  }

  this.active = true;
  this.activeContext = context;

  try {

    // --------------------------------------------
    // CAPTURE SOURCE ROUTE
    // --------------------------------------------

    // Capture before navigation begins.
    const sourceRouteKey =
      request.from?.routeKey ??
      resolveCurrentRoute()?.routeKey;

    // --------------------------------------------
    // RESOLVE OUTGOING SCREEN
    // --------------------------------------------

    const outgoingIdentity = request.from;

    const outgoingRegistration =
      outgoingIdentity?.routeKey
        ? this.registry.getRegistration(
            outgoingIdentity.routeKey,
          )
        : undefined;

    const resolvedOutgoingIdentity =
      outgoingRegistration?.identity ?? outgoingIdentity;

    const outgoingConfig = this.resolveScreenConfig(
      resolvedOutgoingIdentity,
    );

    const outgoingController =
      outgoingRegistration?.controller ??
      this.getController(resolvedOutgoingIdentity);

    const shouldAnimateExit =
      outgoingConfig.enabled === true &&
      outgoingController !== undefined;

    this.activeOutgoingController =
      shouldAnimateExit
        ? outgoingController
        : undefined;

    // --------------------------------------------
    // RESOLVE INCOMING SCREEN CONFIGURATION
    // --------------------------------------------

    const incomingIdentityIsComplete =
      this.hasNavigatorIdentity(request.to);

    const incomingConfig = this.resolveScreenConfig(
      request.to,
    );

    const shouldAnimateEnter =
      incomingIdentityIsComplete &&
      incomingConfig.enabled === true;

    // --------------------------------------------
    // NORMAL NAVIGATION
    // --------------------------------------------

   if (!shouldAnimateExit && !shouldAnimateEnter) {
  this.updateStatus(context, 'navigating');

  await navigate();

  if (this.isCancelled(context)) {
    return context;
  }

  this.updateStatus(context, 'completed');
  return context;
}

    // --------------------------------------------
    // RESOLVE TRANSITION MODE
    // --------------------------------------------

    const mode: TransitionMode =
      (shouldAnimateExit
        ? outgoingConfig.mode
        : incomingConfig.mode) ??
      DEFAULT_TRANSITION_CONFIG.default?.mode ??
      'sequential';

    // --------------------------------------------
    // SEQUENTIAL MODE
    // --------------------------------------------

    if (mode === 'sequential') {

      // Exit outgoing screen first.
      if (shouldAnimateExit && outgoingController) {

        this.updateStatus(context, 'exiting');

        const exitResult =
          await outgoingController.exit();

        if (this.isCancelled(context)) {
          return context;
        }

        if (!exitResult.finished) {
          return this.handleAnimationResult(
            context,
            exitResult,
          );
        }
      }

      if (this.isCancelled(context)) {
        return context;
      }

      // Navigate after outgoing animation.
      this.updateStatus(context, 'navigating');

      await navigate();

      if (this.isCancelled(context)) {
        return context;
      }

      // Resolve actual incoming route.
      return await this.runIncomingAnimation(
        context,
        resolveCurrentRoute,
        sourceRouteKey,
      );
    }

    // --------------------------------------------
    // PARALLEL MODE
    // --------------------------------------------

    this.updateStatus(context, 'exiting');

    // Start exit operation.
    const exitPromise: Promise<TransitionAnimationResult> =
      Promise.resolve().then(() => {

        if (this.isCancelled(context)) {
          return {
            finished: false,
            cancelled: true,
            reason: 'Transition cancelled.',
          };
        }

        return shouldAnimateExit && outgoingController
          ? outgoingController.exit()
          : {
              finished: true,
            };
      });

    // Start navigation operation independently.
    const navigationPromise = Promise.resolve().then(
      async () => {

        if (this.isCancelled(context)) {
          return;
        }

        await navigate();
      },
    );

    this.updateStatus(context, 'navigating');

    // Wait for both operations.
    const results = await Promise.allSettled([
      exitPromise,
      navigationPromise,
    ]);

    if (this.isCancelled(context)) {
      return context;
    }

    const [exitOutcome, navigationOutcome] = results;

    // Navigation failure.
    if (navigationOutcome.status === 'rejected') {
      throw navigationOutcome.reason;
    }

    // Exit animation failure.
    if (exitOutcome.status === 'rejected') {
      throw exitOutcome.reason;
    }

    // Exit animation unsuccessful.
    if (!exitOutcome.value.finished) {
      return this.handleAnimationResult(
        context,
        exitOutcome.value,
      );
    }

    // Resolve incoming screen.
    return await this.runIncomingAnimation(
      context,
      resolveCurrentRoute,
      sourceRouteKey,
    );

  } catch (error) {

    if (this.isCancelled(context)) {
      return context;
    }

    const normalizedError =
      error instanceof Error
        ? error
        : new Error(String(error));

    context.status = 'failed';

    context.error = normalizedError.message;

    context.completedAt = Date.now();

    this.cancelScreenControllers(context);

    this.notifyError(
      context,
      normalizedError,
    );

    return context;

  } finally {

    if (this.activeContext === context) {
      this.activeContext = undefined;
      this.active = false;
    }

    this.activeOutgoingController = undefined;
    this.activeIncomingController = undefined;

    this.executionListeners.delete(context);
  }
}

  /**
 * Return permanent and execution-specific listeners.
 */
private getAllListeners(
  context: TransitionContext,
): TransitionListener[] {

  const executionListener =
    this.executionListeners.get(context);

  return Array.from(
    new Set([
      ...this.listeners,
      ...(executionListener ? [executionListener] : []),
    ]),
  );
}

  // ==================================================
  // CONFIGURATION RESOLUTION
  // ==================================================

  /**
   * Check whether an identity contains enough information
   * to resolve its navigator and screen configuration.
   */

  private hasNavigatorIdentity(
    identity?: TransitionScreenIdentity,
  ): identity is TransitionScreenIdentity & {
    treeName: string;
    navigatorName: string;
    navigatorType: NavigatorType;
  } {
    return Boolean(
      identity?.treeName &&
      identity?.navigatorName &&
      identity?.navigatorType
    );
  }

 /**
 * Resolve a screen's transition configuration.
 *
 * The tree name is required because NavigationTreeRegistry
 * may contain multiple navigation trees.
 */

  private resolveScreenConfig(
    identity?: TransitionScreenIdentity,
  ): ScreenTransitionConfig {
    if (!this.hasNavigatorIdentity(identity)) {
      return {
        ...DEFAULT_TRANSITION_CONFIG.default,
        enabled: false,
      };
    }

    return this.configResolver.resolve(
      identity.treeName,
      identity.navigatorName,
      identity.navigatorType,
      identity.routeName,
    );
  }

  // ==================================================
  // INCOMING SCREEN
  // ==================================================

  /**
   * Identify and animate the incoming screen.
   *
   * First resolve the actual focused route.
   * Then check its configuration.
   * Only enabled screens wait for controller registration.
   */
    private async runIncomingAnimation(
  context: TransitionContext,
  resolveCurrentRoute: CurrentRouteResolver,
  sourceRouteKey?: string,
): Promise<TransitionContext> {

  // --------------------------------------------
  // CHECK WHETHER ENTRANCE ANIMATION IS ENABLED
  // --------------------------------------------

  const targetIdentity = context.request.to;

  const targetConfig = targetIdentity
    ? this.resolveScreenConfig(targetIdentity)
    : undefined;

  // No entrance animation is configured.
  // Navigation has already completed, so no need to wait
  // for route focus or controller registration.
  if (targetConfig?.enabled !== true) {
    if (this.isCancelled(context)) {
      return context;
    }

    this.updateStatus(context, 'completed');
    return context;
  }

  // --------------------------------------------
  // WAIT FOR THE ACTUAL INCOMING ROUTE
  // --------------------------------------------

  this.updateStatus(context, 'entering');

  const incomingIdentity = await this.waitForIncomingRoute(
    context,
    resolveCurrentRoute,
    sourceRouteKey,
  );

  if (this.isCancelled(context)) {
    return context;
  }

  if (!incomingIdentity) {
    throw new Error(
      `Incoming screen "${targetIdentity?.routeName ?? 'unknown'}" was not focused within ${this.registrationTimeout}ms.`,
    );
  }

  // --------------------------------------------
  // RESOLVE ACTUAL INCOMING CONFIGURATION
  // --------------------------------------------

  const incomingConfig = this.resolveScreenConfig(
    incomingIdentity,
  );

  if (incomingConfig.enabled !== true) {
    this.updateStatus(context, 'completed');
    return context;
  }

  // --------------------------------------------
  // WAIT FOR THE SCREEN CONTROLLER
  // --------------------------------------------

  const incoming = await this.waitForController(
    context,
    incomingIdentity,
  );

  if (this.isCancelled(context)) {
    return context;
  }

  if (!incoming) {
    throw new Error(
      `Transition controller for screen "${incomingIdentity.routeName}" was not registered within ${this.registrationTimeout}ms.`,
    );
  }

  this.activeIncomingController = incoming.controller;

  // --------------------------------------------
  // RUN ENTRANCE ANIMATION
  // --------------------------------------------

  const enterResult = await incoming.controller.enter();

  if (this.isCancelled(context)) {
    return context;
  }

  if (!enterResult.finished) {
    return this.handleAnimationResult(
      context,
      enterResult,
    );
  }

  this.updateStatus(context, 'completed');

  return context;
}

  /**
   * Wait for React Navigation to report the destination
   * as the currently focused route.
   *
   * This deliberately does not require a controller.
   * A disabled screen may not register one.
   */

  private async waitForIncomingRoute(
  context: TransitionContext,
  resolveCurrentRoute: CurrentRouteResolver,
  sourceRouteKey?: string,
): Promise<TransitionScreenIdentity | undefined> {

  const startedAt = Date.now();
  const target = context.request.to;

  while (
    Date.now() - startedAt < this.registrationTimeout
  ) {
    if (this.isCancelled(context)) {
      return undefined;
    }

    const currentRoute = resolveCurrentRoute();

    if (currentRoute) {

      const expectedRouteMatches =
        !target?.routeName ||
        currentRoute.routeName === target.routeName;

      const expectedKeyMatches =
        !target?.routeKey ||
        currentRoute.routeKey === target.routeKey;

      const expectedTreeMatches =
        !target?.treeName ||
        currentRoute.treeName === target.treeName;

      const expectedNavigatorMatches =
        !target?.navigatorName ||
        currentRoute.navigatorName === target.navigatorName;

      const expectedNavigatorTypeMatches =
        !target?.navigatorType ||
        currentRoute.navigatorType === target.navigatorType;

      // Check whether the focused route has changed.
      const routeChanged =
        sourceRouteKey !== undefined &&
        currentRoute.routeKey !== sourceRouteKey;

      // Allow intentional navigation to the same route.
      const sameRouteAllowed =
        (context.request.action === 'navigate' ||
          context.request.action === 'jumpTo') &&
        Boolean(target?.routeName) &&
        expectedRouteMatches &&
        expectedKeyMatches &&
        expectedTreeMatches &&
        expectedNavigatorMatches &&
        expectedNavigatorTypeMatches;

      if (
        expectedRouteMatches &&
        expectedKeyMatches &&
        expectedTreeMatches &&
        expectedNavigatorMatches &&
        expectedNavigatorTypeMatches &&
        (routeChanged || sameRouteAllowed)
      ) {
        return currentRoute;
      }
    }

    await this.wait(50);
  }

  return undefined;
}

  /**
   * Wait for a controller belonging to an already
   * focused and transition-enabled screen.
   */
  private async waitForController(
    context: TransitionContext,
    identity: TransitionScreenIdentity,
  ): Promise<ResolvedScreenController | undefined> {
    const startedAt = Date.now();

    while (
      Date.now() - startedAt < this.registrationTimeout
    ) {
      if (this.isCancelled(context)) {
        return undefined;
      }

      const registration = identity.routeKey
        ? this.registry.getRegistration(identity.routeKey)
        : undefined;

      const controller =
        registration?.controller ??
        this.getController(identity);

      if (controller) {
        return {
          identity: registration?.identity ?? identity,
          controller,
        };
      }

      await this.wait(50);
    }

    return undefined;
  }

  // ==================================================
  // CONTROLLER MANAGEMENT
  // ==================================================

  /**
   * Find a registered screen controller.
   */
  private getController(
    identity?: TransitionScreenIdentity,
  ): TransitionScreenController | undefined {
    if (!identity) {
      return undefined;
    }

    return this.registry.get(identity);
  }

  /**
   * Cancel the active transition.
   */
  cancel(): void {

  const context = this.activeContext;

  if (!context || !this.active) {
    return;
  }

  if (
    context.status === 'completed' ||
    context.status === 'failed' ||
    context.status === 'cancelled'
  ) {
    return;
  }

  context.status = 'cancelled';

  context.error = 'Transition cancelled.';

  context.completedAt = Date.now();

  this.notifyStatus(context);

  this.cancelScreenControllers(context);
}

  /**
   * Cancel outgoing and incoming controllers.
   */
  private cancelScreenControllers(
  _context: TransitionContext,
): void {

  const controllers = new Set([
    this.activeOutgoingController,
    this.activeIncomingController,
  ]);

  controllers.forEach(controller => {
    if (!controller) {
      return;
    }

    try {
      controller.cancel();
    } catch (error) {
      console.error(
        '[TransitionManager] Controller cancellation error:',
        error,
      );
    }
  });
}

  /**
   * Determine whether this execution was cancelled.
   */
  private isCancelled(
    context: TransitionContext,
  ): boolean {
    return context.status === 'cancelled';
  }

  /**
   * Convert an unsuccessful animation result
   * into a cancelled transition.
   */
  private cancelContext(
    context: TransitionContext,
    result: TransitionAnimationResult,
  ): TransitionContext {

    if (this.isCancelled(context)) {
      return context;
    }

    context.status = 'cancelled';

    context.error =
      result.reason ??
      'Transition animation was cancelled.';

    context.completedAt = Date.now();

    this.cancelScreenControllers(context);
    
    this.notifyStatus(context);

    return context;
  }

  /**
 * Handle unsuccessful animation results.
 */
private handleAnimationResult(
  context: TransitionContext,
  result: TransitionAnimationResult,
): TransitionContext {

  if (result.cancelled) {
    return this.cancelContext(
      context,
      result,
    );
  }

  const error = new Error(
    result.reason ??
    'Transition animation did not finish successfully.',
  );

  context.status = 'failed';
  context.error = error.message;
  context.completedAt = Date.now();

  this.cancelScreenControllers(context);

  this.notifyError(context, error);

  return context;
}

  // ==================================================
  // LIFECYCLE
  // ==================================================

  /**
   * Update transition lifecycle.
   */
  private updateStatus(
    context: TransitionContext,
    status: TransitionStatus,
  ): void {
    context.status = status;

    if (status === 'completed') {
      context.completedAt = Date.now();

      this.notifyComplete(context);

      return;
    }

    this.notifyStatus(context);
  }

  /**
   * Subscribe to transition lifecycle events.
   */
  addListener(
    listener: TransitionListener,
  ): () => void {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Get the active transition context.
   */
  getCurrentContext(): TransitionContext | undefined {
    return this.activeContext;
  }

  /**
   * Check whether a transition is active.
   */
  isTransitioning(): boolean {
    return this.active;
  }

  /**
   * Small asynchronous polling delay.
   */
  private wait(
    milliseconds: number,
  ): Promise<void> {
    return new Promise(resolve => {
      setTimeout(resolve, milliseconds);
    });
  }

  /**
   * Remove temporary listener.
   */
  // private removeListener(
  //   listener?: TransitionListener,
  // ): void {
  //   if (listener) {
  //     this.listeners.delete(listener);
  //   }
  // }

  // ==================================================
  // LISTENER NOTIFICATIONS
  // ==================================================

  /**
   * Notify status listeners.
   */
private notifyStatus(
  context: TransitionContext,
): void {

  this.getAllListeners(context).forEach(listener => {
    try {
      listener.onStatusChange?.(context);
    } catch (error) {
      console.error(
        '[TransitionManager] Status listener error:',
        error,
      );
    }
  });
}

  /**
   * Notify completion listeners.
   */
 private notifyComplete(
  context: TransitionContext,
): void {

  this.notifyStatus(context);

  this.getAllListeners(context).forEach(listener => {
    try {
      listener.onComplete?.(context);
    } catch (error) {
      console.error(
        '[TransitionManager] Completion listener error:',
        error,
      );
    }
  });
}

  /**
   * Notify error listeners.
   */
private notifyError(
  context: TransitionContext,
  error: Error,
): void {

  this.notifyStatus(context);

  this.getAllListeners(context).forEach(listener => {
    try {
      listener.onError?.(context, error);
    } catch (listenerError) {
      console.error(
        '[TransitionManager] Error listener error:',
        listenerError,
      );
    }
  });
}
}
