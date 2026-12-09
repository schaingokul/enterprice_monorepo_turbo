import React, { useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  RefreshControl,
  StatusBar,
  Dimensions,
  Image,
  Platform,
  UIManager,
} from 'react-native';

import Svg, {
  Path,
  Ellipse,
  Circle,
  Defs,
  LinearGradient,
  Stop,
} from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const COLORS = {
  background: '#FFF9F2',
  white: '#FFFFFF',
  dark: '#171515',
  red: '#E84B3C',
  orange: '#F4A261',
  muted: '#99918A',
  border: '#F0E8DF',
  green: '#557B59',
};

type FoodItem = {
  id: number;
  name: string;
  koreanName: string;
  description: string;
  price: number;
  rating: string;
  emoji: string;
  category: string;
  tag?: string;
};

const FOODS: FoodItem[] = [
  {
    id: 1,
    name: 'Korean Fried Chicken',
    koreanName: '양념치킨',
    description: 'Crispy chicken with sweet spicy glaze',
    price: 289,
    rating: '4.9',
    emoji: '🍗',
    category: 'Chicken',
    tag: 'BEST SELLER',
  },
  {
    id: 2,
    name: 'Spicy Tteokbokki',
    koreanName: '떡볶이',
    description: 'Chewy rice cakes in fiery gochujang',
    price: 189,
    rating: '4.8',
    emoji: '🍲',
    category: 'Street Food',
    tag: 'POPULAR',
  },
  {
    id: 3,
    name: 'Bibimbap',
    koreanName: '비빔밥',
    description: 'Rice bowl with fresh veggies and egg',
    price: 249,
    rating: '4.7',
    emoji: '🍛',
    category: 'Rice',
  },
  {
    id: 4,
    name: 'Kimchi Ramen',
    koreanName: '김치라면',
    description: 'Warm ramen with authentic kimchi',
    price: 219,
    rating: '4.9',
    emoji: '🍜',
    category: 'Noodles',
  },
];

const CATEGORIES = [
  'All',
  'Chicken',
  'Street Food',
  'Rice',
  'Noodles',
];

const AnimatedSvg = Animated.createAnimatedComponent(View);

