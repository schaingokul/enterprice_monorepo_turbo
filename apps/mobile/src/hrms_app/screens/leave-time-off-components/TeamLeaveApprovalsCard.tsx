import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  Alert,
} from "react-native";
import {
  Check,
  X,
  Users,
} from "lucide-react-native";

import type { LeaveRequest } from "./types";
import { palette, styles } from "./leave-time-off.styles";

interface Approval extends LeaveRequest {
  employee: string;
  department: string;
}

interface Props {
  approvals?: Approval[];
  onApprove?: (request: Approval) => void;
  onReject?: (request: Approval) => void;
}

const initial: Approval[] = [
  {
    id: "APR-301",
    employee: "Priya S.",
    department: "Marketing",
    type: "Casual Leave",
    dates: "02 Nov – 03 Nov, 2026",
    status: "Pending",
    days: 2,
    reason: "Family function",
  },
  {
    id: "APR-302",
    employee: "Arun K.",
    department: "Operations",
    type: "Sick Leave",
    dates: "30 Oct, 2026",
    status: "Pending",
    days: 1,
    reason: "Not feeling well",
  },
  {
    id: "APR-303",
    employee: "Meena R.",
    department: "Finance",
    type: "Earned Leave",
    dates: "05 Nov – 07 Nov, 2026",
    status: "Pending",
    days: 3,
    reason: "Personal travel",
  },
  {
    id: "APR-304",
    employee: "Karthik M.",
    department: "Sales",
    type: "Casual Leave",
    dates: "31 Oct, 2026",
    status: "Pending",
    days: 1,
    reason: "Personal work",
  },
  {
    id: "APR-305",
    employee: "Divya R.",
    department: "Human Resources",
    type: "Earned Leave",
    dates: "09 Nov – 11 Nov, 2026",
    status: "Pending",
    days: 3,
    reason: "Family vacation",
  },
  {
    id: "APR-306",
    employee: "Vijay P.",
    department: "IT",
    type: "Sick Leave",
    dates: "29 Oct – 30 Oct, 2026",
    status: "Pending",
    days: 2,
    reason: "Fever and rest",
  },
  {
    id: "APR-307",
    employee: "Sneha K.",
    department: "Customer Support",
    type: "Casual Leave",
    dates: "12 Nov, 2026",
    status: "Pending",
    days: 1,
    reason: "Medical appointment",
  },
  {
    id: "APR-308",
    employee: "Rahul V.",
    department: "Finance",
    type: "Earned Leave",
    dates: "16 Nov – 18 Nov, 2026",
    status: "Pending",
    days: 3,
    reason: "Out-of-station travel",
  },
  {
    id: "APR-309",
    employee: "Anitha S.",
    department: "Marketing",
    type: "Comp-Off",
    dates: "06 Nov, 2026",
    status: "Pending",
    days: 1,
    reason: "Compensatory leave for weekend work",
  },
  {
    id: "APR-310",
    employee: "Suresh B.",
    department: "Operations",
    type: "Casual Leave",
    dates: "19 Nov – 20 Nov, 2026",
    status: "Pending",
    days: 2,
    reason: "Attending a family event",
  },
];

export default function TeamLeaveApprovalsCard({
  approvals = initial,
  onApprove,
  onReject,
}: Props) {
  const [items, setItems] = useState(approvals);

  const update = (
    item: Approval,
    status: "Approved" | "Rejected"
  ) => {
    setItems((old) =>
      old.map((row) =>
        row.id === item.id ? { ...row, status } : row
      )
    );

    if (status === "Approved") {
      onApprove?.(item);
    } else {
      onReject?.(item);
    }

    Alert.alert(
      `Request ${status.toLowerCase()}`,
      `${item.employee}'s request was ${status.toLowerCase()}.`
    );
  };

  const pending = items.filter(
    (item) => item.status === "Pending"
  );

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.row}>
          <Users size={19} color={palette.teal} />
          <Text style={styles.cardTitle}>
            Team Leave Approvals
          </Text>
        </View>

        <View
          style={[
            styles.status,
            { backgroundColor: palette.amberBg },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              { color: palette.amber },
            ]}
          >
            {pending.length} Pending
          </Text>
        </View>
      </View>

      {pending.length === 0 ? (
        <Text style={styles.emptyText}>
          All leave requests have been reviewed.
        </Text>
      ) : (
        pending.map((item) => (
          <View key={item.id} style={styles.listItem}>
            <View style={styles.row}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {item.employee
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .replace(".", "")}
                </Text>
              </View>

              <View style={styles.flexOne}>
                <Text style={styles.requestTitle}>
                  {item.employee}
                </Text>

                <Text style={styles.muted}>
                  {item.department} · {item.type} - {item.dates}
                </Text>

                <Text style={styles.muted}>
                  {item.days} day
                  {item.days === 1 ? "" : "s"}
                  {item.reason ? ` · ${item.reason}` : ""}
                </Text>
              </View>
            </View>

            <View style={styles.approvalActions}>
              <Pressable
                onPress={() => update(item, "Rejected")}
                style={styles.smallButton}
              >
                <View style={styles.row}>
                  <X size={13} color={palette.rose} />
                  <Text style={styles.smallButtonText}>
                    Reject
                  </Text>
                </View>
              </Pressable>

              <Pressable
                onPress={() => update(item, "Approved")}
                style={styles.approveButton}
              >
                <View style={styles.row}>
                  <Check size={13} color={palette.white} />
                  <Text style={styles.approveText}>
                    Approve
                  </Text>
                </View>
              </Pressable>
            </View>
          </View>
        ))
      )}
    </View>
  );
}