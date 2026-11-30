import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';
import {SafeAreaView} from 'react-native-safe-area-context';
const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2;

interface InspoItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  aspectRatio: number;
  tags: string[];
}

const INSPO_DATA: InspoItem[] = [
  {
    id: '1',
    title: 'Monolithic Titanium & Glass',
    category: 'TECH DESIGN',
    imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 1.2,
    tags: ['MacBook Neo', 'Industrial'],
  },
  {
    id: '2',
    title: 'Sculpted Silhouette AW26/27',
    category: 'DIOR AUTUMN',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 1.5,
    tags: ['Dior', 'Fashion'],
  },
  {
    id: '3',
    title: 'Minimalist Hinge Architecture',
    category: 'HARDWARE',
    imageUrl: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 1.1,
    tags: ['MacBook Neo', 'Minimal'],
  },
  {
    id: '4',
    title: 'Tactile Tailoring & Texture',
    category: 'DIOR WINTER',
    imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 1.4,
    tags: ['Dior', 'Texture'],
  },
  {
    id: '5',
    title: 'Futuristic Matte Anodization',
    category: 'MATERIALS',
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 1.3,
    tags: ['Tech', 'Materials'],
  },
  {
    id: '6',
    title: 'Architectural Pleats',
    category: 'ATELIER',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 1.6,
    tags: ['Dior', 'Fashion'],
  },
];

const CATEGORIES = ['All', 'Dior', 'MacBook Neo', 'Minimal'];

export const InspoBoardScreen: React.FC = () => {
  const [selectedTag, setSelectedTag] = useState<string>('All');


    const navigation = useNavigationEngine();
        const handleSignUp = async () => {
      console.log('========== PUSH TEST ==========');
      console.log('[LoginScreen] 1. Button clicked');
      console.log('[LoginScreen] 2. navigation object:', navigation);
      console.log('[LoginScreen] 3. push function:', navigation.push);
    
      try {
          const result = await navigation.navigate('AuthStack', {
      screen: 'calender',
    });
    
        console.log(
          '[LoginScreen] 4. PUSH RESULT:',
          result,
        );
      } catch (error) {
        console.error(
          '[LoginScreen] 4. PUSH ERROR:',
          error,
        );
      }
    
      console.log('========== PUSH TEST END ==========');
    };

  const filteredData = INSPO_DATA.filter((item) => {
    if (selectedTag === 'All') return true;
    return item.tags.some(
      (tag) => tag.toLowerCase() === selectedTag.toLowerCase()
    );
  });

  // Split data into two columns for a Masonry layout effect
  const leftColumn = filteredData.filter((_, index) => index % 2 === 0);
  const rightColumn = filteredData.filter((_, index) => index % 2 !== 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F0F11" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>AUTUMN / WINTER 26–27</Text>
        <Text style={styles.headerTitle}>Neo Atelier</Text>
        <Text style={styles.headerDescription}>
          Exploring high fashion tailoring meets futuristic hardware geometry.
        </Text>
      </View>

      {/* Tag Filters */}
      <View style={styles.filterContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedTag === category;
            return (
              <TouchableOpacity
                key={category}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
                onPress={() => setSelectedTag(category)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterText,
                    isActive && styles.filterTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Masonry Inspo Grid */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gridContainer}
      >
        <View style={styles.column}>
          {leftColumn.map((item) => (
            <InspoCard key={item.id} item={item} />
          ))}
        </View>

        <View style={styles.column}>
          {rightColumn.map((item) => (
            <InspoCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

interface InspoCardProps {
  item: InspoItem;
}

const InspoCard: React.FC<InspoCardProps> = ({ item }) => {
  return (
    <TouchableOpacity style={styles.cardContainer} activeOpacity={0.85}>
      <View style={[styles.imageWrapper, { aspectRatio: item.aspectRatio }]}>
        <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.category}</Text>
        </View>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <View style={styles.tagRow}>
          {item.tags.map((tag, idx) => (
            <Text key={idx} style={styles.tagText}>
              #{tag}
            </Text>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F11',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerSubtitle: {
    color: '#8E8E93',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 2,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  headerTitle: {
    color: '#F2F2F7',
    fontSize: 32,
    fontWeight: '300',
    letterSpacing: 0.5,
  },
  headerDescription: {
    color: '#A1A1A6',
    fontSize: 13,
    marginTop: 6,
    lineHeight: 18,
    fontWeight: '400',
  },
  filterContainer: {
    marginVertical: 12,
  },
  filterScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1C1C1E',
    borderWidth: 1,
    borderColor: '#2C2C2E',
  },
  filterChipActive: {
    backgroundColor: '#E5E5EA',
    borderColor: '#E5E5EA',
  },
  filterText: {
    color: '#8E8E93',
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  filterTextActive: {
    color: '#0F0F11',
    fontWeight: '600',
  },
  gridContainer: {
    paddingHorizontal: 16,
    paddingBottom: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    width: COLUMN_WIDTH,
    gap: 16,
  },
  cardContainer: {
    backgroundColor: '#161618',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#26262A',
  },
  imageWrapper: {
    width: '100%',
    position: 'relative',
    backgroundColor: '#2C2C2E',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  badge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(15, 15, 17, 0.65)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#F2F2F7',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    color: '#F2F2F7',
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.2,
    marginBottom: 6,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagText: {
    color: '#636366',
    fontSize: 10,
    fontWeight: '500',
  },
});

export default InspoBoardScreen;