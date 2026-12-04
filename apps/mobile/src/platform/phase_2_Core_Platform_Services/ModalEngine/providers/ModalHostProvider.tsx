
/**
 * =============================================================================
 * Modal Host Provider
 * =============================================================================
 *
 * Purpose
 * -------
 * Provides Modal Engine to application components using React Context.
 *
 * Responsibilities
 * ----------------
 * • Resolve Modal dependencies
 * • Provide Modal Engine context
 * • Mount Modal Host UI
 * • Wrap application components
 *
 * Does NOT:
 * - Create Modal Engine
 * - Register modal components
 * - Manage modal lifecycle
 *
 * =============================================================================
 */

import React, { PropsWithChildren, useMemo } from 'react';

import { ModalHostContext } from './ModalHostContext';

import { ModalHost } from './ModalHost';

import type { DependencyContainer } from '../../../phase_1_Core_Foundation/dependency/DependencyContainer';

import { ModalDependencyKeys } from '../di/ModalDependencyKeys';
import { platform } from '../../../Platform';

export type ModalHostProviderProps = PropsWithChildren

/**
 * Provides Modal Engine to descendant components.
 */
export const ModalHostProvider = ({
  children
}: ModalHostProviderProps) => {

  const container = platform.dependencyContainer
  /**
   * Resolve existing Modal dependencies once.
   */
  const modalDependencies = useMemo(() => ({
    engine: container.resolve(
      ModalDependencyKeys.ModalEngine,
    ),

    host: container.resolve(
      ModalDependencyKeys.ModalHost,
    ),

    componentRegistry: container.resolve(
      ModalDependencyKeys.ModalComponentRegistry,
    ),
  }), [container]);

  return (
    <ModalHostContext.Provider value={modalDependencies.engine}>
      {children}

      <ModalHost
        host={modalDependencies.host}
        componentRegistry={modalDependencies.componentRegistry}
      />
    </ModalHostContext.Provider>
  );
};
