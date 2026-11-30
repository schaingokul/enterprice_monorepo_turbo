import React from 'react';
import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';

import type { NavigationOptions } from '../models';

export const mergeModalNavigationOptions = (
  base?: NavigationOptions,
  override?: NavigationOptions,
): NavigationOptions | undefined => {
  if (!base && !override) {
    return undefined;
  }

  return {
    ...base,
    ...override,
    ...(base?.header || override?.header
      ? { header: { ...base?.header, ...override?.header } }
      : {}),
    ...(base?.tabBar || override?.tabBar
      ? { tabBar: { ...base?.tabBar, ...override?.tabBar } }
      : {}),
    ...(base?.modal || override?.modal
      ? { modal: { ...base?.modal, ...override?.modal } }
      : {}),
  };
};

/** Maps shared navigation options to the native-stack modal contract. */
export const toModalOptions = (
  options?: NavigationOptions,
  modalPresentation = true,
): NativeStackNavigationOptions => {
  const HeaderComponent = options?.header?.component;

  return {
    presentation: modalPresentation
      ? options?.modal?.presentation ?? 'modal'
      : options?.modal?.presentation,
    animation: options?.modal?.animation,
    gestureEnabled: options?.modal?.gestureEnabled,
    headerShown: options?.header?.visible,
    header: HeaderComponent ? () => <HeaderComponent /> : undefined,
    title: options?.title,
  };
};
