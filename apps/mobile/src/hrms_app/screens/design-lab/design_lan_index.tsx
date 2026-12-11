import React, { useState, useCallback, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
 
  Platform,
  Alert,
  ListRenderItemInfo,
} from 'react-native';

import  {SafeAreaView,} from 'react-native-safe-area-context'

import ProfileCardScreen from './ProfileCard';
import MasterCleanScreen from './MasterCleanScreen';
import GetStartedScreen from '../GetStartScreen';
import LogoIcon from './Logo';
import NStreakScreen from './NStreakScreen';
import InspoBoardScreen from '../auth/InspoData';
import InspoBoardScreen2 from '../auth/InspoData2';
import PaymentsScreen from '../auth/PaymentScreen';
import AttendanceScreen from '../auth/AttendanceScreen';
import AttedanceList from '../auth/AttedanceList';
import UsersScreen from './UsersScreen';
import { useCustomTabBarHeight } from '../../../platform/shared/components/navigation/TabBar';
import { useScrollTabBars } from '../../../platform/shared/hooks/useScrollTabBar';
import LeaveHome from '../leave-time-off-components/LeaveHome';
import IntroAnimation from './intro';
import ChelseaChatScreen from './ChelseaChatScreen';
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';
import DashboardScreen4 from './DashboardScreen4';
import { useStateEngine } from '../../../platform/phase_2_Core_Platform_Services/state/react/useStateEngine';
import DashboardScreen3 from './DashboardScreen3';
import EmployeeCelebrationsScreen from './EmployeeCelebrationsScreen';
import NotificationTestScreen from './NotificationTestScreen';
import LocalNotificationTestScreen from './LocalNotificationTestScreen';
import DownloadNotificationTestScreen from './DownloadNotificationTestScreen';
import NotificationManager from './NotificationManager';
import EmployeeWelcomeHeader from './EmployeeWelcomeHeader';
import LocationTestScreen from './LocationTestScreen';
// import LocationTestScreen from './LocationTestScreen';

interface ScreenItem {
  id: string;
  name: string;
  Component: React.ComponentType;
}

// 🌐 Your source data array — could have 2 or 20,000 items from state, props, or API!
const SCREENS_DATA: ScreenItem[] = [
  { id: 'logo', name: 'Logo Icon', Component: LogoIcon },
  { id: 'masterClean', name: 'Master Clean Screen', Component: MasterCleanScreen },
  { id: 'getStarted', name: 'Get Started Screen', Component: GetStartedScreen },
  { id: 'profileCard', name: 'Profile Card Screen', Component: ProfileCardScreen },
  { id: 'nStreak', name: 'N-Streak Screen', Component: NStreakScreen },
  { id: 'Canva Board', name: 'InspoBoard Screen', Component: InspoBoardScreen },
  { id: 'Canva Board 2', name: 'InspoBoard 2 Screen', Component: InspoBoardScreen2 },
  { id: 'payments', name: 'Payments Screen', Component: PaymentsScreen },
  { id: 'attendance', name: 'Attendance Screen', Component: AttendanceScreen },
  { id: 'AttedanceList', name: 'AttedanceList Screen', Component: AttedanceList },
  { id: 'Users', name: 'Users Screen', Component: UsersScreen },
  { id: 'leaves2', name: 'Leave Screen', Component: LeaveHome },
  { id: 'animation', name: 'Animation', Component: IntroAnimation },
 { id: 'ChatScreen', name: 'Chelsea Chat Screen', Component: ChelseaChatScreen },
 { id: 'DashboardScreen4', name: 'Dashboard Screen', Component: DashboardScreen3 },
 { id: 'EmployeeCelebrationsScreen', name: 'EmployeeCelebrations Screen', Component: EmployeeCelebrationsScreen },
 { id: 'NotificationTestScreen', name: 'NotificationTest Screen', Component: NotificationTestScreen },
 { id: 'LocalNotificationService', name: 'LocalNotification Screen', Component: LocalNotificationTestScreen },
 { id: 'DownloadNotificationTestScreen', name: 'DownloadNotificationTest Screen', Component: DownloadNotificationTestScreen },
 { id: 'NotificationManager', name: 'NotificationManager Screen', Component: NotificationManager },
 { id: 'LocationTestScreen', name: 'LocationTestScreen Screen', Component: LocationTestScreen },
 { id: 'EmployeeWelcomeHeader', name: 'EmployeeWelcome Screen', Component: EmployeeWelcomeHeader },




  { id: 'logo1', name: 'Logo Icon', Component: LogoIcon },
  { id: 'masterClean1', name: 'Master Clean Screen', Component: MasterCleanScreen },
  { id: 'getStarted1', name: 'Get Started Screen', Component: GetStartedScreen },
  { id: 'profileCard1', name: 'Profile Card Screen', Component: ProfileCardScreen },
  { id: 'nStreak1', name: 'N-Streak Screen', Component: NStreakScreen },
  { id: 'Canva Board1', name: 'InspoBoard Screen', Component: InspoBoardScreen },
  { id: 'Canva Board 21', name: 'InspoBoard 2 Screen', Component: InspoBoardScreen2 },
  { id: 'payments1', name: 'Payments Screen', Component: PaymentsScreen },
  { id: 'attendance1', name: 'Attendance Screen', Component: AttendanceScreen },
  { id: 'AttedanceList1', name: 'AttedanceList Screen', Component: AttedanceList },
  { id: 'Users1', name: 'Users Screen', Component: UsersScreen },

  { id: 'logo2', name: 'Logo Icon', Component: LogoIcon },
  { id: 'masterClean2', name: 'Master Clean Screen', Component: MasterCleanScreen },
  { id: 'getStarted2', name: 'Get Started Screen', Component: GetStartedScreen },
  { id: 'profileCard2', name: 'Profile Card Screen', Component: ProfileCardScreen },
  { id: 'nStreak2', name: 'N-Streak Screen', Component: NStreakScreen },
  { id: 'Canva Board2', name: 'InspoBoard Screen', Component: InspoBoardScreen },
  { id: 'Canva Board 22', name: 'InspoBoard 2 Screen', Component: InspoBoardScreen2 },
  { id: 'payments2', name: 'Payments Screen', Component: PaymentsScreen },
  { id: 'attendance2', name: 'Attendance Screen', Component: AttendanceScreen },
  { id: 'AttedanceList2', name: 'AttedanceList Screen', Component: AttedanceList },
  { id: 'Users2', name: 'Users Screen', Component: UsersScreen },
  { id: 'leaves', name: 'Leave Screen', Component: LeaveHome },
  { id: 'Users3', name: 'Users Screen', Component: UsersScreen },
];

