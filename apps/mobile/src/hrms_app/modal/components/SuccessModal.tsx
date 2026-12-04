
import React, { useEffect, useRef } from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  PanResponder,
} from 'react-native';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withRepeat,
  withSpring,
  Easing,
} from 'react-native-reanimated';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

// =====================================================
// FORM DATA TYPES AND HELPERS
// =====================================================

export type SuccessFormData = Readonly<
  Record<string, unknown>
>;

const formatLabel = (key: string): string => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/[_-]/g, ' ')
    .replace(/^./, char => char.toUpperCase())
    .trim();
};

const formatValue = (value: unknown): string => {
  if (
    value === null ||
    value === undefined ||
    value === ''
  ) {
    return '-';
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No';
  }

  if (Array.isArray(value)) {
    return value
      .map(item => formatValue(item))
      .join(', ');
  }

  if (typeof value === 'object') {
    try {
      return JSON.stringify(value) ?? '-';
    } catch {
      return '[Object]';
    }
  }

  return String(value);
};

// =====================================================
// DIWALI PARTICLE
// =====================================================

interface DiwaliParticleProps {
  readonly x: number;
  readonly y: number;
  readonly color: string;
  readonly size: number;
  readonly delay: number;
}

const DiwaliParticle: React.FC<DiwaliParticleProps> = ({
  x,
  y,
  color,
  size,
  delay,
}) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, {
          duration: 1400,
          easing: Easing.out(Easing.cubic),
        }),
        -1,
        false,
      ),
    );
  }, [delay, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    transform: [
      { translateX: x * progress.value },
      { translateY: y * progress.value },
      { scale: 1 - progress.value * 0.65 },
      { rotate: `${progress.value * 360}deg` },
    ],
  }));

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          left: -size / 2,
          top: -size / 2,
        },
        animatedStyle,
      ]}
    />
  );
};

// =====================================================
// DIWALI CENTRE SPARK
// =====================================================

const DiwaliCenterSpark: React.FC = () => {
  const rotation = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, {
        duration: 4000,
        easing: Easing.linear,
      }),
      -1,
      false,
    );

    scale.value = withRepeat(
      withTiming(1.25, {
        duration: 900,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );

    opacity.value = withRepeat(
      withTiming(1, {
        duration: 900,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true,
    );
  }, [rotation, scale, opacity]);

  const sparkStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { rotate: `${rotation.value}deg` },
      { scale: scale.value },
    ],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.centerSparkContainer,
        sparkStyle,
      ]}
    >
      <Text style={styles.centerSpark}>✦</Text>
    </Animated.View>
  );
};

// =====================================================
// DIWALI CELEBRATION
// =====================================================

const DiwaliCelebration: React.FC = () => {
  const colors = [
    '#FFD700',
    '#FF9800',
    '#FF4081',
    '#00E676',
    '#7C4DFF',
    '#FFFFFF',
    '#FF1744',
    '#00BCD4',
  ];

  const particles = [
    // Upper direction
    { x: -130, y: -130 },
    { x: -90, y: -170 },
    { x: -40, y: -190 },
    { x: 20, y: -180 },
    { x: 80, y: -155 },
    { x: 130, y: -110 },

    // Right direction
    { x: 160, y: -50 },
    { x: 175, y: 15 },
    { x: 140, y: 85 },
    { x: 95, y: 130 },

    // Bottom direction
    { x: 40, y: 160 },
    { x: -20, y: 170 },
    { x: -80, y: 145 },
    { x: -130, y: 105 },

    // Left direction
    { x: -165, y: 45 },
    { x: -175, y: -20 },
    { x: -155, y: -80 },

    // Inner particles
    { x: -100, y: -65 },
    { x: -55, y: -110 },
    { x: -10, y: -85 },
    { x: 45, y: -110 },
    { x: 100, y: -60 },
    { x: 110, y: 35 },
    { x: 65, y: 95 },
    { x: 10, y: 110 },
    { x: -50, y: 90 },
    { x: -105, y: 40 },

    // Additional sparks
    { x: -35, y: -145 },
    { x: 75, y: -25 },
    { x: -75, y: 15 },
    { x: 35, y: 145 },
    { x: 145, y: 55 },
  ];

  return (
    <View
      pointerEvents="none"
      style={styles.celebrationContainer}
    >
      {particles.map((particle, index) => (
        <DiwaliParticle
          key={index}
          x={particle.x}
          y={particle.y}
          color={colors[index % colors.length]}
          size={index % 4 === 0 ? 10 : 6}
          delay={(index % 7) * 100}
        />
      ))}

      <DiwaliCenterSpark />
    </View>
  );
};

// =====================================================
// SUCCESS MODAL PROPS
// =====================================================

export interface SuccessModalProps {
  readonly title?: string;
  readonly message?: string;
  readonly referenceNumber?: string;
  readonly buttonLabel?: string;
  readonly formData?: SuccessFormData;
  readonly onClose?: () => void;
}

