import { ReactNode } from 'react';

import {
  KeyboardAvoidingViewProps,
  StatusBarStyle,
  StyleProp,
  ViewStyle,
} from 'react-native';

export type ScreenEdge =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right';

export type ScreenKeyboardBehavior =
  | 'none'
  | 'padding'
  | 'height'
  | 'position';

export interface ScreenResponsiveValue<T> {
  mobile?: T;
  tablet?: T;
  desktop?: T;
}

export interface ScreenProps {
  children: ReactNode;

  style?: StyleProp<ViewStyle>;

  contentStyle?: StyleProp<ViewStyle>;

  backgroundColor?: string;

  safeArea?: boolean;

  edges?: ScreenEdge[];

  centered?: boolean;

  paddingHorizontal?:
    | number
    | ScreenResponsiveValue<number>;

  maxContentWidth?:
    | number
    | ScreenResponsiveValue<number>;

  keyboardBehavior?: ScreenKeyboardBehavior;

  keyboardVerticalOffset?: number;

  statusBarStyle?: StatusBarStyle;

  statusBarColor?: string;

  statusBarTransparent?: boolean;

  statusBarHidden?: boolean;

  keyboardProps?: Omit<
    KeyboardAvoidingViewProps,
    'behavior' | 'keyboardVerticalOffset'
  >;
}