const DesignLabScreen = ({ dataList = SCREENS_DATA }: { dataList?: ScreenItem[] }) => {
  const { scrollProps, isTabBarVisible } = useScrollTabBars();
  
  const navigation = useNavigationEngine();
  const isOpeningChat = useRef(false);
  
  // 🛡️ Always use static padding offset (e.g., 86px for Gesture / 110px for 3-Button)
  const dynamicTabBarPadding = useCustomTabBarHeight(isTabBarVisible);

  const [selectedScreenId, setSelectedScreenId] = useState<string | null>(null);

  const activeItem = dataList.find((item) => item.id === selectedScreenId);

  // Card press handler
  const handleCardPress = useCallback((item: ScreenItem, index: number) => {
    if (item.id !== 'ChatScreen') {
      setSelectedScreenId(item.id);
      return;
    }

    if (isOpeningChat.current) return;

    isOpeningChat.current = true;
    navigation.navigate('ChatScreen')
      .then((result) => {
        if (!result.success) {
          console.warn(
            `[DesignLabScreen] Could not open ChatScreen: ${result.reason ?? 'navigation was blocked'}`,
          );
        }
      })
      .catch((error: unknown) => {
        console.warn('[DesignLabScreen] Could not open ChatScreen.', error);
      })
      .finally(() => {
        isOpeningChat.current = false;
      });

    if (index === dataList.length - 1) {
      Alert.alert(
        "End of List Reached!",
        `You selected item ${index + 1} of ${dataList.length}: ${item.name}`,
        [{ text: "OK" }]
      );
    }
  }, [dataList, navigation]);

  // Memoized item renderer for optimal 60 FPS scrolling
  const renderItem = useCallback(({ item, index }: ListRenderItemInfo<ScreenItem>) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => handleCardPress(item, index)}
    >
      <Text style={styles.cardText}>{index + 1}. {item.name}</Text>
      <Text style={styles.arrow}>{'›'}</Text>
    </TouchableOpacity>
  ), [handleCardPress]);

  const keyExtractor = useCallback((item: ScreenItem) => item.id, []);

  // 1️⃣ ACTIVE CHILD PREVIEW SCREEN (Isolated from parent scroll props)
  if (activeItem) {
    const ActiveComponent = activeItem.Component;

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => setSelectedScreenId(null)}
            activeOpacity={0.7}
          >
            <Text style={styles.backButtonText}>← Back to Design List</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.screenContainer}>
          <ActiveComponent />
        </View>
      </View>
    );
  }

  // 2️⃣ DYNAMIC VIRTUALIZED LIST (Handles 2 or 20,000 items automatically)
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Design Lab</Text>
        <Text style={styles.subtitle}>Select a component to preview ({dataList.length} items)</Text>
      </View>
      
      <FlatList
        data={dataList}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.listContainer, 
          { paddingBottom: dynamicTabBarPadding } // Reserved static bottom space
        ]}
        {...scrollProps}

        // 🎯 Universal Virtualization Config (Works for any dynamic array size)
        initialNumToRender={8}        // Load first 8 items instantly
        maxToRenderPerBatch={8}      // Render in small batches during fast scrolls
        windowSize={5}                // Keep only ~5 screen lengths in memory
        removeClippedSubviews={true}  // Instantly detach off-screen native views
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  titleContainer: {
    padding: 20,  
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#393434',
    marginTop: 4,
  },
  listContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: 'transparent',
    padding: 18,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    height: 60,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: Platform.select({ ios: 0.1, android: 0.1, default: 0.1 }),
    shadowRadius: 2,
  
  },
  cardText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d2d2d',
  },
  arrow: {
    fontSize: 22,
    color: '#2d2d2d',
    fontWeight: '300',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'transparent',
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
    zIndex: 10,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'transparent',
    borderRadius: 6,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2d2d2d',
  },
  screenContainer: {
    flex: 1,
  },
});

export default DesignLabScreen;
