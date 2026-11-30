
import type {
  TransitionAnimationResult,
  TransitionScreenController,
  TransitionScreenIdentity,
} from './TransitionTypes';

import type { TransitionRegistry } from './TransitionRegistry';
import type { TransitionScreenAdapter } from './adapters';


interface AttachedScreen {
  identity: TransitionScreenIdentity;
  unregister: () => void;
}

export class DefaultTransitionScreenAdapter
  implements TransitionScreenAdapter {

  private readonly registry: TransitionRegistry;

  // Stores metadata and cleanup handles, not controllers.
  private readonly attachedScreens = new Map<
    string,
    AttachedScreen
  >();

  private disposed = false;

  constructor(registry: TransitionRegistry) {
    this.registry = registry;
  }

  // --------------------------------------------
  // ATTACH
  // --------------------------------------------

  attach(
    identity: TransitionScreenIdentity,
    controller: TransitionScreenController,
  ): void {
    this.ensureActive();

    const routeKey = identity.routeKey;

    if (!routeKey?.trim()) {
      throw new Error('A valid routeKey is required.');
    }

    const existing = this.attachedScreens.get(routeKey);

    // Idempotent attachment for the same controller.
    if (existing) {
      const existingController =
        this.registry.getByRouteKey(routeKey);

      if (existingController === controller) {
        return;
      }

      throw new Error(
        `A different controller is already attached: ${routeKey}`,
      );
    }

    // Protect registrations owned by another component.
    if (this.registry.has(routeKey)) {
      throw new Error(
        `Route is already registered in TransitionRegistry: ${routeKey}`,
      );
    }

    const unregister = this.registry.register(
      identity,
      controller,
    );

    this.attachedScreens.set(routeKey, {
      identity: { ...identity },
      unregister,
    });
  }

  // --------------------------------------------
  // DETACH
  // --------------------------------------------

  detach(routeKey: string): void {
    if (this.disposed) return;

    const attached = this.attachedScreens.get(routeKey);

    if (!attached) return;

    const controller =
      this.registry.getByRouteKey(routeKey);

    try {
      controller?.cancel();
    } finally {
      attached.unregister();
      this.attachedScreens.delete(routeKey);
    }
  }

  // --------------------------------------------
  // GET CONTROLLER
  // --------------------------------------------

  getController(
    routeKey: string,
  ): TransitionScreenController | undefined {
    if (this.disposed) return undefined;

    if (!this.attachedScreens.has(routeKey)) {
      return undefined;
    }

    return this.registry.getByRouteKey(routeKey);
  }

  // --------------------------------------------
  // CHECK ATTACHMENT
  // --------------------------------------------

  isAttached(routeKey: string): boolean {
    return this.getController(routeKey) !== undefined;
  }

  // --------------------------------------------
  // ENTER
  // --------------------------------------------

  async enter(
    routeKey: string,
  ): Promise<TransitionAnimationResult> {
    const controller = this.getController(routeKey);

    if (!controller) {
      return this.missingControllerResult(routeKey);
    }

    return controller.enter();
  }

  // --------------------------------------------
  // EXIT
  // --------------------------------------------

  async exit(
    routeKey: string,
  ): Promise<TransitionAnimationResult> {
    const controller = this.getController(routeKey);

    if (!controller) {
      return this.missingControllerResult(routeKey);
    }

    return controller.exit();
  }

  // --------------------------------------------
  // CANCEL
  // --------------------------------------------

  cancel(routeKey: string): void {
    this.getController(routeKey)?.cancel();
  }

  // --------------------------------------------
  // DISPOSE
  // --------------------------------------------

  dispose(): void {
    if (this.disposed) return;

    this.disposed = true;

    const cleanupErrors: unknown[] = [];

    for (const [routeKey, attached] of this.attachedScreens) {
      try {
        this.registry
          .getByRouteKey(routeKey)
          ?.cancel();
      } catch (error) {
        cleanupErrors.push(error);
      } finally {
        try {
          attached.unregister();
        } catch (error) {
          cleanupErrors.push(error);
        }
      }
    }

    this.attachedScreens.clear();

    if (cleanupErrors.length > 0) {
      throw new Error(
        `Transition adapter disposal encountered ${cleanupErrors.length} cleanup error(s).`,
      );
    }
  }

  // --------------------------------------------
  // HELPERS
  // --------------------------------------------

  private ensureActive(): void {
    if (this.disposed) {
      throw new Error(
        'TransitionScreenAdapter has already been disposed.',
      );
    }
  }

  private missingControllerResult(
    routeKey: string,
  ): TransitionAnimationResult {
    return {
      finished: false,
      reason:
        `No transition controller attached for route: ${routeKey}`,
    };
  }
}
