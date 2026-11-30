import { useRef } from 'react';
import { NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { useCurrentRoute } from './useCurrentRoute';
import { useTabBarVisibilityStore } from '../../../shared/hooks/context/TabBarVisibilityContext';

export function useScrollTabBar() {
  const currentRouteName = useCurrentRoute();
  const { setRouteVisibility } = useTabBarVisibilityStore();
  
  const isVisibleRef = useRef(true);
  const lastScrollY = useRef(0);
  const scrollAccumulator = useRef(0);
  const ACCUMULATOR_THRESHOLD = 15; // Minimum scroll delta required to trigger transition

  const isAtBottomBoundaryRef = useRef(false);

  // 🛡️ Cooldown guard to prevent rapid state-flipping (glitch thrashing)
  const lastToggleTime = useRef(0);
  const COOLDOWN_MS = 400;

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!currentRouteName) {
      return;
    }

    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const currentScrollY = contentOffset.y;
    
    // 1️⃣ Calculate maximum possible scroll position safely
    const maxScrollY = Math.max(0, contentSize.height - layoutMeasurement.height);

    // 2️⃣ CLAMP SCROLL Y: Neutralize overscroll/bounce spikes (e.g. 30 -> 60 -> 30)
    const clampedScrollY = Math.min(Math.max(0, currentScrollY), maxScrollY);

    // 3️⃣ Top boundary guard: Always show tab bar when scrolled to top
    if (currentScrollY <= 0) {
      isAtBottomBoundaryRef.current = false;
      if (!isVisibleRef.current) {
        console.log(`🟢 [TRIGGER] Hit Top -> Setting Visible TRUE`);
        isVisibleRef.current = true;
        setRouteVisibility(currentRouteName, true);
      }
      lastScrollY.current = 0;
      scrollAccumulator.current = 0;
      return;
    }

    // 4️⃣ Bottom boundary guard: Always show tab bar when reaching the end
    const BOTTOM_TOLERANCE = 5;
    if (currentScrollY >= maxScrollY - BOTTOM_TOLERANCE) {
      isAtBottomBoundaryRef.current = true;
      if (!isVisibleRef.current) {
        console.log(`🟢 [TRIGGER] Hit Bottom -> Setting Visible TRUE`);
        isVisibleRef.current = true;
        setRouteVisibility(currentRouteName, true);
      }
      lastScrollY.current = maxScrollY;
      scrollAccumulator.current = 0;
      return;
    }

    // 5️⃣ Calculate differential using the clamped value
    const diff = clampedScrollY - lastScrollY.current;
    lastScrollY.current = clampedScrollY;

    // Ignore micro-movements or jitter frames (< 1px)
    if (Math.abs(diff) < 1) {
      return;
    }

    // If direction changed, reset accumulator
    if ((scrollAccumulator.current > 0 && diff < 0) || (scrollAccumulator.current < 0 && diff > 0)) {
      scrollAccumulator.current = 0;
    }

    scrollAccumulator.current += diff;

    // Check if cooldown period has passed to prevent rapid-fire state toggling
    const now = Date.now();
    const canToggle = now - lastToggleTime.current > COOLDOWN_MS;

    // 6️⃣ Scroll Down -> Hide Tab Bar
    if (scrollAccumulator.current > ACCUMULATOR_THRESHOLD && isVisibleRef.current) {
      console.log(`🔴 [TRIGGER] Accumulator (${scrollAccumulator.current.toFixed(1)}) > Threshold -> Setting Visible FALSE`);
      lastToggleTime.current = now;
      isVisibleRef.current = false;
      setRouteVisibility(currentRouteName, false);
      scrollAccumulator.current = 0;
    } 
    // 7️⃣ Scroll Up -> Show Tab Bar
    else if (scrollAccumulator.current < -ACCUMULATOR_THRESHOLD && !isVisibleRef.current) {
      console.log(`🟢 [TRIGGER] Accumulator (${scrollAccumulator.current.toFixed(1)}) < -Threshold -> Setting Visible TRUE`);
      lastToggleTime.current = now;
      isVisibleRef.current = true;
      setRouteVisibility(currentRouteName, true);
      scrollAccumulator.current = 0;
    }
  };

  return {
    scrollProps: {
      onScroll: handleScroll,
      scrollEventThrottle: 16, // Fires at 60fps for smooth tracking
    },
  };
}