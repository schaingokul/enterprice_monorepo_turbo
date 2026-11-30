import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';

interface Task {
  id: string;
  title: string;
  category: string;
  priority: 'High' | 'Low' | 'Medium';
  completed: boolean;
}

const TASKS: Task[] = [
  { id: '1', title: 'Design system', category: 'Charty App', priority: 'High', completed: true },
  { id: '2', title: 'Landing Page', category: 'Charty App', priority: 'High', completed: true },
  { id: '3', title: 'Pricing Page', category: 'Charty App', priority: 'Low', completed: true },
  { id: '4', title: 'Copywriting', category: 'Charty App', priority: 'High', completed: true },
];

export const ProjectDetailsScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Goals' | 'Chat'>('Goals');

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
  
  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar
    translucent
    backgroundColor="transparent"
    barStyle="dark-content"
  />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top Header Card */}
        <View style={styles.headerCard}>
          {/* Subtle Grid Accent Mock */}
          <View style={styles.gridOverlay}>
            <View style={styles.gridBox} />
            <View style={[styles.gridBox, styles.gridBoxHighlighted]} />
          </View>

          <View style={styles.iconBadgeContainer}>
            <View style={styles.appIconBadge}>
              <Text style={styles.appIconText}>T</Text>
            </View>
          </View>

          <Text style={styles.headerTitle}>Website Design</Text>

          <View style={styles.creatorRow}>
            <Text style={styles.createdByText}>Created by</Text>
            <Image
              source={{ uri: 'https://i.pravatar.cc/100?img=12' }}
              style={styles.creatorAvatar}
            />
            <Text style={styles.creatorName}>Agnes Nielsen</Text>
          </View>

          <TouchableOpacity activeOpacity={0.8}
                onPress={handleSignUp} style={styles.editButton}>
            <Text style={styles.editIcon}>✏️</Text>
          </TouchableOpacity>
        </View>

        {/* Info Grid (Deadline & People) */}
        <View style={styles.infoRow}>
          {/* Deadline Card */}
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Deadline</Text>
            <View style={styles.calendarIconWrapper}>
              <Text style={styles.calendarIcon}>📅</Text>
            </View>
            <Text style={styles.infoValue}>6 August</Text>
          </View>

          {/* People Card */}
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>People</Text>
            <View style={styles.avatarOverlapContainer}>
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=33' }}
                style={[styles.stackedAvatar, styles.avatar1]}
              />
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=60' }}
                style={[styles.stackedAvatar, styles.avatarMain]}
              />
              <Image
                source={{ uri: 'https://i.pravatar.cc/100?img=47' }}
                style={[styles.stackedAvatar, styles.avatar3]}
              />
            </View>
          </View>
        </View>

        {/* Tasks Section Card */}
        <View style={styles.tasksContainer}>
          {/* Custom Switcher/Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'Goals' && styles.activeTabButton]}
              onPress={() => setActiveTab('Goals')}
            >
              <Text style={[styles.tabText, activeTab === 'Goals' && styles.activeTabText]}>
                Goals
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'Chat' && styles.activeTabButton]}
              onPress={() => setActiveTab('Chat')}
            >
              <Text style={[styles.tabText, activeTab === 'Chat' && styles.activeTabText]}>
                Chat
              </Text>
            </TouchableOpacity>
          </View>

          {/* Task List Items */}
          <View style={styles.taskList}>
            {TASKS.map((item) => (
              <View key={item.id} style={styles.taskCard}>
                <View style={styles.checkIconWrapper}>
                  <Text style={styles.checkMark}>✓</Text>
                </View>

                <View style={styles.taskDetails}>
                  <Text style={styles.taskTitle}>{item.title}</Text>
                  <Text style={styles.taskCategory}>{item.category}</Text>
                </View>

                <View
                  style={[
                    styles.priorityBadge,
                    item.priority === 'High' ? styles.priorityHigh : styles.priorityLow,
                  ]}
                >
                  <Text style={styles.flagIcon}>🚩</Text>
                  <Text
                    style={[
                      styles.priorityText,
                      item.priority === 'High' ? styles.priorityHighText : styles.priorityLowText,
                    ]}
                  >
                    {item.priority}
                  </Text>
                </View>

                <TouchableOpacity style={styles.moreButton}>
                  <Text style={styles.moreDots}>⋮</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FB',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },

  /* Header Section */
  headerCard: {
    backgroundColor: '#E7D9FF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  gridOverlay: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
  },
  gridBox: {
    width: 32,
    height: 32,
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  gridBoxHighlighted: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  iconBadgeContainer: {
    marginBottom: 16,
  },
  appIconBadge: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  appIconText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A233B',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1D1E',
    marginBottom: 16,
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  createdByText: {
    fontSize: 13,
    color: '#7D848F',
    marginRight: 8,
  },
  creatorAvatar: {
    width: 26,
    height: 26,
    borderRadius: 13,
    marginRight: 6,
  },
  creatorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1D1E',
  },
  editButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIcon: {
    fontSize: 14,
  },

  /* Deadline & People Row */
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  infoCard: {
    flex: 0.48,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 13,
    color: '#8A92A6',
    fontWeight: '500',
    marginBottom: 12,
  },
  calendarIconWrapper: {
    marginBottom: 10,
  },
  calendarIcon: {
    fontSize: 28,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1D1E',
  },
  avatarOverlapContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    width: '100%',
  },
  stackedAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    position: 'absolute',
  },
  avatar1: {
    left: '15%',
    zIndex: 1,
  },
  avatarMain: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#FFC8C8',
    zIndex: 3,
  },
  avatar3: {
    right: '15%',
    zIndex: 2,
  },

  /* Tasks Section */
  tasksContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 12,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F4F6FB',
    borderRadius: 20,
    padding: 4,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 16,
    alignItems: 'center',
  },
  activeTabButton: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8A92A6',
  },
  activeTabText: {
    color: '#1A1D1E',
  },
  taskList: {
    gap: 10,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    padding: 12,
  },
  checkIconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E2F3ED',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkMark: {
    color: '#3BB286',
    fontSize: 14,
    fontWeight: 'bold',
  },
  taskDetails: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1D1E',
    marginBottom: 2,
  },
  taskCategory: {
    fontSize: 12,
    color: '#8A92A6',
  },
  priorityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
  },
  priorityHigh: {
    backgroundColor: '#E7D9FF',
  },
  priorityLow: {
    backgroundColor: '#D1F2EB',
  },
  flagIcon: {
    fontSize: 10,
    marginRight: 4,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  priorityHighText: {
    color: '#6B3BB2',
  },
  priorityLowText: {
    color: '#2B7B6A',
  },
  moreButton: {
    padding: 4,
  },
  moreDots: {
    fontSize: 18,
    color: '#8A92A6',
    fontWeight: 'bold',
  },
});

export default ProjectDetailsScreen;