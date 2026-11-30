
import React, {
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from 'react';

import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  ScrollView,
  Platform,
  Animated,
  Easing,
  LayoutChangeEvent,
} from 'react-native';

// =============================================
// TYPES
// =============================================

type HeightValue = number | `${number}%`;

type EntranceTemplateProps = {
  HeaderSources?: React.ReactNode;
  ContentSources?: React.ReactNode;

  headerHeight?: HeightValue;
  contentHeight?: HeightValue;

  /**
   * Automatically start entrance animation.
   * Set false when Navigation Engine controls transitions.
   */
  autoEnter?: boolean;

  onEntranceComplete?: () => void;
  onExitComplete?: () => void;
};

export type EntranceTemplateRef = {
  enter: () => void;
  exit: (callback?: () => void) => void;
  cancel: () => void;
  reset: () => void;
};

const COLORS = {
  header: '#F3F2E9',
  chat: '#29292B',
};

// =============================================
// COMPONENT
// =============================================

const EntranceTemplate = forwardRef<
  EntranceTemplateRef,
  EntranceTemplateProps
>(({
  HeaderSources,
  ContentSources,

  headerHeight = 0.20,
  contentHeight = 0.80,

  autoEnter = true,

  onEntranceComplete,
  onExitComplete,

}, ref) => {

  // =========================================
  // DYNAMIC HEIGHT
  // =========================================

  const [availableHeight, setAvailableHeight] = useState(0);

  const pendingEnter = useRef(false);

  const hasStartedAnimation = useRef(false);

  const handleLayout = (event: LayoutChangeEvent) => {
    const height = event.nativeEvent.layout.height;

    setAvailableHeight(previous =>
      previous === height ? previous : height
    );
  };

  const calculateHeight = (value: HeightValue) => {
    if (typeof value === 'string') {
      return availableHeight * (parseFloat(value) / 100);
    }

    return value <= 1
      ? availableHeight * value
      : value;
  };

  const headerHeightComponent = calculateHeight(headerHeight);
  const contentHeightComponent = calculateHeight(contentHeight);

  // =========================================
  // ANIMATION VALUES
  // =========================================

  const slideAnim = useRef(new Animated.Value(0)).current;

  const handleSlideAnim = useRef(
    new Animated.Value(12)
  ).current;

  const handleOpacityAnim = useRef(
    new Animated.Value(0)
  ).current;

  const contentOpacityAnim = useRef(
    new Animated.Value(0)
  ).current;

  const animationRef =
    useRef<Animated.CompositeAnimation | null>(null);

  const animationGeneration = useRef(0);

  const isExiting = useRef(false);

  const exitCallbacks = useRef<Array<() => void>>([]);

  // =========================================
  // STOP ANIMATION
  // =========================================

  const stopAnimation = () => {
    // Invalidate callbacks belonging to previous animations.
    animationGeneration.current += 1;

    animationRef.current?.stop();
    animationRef.current = null;
  };

  // =========================================
  // PREPARE INITIAL STATE
  // =========================================

  const prepareInitialState = () => {
    slideAnim.setValue(contentHeightComponent);
    handleSlideAnim.setValue(12);
    handleOpacityAnim.setValue(0);
    contentOpacityAnim.setValue(0);
  };

  const prepareRestingState = () => {
    slideAnim.setValue(0);
    handleSlideAnim.setValue(0);
    handleOpacityAnim.setValue(1);
    contentOpacityAnim.setValue(1);
  };

  // =========================================
  // ENTRANCE ANIMATION
  // =========================================

  const enter = () => {

    // Wait for layout measurement if necessary.
    if (availableHeight <= 0 || contentHeightComponent <= 0) {
      pendingEnter.current = true;
      return;
    }

    pendingEnter.current = false;
  
    stopAnimation();

    isExiting.current = false;
     hasStartedAnimation.current = true;

    prepareInitialState();

    const currentGeneration = animationGeneration.current;

    const animation = Animated.sequence([

      Animated.delay(250),

      Animated.parallel([

        // Main container slides upward
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 900,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),

        // Handle slides upward
        Animated.timing(handleSlideAnim, {
          toValue: 0,
          duration: 650,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),

        // Handle fades in
        Animated.timing(handleOpacityAnim, {
          toValue: 1,
          duration: 550,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),

        // Content fades in
        Animated.timing(contentOpacityAnim, {
          toValue: 1,
          duration: 750,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),

      ]),

    ]);

    animationRef.current = animation;

    animation.start(({ finished }) => {

      if (
        currentGeneration !== animationGeneration.current
      ) {
        return;
      }

      animationRef.current = null;

      if (finished && isExiting.current) {
        onExitComplete?.();

        const callbacks = [...exitCallbacks.current];

        exitCallbacks.current = [];

        callbacks.forEach(exitCallback => {
          exitCallback();
        });
      } else if (finished) {
        onEntranceComplete?.();
      }

    });
  };

  const enterRef = useRef(enter);
  enterRef.current = enter;

  const prepareRestingStateRef = useRef(prepareRestingState);
  prepareRestingStateRef.current = prepareRestingState;

  // =========================================
  // EXIT ANIMATION
  // =========================================

  const exit = (callback?: () => void) => {

    if (callback) {
      exitCallbacks.current.push(callback);
    }

    // Allow additional callers to wait for the same exit.
    if (isExiting.current) {
      return;
    }

    console.log('[ENTRANCE TEMPLATE] EXIT START', {
  isExiting: isExiting.current,
  callbackProvided: Boolean(callback),
  contentHeightComponent,
  stack: new Error().stack,
});

    pendingEnter.current = false;

    isExiting.current = true;
    hasStartedAnimation.current = true;

    stopAnimation();

    const currentGeneration = animationGeneration.current;

    const animation = Animated.parallel([

      // Main container slides downward
      Animated.timing(slideAnim, {
        toValue: contentHeightComponent,
        duration: 750,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),

      // Handle slides downward
      Animated.timing(handleSlideAnim, {
        toValue: 12,
        duration: 600,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),

      // Handle fades out
      Animated.timing(handleOpacityAnim, {
        toValue: 0,
        duration: 450,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),

      // Content fades out
      Animated.timing(contentOpacityAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),

    ]);

    animationRef.current = animation;

    animation.start(({ finished }) => {

      if (
        currentGeneration !== animationGeneration.current
      ) {
        return;
      }

      animationRef.current = null;

      if (finished && isExiting.current) {

        onExitComplete?.();

        const callbacks = [...exitCallbacks.current];

        exitCallbacks.current = [];

        callbacks.forEach(exitCallback => {
          exitCallback();
        });

      }

    });
  };

  // =========================================
  // CANCEL ANIMATION
  // =========================================

  const cancel = () => {

    pendingEnter.current = false;

    isExiting.current = false;

    stopAnimation();

    // Resolve any waiting exit callbacks without reporting
    // a successful exit.
    exitCallbacks.current = [];
  };

  const reset = () => {
    pendingEnter.current = false;
    isExiting.current = false;
    stopAnimation();
    prepareRestingState();
    hasStartedAnimation.current = true;
  };

  // =========================================
  // INITIAL / ENGINE CONTROLLED ENTRANCE
  // =========================================

  useEffect(() => {
    if (availableHeight <= 0) {
      return;
    }

    if (pendingEnter.current) {
      enterRef.current();
      return;
    }

    if (autoEnter && !hasStartedAnimation.current) {
      enterRef.current();
    } else if (
      !autoEnter &&
      !hasStartedAnimation.current
    ) {
      prepareRestingStateRef.current();
      hasStartedAnimation.current = true;
    }
  }, [availableHeight, contentHeightComponent, autoEnter]);

  // =========================================
  // CLEANUP
  // =========================================

  useEffect(() => {

    return () => {
      pendingEnter.current = false;
      stopAnimation();
      exitCallbacks.current = [];
    };

  }, []);

  // =========================================
  // EXPOSE METHODS TO PARENT
  // =========================================

  useImperativeHandle(ref, () => ({
    enter,
    exit,
    cancel,
    reset,
  }));

  // =========================================
  // UI
  // =========================================

  return (
    <SafeAreaView
      style={styles.safeArea}
      onLayout={handleLayout}
    >

      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.header}
      />

      {/* HEADER SECTION */}

      <View
        style={[
          styles.profileHeader,
          {
            height: headerHeightComponent,
          },
        ]}
      >

        <View style={styles.profileRow}>
          {HeaderSources}
        </View>

      </View>

      {/* ANIMATED CONTENT SECTION */}

      <Animated.View
        style={[
          styles.chatPanel,
          {
            height: contentHeightComponent,
            opacity: contentOpacityAnim,

            transform: [
              { translateY: slideAnim },
            ],
          },
        ]}
      >

        {/* HANDLE */}

        <Animated.View
          style={[
            styles.handleWrap,
            {
              opacity: handleOpacityAnim,

              transform: [
                { translateY: handleSlideAnim },
              ],
            },
          ]}
        >
          <View style={styles.handle} />
        </Animated.View>

        {/* SCROLLABLE CONTENT */}

        <ScrollView
          style={styles.messages}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >

          {ContentSources}

        </ScrollView>

        {/* HOME INDICATOR */}

        <View style={styles.homeIndicator} />

      </Animated.View>

    </SafeAreaView>
  );
});

export default EntranceTemplate;

// =============================================
// STYLES
// =============================================

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.header,
  },

  profileHeader: {
    backgroundColor: COLORS.header,
    justifyContent: 'flex-end',
    paddingHorizontal: 28,
  },

  profileRow: {
    height: 92,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  handleWrap: {
    height: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  handle: {
    width: 55,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#eeeeef',
  },

  chatPanel: {
    backgroundColor: COLORS.chat,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingTop: 14,
    overflow: 'hidden',
  },

  messages: {
    flex: 1,
  },

  messagesContent: {
    paddingHorizontal: 8,
    paddingBottom: 10,
  },

  homeIndicator: {
    alignSelf: 'center',
    width: 155,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    marginBottom: Platform.OS === 'ios' ? 7 : 10,
  },

});
