import { DesignTokens } from '../../../phase_1_Core_Foundation/designToken';

// ============================================================
// NOTCHED TAB CARD COMPONENT TOKENS SCHEMA
// ============================================================
export interface NotchedTabCardTokens {
  colors: {
    tabTextActive: string;
    tabTextInactive: string;
    badgeBackground: string;
    badgeBorder: string;
    badgeTextActive: string;
    badgeTextInactive: string;
    subHeadingText: string;
    iconButtonBackground: string;
    barColor: string;
    monthLabelText: string;
    amountText: string;
    cardBackground: string;
  };
  spacing: {
    marginVertical: number;
    badgePaddingHorizontal: number;
    badgePaddingVertical: number;
    badgeMarginLeft: number;
    cardBodyTop: number;
    cardBodyHorizontal: number;
    cardBodyBottom: number;
    barGap: number;
    statColGap: number;
    monthLabelMarginBottom: number;
    tabItemMarginTopActive: number;
    tabItemMarginTopInactive: number;
  };
  sizing: {
    cardHeight: number;
    tabHeaderHeight: number;
    badgeBorderRadius: number;
    badgeBorderWidth: number;
    iconButtonSize: number;
    iconButtonRadius: number;
    barWidth: number;
    barRadius: number;
    indicatorWidth: number;
    indicatorHeight: number;
    indicatorRadius: number;
  };
  typography: {
    tabTextActiveSize: number;
    tabTextActiveWeight: '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | 'bold' | 'normal';
    tabTextInactiveSize: number;
    tabTextInactiveWeight: '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | 'bold' | 'normal';
    badgeTextSize: number;
    badgeTextWeight: '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | 'bold' | 'normal';
    subHeadingSize: number;
    subHeadingWeight: '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | 'bold' | 'normal';
    monthLabelSize: number;
    monthLabelWeight: '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | 'bold' | 'normal';
    amountSize: number;
    amountWeight: '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | 'bold' | 'normal';
  };
}

/**
 * Derives responsive component tokens using global DesignTokens and useResponsive output
 */
export const createNotchedTabCardTokens = (
  globalTokens: DesignTokens,
  responsive: any,
  overrides?: Partial<NotchedTabCardTokens['colors']>
): NotchedTabCardTokens => {
  const { width, isTablet, isDesktop } = responsive;

  // Responsive scale factor relative to a 375dp mobile screen baseline
  const scaleFactor = isDesktop ? 1.3 : isTablet ? 1.25 : width / 375;
  const scale = (size: number) => Math.round(size * scaleFactor);

  const colors = globalTokens.colors as any;

  return {
    colors: {
      tabTextActive: overrides?.tabTextActive ?? colors?.palette?.gray?.[900] ?? '#1C1917',
      tabTextInactive: overrides?.tabTextInactive ?? colors?.palette?.gray?.[500] ?? '#78716C',
      badgeBackground: overrides?.badgeBackground ?? colors?.palette?.sand?.[200] ?? '#EBE3D5',
      badgeBorder: overrides?.badgeBorder ?? colors?.palette?.sand?.[300] ?? '#D6CFC7',
      badgeTextActive: overrides?.badgeTextActive ?? colors?.palette?.gray?.[800] ?? '#524B42',
      badgeTextInactive: overrides?.badgeTextInactive ?? colors?.palette?.gray?.[500] ?? '#78716C',
      subHeadingText: overrides?.subHeadingText ?? colors?.palette?.gray?.[700] ?? '#44403C',
      iconButtonBackground: overrides?.iconButtonBackground ?? colors?.palette?.sand?.[200] ?? '#EBE3D5',
      barColor: overrides?.barColor ?? colors?.palette?.gray?.[900] ?? '#292524',
      monthLabelText: overrides?.monthLabelText ?? colors?.palette?.gray?.[500] ?? '#78716C',
      amountText: overrides?.amountText ?? colors?.palette?.gray?.[900] ?? '#1C1917',
      cardBackground: overrides?.cardBackground ?? colors?.palette?.sand?.[100] ?? '#F7F3EE',
    },
    spacing: {
      marginVertical: scale(20),
      badgePaddingHorizontal: scale(6),
      badgePaddingVertical: scale(2),
      badgeMarginLeft: scale(6),
      cardBodyTop: scale(62),
      cardBodyHorizontal: scale(16),
      cardBodyBottom: scale(12),
      barGap: scale(2),
      statColGap: scale(8),
      monthLabelMarginBottom: scale(2),
      tabItemMarginTopActive: scale(10),
      tabItemMarginTopInactive: scale(20),
    },
    sizing: {
      cardHeight: scale(190),
      tabHeaderHeight: scale(42),
      badgeBorderRadius: scale(12),
      badgeBorderWidth: globalTokens.border?.width?.sm ?? 1,
      iconButtonSize: scale(30),
      iconButtonRadius: scale(15),
      barWidth: scale(2),
      barRadius: scale(1),
      indicatorWidth: scale(2),
      indicatorHeight: scale(26),
      indicatorRadius: scale(1),
    },
    typography: {
      tabTextActiveSize: scale(globalTokens.typography?.fontSize?.sm ?? 16),
      tabTextActiveWeight: '600',
      tabTextInactiveSize: scale(globalTokens.typography?.fontSize?.sm ?? 15),
      tabTextInactiveWeight: '400',
      badgeTextSize: scale(globalTokens.typography?.fontSize?.xs ?? 11),
      badgeTextWeight: '600',
      subHeadingSize: scale(globalTokens.typography?.fontSize?.xs ?? 12),
      subHeadingWeight: '600',
      monthLabelSize: scale(globalTokens.typography?.fontSize?.xxs ?? 10),
      monthLabelWeight: '600',
      amountSize: scale(globalTokens.typography?.fontSize?.xs ?? 13),
      amountWeight: '700',
    },
  };
};