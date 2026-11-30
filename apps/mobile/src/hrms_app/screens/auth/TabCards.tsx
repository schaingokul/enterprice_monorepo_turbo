import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 32;

// Left Tab Active ("Paid")
const PAID_PATH = `
  M 24,0 
  H 70 
  A 24,24 0 0,1 94,24 
  V 36 
  A 16,16 0 0,0 110,52 
  H 316 
  A 24,24 0 0,1 340,76 
  V 166 
  A 24,24 0 0,1 316,190 
  H 24 
  A 24,24 0 0,1 0,166 
  V 24 
  A 24,24 0 0,1 24,0 
  Z
`;

// Middle Tab Active ("Pending")
const PENDING_PATH = `
  M 24,52 
  H 90 
  A 16,16 0 0,0 106,36 
  V 24 
  A 24,24 0 0,1 130,0 
  H 210 
  A 24,24 0 0,1 234,24 
  V 36 
  A 16,16 0 0,0 250,52 
  H 316 
  A 24,24 0 0,1 340,76 
  V 166 
  A 24,24 0 0,1 316,190 
  H 24 
  A 24,24 0 0,1 0,166 
  V 76 
  A 24,24 0 0,1 24,52 
  Z
`;

// Right Tab Active ("Unpaid")
const UNPAID_PATH = `
  M 316,0 
  H 270 
  A 24,24 0 0,0 246,24 
  V 36 
  A 16,16 0 0,1 230,52 
  H 24 
  A 24,24 0 0,0 0,76 
  V 166 
  A 24,24 0 0,0 24,190 
  H 316 
  A 24,24 0 0,0 340,166 
  V 24 
  A 24,24 0 0,0 316,0 
  Z
`;

type TabType = 'paid' | 'pending' | 'unpaid';

export const TabCard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('paid');

  const getPath = () => {
    switch (activeTab) {
      case 'paid':
        return PAID_PATH;
      case 'pending':
        return PENDING_PATH;
      case 'unpaid':
        return UNPAID_PATH;
    }
  };

  return (
    <View style={styles.container}>
      {/* Dynamic Background SVG Path */}
      <View style={StyleSheet.absoluteFill}>
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 340 190"
          preserveAspectRatio="none">
          <Path d={getPath()} fill="#F7F3EE" />
        </Svg>
      </View>

      {/* Dynamic Tab Items Container */}
      <View style={styles.tabHeader}>
        {/* Paid Tab */}
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'paid' && styles.tabItemActive]}
          onPress={() => setActiveTab('paid')}
          activeOpacity={0.7}>
          <Text style={activeTab === 'paid' ? styles.tabTextActive : styles.tabTextInactive}>
            Paid
          </Text>
          <View style={activeTab === 'paid' ? styles.badge : styles.badgeBordered}>
            <Text style={activeTab === 'paid' ? styles.badgeText : styles.badgeTextInactive}>
              8
            </Text>
          </View>
        </TouchableOpacity>

        {/* Pending Tab */}
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'pending' && styles.tabItemActive]}
          onPress={() => setActiveTab('pending')}
          activeOpacity={0.7}>
          <Text style={activeTab === 'pending' ? styles.tabTextActive : styles.tabTextInactive}>
            Pending
          </Text>
          <View style={activeTab === 'pending' ? styles.badge : styles.badgeBordered}>
            <Text style={activeTab === 'pending' ? styles.badgeText : styles.badgeTextInactive}>
              4
            </Text>
          </View>
        </TouchableOpacity>

        {/* Unpaid Tab */}
        <TouchableOpacity
          style={[styles.tabItem, activeTab === 'unpaid' && styles.tabItemActive]}
          onPress={() => setActiveTab('unpaid')}
          activeOpacity={0.7}>
          <Text style={activeTab === 'unpaid' ? styles.tabTextActive : styles.tabTextInactive}>
            Unpaid
          </Text>
          <View style={activeTab === 'unpaid' ? styles.badge : styles.badgeBordered}>
            <Text style={activeTab === 'unpaid' ? styles.badgeText : styles.badgeTextInactive}>
              2
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Main Content Area (Safely Offset Below SVG Raised Shoulder) */}
      <View style={styles.cardBody}>
        <View style={styles.bodyHeader}>
          <Text style={styles.subHeading}>Last 3 Months</Text>
          <TouchableOpacity style={styles.iconButton}>
            <View style={styles.barIcon}>
              <View style={[styles.bar, { height: 8 }]} />
              <View style={[styles.bar, { height: 14 }]} />
              <View style={[styles.bar, { height: 10 }]} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Month Metrics */}
        <View style={styles.statsRow}>
          <View style={styles.statCol}>
            <View style={[styles.indicator, { backgroundColor: '#EADBC8' }]} />
            <View>
              <Text style={styles.monthLabel}>OCT</Text>
              <Text style={styles.amountText}>$2600.00</Text>
            </View>
          </View>

          <View style={styles.statCol}>
            <View style={[styles.indicator, { backgroundColor: '#EADBC8' }]} />
            <View>
              <Text style={styles.monthLabel}>NOV</Text>
              <Text style={styles.amountText}>$3200.00</Text>
            </View>
          </View>

          <View style={styles.statCol}>
            <View style={[styles.indicator, { backgroundColor: '#EAB308' }]} />
            <View>
              <Text style={styles.monthLabel}>DEC</Text>
              <Text style={styles.amountText}>$2100.00</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: 190,
    alignSelf: 'center',
    marginVertical: 20,
  },
  tabHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 52,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20, // Vertical alignment when inactive
  },
  tabItemActive: {
    marginTop: 10, // Elevates active tab into the raised SVG path
  },
  tabTextActive: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1917',
  },
  tabTextInactive: {
    fontSize: 15,
    fontWeight: '400',
    color: '#78716C',
  },
  badge: {
    backgroundColor: '#EBE3D5',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 6,
  },
  badgeBordered: {
    borderWidth: 1,
    borderColor: '#D6CFC7',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 1,
    marginLeft: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#524B42',
  },
  badgeTextInactive: {
    fontSize: 11,
    fontWeight: '600',
    color: '#78716C',
  },
  cardBody: {
    position: 'absolute',
    top: 62, // Keeps main content securely inside the lower card boundary (Y > 52)
    left: 16,
    right: 16,
    bottom: 12,
    justifyContent: 'space-between',
  },
  bodyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subHeading: {
    fontSize: 12,
    fontWeight: '600',
    color: '#44403C',
  },
  iconButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EBE3D5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  barIcon: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  bar: {
    width: 2,
    backgroundColor: '#292524',
    borderRadius: 1,
  },
  statsRow: {
    top:-30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  indicator: {
    width: 2,
    height: 26,
    borderRadius: 1,
  },
  monthLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#78716C',
    marginBottom: 2,
  },
  amountText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1C1917',
  },
});