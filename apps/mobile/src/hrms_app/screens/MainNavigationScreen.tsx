import React, { useRef, useState } from 'react';

import {
  Animated,
  Dimensions,
  Pressable,

  StyleSheet,
  Text,
  View,
  Easing,
  TouchableOpacity,
  useWindowDimensions,
  StatusBar,
  Image,
} from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigationEngine } from '../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Screen } from '../../platform/shared/components/layouts/Screen/Screen';
import { TabBarOverlay } from '../../platform/shared/components/navigation/TabBar/TabBarOverlay';
import { TabBarItem } from '../../platform/shared/components/navigation/TabBar/TabBar.types';
import { Header } from '../../platform/shared/components/Header/Header';
import MasterCleanScreen from './design-lab/MasterCleanScreen';
import { MenuIcon, SearchIcon } from './design-lab/MemoriesScreen';
import GetStartedScreen from './GetStartScreen';
import LogoIcon from './design-lab/Logo';
import ProfileCardScreen from './design-lab/ProfileCard';
import DesignLabScreen from './design-lab/design_lan_index';
import { useScrollTabBar } from '../../platform/phase_2_Core_Platform_Services/navigation/hooks/useScrollTabBar';
import BankDashboardScreen from './design-lab/bankDashboardScreen';
import GlossinessScreen from './design-lab/GlossinessScreen';
import BurgerDetailScreen from './design-lab/GlossinessScreen';
import GenreOnboardingScreen from './design-lab/GenreOnboardingScreen';

// import StorageTestScreen from '../../platform/phase_1_Core_Foundation/storage/StorageTestScreen';

import { createStorageServices } from '../../platform/phase_1_Core_Foundation/storage/storageBootstrap/storageServices';
import StorageTestRoute from '../../platform/phase_1_Core_Foundation/storage/StorageTestRoute';
import { StorageEngine } from '../../platform/phase_1_Core_Foundation/storage/StorageEngine';
import NikeProductScreen from './design-lab/NikeProductScreen';
import ConfirmationScreen from './design-lab/ConfirmationScreen';
import MenuScreen from './design-lab/MenuScreen';
import StaticTabBarPreview from '../../platform/shared/components/navigation/TabBar/CustomTabBar';
// ============================================================
// SCREEN
// ============================================================

// const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } =
//   Dimensions.get('window');

// // ============================================================
// // SIDEBAR CONFIGURATION
// // ============================================================

// const SIDEBAR_WIDTH = SCREEN_WIDTH * 0.60;
// const DASHBOARD_SCALE = 0.82;
// const DASHBOARD_TRANSLATE_X = SIDEBAR_WIDTH * 0.58;
// const DASHBOARD_TRANSLATE_Y = 8;
// const DASHBOARD_RADIUS = 8;

// const headerStaticData = {
//   HeaderTitle: "DASHBOARD",
//   HeaderGoBack:"GO BACK",
//   HeaderAvatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
//   HeaderShowBadge:false,
//   HeaderProfileButton:"NAVIGATE PROFILE",
// }

export const COLORS = {
  deepNavy: '#031130',
  primaryBlue: '#185DF1',
  iceWhite: '#F3F7FE',
  white: '#FFFFFF',

  // Glass
  glassDark: 'rgba(3,17,48,0.55)',
  glassBlue: 'rgba(24,93,241,0.18)',
  glassIce: 'rgba(243,247,254,0.12)',
  glassWhite: 'rgba(243,247,254,0.16)',

  // Glass borders
  glassBorder: 'rgba(243,247,254,0.28)',
  glassBorderStrong: 'rgba(243,247,254,0.45)',

  // Text
  textPrimary: '#F3F7FE',
  textSecondary: 'rgba(243,247,254,0.68)',
  textMuted: 'rgba(243,247,254,0.48)',

  // Glow
  blueGlow: 'rgba(24,93,241,0.45)',
  blueGlowSoft: 'rgba(24,93,241,0.22)',
  iceGlow: 'rgba(243,247,254,0.20)',

  divider: 'rgba(243,247,254,0.12)',
};

// // ============================================================
// // TYPES
// // ============================================================