// =====================================================
// SUCCESS MODAL
// =====================================================

export const SuccessModal: React.FC<SuccessModalProps> = ({
  title = 'Successfully Completed!',
  message = 'Your request has been completed successfully.',
  referenceNumber,
  buttonLabel = 'Done',
  formData,
  onClose,
}) => {
  const insets = useSafeAreaInsets();

  // Keep the latest dismiss callback available to PanResponder.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // ===================================================
  // ANIMATION VALUES
  // ===================================================

  const translateY = useSharedValue(500);
  const dragY = useSharedValue(0);
  const opacity = useSharedValue(0);

  // ===================================================
  // ENTRANCE ANIMATION
  // ===================================================

  useEffect(() => {
    translateY.value = withTiming(0, {
      duration: 350,
      easing: Easing.out(Easing.ease),
    });

    opacity.value = withTiming(1, {
      duration: 350,
      easing: Easing.out(Easing.ease),
    });
  }, [translateY, opacity]);

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      {
        translateY: translateY.value + dragY.value,
      },
    ],
  }));

  // ===================================================
  // SWIPE GESTURE
  // ===================================================

  const panResponder = useRef(
    PanResponder.create({

      onStartShouldSetPanResponder: () => false,

      onMoveShouldSetPanResponder: (_, gestureState) => {
        return (
          Math.abs(gestureState.dy) > 5 &&
          Math.abs(gestureState.dy) >
            Math.abs(gestureState.dx)
        );
      },

      onMoveShouldSetPanResponderCapture: (
        _,
        gestureState,
      ) => {
        return (
          Math.abs(gestureState.dy) > 5 &&
          Math.abs(gestureState.dy) >
            Math.abs(gestureState.dx)
        );
      },

      onPanResponderGrant: () => {
        dragY.value = 0;
      },

      // Follow the user's finger.
      onPanResponderMove: (_, gestureState) => {
        dragY.value = gestureState.dy;
      },

      onPanResponderRelease: (_, gestureState) => {
        const distance = Math.abs(gestureState.dy);
        const velocity = Math.abs(gestureState.vy);

        const shouldDismiss =
          distance > 70 ||
          (distance > 25 && velocity > 0.8);

        if (shouldDismiss) {
          // Animate away in the direction of the swipe.
          dragY.value = withTiming(
            gestureState.dy >= 0 ? 800 : -800,
            { duration: 180 },
          );

          // Dismiss through the Modal Engine.
          onCloseRef.current?.();
        } else {
          // Return to the original position.
          dragY.value = withSpring(0, {
            damping: 18,
            stiffness: 180,
          });
        }
      },

      onPanResponderTerminate: () => {
        dragY.value = withSpring(0);
      },

      onPanResponderTerminationRequest: () => false,
    }),
  ).current;

  // ===================================================
  // FORM DATA
  // ===================================================

  const formEntries = Object.entries(formData ?? {})
    .filter(([, value]) =>
      value !== undefined &&
      value !== null &&
      value !== '',
    );

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <View style={styles.container}>

      <Animated.View
        style={[
          styles.content,
          {
            paddingBottom: Math.max(insets.bottom, 8),
          },
          containerAnimatedStyle,
        ]}
      >

        {/* ===========================================
            DRAG HANDLE
        ============================================ */}

        <View
          style={styles.dragHandleArea}
          {...panResponder.panHandlers}
          accessibilityRole="adjustable"
          accessibilityLabel="Swipe up or down to close modal"
        >
          <View style={styles.dragHandle} />
        </View>

        {/* ===========================================
            CLOSE BUTTON
        ============================================ */}

        <Pressable
          style={styles.closeButton}
          onPress={() => onCloseRef.current?.()}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Close modal"
        >
          <Text style={styles.closeButtonText}>
            ×
          </Text>
        </Pressable>

        {/* ===========================================
            SCROLLABLE BODY
        ============================================ */}

        <ScrollView
          style={styles.bodyScroll}
          contentContainerStyle={styles.bodyScrollContent}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled
          keyboardShouldPersistTaps="handled"
          removeClippedSubviews={false}
        >

          {/* SUCCESS ICON AND DIWALI EFFECT */}

          <View style={styles.iconWrapper}>

            <DiwaliCelebration />

            <View style={styles.iconOuter}>
              <View style={styles.iconInner}>
                <Text style={styles.checkmark}>
                  ✓
                </Text>
              </View>
            </View>

          </View>

          {/* TITLE */}

          <Text style={styles.title}>
            {title}
          </Text>

          {/* MESSAGE */}

          <Text style={styles.message}>
            {message}
          </Text>

          {/* FORM DETAILS */}

          {formEntries.length > 0 && (
            <View style={styles.formDataContainer}>

              <Text style={styles.formDataTitle}>
                Submission Details
              </Text>

              {formEntries.map(([key, value], index) => (
                <View
                  key={key}
                  style={[
                    styles.formDataRow,
                    index === formEntries.length - 1 &&
                      styles.lastFormDataRow,
                  ]}
                >
                  <Text style={styles.formDataLabel}>
                    {formatLabel(key)}
                  </Text>

                  <Text style={styles.formDataValue}>
                    {formatValue(value)}
                  </Text>
                </View>
              ))}

            </View>
          )}

          {/* REFERENCE NUMBER */}

          {referenceNumber ? (
            <View style={styles.referenceContainer}>

              <Text style={styles.referenceLabel}>
                Reference Number
              </Text>

              <Text style={styles.referenceValue}>
                {referenceNumber}
              </Text>

            </View>
          ) : null}

        </ScrollView>

        {/* ===========================================
            FIXED FOOTER
        ============================================ */}

        <View style={styles.buttonContainer}>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => onCloseRef.current?.()}
            accessibilityRole="button"
            accessibilityLabel={buttonLabel}
          >
            <Text style={styles.buttonText}>
              {buttonLabel}
            </Text>
          </Pressable>

        </View>

      </Animated.View>
    </View>
  );
};

