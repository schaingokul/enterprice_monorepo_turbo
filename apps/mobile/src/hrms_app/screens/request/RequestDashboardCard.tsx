import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  ViewStyle,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type MetricCard = {
  label: string;
  value: string;
  icon?: 'tag' | 'pie';
};

type RequestDashboardProps = {
  title?: string;
  subtitle?: string;
  topMetric?: MetricCard;
  bottomMetric?: MetricCard;
  barHeights?: number[];
  style?: ViewStyle;
};

// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------

const DEFAULT_BARS = [42, 68, 100, 68, 42, 43, 67, 55, 85];

const BAR_LABELS = [
  '20', '40', '60', '40', '20',
  '30', '70', '50', '80',
];

const SLIDE_GAP = 12;

// --------------------------------------------------
// METRIC ICON
// --------------------------------------------------

function MetricIcon({ type }: { type: MetricCard['icon'] }) {
  if (type === 'pie') {
    return (
      <View style={styles.pieIcon}>
        <View style={styles.pieCutout} />
        <View style={styles.pieSlice} />
      </View>
    );
  }

  return (
    <View style={styles.tagIcon}>
      <Text style={styles.tagIconText}>%</Text>
    </View>
  );
}

// --------------------------------------------------
// METRIC TILE
// --------------------------------------------------

function MetricTile({
  metric,
  variant,
}: {
  metric: MetricCard;
  variant: 'peach' | 'lavender';
}) {
  return (
    <View
      style={[
        styles.metricTile,
        variant === 'peach'
          ? styles.peachTile
          : styles.lavenderTile,
      ]}
    >
      <MetricIcon
        type={
          metric.icon ??
          (variant === 'peach' ? 'tag' : 'pie')
        }
      />

      <Text style={styles.metricLabel} numberOfLines={2}>
        {metric.label}
      </Text>

      <Text style={styles.metricValue} numberOfLines={1}>
        {metric.value}
      </Text>
    </View>
  );
}

// --------------------------------------------------
// ACTIVITY TILE
// --------------------------------------------------