// interface SafeAreaInsets {
//   top: number;
//   bottom: number;
// }

// interface MenuItem {
//   id: string;
//   title: string;
//   icon: string;
//   route: string;
// }

// // ============================================================
// // MENU
// // ============================================================

// const MENU_ITEMS: MenuItem[] = [
//   {
//     id: 'home',
//     title: 'Home',
//     icon: 'home-outline',
//     route: 'Home',
//   },
//   {
//     id: 'payment',
//     title: 'My Payment',
//     icon: 'bag-handle-outline',
//     route: 'paymentScreen',
//   },
//   {
//     id: 'attendance',
//     title: 'Attendance',
//     icon: 'receipt-outline',
//     route: 'attendance',
//   },
//   {
//     id: 'master',
//     title: 'Master Clean',
//     icon: 'pricetag-outline',
//     route: 'masterclean',
//   },
//   {
//     id: 'wallet',
//     title: 'Wallet',
//     icon: 'wallet-outline',
//     route: 'Wallet',
//   },
//   {
//     id: 'favorites',
//     title: 'Favorites',
//     icon: 'star-outline',
//     route: 'Favorites',
//   },
//   {
//     id: 'faqs',
//     title: 'FAQs',
//     icon: 'help-circle-outline',
//     route: 'FAQs',
//   },
//   {
//     id: 'support',
//     title: 'Support',
//     icon: 'call-outline',
//     route: 'Support',
//   },
//   {
//     id: 'settings',
//     title: 'Setting',
//     icon: 'settings-outline',
//     route: 'Settings',
//   },
//   {
//     id: 'logout',
//     title: 'Logout',
//     icon: 'log-out-outline',
//     route: 'Logout',
//   },
// ];

// // ============================================================
// // MAIN NAVIGATION SCREEN
// // ============================================================
// const tabs: TabBarItem[] = [
//   {
//     key: 'dashboard',
//     label: 'Dashboard',
//     icon: <Ionicons name="grid-outline" size={22} color="#737373" />,
//     activeIcon: <Ionicons name="grid" size={22} color="#82E8A6" />,
//   },
//   {
//     key: 'users',
//     label: 'Users',
//     icon: <Ionicons name="people-outline" size={22} color="#737373" />,
//     activeIcon: <Ionicons name="people" size={22} color="#82E8A6" />,
//   },
//   {
//     key: 'projects',
//     label: 'Projects',
//     icon: <Ionicons name="folder-outline" size={22} color="#737373" />,
//     activeIcon: <Ionicons name="folder" size={22} color="#82E8A6" />,
//   },
//   {
//     key: 'more',
//     label: 'More',
//     icon: <Ionicons name="ellipsis-horizontal-outline" size={22} color="#737373" />,
//     activeIcon: <Ionicons name="ellipsis-horizontal" size={22} color="#82E8A6" />,
//   },
// ];

// const MainNavigationScreen: React.FC = () => {
  
//   const navigation = useNavigationEngine();

//   const insets = useSafeAreaInsets();

//   const { width, height } = useWindowDimensions();

//   const availableWidth = width;
//   const availableHeight = height - insets.top - insets.bottom;

//   console.log({
//     screenWidth: width,
//     screenHeight: height,
//     topInset: insets.top,
//     bottomInset: insets.bottom,
//     availableWidth,
//     availableHeight,
//   });

//   // ----------------------------------------------------------
//   // Sidebar state
//   // ----------------------------------------------------------

//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   // ----------------------------------------------------------
//   // Animation value
//   //
//   // 0 = normal dashboard
//   // 1 = dashboard moved like recent app
//   // ----------------------------------------------------------

//   const animation = useRef(new Animated.Value(0)).current;

//   // ==========================================================
//   // OPEN SIDEBAR
//   // ==========================================================

//   const openSidebar = () => {
//     setSidebarOpen(true);

//     Animated.timing(animation, {
//       toValue: 1,
//       duration: 350,
//       easing: Easing.out(Easing.cubic),
//       useNativeDriver: true,
//     }).start();
//   };

//   // ==========================================================
//   // CLOSE SIDEBAR
//   // ==========================================================

