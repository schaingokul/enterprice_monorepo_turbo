
import React, { useCallback, useEffect, useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  Easing,
  LayoutRectangle,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useEngineBackNavigation } from '../../navigation/hooks/useEngineBackNavigation';

// =============================================
// TYPES
// =============================================

type TransitionType = 'zoom' | 'shared' | 'custom';

interface DemoItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  transition: TransitionType;
}

interface StageSize {
  width: number;
  height: number;
}

// =============================================
// DEMO DATA
// =============================================

const DEMO_ITEMS: DemoItem[] = [
  {
    id: 'zoom',
    title: 'Zoom Transition',
    subtitle: 'Scale-based animation',
    description:
      'The selected card grows from a smaller scale into a full detail panel.',
    icon: '🔍',
    color: '#DCEAFE',
    transition: 'zoom',
  },
  {
    id: 'shared',
    title: 'Shared Element',
    subtitle: 'Position and size animation',
    description:
      'The selected card expands from its original position into the detail view.',
    icon: '🖼️',
    color: '#FCE7F3',
    transition: 'shared',
  },
  {
    id: 'custom',
    title: 'Custom Transition',
    subtitle: 'Application-specific animation',
    description:
      'The detail panel enters with movement, rotation and opacity animation.',
    icon: '✨',
    color: '#DCFCE7',
    transition: 'custom',
  },
];

// =============================================
// COMPONENT
// =============================================

