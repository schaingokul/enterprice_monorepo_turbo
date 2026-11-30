import type { NavigationTree, Navigator } from '../models';
import type { NavigationNode } from '../models/NavigationNode';

interface SavedRoute {
  readonly name: string;
  readonly state?: unknown;
}

interface SavedNavigatorState {
  readonly index?: number;
  readonly routeNames?: readonly string[];
  readonly routes: readonly SavedRoute[];
}

/**
 * Checks a persisted React Navigation state against the current
 * configured tree before it is supplied as NavigationContainer's
 * initial state. Invalid/stale checkpoints should use the app's
 * configured initial route instead.
 */
export function isNavigationStateCompatibleWithTree(
  value: unknown,
  tree: NavigationTree,
): boolean {
  return isNavigatorState(value, tree.root);
}

function isNavigatorState(
  value: unknown,
  navigator: Navigator,
): boolean {
  if (!isRecord(value) || !Array.isArray(value.routes)) {
    return false;
  }

  const savedState = value as unknown as SavedNavigatorState;
  const configuredNodes = getConfiguredNodes(navigator.children);
  const allowedNames = new Set(configuredNodes.keys());

  if (
    savedState.routeNames !== undefined &&
    (!Array.isArray(savedState.routeNames) ||
      savedState.routeNames.some(name => typeof name !== 'string'))
  ) {
    return false;
  }

  if (
    savedState.index !== undefined &&
    (!Number.isInteger(savedState.index) ||
      savedState.index < 0 ||
      savedState.index >= savedState.routes.length)
  ) {
    return false;
  }

  if (savedState.routeNames) {
    if (
      savedState.routeNames.length !== allowedNames.size ||
      savedState.routeNames.some(name => !allowedNames.has(name))
    ) {
      return false;
    }
  }

  for (const route of savedState.routes) {
    if (!route || typeof route.name !== 'string') {
      return false;
    }

    const configuredNode = configuredNodes.get(route.name);
    if (!configuredNode) {
      return false;
    }

    if (route.state !== undefined) {
      if (
        configuredNode.type !== 'navigator' ||
        !isNavigatorState(route.state, configuredNode.navigator)
      ) {
        return false;
      }
    }
  }

  return true;
}

function getConfiguredNodes(
  nodes: readonly NavigationNode[],
): Map<string, NavigationNode> {
  const configured = new Map<string, NavigationNode>();

  for (const node of nodes) {
    configured.set(
      node.type === 'screen' ? node.name : node.navigator.name,
      node,
    );

    if (node.type === 'screen') {
      for (const subTab of node.subTabs ?? []) {
        configured.set(subTab.name, subTab);
      }
    }
  }

  return configured;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
