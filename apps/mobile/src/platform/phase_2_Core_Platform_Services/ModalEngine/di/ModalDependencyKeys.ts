
import type { DependencyKey } from '../../../phase_1_Core_Foundation/dependency/DependencyKey';

import type { IModalEngine } from '../contracts/IModalEngine';
import type { IModalProvider } from '../contracts/IModalProvider';
import type { IModalRegistry } from '../contracts/IModalRegistry';
import type { IModalEventEmitter } from '../contracts/IModalEventEmitter';
import type { IModalStackManager } from '../contracts/IModalStackManager';


import type { ModalRenderer } from '../core/ModalRenderer';
import type { ModalLifecycle } from '../core/ModalLifecycle';
import type { ModalConfigurationManager } from '../configuration/ModalConfigurationManager';

import type { ReactNativeModalHost } from '../providers/ReactNativeModalHost';
import type { ModalComponentRegistry } from '../registry/ModalComponentRegistry';
import type { IModalResultHandler } from '../contracts/IModalResultHandler';

export const ModalDependencyKeys = {
  // Core engine
  ModalEngine: Symbol(
    'ModalEngine.ModalEngine',
  ) as DependencyKey<IModalEngine>,

  ModalRenderer: Symbol(
    'ModalEngine.ModalRenderer',
  ) as DependencyKey<ModalRenderer>,

  ModalLifecycle: Symbol(
    'ModalEngine.ModalLifecycle',
  ) as DependencyKey<ModalLifecycle>,

  // Provider and platform host
  ModalProvider: Symbol(
    'ModalEngine.ModalProvider',
  ) as DependencyKey<IModalProvider>,

  ModalHost: Symbol(
    'ModalEngine.ModalHost',
  ) as DependencyKey<ReactNativeModalHost>,

  // Registries
  ModalRegistry: Symbol(
    'ModalEngine.ModalRegistry',
  ) as DependencyKey<IModalRegistry>,

  ModalComponentRegistry: Symbol(
    'ModalEngine.ModalComponentRegistry',
  ) as DependencyKey<ModalComponentRegistry>,

  // State and events
  ModalEventEmitter: Symbol(
    'ModalEngine.ModalEventEmitter',
  ) as DependencyKey<IModalEventEmitter>,

  ModalStackManager: Symbol(
    'ModalEngine.ModalStackManager',
  ) as DependencyKey<IModalStackManager>,

  ModalResultHandler: Symbol(
    'ModalEngine.ModalResultHandler',
  ) as DependencyKey<IModalResultHandler>,

  // Configuration
  ModalConfigurationManager: Symbol(
    'ModalEngine.ModalConfigurationManager',
  ) as DependencyKey<ModalConfigurationManager>,
} as const;

export type ModalDependencyKey =
  (typeof ModalDependencyKeys)[keyof typeof ModalDependencyKeys];
