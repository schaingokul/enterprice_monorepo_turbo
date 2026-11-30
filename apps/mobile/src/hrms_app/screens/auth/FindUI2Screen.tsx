import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

interface CourseCardProps {
  imageUri: string;
  title: string;
  category: string;
  duration: string;
  price: string;
}

export const FindCoursesScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'popular' | 'map' | 'chart' | 'search'>('popular');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <View style={styles.hamburgerLineLong} />
          <View style={styles.hamburgerLineShort} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Find courses</Text>
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person-circle-outline" size={32} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Navigation / Filter Tabs */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tabButton, selectedTab === 'popular' && styles.activeTabButton]}
            onPress={() => setSelectedTab('popular')}
          >
            <Ionicons
              name="flame"
              size={18}
              color={selectedTab === 'popular' ? '#FFFFFF' : '#000000'}
            />
            <Text style={[styles.tabText, selectedTab === 'popular' && styles.activeTabText]}>
              Popular
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconTabButton}
            onPress={() => setSelectedTab('map')}
          >
            <Ionicons name="map-outline" size={20} color="#000000" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconTabButton}
            onPress={() => setSelectedTab('chart')}
          >
            <Ionicons name="bar-chart-outline" size={20} color="#000000" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.iconTabButton}
            onPress={() => setSelectedTab('search')}
          >
            <Ionicons name="search-outline" size={20} color="#000000" />
          </TouchableOpacity>
        </View>

        {/* Horizontal Carousel Section */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carouselContainer}
        >
          {/* Card 1 */}
          <CourseCarouselCard
            imageUri="https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=800&auto=format&fit=crop"
            title="Car Modeling"
            category="Cinema 4D"
            duration="45 min"
            price="$ 7"
          />

          {/* Card 2 */}
          <CourseCarouselCard
            imageUri="https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=800&auto=format&fit=crop"
            title="Cityscape"
            category="After Effects"
            duration="60 min"
            price="$ 12"
          />
        </ScrollView>

        {/* Large Main Feature Card */}
        <View style={styles.featuredCardContainer}>
          <View style={styles.featuredInfo}>
            <View style={styles.tagBadge}>
              <Text style={styles.tagText}>CG TEXTURES</Text>
            </View>

            <Text style={styles.featuredTitle}>GEOLOGY MASTER</Text>

            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <Ionicons name="timer-outline" size={16} color="#000" />
                <Text style={styles.metaText}>85 min</Text>
              </View>

              <View style={styles.metaItem}>
                <Ionicons name="heart" size={14} color="#000" />
                <Text style={styles.metaText}>259</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.moreButton}>
              <Text style={styles.moreButtonText}>MORE</Text>
              <Ionicons name="arrow-forward-circle-outline" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Bottom Right Diagonal Image Section */}
          <View style={styles.diagonalImageWrapper}>
            <ImageBackground
              source={{
                uri: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop',
              }}
              style={styles.diagonalImage}
              imageStyle={{ borderTopLeftRadius: 100, borderBottomRightRadius: 36 }}
            >
              <View style={styles.priceContainer}>
                <Text style={styles.currencySymbol}>$</Text>
                <Text style={styles.featuredPrice}>5</Text>
              </View>
            </ImageBackground>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
// Sub-component for Carousel Card
const CourseCarouselCard: React.FC<CourseCardProps> = ({
  imageUri,
  title,
  category,
  duration,
  price,
}) => (
  <ImageBackground
    source={{ uri: imageUri }}
    style={styles.cardImage}
    imageStyle={{ borderRadius: 20 }}
  >
    <View style={styles.cardOverlay}>
      <Text style={styles.cardTitle}>{title}</Text>
      <View style={styles.cardDash} />

      <View style={styles.cardFooter}>
        <View style={styles.badgeGroup}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
          <View style={styles.timeBadge}>
            <Ionicons name="timer-outline" size={12} color="#FFFFFF" style={{ marginRight: 3 }} />
            <Text style={styles.timeText}>{duration}</Text>
          </View>
        </View>

        <Text style={styles.cardPrice}>{price}</Text>
      </View>
    </View>
  </ImageBackground>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  menuButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
  },
  hamburgerLineLong: {
    width: 20,
    height: 2,
    backgroundColor: '#000',
    marginBottom: 4,
  },
  hamburgerLineShort: {
    width: 14,
    height: 2,
    backgroundColor: '#000',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000000',
    fontFamily: 'System',
  },
  profileButton: {
    padding: 2,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginVertical: 15,
    justifyContent: 'space-between',
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
  },
  activeTabButton: {
    backgroundColor: '#000000',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginLeft: 6,
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  iconTabButton: {
    padding: 10,
  },
  carouselContainer: {
    paddingLeft: 20,
    paddingRight: 10,
    marginVertical: 10,
  },
  cardImage: {
    width: width * 0.65,
    height: 190,
    marginRight: 15,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  cardOverlay: {
    padding: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  cardDash: {
    width: 15,
    height: 2,
    backgroundColor: '#FFFFFF',
    marginVertical: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  badgeGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  categoryBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
  },
  categoryText: {
    color: '#000000',
    fontSize: 10,
    fontWeight: '700',
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '500',
  },
  cardPrice: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  /* Main Featured Section */
  featuredCardContainer: {
    marginTop: 20,
    marginHorizontal: 20,
    minHeight: 320,
    position: 'relative',
  },
  featuredInfo: {
    alignItems: 'flex-start',
    zIndex: 2,
  },
  tagBadge: {
    backgroundColor: '#EAEAEA',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#000000',
    letterSpacing: 0.5,
  },
  featuredTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#000000',
    letterSpacing: 0.5,
    lineHeight: 32,
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#000000',
    marginLeft: 5,
  },
  moreButton: {
    backgroundColor: '#000000',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  moreButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
    marginRight: 6,
    letterSpacing: 0.5,
  },
  diagonalImageWrapper: {
    position: 'absolute',
    bottom: -10,
    right: -20,
    width: width * 0.7,
    height: 260,
    zIndex: 1,
  },
  diagonalImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  currencySymbol: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
    marginTop: 6,
    marginRight: 2,
  },
  featuredPrice: {
    color: '#FFFFFF',
    fontSize: 54,
    fontWeight: '800',
  },
});

export default FindCoursesScreen;