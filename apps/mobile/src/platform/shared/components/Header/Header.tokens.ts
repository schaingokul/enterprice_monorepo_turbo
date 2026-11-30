import { DesignTokens } from '../../../phase_1_Core_Foundation/designToken';

// ============================================================
// HEADER COMPONENT TOKENS SCHEMA
// ============================================================
export interface HeaderComponentTokens {
  colors: {
    textPrimary: string;
    badgeBackground: string;
    badgeBorder: string;
  };
  spacing: {
    paddingHorizontal: number;
    paddingVertical: number;
    buttonPadding: number;
  };
  sizing: {
    slotMinWidth: number;
    avatarSize: number;
    avatarRadius: number;
    badgeSize: number;
    badgeRadius: number;
    badgeBorderWidth: number;
  };
  typography: {
    backIconSize: number;
    backIconWeight: '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | 'bold' | 'normal';
    titleSize: number;
    titleWeight: '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | 'bold' | 'normal';
    titleLetterSpacing: number;
  };
}

/**
 * Derives responsive component tokens using global DesignTokens and useResponsive output
 */
export const createHeaderTokens = (
  globalTokens: DesignTokens,
  responsive: any,
  overrides?: Partial<HeaderComponentTokens['colors']>
): HeaderComponentTokens => {
  const { width, isTablet, isDesktop } = responsive;

  // Responsive scale factor relative to a 375dp mobile screen baseline
  const scaleFactor = isDesktop ? 1.3 : isTablet ? 1.25 : width / 375;
  const scale = (size: number) => Math.round(size * scaleFactor);

  // Extract avatar and icon size with safe fallbacks
  const avatarBaseSize = globalTokens.size?.avatar?.md ?? 40;
  const badgeBaseSize = globalTokens.size?.icon?.xxs ?? 10;

  const colors = globalTokens.colors as any;

  const textPrimaryColor = 
    colors?.semantic?.textPrimary ?? 
    colors?.semantic?.text ?? 
    colors?.palette?.gray?.[900] ?? 
    '#1E1E1E';

  const badgeBackgroundColor = 
    colors?.semantic?.error ?? 
    colors?.semantic?.warning ?? 
    colors?.palette?.orange?.[500] ?? 
    '#FF9500';

  const badgeBorderColor = 
    colors?.semantic?.surface ?? 
    colors?.semantic?.background ?? 
    colors?.palette?.white ?? 
    '#FFFFFF';

  return {
    colors: {
      textPrimary: overrides?.textPrimary ?? textPrimaryColor,
      badgeBackground: overrides?.badgeBackground ?? badgeBackgroundColor,
      badgeBorder: overrides?.badgeBorder ?? badgeBorderColor,
    },
    spacing: {
      paddingHorizontal: scale(globalTokens.spacing?.lg ?? 20),
      paddingVertical: scale(globalTokens.spacing?.md ?? 16),
      buttonPadding: scale(globalTokens.spacing?.xs ?? 8),
    },
    sizing: {
      slotMinWidth: scale(40),
      avatarSize: scale(avatarBaseSize),
      avatarRadius: scale(avatarBaseSize / 2),
      badgeSize: scale(badgeBaseSize),
      badgeRadius: scale(badgeBaseSize / 2),
      badgeBorderWidth: globalTokens.border?.width?.sm ?? 1.5,
    },
    typography: {
      backIconSize: scale(globalTokens.typography?.fontSize?.lg ?? 20),
      backIconWeight:'600',
      titleSize: scale(globalTokens.typography?.fontSize?.sm ?? 14),
      titleWeight: '700',
      titleLetterSpacing: scale(2),
    },
  };
};