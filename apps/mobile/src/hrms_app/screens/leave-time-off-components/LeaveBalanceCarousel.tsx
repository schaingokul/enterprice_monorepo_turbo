import React from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import {
  Plane,
  Sun,
  Heart,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react-native';

import type { LeaveBalance, LeaveTone } from './types';

const icons = {
  teal: Plane,
  amber: Sun,
  rose: Heart,
  violet: RefreshCw,
  blue: ShieldCheck,
};

const colors = {
  teal: {
    bg: '#E0F2F1',
    fg: '#0F766E',
    progress: '#0F766E',
    track: '#B2DFDB',
  },
  amber: {
    bg: '#FEF3C7',
    fg: '#B45309',
    progress: '#D97706',
    track: '#FDE68A',
  },
  rose: {
    bg: '#FFE4E6',
    fg: '#BE123C',
    progress: '#E11D48',
    track: '#FECDD3',
  },
  violet: {
    bg: '#EDE9FE',
    fg: '#6D28D9',
    progress: '#7C3AED',
    track: '#DDD6FE',
  },
  blue: {
    bg: '#DBEAFE',
    fg: '#1D4ED8',
    progress: '#2563EB',
    track: '#BFDBFE',
  },
};

const defaultBalances: LeaveBalance[] = [
  { type: 'Casual Leave', shortCode: 'CL', available: 8, total: 12, tone: 'teal' },
  { type: 'Earned Leave', shortCode: 'EL', available: 14, total: 20, tone: 'amber' },
  { type: 'Sick Leave', shortCode: 'SL', available: 6, total: 10, tone: 'rose' },
  { type: 'Comp-Off', shortCode: 'CO', available: 2, total: 5, tone: 'violet' },
  { type: 'Privilege Leave', shortCode: 'PL', available: 10, total: 15, tone: 'blue' },
  { type: 'Maternity Leave', shortCode: 'ML', available: 90, total: 90, tone: 'teal' },
  { type: 'Paternity Leave', shortCode: 'PTL', available: 7, total: 7, tone: 'amber' },
  { type: 'Bereavement Leave', shortCode: 'BL', available: 3, total: 3, tone: 'rose' },
];

interface Props {
  balances?: LeaveBalance[];
}

export default function LeaveBalanceCarousel({
  balances = defaultBalances,
}: Props) {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>My Leave Balance</Text>

        <Text style={styles.subtitle}>
          Track your available leaves
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
        snapToInterval={290}
      >

        {balances.map((balance) => {

          const Icon = icons[balance.tone as LeaveTone];
          const color = colors[balance.tone];

          const percentage = balance.total > 0
            ? Math.min(100, (balance.available / balance.total) * 100)
            : 0;

          return (
            
            <View
              key={balance.shortCode}
              style={[
                styles.tile,
                { backgroundColor: color.bg },
              ]}
            >   
            

              <View style={styles.tileHeader}>

                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: '#FFFFFF' },
                  ]}
                >
                  <Icon size={20} color={color.fg} />
                </View>

                <Text style={[styles.code, { color: color.fg }]}>
                  {balance.shortCode}
                </Text>

              </View>

              <Text style={[styles.count, { color: color.fg }]}>
                {balance.available}
                <Text style={styles.total}>
                  {' '}/ {balance.total} days
                </Text>
              </Text>

              <Text style={[styles.leaveName, { color: color.fg }]}>
                {balance.type}
              </Text>

              <View style={[
                styles.progressTrack,
                { backgroundColor: color.track },
              ]}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${percentage}%`,
                      backgroundColor: color.progress,
                    },
                  ]}
                />
              </View>

            </View>

          );

        })}

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    width: '100%',
      flex: 1,
  },

  header: {
  marginBottom: 8,
  paddingHorizontal: 8,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#171719',
  },

  subtitle: {
    fontSize: 12,
    color: '#777777',
    marginTop: 3,
  },

  scrollContent: {
     paddingHorizontal: 8,
  paddingRight: 20,
  gap: 10,
  },

tile: {
  width: 150,
  borderRadius: 16,
  padding: 14,
  justifyContent: 'space-between',
  height: 145,
},

  tileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  code: {
    fontSize: 12,
    fontWeight: '700',
  },

  count: {
    fontSize: 27,
    fontWeight: '800',
    marginTop: 8,
  },

  total: {
    fontSize: 12,
    fontWeight: '500',
    color: '#777777',
  },

  leaveName: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 3,
  },

  progressTrack: {
    height: 5,
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 12,
  },

  progressFill: {
    height: '100%',
    borderRadius: 10,
  },

});