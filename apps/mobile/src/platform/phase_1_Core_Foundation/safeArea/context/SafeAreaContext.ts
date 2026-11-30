import * as React from 'react';

import type { EdgeInsets, Rect } from '../types/SafeArea.types';

/* ============================================================
 * Safe Area Insets Context
 * ============================================================ */

export const SafeAreaInsetsContext = React.createContext<EdgeInsets | null>(
  null,
);

if (__DEV__) {
  SafeAreaInsetsContext.displayName = 'SafeAreaInsetsContext';
}

/* ============================================================
 * Safe Area Frame Context
 * ============================================================ */

export const SafeAreaFrameContext = React.createContext<Rect | null>(null);

if (__DEV__) {
  SafeAreaFrameContext.displayName = 'SafeAreaFrameContext';
}