//   const closeSidebar = () => {
//     Animated.timing(animation, {
//       toValue: 0,
//       duration: 300,
//       easing: Easing.out(Easing.cubic),
//       useNativeDriver: true,
//     }).start(() => {
//       setSidebarOpen(false);
//     });
//   };

//   // ==========================================================
//   // DASHBOARD PRESS
//   // ==========================================================

//   const handleDashboardPress = () => {
//     if (!sidebarOpen) {
//       return;
//     }

//     closeSidebar();
//   };

//   // ==========================================================
//   // MENU PRESS
//   // ==========================================================

//   const handleMenuPress = async (item: MenuItem) => {
//     console.log('Selected:', item.title);
//     console.log('Route:', item.route);

//     try {

//       const result = await navigation.navigate('AuthStack', { screen: item.route, });

//       console.log('[LoginScreen] 4. PUSH RESULT:', result);
//     } catch (error) {
//       console.error('[LoginScreen] 4. PUSH ERROR:', error);
//     }
//     closeSidebar();
//   };

//   // ==========================================================
//   // ANIMATED VALUES
//   // ==========================================================

//   const dashboardTranslateX = animation.interpolate({
//     inputRange: [0, 0.7, 1],
//     outputRange: [0, DASHBOARD_TRANSLATE_X * 0.85, DASHBOARD_TRANSLATE_X],
//   });

//   const dashboardTranslateY = animation.interpolate({
//     inputRange: [0, 1],
//     outputRange: [0, DASHBOARD_TRANSLATE_Y],
//   });

//   const dashboardScale = animation.interpolate({
//     inputRange: [0, 1],
//     outputRange: [1, DASHBOARD_SCALE],
//   });

//   const dashboardRadius = animation.interpolate({
//     inputRange: [0, 1],
//     outputRange: [0, DASHBOARD_RADIUS],
//   });

//   const sidebarOpacity = animation.interpolate({
//     inputRange: [0, 0.2, 1],
//     outputRange: [0, 0.4, 1],
//   });

//   const sidebarTranslateX = animation.interpolate({
//     inputRange: [0, 1],
//     outputRange: [-SIDEBAR_WIDTH, 0],
//   });

//   const overlayOpacity = animation.interpolate({
//     inputRange: [0, 1],
//     outputRange: [0, 0.18],
//   });

//   // ==========================================================
//   // RENDER
//   // ==========================================================

//   return (
//       <View style={styles.root}>
//          <Screen edges={['top']} statusBarColor="transparent" statusBarStyle="light-content" backgroundColor={COLORS.deepNavy}> 
//         {/* ==================================================
//             SIDEBAR BACKGROUND
//             ================================================== */}

//         <View style={styles.sidebarBackground} />

//         {/* ==================================================
//             SIDEBAR
//             ================================================== */}

//         <Animated.View
//           pointerEvents={sidebarOpen ? 'auto' : 'none'}
//           style={[
//             styles.sidebarLayer,
//             {
//               width: SIDEBAR_WIDTH,
//               opacity: sidebarOpacity,
//               transform: [
//                 {
//                   translateX: sidebarTranslateX,
//                 },
//               ],
//             },
//           ]}
//         >
//           <Sidebar
//             insets={insets}
//             onClose={closeSidebar}
//             onMenuPress={handleMenuPress}
//           />
//         </Animated.View>

//         {/* ==================================================
//             DASHBOARD CARD
//             ================================================== */}

//         <Animated.View
//           style={[
//             styles.dashboardLayer,
//             {
//               top: 0,
//               transform: [
//                 {
//                   translateX: dashboardTranslateX,
//                 },
//                 {
//                   translateY: dashboardTranslateY,
//                 },
//                 {
//                   scale: dashboardScale,
//                 },
//               ],
//             },
//           ]}
//         >
//           <Animated.View
//             style={[
//               styles.dashboardCard,
//               {
//                 borderRadius: dashboardRadius,
//               },
//             ]}
//           >
//             <Dashboard insets={insets} onMenuPress={openSidebar} />
//           </Animated.View>

//           {/* =================================================
//               DASHBOARD CLICK AREA
//               ================================================= */}

