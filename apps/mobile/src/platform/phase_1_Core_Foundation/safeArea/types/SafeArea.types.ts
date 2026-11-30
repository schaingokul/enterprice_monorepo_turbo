import type * as React from 'react';
import type { NativeSyntheticEvent, ViewProps } from 'react-native';

/* ============================================================
 * Safe Area Edges
 * ============================================================ */

export type Edge = 'top' | 'right' | 'bottom' | 'left';

export type EdgeMode = 'off' | 'additive' | 'maximum';

export type EdgeRecord = Partial<Record<Edge, EdgeMode>>;

export type Edges = readonly Edge[] | Readonly<EdgeRecord>;

/* ============================================================
 * Safe Area Geometry
 * ============================================================ */

export interface EdgeInsets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/* ============================================================
 * Safe Area Metrics
 * ============================================================ */

export interface Metrics {
  insets: EdgeInsets;
  frame: Rect;
}

/* ============================================================
 * Native Events
 * ============================================================ */

export type InsetChangedEvent = NativeSyntheticEvent<Metrics>;

export type InsetChangeNativeCallback = (event: InsetChangedEvent) => void;

/* ============================================================
 * Native Provider Props
 * ============================================================ */

export interface NativeSafeAreaProviderProps extends ViewProps {
  children?: React.ReactNode;

  onInsetsChange: InsetChangeNativeCallback;
}

/* ============================================================
 * Native Safe Area View Props
 * ============================================================ */

export interface NativeSafeAreaViewProps extends ViewProps {
  children?: React.ReactNode;

  mode?: 'padding' | 'margin';

  edges?: Edges;
}
