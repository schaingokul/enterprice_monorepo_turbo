import { StyleSheet, Dimensions } from 'react-native';
import { NotchedTabCardTokens } from './NotchedTabCard.tokens';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
export const CARD_WIDTH = SCREEN_WIDTH - 32;

// ============================================================
// STYLESHEET FACTORY
// ============================================================
export const createStyles = (tokens: NotchedTabCardTokens) =>
  StyleSheet.create({
    container: {
      width: CARD_WIDTH,
      height: tokens.sizing.cardHeight,
      alignSelf: 'center',
      marginVertical: tokens.spacing.marginVertical,
    },
    tabHeader: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: tokens.sizing.tabHeaderHeight,
      flexDirection: 'row',
    },
    tabItemContainer: {
      height: tokens.sizing.tabHeaderHeight,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tabItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: tokens.spacing.tabItemMarginTopInactive,
      
    },
    tabItemActive: {
      marginTop: tokens.spacing.tabItemMarginTopActive,
    },
    tabTextActive: {
      fontSize: tokens.typography.tabTextActiveSize,
      fontWeight: tokens.typography.tabTextActiveWeight,
      color: tokens.colors.tabTextActive,
    },
    tabTextInactive: {
      fontSize: tokens.typography.tabTextInactiveSize,
      fontWeight: tokens.typography.tabTextInactiveWeight,
      color: tokens.colors.tabTextInactive,
    },
    badge: {
      backgroundColor: tokens.colors.badgeBackground,
      borderRadius: tokens.sizing.badgeBorderRadius,
      paddingHorizontal: tokens.spacing.badgePaddingHorizontal,
      paddingVertical: tokens.spacing.badgePaddingVertical,
      marginLeft: tokens.spacing.badgeMarginLeft,
    },
    badgeBordered: {
      borderWidth: tokens.sizing.badgeBorderWidth,
      borderColor: tokens.colors.badgeBorder,
      borderRadius: tokens.sizing.badgeBorderRadius,
      paddingHorizontal: tokens.spacing.badgePaddingHorizontal,
      paddingVertical: tokens.spacing.badgePaddingVertical - 1,
      marginLeft: tokens.spacing.badgeMarginLeft,
    },
    badgeText: {
      fontSize: tokens.typography.badgeTextSize,
      fontWeight: tokens.typography.badgeTextWeight,
      color: tokens.colors.badgeTextActive,
    },
    badgeTextInactive: {
      fontSize: tokens.typography.badgeTextSize,
      fontWeight: tokens.typography.badgeTextWeight,
      color: tokens.colors.badgeTextInactive,
    },
    cardBody: {
      position: 'absolute',
      top: tokens.spacing.cardBodyTop,
      left: tokens.spacing.cardBodyHorizontal,
      right: tokens.spacing.cardBodyHorizontal,
      bottom: tokens.spacing.cardBodyBottom,
      justifyContent: 'space-between',
    },
    bodyHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    subHeading: {
      fontSize: tokens.typography.subHeadingSize,
      fontWeight: tokens.typography.subHeadingWeight,
      color: tokens.colors.subHeadingText,
    },
    iconButton: {
      width: tokens.sizing.iconButtonSize,
      height: tokens.sizing.iconButtonSize,
      borderRadius: tokens.sizing.iconButtonRadius,
      backgroundColor: tokens.colors.iconButtonBackground,
      justifyContent: 'center',
      alignItems: 'center',
    },
    barIcon: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: tokens.spacing.barGap,
    },
    bar: {
      width: tokens.sizing.barWidth,
      backgroundColor: tokens.colors.barColor,
      borderRadius: tokens.sizing.barRadius,
    },
    statsRow: {
      top: -30,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    statCol: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: tokens.spacing.statColGap,
    },
    indicator: {
      width: tokens.sizing.indicatorWidth,
      height: tokens.sizing.indicatorHeight,
      borderRadius: tokens.sizing.indicatorRadius,
    },
    monthLabel: {
      fontSize: tokens.typography.monthLabelSize,
      fontWeight: tokens.typography.monthLabelWeight,
      color: tokens.colors.monthLabelText,
      marginBottom: tokens.spacing.monthLabelMarginBottom,
    },
    amountText: {
      fontSize: tokens.typography.amountSize,
      fontWeight: tokens.typography.amountWeight,
      color: tokens.colors.amountText,
    },
  });