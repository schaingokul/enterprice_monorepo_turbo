import type { NavigationNode } from './NavigationNode';
import type { NavigationRequest } from './NavigationRequest';

/**
 * Security information available during navigation evaluation.
 */

export interface NavigationSecurityContext {
  readonly authenticated: boolean;

  readonly subject?: string;

  readonly roles?: readonly string[];

  readonly permissions?: readonly string[];

  readonly attributes?: Record<string, unknown>;
}


/**
 * Context passed through the navigation decision pipeline.
 *
 * Contains the current request, associated navigation node,
 * and security information.
 */

export interface NavigationContext {
  readonly request: NavigationRequest;

  readonly node?: NavigationNode;

  readonly security: NavigationSecurityContext;
}