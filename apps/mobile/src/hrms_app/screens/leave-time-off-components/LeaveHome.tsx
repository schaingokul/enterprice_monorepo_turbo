import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Pressable,
  Modal,
  StatusBar,
  useWindowDimensions,
} from "react-native";
import {
  CalendarDays,
  Plus,
  X,
} from "lucide-react-native";

import LeaveBalanceCard from "./LeaveBalanceCard";
import LeaveCalendarCard from "./LeaveCalendarCard";
import ApplyLeaveCard from "./ApplyLeaveCard";
import RecentRequestsCard from "./RecentRequestsCard";
import TeamLeaveApprovalsCard from "./TeamLeaveApprovalsCard";

import type { LeaveRequest } from "./types";
import { palette, styles } from "./leave-time-off.styles";

export default function LeaveHome() {
  const [showApply, setShowApply] = useState(false);
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const { width } = useWindowDimensions();

  const wide = width >= 900;

  const addRequest = (request: LeaveRequest) => {
    setRequests((old) => [request, ...old]);
    setShowApply(false);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={palette.background}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Page header */}
        <View style={styles.pageHeader}>
          <View style={styles.row}>
            <View
              style={[
                styles.iconBox,
                { backgroundColor: palette.tealBg },
              ]}
            >
              <CalendarDays
                size={12}
                color={palette.teal}
              />
            </View>

            <Text style={styles.pageTitle}>
              Leaves & Time-Off
            </Text>
             <Pressable
          onPress={() => setShowApply(true)}
          style={styles.primaryButton}
        >
          <Plus size={17} color={palette.white} />
          <Text style={styles.primaryButtonText}>
            Apply Leave
          </Text>
        </Pressable>
          </View>

          <Text style={styles.subtitle}>
            Manage your leaves, track balances and handle team
            approvals.
          </Text>
        </View>

        {/* Apply Leave button */}
       

        {/* Leave balance and calendar */}
        <View
          style={[
            styles.dashboardRow,
            !wide && styles.dashboardColumn,
          ]}
        >
          <View style={{ flex: wide ? 1.6 : undefined }}>
            <LeaveBalanceCard onViewDetails={() => {}} />
          </View>

          <View style={{ flex: wide ? 1 : undefined }}>
            <LeaveCalendarCard />
          </View>
          
        </View>

        {/* Requests and approvals */}

          <View >
            <RecentRequestsCard requests={requests} />
          </View>

          <View style={{ flex: 1 }}>
            <TeamLeaveApprovalsCard />
          </View>
        
        
        {/* Apply Leave modal */}
        <Modal
          visible={showApply}
          transparent
          animationType="slide"
          onRequestClose={() => setShowApply(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  New Leave Request
                </Text>

                <Pressable
                  onPress={() => setShowApply(false)}
                  accessibilityLabel="Close form"
                >
                  <X size={22} color={palette.slate} />
                </Pressable>
              </View>

              <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.modalContent}
              >
                <ApplyLeaveCard
                  onSubmit={addRequest}
                  onCancel={() => setShowApply(false)}
                />
              </ScrollView>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}