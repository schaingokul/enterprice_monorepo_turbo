import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
  SafeAreaView,
  useWindowDimensions,
} from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {Ionicons} from '@react-native-vector-icons/ionicons';
import type { TabBarItem, TabBarProps } from './TabBar.types';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export type TabRouteName =
  | 'Home'
  | 'Search'
  | 'Favorites'
  | 'Notifications'
  | 'Cart';

export type PresetType =
  | 'type1'
  | 'type2'
  | 'type3'
  | 'type4'
  | 'type5'
  | 'type6'
  | 'type7';

export interface StaticTabItem {
  id: string;
  name: TabRouteName;
  label: string;
  screenTitle: string;
  isDetached?: boolean;
  isPrimaryAction?: boolean;
  badgeCount?: number;
  onPressOverride?: () => void;
}

type TabSegment =
  | { kind: 'detached'; item: StaticTabItem }
  | { kind: 'pill'; items: StaticTabItem[] };

function buildTabSegments(tabs: StaticTabItem[]): TabSegment[] {
  const segments: TabSegment[] = [];
  let currentPillGroup: StaticTabItem[] = [];

  const flushPillGroup = () => {
    if (currentPillGroup.length > 0) {
      segments.push({ kind: 'pill', items: currentPillGroup });
      currentPillGroup = [];
    }
  };

  for (const tab of tabs) {
    if (tab.isDetached) {
      flushPillGroup();
      segments.push({ kind: 'detached', item: tab });
    } else {
      currentPillGroup.push(tab);
    }
  }

  flushPillGroup();
  return segments;
}