//           {sidebarOpen && (
//             <Pressable
//               style={styles.dashboardTouchArea}
//               onPress={handleDashboardPress}
//             />
//           )}
//         </Animated.View>

//         {/* ==================================================
//             SUBTLE DARK EFFECT OVER DASHBOARD
//             ================================================== */}

//         {sidebarOpen && (
//           <Animated.View
//             pointerEvents="none"
//             style={[
//               styles.dashboardShade,
//               {
//                 opacity: overlayOpacity,
//               },
//             ]}
//           />
//         )}
//          </Screen>
//       </View>
//   );
// };

// // ============================================================
// // DASHBOARD
// // ============================================================

// interface DashboardProps {
//   insets: SafeAreaInsets;
//   onMenuPress: () => void;
// }

// const Dashboard: React.FC<DashboardProps> = ({ insets, onMenuPress }) => {
 
//   return (
// <Screen edges={['top']} statusBarStyle="dark-content" backgroundColor={COLORS.white}>
//     <View style={[styles.dashboard]}>
//       {/* <TabBarOverlay
//         tabs={tabs}
//         activeKey="dashboard"
//         onPress={tab => {
//           console.log('TAB:', tab.key);
//         }}
//       > */}

//       {/* =====================================================
//           HEADER
//           ===================================================== */}

    
//         {/* <Pressable style={styles.hamburger} onPress={onMenuPress}>
//           <Ionicons name="menu-outline" size={28} color={COLORS.deepNavy} />
//         </Pressable>

//         <Text style={styles.headerTitle}>Dashboard</Text>

//         <View style={styles.headerRight}>
//           <Ionicons
//             name="notifications-outline"
//             size={24}
//             color={COLORS.deepNavy}
//           />
//         </View> */}
      
//          {/* <Header
//                 title={headerStaticData.HeaderTitle}
//                 onBackPress={() => onMenuPress()}
//                 avatarSource={headerStaticData.HeaderAvatar}
//                 showBadge={headerStaticData.HeaderShowBadge}
//                 onProfilePress={() => console.log(headerStaticData.HeaderProfileButton)}
//               /> */}

          
//             {/* <View style={styles.headerss}>
//                            <Image
//                              source={{ uri: 'https://i.pravatar.cc/100?img=9' }}
//                              style={styles.profileAvatar}
//                            />
//                            <View style={styles.headerRightss}>
//                              <TouchableOpacity style={styles.iconButton}>
//                                <SearchIcon size={20} color="#333" />
//                              </TouchableOpacity>
//                              <TouchableOpacity style={styles.iconButton}>
//                                <MenuIcon size={20} color="#333" />
//                              </TouchableOpacity>
//                            </View>
//                          </View> */}
    
//     {/* <BankDashboardScreen  /> */}
//     {/* <BurgerDetailScreen /> */}
//     {/* <GenreOnboardingScreen /> */}
//     {/* <StorageTestScreen /> */}
// {/* <StorageTestRoute storageEngine={new StorageEngine} /> */}
// <DesignLabScreen />
//       {/* =====================================================
//           CONTENT
//           ===================================================== */}
//       {/* 
//       <View style={styles.dashboardContent}>
//         <Text style={styles.welcome}>Welcome back!</Text>
//         <Text style={styles.dashboardTitle}>Product Dashboard</Text> */}

//         {/* =================================================
//             CARDS
//             ================================================= */}

//         {/* <View style={styles.cardRow}>
//           <View style={styles.statCard}>
//             <TouchableOpacity
//               activeOpacity={0.7}
//               onPress={onMenuPress}
//               hitSlop={{
//                 top: 10,
//                 bottom: 10,
//                 left: 10,
//                 right: 10,
//               }}
//             >
//               <View style={styles.statIcon}>
//                 <Ionicons
//                   name="cube-outline"
//                   size={23}
//                   color={COLORS.primaryBlue}
//                 />
//               </View>
//             </TouchableOpacity>

//             <Text style={styles.statLabel}>Products</Text>

//             <Text style={styles.statValue}>120</Text>

//             <Text style={styles.statSub}>Available</Text>
//           </View>

