
import { useCallback } from 'react';

import type { NavigationTree } from '../models';
import type { NavigationEngine } from '../engine/NavigationEngine';
import {
  NavigationUpdateTransactionError,
} from '../configuration/NavigationUpdateTransaction';

import { useNavigationEngine } from '../providers/NavigationProvider';

export interface DynamicNavigationEngineContract
  extends NavigationEngine {
  updateTree(tree: NavigationTree): Promise<{
    transactionId: string;
    snapshot: { version: number };
  }>;
}

export interface NavigationUpdateResult {
  status: 'committed' | 'failed' | 'rolled-back';
  transactionId?: string;
  configurationVersion?: number;
  error?: Error;
}

export const useUpdateNavigationTree = () => {
  const navigationEngine = useNavigationEngine();

  const updateNavigationTree = useCallback(
    async (updatedTree: NavigationTree): Promise<NavigationUpdateResult> => {
      const dynamicEngine =
        navigationEngine as DynamicNavigationEngineContract;

      if (typeof dynamicEngine.updateTree !== 'function') {
        throw new Error(
          '[Navigation] DynamicNavigationEngine is not registered. ' +
          'The updateTree() operation is unavailable.',
        );
      }

      try {
        const result = await dynamicEngine.updateTree(updatedTree);

        return {
          status: 'committed',
          transactionId: result.transactionId,
          configurationVersion: result.snapshot.version,
        };
      } catch (error) {
        return {
          status:
            error instanceof NavigationUpdateTransactionError &&
            error.rollbackErrors.length === 0
              ? 'rolled-back'
              : 'failed',
          error: error instanceof Error
            ? error
            : new Error(String(error)),
        };
      }
    },
    [navigationEngine],
  );

  return {
    updateNavigationTree,
  };
};
