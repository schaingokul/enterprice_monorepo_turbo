// /**
//  * =============================================================================
//  * Theme Provider
//  * =============================================================================
//  *
//  * Purpose
//  * -------
//  * Provides the application theme to all child components.
//  *
//  * Responsibilities
//  * ----------------
//  * • Create theme instance
//  * • Provide ThemeContext
//  * • Manage theme availability
//  *
//  * NOTE
//  * ----
//  * This file should NOT contain:
//  * • Design tokens
//  * • Component styles
//  * • Business logic
//  * =============================================================================
//  */

// import { ReactNode, useMemo } from 'react';

// import { createTheme } from './createTheme';
// import { ThemeContext } from './ThemeContext';
// import { DEFAULT_THEME } from './constant';
// import { ThemeMode } from './types';

// /**
//  * Theme Provider Props.
//  */
// interface ThemeProviderProps {
//   /**
//    * Application content.
//    */
//   children: ReactNode;

//   /**
//    * Current theme mode.
//    *
//    * Default:
//    * light
//    */
//   mode?: ThemeMode;

//   /**
//    * Responsive scaling function.
//    */
//   scale: (size: number) => number;
// }

// /**
//  * Provides theme to application.
//  */
// export const ThemeProvider = ({
//   children,
//   mode = DEFAULT_THEME,
//   scale,
// }: ThemeProviderProps) => {
//   const theme = useMemo(
//     () =>
//       createTheme({
//         mode,
//         scale,
//       }),
//     [mode, scale],
//   );

//   return (
//     <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
//   );
// };
