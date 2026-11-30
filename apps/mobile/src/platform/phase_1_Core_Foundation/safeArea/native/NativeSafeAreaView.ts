/* eslint-disable @react-native/no-deep-imports */
import codegenNativeComponent from 'react-native/Libraries/Utilities/codegenNativeComponent';

import type { WithDefault } from 'react-native/Libraries/Types/CodegenTypes';

import type { HostComponent, ViewProps } from 'react-native';

/* ============================================================
 * Native Props
 * ============================================================ */

export interface NativeProps extends ViewProps {
  mode?: WithDefault<'padding' | 'margin', 'padding'>;

  edges?: Readonly<{
    top: string;
    right: string;
    bottom: string;
    left: string;
  }>;
}

/* ============================================================
 * Native Component
 * ============================================================ */

export default codegenNativeComponent<NativeProps>('RNCSafeAreaView', {
  interfaceOnly: true,
}) as HostComponent<NativeProps>;
