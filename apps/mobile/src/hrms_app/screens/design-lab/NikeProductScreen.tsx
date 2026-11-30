import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useScrollTabBars } from '../../../platform/shared/hooks/useScrollTabBar';
import { useCustomTabBarHeight } from '../../../platform/shared/components/navigation/TabBar';

const ORANGE = '#FF6900';
const DARK = '#090909';

const SHOE_IMAGE = require('./nike-orange-shoe.png');

const COLORS = [
  { id: 'orange', color: '#FF6900' },
  { id: 'blue', color: '#0877E8' },
];

export default function NikeProductScreen() {

  const { scrollProps, isTabBarVisible } = useScrollTabBars();
  const dynamicTabBarPadding = useCustomTabBarHeight(isTabBarVisible);
   
  const { width, height } = useWindowDimensions();
  const [selectedColor, setSelectedColor] = useState('orange');
  const [selectedSize, setSelectedSize] = useState(7);
  const [isFavorite, setIsFavorite] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  // All entrance animations use React Native's built-in Animated API.
  const screenOpacity = useRef(new Animated.Value(0)).current;
  const cardTranslateY = useRef(new Animated.Value(34)).current;
  const shoeOpacity = useRef(new Animated.Value(0)).current;
  const shoeScale = useRef(new Animated.Value(0.72)).current;
  const shoeRotate = useRef(new Animated.Value(-9)).current;
  const detailsOpacity = useRef(new Animated.Value(0)).current;
  const footerTranslateY = useRef(new Animated.Value(24)).current;
  const heartScale = useRef(new Animated.Value(1)).current;
  const cartScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(screenOpacity, {
        toValue: 1,
        duration: 450,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.spring(cardTranslateY, {
        toValue: 0,
        speed: 13,
        bounciness: 7,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.sequence([
      Animated.delay(180),
      Animated.parallel([
        Animated.timing(shoeOpacity, {
          toValue: 1,
          duration: 420,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(shoeScale, {
          toValue: 1,
          speed: 11,
          bounciness: 9,
          useNativeDriver: true,
        }),
        Animated.spring(shoeRotate, {
          toValue: 0,
          speed: 10,
          bounciness: 6,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    Animated.sequence([
      Animated.delay(380),
      Animated.parallel([
        Animated.timing(detailsOpacity, {
          toValue: 1,
          duration: 420,
          useNativeDriver: true,
        }),
        Animated.spring(footerTranslateY, {
          toValue: 0,
          speed: 12,
          bounciness: 5,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const pulse = (value: Animated.Value) => {
    Animated.sequence([
      Animated.spring(value, {
        toValue: 0.84,
        speed: 35,
        useNativeDriver: true,
      }),
      Animated.spring(value, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleAddToCart = () => {
    pulse(cartScale);
    setCartCount(count => count + 1);
  };

  const cardWidth = Math.min(width - 4, 420);
  const compact = height < 700;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={DARK} />
       <ScrollView
    {...scrollProps}
    style={styles.scrollView}
    contentContainerStyle={[
      styles.scrollContent,
      { paddingBottom: dynamicTabBarPadding },
    ]}
    showsVerticalScrollIndicator={false}
  >
      <View style={styles.screen}>
        <Animated.View
          style={[
            styles.card,
            {
              width: cardWidth,
              opacity: screenOpacity,
              transform: [{ translateY: cardTranslateY }],
            },
          ]}
        >
          {/* Dark hero panel */}
          <View style={[styles.hero, compact && styles.heroCompact]}>
            <View style={styles.topNavigation}>
              <View style={styles.categoryRow}>
                <View>
                  <Text style={styles.activeCategory}>RUNNING</Text>
                  <View style={styles.categoryUnderline} />
                </View>
                <Text style={styles.inactiveCategory}>BASKETBALL</Text>
              </View>

              <Pressable
                hitSlop={12}
                onPress={() => {
                  pulse(heartScale);
                  setIsFavorite(value => !value);
                }}
              >
                <Animated.Text
                  style={[
                    styles.heart,
                    {
                      color: isFavorite ? ORANGE : '#777777',
                      transform: [{ scale: heartScale }],
                    },
                  ]}
                >
                  ♥
                </Animated.Text>
              </Pressable>
            </View>

            <Animated.View
              style={[
                styles.shoeWrap,
                {
                  opacity: shoeOpacity,
                  transform: [
                    { scale: shoeScale },
                    {
                      rotate: shoeRotate.interpolate({
                        inputRange: [-9, 0],
                        outputRange: ['-9deg', '0deg'],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Image
                source={SHOE_IMAGE}
                style={styles.shoeImage}
                resizeMode="contain"
              />
            </Animated.View>

            {/* Angled rating strip */}
            <Animated.View style={[styles.ratingRow, { opacity: detailsOpacity }]}>
              <View style={styles.ratingBadge}>
                <Text style={styles.ratingNumber}>4.5</Text>
              </View>
              <View style={styles.starsPanel}>
                <Text style={styles.stars}>★ ★ ★ ★ <Text style={styles.halfStar}>★</Text></Text>
              </View>
            </Animated.View>

            <Animated.View style={[styles.productInfo, { opacity: detailsOpacity }]}>
              <View style={styles.productLeft}>
                <View style={styles.colorLine}>
                  <Text style={styles.metaLabel}>COLORS</Text>
                  {COLORS.map(item => (
                    <Pressable
                      key={item.id}
                      onPress={() => setSelectedColor(item.id)}
                      style={[
                        styles.colorDot,
                        { backgroundColor: item.color },
                        selectedColor === item.id && styles.selectedColorDot,
                      ]}
                    />
                  ))}
                </View>
                <Text style={styles.productName}>NIKE RUNNING SHOES</Text>
              </View>
              <Text style={styles.price}>$400</Text>
            </Animated.View>
          </View>

          {/* Orange bottom purchase panel */}
          <Animated.View
            style={[
              styles.purchasePanel,
              {
                transform: [{ translateY: footerTranslateY }],
              },
            ]}
          >
            <View style={styles.sizeSection}>
              <Text style={styles.sizeLabel}>SIZE</Text>
              <Pressable
                style={styles.sizeButton}
                onPress={() => setSelectedSize(size => (size >= 10 ? 6 : size + 1))}
              >
                <Text style={styles.sizeValue}>{selectedSize}</Text>
              </Pressable>
            </View>

            <Pressable
              onPress={handleAddToCart}
              style={({ pressed }) => [
                styles.addButton,
                pressed && styles.addButtonPressed,
              ]}
            >
              <Animated.View style={{ transform: [{ scale: cartScale }] }}>
                <Text style={styles.addButtonText}>
                  {cartCount > 0 ? `Added (${cartCount})` : 'Add to cart'}
                </Text>
              </Animated.View>
            </Pressable>
          </Animated.View>
        </Animated.View>
      </View>
          </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: DARK,
  },
  scrollView: {
  flex: 1,
},

scrollContent: {
  flexGrow: 1,
},
  screen: {
    flex: 1,
    backgroundColor: DARK,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  card: {
    height: '100%',
    maxHeight: 850,
    backgroundColor: '#000000',
    borderRadius: 23,
    overflow: 'hidden',
    elevation: 18,
    shadowColor: '#000000',
    shadowOpacity: 0.42,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  hero: {
    flex: 1,
    minHeight: 0,
    backgroundColor: '#000000',
    borderTopLeftRadius: 23,
    borderTopRightRadius: 23,
    overflow: 'hidden',
    paddingHorizontal: 18,
  },
  heroCompact: {
    // The flex layout automatically compresses the hero on shorter screens.
  },
  topNavigation: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 2,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  activeCategory: {
    color: '#E8E8E8',
    fontSize: 11,
    fontWeight: '800',
    fontStyle: 'italic',
    letterSpacing: 0.35,
  },
  categoryUnderline: {
    height: 2,
    width: 29,
    backgroundColor: '#DADADA',
    marginTop: 3,
  },
  inactiveCategory: {
    color: '#626262',
    fontSize: 10,
    fontWeight: '800',
    fontStyle: 'italic',
    letterSpacing: 0.3,
  },
  heart: {
    fontSize: 29,
    lineHeight: 34,
    fontWeight: '900',
  },
  shoeWrap: {
    position: 'absolute',
    top: '13%',
    left: '7%',
    width: '86%',
    height: '49%',
    zIndex: 1,
  },
  shoeImage: {
    width: '100%',
    height: '100%',
  },
  ratingRow: {
    position: 'absolute',
    top: '63%',
    left: 27,
    right: 27,
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingBadge: {
    width: 78,
    height: 54,
    backgroundColor: ORANGE,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ skewX: '-22deg' }],
    marginRight: -3,
    zIndex: 1,
  },
  ratingNumber: {
    color: '#111111',
    fontSize: 18,
    fontWeight: '800',
    transform: [{ skewX: '22deg' }],
  },
  starsPanel: {
    flex: 1,
    height: 38,
    backgroundColor: '#292929',
    justifyContent: 'center',
    paddingLeft: 12,
    transform: [{ skewX: '-17deg' }],
  },
  stars: {
    color: ORANGE,
    fontSize: 18,
    letterSpacing: 0.2,
    transform: [{ skewX: '17deg' }],
  },
  halfStar: {
    color: '#A7A7A7',
  },
  productInfo: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    right: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  productLeft: {
    gap: 5,
  },
  colorLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaLabel: {
    color: '#F1F1F1',
    fontSize: 11,
    fontWeight: '800',
    marginRight: 2,
  },
  colorDot: {
    width: 13,
    height: 13,
    borderRadius: 7,
  },
  selectedColorDot: {
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  productName: {
    color: '#F4F4F4',
    fontSize: 11,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: 0.15,
  },
  price: {
    color: ORANGE,
    fontSize: 18,
    fontWeight: '900',
    fontStyle: 'italic',
    marginBottom: -1,
  },
  purchasePanel: {
    height: 86,
    backgroundColor: ORANGE,
    borderBottomLeftRadius: 23,
    borderBottomRightRadius: 23,
    paddingHorizontal: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sizeSection: {
    alignItems: 'center',
    gap: 4,
  },
  sizeLabel: {
    color: '#171717',
    fontSize: 11,
    fontWeight: '900',
  },
  sizeButton: {
    width: 31,
    height: 32,
    borderRadius: 5,
    backgroundColor: '#FF7A19',
    borderWidth: 1,
    borderColor: '#E85D00',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.24,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 3 },
  },
  sizeValue: {
    color: '#111111',
    fontSize: 17,
    fontWeight: '900',
  },
  addButton: {
    minWidth: 129,
    height: 39,
    paddingHorizontal: 17,
    borderRadius: 12,
    backgroundColor: '#171717',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 7,
    shadowColor: '#000000',
    shadowOpacity: 0.28,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  addButtonPressed: {
    opacity: 0.88,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