// =====================================================
// STYLES
// =====================================================

const styles = StyleSheet.create({

  // ===================================================
  // MAIN CONTAINER
  // ===================================================

  container: {
    width: '100%',
    flex: 1,
    minHeight: 0,
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: 'transparent',
    position: 'relative',
    overflow: 'visible',
  },

  // ===================================================
  // MODAL CONTENT
  // ===================================================

  content: {
    width: '100%',
    flex: 1,
    minHeight: 0,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    position: 'relative',
    paddingTop: 8,
    paddingHorizontal: 16,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    overflow: 'visible',
  },

  // ===================================================
  // DRAG HANDLE
  // ===================================================

  dragHandleArea: {
    width: '100%',
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },

  dragHandle: {
    width: 46,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#CBD2DA',
  },

  // ===================================================
  // CLOSE BUTTON
  // ===================================================

  closeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F2F4F7',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    elevation: 4,
  },

  closeButtonText: {
    fontSize: 26,
    color: '#687385',
    fontWeight: '400',
    lineHeight: 30,
  },

  // ===================================================
  // SCROLLABLE BODY
  // ===================================================

  bodyScroll: {
    width: '100%',
    flex: 1,
    minHeight: 0,
  },

  bodyScrollContent: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 16,
  },

  // ===================================================
  // SUCCESS ICON
  // ===================================================

  iconWrapper: {
    width: 104,
    height: 104,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    position: 'relative',
    overflow: 'visible',
  },

  iconOuter: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: '#E7F8ED',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },

  iconInner: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#20A45B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkmark: {
    fontSize: 48,
    color: '#FFFFFF',
    fontWeight: '700',
    lineHeight: 56,
  },

  // ===================================================
  // DIWALI CELEBRATION
  // ===================================================

  celebrationContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 1,
    height: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 0,
    elevation: 0,
    overflow: 'visible',
  },

  particle: {
    position: 'absolute',
  },

  // ===================================================
  // CENTRE SPARK
  // ===================================================

  centerSparkContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },

  centerSpark: {
    fontSize: 32,
    color: '#FFD700',
    textShadowColor: '#FF9800',
    textShadowRadius: 15,
  },

  // ===================================================
  // TITLE
  // ===================================================

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#172B4D',
    textAlign: 'center',
    marginBottom: 10,
  },

  // ===================================================
  // MESSAGE
  // ===================================================

  message: {
    fontSize: 14,
    lineHeight: 21,
    color: '#687385',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 8,
  },

  // ===================================================
  // FORM DATA
  // ===================================================

  formDataContainer: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E8EDF2',
  },

  formDataTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#26364A',
    marginBottom: 10,
  },

  formDataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 9,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E8EDF2',
    gap: 12,
  },

  lastFormDataRow: {
    borderBottomWidth: 0,
  },

  formDataLabel: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: '#788497',
  },

  formDataValue: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '600',
    color: '#26364A',
    textAlign: 'right',
  },

  // ===================================================
  // REFERENCE NUMBER
  // ===================================================

  referenceContainer: {
    width: '100%',
    backgroundColor: '#F4F7FA',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginBottom: 8,
  },

  referenceLabel: {
    fontSize: 12,
    color: '#788497',
    marginBottom: 5,
  },

  referenceValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#26364A',
  },

  // ===================================================
  // FIXED BUTTON
  // ===================================================

  buttonContainer: {
    width: '100%',
    paddingTop: 12,
    paddingBottom: 4,
    backgroundColor: '#FFFFFF',
  },

  button: {
    width: '100%',
    minHeight: 50,
    backgroundColor: '#20A45B',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonPressed: {
    opacity: 0.8,
    transform: [
      { scale: 0.98 },
    ],
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },

});
