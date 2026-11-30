import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { StatColumnProps, NotchedTabCardBodyProps } from './NotchedTabCard.types';

const StatColumn: React.FC<StatColumnProps> = ({ month, amount, color, styles }) => {
  if (!styles) return null;

  return (
    <View style={styles.statCol}>
      <View style={[styles.indicator, { backgroundColor: color }]} />
      <View>
        <Text style={styles.monthLabel}>{month}</Text>
        <Text style={styles.amountText}>{amount}</Text>
      </View>
    </View>
  );
};

export const NotchedTabCardBody: React.FC<NotchedTabCardBodyProps> = ({ stats, styles }) => {
  if (!styles) return null;

  return (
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

      <View style={styles.statsRow}>
        {stats.map((stat) => (
          <StatColumn
            key={stat.month}
            month={stat.month}
            amount={stat.amount}
            color={stat.color}
            styles={styles}
          />
        ))}
      </View>
    </View>
  );
};