//           <View style={styles.statCard}>
//             <View style={styles.statIcon}>
//               <Ionicons
//                 name="receipt-outline"
//                 size={23}
//                 color={COLORS.primaryBlue}
//               />
//             </View>

//             <Text style={styles.statLabel}>Orders</Text>

//             <Text style={styles.statValue}>25</Text>

//             <Text style={styles.statSub}>Today</Text>
//           </View>
//         </View> */}

//         {/* =================================================
//             PRODUCT LIST
//             ================================================= */}

//         {/* <View style={styles.productsCard}>
//           <Text style={styles.productsTitle}>Recent Products</Text>

//           <ProductRow icon="water-outline" name="Milk Packet" price="₹50" />

//           <ProductRow icon="basket-outline" name="Dairy Product" price="₹80" />

//           <ProductRow icon="cube-outline" name="Other Product" price="₹120" />
//         </View>
//       </View> */}
//       {/* </TabBarOverlay> */}
//     </View>
//        </Screen>
//   );
// };

// // ============================================================
// // PRODUCT ROW
// // ============================================================

// interface ProductRowProps {
//   icon: string;
//   name: string;
//   price: string;
// }

// const ProductRow: React.FC<ProductRowProps> = ({ icon, name, price }) => {
//   return (
//     <View style={styles.productRow}>
//       <View style={styles.productIcon}>
//         <Ionicons name={icon} size={22} color={COLORS.primaryBlue} />
//       </View>

//       <View style={styles.productInfo}>
//         <Text style={styles.productName}>{name}</Text>

//         <Text style={styles.productDescription}>Available product</Text>
//       </View>

//       <Text style={styles.productPrice}>{price}</Text>
//     </View>
 
//   );
// };

// // ============================================================
// // SIDEBAR
// // ============================================================

// interface SidebarProps {
//   insets: SafeAreaInsets;
//   onClose: () => void;
//   onMenuPress: (item: MenuItem) => void;
// }

// const Sidebar: React.FC<SidebarProps> = ({
//   insets,
//   onClose,
//   onMenuPress,
// }) => {
//   return (
//     <View style={[styles.sidebar, { paddingTop: insets.top + 10 }]}>
//       {/* =====================================================
//           CLOSE
//           ===================================================== */}

//       <Pressable style={styles.closeButton} onPress={onClose}>
//         <Text style={styles.closeText}>×</Text>
//       </Pressable>

//       {/* =====================================================
//           PROFILE
//           ===================================================== */}

//       <View style={styles.profile}>
//         <View style={styles.avatar}>
//           <Ionicons name="person" size={23} color={COLORS.primaryBlue} />
//         </View>

//         <View style={styles.profileDetails}>
//           <Text style={styles.hello}>Hello,</Text>

//           <Text style={styles.username}>Justin</Text>
//         </View>
//       </View>

//       {/* =====================================================
//           MENU
//           ===================================================== */}

//       <View style={styles.menu}>
//         {MENU_ITEMS.map((item) => (
//           <Pressable
//             key={item.id}
//             style={({ pressed }) => [
//               styles.menuItem,
//               pressed && styles.menuItemPressed,
//             ]}
//             onPress={() => onMenuPress(item)}
//           >
//             <View style={styles.menuIcon}>
//               <Ionicons
//                 name={item.icon}
//                 size={16}
//                 color={COLORS.textPrimary}
//               />
//             </View>

//             <Text style={styles.menuText}>{item.title}</Text>
//           </Pressable>
//         ))}
//       </View>
//     </View>
//   );
// };

// // ============================================================
// // STYLES
// // ============================================================

// const styles = StyleSheet.create({
//   // ==========================================================
//   // ROOT
//   // ==========================================================
//   safeArea: {
//     flex: 1,
//     backgroundColor: COLORS.blueGlowSoft,
 
//   },
//   root: {
//     flex: 1,
//     position: 'relative',
//     backgroundColor: COLORS.blueGlowSoft,
//     overflow: 'hidden',
//   },

//   // ==========================================================
//   // SIDEBAR BACKGROUND
//   // ==========================================================

//   sidebarBackground: {
//     ...StyleSheet.absoluteFill,
//     backgroundColor: COLORS.deepNavy,
//   },

