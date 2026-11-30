import { StyleSheet } from 'react-native';

export const BorderWidth = {
  none: 0,
  hairline: StyleSheet.hairlineWidth,
  xs: 1,
  sm: 2,
  md: 3,
  lg: 4,
  xl: 6,
} as const;

export type BorderWidthToken = keyof typeof BorderWidth;
export type BorderWidthValue = (typeof BorderWidth)[BorderWidthToken];