function ActivityTile({
  title,
  subtitle,
  barHeights,
  width,
}: {
  title: string;
  subtitle: string;
  barHeights: number[];
  width: number;
}) {
  return (
    <View style={[styles.activityTile, { width }]}>
      <View style={styles.chartArea}>
        <View style={styles.barsRow}>
          {barHeights.slice(0, 9).map((height, index) => (
            <View key={index} style={styles.barColumn}>
              <View
                style={[
                  styles.bar,
                  {
                    height: Math.max(12, height * 1.1),
                  },
                ]}
              />

              <Text style={styles.barLabel}>
                {BAR_LABELS[index]}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.activityText}>
        <Text style={styles.activityTitle}>
          {title}
        </Text>

        <Text style={styles.activitySubtitle}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

// --------------------------------------------------
// MAIN DASHBOARD COMPONENT
// --------------------------------------------------

export default function RequestDashboardCard({
  title = 'Requests',
  subtitle = 'of Current Week',

  topMetric = {
    label: 'Requests Last Week',
    value: '280',
    icon: 'tag',
  },

  bottomMetric = {
    label: 'Requests Pending',
    value: '28',
    icon: 'pie',
  },

  barHeights = DEFAULT_BARS,
  style,
}: RequestDashboardProps) {
  const { width } = useWindowDimensions();

  const cardWidth = Math.min(width - 20, 420);
  const snapInterval = cardWidth + SLIDE_GAP;

  const leftWidth = cardWidth * 0.49;
  const rightWidth = cardWidth - leftWidth - 12;

  const [activeSlide, setActiveSlide] = useState(0);

  // -----------------------------------------------
  // TRACK CURRENT SLIDE
  // -----------------------------------------------

  const handleScroll = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const currentPage = Math.round(offsetX / snapInterval);

    setActiveSlide(
      Math.max(0, Math.min(1, currentPage)),
    );
  };

  // -----------------------------------------------
  // RENDER
  // -----------------------------------------------

  return (
    <View style={[styles.sliderWrapper, { width: cardWidth }]}>
      {/* HORIZONTAL SLIDER */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={snapInterval}
        snapToAlignment="start"
        disableIntervalMomentum
        scrollEventThrottle={16}
        onScroll={handleScroll}
        contentContainerStyle={styles.sliderContent}
      >
        {/* ===================================== */}
        {/* SLIDE 1 - ACTIVITY LEFT */}
        {/* ===================================== */}

        <View
          style={[
            styles.container,
            { width: cardWidth, marginRight: SLIDE_GAP },
            style,
          ]}
        >
          <ActivityTile
            title={title}
            subtitle={subtitle}
            barHeights={barHeights}
            width={leftWidth}
          />

          <View
            style={[
              styles.metricsColumn,
              { width: rightWidth },
            ]}
          >
            <MetricTile
              metric={topMetric}
              variant="peach"
            />

            <MetricTile
              metric={bottomMetric}
              variant="lavender"
            />
          </View>
        </View>

        {/* ===================================== */}
        {/* SLIDE 2 - METRICS LEFT */}
        {/* ===================================== */}

        <View style={[styles.container, { width: cardWidth }, style]}>
          <View
            style={[
              styles.metricsColumn,
              { width: rightWidth },
            ]}
          >
            <MetricTile
              metric={topMetric}
              variant="peach"
            />

            <MetricTile
              metric={bottomMetric}
              variant="lavender"
            />
          </View>

          <ActivityTile
            title={title}
            subtitle={subtitle}
            barHeights={barHeights}
            width={leftWidth}
          />
        </View>
        
      </ScrollView>

      {/* SLIDE INDICATORS */}

      <View style={styles.pagination}>
        {[0, 1].map((index) => (
          <View
            key={index}
            style={[
              styles.paginationDot,
              activeSlide === index
                ? styles.activeDot
                : styles.inactiveDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  // SLIDER

  sliderWrapper: {
    alignSelf: 'center',
  },

  sliderContent: {
    flexDirection: 'row',
  },

  container: {
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 12,
  },

  // ACTIVITY TILE

  activityTile: {
    minHeight: 250,
    backgroundColor: '#EAF6F4',
    borderRadius: 22,
    paddingHorizontal: 10,
    paddingTop: 24,
    paddingBottom: 20,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#D5EAE6',
  },

  chartArea: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 142,
  },

  barsRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-evenly',
  },

  barColumn: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },

  bar: {
    width: 6,
    maxHeight: 110,
    borderRadius: 5,
    backgroundColor: '#8FC5C1',
  },

  barLabel: {
    color: '#A7C9C6',
    fontSize: 9,
    fontWeight: '500',
  },

  activityText: {
    alignItems: 'center',
    marginBottom: 2,
  },

  activityTitle: {
    color: '#202729',
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },

  activitySubtitle: {
    color: '#87918F',
    fontSize: 11,
    marginTop: 7,
    textAlign: 'center',
  },

  // METRICS COLUMN

  metricsColumn: {
    gap: 12,
  },

  metricTile: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 17,
    justifyContent: 'center',
  },

  peachTile: {
    backgroundColor: '#F8EEE8',
  },

  lavenderTile: {
    backgroundColor: '#F0EDF7',
  },

  metricLabel: {
    color: '#777276',
    fontSize: 11,
    lineHeight: 15,
    marginTop: 13,
  },

  metricValue: {
    color: '#202124',
    fontSize: 15,
    fontWeight: '800',
    marginTop: 4,
  },

  // TAG ICON

  tagIcon: {
    width: 19,
    height: 19,
    borderWidth: 1.5,
    borderColor: '#D8B99D',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '45deg' }],
  },

  tagIconText: {
    color: '#D8B99D',
    fontSize: 10,
    fontWeight: '700',
    transform: [{ rotate: '-45deg' }],
  },

  // PIE ICON

  pieIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.7,
    borderColor: '#9A8CB7',
    overflow: 'hidden',
  },

  pieCutout: {
    position: 'absolute',
    width: 8,
    height: 8,
    right: -1,
    top: -1,
    backgroundColor: '#F0EDF7',
    borderLeftWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: '#9A8CB7',
  },

  pieSlice: {
    position: 'absolute',
    width: 1.5,
    height: 9,
    top: -1,
    left: 8,
    backgroundColor: '#9A8CB7',
    transform: [{ rotate: '-35deg' }],
  },

  // PAGINATION

  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },

  paginationDot: {
    height: 6,
    borderRadius: 5,
  },

  activeDot: {
    width: 18,
    backgroundColor:'rgb(198, 96, 96)',
  },

  inactiveDot: {
    width: 6,
    backgroundColor:'rgb(198, 96, 96)',
  },
});