// Type 1: All isDetached true -> split evenly across the row
export const TYPE_1_TABS: StaticTabItem[] = [
  { id: 't1-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: true },
  { id: 't1-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: true },
  { id: 't1-fav', name: 'Favorites', label: 'Favorites', screenTitle: 'Favorites Screen', isDetached: true },
  { id: 't1-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: true, badgeCount: 2 },
  { id: 't1-cart', name: 'Cart', label: 'Scan', screenTitle: 'Scan Document', isDetached: true, isPrimaryAction: true, badgeCount: 1 },
];

// Type 2: Leading Home detached, middle Search/Favorites/Notifications in pill, trailing Cart detached
export const TYPE_2_TABS: StaticTabItem[] = [
  { id: 't2-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: true },
  { id: 't2-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: false },
  { id: 't2-fav', name: 'Favorites', label: 'Favorites', screenTitle: 'Favorites Screen', isDetached: false },
  { id: 't2-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: false, badgeCount: 1 },
  { id: 't2-cart', name: 'Cart', label: 'Scan', screenTitle: 'Scan Document', isDetached: true, badgeCount: 1 },
];

// Type 3: Classic Pill + Right Detached Action (Reference Design)
export const TYPE_3_TABS: StaticTabItem[] = [
  { id: 't3-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: false },
  { id: 't3-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: false },
  { id: 't3-fav', name: 'Favorites', label: 'Favorites', screenTitle: 'Favorites Screen', isDetached: false },
  { id: 't3-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: false, badgeCount: 3 },
  { id: 't3-cart', name: 'Cart', label: 'Scan', screenTitle: 'Scan Document', isDetached: true, badgeCount: 1 },
];

// Type 4: Leading Detached Action + Right Pill
export const TYPE_4_TABS: StaticTabItem[] = [
  { id: 't4-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: true },
  { id: 't4-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: false },
  { id: 't4-fav', name: 'Favorites', label: 'Saved', screenTitle: 'Favorites Screen', isDetached: false },
  { id: 't4-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: false, badgeCount: 2 },
];

// Type 5: Split Dual Pills with Center Detached Action Button
export const TYPE_5_TABS: StaticTabItem[] = [
  { id: 't5-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: false },
  { id: 't5-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: false },
  { id: 't5-cart', name: 'Cart', label: 'Scan', screenTitle: 'Scan Document', isDetached: true, isPrimaryAction: true },
  { id: 't5-fav', name: 'Favorites', label: 'Saved', screenTitle: 'Favorites Screen', isDetached: false },
  { id: 't5-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: false, badgeCount: 1 },
];

// Type 6: Unified Single Pill (No Detached Buttons)
export const TYPE_6_TABS: StaticTabItem[] = [
  { id: 't6-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: false },
  { id: 't6-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: false },
  { id: 't6-fav', name: 'Favorites', label: 'Saved', screenTitle: 'Favorites Screen', isDetached: false },
  { id: 't6-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: false, badgeCount: 4 },
];

// Type 7: Compact Two-Item Bar (Dynamic Shrink)
export const TYPE_7_TABS: StaticTabItem[] = [
  { id: 't7-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: false },
  { id: 't7-cart', name: 'Cart', label: 'Scan', screenTitle: 'Scan Document', isDetached: true, badgeCount: 1 },
];

const PRESET_MAP: Record<PresetType, { label: string; description: string; tabs: StaticTabItem[] }> = {
  type1: {
    label: 'Type 1: All Detached',
    description: 'Every item detached and evenly distributed across the row',
    tabs: TYPE_1_TABS,
  },
  type2: {
    label: 'Type 2: Ends + Pill',
    description: 'Home & Scan detached at ends; middle tabs grouped in one pill',
    tabs: TYPE_2_TABS,
  },
  type3: {
    label: 'Type 3: Pill + Right',
    description: 'Navigation pill on left with detached action circle on right',
    tabs: TYPE_3_TABS,
  },
  type4: {
    label: 'Type 4: Left + Pill',
    description: 'Detached circle on left with navigation pill on right',
    tabs: TYPE_4_TABS,
  },
  type5: {
    label: 'Type 5: Dual Pills + Center',
    description: 'Two pills framing a highlighted center detached action button',
    tabs: TYPE_5_TABS,
  },
  type6: {
    label: 'Type 6: Single Pill',
    description: 'All items grouped inside one unified pill container',
    tabs: TYPE_6_TABS,
  },
  type7: {
    label: 'Type 7: Compact 2-Item',
    description: 'Compact dynamic width for two items',
    tabs: TYPE_7_TABS,
  },
};

interface TabIconProps {
  name: TabRouteName;
  isFocused: boolean;
  isLightIcon?: boolean;
}

const TabIcon: React.FC<TabIconProps> = ({
  name,
  isFocused,
  isLightIcon = false,
}) => {
  const color = isLightIcon ? '#FFFFFF' : isFocused ? '#967272' : '#9A9A9A';

  switch (name) {
    case 'Home':
      return (
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          {isFocused ? (
            <Path
              d="M10.707 2.293a1.8 1.8 0 0 1 2.586 0l7 7.143A2 2 0 0 1 21 10.857V19a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 19v-8.143a2 2 0 0 1 .707-1.421l7-7.143Z"
              fill={color}
            />
          ) : (
            <Path
              d="M3 10.5L12 3l9 7.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8.5Z"
              stroke={color}
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </Svg>
      );

    case 'Search':
      return (
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Circle cx={11} cy={11} r={7.5} stroke={color} strokeWidth={1.8} />
          <Path
            d="M16.5 16.5L21 21"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </Svg>
      );

    case 'Favorites':
      return (
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 20.5s-7.5-4.8-9.2-9.2C1.5 8 3.8 4.5 7.3 4.5c2 0 3.7 1.1 4.7 2.7 1-1.6 2.7-2.7 4.7-2.7 3.5 0 5.8 3.5 4.5 6.8-1.7 4.4-9.2 9.2-9.2 9.2Z"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={isFocused ? color : 'none'}
          />
        </Svg>
      );

    case 'Notifications':
      return (
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Path
            d="M18 8.5a6 6 0 0 0-12 0c0 6.5-2.5 8-2.5 8h17s-2.5-1.5-2.5-8Z"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={isFocused ? color : 'none'}
          />
          <Path
            d="M10 19.5a2.2 2.2 0 0 0 4 0"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </Svg>
      );

    case 'Cart':
      return (
        <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
          <Path
            d="M4 9V6a2 2 0 0 1 2-2h3"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M15 4h3a2 2 0 0 1 2 2v3"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M20 15v3a2 2 0 0 1-2 2h-3"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M9 20H6a2 2 0 0 1-2-2v-3"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M3 12h18"
            stroke={color}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </Svg>
      );
  }
};

export default function DynamicTabBarPreview(): React.JSX.Element {
  const [preset, setPreset] = useState<PresetType>('type2');
  const [activeTab, setActiveTab] = useState<TabRouteName>('Home');
  const [lastActionNote, setLastActionNote] = useState<string | null>(null);

  const currentPreset = PRESET_MAP[preset];
  const tabs = currentPreset.tabs;
  const allDetached = tabs.length > 0 && tabs.every((t) => Boolean(t.isDetached));
  const hasMultipleSegments = buildTabSegments(tabs).length > 1;
  const segments = buildTabSegments(tabs);
  const currentTabItem = tabs.find((tab) => tab.name === activeTab);

  const handleSelectTab = (tab: StaticTabItem) => {
    if (tab.onPressOverride) {
      tab.onPressOverride();
      setLastActionNote(`Custom action triggered on ${tab.label}`);
      return;
    }
    setLastActionNote(null);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setActiveTab(tab.name);
  };

  const handleSwitchPreset = (nextPreset: PresetType) => {
    setLastActionNote(null);
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setPreset(nextPreset);
    const nextTabs = PRESET_MAP[nextPreset].tabs;
    if (!nextTabs.some((t) => t.name === activeTab) && nextTabs[0]) {
      setActiveTab(nextTabs[0].name);
    }
  };

  const renderDetachedButton = (tab: StaticTabItem, evenSplit: boolean) => {
    const isFocused = activeTab === tab.name;
    const badgeCount = tab.badgeCount ?? 0;
    const isPrimary = Boolean(tab.isPrimaryAction);

    return (
      <TouchableOpacity
        key={tab.id}
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        onPress={() => handleSelectTab(tab)}
        activeOpacity={0.75}
        style={[
          styles.detachedButton,
          evenSplit && styles.evenDetachedButton,
          isPrimary && styles.primaryDetachedButton,
          !isPrimary && isFocused && styles.detachedButtonActive,
        ]}
      >
        <View style={styles.iconWrapper}>
          <TabIcon
            name={tab.name}
            isFocused={isFocused}
            isLightIcon={isPrimary}
          />
          {badgeCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{badgeCount}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Preset Switcher */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.switcherRow}
      >
        {(Object.keys(PRESET_MAP) as PresetType[]).map((key) => {
          const active = preset === key;
          return (
            <TouchableOpacity
              key={key}
              onPress={() => handleSwitchPreset(key)}
              style={[styles.switcherBtn, active && styles.switcherBtnActive]}
            >
              <Text
                style={[styles.switcherText, active && styles.switcherTextActive]}
              >
                {PRESET_MAP[key].label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Preview Screen Area */}
      <View style={styles.screenArea}>
        <Text style={styles.screenTitle}>
          {currentTabItem?.screenTitle ?? 'Home Screen'}
        </Text>
        <Text style={styles.screenSubtitle}>{currentPreset.description}</Text>
        {lastActionNote && (
          <Text style={styles.actionNote}>{lastActionNote}</Text>
        )}
      </View>

      {/* Dynamic Floating Tab Bar */}
      <View
        style={[
          styles.wrapper,
          allDetached ? styles.wrapperEvenSplit : styles.wrapperGrouped,
        ]}
      >
        {allDetached
          ? tabs.map((tab) => renderDetachedButton(tab, true))
          : segments.map((segment, index) => {
              if (segment.kind === 'detached') {
                return renderDetachedButton(segment.item, false);
              }

              return (
                <View
                  key={`pill-${index}`}
                  style={[
                    styles.pillContainer,
                    hasMultipleSegments
                      ? styles.pillContainerFlexible
                      : styles.pillContainerCompact,
                  ]}
                >
                  {segment.items.map((tab) => {
                    const isFocused = activeTab === tab.name;
                    const badgeCount = tab.badgeCount ?? 0;

                    return (
                      <TouchableOpacity
                        key={tab.id}
                        accessibilityRole="button"
                        accessibilityState={isFocused ? { selected: true } : {}}
                        onPress={() => handleSelectTab(tab)}
                        activeOpacity={0.85}
                        style={[
                          styles.tabItem,
                          isFocused
                            ? styles.tabItemActive
                            : styles.tabItemInactive,
                        ]}
                      >
                        <View style={styles.pillIconWrapper}>
                          <TabIcon name={tab.name} isFocused={isFocused} />
                          {!isFocused && badgeCount > 0 && (
                            <View style={styles.pillDotBadge} />
                          )}
                        </View>
                        {isFocused && (
                          <Text numberOfLines={1} style={styles.activeLabel}>
                            {tab.label}
                          </Text>
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              );
            })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#865252',

  },
  switcherRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    maxHeight: 58,

  },
  switcherBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#DCDCDC',
  },
  switcherBtnActive: {
    backgroundColor: '#111111',
  },
  switcherText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
  },
  switcherTextActive: {
    color: '#FFFFFF',
  },
  screenArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 90,
  },
  screenTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#181818',
  },
  screenSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  actionNote: {
    marginTop: 12,
    fontSize: 13,
    fontWeight: '600',
    color: '#111111',
  },
  wrapper: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 30 : 20,
    left: 46,
    right: 46,
    flexDirection: 'row',
    alignItems: 'center',
  },
  wrapperEvenSplit: {
    justifyContent: 'space-between',
    gap: 8,
  },
  wrapperGrouped: {
    justifyContent: 'center',
    gap: 10,
  },
  pillContainer: {
    height: 58,
    backgroundColor: '#df7b7b',
    borderRadius: 29,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    gap: 4,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 6,
  },
  pillContainerFlexible: {
    flex: 1,
    justifyContent: 'space-evenly',
  },
  pillContainerCompact: {
    flexShrink: 1,
    alignSelf: 'flex-start',
    justifyContent: 'center',
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    borderRadius: 22,
  },
  tabItemActive: {
    backgroundColor: '#E5E5E5',
    paddingHorizontal: 14,
  },
  tabItemInactive: {
    paddingHorizontal: 11,
  },
  pillIconWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillDotBadge: {
    position: 'absolute',
    top: -2,
    right: -3,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E52521',
  },
  activeLabel: {
    marginLeft: 6,
    fontSize: 13,
    fontWeight: '600',
    color: '#111111',
    letterSpacing: -0.2,
  },
  detachedButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 6,
  },
  evenDetachedButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  primaryDetachedButton: {
    backgroundColor: '#111111',
    borderColor: '#2A2A2A',
  },
  detachedButtonActive: {
    backgroundColor: '#EAEAEA',
  },
  iconWrapper: {
    position: 'relative',
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -6,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#E52521',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    lineHeight: 12,
  },
});

/**
 * Production tab-bar presentation. Route state and navigation callbacks are
 * supplied by TabBarRenderer; this component owns only the visual design.
 */
export const CustomTabBar: React.FC<TabBarProps> = ({
  tabs,
  activeKey,
  onPress,
  onLongPress,
  visible = true,
  styles: customStyles,
  testID,
}) => {
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const barWidth = Math.max(0, screenWidth - 32);
  const translateY = useRef(new Animated.Value(visible ? 0 : 100)).current;
  const opacity = useRef(new Animated.Value(visible ? 1 : 0)).current;

  useEffect(() => {
    const animation = Animated.parallel([
      Animated.timing(translateY, {
        toValue: visible ? 0 : 100,
        duration: 380,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: visible ? 1 : 0,
        duration: 380,
        useNativeDriver: true,
      }),
    ]);

    animation.start();
    return () => animation.stop();
  }, [opacity, translateY, visible]);

  const renderIcon = (tab: TabBarItem, active: boolean): React.ReactNode => {
  
    if (active && tab.activeIcon) {
      return tab.activeIcon;
    }

    if (typeof tab.icon === 'function') {
      return tab.icon({
        focused: active,
        color: active ? '#244F76' : '#244F76',
        size: 22,
      });
    }

    if (tab.icon) {
      return tab.icon;
    }

    const fallbackIcons: Record<string, string> = {
      Home: 'home-outline',
      Memories: 'images-outline',
      Send: 'send-outline',
      Feedback: 'chatbubble-ellipses-outline',
       Back: 'arrow-back',
  'Back to Home': 'home',
    Request: 'file-tray-full-outline',
  'Leave Request': 'calendar-outline',
  'Permission Request': 'time-outline',
  'On Duty Request': 'briefcase-outline',
  'Travel Request': 'airplane-outline',
    };
    
     const label = tab.label?.trim() ?? '';
  const iconName = fallbackIcons[label] ?? 'ellipse-outline';

    return (
      <Ionicons
        // name={fallbackIcons[tab.key] ?? 'ellipse-outline'}
        name={iconName as any}
        size={22}
        color={active ? '#244F76' : '#244F76'}
      />
    );
  };

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      testID={testID}
      style={[
        customBarStyles.container,
        customStyles?.container,
        {
          bottom: Math.max(insets.bottom, 12),
          transform: [{ translateY }],
          opacity,
        },
      ]}
    >
      <LinearGradient
        colors={['#2F6FAF', '#78A9DC', '#C2D9F2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[customBarStyles.pill, { width: barWidth }]}
      >
          {tabs.map((tab) => {
            const active = activeKey === tab.key;
            const badgeVisible = tab.badge !== undefined && tab.badge !== false;

            return (
              <TouchableOpacity
                key={tab.key}
                accessibilityRole="tab"
                accessibilityLabel={tab.accessibilityLabel ?? tab.label}
                accessibilityHint={tab.accessibilityHint}
                accessibilityState={{ selected: active, disabled: !!tab.disabled }}
                disabled={!!tab.disabled}
                testID={tab.testID}
                activeOpacity={0.82}
                onPress={() => onPress(tab)}
                onLongPress={() => onLongPress?.(tab)}
                style={[
                  customBarStyles.item,
                  customStyles?.item,
                  active && [customBarStyles.activeItem, customStyles?.activeItem],
                  tab.disabled && customBarStyles.disabledItem,
                ]}
              >
                {active && (
                  <View
                    pointerEvents="none"
                    style={customBarStyles.activeGradient}
                  />
                )}
                <View style={customBarStyles.iconWrapper}>
                  {renderIcon(tab, active)}
                  {badgeVisible && (
                    <View style={[customBarStyles.badge, customStyles?.badge]}>
                      {typeof tab.badge === 'boolean' ? null : (
                        <Text style={customBarStyles.badgeText}>{tab.badge}</Text>
                      )}
                    </View>
                  )}
                </View>
                {Boolean(tab.label) && (
                  <Text
                    numberOfLines={1}
                    style={[
                      customBarStyles.label,
                      active ? customBarStyles.activeLabel : customBarStyles.inactiveLabel,
                      customStyles?.label,
                      active ? customStyles?.activeLabel : customStyles?.inactiveLabel,
                    ]}
                  >
                    {tab.label}
                  </Text>
                )}
              </TouchableOpacity>
            );
          })}
      </LinearGradient>
    </Animated.View>
  );
};

const customBarStyles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 999,
  },
  pill: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 6,
    borderRadius: 29,
    borderWidth: 1.5,
    overflow: 'hidden',
    borderColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 6,
  },
  item: {
    flex: 1,
    minWidth: 0,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderRadius: 22,
  },
  activeItem: {
    paddingHorizontal: 6,
  },
  activeGradient: {
    ...StyleSheet.absoluteFill,
    borderRadius: 22,
    backgroundColor: '#C2D9F2',
  },
  disabledItem: {
    opacity: 0.45,
  },
  iconWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginLeft: 6,
    flexShrink: 1,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  activeLabel: {
    color: '#244F76',
    fontWeight:"800"
  },
  inactiveLabel: {
    color: '#244F76',
    fontWeight: '500',
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -5,
    minWidth: 8,
    height: 8,
    paddingHorizontal: 3,
    borderRadius: 9,
    backgroundColor: '#E52521',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
});



// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   Animated,
//   TouchableOpacity,
//   ScrollView,
//   StyleSheet,
//   LayoutAnimation,
//   Platform,
//   UIManager,
//   SafeAreaView,
//   useWindowDimensions,
// } from 'react-native';
// import Svg, { Path, Circle } from 'react-native-svg';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import {Ionicons} from '@react-native-vector-icons/ionicons';
// import type { TabBarItem, TabBarProps } from './TabBar.types';

// if (
//   Platform.OS === 'android' &&
//   UIManager.setLayoutAnimationEnabledExperimental
// ) {
//   UIManager.setLayoutAnimationEnabledExperimental(true);
// }

// export type TabRouteName =
//   | 'Home'
//   | 'Search'
//   | 'Favorites'
//   | 'Notifications'
//   | 'Cart';

// export type PresetType =
//   | 'type1'
//   | 'type2'
//   | 'type3'
//   | 'type4'
//   | 'type5'
//   | 'type6'
//   | 'type7';

// export interface StaticTabItem {
//   id: string;
//   name: TabRouteName;
//   label: string;
//   screenTitle: string;
//   isDetached?: boolean;
//   isPrimaryAction?: boolean;
//   badgeCount?: number;
//   onPressOverride?: () => void;
// }

// type TabSegment =
//   | { kind: 'detached'; item: StaticTabItem }
//   | { kind: 'pill'; items: StaticTabItem[] };

// function buildTabSegments(tabs: StaticTabItem[]): TabSegment[] {
//   const segments: TabSegment[] = [];
//   let currentPillGroup: StaticTabItem[] = [];

//   const flushPillGroup = () => {
//     if (currentPillGroup.length > 0) {
//       segments.push({ kind: 'pill', items: currentPillGroup });
//       currentPillGroup = [];
//     }
//   };

//   for (const tab of tabs) {
//     if (tab.isDetached) {
//       flushPillGroup();
//       segments.push({ kind: 'detached', item: tab });
//     } else {
//       currentPillGroup.push(tab);
//     }
//   }

//   flushPillGroup();
//   return segments;
// }

// // Type 1: All isDetached true -> split evenly across the row
// export const TYPE_1_TABS: StaticTabItem[] = [
//   { id: 't1-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: true },
//   { id: 't1-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: true },
//   { id: 't1-fav', name: 'Favorites', label: 'Favorites', screenTitle: 'Favorites Screen', isDetached: true },
//   { id: 't1-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: true, badgeCount: 2 },
//   { id: 't1-cart', name: 'Cart', label: 'Scan', screenTitle: 'Scan Document', isDetached: true, isPrimaryAction: true, badgeCount: 1 },
// ];

// // Type 2: Leading Home detached, middle Search/Favorites/Notifications in pill, trailing Cart detached
// export const TYPE_2_TABS: StaticTabItem[] = [
//   { id: 't2-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: true },
//   { id: 't2-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: false },
//   { id: 't2-fav', name: 'Favorites', label: 'Favorites', screenTitle: 'Favorites Screen', isDetached: false },
//   { id: 't2-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: false, badgeCount: 1 },
//   { id: 't2-cart', name: 'Cart', label: 'Scan', screenTitle: 'Scan Document', isDetached: true, badgeCount: 1 },
// ];

// // Type 3: Classic Pill + Right Detached Action (Reference Design)
// export const TYPE_3_TABS: StaticTabItem[] = [
//   { id: 't3-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: false },
//   { id: 't3-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: false },
//   { id: 't3-fav', name: 'Favorites', label: 'Favorites', screenTitle: 'Favorites Screen', isDetached: false },
//   { id: 't3-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: false, badgeCount: 3 },
//   { id: 't3-cart', name: 'Cart', label: 'Scan', screenTitle: 'Scan Document', isDetached: true, badgeCount: 1 },
// ];

// // Type 4: Leading Detached Action + Right Pill
// export const TYPE_4_TABS: StaticTabItem[] = [
//   { id: 't4-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: true },
//   { id: 't4-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: false },
//   { id: 't4-fav', name: 'Favorites', label: 'Saved', screenTitle: 'Favorites Screen', isDetached: false },
//   { id: 't4-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: false, badgeCount: 2 },
// ];

// // Type 5: Split Dual Pills with Center Detached Action Button
// export const TYPE_5_TABS: StaticTabItem[] = [
//   { id: 't5-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: false },
//   { id: 't5-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: false },
//   { id: 't5-cart', name: 'Cart', label: 'Scan', screenTitle: 'Scan Document', isDetached: true, isPrimaryAction: true },
//   { id: 't5-fav', name: 'Favorites', label: 'Saved', screenTitle: 'Favorites Screen', isDetached: false },
//   { id: 't5-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: false, badgeCount: 1 },
// ];

// // Type 6: Unified Single Pill (No Detached Buttons)
// export const TYPE_6_TABS: StaticTabItem[] = [
//   { id: 't6-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: false },
//   { id: 't6-search', name: 'Search', label: 'Search', screenTitle: 'Search Screen', isDetached: false },
//   { id: 't6-fav', name: 'Favorites', label: 'Saved', screenTitle: 'Favorites Screen', isDetached: false },
//   { id: 't6-notif', name: 'Notifications', label: 'Alerts', screenTitle: 'Notifications Screen', isDetached: false, badgeCount: 4 },
// ];

// // Type 7: Compact Two-Item Bar (Dynamic Shrink)
// export const TYPE_7_TABS: StaticTabItem[] = [
//   { id: 't7-home', name: 'Home', label: 'Home', screenTitle: 'Home Screen', isDetached: false },
//   { id: 't7-cart', name: 'Cart', label: 'Scan', screenTitle: 'Scan Document', isDetached: true, badgeCount: 1 },
// ];

// const PRESET_MAP: Record<PresetType, { label: string; description: string; tabs: StaticTabItem[] }> = {
//   type1: {
//     label: 'Type 1: All Detached',
//     description: 'Every item detached and evenly distributed across the row',
//     tabs: TYPE_1_TABS,
//   },
//   type2: {
//     label: 'Type 2: Ends + Pill',
//     description: 'Home & Scan detached at ends; middle tabs grouped in one pill',
//     tabs: TYPE_2_TABS,
//   },
//   type3: {
//     label: 'Type 3: Pill + Right',
//     description: 'Navigation pill on left with detached action circle on right',
//     tabs: TYPE_3_TABS,
//   },
//   type4: {
//     label: 'Type 4: Left + Pill',
//     description: 'Detached circle on left with navigation pill on right',
//     tabs: TYPE_4_TABS,
//   },
//   type5: {
//     label: 'Type 5: Dual Pills + Center',
//     description: 'Two pills framing a highlighted center detached action button',
//     tabs: TYPE_5_TABS,
//   },
//   type6: {
//     label: 'Type 6: Single Pill',
//     description: 'All items grouped inside one unified pill container',
//     tabs: TYPE_6_TABS,
//   },
//   type7: {
//     label: 'Type 7: Compact 2-Item',
//     description: 'Compact dynamic width for two items',
//     tabs: TYPE_7_TABS,
//   },
// };

// interface TabIconProps {
//   name: TabRouteName;
//   isFocused: boolean;
//   isLightIcon?: boolean;
// }

// const TabIcon: React.FC<TabIconProps> = ({
//   name,
//   isFocused,
//   isLightIcon = false,
// }) => {
//   const color = isLightIcon ? '#FFFFFF' : isFocused ? '#967272' : '#9A9A9A';

//   switch (name) {
//     case 'Home':
//       return (
//         <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
//           {isFocused ? (
//             <Path
//               d="M10.707 2.293a1.8 1.8 0 0 1 2.586 0l7 7.143A2 2 0 0 1 21 10.857V19a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 19v-8.143a2 2 0 0 1 .707-1.421l7-7.143Z"
//               fill={color}
//             />
//           ) : (
//             <Path
//               d="M3 10.5L12 3l9 7.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8.5Z"
//               stroke={color}
//               strokeWidth={1.8}
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           )}
//         </Svg>
//       );

//     case 'Search':
//       return (
//         <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
//           <Circle cx={11} cy={11} r={7.5} stroke={color} strokeWidth={1.8} />
//           <Path
//             d="M16.5 16.5L21 21"
//             stroke={color}
//             strokeWidth={1.8}
//             strokeLinecap="round"
//           />
//         </Svg>
//       );

//     case 'Favorites':
//       return (
//         <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
//           <Path
//             d="M12 20.5s-7.5-4.8-9.2-9.2C1.5 8 3.8 4.5 7.3 4.5c2 0 3.7 1.1 4.7 2.7 1-1.6 2.7-2.7 4.7-2.7 3.5 0 5.8 3.5 4.5 6.8-1.7 4.4-9.2 9.2-9.2 9.2Z"
//             stroke={color}
//             strokeWidth={1.8}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             fill={isFocused ? color : 'none'}
//           />
//         </Svg>
//       );

//     case 'Notifications':
//       return (
//         <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
//           <Path
//             d="M18 8.5a6 6 0 0 0-12 0c0 6.5-2.5 8-2.5 8h17s-2.5-1.5-2.5-8Z"
//             stroke={color}
//             strokeWidth={1.8}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             fill={isFocused ? color : 'none'}
//           />
//           <Path
//             d="M10 19.5a2.2 2.2 0 0 0 4 0"
//             stroke={color}
//             strokeWidth={1.8}
//             strokeLinecap="round"
//           />
//         </Svg>
//       );

//     case 'Cart':
//       return (
//         <Svg width={23} height={23} viewBox="0 0 24 24" fill="none">
//           <Path
//             d="M4 9V6a2 2 0 0 1 2-2h3"
//             stroke={color}
//             strokeWidth={1.8}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//           <Path
//             d="M15 4h3a2 2 0 0 1 2 2v3"
//             stroke={color}
//             strokeWidth={1.8}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//           <Path
//             d="M20 15v3a2 2 0 0 1-2 2h-3"
//             stroke={color}
//             strokeWidth={1.8}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//           <Path
//             d="M9 20H6a2 2 0 0 1-2-2v-3"
//             stroke={color}
//             strokeWidth={1.8}
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           />
//           <Path
//             d="M3 12h18"
//             stroke={color}
//             strokeWidth={1.8}
//             strokeLinecap="round"
//           />
//         </Svg>
//       );
//   }
// };

// export default function DynamicTabBarPreview(): React.JSX.Element {
//   const [preset, setPreset] = useState<PresetType>('type2');
//   const [activeTab, setActiveTab] = useState<TabRouteName>('Home');
//   const [lastActionNote, setLastActionNote] = useState<string | null>(null);

//   const currentPreset = PRESET_MAP[preset];
//   const tabs = currentPreset.tabs;
//   const allDetached = tabs.length > 0 && tabs.every((t) => Boolean(t.isDetached));
//   const hasMultipleSegments = buildTabSegments(tabs).length > 1;
//   const segments = buildTabSegments(tabs);
//   const currentTabItem = tabs.find((tab) => tab.name === activeTab);

//   const handleSelectTab = (tab: StaticTabItem) => {
//     if (tab.onPressOverride) {
//       tab.onPressOverride();
//       setLastActionNote(`Custom action triggered on ${tab.label}`);
//       return;
//     }
//     setLastActionNote(null);
//     LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
//     setActiveTab(tab.name);
//   };

//   const handleSwitchPreset = (nextPreset: PresetType) => {
//     setLastActionNote(null);
//     LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
//     setPreset(nextPreset);
//     const nextTabs = PRESET_MAP[nextPreset].tabs;
//     if (!nextTabs.some((t) => t.name === activeTab) && nextTabs[0]) {
//       setActiveTab(nextTabs[0].name);
//     }
//   };

//   const renderDetachedButton = (tab: StaticTabItem, evenSplit: boolean) => {
//     const isFocused = activeTab === tab.name;
//     const badgeCount = tab.badgeCount ?? 0;
//     const isPrimary = Boolean(tab.isPrimaryAction);

//     return (
//       <TouchableOpacity
//         key={tab.id}
//         accessibilityRole="button"
//         accessibilityState={isFocused ? { selected: true } : {}}
//         onPress={() => handleSelectTab(tab)}
//         activeOpacity={0.75}
//         style={[
//           styles.detachedButton,
//           evenSplit && styles.evenDetachedButton,
//           isPrimary && styles.primaryDetachedButton,
//           !isPrimary && isFocused && styles.detachedButtonActive,
//         ]}
//       >
//         <View style={styles.iconWrapper}>
//           <TabIcon
//             name={tab.name}
//             isFocused={isFocused}
//             isLightIcon={isPrimary}
//           />
//           {badgeCount > 0 && (
//             <View style={styles.badge}>
//               <Text style={styles.badgeText}>{badgeCount}</Text>
//             </View>
//           )}
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Preset Switcher */}
//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.switcherRow}
//       >
//         {(Object.keys(PRESET_MAP) as PresetType[]).map((key) => {
//           const active = preset === key;
//           return (
//             <TouchableOpacity
//               key={key}
//               onPress={() => handleSwitchPreset(key)}
//               style={[styles.switcherBtn, active && styles.switcherBtnActive]}
//             >
//               <Text
//                 style={[styles.switcherText, active && styles.switcherTextActive]}
//               >
//                 {PRESET_MAP[key].label}
//               </Text>
//             </TouchableOpacity>
//           );
//         })}
//       </ScrollView>

//       {/* Preview Screen Area */}
//       <View style={styles.screenArea}>
//         <Text style={styles.screenTitle}>
//           {currentTabItem?.screenTitle ?? 'Home Screen'}
//         </Text>
//         <Text style={styles.screenSubtitle}>{currentPreset.description}</Text>
//         {lastActionNote && (
//           <Text style={styles.actionNote}>{lastActionNote}</Text>
//         )}
//       </View>

//       {/* Dynamic Floating Tab Bar */}
//       <View
//         style={[
//           styles.wrapper,
//           allDetached ? styles.wrapperEvenSplit : styles.wrapperGrouped,
//         ]}
//       >
//         {allDetached
//           ? tabs.map((tab) => renderDetachedButton(tab, true))
//           : segments.map((segment, index) => {
//               if (segment.kind === 'detached') {
//                 return renderDetachedButton(segment.item, false);
//               }

//               return (
//                 <View
//                   key={`pill-${index}`}
//                   style={[
//                     styles.pillContainer,
//                     hasMultipleSegments
//                       ? styles.pillContainerFlexible
//                       : styles.pillContainerCompact,
//                   ]}
//                 >
//                   {segment.items.map((tab) => {
//                     const isFocused = activeTab === tab.name;
//                     const badgeCount = tab.badgeCount ?? 0;

//                     return (
//                       <TouchableOpacity
//                         key={tab.id}
//                         accessibilityRole="button"
//                         accessibilityState={isFocused ? { selected: true } : {}}
//                         onPress={() => handleSelectTab(tab)}
//                         activeOpacity={0.85}
//                         style={[
//                           styles.tabItem,
//                           isFocused
//                             ? styles.tabItemActive
//                             : styles.tabItemInactive,
//                         ]}
//                       >
//                         <View style={styles.pillIconWrapper}>
//                           <TabIcon name={tab.name} isFocused={isFocused} />
//                           {!isFocused && badgeCount > 0 && (
//                             <View style={styles.pillDotBadge} />
//                           )}
//                         </View>
//                         {isFocused && (
//                           <Text numberOfLines={1} style={styles.activeLabel}>
//                             {tab.label}
//                           </Text>
//                         )}
//                       </TouchableOpacity>
//                     );
//                   })}
//                 </View>
//               );
//             })}
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#865252',

//   },
//   switcherRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     maxHeight: 58,

//   },
//   switcherBtn: {
//     paddingVertical: 8,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//     backgroundColor: '#DCDCDC',
//   },
//   switcherBtnActive: {
//     backgroundColor: '#111111',
//   },
//   switcherText: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: '#333333',
//   },
//   switcherTextActive: {
//     color: '#FFFFFF',
//   },
//   screenArea: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 24,
//     paddingBottom: 90,
//   },
//   screenTitle: {
//     fontSize: 22,
//     fontWeight: '700',
//     color: '#181818',
//   },
//   screenSubtitle: {
//     marginTop: 6,
//     fontSize: 14,
//     color: '#666666',
//     textAlign: 'center',
//   },
//   actionNote: {
//     marginTop: 12,
//     fontSize: 13,
//     fontWeight: '600',
//     color: '#111111',
//   },
//   wrapper: {
//     position: 'absolute',
//     bottom: Platform.OS === 'ios' ? 30 : 20,
//     left: 46,
//     right: 46,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   wrapperEvenSplit: {
//     justifyContent: 'space-between',
//     gap: 8,
//   },
//   wrapperGrouped: {
//     justifyContent: 'center',
//     gap: 10,
//   },
//   pillContainer: {
//     height: 58,
//     backgroundColor: '#df7b7b',
//     borderRadius: 29,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 6,
//     gap: 4,
//     borderWidth: 1.5,
//     borderColor: '#FFFFFF',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.08,
//     shadowRadius: 14,
//     elevation: 6,
//   },
//   pillContainerFlexible: {
//     flex: 1,
//     justifyContent: 'space-evenly',
//   },
//   pillContainerCompact: {
//     flexShrink: 1,
//     alignSelf: 'flex-start',
//     justifyContent: 'center',
//   },
//   tabItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     height: 44,
//     borderRadius: 22,
//   },
//   tabItemActive: {
//     backgroundColor: '#E5E5E5',
//     paddingHorizontal: 14,
//   },
//   tabItemInactive: {
//     paddingHorizontal: 11,
//   },
//   pillIconWrapper: {
//     position: 'relative',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   pillDotBadge: {
//     position: 'absolute',
//     top: -2,
//     right: -3,
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#E52521',
//   },
//   activeLabel: {
//     marginLeft: 6,
//     fontSize: 13,
//     fontWeight: '600',
//     color: '#111111',
//     letterSpacing: -0.2,
//   },
//   detachedButton: {
//     width: 58,
//     height: 58,
//     borderRadius: 29,
//     backgroundColor: '#F7F7F7',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1.5,
//     borderColor: '#FFFFFF',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.08,
//     shadowRadius: 14,
//     elevation: 6,
//   },
//   evenDetachedButton: {
//     width: 54,
//     height: 54,
//     borderRadius: 27,
//   },
//   primaryDetachedButton: {
//     backgroundColor: '#111111',
//     borderColor: '#2A2A2A',
//   },
//   detachedButtonActive: {
//     backgroundColor: '#EAEAEA',
//   },
//   iconWrapper: {
//     position: 'relative',
//     width: 28,
//     height: 28,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   badge: {
//     position: 'absolute',
//     top: -5,
//     right: -6,
//     minWidth: 18,
//     height: 18,
//     borderRadius: 9,
//     backgroundColor: '#E52521',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 4,
//   },
//   badgeText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '700',
//     lineHeight: 12,
//   },
// });

// /**
//  * Production tab-bar presentation. Route state and navigation callbacks are
//  * supplied by TabBarRenderer; this component owns only the visual design.
//  */
// export const CustomTabBar: React.FC<TabBarProps> = ({
//   tabs,
//   activeKey,
//   onPress,
//   onLongPress,
//   visible = true,
//   styles: customStyles,
//   testID,
// }) => {
//   const insets = useSafeAreaInsets();
//   const { width: screenWidth } = useWindowDimensions();
//   const barWidth = Math.max(0, screenWidth - 32);
//   const translateY = useRef(new Animated.Value(visible ? 0 : 100)).current;
//   const opacity = useRef(new Animated.Value(visible ? 1 : 0)).current;

//   useEffect(() => {
//     const animation = Animated.parallel([
//       Animated.timing(translateY, {
//         toValue: visible ? 0 : 100,
//         duration: 380,
//         useNativeDriver: true,
//       }),
//       Animated.timing(opacity, {
//         toValue: visible ? 1 : 0,
//         duration: 380,
//         useNativeDriver: true,
//       }),
//     ]);

//     animation.start();
//     return () => animation.stop();
//   }, [opacity, translateY, visible]);

//   const renderIcon = (tab: TabBarItem, active: boolean): React.ReactNode => {
  
//     if (active && tab.activeIcon) {
//       return tab.activeIcon;
//     }

//     if (typeof tab.icon === 'function') {
//       return tab.icon({
//         focused: active,
//         color: active ? '#111111' : '#9A9A9A',
//         size: 22,
//       });
//     }

//     if (tab.icon) {
//       return tab.icon;
//     }

//     const fallbackIcons: Record<string, string> = {
//       Home: 'home-outline',
//       Memories: 'images-outline',
//       Send: 'send-outline',
//       Feedback: 'chatbubble-ellipses-outline',
//        Back: 'arrow-back',
//   'Back to Home': 'home',
//     Request: 'file-tray-full-outline',
//   'Leave Request': 'calendar-outline',
//   'Permission Request': 'time-outline',
//   'On Duty Request': 'briefcase-outline',
//   'Travel Request': 'airplane-outline',
//     };
    
//      const label = tab.label?.trim() ?? '';
//   const iconName = fallbackIcons[label] ?? 'ellipse-outline';

//     return (
//       <Ionicons
//         // name={fallbackIcons[tab.key] ?? 'ellipse-outline'}
//         name={iconName as any}
//         size={22}
//         color={active ? '#84B3CE' : '#F5EEDD'}
//       />
//     );
//   };

//   return (
//     <Animated.View
//       pointerEvents={visible ? 'auto' : 'none'}
//       testID={testID}
//       style={[
//         customBarStyles.container,
//         customStyles?.container,
//         {
//           bottom: Math.max(insets.bottom, 12),
//           transform: [{ translateY }],
//           opacity,
//         },
//       ]}
//     >
//       <View style={[customBarStyles.pill, { width: barWidth }]}>
//           {tabs.map((tab) => {
//             const active = activeKey === tab.key;
//             const badgeVisible = tab.badge !== undefined && tab.badge !== false;

//             return (
//               <TouchableOpacity
//                 key={tab.key}
//                 accessibilityRole="tab"
//                 accessibilityLabel={tab.accessibilityLabel ?? tab.label}
//                 accessibilityHint={tab.accessibilityHint}
//                 accessibilityState={{ selected: active, disabled: !!tab.disabled }}
//                 disabled={!!tab.disabled}
//                 testID={tab.testID}
//                 activeOpacity={0.82}
//                 onPress={() => onPress(tab)}
//                 onLongPress={() => onLongPress?.(tab)}
//                 style={[
//                   customBarStyles.item,
//                   customStyles?.item,
//                   active && [customBarStyles.activeItem, customStyles?.activeItem],
//                   tab.disabled && customBarStyles.disabledItem,
//                 ]}
//               >
//                 <View style={customBarStyles.iconWrapper}>
//                   {renderIcon(tab, active)}
//                   {badgeVisible && (
//                     <View style={[customBarStyles.badge, customStyles?.badge]}>
//                       {typeof tab.badge === 'boolean' ? null : (
//                         <Text style={customBarStyles.badgeText}>{tab.badge}</Text>
//                       )}
//                     </View>
//                   )}
//                 </View>
//                 {Boolean(tab.label) && (
//                   <Text
//                     numberOfLines={1}
//                     style={[
//                       customBarStyles.label,
//                       active ? customBarStyles.activeLabel : customBarStyles.inactiveLabel,
//                       customStyles?.label,
//                       active ? customStyles?.activeLabel : customStyles?.inactiveLabel,
//                     ]}
//                   >
//                     {tab.label}
//                   </Text>
//                 )}
//               </TouchableOpacity>
//             );
//           })}
//       </View>
//     </Animated.View>
//   );
// };

// const customBarStyles = StyleSheet.create({
//   container: {
//     position: 'absolute',
//     left: 0,
//     right: 0,
//     alignItems: 'center',
//     zIndex: 999,
//   },
//   pill: {
//     minHeight: 58,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-around',
//     paddingHorizontal: 6,
//     borderRadius: 29,
//     backgroundColor: "#16587B",
//     borderWidth: 1.5,
//     borderColor: '#FFFFFF',
//     shadowColor: '#000000',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.08,
//     shadowRadius: 14,
//     elevation: 6,
//   },
//   item: {
//     flex: 1,
//     minWidth: 0,
//     height: 44,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 4,
//     borderRadius: 22,
//   },
//   activeItem: {
//     backgroundColor: '#F5EEDD',
//     paddingHorizontal: 6,
//   },
//   disabledItem: {
//     opacity: 0.45,
//   },
//   iconWrapper: {
//     position: 'relative',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   label: {
//     marginLeft: 6,
//     flexShrink: 1,
//     fontSize: 13,
//     fontWeight: '600',
//     letterSpacing: -0.2,
//   },
//   activeLabel: {
//     color: '#84B3CE',
//     fontWeight:"800"
//   },
//   inactiveLabel: {
//     color: '#F5EEDD',
//     fontWeight: '500',
//   },
//   badge: {
//     position: 'absolute',
//     top: -3,
//     right: -5,
//     minWidth: 8,
//     height: 8,
//     paddingHorizontal: 3,
//     borderRadius: 9,
//     backgroundColor: '#E52521',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   badgeText: {
//     color: '#FFFFFF',
//     fontSize: 9,
//     fontWeight: '700',
//   },
// });
