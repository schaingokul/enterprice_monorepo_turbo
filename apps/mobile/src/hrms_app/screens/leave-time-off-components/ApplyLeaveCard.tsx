import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
} from "react-native";
import { Send, CalendarDays } from "lucide-react-native";

import type { LeaveType, LeaveRequest } from "./types";
import { palette, styles } from "./leave-time-off.styles";

import "lucide-react-native";

declare module "lucide-react-native" {
  interface LucideProps {
    color?: string;
  }
}

interface Props {
  onSubmit?: (request: LeaveRequest) => void;
  onCancel?: () => void;
}

const leaveTypes: LeaveType[] = [
  "Casual Leave",
  "Earned Leave",
  "Sick Leave",
  "Comp-Off",
  "Privilege Leave",
  "Maternity Leave",
  "Paternity Leave",
  "Bereavement Leave",
];

export default function ApplyLeaveCard({
  onSubmit,
  onCancel,
}: Props) {
  const [type, setType] = useState<LeaveType>("Casual Leave");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  const submit = () => {
    if (!startDate.trim() || !endDate.trim() || !reason.trim()) {
      Alert.alert(
        "Missing details",
        "Please enter the start date, end date and reason."
      );
      return;
    }

    const request: LeaveRequest = {
      id: `REQ-${Date.now()}`,
      type,
      dates: `${startDate} – ${endDate}`,
      status: "Pending",
      reason,
    };

    onSubmit?.(request);

    setStartDate("");
    setEndDate("");
    setReason("");
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.row}>
          <CalendarDays size={19} color={palette.teal} />
          <Text style={styles.cardTitle}>Apply for Leave</Text>
        </View>
      </View>

      <View style={styles.formStack}>
        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Leave Type</Text>

          <View style={styles.choiceRow}>
            {leaveTypes.map((item) => (
              <Pressable
                key={item}
                onPress={() => setType(item)}
                style={[
                  styles.choice,
                  type === item && styles.choiceActive,
                ]}
              >
                <Text
                  style={[
                    styles.choiceText,
                    type === item && styles.choiceTextActive,
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Start Date (YYYY-MM-DD)</Text>
          <TextInput
            value={startDate}
            onChangeText={setStartDate}
            placeholder="2026-11-02"
            placeholderTextColor={palette.blueGray}
            style={styles.input}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>End Date (YYYY-MM-DD)</Text>
          <TextInput
            value={endDate}
            onChangeText={setEndDate}
            placeholder="2026-11-03"
            placeholderTextColor={palette.blueGray}
            style={styles.input}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Reason</Text>
          <TextInput
            value={reason}
            onChangeText={setReason}
            placeholder="Enter reason for leave"
            placeholderTextColor={palette.blueGray}
            style={[styles.input, styles.reasonInput]}
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.row}>
          <Pressable
            onPress={submit}
            style={styles.primaryButton}
            accessibilityRole="button"
          >
            <Send size={15} color={palette.white} />
            <Text style={styles.primaryButtonText}>
              Submit Request
            </Text>
          </Pressable>

          {onCancel && (
            <Pressable
              onPress={onCancel}
              style={styles.smallButton}
            >
              <Text style={styles.smallButtonText}>Cancel</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}