export default function KoreanFoodScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [message, setMessage] = useState('Hungry? We got you!');
  const [lastAdded, setLastAdded] = useState('');

  const [flyingFood, setFlyingFood] = useState('');

  const armProgress = useRef(new Animated.Value(0)).current;
  const screenPull = useRef(new Animated.Value(0)).current;

  const foodX = useRef(new Animated.Value(0)).current;
  const foodY = useRef(new Animated.Value(0)).current;
  const foodScale = useRef(new Animated.Value(1)).current;
  const foodOpacity = useRef(new Animated.Value(0)).current;

  const rootRef = useRef<View>(null);

  const islandPosition = useRef({ x: 0, y: 0 });

  const cardPositions = useRef<Record<number, { x: number; y: number }>>(
    {},
  );

  const filteredFoods =
    selectedCategory === 'All'
      ? FOODS
      : FOODS.filter(item => item.category === selectedCategory);

  // -----------------------------------------
  // PULL TO REFRESH ANIMATION
  // -----------------------------------------

  const handleRefresh = () => {
    if (refreshing) return;

    setRefreshing(true);
    setMessage('Octopus is refreshing your cravings...');

    armProgress.setValue(0);
    screenPull.setValue(0);

    Animated.sequence([
      Animated.timing(armProgress, {
        toValue: 1,
        duration: 750,
        useNativeDriver: true,
      }),

      Animated.parallel([
        Animated.spring(screenPull, {
          toValue: 1,
          speed: 8,
          bounciness: 12,
          useNativeDriver: true,
        }),

        Animated.timing(armProgress, {
          toValue: 1.15,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),

      Animated.spring(screenPull, {
        toValue: 0,
        speed: 8,
        bounciness: 15,
        useNativeDriver: true,
      }),

      Animated.timing(armProgress, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setRefreshing(false);
      setMessage('Fresh Korean cravings are here!');
    });
  };

  // -----------------------------------------
  // ADD FOOD - OCTOPUS SNATCH ANIMATION
  // -----------------------------------------

  const handleAddFood = (item: FoodItem) => {
    const position = cardPositions.current[item.id];

    if (!position) {
      setCartCount(prev => prev + 1);
      setCartTotal(prev => prev + item.price);
      return;
    }

    setFlyingFood(item.emoji);
    setLastAdded(item.name);

    foodX.setValue(position.x);
    foodY.setValue(position.y);
    foodScale.setValue(1);
    foodOpacity.setValue(1);

    armProgress.setValue(0);

    // Octopus appears first.
    Animated.timing(armProgress, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start(() => {
      // Food gets pulled towards the Dynamic Island.
      Animated.parallel([
        Animated.timing(foodX, {
          toValue: islandPosition.current.x,
          duration: 800,
          useNativeDriver: true,
        }),

        Animated.timing(foodY, {
          toValue: islandPosition.current.y,
          duration: 800,
          useNativeDriver: true,
        }),

        Animated.timing(foodScale, {
          toValue: 0.12,
          duration: 800,
          useNativeDriver: true,
        }),

        Animated.timing(foodOpacity, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setCartCount(prev => prev + 1);
        setCartTotal(prev => prev + item.price);
        setMessage(`${item.name} captured! 🐙`);

        Animated.timing(armProgress, {
          toValue: 0,
          duration: 350,
          useNativeDriver: true,
        }).start();
      });
    });
  };

  // -----------------------------------------
  // DYNAMIC ISLAND POSITION
  // -----------------------------------------

  const measureIsland = (event: any) => {
    const { x, y, width, height } = event.nativeEvent.layout;

    islandPosition.current = {
      x: SCREEN_WIDTH / 2 - 12,
      y: y + height / 2,
    };
  };

  // -----------------------------------------
  // FOOD CARD POSITION
  // -----------------------------------------

  const measureFoodCard = (
    id: number,
    ref: View | null,
  ) => {
    if (!ref || !rootRef.current) return;

    ref.measureInWindow((x, y) => {
      rootRef.current?.measureInWindow((rootX, rootY) => {
        cardPositions.current[id] = {
          x: x - rootX + 65,
          y: y - rootY + 55,
        };
      });
    });
  };

  const pullTranslate = screenPull.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 32],
  });

  const tentacleTranslate = armProgress.interpolate({
    inputRange: [0, 1, 1.15],
    outputRange: [-125, 0, 15],
    extrapolate: 'clamp',
  });

  const tentacleOpacity = armProgress.interpolate({
    inputRange: [0, 0.15, 1],
    outputRange: [0, 1, 1],
    extrapolate: 'clamp',
  });

  return (
    <View ref={rootRef} style={styles.container}>
      <StatusBar
        backgroundColor={COLORS.background}
        barStyle="dark-content"
      />

      {/* ===================================
          DYNAMIC ISLAND
      =================================== */}

      <View
        style={styles.islandWrapper}
        onLayout={measureIsland}
      >
        <View style={styles.dynamicIsland}>
          <View style={styles.islandCamera} />
          <View style={styles.islandLight} />
        </View>
      </View>

      {/* ===================================
          OCTOPUS TENTACLE
      =================================== */}

      <Animated.View
        pointerEvents="none"
        style={[
          styles.tentacleContainer,
          {
            opacity: tentacleOpacity,
            transform: [
              { translateY: tentacleTranslate },
            ],
          },
        ]}
      >
        <OctopusTentacle />
      </Animated.View>

      {/* ===================================
          FOOD FLYING TO ISLAND
      =================================== */}

      {flyingFood !== '' && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.flyingFood,
            {
              opacity: foodOpacity,
              transform: [
                { translateX: foodX },
                { translateY: foodY },
                { scale: foodScale },
              ],
            },
          ]}
        >
          <Text style={{ fontSize: 48 }}>
            {flyingFood}
          </Text>
        </Animated.View>
      )}

      {/* ===================================
          SCREEN CONTENT
      =================================== */}

      <Animated.View
        style={[
          styles.contentWrapper,
          {
            transform: [
              { translateY: pullTranslate },
            ],
          },
        ]}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={COLORS.red}
              colors={[COLORS.red]}
              progressBackgroundColor={COLORS.white}
            />
          }
        >
          {/* HEADER */}

          <View style={styles.header}>
            <View>
              <Text style={styles.locationLabel}>
                DELIVERING TO
              </Text>

              <Text style={styles.location}>
                📍 Madurai, Tamil Nadu
              </Text>
            </View>

            <TouchableOpacity style={styles.profileButton}>
              <Text style={{ fontSize: 23 }}>👤</Text>
            </TouchableOpacity>
          </View>

          {/* HERO */}

          <View style={styles.hero}>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroSmall}>
                ANNyeong! 🇰🇷
              </Text>

              <Text style={styles.heroTitle}>
                Korean food,{'\n'}
                <Text style={{ color: COLORS.red }}>
                  happy mood.
                </Text>
              </Text>

              <Text style={styles.heroDescription}>
                Your Korean comfort food is just a tap away.
              </Text>

              <View style={styles.deliveryBadge}>
                <Text style={styles.deliveryText}>
                  ⚡ 25-30 MIN DELIVERY
                </Text>
              </View>
            </View>

            <Text style={styles.heroEmoji}>🍜</Text>
          </View>

          {/* OCTOPUS MESSAGE */}

          <View style={styles.messageBox}>
            <Text style={styles.messageEmoji}>🐙</Text>
            <Text style={styles.messageText}>
              {message}
            </Text>
          </View>

          {/* SEARCH */}

          <TouchableOpacity style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>

            <Text style={styles.searchText}>
              Search Korean comfort food...
            </Text>

            <Text style={{ fontSize: 19 }}>⚙️</Text>
          </TouchableOpacity>

          {/* CATEGORIES */}

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              What are you craving?
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryContainer}
          >
            {CATEGORIES.map(category => {
              const active = selectedCategory === category;

              return (
                <TouchableOpacity
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  style={[
                    styles.categoryChip,
                    active && styles.categoryActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      active && styles.categoryTextActive,
                    ]}
                  >
                    {category}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* FOOD LIST */}

          <View style={styles.foodHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                Korean favourites
              </Text>

              <Text style={styles.foodSubtitle}>
                Made with love, served hot.
              </Text>
            </View>

            <Text style={styles.viewAll}>
              VIEW ALL →
            </Text>
          </View>

          {filteredFoods.map(item => (
            <FoodCard
              key={item.id}
              item={item}
              onAdd={() => handleAddFood(item)}
              onCardLayout={ref =>
                measureFoodCard(item.id, ref)
              }
            />
          ))}

          {/* BOTTOM BANNER */}

          <View style={styles.bottomBanner}>
            <Text style={{ fontSize: 35 }}>🥢</Text>

            <View style={{ flex: 1 }}>
              <Text style={styles.bannerTitle}>
                Made for your cravings
              </Text>

              <Text style={styles.bannerSubtitle}>
                Authentic Korean comfort food.
              </Text>
            </View>

            <Text style={{ fontSize: 25 }}>❤️</Text>
          </View>

          <View style={{ height: 120 }} />
        </ScrollView>
      </Animated.View>

      {/* ===================================
          SCREEN CREASE EFFECT
      =================================== */}

      <Animated.View
        pointerEvents="none"
        style={[
          styles.creaseOverlay,
          {
            opacity: screenPull.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.75],
            }),
          },
        ]}
      >
        <Svg width="100%" height="100%">
          <Path
            d={`M 0 100 Q ${SCREEN_WIDTH / 2} 125 ${SCREEN_WIDTH} 100`}
            stroke="#A48B83"
            strokeWidth="3"
            opacity="0.6"
            fill="none"
          />

          <Path
            d={`M 0 110 Q ${SCREEN_WIDTH / 2} 145 ${SCREEN_WIDTH} 110`}
            stroke="#FFFFFF"
            strokeWidth="8"
            opacity="0.8"
            fill="none"
          />

          <Path
            d={`M 0 120 Q ${SCREEN_WIDTH / 2} 150 ${SCREEN_WIDTH} 120`}
            stroke="#C9B7AB"
            strokeWidth="2"
            fill="none"
          />
        </Svg>
      </Animated.View>

      {/* ===================================
          CART BAR
      =================================== */}

      {cartCount > 0 && (
        <View style={styles.cartBar}>
          <View style={styles.cartIcon}>
            <Text style={{ fontSize: 22 }}>🛍️</Text>

            <View style={styles.cartCount}>
              <Text style={styles.cartCountText}>
                {cartCount}
              </Text>
            </View>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.cartTitle}>
              {cartCount} delicious item{cartCount > 1 ? 's' : ''}
            </Text>

            <Text style={styles.cartSubtitle}>
              Your octopus has collected them!
            </Text>
          </View>

          <Text style={styles.cartPrice}>
            ₹{cartTotal}
          </Text>
        </View>
      )}
    </View>
  );
}

