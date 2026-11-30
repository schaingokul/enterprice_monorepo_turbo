import * as React from 'react';

import { StyleSheet, type ViewProps } from 'react-native';

import NativeSafeAreaProvider from '../native/NativeSafeAreaProvider';

import type { EdgeInsets, Rect } from '../types/SafeArea.types';

/* ============================================================
 * Props
 * ============================================================ */

export interface SafeAreaListenerProps extends ViewProps {
  onChange: (data: { insets: EdgeInsets; frame: Rect }) => void;
}

/* ============================================================
 * SafeAreaListener
 * ============================================================ */

export function SafeAreaListener({
  onChange,
  style,
  children,
  ...others
}: SafeAreaListenerProps) {
  return (
    <NativeSafeAreaProvider
      {...others}
      style={[styles.fill, style]}
      onInsetsChange={event => {
        const {
          nativeEvent: { insets, frame },
        } = event;

        onChange({
          insets,
          frame,
        });
      }}
    >
      {children}
    </NativeSafeAreaProvider>
  );
}

/* ============================================================
 * Styles
 * ============================================================ */

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
