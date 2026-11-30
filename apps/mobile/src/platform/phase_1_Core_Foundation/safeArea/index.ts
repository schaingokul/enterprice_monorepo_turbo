/* ============================================================
 * Safe Area Provider
 * ============================================================ */

export {
  SafeAreaProvider,
  useSafeAreaInsets,
  useSafeAreaFrame,
  withSafeAreaInsets,
} from './provider/SafeAreaProvider';

/* ============================================================
 * Safe Area Listener
 * ============================================================ */

export { SafeAreaListener } from './provider/SafeAreaListener';

/* ============================================================
 * Safe Area Context
 * ============================================================ */

export {
  SafeAreaInsetsContext,
  SafeAreaFrameContext,
} from './context/SafeAreaContext';

/* ============================================================
 * Safe Area Types
 * ============================================================ */

export type {
  Edge,
  EdgeMode,
  EdgeRecord,
  Edges,
  EdgeInsets,
  Rect,
  Metrics,
  InsetChangedEvent,
  InsetChangeNativeCallback,
  NativeSafeAreaProviderProps,
  NativeSafeAreaViewProps,
} from './types/SafeArea.types';
