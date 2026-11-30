import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  StatusBar,
  Platform,
  TouchableOpacity,
} from 'react-native';

import Svg, { Rect } from 'react-native-svg';

import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
  runOnJS,
} from 'react-native-reanimated';

import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

// ============================================================
// DIMENSIONS
// ============================================================

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ============================================================
// CONSTANTS
// ============================================================

/**
 * Notification width.
 *
 * Using a fixed percentage of the screen keeps the notification
 * centered and symmetric on both sides.
 */
const NOTIFICATION_WIDTH = SCREEN_WIDTH * 0.95;

const EXPAND_THRESHOLD = 0.3;

const SPRING_CONFIG = {
  damping: 18,
  stiffness: 180,
};

const TIMING_CONFIG = {
  duration: 350,
};

// ============================================================
// TYPES
// ============================================================

interface NotificationOverlayProps {
  title?: string;
  message?: string;
}

// ============================================================
// COMPONENT
// ============================================================

const NotificationOverlay: React.FC<NotificationOverlayProps> = ({
  title = 'Access Denied',
  message = "You don't have permission to access this screen.",
}) => {
  const insets = useSafeAreaInsets();

  // ==========================================================
  // HEIGHT
  // ==========================================================

  /**
   * Collapsed notification occupies the status-bar area.
   */
  const notificationHeight = insets.top;

  // ==========================================================
  // STATE
  // ==========================================================

  const [isExpanded, setIsExpanded] = React.useState(false);

  // ==========================================================
  // ANIMATION
  // ==========================================================

  /**
   * 0 = collapsed
   * 1 = expanded
   */
  const progress = useSharedValue(0);

  // ==========================================================
  // HAPTIC
  // ==========================================================

  const triggerHaptic = React.useCallback(
    (type: any = 'impactLight') => {
      ReactNativeHapticFeedback.trigger(type, {
        enableVibrateFallback: true,
        ignoreAndroidSystemSettings: false,
      });
    },
    [],
  );

  // ==========================================================
  // UPDATE STATE
  // ==========================================================

  const updateExpandedState = React.useCallback((value: number) => {
    setIsExpanded(value > EXPAND_THRESHOLD);
  }, []);

  // ==========================================================
  // EXPAND
  // ==========================================================

  const expandNotification = React.useCallback(() => {
    triggerHaptic('impactMedium');

    progress.value = withSpring(1, SPRING_CONFIG);

    updateExpandedState(1);
  }, [progress, triggerHaptic, updateExpandedState]);

  // ==========================================================
  // COLLAPSE
  // ==========================================================

  const collapseNotification = React.useCallback(() => {
    triggerHaptic('impactLight');

    progress.value = withSpring(0, SPRING_CONFIG);

    updateExpandedState(0);
  }, [progress, triggerHaptic, updateExpandedState]);

  // ==========================================================
  // TOGGLE
  // ==========================================================

  const toggleNotification = React.useCallback(() => {
    triggerHaptic('selection');

    const target = progress.value === 0 ? 1 : 0;

    progress.value = withTiming(target, TIMING_CONFIG);

    updateExpandedState(target);
  }, [progress, triggerHaptic, updateExpandedState]);

  // ==========================================================
  // GESTURE
  // ==========================================================

  const notificationGesture = Gesture.Pan()
    .onUpdate(event => {
      /**
       * Positive translationY = drag down
       * Negative translationY = drag up
       *
       * Mapping:
       *
       * -80 → collapsed
       *   0 → middle
       * +80 → expanded
       */
      const movement = event.translationY;

      progress.value = interpolate(
        movement,
        [-80, 0, 80],
        [0, 0.5, 1],
        Extrapolation.CLAMP,
      );

      runOnJS(updateExpandedState)(progress.value);
    })
    .onEnd(event => {
      /**
       * Strong downward gesture
       * → expand
       */
      if (event.translationY > 25) {
        runOnJS(expandNotification)();
        return;
      }

      /**
       * Strong upward gesture
       * → collapse
       */
      if (event.translationY < -25) {
        runOnJS(collapseNotification)();
        return;
      }

      /**
       * Small movement.
       *
       * Snap to whichever state is closest.
       */
      const target = progress.value > 0.5 ? 1 : 0;

      progress.value = withSpring(target, SPRING_CONFIG);

      runOnJS(updateExpandedState)(target);
    });

  // ==========================================================
  // CONTENT ANIMATION
  // ==========================================================

  const contentStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      progress.value,
      [0, 0.2, 1],
      [0, 0.4, 1],
      Extrapolation.CLAMP,
    );

    const translateY = interpolate(
      progress.value,
      [0, 1],
      [-10, 8],
      Extrapolation.CLAMP,
    );

    const scale = interpolate(
      progress.value,
      [0, 1],
      [0.85, 1],
      Extrapolation.CLAMP,
    );

    return {
      opacity,
      transform: [
        {
          translateY,
        },
        {
          scale,
        },
      ],
    };
  });

  // ==========================================================
  // ARROW ANIMATION
  // ==========================================================

  const arrowStyle = useAnimatedStyle(() => {
    const rotation = interpolate(
      progress.value,
      [0, 1],
      [180, 0],
      Extrapolation.CLAMP,
    );

    return {
      transform: [
        {
          rotate: `${rotation}deg`,
        },
      ],
    };
  });

  // ==========================================================
  // HANDLE ANIMATION
  // ==========================================================

  const handleStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      progress.value,
      [0, 1],
      [1, 0],
      Extrapolation.CLAMP,
    );

    const scaleX = interpolate(
      progress.value,
      [0, 1],
      [1, 0.7],
      Extrapolation.CLAMP,
    );

    return {
      opacity,
      transform: [
        {
          scaleX,
        },
      ],
    };
  });

  // ==========================================================
  // BACKGROUND ANIMATION
  // ==========================================================

  const backgroundStyle = useAnimatedStyle(() => {
    /**
     * Small horizontal scaling gives a subtle
     * Dynamic-Island style effect.
     */
    const scaleX = interpolate(
      progress.value,
      [0, 1],
      [1, 1.05],
      Extrapolation.CLAMP,
    );

    return {
      transform: [
        {
          scaleX,
        },
      ],
    };
  });

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <GestureHandlerRootView style={styles.root}>
      {/* ======================================================
          STATUS BAR
      ====================================================== */}

      <StatusBar
        barStyle={isExpanded ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
        animated
      />

      {/* ======================================================
          OVERLAY
      ====================================================== */}

      <View
        style={[
          styles.overlay,
          {
            height: notificationHeight,
          },
        ]}
        pointerEvents="box-none"
      >
        {/* ==================================================
            GESTURE
        ================================================== */}

        <GestureDetector gesture={notificationGesture}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={toggleNotification}
            style={[
              styles.notificationContainer,
              {
                height: notificationHeight,
              },
            ]}
          >
            {/* ==================================================
                BACKGROUND
            ================================================== */}

            <Animated.View
              style={[
                styles.backgroundContainer,
                backgroundStyle,
              ]}
            >
              <Svg
                width={NOTIFICATION_WIDTH}
                height={notificationHeight}
                style={styles.svgContainer}
              >
                <Rect
                  x={0}
                  y={0}
                  width={NOTIFICATION_WIDTH}
                  height={notificationHeight}
                  fill="#000000"
                  
                />
              </Svg>
            </Animated.View>

            {/* ==================================================
                COLLAPSED HANDLE
            ================================================== */}

            <Animated.View
              style={[
                styles.handleContainer,
                handleStyle,
              ]}
            >
              <View style={styles.handle} />
            </Animated.View>

            {/* ==================================================
                NOTIFICATION CONTENT
            ================================================== */}

            <Animated.View
              style={[
                styles.content,
                {
                  paddingTop: insets.top,
                },
                contentStyle,
              ]}
            >
              {/* ==================================================
                  TITLE
              ================================================== */}

              <Text style={styles.title}>
                {title}
              </Text>

              {/* ==================================================
                  MESSAGE
              ================================================== */}

              <Text
                style={styles.message}
                numberOfLines={2}
              >
                {message}
              </Text>

              {/* ==================================================
                  DATE / TIME
              ================================================== */}

              <Text style={styles.dateTime}>
                {getCurrentDateTime()}
              </Text>

              {/* ==================================================
                  ARROW
              ================================================== */}

              <Animated.Text
                style={[
                  styles.arrow,
                  arrowStyle,
                ]}
              >
                ↖
              </Animated.Text>
            </Animated.View>
          </TouchableOpacity>
        </GestureDetector>
      </View>
    </GestureHandlerRootView>
  );
};

