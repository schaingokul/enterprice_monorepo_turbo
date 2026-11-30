
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import {
  ArrowRight,
  Heart,
  MoreVertical,
  RefreshCw,
  Sun,
  Plane,
} from "lucide-react-native";

import type { LeaveRequest, LeaveType } from "./types";

interface RecentRequestsCardProps {
  requests?: LeaveRequest[];
  onViewAll?: () => void;
  onRequestMenu?: (request: LeaveRequest) => void;
}

const defaults: LeaveRequest[] = [
  {
    id: "REQ-001",
    type: "Earned Leave",
    dates: "12 Sep - 13 Sep 2024",
    status: "Approved",
  },
  {
    id: "REQ-002",
    type: "Comp-Off",
    dates: "6 Sep 2024",
    status: "Pending",
  },
  {
    id: "REQ-003",
    type: "Sick Leave",
    dates: "20 Aug - 21 Aug 2024",
    status: "Rejected",
  },
];

const COLORS = {
  background: "#FFFFFF",
  text: "#172B3A",
  muted: "#87939F",
  border: "#E9EEF2",

  teal: "#159F91",
  tealLight: "#E2F6F2",

  amber: "#D99A2B",
  amberLight: "#FFF3DC",

  violet: "#8970D6",
  violetLight: "#F0EBFC",

  rose: "#E56B75",
  roseLight: "#FCE9EB",

  green: "#21865B",
  greenLight: "#E5F6EC",

  pending: "#B7791F",
  pendingLight: "#FFF3D9",

  rejected: "#D64F59",
  rejectedLight: "#FCE8E9",
};

function toneFor(type: LeaveType) {
  switch (type) {
    case "Earned Leave":
      return {
        backgroundColor: COLORS.amberLight,
        iconColor: COLORS.amber,
      };

    case "Comp-Off":
      return {
        backgroundColor: COLORS.violetLight,
        iconColor: COLORS.violet,
      };

    case "Sick Leave":
      return {
        backgroundColor: COLORS.roseLight,
        iconColor: COLORS.rose,
      };

    default:
      return {
        backgroundColor: COLORS.tealLight,
        iconColor: COLORS.teal,
      };
  }
}

function statusStyle(status: LeaveRequest["status"]) {
  switch (status) {
    case "Approved":
      return {
        backgroundColor: COLORS.greenLight,
        color: COLORS.green,
      };

    case "Pending":
      return {
        backgroundColor: COLORS.pendingLight,
        color: COLORS.pending,
      };

    case "Rejected":
      return {
        backgroundColor: COLORS.rejectedLight,
        color: COLORS.rejected,
      };

    default:
      return {
        backgroundColor: COLORS.border,
        color: COLORS.muted,
      };
  }
}

function RequestIcon({ type }: { type: LeaveType }) {
  const tone = toneFor(type);

  return (
    <View
      style={[
        styles.requestIcons,
        { backgroundColor: tone.backgroundColor },
      ]}
    >
      {type === "Earned Leave" ? (
        <Sun size={21} color={tone.iconColor} />
      ) : type === "Comp-Off" ? (
        <RefreshCw size={21} color={tone.iconColor} />
      ) : type === "Sick Leave" ? (
        <Heart size={21} color={tone.iconColor} />
      ) : (
        <Plane size={21} color={tone.iconColor} />
      )}
    </View>
  );
}

export default function RecentRequestsCard({
  requests,
  onViewAll,
  onRequestMenu,
}: RecentRequestsCardProps) {
  // Show sample requests when data is undefined or empty.
  const displayedRequests =
    requests && requests.length > 0 ? requests : defaults;

  return (
    <View style={styles.cards}>
      {/* Card heading */}
      <View style={styles.cardHeadings}>
        <Text style={styles.headingTexts}>
          My Recent Requests
        </Text>

        <TouchableOpacity
          style={styles.viewAllButtons}
          onPress={onViewAll}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="View all leave requests"
        >
          <Text style={styles.viewAllTexts}>View All</Text>
          <ArrowRight size={15} color={COLORS.teal} />
        </TouchableOpacity>
      </View>

      {/* Requests list */}
      <View style={styles.requestLists}>
        {displayedRequests.map((request, index) => {
          const badge = statusStyle(request.status);

          return (
            <View key={request.id}>
              <View style={styles.requestRows}>
                <RequestIcon type={request.type} />

                <View style={styles.requestCopys}>
                  <Text
                    style={styles.requestTitles}
                    numberOfLines={1}
                  >
                    {request.type}
                  </Text>

                  <Text
                    style={styles.requestDatess}
                    numberOfLines={1}
                  >
                    {request.dates}
                  </Text>
                </View>

                <View
                  style={[
                    styles.statusBadges,
                    { backgroundColor: badge.backgroundColor },
                  ]}
                >
                  <Text
                    style={[
                      styles.statusTexts,
                      { color: badge.color },
                    ]}
                  >
                    {request.status}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.menuButtons}
                  onPress={() => onRequestMenu?.(request)}
                  activeOpacity={0.7}
                  accessibilityRole="button"
                  accessibilityLabel={`More options for ${request.id}`}
                >
                  <MoreVertical
                    size={19}
                    color={COLORS.muted}
                  />
                </TouchableOpacity>
              </View>

              {index < displayedRequests.length - 1 && (
                <View style={styles.rowDividers} />
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cards: {
    width: "100%",
    backgroundColor: COLORS.background,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignSelf: "center",
  },

  cardHeadings: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  headingTexts: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
  },

  viewAllButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 4,
    paddingLeft: 8,
  },

  viewAllTexts: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.teal,
  },

  requestLists: {
    width: "100%",
  },

  requestRows: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
  },

  requestIcons: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  requestCopys: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },

  requestTitles: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
  },

  requestDatess: {
    fontSize: 10,
    color: COLORS.muted,
  },

  statusBadges: {
    paddingHorizontal: 7,
    paddingVertical: 5,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },

  statusTexts: {
    fontSize: 9,
    fontWeight: "700",
  },

  menuButtons: {
    width: 20,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },

  rowDividers: {
    height: 1,
    backgroundColor: COLORS.border,
    marginLeft: 46,
  },
});
