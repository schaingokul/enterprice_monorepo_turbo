import { StyleSheet } from 'react-native';
import type { ViewStyle, TextStyle, ImageStyle } from 'react-native';

type SupportedStyle = ViewStyle | TextStyle | ImageStyle;
type StyleMap = Record<string, SupportedStyle>;

export function createPlatformStyles<T extends StyleMap>(styles: T): T {
  return StyleSheet.create(styles) as T;
}