import React from "react";
import { View, Text, Pressable } from "react-native";
import {
  ArrowRight,
  Heart,
  Plane,
  RefreshCw,
  Sun,
  ShieldCheck,
} from "lucide-react-native";

import type { LeaveBalance, LeaveTone } from "./types";
import { palette, styles, toneColors } from "./leave-time-off.styles";

const icons = {
  teal: Plane,
  amber: Sun,
  rose: Heart,
  violet: RefreshCw,
  blue: ShieldCheck,
};

interface Props {
  balances?: LeaveBalance[];
  onViewDetails?: () => void;
}

const defaultBalances: LeaveBalance[] = [
  { type: "Casual Leave", shortCode: "CL", available: 8, total: 12, tone: "teal" },
  { type: "Earned Leave", shortCode: "EL", available: 14, total: 20, tone: "amber" },
  { type: "Sick Leave", shortCode: "SL", available: 6, total: 10, tone: "rose" },
  { type: "Comp-Off", shortCode: "CO", available: 2, total: 5, tone: "violet" },
  { type: "Privilege Leave", shortCode: "PL", available: 10, total: 15, tone: "blue" },
  { type: "Maternity Leave", shortCode: "ML", available: 90, total: 90, tone: "teal" },
  { type: "Paternity Leave", shortCode: "PTL", available: 7, total: 7, tone: "amber" },
  { type: "Bereavement Leave", shortCode: "BL", available: 3, total: 3, tone: "rose" },
];

export default function LeaveBalanceCard({
  balances = defaultBalances,
  onViewDetails,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>My Leave Balance</Text>

        <Pressable
          onPress={onViewDetails}
          style={styles.linkButton}
          accessibilityRole="button"
        >
          {/* <Text style={styles.linkText}>View Details</Text> */}
          {/* <ArrowRight size={15} color={palette.slate} /> */}
        </Pressable>
      </View>

      <View style={styles.grid}>
        {balances.map((balance) => {
          const Icon = icons[balance.tone as LeaveTone];
          const colors = toneColors[balance.tone];

          const percentage =
            balance.total > 0
              ? Math.max(
                  0,
                  Math.min(100, (balance.available / balance.total) * 100)
                )
              : 0;

          return (
            <View style={styles.balanceTile} key={balance.shortCode}>
              <View style={styles.tileHeader}>
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: colors.background },
                  ]}
                >
                  <Icon
                    size={21}
                    color={colors.foreground}
                    
                  />
                </View>

                <View style={styles.tileNameWrap}>
                  <Text style={styles.tileName}>{balance.type}</Text>
                  <Text style={styles.tileCode}>{balance.shortCode}</Text>
                </View>
              </View>

              <View style={styles.countRow}>
                <Text style={styles.count}>{balance.available}</Text>
                <Text style={styles.countTotal}>
                  / {balance.total} Days
                </Text>
              </View>

              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${percentage}%`,
                      backgroundColor: colors.progress,
                    },
                  ]}
                />
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}