//   // ==========================================================
//   // SIDEBAR LAYER
//   // ==========================================================

//   sidebarLayer: {
//     position: 'absolute',
//     left: 0,
//     top: 0,
//     bottom: 0,
//     zIndex: 10,
//     elevation: 10,
//   },

//   // ==========================================================
//   // SIDEBAR
//   // ==========================================================

//   sidebar: {
//     flex: 1,
//     backgroundColor: 'transparent',
//     borderTopRightRadius: 16,
//     borderBottomRightRadius: 16,
//     overflow: 'hidden',
    
//   },

//   closeButton: {
//     position: 'absolute',
//     top: 44,
//     left: 20,
//     width: 30,
//     height: 30,
//     alignItems: 'center',
//     justifyContent: 'center',
//     zIndex: 50,
//     borderRadius: 15,
//     backgroundColor: COLORS.glassIce,
//   },

//   closeText: {
//     fontSize: 27,
//     fontWeight: '300',
//     color: COLORS.textPrimary,
//     lineHeight: 28,
//   },

//   // ==========================================================
//   // PROFILE
//   // ==========================================================

//   profile: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 50,
//     paddingHorizontal: 15,
//     marginBottom: 27,
//   },

//   avatar: {
//     width: 38,
//     height: 38,
//     borderRadius: 19,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: COLORS.iceWhite,
//   },

//   profileDetails: {
//     marginLeft: 10,
//   },

//   hello: {
//     fontSize: 9,
//     color: COLORS.textMuted,
//   },

//   username: {
//     marginTop: 1,
//     fontSize: 16,
//     fontWeight: '700',
//     color: COLORS.textPrimary,
//   },

//   // ==========================================================
//   // MENU
//   // ==========================================================

//   menu: {
//     paddingHorizontal: 10,
//   },

//   menuItem: {
//     minHeight: 34,
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderRadius: 8,
//     paddingHorizontal: 6,
//     marginBottom: 2,
//   },

//   menuItemPressed: {
//     backgroundColor: COLORS.glassIce,
//   },

//   menuIcon: {
//     width: 30,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   menuText: {
//     fontSize: 11,
//     fontWeight: '500',
//     color: COLORS.textPrimary,
//   },

//   // ==========================================================
//   // DASHBOARD LAYER
//   // ==========================================================

//   dashboardLayer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     zIndex: 10,
//     elevation: 10,
    
//   },

//   dashboardCard: {
//     flex: 1,
//     overflow: 'hidden',
//     backgroundColor: COLORS.iceWhite,
//     elevation: 15,
//     shadowColor: COLORS.deepNavy,
//     shadowOffset: {
//       width: -3,
//       height: 3,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 12,
    
//   },

//   // ==========================================================
//   // DASHBOARD TOUCH AREA
//   // ==========================================================

//   dashboardTouchArea: {
//     ...StyleSheet.absoluteFill,
//     backgroundColor: 'transparent',
//     zIndex: 100,
//   },

//   // ==========================================================
//   // DASHBOARD SHADE
//   // ==========================================================

//   dashboardShade: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: COLORS.deepNavy,
//     zIndex: 30,
//     pointerEvents: 'none',
//   },

//   // ==========================================================
//   // DASHBOARD
//   // ==========================================================

//   dashboard: {
//     flex: 1,
//     backgroundColor: COLORS.white,
//     width:"100%"
//   },

//   // ==========================================================
//   // HEADER
//   // ==========================================================

//   header: {
//     height: 64,
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     backgroundColor: COLORS.white,
//     borderBottomWidth: 1,
//     borderBottomColor: COLORS.glassBorder,
//   },

//   hamburger: {
//     width: 42,
//     height: 42,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: 21,
//     backgroundColor: COLORS.glassIce,
//   },

//   headerTitle: {
//     flex: 1,
//     marginLeft: 8,
//     fontSize: 19,
//     fontWeight: '700',
//     color: COLORS.deepNavy,
//   },

//   headerRight: {
//     width: 42,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   // ==========================================================
//   // DASHBOARD CONTENT
//   // ==========================================================

//   dashboardContent: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 24,
//   },

