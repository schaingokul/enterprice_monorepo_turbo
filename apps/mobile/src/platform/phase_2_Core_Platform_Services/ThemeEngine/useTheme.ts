// /**
//  * =============================================================================
//  * Theme Hook
//  * =============================================================================
//  *
//  * Purpose
//  * -------
//  * Provides access to the current application theme.
//  *
//  * Responsibilities
//  * ----------------
//  * • Consume ThemeContext
//  * • Return active theme
//  * • Validate ThemeProvider usage
//  *
//  * NOTE
//  * ----
//  * This hook should NOT contain:
//  * • Theme creation
//  * • Theme switching logic
//  * • Design tokens
//  * =============================================================================
//  */

// import { useContext } from 'react';

// import { ThemeContext } from './ThemeContext';

// /**
//  * Returns the current application theme.
//  *
//  * @throws Error when used outside ThemeProvider
//  */
// export const useTheme = () => {
//   const theme = useContext(ThemeContext);

//   if (!theme) {
//     throw new Error('useTheme must be used within ThemeProvider');
//   }

//   return theme;
// };