// =============================================
// OCTOPUS TENTACLE COMPONENT
// =============================================

function OctopusTentacle() {
  return (
    <Svg
      width={160}
      height={205}
      viewBox="0 0 160 205"
    >
      <Defs>
        <LinearGradient
          id="tentacleGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <Stop offset="0%" stopColor="#F3A4DC" />
          <Stop offset="35%" stopColor="#B85BAA" />
          <Stop offset="75%" stopColor="#713A86" />
          <Stop offset="100%" stopColor="#41204E" />
        </LinearGradient>

        <LinearGradient
          id="suctionGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <Stop offset="0%" stopColor="#FFD9F2" />
          <Stop offset="100%" stopColor="#A54B9D" />
        </LinearGradient>
      </Defs>

      {/* Tentacle shadow */}

      <Path
        d="M80 -10 C80 30 120 50 112 85 C106 120 40 120 28 158 C20 180 40 192 64 187"
        stroke="#30163D"
        strokeWidth="31"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
      />

      {/* Main 3D tentacle */}

      <Path
        d="M80 -10 C80 30 120 50 112 85 C106 120 40 120 28 158 C20 180 40 192 64 187"
        stroke="url(#tentacleGradient)"
        strokeWidth="25"
        strokeLinecap="round"
        fill="none"
      />

      {/* Highlight */}

      <Path
        d="M76 -5 C78 30 112 50 105 83 C99 112 47 121 35 155"
        stroke="#F8C6E9"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* Suction cups */}

      {[
        [88, 25],
        [102, 51],
        [109, 78],
        [92, 108],
        [64, 126],
        [40, 150],
        [32, 174],
        [48, 187],
      ].map(([cx, cy], index) => (
        <React.Fragment key={index}>
          <Ellipse
            cx={cx}
            cy={cy}
            rx="7"
            ry="5"
            fill="#55265F"
          />

          <Ellipse
            cx={cx}
            cy={cy}
            rx="4.5"
            ry="3"
            fill="url(#suctionGradient)"
          />

          <Circle
            cx={cx - 1}
            cy={cy - 1}
            r="1.4"
            fill="#FFFFFF"
            opacity="0.8"
          />
        </React.Fragment>
      ))}
    </Svg>
  );
}

