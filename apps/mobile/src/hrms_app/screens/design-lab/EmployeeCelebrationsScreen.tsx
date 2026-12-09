
import React, {
  useMemo,
  useState,
  useRef,
  useCallback,
  useEffect,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  StatusBar,
  Animated,
  PanResponder,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';

import Svg, {
  Path,
  Circle,
  Ellipse,
  Rect,
  G,
} from 'react-native-svg';

// ============================================
// SCREEN CONFIGURATION
// ============================================

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const HORIZONTAL_PADDING = 17;
const CARD_WIDTH = SCREEN_WIDTH - HORIZONTAL_PADDING * 2;

const CARD_HEIGHT = 175;
const CARD_OVERLAP = 15;
const SWIPE_THRESHOLD = 100;

const COLORS = {
  background: '#F7F7FC',
  text: '#17171D',
  secondary: '#85838E',
  purple: '#CDBBFA',
  white: '#FFFFFF',
  yellow: '#FFF49A',
  green: '#B9F8C2',
};

// Enable LayoutAnimation on Android.

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// ============================================
// TYPES
// ============================================

type OccasionType = 'birthday' | 'work-anniversary';

type IllustrationType =
  | 'cake'
  | 'balloons'
  | 'gift'
  | 'party';

type OccasionFilter = 'all' | OccasionType;

type DateFilter = 'today' | 'upcoming';

interface OccasionItem {
  id: string;
  category: OccasionType;
  employeeName: string;
  designation: string;
  yearsOfService?: number;
  occasionDate: string;
  background: string;
  illustrationColor: string;
  illustration: IllustrationType;
}

interface LearningCardProps {
  item: OccasionItem;
  index: number;
  onSent: (id: string) => void;
}

// ============================================
// DATE HELPERS
// ============================================

const getLocalDateString = (date: Date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const formatOccasionDate = (dateString: string) => {
  const [year, month, day] = dateString.split('-').map(Number);

  return new Date(year, month - 1, day).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

// ============================================
// CATEGORY CONFIGURATION
// ============================================

const CATEGORIES: {
  id: OccasionFilter;
  label: string;
}[] = [
  { id: 'all', label: 'All' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'work-anniversary', label: 'Work Anniversary' },
];

// ============================================
// SAMPLE EMPLOYEE DATA
// ============================================

const OCCASION_DATA: OccasionItem[] = [
  {
    id: '1',
    category: 'birthday',
    employeeName: 'Rahul Kumar',
    designation: 'Software Developer',
    occasionDate: getLocalDateString(),
    background: COLORS.purple,
    illustrationColor: '#987DE2',
    illustration: 'cake',
  },
  {
    id: '2',
    category: 'work-anniversary',
    employeeName: 'Priya Sharma',
    designation: 'HR Manager',
    yearsOfService: 5,
    occasionDate: getLocalDateString(),
    background: COLORS.white,
    illustrationColor: '#66C8B6',
    illustration: 'balloons',
  },
  {
    id: '3',
    category: 'birthday',
    employeeName: 'Arun Kumar',
    designation: 'UI Designer',
    occasionDate: getLocalDateString(),
    background: COLORS.yellow,
    illustrationColor: '#D8A64C',
    illustration: 'gift',
  },
  {
    id: '4',
    category: 'work-anniversary',
    employeeName: 'Karthik Raj',
    designation: 'Project Manager',
    yearsOfService: 10,
    occasionDate: getLocalDateString(),
    background: COLORS.green,
    illustrationColor: '#75C98A',
    illustration: 'party',
  },
  {
    id: '5',
    category: 'work-anniversary',
    employeeName: 'Divya',
    designation: 'Finance Executive',
    yearsOfService: 3,
    occasionDate: getLocalDateString(),
    background: COLORS.purple,
    illustrationColor: '#987DE2',
    illustration: 'gift',
  },
  {
    id: '6',
    category: 'birthday',
    employeeName: 'Vijay Kumar',
    designation: 'Backend Developer',
    occasionDate: getLocalDateString(),
    background: '#F8DFE8',
    illustrationColor: '#D783A4',
    illustration: 'cake',
  },
  {
    id: '7',
    category: 'work-anniversary',
    employeeName: 'Sanjay Kumar',
    designation: 'Team Lead',
    yearsOfService: 7,
    occasionDate: '2026-12-12',
    background: COLORS.green,
    illustrationColor: '#75C98A',
    illustration: 'party',
  },
  {
    id: '8',
    category: 'birthday',
    employeeName: 'Meena Devi',
    designation: 'Accountant',
    occasionDate: '2026-12-15',
    background: COLORS.yellow,
    illustrationColor: '#D8A64C',
    illustration: 'balloons',
  },
];

// ============================================
// REUSABLE SVG CARD SHAPE
// ============================================

interface CardShapeProps {
  width: number;
  height: number;
  color: string;
  radius?: number;
  notch?: number;
  depth?: number;
}

const LearningCardShape = ({
  width,
  height,
  color,
  radius = 32,
  notch = 37,
  depth = 11,
}: CardShapeProps) => {
  const center = width / 2;

  const path = `
    M ${radius} 0

    H ${center - notch}

    C ${center - 18} 0,
      ${center - 16} ${depth},
      ${center} ${depth}

    C ${center + 16} ${depth},
      ${center + 18} 0,
      ${center + notch} 0

    H ${width - radius}

    Q ${width} 0 ${width} ${radius}

    V ${height - radius}

    Q ${width} ${height} ${width - radius} ${height}

    H ${radius}

    Q 0 ${height} 0 ${height - radius}

    V ${radius}

    Q 0 0 ${radius} 0

    Z
  `;

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
    >
      <Path d={path} fill={color} />
    </Svg>
  );
};

// ============================================
// REUSABLE BIRTHDAY ILLUSTRATIONS
// ============================================

interface IllustrationProps {
  type: IllustrationType;
  color: string;
  size?: number;
}

const BirthdayIllustration = ({
  type,
  color,
  size = 145,
}: IllustrationProps) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 160 160">
      <G opacity={0.96}>
        {/* CAKE */}

        {type === 'cake' && (
          <>
            <Circle cx="80" cy="82" r="67" fill={color} opacity={0.09} />

            <Path
              d="M35 91 Q35 83 43 83 H117 Q125 83 125 91 V116 H35 Z"
              fill="#F5A6B8"
            />

            <Path
              d="M35 98 Q45 107 55 98 Q65 107 75 98 Q85 107 95 98 Q105 107 115 98 Q120 101 125 98 V116 H35 Z"
              fill="#E88DA8"
            />

            <Rect x="45" y="70" width="70" height="15" rx="6" fill="#FFF0D9" />

            <Rect x="57" y="47" width="5" height="23" rx="2" fill="#FFF" />
            <Rect x="78" y="43" width="5" height="27" rx="2" fill="#FFF" />
            <Rect x="99" y="47" width="5" height="23" rx="2" fill="#FFF" />

            <Path d="M59.5 43 Q52 33 59.5 26 Q67 34 59.5 43" fill="#FFB74D" />
            <Path d="M80.5 39 Q73 29 80.5 22 Q88 30 80.5 39" fill="#FFB74D" />
            <Path d="M101.5 43 Q94 33 101.5 26 Q109 34 101.5 43" fill="#FFB74D" />

            <Circle cx="25" cy="54" r="3" fill="#F3A1B5" />
            <Circle cx="137" cy="68" r="4" fill="#F3A1B5" />
          </>
        )}

        {/* BALLOONS */}

        {type === 'balloons' && (
          <>
            <Circle cx="80" cy="82" r="67" fill={color} opacity={0.09} />

            <Path d="M48 72 Q45 95 64 125" stroke="#7ABBAE" strokeWidth="1.8" fill="none" />
            <Path d="M87 62 Q95 97 91 128" stroke="#D98BA7" strokeWidth="1.8" fill="none" />
            <Path d="M118 79 Q110 102 120 125" stroke="#D6A64F" strokeWidth="1.8" fill="none" />

            <Ellipse cx="48" cy="51" rx="19" ry="25" fill="#F3A6B8" />
            <Ellipse cx="87" cy="40" rx="19" ry="25" fill="#8ED7C5" />
            <Ellipse cx="118" cy="58" rx="18" ry="24" fill="#F5D17A" />

            <Path d="M45 75 L51 75 L48 81 Z" fill="#F3A6B8" />
            <Path d="M84 64 L90 64 L87 70 Z" fill="#8ED7C5" />
            <Path d="M115 81 L121 81 L118 87 Z" fill="#F5D17A" />

            <Ellipse cx="42" cy="43" rx="4" ry="8" fill="#FFF" opacity={0.6} />
            <Ellipse cx="81" cy="32" rx="4" ry="8" fill="#FFF" opacity={0.6} />
            <Ellipse cx="112" cy="50" rx="4" ry="7" fill="#FFF" opacity={0.6} />
          </>
        )}

        {/* GIFT */}

        {type === 'gift' && (
          <>
            <Circle cx="80" cy="82" r="67" fill={color} opacity={0.09} />

            <Path
              d="M30 67 Q80 58 130 67 V119 Q80 132 30 119 Z"
              fill="#F4A0AE"
            />

            <Rect x="26" y="60" width="108" height="17" rx="5" fill="#F5C66B" />
            <Rect x="74" y="62" width="13" height="63" fill="#FFF1D3" />

            <Path
              d="M80 61 C49 57 42 35 57 31 C72 27 80 46 80 61"
              fill="#8ED7B8"
            />

            <Path
              d="M80 61 C111 57 118 35 103 31 C88 27 80 46 80 61"
              fill="#8ED7B8"
            />

            <Path
              d="M80 61 C67 44 77 30 80 29 C85 38 91 47 80 61"
              fill="#F5C66B"
            />
          </>
        )}

        {/* PARTY HAT */}

        {type === 'party' && (
          <>
            <Circle cx="80" cy="82" r="67" fill={color} opacity={0.09} />

            <Path
              d="M38 116 L80 27 L123 116 Q80 130 38 116"
              fill="#F2A7B8"
            />

            <Path d="M55 80 L80 27 L91 101 Z" fill="#F6D36D" />

            <Path
              d="M38 116 Q80 131 123 116"
              stroke="#D68CA3"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />

            <Circle cx="80" cy="22" r="9" fill="#8ED7B8" />
            <Circle cx="65" cy="91" r="4" fill="#FFFFFF" />
            <Circle cx="96" cy="105" r="4" fill="#FFFFFF" />
            <Circle cx="78" cy="68" r="4" fill="#FFFFFF" />

            <Circle cx="34" cy="86" r="4" fill="#EAA5B6" />
            <Circle cx="128" cy="88" r="4" fill="#EAA5B6" />
          </>
        )}
      </G>
    </Svg>
  );
};

