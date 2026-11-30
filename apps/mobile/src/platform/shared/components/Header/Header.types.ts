import { ReactNode } from 'react';
import { ImageSourcePropType, ViewStyle } from 'react-native';
import { HeaderComponentTokens } from './Header.tokens';

export interface HeaderProps {
  /** Title text shown in the center of the header bar */
  title: string;

  /** OnPress handler for the back button. Hides the back button if omitted */
  onBackPress?: () => void;

  /** OnPress handler for the left profile button */
  onProfilePress?: () => void;

  /** Avatar image URL string or local asset image source */
  avatarSource?: string | ImageSourcePropType;

  /** Shows a notification badge dot over the avatar */
  showBadge?: boolean;

  /** Custom right element (e.g., action icon) to render instead of the avatar */
  rightElement?: ReactNode;

  /** Custom token overrides scoped specifically to this Header instance */
  tokenOverrides?: Partial<HeaderComponentTokens['colors']>;

  /** Optional outer container style overrides */
  style?: ViewStyle;
}