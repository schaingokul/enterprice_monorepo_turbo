// /**
//  * =============================================================================
//  * Theme Factory
//  * =============================================================================
//  *
//  * Purpose
//  * -------
//  * Creates the complete application theme.
//  *
//  * Responsibilities
//  * ----------------
//  * • Combine design tokens
//  * • Select light/dark colors
//  * • Create responsive spacing
//  *
//  * NOTE
//  * ----
//  * This file should NOT contain:
//  * • React code
//  * • Hooks
//  * • Context
//  * • UI logic
//  * =============================================================================
//  */

// import {
//   COMPONENT_SIZE,
//   DARK_THEME,
//   ELEVATION,
//   FONT_FAMILY,
//   FONT_SIZE,
//   FONT_WEIGHT,
//   ICON_SIZE,
//   LETTER_SPACING,
//   LIGHT_THEME,
//   LINE_HEIGHT,
//   RADIUS,
//   TYPOGRAPHY,
//   createSpacing,
// } from '../platform/core/designToken';

// import { Theme, ThemeMode } from './types';
// import { THEME_MODE } from './constant';

// /**
//  * Theme creation options.
//  */
// interface CreateThemeOptions {
//   /**
//    * Selected theme mode.
//    */
//   mode: ThemeMode;

//   /**
//    * Responsive scaling function.
//    */
//   scale: (size: number) => number;
// }

// /**
//  * Creates application theme.
//  */
// export const createTheme = ({ mode, scale }: CreateThemeOptions): Theme => {
//   const colors = mode === THEME_MODE.DARK ? DARK_THEME : LIGHT_THEME;

//   return {
//     colors,

//     spacing: createSpacing(scale),

//     typography: TYPOGRAPHY,

//     fonts: FONT_FAMILY,

//     fontSize: FONT_SIZE,

//     fontWeight: FONT_WEIGHT,

//     lineHeight: LINE_HEIGHT,

//     letterSpacing: LETTER_SPACING,

//     radius: RADIUS,

//     componentSize: COMPONENT_SIZE,

//     iconSize: ICON_SIZE,

//     elevation: ELEVATION,
//   };
// };
