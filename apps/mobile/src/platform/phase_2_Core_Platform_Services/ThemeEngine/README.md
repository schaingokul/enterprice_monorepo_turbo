<!--

# Theme Engine

A centralized theme management system that combines design tokens into a single application theme.

The Theme Engine acts as the bridge between **Design Tokens** and **Application Components**.

It provides:

- Light / Dark theme support
- Centralized theme access
- Type-safe theme contracts
- Responsive token integration
- Reusable theme configuration across multiple applications

---

# Architecture

```text
                         Foundation

                              │

                    Responsive Engine
                              │
                              │
                              ▼
                         scale function

                              │
                    Design Tokens
                              │
                              │
                              ▼

                       createTheme()

                              │

                              ▼

                       Theme Provider

                              │

                              ▼

                       useTheme()

                              │

                              ▼

                    Application Components
```

---

# Folder Structure

```text
Theme Engine/
│
├── constants.ts
├── types.ts
├── createTheme.ts
├── ThemeContext.ts
├── ThemeProvider.tsx
├── useTheme.ts
├── index.ts
└── README.md
```

---

# File Responsibilities

---

# constants.ts

## Responsibility

Stores theme-related constants.

## Contains

- Theme modes
- Default theme

Example:

```ts
THEME_MODE.LIGHT;
THEME_MODE.DARK;
```

## Does NOT contain

- Functions
- React code
- Theme creation logic

---

# types.ts

## Responsibility

Defines Theme Engine contracts.

## Contains

- ThemeMode type
- Theme interface

The Theme interface defines:

```ts
{
  colors, spacing, typography, fonts, radius, size, shadow;
}
```

## Does NOT contain

- Logic
- State
- React hooks

---

# createTheme.ts

## Responsibility

Creates the complete application theme.

## Combines

- Colors
- Typography
- Fonts
- Spacing
- Radius
- Component sizes
- Shadows

Example:

```ts
createTheme({
  mode: 'light',
  scale,
});
```

## Does NOT contain

- React Context
- Components
- UI logic

---

# ThemeContext.ts

## Responsibility

Creates React Context for theme sharing.

Flow:

```text
ThemeProvider
        |
        ▼
 ThemeContext
        |
        ▼
 useTheme()
```

## Does NOT contain

- Theme creation
- Theme switching
- Business logic

---

# ThemeProvider.tsx

## Responsibility

Provides theme to the entire application.

Responsibilities:

- Creates theme instance
- Connects ThemeContext
- Makes theme available to components

Example:

```tsx
<ThemeProvider scale={scale}>
  <App />
</ThemeProvider>
```

## Does NOT contain

- Component styles
- Design tokens
- UI logic

---

# useTheme.ts

## Responsibility

Provides access to the current theme.

Example:

```tsx
const { colors, spacing, typography } = useTheme();
```

Used by:

- Components
- Layouts
- Screens

---

# index.ts

## Responsibility

Public API export.

Consumers should import from:

```ts
@/foundation/themeEngine
```

instead of individual files.

Example:

```ts
import { ThemeProvider, useTheme } from '@/foundation/themeEngine';
```

---

# Theme Flow

```text
Application
     |
     |
     ▼

ThemeProvider

     |
     |
     ▼

createTheme()

     |
     |
     ├───────────────┐
     │               │
     ▼               ▼

Design Tokens    Responsive Engine

     |
     |
     ▼

Theme Object

     |
     |
     ▼

useTheme()

     |
     |
     ▼

Components
```

---

# Usage

## Application Setup

Example:

```tsx
import { ThemeProvider } from '@/foundation/themeEngine';

import { scale } from '@/foundation/responsiveEngine';

export default function App() {
  return (
    <ThemeProvider scale={scale}>
      <Navigation />
    </ThemeProvider>
  );
}
```

---

# Component Usage

Example:

```tsx
import { useTheme } from '@/foundation/themeEngine';

const Card = () => {
  const { colors, spacing, radius } = useTheme();

  return (
    <View
      style={{
        backgroundColor: colors.surface,
        padding: spacing.md,
        borderRadius: radius.md,
      }}
    />
  );
};
```

---

# Theme Object

The final theme structure:

```ts
{
  colors,
    spacing,
    typography,
    fonts,
    fontSize,
    fontWeight,
    lineHeight,
    letterSpacing,
    radius,
    componentSize,
    iconSize,
    elevation;
}
```

---

# Design Principles

## Single Responsibility Principle (SRP)

Each file has one responsibility.

| File              | Responsibility  |
| ----------------- | --------------- |
| constants.ts      | Theme constants |
| types.ts          | Contracts       |
| createTheme.ts    | Theme creation  |
| ThemeContext.ts   | Context         |
| ThemeProvider.tsx | Provider        |
| useTheme.ts       | Theme access    |
| index.ts          | Public exports  |

---

## Open Closed Principle (OCP)

New theme properties can be added without modifying existing components.

Example:

Adding:

```ts
animation;
zIndex;
opacity;
```

does not affect existing usage.

---

## Dependency Inversion Principle (DIP)

Components depend on:

```ts
useTheme();
```

not directly on:

```ts
colors.ts;
spacing.ts;
```

---

# Benefits

- Centralized theme management
- Light and dark mode support
- Type-safe development
- Reusable across applications
- Responsive token support
- Easy customization
- Scalable architecture
- Enterprise-ready foundation

---

# Future Extensions

Possible additions:

```text
Theme Engine
│
├── themeStorage.ts
├── systemTheme.ts
├── useThemeMode.ts
├── animationTokens.ts
├── zIndexTokens.ts
└── accessibilityTokens.ts
```

---

# Final Architecture

```text
Foundation
│
├── Responsive Engine
│
├── Design Tokens
│
└── Theme Engine
        |
        |
        ▼
     Components
        |
        ▼
     Features
        |
        ▼
     Applications
```

The Theme Engine provides a stable, scalable foundation for building multiple applications with consistent UI behavior.
\*/ -->