// ============================================
// OCCASION MESSAGE GENERATOR
// ============================================

const getOccasionMessage = (item: OccasionItem) => {
  if (item.category === 'birthday') {
    return {
      heading: `Happy Birthday, ${item.employeeName}!`,
      subtitle: 'Wishing you happiness, success and wonderful memories.',
      tag: 'BIRTHDAY CELEBRATION',
    };
  }

  const years = item.yearsOfService ?? 0;

  return {
    heading: `Congratulations, ${item.employeeName}!`,
    subtitle: `Celebrating ${years} ${years === 1 ? 'year' : 'years'} of dedication and contribution to our company.`,
    tag: 'WORK ANNIVERSARY',
  };
};

// ============================================
// SWIPEABLE LEARNING CARD
// ============================================

const LearningCard = ({
  item,
  index,
  onSent,
}: LearningCardProps) => {
  const message = getOccasionMessage(item);

  const translateX = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const isSending = useRef(false);

  // Direction is passed from the gesture release.
  // No __getValue() access is needed.

  const completeSwipe = useCallback(
    (direction: number) => {
      if (isSending.current) return;

      isSending.current = true;

      Animated.parallel([
        Animated.timing(translateX, {
          toValue: direction * (SCREEN_WIDTH + CARD_WIDTH),
          duration: 220,
          useNativeDriver: true,
        }),

        Animated.timing(opacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          onSent(item.id);
        }
      });
    },
    [item.id, onSent, opacity, translateX],
  );

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gestureState) => {
          return (
            Math.abs(gestureState.dx) > 12 &&
            Math.abs(gestureState.dx) >
              Math.abs(gestureState.dy) * 1.2
          );
        },

        onPanResponderMove: (_, gestureState) => {
          if (isSending.current) return;

          translateX.setValue(gestureState.dx);
        },

        onPanResponderRelease: (_, gestureState) => {
          if (isSending.current) return;

          const shouldSend =
            Math.abs(gestureState.dx) > SWIPE_THRESHOLD ||
            Math.abs(gestureState.vx) > 0.8;

          if (shouldSend) {
            const direction = gestureState.dx >= 0 ? 1 : -1;

            completeSwipe(direction);
          } else {
            Animated.spring(translateX, {
              toValue: 0,
              useNativeDriver: true,
              damping: 18,
              stiffness: 180,
              mass: 0.7,
            }).start();
          }
        },

        onPanResponderTerminate: () => {
          if (!isSending.current) {
            Animated.spring(translateX, {
              toValue: 0,
              useNativeDriver: true,
              damping: 18,
              stiffness: 180,
            }).start();
          }
        },

        onShouldBlockNativeResponder: () => true,
      }),
    [completeSwipe, translateX],
  );

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.cardContainer,
        {
          height: CARD_HEIGHT,
          zIndex: index + 1,
          elevation: index + 1,
          marginBottom: -CARD_OVERLAP,
          opacity,
          transform: [{ translateX }],
        },
      ]}
    >
      <View style={StyleSheet.absoluteFill}>
        <LearningCardShape
          width={CARD_WIDTH}
          height={CARD_HEIGHT}
          color={item.background}
          radius={32}
          notch={37}
          depth={11}
        />
      </View>

      <View style={styles.illustrationContainer}>
        <BirthdayIllustration
          type={item.illustration}
          color={item.illustrationColor}
          size={145}
        />
      </View>

      <View style={styles.cardContent}>
        <View style={styles.cardTextContainer}>
          <View style={styles.occasionTag}>
            <Text style={styles.occasionTagText}>
              {message.tag}
            </Text>
          </View>

          <Text style={styles.cardTitle} numberOfLines={2}>
            {message.heading}
          </Text>

          <Text style={styles.designationText} numberOfLines={1}>
            {item.designation}
          </Text>

          <Text style={styles.cardSubtitle} numberOfLines={2}>
            {message.subtitle}
          </Text>
        </View>
      </View>

      <View style={styles.swipeHint}>
        <Text style={styles.swipeHintText}>
          SWIPE TO SEND →
        </Text>
      </View>
    </Animated.View>
  );
};

