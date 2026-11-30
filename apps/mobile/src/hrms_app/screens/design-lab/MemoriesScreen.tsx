import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { Screen } from '../../../platform/shared/components/layouts/Screen/Screen';
import { COLORS } from './../MainNavigationScreen';

import { useCustomTabBarHeight } from '../../../platform/shared/components/navigation/TabBar';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;

// Custom Lightweight SVG Icons
export const SearchIcon = ({ color = '#333', size = 20 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Circle cx="11" cy="11" r="8" />
    <Path d="m21 21-4.3-4.3" />
  </Svg>
);

export const MenuIcon = ({ color = '#333', size = 20 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M4 12h16M4 6h16M4 18h16" />
  </Svg>
);

export const PlusIcon = ({ color = '#333', size = 20 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M5 12h14M12 5v14" />
  </Svg>
);

export const FolderIcon = ({ color = '#333', size = 20 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L8.6 3.3A2 2 0 0 0 6.93 2H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2z" />
  </Svg>
);

export const UsersIcon = ({ color = '#333', size = 20 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <Circle cx="9" cy="7" r="4" />
    <Path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </Svg>
);

export const FileTextIcon = ({ color = '#333', size = 20 }: { color?: string; size?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <Path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <Path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8M16 13H8M16 17H8" />
  </Svg>
);

interface MemoryGroup {
  id: string;
  title: string;
  date: string;
  memoryCount: number;
  gradientColors: [string, string];
  overlayColor: string;
  topImages: string[];
  bottomImages: string[];
  avatars: string[];
  extraAvatars: number;
}

const MEMORY_DATA: MemoryGroup[] = [
  {
    id: '1',
    title: 'Japan group trip',
    date: 'Jan 2, 2026',
    memoryCount: 50,
    gradientColors: ['#FFC2BA', '#FF8E8A'],
    overlayColor: 'rgba(235, 120, 115, 0.45)',
    topImages: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=400',
      'https://images.unsplash.com/photo-1528164344705-47542687990d?q=80&w=400',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=400',
    ],
    bottomImages: [
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=400',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400',
    ],
    avatars: [
      'https://i.pravatar.cc/100?img=1',
      'https://i.pravatar.cc/100?img=2',
      'https://i.pravatar.cc/100?img=3',
    ],
    extraAvatars: 4,
  },
  {
    id: '2',
    title: 'Detty December 1',
    date: 'Dec 20, 2025',
    memoryCount: 102,
    gradientColors: ['#C5D6FF', '#8FA8FF'],
    overlayColor: 'rgba(110, 130, 240, 0.45)',
    topImages: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=400',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=400',
    ],
    bottomImages: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=400',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=400',
    ],
    avatars: [
      'https://i.pravatar.cc/100?img=4',
      'https://i.pravatar.cc/100?img=5',
      'https://i.pravatar.cc/100?img=6',
    ],
    extraAvatars: 16,
  },
  {
    id: '3',
    title: 'Japan group trip',
    date: 'Jan 2, 2026',
    memoryCount: 50,
    gradientColors: ['#FFC2BA', '#FF8E8A'],
    overlayColor: 'rgba(235, 120, 115, 0.45)',
    topImages: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=400',
      'https://images.unsplash.com/photo-1528164344705-47542687990d?q=80&w=400',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=400',
    ],
    bottomImages: [
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=400',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400',
    ],
    avatars: [
      'https://i.pravatar.cc/100?img=1',
      'https://i.pravatar.cc/100?img=2',
      'https://i.pravatar.cc/100?img=3',
    ],
    extraAvatars: 4,
  },
  {
    id: '4',
    title: 'Detty December 1',
    date: 'Dec 20, 2025',
    memoryCount: 102,
    gradientColors: ['#C5D6FF', '#8FA8FF'],
    overlayColor: 'rgba(110, 130, 240, 0.45)',
    topImages: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=400',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=400',
    ],
    bottomImages: [
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=400',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=400',
    ],
    avatars: [
      'https://i.pravatar.cc/100?img=4',
      'https://i.pravatar.cc/100?img=5',
      'https://i.pravatar.cc/100?img=6',
    ],
    extraAvatars: 16,
  },
];

export default function MemoriesScreen(): React.JSX.Element {
  const insets = useSafeAreaInsets();

  return (
    <Screen style={styles.container} edges={['top', 'bottom']} statusBarColor="light-content" statusBarStyle="dark-content" backgroundColor={COLORS.deepNavy}>
      {/* <StatusBar barStyle="dark-content" backgroundColor="#F5F6F8" /> */}

      {/* Header */}
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/100?img=9' }}
          style={styles.profileAvatar}
        />
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.iconButton}>
            <SearchIcon size={20} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <MenuIcon size={20} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          // Ensure content is never hidden behind the floating nav bar.
          // 56 = approx nav bar height, 28 = design gap above nav bar.
        
        ]}
        showsVerticalScrollIndicator={false}
      
      >
        {MEMORY_DATA.map((item) => (
          <View key={item.id} style={styles.cardContainer}>
            {/* Card Background Gradient */}
            <LinearGradient
              colors={item.gradientColors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientBox}
            >
              {/* Top Image Grid Row */}
              <View style={styles.imageGridRow}>
                {item.topImages.map((imgUri, index) => (
                  <Image
                    key={index}
                    source={{ uri: imgUri }}
                    style={[styles.gridImage, { borderRadius: index % 2 === 0 ? 18 : 12 }]}
                  />
                ))}
              </View>

              {/* Bottom Frosted Glass Card Layer */}
              <View style={[styles.glassOverlayWrapper, { backgroundColor: item.overlayColor }]}>
                <View style={styles.glassContentRow}>
                  {item.bottomImages.map((imgUri, index) => (
                    <Image
                      key={index}
                      source={{ uri: imgUri }}
                      style={styles.blurredGridImage}
                      blurRadius={12}
                    />
                  ))}
                  <TouchableOpacity style={styles.plusIconButton}>
                    <PlusIcon size={22} color="#333" />
                  </TouchableOpacity>
                </View>
              </View>
            </LinearGradient>

            {/* Title & Metadata */}
            <View style={styles.detailsContainer}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardSubtitle}>
                {item.date} • {item.memoryCount} Memories
              </Text>

              {/* Avatar Row */}
              <View style={styles.avatarRow}>
                {item.avatars.map((avatarUri, idx) => (
                  <Image
                    key={idx}
                    source={{ uri: avatarUri }}
                    style={[styles.stackedAvatar, { marginLeft: idx === 0 ? 0 : -8 }]}
                  />
                ))}
                <View style={[styles.stackedAvatar, styles.extraAvatarBadge]}>
                  <Text style={styles.extraAvatarText}>+{item.extraAvatars}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Floating Navigation */}
      {/* <View style={[styles.bottomNavContainer, { bottom: 28 + insets.bottom }]}>
        <View style={styles.navBar}>
          <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
            <FolderIcon size={20} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <UsersIcon size={20} color="#8E8E93" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <FileTextIcon size={20} color="#8E8E93" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.fabButton}>
          <PlusIcon size={26} color="#FFF" />
        </TouchableOpacity>
      </View> */}
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  profileAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  scrollContent: {
    paddingHorizontal: 16,
    // paddingBottom is applied dynamically in the component to account
    // for the floating nav height + design gap + insets.bottom.
    paddingTop: 10,
  },
  cardContainer: {
    marginBottom: 32,
  },
  gradientBox: {
    width: CARD_WIDTH,
    height: 200,
    borderRadius: 28,
    padding: 10,
    justifyContent: 'space-between',
  },
  imageGridRow: {
    flexDirection: 'row',
    gap: 8,
    height: 95,
  },
  gridImage: {
    flex: 1,
    height: '100%',
    resizeMode: 'cover',
  },
  glassOverlayWrapper: {
    height: 80,
    borderRadius: 22,
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  glassContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  blurredGridImage: {
    flex: 1,
    height: 64,
    borderRadius: 16,
  },
  plusIconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  detailsContainer: {
    alignItems: 'center',
    marginTop: 14,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111111',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 4,
    fontWeight: '500',
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  stackedAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  extraAvatarBadge: {
    marginLeft: -8,
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  extraAvatarText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#555',
  },
  bottomNavContainer: {
    position: 'absolute',
    // bottom is applied dynamically via insets.bottom in the component
    // (bottom: 28 + insets.bottom) so it clears the gesture navigation
    // bar / home indicator on every Android and iOS device.
    left: 50,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 5,
  },
  navItem: {
    width: 66,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  navItemActive: {
    backgroundColor: '#F0F0F2',
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF3B30',
  },
  fabButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
});