//   welcome: {
//     fontSize: 13,
//     color: COLORS.textMuted,
//   },

//   dashboardTitle: {
//     marginTop: 5,
//     fontSize: 25,
//     fontWeight: '700',
//     color: COLORS.deepNavy,
//   },

//   // ==========================================================
//   // STAT CARDS
//   // ==========================================================

//   cardRow: {
//     flexDirection: 'row',
//     gap: 12,
//     marginTop: 23,
//   },

//   statCard: {
//     flex: 1,
//     minHeight: 145,
//     padding: 16,
//     borderRadius: 18,
//     backgroundColor: COLORS.white,
//     elevation: 2,
//     borderWidth: 1,
//     borderColor: COLORS.glassBorder,
//   },

//   statIcon: {
//     width: 42,
//     height: 42,
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: COLORS.glassBlue,
//   },

//   statLabel: {
//     marginTop: 11,
//     fontSize: 12,
//     color: COLORS.textMuted,
//   },

//   statValue: {
//     marginTop: 3,
//     fontSize: 27,
//     fontWeight: '800',
//     color: COLORS.deepNavy,
//   },

//   statSub: {
//     marginTop: 2,
//     fontSize: 11,
//     color: COLORS.textSecondary,
//   },

//   // ==========================================================
//   // PRODUCTS
//   // ==========================================================

//   productsCard: {
//     marginTop: 18,
//     padding: 18,
//     borderRadius: 18,
//     backgroundColor: COLORS.white,
//     elevation: 2,
//     borderWidth: 1,
//     borderColor: COLORS.glassBorder,
//   },

//   productsTitle: {
//     fontSize: 17,
//     fontWeight: '700',
//     color: COLORS.deepNavy,
//     marginBottom: 5,
//   },

//   productRow: {
//     minHeight: 67,
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: COLORS.divider,
//   },

//   productIcon: {
//     width: 44,
//     height: 44,
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: COLORS.glassBlue,
//   },

//   productInfo: {
//     flex: 1,
//     marginLeft: 12,
//   },

//   productName: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: COLORS.deepNavy,
//   },

//   productDescription: {
//     marginTop: 3,
//     fontSize: 11,
//     color: COLORS.textMuted,
//   },

//   productPrice: {
//     fontSize: 14,
//     fontWeight: '700',
//     color: COLORS.primaryBlue,
//   },

//    headerss: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     padding:10,
//     backgroundColor:'transparent'
//   },
  
//  headerRightss: {
//     flexDirection: 'row',
//     gap:12
//   },
//    profileAvatar: {
//     width: 32,
//     height: 32,
//     borderRadius: 21,
//   },

//    iconButton: {
//     width: 30,
//     height: 30,
//     borderRadius: 15,
//     backgroundColor: '#FFFFFF',
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },

// });

// export default MainNavigationScreen;

const MainNavigationScreen: React.FC = () => {
const [menuVisible, setMenuVisible] = useState(true);

  return(
    <>
    <SafeAreaView style={styles.container} edges={["top"]}>

    {/* <StorageTestRoute storageEngine={new StorageEngine} /> */}
     {/* <DesignLabScreen /> */}
     <StaticTabBarPreview />
     {/* <NikeProductScreen /> */}
     {/* <ConfirmationScreen /> */}
     {/* <View style={styles.container}>
        <MenuScreen
          backgroundSource={require('./design-lab/sunset.jpeg')}
          visible={menuVisible}
          onMenuPress={(id) => {
            console.log('Selected menu:', id);
          }}
          onSearchPress={() => {
            console.log('Search pressed');
          }}
          onAnimationComplete={(visible) => {
            console.log(
              visible ? 'Menu opened' : 'Menu closed'
            );
          }}
        />

        <Pressable
          style={styles.toggleButton}
          onPress={() => {
            setMenuVisible((previous) => !previous);
          }}
        >
          <Text style={styles.buttonText}>
            {menuVisible ? 'CLOSE MENU' : 'OPEN MENU'}
          </Text>
        </Pressable>
      </View> */}
     </SafeAreaView>
    </>
  )
}


export default MainNavigationScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  toggleButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: '#171717',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
    zIndex: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
});

