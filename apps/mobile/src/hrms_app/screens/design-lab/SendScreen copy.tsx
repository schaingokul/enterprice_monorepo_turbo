import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedProps,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
  runOnJS,
} from 'react-native-reanimated';
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const TRIGGER_THRESHOLD = -150;

// Wrap StatusBar with Reanimated for dynamic updates
const AnimatedStatusBar = Animated.createAnimatedComponent(StatusBar);

const SendScreen: React.FC = () => {
  const insets = useSafeAreaInsets();

  // The SVG notch design has a fixed 90 dp visual height.
  // With translucent StatusBar the window draws behind the status
  // bar, so we extend the container by insets.top to push the
  // SVG content below the status bar on every device.
  const NOTCH_VISUAL_HEIGHT = 90;
  const topHeaderHeight = NOTCH_VISUAL_HEIGHT + insets.top;

  const notchProgress = useSharedValue(0);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const [isNotchExpanded, setIsNotchExpanded] = React.useState(false);

  const triggerHaptic = (type: any = 'impactLight') => {
    ReactNativeHapticFeedback.trigger(type, {
      enableVibrateFallback: true,
      ignoreAndroidSystemSettings: false,
    });
  };

  const handleSendSuccess = () => {
    triggerHaptic('notificationSuccess');
  };

  const updateStatusBarState = (progress: number) => {
    // Switch status bar icon visibility based on notch collapse/expand
    setIsNotchExpanded(progress > 0.3);
  };

  // ============================================================
  // NOTCH GESTURE
  // ============================================================
  const notchGesture = Gesture.Pan()
    .onUpdate(event => {
      const movement = event.translationY;
      notchProgress.value = interpolate(
        movement,
        [-80, 0, 80],
        [0, 0.5, 1],
        Extrapolation.CLAMP,
      );
      runOnJS(updateStatusBarState)(notchProgress.value);
    })
    .onEnd(event => {
      if (event.translationY > 25) {
        notchProgress.value = withSpring(1, { damping: 18, stiffness: 180 });
        runOnJS(updateStatusBarState)(1);
        runOnJS(triggerHaptic)('impactMedium');
      } else if (event.translationY < -25) {
        notchProgress.value = withSpring(0, { damping: 18, stiffness: 180 });
        runOnJS(updateStatusBarState)(0);
        runOnJS(triggerHaptic)('impactLight');
      } else {
        const target = notchProgress.value > 0.5 ? 1 : 0;
        notchProgress.value = withSpring(target);
        runOnJS(updateStatusBarState)(target);
      }
    });

  // ============================================================
  // CARD DRAG GESTURE
  // ============================================================
  const cardGesture = Gesture.Pan()
    .onChange(event => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;

      if (event.translationY < 0) {
        notchProgress.value = interpolate(
          event.translationY,
          [0, TRIGGER_THRESHOLD],
          [0, 1],
          Extrapolation.CLAMP,
        );
        runOnJS(updateStatusBarState)(notchProgress.value);
      }
    })
    .onFinalize(event => {
      if (event.translationY <= TRIGGER_THRESHOLD) {
        runOnJS(handleSendSuccess)();
        notchProgress.value = withSpring(1);
        runOnJS(updateStatusBarState)(1);
      } else {
        notchProgress.value = withSpring(0);
        runOnJS(updateStatusBarState)(0);
      }

      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
    });

  // ============================================================
  // ANIMATED STYLES
  // ============================================================
  const notchContentStyle = useAnimatedStyle(() => ({
    opacity: interpolate(notchProgress.value, [0, 0.2, 1], [0, 0.4, 1], Extrapolation.CLAMP),
    transform: [
      { translateY: interpolate(notchProgress.value, [0, 1], [-10, 8], Extrapolation.CLAMP) },
      { scale: interpolate(notchProgress.value, [0, 1], [0.85, 1], Extrapolation.CLAMP) },
    ],
  }));

  const arrowStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${interpolate(notchProgress.value, [0, 1], [180, 0], Extrapolation.CLAMP)}deg` },
    ],
  }));

  const animatedCardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      {
        scale: interpolate(
          translateY.value,
          [TRIGGER_THRESHOLD, 0],
          [0.85, 1],
          Extrapolation.CLAMP,
        ),
      },
    ],
  }));

  const toggleNotch = () => {
    triggerHaptic('selection');
    const target = notchProgress.value === 0 ? 1 : 0;
    notchProgress.value = withTiming(target, { duration: 350 });
    updateStatusBarState(target);
  };

  return (
    <GestureHandlerRootView style={styles.root}>
      {/* 
        Shows dark icons (time/battery) on light background when collapsed, 
        and light icons on dark background when notch expands
      */}
      <StatusBar
        barStyle={isNotchExpanded ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent={true}
        animated={true}
      />

      <View style={styles.container}>
        {/* TOP DYNAMIC ISLAND / CAMERA NOTCH AREA */}
        <GestureDetector gesture={notchGesture}>
          {/* Height = 90 dp visual notch + insets.top so the SVG
              always starts at the top of the screen while its
              interactive content sits below the status bar. */}
          <View style={[styles.topHeaderContainer, { height: topHeaderHeight }]}>
            <Svg height={topHeaderHeight} width={width} style={styles.svgContainer}>
              <Path
                d={`
                  M 0,0
                  H ${width}
                  V 0
                  C ${width - 30},0 ${width - 50},${NOTCH_VISUAL_HEIGHT + insets.top} ${width / 2 + 110},${NOTCH_VISUAL_HEIGHT + insets.top}
                  H ${width / 2 - 110}
                  C ${width / 2 - 110 - 60},${NOTCH_VISUAL_HEIGHT + insets.top} ${30},0 0,0
                  Z
                `}
                fill="#000000"
              />
            </Svg>

            <Animated.View
              style={[
                styles.notchContent,
                // Shift notch content below the status bar by adding
                // insets.top to the base offset so it is never clipped.
                {
                  top: (Platform.OS === 'ios' ? 16 : 8) + insets.top,
                },
                notchContentStyle,
              ]}
            >
              <View style={styles.sendToRow}>
                <Text style={styles.sendToText}>
                  Send <Text style={styles.boldText}>to</Text>
                </Text>
                <View style={styles.avatarGroup}>
                  <Image source={{ uri: 'https://i.pravatar.cc/100?img=1' }} style={[styles.avatar, { zIndex: 3 }]} />
                  <Image source={{ uri: 'https://i.pravatar.cc/100?img=2' }} style={[styles.avatar, { marginLeft: -12, zIndex: 2 }]} />
                  <Image source={{ uri: 'https://i.pravatar.cc/100?img=3' }} style={[styles.avatar, { marginLeft: -12, zIndex: 1 }]} />
                </View>
              </View>

              <Animated.Text style={[styles.arrowIcon, arrowStyle]}>↖</Animated.Text>
            </Animated.View>

            <TouchableOpacity style={[styles.circleBtn, styles.leftBtn]} onPress={toggleNotch}>
              <Text style={styles.gridIcon}>⠿</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.circleBtn, styles.rightBtn]} onPress={toggleNotch}>
              <Text style={styles.plusIcon}>+</Text>
            </TouchableOpacity>
          </View>
        </GestureDetector>

        <Text style={styles.dragText}>Drag card up to send</Text>

        {/* DRAGGABLE CARD */}
        <GestureDetector gesture={cardGesture}>
          <Animated.View style={[styles.cardContainer, animatedCardStyle]}>
            <View style={styles.cardHeader}>
              <Text style={styles.visaText}>VISA</Text>
              <Text style={styles.balanceText}>$2,450</Text>
            </View>

            <View style={styles.chip} />

            <Text style={styles.cardNumber}>•••• •••• •••• 4582</Text>

            <View style={styles.cardFooter}>
              <View>
                <Text style={styles.cardHolderTitle}>CARD HOLDER</Text>
                <Text style={styles.cardHolderName}>GOKUL EASWARAN</Text>
              </View>
              <View style={styles.validThruContainer}>
                <Text style={styles.validThruLabel}>VALID THRU</Text>
                <Text style={styles.validThruDate}>12/28</Text>
              </View>
            </View>

            <View style={styles.cardActionsRow}>
              <View style={styles.actionItem}>
                <View style={styles.actionBtn}>
                  <Text style={styles.actionIcon}>$</Text>
                </View>
                <Text style={styles.actionLabel}>Send</Text>
              </View>
              <View style={styles.actionItem}>
                <View style={styles.actionBtn}>
                  <Text style={styles.actionIcon}>+</Text>
                </View>
                <Text style={styles.actionLabel}>Add</Text>
              </View>
              <View style={styles.actionItem}>
                <View style={styles.actionBtn}>
                  <Text style={styles.actionIcon}>⋮</Text>
                </View>
                <Text style={styles.actionLabel}>More</Text>
              </View>
            </View>
          </Animated.View>
        </GestureDetector>
      </View>
    </GestureHandlerRootView>
  );
};

export default SendScreen;

const styles = StyleSheet.create({
  root: { flex: 1 },
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  // height is applied dynamically (NOTCH_VISUAL_HEIGHT + insets.top)
  topHeaderContainer: { width: '100%', position: 'relative' },
  svgContainer: { position: 'absolute', top: 0, left: 0 },
  notchContent: {
    position: 'absolute',
    // top is applied dynamically ((ios?16:8) + insets.top) in JSX
    left: width * 0.18,
    right: width * 0.18,
    alignItems: 'center',
  },
  sendToRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
  },
  sendToText: { color: '#8E8E93', fontSize: 15 },
  boldText: { color: '#FFFFFF', fontWeight: 'bold' },
  avatarGroup: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: '#000000' },
  arrowIcon: { color: '#FFFFFF', fontSize: 16, marginTop: 4 },
  circleBtn: {
    position: 'absolute',
    top: 35,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  leftBtn: { left: 20 },
  rightBtn: { right: 20 },
  gridIcon: { fontSize: 18, color: '#374151' },
  plusIcon: { fontSize: 22, color: '#374151' },
  dragText: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 15,
    marginBottom: 20,
  },
  cardContainer: {
    backgroundColor: '#0047FF',
    marginHorizontal: 20,
    borderRadius: 28,
    padding: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  visaText: { color: '#FFFFFF', fontSize: 22, fontWeight: '900', fontStyle: 'italic' },
  balanceText: { color: '#FFFFFF', fontSize: 26, fontWeight: 'bold' },
  chip: { width: 42, height: 30, backgroundColor: '#D1D5DB', borderRadius: 6, marginVertical: 20 },
  cardNumber: { color: '#FFFFFF', fontSize: 18, letterSpacing: 2, fontWeight: '600' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20, marginBottom: 25 },
  cardHolderTitle: { color: '#93C5FD', fontSize: 9, fontWeight: '600' },
  cardHolderName: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold', marginTop: 2 },
  validThruContainer: { alignItems: 'flex-end' },
  validThruLabel: { color: '#93C5FD', fontSize: 9, fontWeight: '600' },
  validThruDate: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold', marginTop: 2 },
  cardActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
    paddingTop: 16,
  },
  actionItem: { alignItems: 'center' },
  actionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  actionIcon: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  actionLabel: { color: '#E0E7FF', fontSize: 11 },
});