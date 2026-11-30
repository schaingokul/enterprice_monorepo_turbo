import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,

  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';

const HomeScreen: React.FC = () => {
const navigation = useNavigationEngine();
    const handleSignUp = async () => {
  console.log('========== PUSH TEST ==========');
  console.log('[LoginScreen] 1. Button clicked');
  console.log('[LoginScreen] 2. navigation object:', navigation);
  console.log('[LoginScreen] 3. push function:', navigation.push);

  try {
      const result = await navigation.navigate('AuthStack', {
  screen: 'projectdetail',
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

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
         <StatusBar
    translucent
    backgroundColor="transparent"
    barStyle="dark-content"
  />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/100?img=12' }}
              style={styles.avatar}
            />
            <Text style={styles.userName}>Esther Howard</Text>
          </View>
          <View style={styles.headerIcons}>
            <TouchableOpacity activeOpacity={0.8}
                onPress={handleSignUp} style={styles.iconButton}>
              <Text style={styles.iconText}>🔔</Text>
              <View style={styles.badge} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Text style={styles.iconText}>🔍</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero Card */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            Mastering projects with{'\n'}management
          </Text>
          <View style={styles.timerCard}>
            <View>
              <Text style={styles.timerText}>7h 34 m</Text>
              <Text style={styles.timerSubtext}>Your task almost done</Text>
            </View>
            <View style={styles.clockContainer}>
              <Text style={styles.clockIcon}>⏰</Text>
            </View>
          </View>
        </View>

        {/* Section Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your task</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {/* Task Card 1 */}
        <View style={[styles.taskCard, { backgroundColor: '#D8ECE6' }]}>
          <View style={styles.taskHeader}>
            <View style={styles.taskTitleRow}>
              <View style={styles.taskIconContainer}>
                <Text style={styles.taskIcon}>💼</Text>
              </View>
              <Text style={styles.taskTitle}>Website Design</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editText}>✏️</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tagRow}>
            <Text style={styles.statusText}>⏱️ Ongoing</Text>
            <View style={styles.priorityBadge}>
              <Text style={styles.priorityText}>🚩 High</Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: '65%' }]} />
          </View>

          <View style={styles.taskFooter}>
            <View style={styles.avatarGroup}>
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=5' }}
                style={[styles.memberAvatar, { zIndex: 3 }]}
              />
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=9' }}
                style={[styles.memberAvatar, styles.overlapAvatar, { zIndex: 2 }]}
              />
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=15' }}
                style={[styles.memberAvatar, styles.overlapAvatar, { zIndex: 1 }]}
              />
              <Text style={styles.extraMembers}>+3</Text>
            </View>

            <View style={styles.taskMetaRow}>
              <TouchableOpacity style={styles.dateChip}>
                <Text style={styles.dateText}>📅 12 January ∨</Text>
              </TouchableOpacity>
              <View style={styles.commentChip}>
                <Text style={styles.commentText}>💬 03</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Task Card 2 */}
        <View style={[styles.taskCard, { backgroundColor: '#EBE6FA' }]}>
          <View style={styles.taskHeader}>
            <View style={styles.taskTitleRow}>
              <View style={styles.taskIconContainer}>
                <Text style={styles.taskIcon}>💼</Text>
              </View>
              <Text style={styles.taskTitle}>Website Design</Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editText}>✏️</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tagRow}>
            <Text style={styles.statusText}>⏱️ Ongoing</Text>
            <View style={styles.priorityBadge}>
              <Text style={styles.priorityText}>🚩 High</Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressBarBackground}>
            <View style={[styles.progressBarFill, { width: '75%', backgroundColor: '#8E7CFF' }]} />
          </View>

          <View style={styles.taskFooter}>
            <View style={styles.avatarGroup}>
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=8' }}
                style={[styles.memberAvatar, { zIndex: 3 }]}
              />
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=20' }}
                style={[styles.memberAvatar, styles.overlapAvatar, { zIndex: 2 }]}
              />
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=33' }}
                style={[styles.memberAvatar, styles.overlapAvatar, { zIndex: 1 }]}
              />
            </View>

            <View style={styles.taskMetaRow}>
              <View style={styles.commentChip}>
                <Text style={styles.commentText}>💬 05</Text>
              </View>
            </View>
          </View>
        </View>

      </ScrollView>

      {/* Floating Bottom Navigation */}
      <View style={styles.bottomNavWrapper}>
        <View style={styles.bottomNav}>
          <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
            <Text style={styles.navIconActive}>🏠</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📅</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📈</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>👤</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addIcon}>+</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1D1E',
    marginLeft: 12,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  iconText: {
    fontSize: 16,
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF3B30',
  },
  heroCard: {
    backgroundColor: '#E0D2FE',
    borderRadius: 24,
    padding: 20,
    marginTop: 10,
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1D1E',
    lineHeight: 28,
    marginBottom: 16,
  },
  timerCard: {
    backgroundColor: '#1E1E22',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timerText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  timerSubtext: {
    fontSize: 12,
    color: '#9A9A9A',
    marginTop: 4,
  },
  clockContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFA500',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clockIcon: {
    fontSize: 26,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1D1E',
  },
  seeAllText: {
    fontSize: 14,
    color: '#6C757D',
  },
  taskCard: {
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  taskIcon: {
    fontSize: 14,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1D1E',
  },
  editButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF80',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editText: {
    fontSize: 12,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 16,
  },
  statusText: {
    fontSize: 13,
    color: '#6C757D',
    marginRight: 12,
  },
  priorityBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1D1E',
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#FFFFFF80',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#50C878',
    borderRadius: 4,
  },
  taskFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatarGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  overlapAvatar: {
    marginLeft: -10,
  },
  extraMembers: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6C757D',
    marginLeft: 6,
  },
  taskMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1D1E',
  },
  commentChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  commentText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A1D1E',
  },
  bottomNavWrapper: {
    position: 'absolute',
    bottom: 25,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#1E1E22',
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 10,
  },
  navItem: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  activeNavItem: {
    backgroundColor: '#323238',
  },
  navIcon: {
    fontSize: 18,
    opacity: 0.6,
  },
  navIconActive: {
    fontSize: 18,
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1E1E22',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    lineHeight: 26,
  },
});