export default function CustomTransitionDemoScreen() {
  useEngineBackNavigation();

  const [selected, setSelected] = useState<DemoItem | null>(null);

  const [stageSize, setStageSize] = useState<StageSize>({
    width: 0,
    height: 0,
  });

  const [isAnimating, setIsAnimating] = useState(false);

  // Store original card positions.
  const cardLayouts = useRef<Record<string, LayoutRectangle>>({});

  // =========================================
  // ANIMATION VALUES
  // =========================================

  const left = useRef(new Animated.Value(0)).current;
  const top = useRef(new Animated.Value(0)).current;
  const panelWidth = useRef(new Animated.Value(0)).current;
  const panelHeight = useRef(new Animated.Value(0)).current;

  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const panelOpacity = useRef(new Animated.Value(0)).current;

  const scale = useRef(new Animated.Value(0.85)).current;
  const translateY = useRef(new Animated.Value(60)).current;
  const rotation = useRef(new Animated.Value(1)).current;

  const rotateInterpolation = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '3deg'],
  });

  // =========================================
  // TARGET PANEL POSITION
  // =========================================

  const getTargetLayout = useCallback(() => ({
    left: 12,
    top: 12,
    width: Math.max(0, stageSize.width - 24),
    height: Math.max(0, stageSize.height - 24),
  }), [stageSize.height, stageSize.width]);

  // =========================================
  // START TRANSITION
  // =========================================

  const openTransition = (item: DemoItem) => {

    if (isAnimating || stageSize.width <= 0) return;

    const source = cardLayouts.current[item.id];

    if (!source) return;

    setIsAnimating(true);

    const target = getTargetLayout();

    // Reset animation values.
    backdropOpacity.setValue(0);
    panelOpacity.setValue(0);

    scale.setValue(
      item.transition === 'zoom' ? 0.82 : 1
    );

    translateY.setValue(
      item.transition === 'custom' ? 70 : 0
    );

    rotation.setValue(
      item.transition === 'custom' ? 1 : 0
    );

    if (item.transition === 'shared') {

      // Start from the original card position.
      left.setValue(source.x);
      top.setValue(source.y);
      panelWidth.setValue(source.width);
      panelHeight.setValue(source.height);

    } else {

      // Start from the final panel position.
      left.setValue(target.left);
      top.setValue(target.top);
      panelWidth.setValue(target.width);
      panelHeight.setValue(target.height);

    }

    setSelected(item);
  };

  // =========================================
  // RUN ENTRANCE ANIMATION
  // =========================================

  useEffect(() => {

    if (!selected) return;

    const target = getTargetLayout();

    const animations: Animated.CompositeAnimation[] = [

      Animated.timing(backdropOpacity, {
        toValue: 0.55,
        duration: 350,
        easing: Easing.out(Easing.quad),
        useNativeDriver: false,
      }),

      Animated.timing(panelOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }),

    ];

    if (selected.transition === 'shared') {

      animations.push(

        Animated.parallel([

          Animated.timing(left, {
            toValue: target.left,
            duration: 550,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          }),

          Animated.timing(top, {
            toValue: target.top,
            duration: 550,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          }),

          Animated.timing(panelWidth, {
            toValue: target.width,
            duration: 550,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          }),

          Animated.timing(panelHeight, {
            toValue: target.height,
            duration: 550,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          }),

        ])

      );

    }

    if (selected.transition === 'zoom') {

      animations.push(

        Animated.timing(scale, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.back(1.2)),
          useNativeDriver: false,
        })

      );

    }

    if (selected.transition === 'custom') {

      animations.push(

        Animated.parallel([

          Animated.timing(translateY, {
            toValue: 0,
            duration: 600,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          }),

          Animated.timing(rotation, {
            toValue: 0,
            duration: 600,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          }),

        ])

      );

    }

    Animated.parallel(animations).start(() => {
      setIsAnimating(false);
    });

  }, [
    backdropOpacity,
    getTargetLayout,
    left,
    panelHeight,
    panelOpacity,
    panelWidth,
    rotation,
    scale,
    selected,
    top,
    translateY,
  ]);

  // =========================================
  // CLOSE TRANSITION
  // =========================================

  const closeTransition = () => {

    if (!selected || isAnimating) return;

    setIsAnimating(true);

    const source = cardLayouts.current[selected.id];

    const animations: Animated.CompositeAnimation[] = [

      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }),

      Animated.timing(panelOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),

    ];

    if (selected.transition === 'shared' && source) {

      animations.push(

        Animated.parallel([

          Animated.timing(left, {
            toValue: source.x,
            duration: 450,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: false,
          }),

          Animated.timing(top, {
            toValue: source.y,
            duration: 450,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: false,
          }),

          Animated.timing(panelWidth, {
            toValue: source.width,
            duration: 450,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: false,
          }),

          Animated.timing(panelHeight, {
            toValue: source.height,
            duration: 450,
            easing: Easing.in(Easing.cubic),
            useNativeDriver: false,
          }),

        ])

      );

    }

    if (selected.transition === 'zoom') {

      animations.push(

        Animated.timing(scale, {
          toValue: 0.82,
          duration: 350,
          useNativeDriver: false,
        })

      );

    }

    if (selected.transition === 'custom') {

      animations.push(

        Animated.parallel([

          Animated.timing(translateY, {
            toValue: 70,
            duration: 350,
            useNativeDriver: false,
          }),

          Animated.timing(rotation, {
            toValue: 1,
            duration: 350,
            useNativeDriver: false,
          }),

        ])

      );

    }

    Animated.parallel(animations).start(({ finished }) => {

      if (finished) {
        setSelected(null);
      }

      setIsAnimating(false);

    });

  };

  // =========================================
  // CARD LAYOUT
  // =========================================

  const handleCardLayout = (
    id: string,
    layout: LayoutRectangle
  ) => {
    cardLayouts.current[id] = layout;
  };

  // =========================================
  // UI
  // =========================================

  return (

    <SafeAreaView style={styles.safeArea}>

      {/* HEADER */}

      <View style={styles.header}>

        <Text style={styles.heading}>
          Custom Transitions
        </Text>

        <Text style={styles.subtitle}>
          Explore different screen animation techniques
        </Text>

      </View>

      {/* ANIMATION STAGE */}

      <View
        style={styles.stage}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          setStageSize({ width, height });
        }}
      >

        {/* DEMO CARDS */}

        {DEMO_ITEMS.map((item) => (

          <Pressable
            key={item.id}
            onLayout={(event) => {
              handleCardLayout(
                item.id,
                event.nativeEvent.layout
              );
            }}
            onPress={() => openTransition(item)}
            disabled={!!selected || isAnimating}
            style={[
              styles.card,
              { backgroundColor: item.color },
              selected?.id === item.id && styles.hiddenCard,
            ]}
          >

            <Text style={styles.cardIcon}>
              {item.icon}
            </Text>

            <View style={styles.cardInfo}>

              <Text style={styles.cardTitle}>
                {item.title}
              </Text>

              <Text style={styles.cardSubtitle}>
                {item.subtitle}
              </Text>

            </View>

            <Text style={styles.arrow}>
              →
            </Text>

          </Pressable>

        ))}

        {/* BACKDROP */}

        {selected && (

          <Animated.View
            pointerEvents="none"
            style={[
              styles.backdrop,
              { opacity: backdropOpacity },
            ]}
          />

        )}

        {/* ANIMATED DETAIL PANEL */}

        {selected && (

          <Animated.View
            style={[
              styles.detailPanel,
              {
                left,
                top,
                width: panelWidth,
                height: panelHeight,
                opacity: panelOpacity,

                transform: [
                  { scale },
                  { translateY },
                  { rotate: rotateInterpolation },
                ],
              },
            ]}
          >

            <View
              style={[
                styles.hero,
                { backgroundColor: selected.color },
              ]}
            >

              <Text style={styles.heroIcon}>
                {selected.icon}
              </Text>

              <Text style={styles.heroTitle}>
                {selected.title}
              </Text>

              <Text style={styles.heroSubtitle}>
                {selected.subtitle}
              </Text>

            </View>

            <View style={styles.detailContent}>

              <Text style={styles.sectionTitle}>
                Transition Details
              </Text>

              <Text style={styles.description}>
                {selected.description}
              </Text>

              <Text style={styles.infoLabel}>
                Animation Type
              </Text>

              <Text style={styles.infoValue}>
                {selected.transition.toUpperCase()}
              </Text>

              <View style={styles.infoBox}>

                <Text style={styles.infoText}>
                  This is a demonstration of how your custom
                  transition system can animate a screen.
                </Text>

              </View>

              <Pressable
                onPress={closeTransition}
                disabled={isAnimating}
                style={styles.closeButton}
              >

                <Text style={styles.closeButtonText}>
                  Close Transition
                </Text>

              </Pressable>

            </View>

          </Animated.View>

        )}

      </View>

    </SafeAreaView>

  );
}

