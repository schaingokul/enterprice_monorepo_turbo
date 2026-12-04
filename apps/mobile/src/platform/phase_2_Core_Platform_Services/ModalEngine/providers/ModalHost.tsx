
import React, { useSyncExternalStore } from 'react';

import {
  Modal,
  View,
  Pressable,
  StyleSheet,
} from 'react-native';

import type { ReactNode, ComponentType } from 'react';
import type { ViewStyle } from 'react-native';

import { BlurView } from '@react-native-community/blur';

import type { ReactNativeModalHost } from './ReactNativeModalHost';
import type { ModalComponentRegistry } from '../registry/ModalComponentRegistry';

import type {
  ModalDimension,
  ModalPresentation,
} from '../models/ModalPresentation';

// =====================================================
// PROPS
// =====================================================

interface ModalHostProps {
  readonly host: ReactNativeModalHost;
  readonly componentRegistry: ModalComponentRegistry;
}

// =====================================================
// HELPERS
// =====================================================

/**
 * Ensures modal props are valid object values.
 */
const resolveModalProps = (
  props: unknown,
): Record<string, unknown> => {
  if (
    typeof props === 'object' &&
    props !== null &&
    !Array.isArray(props)
  ) {
    return props as Record<string, unknown>;
  }

  return {};
};

/**
 * Converts a modal dimension into a React Native dimension.
 */
const resolveDimension = (
  dimension?: ModalDimension,
): ViewStyle['width'] => dimension;

/**
 * Resolves the initial bottom-sheet height.
 *
 * Priority:
 * 1. Configured snap point
 * 2. Explicit height
 * 3. Default 92%
 */
const resolveBottomSheetHeight = (
  presentation: Extract<
    ModalPresentation,
    { type: 'bottom-sheet' }
  >,
): ViewStyle['height'] => {
  const {
    snapPoints,
    initialSnapPoint,
    height,
  } = presentation;

  if (snapPoints?.length) {
    const index = initialSnapPoint ?? 0;

    if (index >= 0 && index < snapPoints.length) {
      return snapPoints[index];
    }
  }

  return height ?? '92%';
};

// =====================================================
// PRESENTATION STYLES
// =====================================================

/**
 * Creates presentation-specific container styles.
 */
const getPresentationStyle = (
  presentation: ModalPresentation,
): ViewStyle => {
  switch (presentation.type) {
    case 'center':
      return {
        ...styles.centerContainer,

        width: resolveDimension(
          presentation.width ?? '90%',
        ),

        maxWidth: resolveDimension(
          presentation.maxWidth,
        ),

        maxHeight: resolveDimension(
          presentation.maxHeight ?? '85%',
        ),
      };

    case 'bottom-sheet':
      return {
        ...styles.bottomSheetContainer,

        height: resolveBottomSheetHeight(
          presentation,
        ),
      };

    case 'full-screen':
      return styles.fullScreenContainer;

    case 'side-sheet':
      return {
        ...styles.sideSheetContainer,

        width: resolveDimension(
          presentation.width ?? '80%',
        ),

        alignSelf:
          presentation.side === 'left'
            ? 'flex-start'
            : 'flex-end',
      };
  }
};

// =====================================================
// CONTENT RENDERER
// =====================================================

const renderContent = (
  presentation: ModalPresentation,
  content: ReactNode,
): ReactNode => {
  return (
    <View style={getPresentationStyle(presentation)}>
      {content}
    </View>
  );
};

// =====================================================
// MODAL HOST
// =====================================================

export const ModalHost: React.FC<ModalHostProps> = ({
  host,
  componentRegistry,
}) => {
  const entries = useSyncExternalStore(
    host.subscribe,
    host.getSnapshot,
    host.getSnapshot,
  );

  return (
    <>
      {entries.map(entry => {
        const content = entry.request.content;

        // Custom content will use a separate renderer registry.
        if (content.type !== 'registered') {
          return null;
        }

        const definition = componentRegistry.get(
          content.componentKey,
        );

        if (!definition) {
          return null;
        }

        const ModalComponent = definition.component as ComponentType<
          Record<string, unknown> & {
            onClose?: () => void;
          }
        >;

        const modalProps = resolveModalProps(
          content.props,
        );

        const presentation = entry.request.presentation;
        const options = entry.request.options;

        const isFullScreen =
          presentation.type === 'full-screen';

        const isBottomSheet =
          presentation.type === 'bottom-sheet';

        // =================================================
        // DISMISS HANDLER
        // =================================================

        const handleDismiss = () => {
          host.requestDismiss(entry.request.id);
        };

        // =================================================
        // MODAL COMPONENT
        // =================================================

        const modalContent = (
          <ModalComponent
            {...modalProps}
            onClose={handleDismiss}
          />
        );

        const presentationContent = renderContent(
          presentation,
          modalContent,
        );

        // =================================================
        // OVERLAY STYLE
        // =================================================

        const overlayStyle = [
          styles.overlay,
          isFullScreen && styles.fullScreenOverlay,
          isBottomSheet && styles.bottomSheetOverlay,
        ];

        // =================================================
        // BACKDROP DISMISS CONFIGURATION
        // =================================================

        const closeOnBackdropPress =
          options?.dismiss?.closeOnBackdropPress !== false;

        const closeOnBackButtonPress =
          options?.dismiss?.closeOnBackButtonPress !== false;

        // =================================================
        // RENDER
        // =================================================

        return (
          <Modal
            key={entry.request.id}
            visible={entry.state.isVisible}
            transparent={!isFullScreen}
            animationType={
              options?.animation?.enabled === false
                ? 'none'
                : 'fade'
            }
            statusBarTranslucent
            navigationBarTranslucent
            onRequestClose={() => {
              if (closeOnBackButtonPress) {
                handleDismiss();
              }
            }}
          >
            <View style={overlayStyle}>

              {/* BACKGROUND BLUR */}

              <BlurView
                pointerEvents="none"
                style={StyleSheet.absoluteFill}
                blurType="dark"
                blurAmount={2}
                reducedTransparencyFallbackColor="rgba(255, 255, 255, 0.15)"
              />

              {/* BACKDROP PRESS */}

              {closeOnBackdropPress && (
                <Pressable
                  style={styles.backdropPressable}
                  onPress={handleDismiss}
                  accessibilityRole="button"
                  accessibilityLabel="Close modal backdrop"
                />
              )}

              {/* MODAL CONTENT */}

              {presentationContent}

            </View>
          </Modal>
        );
      })}
    </>
  );
};

// =====================================================
// STYLES
// =====================================================

const styles = StyleSheet.create({

  // ===================================================
  // OVERLAY
  // ===================================================

  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },

  backdropPressable: {
    ...StyleSheet.absoluteFill,
  },

  // ===================================================
  // CENTER
  // ===================================================

  centerContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: 0,
    padding: 0,
    overflow: 'visible',
  },

  // ===================================================
  // BOTTOM SHEET
  // ===================================================

  bottomSheetOverlay: {
    justifyContent: 'flex-end',
    alignItems: 'stretch',
  },

  bottomSheetContainer: {
    width: '100%',
    alignSelf: 'flex-end',
    justifyContent: 'flex-start',
    backgroundColor: 'transparent',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 0,
    maxHeight: '92%',
    overflow: 'visible',
  },

  // ===================================================
  // FULL SCREEN
  // ===================================================

  fullScreenContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: 'transparent',
  },

  fullScreenOverlay: {
    backgroundColor: 'transparent',
  },

  // ===================================================
  // SIDE SHEET
  // ===================================================

  sideSheetContainer: {
    height: '100%',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    padding: 20,
    overflow: 'visible',
  },

});
