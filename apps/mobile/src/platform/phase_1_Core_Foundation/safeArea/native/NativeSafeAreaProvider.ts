/* eslint-disable @react-native/no-deep-imports */
import type {
  DirectEventHandler,
  Double,
} from 'react-native/Libraries/Types/CodegenTypes';

import codegenNativeComponent from 'react-native/Libraries/Utilities/codegenNativeComponent';

import type { HostComponent, ViewProps } from 'react-native';

/* ============================================================
 * Native Event
 * ============================================================ */

export type Event = Readonly<{
  insets: Readonly<{
    top: Double;
    right: Double;
    bottom: Double;
    left: Double;
  }>;

  frame: Readonly<{
    x: Double;
    y: Double;
    width: Double;
    height: Double;
  }>;
}>;

/* ============================================================
 * Native Props
 * ============================================================ */

export interface NativeProps extends ViewProps {
  onInsetsChange?: DirectEventHandler<Event>;
}

/* ============================================================
 * Native Component
 * ============================================================ */

export default codegenNativeComponent<NativeProps>(
  'RNCSafeAreaProvider',
) as HostComponent<NativeProps>;
