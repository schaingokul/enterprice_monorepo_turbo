import { DependencyKey, } from '../../../phase_1_Core_Foundation/dependency/DependencyKey';

import {
  ScreenRegistry,
} from '../registry/ScreenRegistry';

import {
  NavigatorRegistry,
} from '../registry/NavigatorRegistry';

import {
  NavigationRegistry,
} from '../registry/NavigationRegistry';

import {
  NavigationTreeRegistry,
} from '../registry/NavigationTreeRegistry';

import {
  NavigationHistory,
} from '../services/NavigationHistory';

import {
  NavigationAdapter,
} from '../adapters/NavigationAdapter';

import {
  NavigationEngine,
} from '../engine/NavigationEngine';

import {
  NavigationPolicy,
  NavigationPolicyResolver,
} from '../policies';

// Version 1.4
import {
  TransitionRegistry,
} from '../transitions/TransitionRegistry';

import {
  TransitionManager,
} from '../transitions/TransitionManager';

// import {
//   TransitionTreeRegistry,
// } from '../transitions/tree/TransitionTreeRegistry';

import {
  TransitionTreeResolver,
} from '../transitions/tree/TransitionTreeResolver';


import type {
  NavigationSecurityContextProvider,
} from '../security/NavigationSecurityContextProvider';

import {
  NavigationRuntimeStore,
} from '../runtime/NavigationRuntimeStore';

import {
  NavigationRuntimeAcknowledgement,
} from '../runtime/NavigationRuntimeAcknowledgement';

import {
  NavigationStatePersistence,
} from '../services/NavigationStatePersistence';


export const NavigationDependencyKey = {

  ScreenRegistry:
    Symbol(
      'Navigation.ScreenRegistry',
    ) as DependencyKey<ScreenRegistry>,

  NavigatorRegistry:
    Symbol(
      'Navigation.NavigatorRegistry',
    ) as DependencyKey<NavigatorRegistry>,

  NavigationRegistry:
    Symbol(
      'Navigation.NavigationRegistry',
    ) as DependencyKey<NavigationRegistry>,

  NavigationTreeRegistry:
    Symbol(
      'Navigation.NavigationTreeRegistry',
    ) as DependencyKey<NavigationTreeRegistry>,

  NavigationHistory:
    Symbol(
      'Navigation.NavigationHistory',
    ) as DependencyKey<NavigationHistory>,

  NavigationAdapter:
    Symbol(
      'Navigation.NavigationAdapter',
    ) as DependencyKey<NavigationAdapter>,

    // New Added 25 Nov
  SecurityContextProvider:
  Symbol(
    'Navigation.SecurityContextProvider'
  ) as DependencyKey<NavigationSecurityContextProvider>,

  NavigationPolicyResolver:
    Symbol(
      'Navigation.NavigationPolicyResolver',
    ) as DependencyKey<NavigationPolicyResolver>,

  NavigationPolicy:
    Symbol(
      'Navigation.NavigationPolicy',
    ) as DependencyKey<NavigationPolicy>,

    // Version 1.4
  TransitionRegistry:
    Symbol(
      'Navigation.TransitionRegistry',
    ) as DependencyKey<TransitionRegistry>,
  
  TransitionManager:
    Symbol(
      'Navigation.TransitionManager',
    ) as DependencyKey<TransitionManager>,


      NavigationRuntimeStore:
    Symbol(
      'Navigation.NavigationRuntimeStore',
    ) as DependencyKey<NavigationRuntimeStore>,

  NavigationRuntimeAcknowledgement:
    Symbol(
      'Navigation.NavigationRuntimeAcknowledgement',
    ) as DependencyKey<NavigationRuntimeAcknowledgement>,

  NavigationStatePersistence:
    Symbol(
      'Navigation.NavigationStatePersistence',
    ) as DependencyKey<NavigationStatePersistence>,

  // TransitionTreeRegistry:
  //   Symbol(
  //     'Navigation.TransitionTreeRegistry'
  //   ) as DependencyKey<TransitionTreeRegistry>,

  TransitionTreeResolver:
    Symbol(
      'Navigation.TransitionTreeResolver'
    ) as DependencyKey<TransitionTreeResolver>,

  NavigationEngine:
    Symbol(
      'Navigation.NavigationEngine',
    ) as DependencyKey<NavigationEngine>,

} as const;
