import React from 'react';

import {
  StatusBar,
  View,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import {
  useDesignTokens,
} from '../../../../phase_1_Core_Foundation/designToken';

import {
  ScreenProps,
} from './Screen.types';

import {
  styles,
} from './Screen.styles';


// ============================================================
// SCREEN
// ============================================================

export const Screen: React.FC<ScreenProps> = ({
  children,

  style,

  backgroundColor,

  safeArea = true,

  edges,

  statusBarStyle,

  statusBarColor,

  statusBarTransparent = false,

  statusBarHidden = false,
}) => {

  // ==========================================================
  // DESIGN TOKENS
  // ==========================================================

  const tokens = useDesignTokens();


  // ==========================================================
  // BACKGROUND COLOR
  // ==========================================================

  const resolvedBackgroundColor =
    backgroundColor ??
    tokens.colors.semantic.background;


  // ==========================================================
  // STATUS BAR COLOR
  // ==========================================================

  const resolvedStatusBarColor =
    statusBarColor ??
    resolvedBackgroundColor;


  // ==========================================================
  // STATUS BAR
  // ==========================================================

  const statusBar = (
    <StatusBar
      barStyle={statusBarStyle}

      backgroundColor={
        statusBarTransparent
          ? 'transparent'
          : resolvedStatusBarColor
      }

      translucent={
        statusBarTransparent
      }

      hidden={
        statusBarHidden
      }
    />
  );


  // ==========================================================
  // WITHOUT SAFE AREA
  // ==========================================================

  if (!safeArea) {
    return (
      <View style={[styles.container, { backgroundColor: resolvedBackgroundColor }, style]}>
        {statusBar}
        {children}
      </View>
    );
  }


  // ==========================================================
  // WITH SAFE AREA
  //
  // IMPORTANT:
  //
  // children are passed DIRECTLY into SafeAreaView.
  //
  // This intentionally matches:
  //
  // <SafeAreaView
  //   style={styles.safeArea}
  //   edges={['top', 'bottom']}
  // >
  //   <View style={styles.root}>
  //     ...
  //   </View>
  // </SafeAreaView>
  //
  // ==========================================================

  return (
      <SafeAreaView
          style={[
            styles.container,
            { backgroundColor: resolvedBackgroundColor },
            style,
          ]}
          edges={edges}
        >
          {statusBar}
          {children}
      </SafeAreaView>
  );
};