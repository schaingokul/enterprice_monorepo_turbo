import * as React from 'react';

import { Dimensions, StyleSheet, type ViewProps } from 'react-native';

import NativeSafeAreaProvider from '../native/NativeSafeAreaProvider';

import {
  SafeAreaFrameContext,
  SafeAreaInsetsContext,
} from '../context/SafeAreaContext';

import type {
  EdgeInsets,
  InsetChangedEvent,
  Metrics,
  Rect,
} from '../types/SafeArea.types';

/* ============================================================
 * Constants
 * ============================================================ */

const NO_INSETS_ERROR =
  'No safe area value available. Make sure you are rendering <SafeAreaProvider> at the top of your app.';

/* ============================================================
 * Props
 * ============================================================ */

export interface SafeAreaProviderProps extends ViewProps {
  children?: React.ReactNode;

  initialMetrics?: Metrics | null;

  /**
   * @deprecated
   */
  initialSafeAreaInsets?: EdgeInsets | null;
}

/* ============================================================
 * SafeAreaProvider
 * ============================================================ */

export function SafeAreaProvider({
  children,
  initialMetrics,
  initialSafeAreaInsets,
  style,
  ...others
}: SafeAreaProviderProps) {
  /* ----------------------------------------------------------
   * Parent Safe Area
   * -------------------------------------------------------- */

  const parentInsets = useParentSafeAreaInsets();

  const parentFrame = useParentSafeAreaFrame();

  /* ----------------------------------------------------------
   * Insets State
   * -------------------------------------------------------- */

  const [insets, setInsets] = React.useState<EdgeInsets | null>(
    initialMetrics?.insets ?? initialSafeAreaInsets ?? parentInsets ?? null,
  );

  /* ----------------------------------------------------------
   * Frame State
   * -------------------------------------------------------- */

  const [frame, setFrame] = React.useState<Rect>(
    initialMetrics?.frame ??
      parentFrame ?? {
        x: 0,
        y: 0,
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
      },
  );

  /* ----------------------------------------------------------
   * Native Insets Change
   * -------------------------------------------------------- */

  const onInsetsChange = React.useCallback((event: InsetChangedEvent) => {
    const {
      nativeEvent: { frame: nextFrame, insets: nextInsets },
    } = event;

    updateFrame(nextFrame);
    updateInsets(nextInsets);
  }, []);

  /* ----------------------------------------------------------
   * Render
   * -------------------------------------------------------- */

  return (
    <NativeSafeAreaProvider
      style={[styles.fill, style]}
      onInsetsChange={onInsetsChange}
      {...others}
    >
      {insets != null ? (
        <SafeAreaFrameContext.Provider value={frame}>
          <SafeAreaInsetsContext.Provider value={insets}>
            {children}
          </SafeAreaInsetsContext.Provider>
        </SafeAreaFrameContext.Provider>
      ) : null}
    </NativeSafeAreaProvider>
  );

  /* ----------------------------------------------------------
   * Frame Update
   * -------------------------------------------------------- */

  function updateFrame(nextFrame: Rect | undefined) {
    setFrame(currentFrame => {
      if (
        nextFrame &&
        (nextFrame.height !== currentFrame.height ||
          nextFrame.width !== currentFrame.width ||
          nextFrame.x !== currentFrame.x ||
          nextFrame.y !== currentFrame.y)
      ) {
        return nextFrame;
      }

      return currentFrame;
    });
  }

  /* ----------------------------------------------------------
   * Insets Update
   * -------------------------------------------------------- */

  function updateInsets(nextInsets: EdgeInsets) {
    setInsets(currentInsets => {
      if (
        !currentInsets ||
        nextInsets.bottom !== currentInsets.bottom ||
        nextInsets.left !== currentInsets.left ||
        nextInsets.right !== currentInsets.right ||
        nextInsets.top !== currentInsets.top
      ) {
        return nextInsets;
      }

      return currentInsets;
    });
  }
}

/* ============================================================
 * Parent Context Helpers
 * ============================================================ */

function useParentSafeAreaInsets(): EdgeInsets | null {
  return React.useContext(SafeAreaInsetsContext);
}

function useParentSafeAreaFrame(): Rect | null {
  return React.useContext(SafeAreaFrameContext);
}

/* ============================================================
 * Safe Area Hooks
 * ============================================================ */

export function useSafeAreaInsets(): EdgeInsets {
  const insets = React.useContext(SafeAreaInsetsContext);

  if (insets == null) {
    throw new Error(NO_INSETS_ERROR);
  }

  return insets;
}

export function useSafeAreaFrame(): Rect {
  const frame = React.useContext(SafeAreaFrameContext);

  if (frame == null) {
    throw new Error(NO_INSETS_ERROR);
  }

  return frame;
}

/* ============================================================
 * HOC
 * ============================================================ */

export type WithSafeAreaInsetsProps = {
  insets: EdgeInsets;
};

export function withSafeAreaInsets<T>(
  WrappedComponent: React.ComponentType<
    React.PropsWithoutRef<T> & WithSafeAreaInsetsProps
  >,
): React.ForwardRefExoticComponent<
  React.PropsWithoutRef<T> & React.RefAttributes<unknown>
> {
  return React.forwardRef<unknown, T>((props, ref) => {
    const insets = useSafeAreaInsets();

    return <WrappedComponent {...props} insets={insets} ref={ref} />;
  });
}

/* ============================================================
 * Styles
 * ============================================================ */

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
