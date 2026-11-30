import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
 
  StatusBar,
  Image,
} from 'react-native';

import { TabCard } from './TabCards';
import { Header } from '../../../platform/shared/components/Header/Header';
import { NotchedTabCard } from '../../../platform/shared/components/NotchedTabCard/NotchedTabCard';
import { SafeAreaView} from 'react-native-safe-area-context'
import { useNavigationEngine } from '../../../platform/phase_2_Core_Platform_Services/navigation/providers/NavigationProvider';

// --- TS Interfaces ---
interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  progressWeeks: number;
  progressLimit?:number;
  totalWeeksText: string;
  isYellowCard?: boolean;
}

interface ClientItem {
  id: string;
  name: string;
  type: 'rubion' | 'tate' | 'crowd';
}

const headerStaticData = {
  HeaderTitle: "PAYSLIP",
  HeaderGoBack:"GO BACK",
  HeaderAvatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
  HeaderShowBadge:true,
  HeaderProfileButton:"NAVIGATE PROFILE",
}

export const PaymentsScreen = () => {
  const [activeTab, setActiveTab] = useState<'Paid' | 'Unpaid'>('Paid');
 const navigation = useNavigationEngine();
  const timelines: TimelineItem[] = [
    {
      id: '1',
      title: 'Tate Design Studio',
      subtitle: 'Travel Planning App UI',
      progressWeeks: 1,
      totalWeeksText: 'WEEK',
      isYellowCard: true,
    },
    {
      id: '2',
      title: 'Framely',
      subtitle: 'Company Landing UI',
      progressWeeks: 4,
      totalWeeksText: 'WEEKS',
      isYellowCard: false,
    },
    {
      id: '3',
      title: 'Crowd',
      subtitle: 'Forex Dashboard App',
      progressWeeks: 12,
      totalWeeksText: 'WEEKS',
      isYellowCard: false,
    },
  ];

  const clients: ClientItem[] = [
    { id: '1', name: 'Rubion', type: 'rubion' },
    { id: '2', name: 'Tate', type: 'tate' },
    { id: '3', name: 'Crowd', type: 'crowd' },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
    {/* //   <StatusBar barStyle="dark-content" backgroundColor="#F9F6F0" /> */}
      <View>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <Header
          title={headerStaticData.HeaderTitle}
          onBackPress={() => navigation.goBack()}
          avatarSource={headerStaticData.HeaderAvatar}
          showBadge={headerStaticData.HeaderShowBadge}
          onProfilePress={() => console.log(headerStaticData.HeaderProfileButton)}
        />

        {/* Top Light Card Container */}
        <View style={styles.topCard}>
          <NotchedTabCard />
        </View>

        {/* Dark Lower Card Container */}
        <View style={styles.darkSection}>
          {/* Timelines Section */}
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitleLight}>TIMELINES</Text>
            <View style={styles.sectionBadgeLight}>
              <Text style={styles.sectionBadgeText}>3</Text>
            </View>
          </View>

          {/* Timeline Cards */}
          {timelines.map((item) => (
            <View
              key={item.id}
              style={[
                styles.timelineCard,
                item.isYellowCard ? styles.yellowCard : styles.darkCard,
              ]}>
              <View style={styles.cardLeft}>
                <View style={[styles.iconBox, item.isYellowCard ? styles.iconBoxYellow : styles.iconBoxDark]}>
                  <Text style={{ color: item.isYellowCard ? '#1E1E1E' : '#FFFFFF' }}>❖</Text>
                </View>
                <View style={styles.cardTextContainer}>
                  <Text style={[styles.cardTitle, item.isYellowCard ? styles.textDark : styles.textYellow]}>
                    {item.title}
                  </Text>
                  <Text style={[styles.cardSubTitle, item.isYellowCard ? styles.subDark : styles.subGray]}>
                    {item.subtitle}
                  </Text>
                </View>
              </View>

              <View style={styles.circleProgressContainer}>
                <View style={[styles.circleMeter, item.isYellowCard ? styles.circleMeterYellow : styles.circleMeterDark]}>
                  <Text style={[styles.circleText, item.isYellowCard ? styles.textDark : styles.textWhite]}>
                    {item.progressWeeks}
                  </Text>
                </View>
                <Text style={[styles.weeksText, item.isYellowCard ? styles.textDark : styles.textWhite]}>
                  {item.totalWeeksText}
                </Text>
              </View>
            </View>
          ))}

          {/* Clients Section */}
          <View style={[styles.sectionTitleRow, { marginTop: 24 }]}>
            <Text style={styles.sectionTitleYellow}>CLIENTS</Text>
            <View style={styles.sectionBadgeDark}>
              <Text style={styles.sectionBadgeTextYellow}>4</Text>
            </View>
          </View>

          <View style={styles.clientsRow}>
            {clients.map((client) => (
              <TouchableOpacity key={client.id} style={styles.clientChip}>
                <View style={styles.clientIconBox}>
                  <Text style={{ color: '#FFFFFF', fontSize: 12 }}>✦</Text>
                </View>
                <Text style={styles.clientName}>{client.name}</Text>
              </TouchableOpacity>
            ))}
          </View>

        </View>

      </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContainer: {
    backgroundColor: '#F9F6F0',
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
  },
  backIcon: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1E1E1E',
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#1E1E1E',
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF9500',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  topCard: {
    backgroundColor: '#f7dfb5',
    marginHorizontal: 8,
    borderRadius: 32,
    padding: 12,
    marginBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 24,
  },
  activeTabBg: {
    backgroundColor: '#F9F6F0',
  },
  tabText: {
    fontSize: 26,
    fontWeight: '500',
    color: '#1E1E1E',
    marginRight: 8,
  },
  unactiveTabText: {
    color: '#1E1E1E',
    opacity: 0.8,
  },
  badgeCount: {
    backgroundColor: '#E2DBD0',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  unactiveBadge: {
    backgroundColor: '#E8E3DA',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#555555',
  },
  monthlyContainer: {
    backgroundColor: '#F6F3EE',
    borderRadius: 24,
    padding: 16,
  },
  monthlyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  monthlyTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1E1E1E',
  },
  chartButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E8E2D8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartBarIcon: {
    width: 12,
    height: 12,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#333333',
  },
  monthsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  monthCol: {
    flex: 1,
  },
  monthLabel: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '600',
    marginBottom: 4,
  },
  monthAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E1E1E',
  },
  monthDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#E0DAD0',
    marginHorizontal: 8,
  },
  monthDividerActive: {
    width: 2,
    height: 24,
    backgroundColor: '#F3C642',
    marginHorizontal: 8,
  },
  darkSection: {
    backgroundColor: '#1E1E1E',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
    minHeight: 500,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitleLight: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#FFFFFF',
    marginRight: 8,
  },
  sectionBadgeLight: {
    backgroundColor: '#333333',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  sectionBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  timelineCard: {
    borderRadius: 24,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  yellowCard: {
    backgroundColor: '#F3CB4D',
  },
  darkCard: {
    backgroundColor: '#2A2A2A',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconBoxYellow: {
    backgroundColor: '#E7BD3C',
  },
  iconBoxDark: {
    backgroundColor: '#383838',
  },
  cardTextContainer: {
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  cardSubTitle: {
    fontSize: 12,
    marginTop: 2,
  },
  textDark: { color: '#1E1E1E' },
  textYellow: { color: '#F3CB4D' },
  subDark: { color: '#555555' },
  subGray: { color: '#AAAAAA' },
  textWhite: { color: '#FFFFFF' },
  circleProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleMeter: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  circleMeterYellow: {
    borderColor: '#1E1E1E',
  },
  circleMeterDark: {
    borderColor: '#F3CB4D',
  },
  circleText: {
    fontSize: 13,
    fontWeight: '700',
  },
  weeksText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  sectionTitleYellow: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#F3CB4D',
    marginRight: 8,
  },
  sectionBadgeDark: {
    backgroundColor: '#2A2A2A',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  sectionBadgeTextYellow: {
    color: '#F3CB4D',
    fontSize: 11,
    fontWeight: '600',
  },
  clientsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  clientChip: {
    backgroundColor: '#2A2A2A',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 18,
    flex: 1,
    marginHorizontal: 4,
  },
  clientIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#383838',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  clientName: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default PaymentsScreen;