// =============================================
// STYLES
// =============================================

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 24,
  },

  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#171923',
  },

  subtitle: {
    fontSize: 14,
    color: '#777D8A',
    marginTop: 7,
  },

  stage: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    position: 'relative',
  },

  card: {
    height: 112,
    borderRadius: 18,
    marginBottom: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  hiddenCard: {
    opacity: 0,
  },

  cardIcon: {
    fontSize: 34,
    marginRight: 16,
  },

  cardInfo: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#252735',
  },

  cardSubtitle: {
    fontSize: 12,
    color: '#686D7B',
    marginTop: 5,
  },

  arrow: {
    fontSize: 24,
    color: '#4B5563',
  },

  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#111827',
    zIndex: 5,
  },

  detailPanel: {
    position: 'absolute',
    zIndex: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    overflow: 'hidden',
    elevation: 15,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 8 },
  },

  hero: {
    minHeight: 190,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  heroIcon: {
    fontSize: 52,
  },

  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#252735',
    marginTop: 12,
  },

  heroSubtitle: {
    fontSize: 13,
    color: '#555B6B',
    marginTop: 5,
  },

  detailContent: {
    flex: 1,
    padding: 22,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#171923',
  },

  description: {
    fontSize: 14,
    color: '#626879',
    lineHeight: 23,
    marginTop: 12,
  },

  infoLabel: {
    fontSize: 11,
    color: '#9298A5',
    fontWeight: '700',
    marginTop: 22,
  },

  infoValue: {
    fontSize: 16,
    color: '#2563EB',
    fontWeight: '800',
    marginTop: 5,
  },

  infoBox: {
    backgroundColor: '#F3F4F8',
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
  },

  infoText: {
    color: '#626879',
    fontSize: 13,
    lineHeight: 21,
  },

  closeButton: {
    backgroundColor: '#252735',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 'auto',
  },

  closeButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },

});
