
import type { NavigationTree } from '../models/NavigationTree';

export interface NavigationRuntimeSnapshot {
  readonly tree: NavigationTree;
  readonly configurationVersion: number;
  readonly transactionId?: string;
}

export function createNavigationRuntimeSnapshot(
  tree: NavigationTree,
  configurationVersion: number,
  transactionId?: string,
): NavigationRuntimeSnapshot {
  if (configurationVersion < 1) {
    throw new Error(
      'Navigation configuration version must be greater than zero.',
    );
  }

  return Object.freeze({
    tree,
    configurationVersion,
    transactionId,
  });
}
