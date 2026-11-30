import { useCallback, useRef } from 'react';
import {
  useNavigation,
  usePreventRemove,
} from '@react-navigation/native';
import type { NavigationAction } from '@react-navigation/native';

import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';

/** Routes a screen-removal request through the navigation engine once. */
export function useEngineBackNavigation(
  beforeBack?: () => Promise<void>,
): void {
  const navigation = useNavigation<any>();
  const navigationEngine = useNavigationEngine();
  const backInProgress = useRef(false);
  const allowEngineRemoval = useRef(false);

  const handlePreventedRemoval = useCallback(({ data }: { data: { action: NavigationAction } }) => {
    if (allowEngineRemoval.current) {
      allowEngineRemoval.current = false;
      navigation.dispatch(data.action);
      return;
    }

    if (backInProgress.current) return;
    backInProgress.current = true;

    (async () => {
      try {
        await beforeBack?.();
        allowEngineRemoval.current = true;

        const result = await navigationEngine.goBack();
        if (!result.success) {
          allowEngineRemoval.current = false;
          console.warn(
            `[useEngineBackNavigation] Back request failed: ${result.reason ?? 'unknown reason'}`,
          );
        }
      } catch (error) {
        allowEngineRemoval.current = false;
        console.warn('[useEngineBackNavigation] Back request failed.', error);
      } finally {
        backInProgress.current = false;
      }
    })().catch((error: unknown) => {
      backInProgress.current = false;
      allowEngineRemoval.current = false;
      console.warn('[useEngineBackNavigation] Back request failed.', error);
    });
  }, [beforeBack, navigation, navigationEngine]);

  usePreventRemove(true, handlePreventedRemoval);
}