// ============================================
// CATEGORY SELECTOR
// ============================================

interface CategorySelectorProps {
  selectedCategory: OccasionFilter;
  onSelect: (category: OccasionFilter) => void;
}

const CategorySelector = ({
  selectedCategory,
  onSelect,
}: CategorySelectorProps) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.categoryContainer}
    >
      {CATEGORIES.map(category => {
        const isActive = selectedCategory === category.id;

        return (
          <TouchableOpacity
            key={category.id}
            activeOpacity={0.75}
            onPress={() => onSelect(category.id)}
            style={[
              styles.categoryChip,
              isActive && styles.activeCategoryChip,
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                isActive && styles.activeCategoryText,
              ]}
            >
              {category.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

// ============================================
// TODAY / UPCOMING SELECTOR
// ============================================

interface DateSelectorProps {
  selectedDate: DateFilter;
  onSelect: (date: DateFilter) => void;
  todayCount: number;
  upcomingCount: number;
}

const DateSelector = ({
  selectedDate,
  onSelect,
  todayCount,
  upcomingCount,
}: DateSelectorProps) => {
  return (
    <View style={styles.dateFilterContainer}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onSelect('today')}
        style={[
          styles.dateFilterButton,
          selectedDate === 'today' && styles.dateFilterActive,
        ]}
      >
        <View>
          <Text
            style={[
              styles.dateFilterLabel,
              selectedDate === 'today' && styles.dateFilterLabelActive,
            ]}
          >
            Today
          </Text>

          <Text
            style={[
              styles.dateFilterCount,
              selectedDate === 'today' && styles.dateFilterCountActive,
            ]}
          >
            {todayCount} occasions
          </Text>
        </View>

        <View
          style={[
            styles.countBadge,
            selectedDate === 'today' && styles.countBadgeActive,
          ]}
        >
          <Text
            style={[
              styles.countBadgeText,
              selectedDate === 'today' && styles.countBadgeTextActive,
            ]}
          >
            {todayCount}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onSelect('upcoming')}
        style={[
          styles.dateFilterButton,
          selectedDate === 'upcoming' && styles.dateFilterActive,
        ]}
      >
        <View>
          <Text
            style={[
              styles.dateFilterLabel,
              selectedDate === 'upcoming' && styles.dateFilterLabelActive,
            ]}
          >
            Upcoming
          </Text>

          <Text
            style={[
              styles.dateFilterCount,
              selectedDate === 'upcoming' && styles.dateFilterCountActive,
            ]}
          >
            {upcomingCount} occasions
          </Text>
        </View>

        <View
          style={[
            styles.countBadge,
            selectedDate === 'upcoming' && styles.countBadgeActive,
          ]}
        >
          <Text
            style={[
              styles.countBadgeText,
              selectedDate === 'upcoming' && styles.countBadgeTextActive,
            ]}
          >
            {upcomingCount}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

// ============================================
// SECTION HEADER
// ============================================

const SectionHeader = ({
  title,
  count,
}: {
  title: string;
  count: number;
}) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <Text style={styles.sectionCount}>
      {count} employees
    </Text>
  </View>
);

// ============================================
// MAIN SCREEN
// ============================================

const LearningScreen = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<OccasionFilter>('all');

  const [selectedDate, setSelectedDate] =
    useState<DateFilter>('today');

  const [sentIds, setSentIds] = useState<string[]>([]);

  const [today, setToday] = useState(getLocalDateString());

  // Update date classification when the day changes.

  useEffect(() => {
    const timer = setInterval(() => {
      const currentDate = getLocalDateString();

      setToday(previous =>
        previous === currentDate ? previous : currentDate,
      );
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Employees whose messages have not been sent.

  const availableData = useMemo(() => {
    return OCCASION_DATA.filter(
      item => !sentIds.includes(item.id),
    );
  }, [sentIds]);

  // Apply category filter.

  const categoryData = useMemo(() => {
    if (selectedCategory === 'all') {
      return availableData;
    }

    return availableData.filter(
      item => item.category === selectedCategory,
    );
  }, [availableData, selectedCategory]);

  // Today's occasions.

  const todayData = useMemo(() => {
    return categoryData.filter(
      item => item.occasionDate === today,
    );
  }, [categoryData, today]);

  // Future occasions.

  const upcomingData = useMemo(() => {
    return categoryData.filter(
      item => item.occasionDate > today,
    );
  }, [categoryData, today]);

  const currentList =
    selectedDate === 'today' ? todayData : upcomingData;

  // Remove a sent card and animate the remaining cards.

  const handleCardSent = useCallback((id: string) => {
    LayoutAnimation.configureNext({
      duration: 350,

      update: {
        type: LayoutAnimation.Types.easeInEaseOut,
      },

      delete: {
        type: LayoutAnimation.Types.easeInEaseOut,
        property: LayoutAnimation.Properties.opacity,
      },
    });

    setSentIds(previous => {
      if (previous.includes(id)) {
        return previous;
      }

      return [...previous, id];
    });
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      {/* HEADER */}

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>
            Celebrations
          </Text>

          <Text style={styles.headerSubtitle}>
            Make every special moment memorable
          </Text>
        </View>

      </View>

      {/* TODAY / UPCOMING */}

      <DateSelector
        selectedDate={selectedDate}
        onSelect={setSelectedDate}
        todayCount={todayData.length}
        upcomingCount={upcomingData.length}
      />

      {/* CATEGORY FILTER */}

      <CategorySelector
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {/* DYNAMIC OCCASION LIST */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.cardsList}
      >
        <SectionHeader
          title={
            selectedDate === 'today'
              ? "Today's Celebrations"
              : 'Upcoming Celebrations'
          }
          count={currentList.length}
        />

        {currentList.length > 0 ? (
          currentList.map((item, index) => (
            <LearningCard
              key={item.id}
              item={item}
              index={index}
              onSent={handleCardSent}
            />
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>
              {selectedDate === 'today' ? '🎉' : '🎈'}
            </Text>

            <Text style={styles.emptyTitle}>
              {selectedDate === 'today'
                ? 'No celebrations today'
                : 'No upcoming celebrations'}
            </Text>

            <Text style={styles.emptySubtitle}>
              {selectedDate === 'today'
                ? 'All caught up! Enjoy the day.'
                : 'There are no upcoming occasions in this category.'}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default LearningScreen;

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // HEADER

  header: {
    paddingHorizontal: 17,
    paddingTop: 12,
    paddingBottom: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.8,
  },

  headerSubtitle: {
    fontSize: 13,
    color: COLORS.secondary,
    marginTop: 5,
  },

  sentCounter: {
    width: 55,
    height: 55,
    borderRadius: 17,
    backgroundColor: '#E9F5EC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  sentCounterNumber: {
    fontSize: 19,
    fontWeight: '800',
    color: '#36966A',
  },

  sentCounterLabel: {
    fontSize: 9,
    fontWeight: '700',
    color: '#36966A',
  },

  // DATE FILTER

  dateFilterContainer: {
    flexDirection: 'column',
    paddingHorizontal: 17,
    gap: 11,
    marginBottom: 14,
  },

  dateFilterButton: {
    flex: 1,
    minHeight: 67,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EBEAF1',
    paddingHorizontal: 13,
    paddingVertical: 11,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dateFilterActive: {
    backgroundColor: '#E9DFFF',
    borderColor: '#D7C5FA',
  },

  dateFilterLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#33313C',
  },

  dateFilterLabelActive: {
    color: '#684AA8',
  },

  dateFilterCount: {
    fontSize: 10,
    color: '#92909C',
    marginTop: 4,
  },

  dateFilterCountActive: {
    color: '#8068B4',
  },

  countBadge: {
    width: 27,
    height: 27,
    borderRadius: 10,
    backgroundColor: '#F0EFF5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  countBadgeActive: {
    backgroundColor: '#FFFFFF',
  },

  countBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#797482',
  },

  countBadgeTextActive: {
    color: '#684AA8',
  },

  // CATEGORY

  categoryContainer: {
    paddingHorizontal: 17,
    paddingTop: 3,
    paddingBottom: 17,
    gap: 12,
  },

  categoryChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
  },

  activeCategoryChip: {
    backgroundColor: '#E9DFFF',
  },

  categoryText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#26252B',
  },

  activeCategoryText: {
    color: '#684AA8',
    fontWeight: '700',
  },

  // SECTION

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 17,
    paddingTop: 2,
    paddingBottom: 17,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#292733',
  },

  sectionCount: {
    fontSize: 11,
    color: '#92909C',
  },

  // CARD LIST

  cardsList: {
    paddingTop: 1,
    paddingBottom: 45,
  },

  cardContainer: {
    width: CARD_WIDTH,
    alignSelf: 'center',
    position: 'relative',
    overflow: 'hidden',
  },

  illustrationContainer: {
    position: 'absolute',
    right: -5,
    top: 12,
    width: 145,
    height: 145,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cardContent: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 18,
    paddingTop: 24,
    paddingBottom: 12,
  },

  cardTextContainer: {
    width: CARD_WIDTH - 150,
    justifyContent: 'center',
  },

  occasionTag: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.65)',
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 4,
    marginBottom: 7,
  },

  occasionTagText: {
    color: '#55515D',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.6,
  },

  cardTitle: {
    color: '#17171D',
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '800',
    letterSpacing: -0.3,
  },

  designationText: {
    color: '#65616E',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
  },

  cardSubtitle: {
    color: '#686472',
    fontSize: 10.5,
    lineHeight: 14,
    marginTop: 5,
    fontWeight: '400',
  },

  swipeHint: {
    position: 'absolute',
    bottom: 9,
    right: 15,
    backgroundColor: 'rgba(255,255,255,0.45)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },

  swipeHintText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#5F596A',
    letterSpacing: 0.3,
  },

  // EMPTY STATE

  emptyContainer: {
    paddingHorizontal: 25,
    paddingVertical: 65,
    alignItems: 'center',
  },

  emptyEmoji: {
    fontSize: 43,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#34313D',
  },

  emptySubtitle: {
    fontSize: 12,
    color: '#92909C',
    marginTop: 7,
    textAlign: 'center',
    lineHeight: 18,
  },
});
