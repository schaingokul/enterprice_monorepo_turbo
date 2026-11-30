import { StyleSheet } from 'react-native';
import { HeaderComponentTokens } from './Header.tokens';

// ============================================================
// STYLESHEET FACTORY (Skeleton logic remains untouched)
// ============================================================
export const createStyles = (tokens: HeaderComponentTokens) =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: tokens.spacing.paddingHorizontal,
      paddingVertical: tokens.spacing.paddingVertical,
    },
    leftContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: tokens.spacing.buttonPadding,
      minWidth: tokens.sizing.slotMinWidth,
    },
    backButton: {
      padding: tokens.spacing.buttonPadding,
      minWidth: tokens.sizing.slotMinWidth,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    backIcon: {
      fontSize: tokens.typography.backIconSize,
      fontWeight: tokens.typography.backIconWeight,
      color: tokens.colors.textPrimary,
    },
    profileButton: {
      padding: 2,
    },
    headerTitle: {
      fontSize: tokens.typography.titleSize,
      fontWeight: tokens.typography.titleWeight,
      letterSpacing: tokens.typography.titleLetterSpacing,
      color: tokens.colors.textPrimary,
      textAlign: 'center',
      flex: 1,
    },
    rightContainer: {
      minWidth: tokens.sizing.slotMinWidth,
      alignItems: 'flex-end',
      justifyContent: 'center',
    },
    avatarContainer: {
      position: 'relative',
    },
    avatarImage: {
      width: tokens.sizing.avatarSize,
      height: tokens.sizing.avatarSize,
      borderRadius: tokens.sizing.avatarRadius,
    },
    avatarBadge: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: tokens.sizing.badgeSize,
      height: tokens.sizing.badgeSize,
      borderRadius: tokens.sizing.badgeRadius,
      backgroundColor: tokens.colors.badgeBackground,
      borderWidth: tokens.sizing.badgeBorderWidth,
      borderColor: tokens.colors.badgeBorder,
    },
    spacer: {
      width: tokens.sizing.slotMinWidth,
    },
  });