// =============================================
// FOOD CARD COMPONENT
// =============================================

type FoodCardProps = {
  item: FoodItem;
  onAdd: () => void;
  onCardLayout: (ref: View | null) => void;
};

function FoodCard({
  item,
  onAdd,
  onCardLayout,
}: FoodCardProps) {
  const cardRef = useRef<View>(null);

  return (
    <View
      ref={cardRef}
      collapsable={false}
      onLayout={() => onCardLayout(cardRef.current)}
      style={styles.foodCard}
    >
      {/* FOOD IMAGE */}

      <View style={styles.foodImage}>
        <Text style={styles.foodEmoji}>
          {item.emoji}
        </Text>

        {item.tag && (
          <View style={styles.foodTag}>
            <Text style={styles.foodTagText}>
              {item.tag}
            </Text>
          </View>
        )}

        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>
            ★ {item.rating}
          </Text>
        </View>
      </View>

      {/* FOOD DETAILS */}

      <View style={styles.foodDetails}>
        <View style={{ flex: 1 }}>
          <Text style={styles.foodName}>
            {item.name}
          </Text>

          <Text style={styles.koreanName}>
            {item.koreanName}
          </Text>

          <Text style={styles.foodDescription}>
            {item.description}
          </Text>

          <Text style={styles.foodPrice}>
            ₹{item.price}
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onAdd}
          style={styles.addButton}
        >
          <Text style={styles.addButtonText}>
            + Add
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// =============================================
// STYLES
// =============================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  islandWrapper: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 8 : 5,
    alignSelf: 'center',
    zIndex: 100,
    alignItems: 'center',
  },

  dynamicIsland: {
    width: 112,
    height: 34,
    backgroundColor: '#000000',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },

  islandCamera: {
    width: 9,
    height: 9,
    borderRadius: 10,
    backgroundColor: '#252A35',
    position: 'absolute',
    right: 17,
  },

  islandLight: {
    width: 24,
    height: 3,
    backgroundColor: '#202027',
    borderRadius: 5,
  },

  tentacleContainer: {
    position: 'absolute',
    top: 34,
    alignSelf: 'center',
    zIndex: 90,
  },

  flyingFood: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 200,
    width: 75,
    height: 75,
    alignItems: 'center',
    justifyContent: 'center',
  },

  contentWrapper: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },

  locationLabel: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  location: {
    color: COLORS.dark,
    fontSize: 14,
    fontWeight: '700',
    marginTop: 5,
  },

  profileButton: {
    width: 43,
    height: 43,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  hero: {
    backgroundColor: '#FCE6D7',
    borderRadius: 25,
    padding: 20,
    minHeight: 190,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },

  heroSmall: {
    fontSize: 11,
    color: COLORS.red,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginBottom: 10,
  },

  heroTitle: {
    fontSize: 29,
    lineHeight: 34,
    fontWeight: '900',
    color: COLORS.dark,
  },

  heroDescription: {
    color: '#77665E',
    fontSize: 11,
    marginTop: 10,
    maxWidth: 190,
    lineHeight: 17,
  },

  heroEmoji: {
    fontSize: 88,
    marginLeft: -10,
  },

  deliveryBadge: {
    backgroundColor: COLORS.white,
    alignSelf: 'flex-start',
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7,
    marginTop: 14,
  },

  deliveryText: {
    fontSize: 9,
    fontWeight: '900',
    color: COLORS.red,
  },

  messageBox: {
    marginTop: 17,
    backgroundColor: '#F3E7F1',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  messageEmoji: {
    fontSize: 22,
  },

  messageText: {
    color: '#765071',
    fontSize: 11,
    fontWeight: '700',
    flex: 1,
  },

  searchBox: {
    marginTop: 20,
    backgroundColor: COLORS.white,
    height: 54,
    borderRadius: 16,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  searchIcon: {
    fontSize: 28,
    color: COLORS.muted,
    marginRight: 10,
  },

  searchText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: 12,
  },

  sectionHeader: {
    marginTop: 26,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: COLORS.dark,
  },

  categoryContainer: {
    paddingVertical: 16,
    gap: 9,
  },

  categoryChip: {
    paddingHorizontal: 17,
    paddingVertical: 11,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  categoryActive: {
    backgroundColor: COLORS.dark,
    borderColor: COLORS.dark,
  },

  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.dark,
  },

  categoryTextActive: {
    color: COLORS.white,
  },

  foodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 16,
  },

  foodSubtitle: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },

  viewAll: {
    color: COLORS.red,
    fontSize: 10,
    fontWeight: '900',
  },

  foodCard: {
    backgroundColor: COLORS.white,
    borderRadius: 21,
    overflow: 'hidden',
    marginBottom: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  foodImage: {
    height: 175,
    backgroundColor: '#F7E9DC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  foodEmoji: {
    fontSize: 100,
  },

  foodTag: {
    position: 'absolute',
    top: 13,
    left: 13,
    backgroundColor: COLORS.red,
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  foodTagText: {
    fontSize: 8,
    color: COLORS.white,
    fontWeight: '900',
  },

  ratingBadge: {
    position: 'absolute',
    bottom: 12,
    right: 13,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  ratingText: {
    fontSize: 10,
    color: '#D58B24',
    fontWeight: '900',
  },

  foodDetails: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  foodName: {
    fontSize: 16,
    color: COLORS.dark,
    fontWeight: '900',
  },

  koreanName: {
    fontSize: 11,
    color: COLORS.red,
    marginTop: 3,
    fontWeight: '700',
  },

  foodDescription: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 7,
  },

  foodPrice: {
    color: COLORS.dark,
    fontSize: 16,
    fontWeight: '900',
    marginTop: 10,
  },

  addButton: {
    backgroundColor: '#FCE9E4',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 12,
  },

  addButtonText: {
    color: COLORS.red,
    fontSize: 12,
    fontWeight: '900',
  },

  bottomBanner: {
    backgroundColor: '#F4E7D9',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginTop: 10,
  },

  bannerTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.dark,
  },

  bannerSubtitle: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 5,
  },

  creaseOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 180,
    zIndex: 80,
  },

  cartBar: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 25 : 15,
    left: 16,
    right: 16,
    height: 76,
    borderRadius: 20,
    backgroundColor: COLORS.dark,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    elevation: 12,
  },

  cartIcon: {
    position: 'relative',
  },

  cartCount: {
    position: 'absolute',
    right: -8,
    top: -7,
    backgroundColor: COLORS.red,
    width: 18,
    height: 18,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cartCountText: {
    fontSize: 10,
    color: COLORS.white,
    fontWeight: '900',
  },

  cartTitle: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '900',
  },

  cartSubtitle: {
    color: '#BDB8B8',
    fontSize: 9,
    marginTop: 5,
  },

  cartPrice: {
    color: '#F7B28A',
    fontSize: 17,
    fontWeight: '900',
  },
});