// ============================================================
// DATE + TIME
// ============================================================

const getCurrentDateTime = (): string => {
  const now = new Date();

  const date = now.toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const time = now.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return `${date} • ${time}`;
};

// ============================================================
// EXPORT
// ============================================================

export default NotificationOverlay;

// ============================================================
// STYLES
// ============================================================

const styles = StyleSheet.create({
  // ==========================================================
  // ROOT
  // ==========================================================

  root: {
    position: 'absolute',

    top: 0,
    left: 0,
    right: 0,
    bottom: 0,

    zIndex: 9999,
    elevation: 9999,

    pointerEvents: 'box-none',
  },

  // ==========================================================
  // OVERLAY
  // ==========================================================

  overlay: {
    position: 'absolute',

    top: 0,
    left: 0,
    right: 0,

    zIndex: 9999,
    elevation: 9999,

    pointerEvents: 'box-none',

    alignItems: 'center',

    justifyContent: 'flex-start',
  },

  // ==========================================================
  // NOTIFICATION CONTAINER
  // ==========================================================

  notificationContainer: {
    width: NOTIFICATION_WIDTH,

    position: 'relative',

    alignSelf: 'center',

    overflow: 'hidden',

    
  },

  // ==========================================================
  // BACKGROUND
  // ==========================================================

  backgroundContainer: {
    position: 'absolute',

    top: 0,
    left: 0,
    right: 0,
    bottom: 0,

    alignItems: 'center',
    justifyContent: 'center',
  },

  // ==========================================================
  // SVG
  // ==========================================================

  svgContainer: {
    position: 'absolute',

    top: 0,
    left: 0,
  },

  // ==========================================================
  // HANDLE
  // ==========================================================

  handleContainer: {
    position: 'absolute',

    top: Platform.OS === 'ios' ? 8 : 6,

    left: 0,
    right: 0,

    alignItems: 'center',

    zIndex: 10,
  },

  handle: {
    width: 28,
    height: 4,



    backgroundColor: '#555555',
  },

  // ==========================================================
  // CONTENT
  // ==========================================================

  content: {
    position: 'absolute',

    top: 0,
    left: 0,
    right: 0,

    alignItems: 'center',
    justifyContent: 'center',

    paddingBottom: 2,

    zIndex: 5,
  },

  // ==========================================================
  // TITLE
  // ==========================================================

  title: {
    color: '#FFFFFF',

    fontSize: 17,

    fontWeight: '700',

    textAlign: 'center',

    marginTop: 12,
  },

  // ==========================================================
  // MESSAGE
  // ==========================================================

  message: {
    color: '#D1D5DB',

    fontSize: 14,

    lineHeight: 20,

    textAlign: 'center',

    marginTop: 5,

    maxWidth: NOTIFICATION_WIDTH * 0.8,
  },

  // ==========================================================
  // DATE / TIME
  // ==========================================================

  dateTime: {
    color: '#9CA3AF',

    fontSize: 11,

    marginTop: 7,

    fontWeight: '500',
  },

  // ==========================================================
  // ARROW
  // ==========================================================

  arrow: {
    position: 'absolute',

    right: 8,
    bottom: 8,

    color: '#FFFFFF',

    fontSize: 10,
  },
});