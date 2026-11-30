
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";

interface LeaveCalendarCardProps {
  initialDate?: Date;
  leaveDays?: string[];
  compOffDays?: string[];
  holidays?: string[];
  onDateSelect?: (date: Date) => void;
}

const monthNames = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

const COLORS = {
  background: "#FFFFFF",
  text: "#172B3A",
  muted: "#84919D",
  border: "#E8EDF1",
  teal: "#16A394",
  tealLight: "#E2F6F2",
  leave: "#E9A23B",
  leaveLight: "#FFF2DC",
  holiday: "#E56B75",
  holidayLight: "#FCE9EB",
  compOff: "#8970D6",
  compOffLight: "#F0EBFC",
  white: "#FFFFFF",
};

export default function LeaveCalendarCard({
  initialDate = new Date(),
  leaveDays = [],
  compOffDays = [],
  holidays = [],
  onDateSelect,
}: LeaveCalendarCardProps) {
  const [month, setMonth] = useState(
    () =>
      new Date(
        initialDate.getFullYear(),
        initialDate.getMonth(),
        1
      )
  );

  const [selected, setSelected] = useState<Date | null>(null);

  const firstDayOffset = useMemo(() => {
    const day = new Date(
      month.getFullYear(),
      month.getMonth(),
      1
    ).getDay();

    // Convert Sunday-first to Monday-first.
    return (day + 6) % 7;
  }, [month]);

  const daysInMonth = useMemo(
    () =>
      new Date(
        month.getFullYear(),
        month.getMonth() + 1,
        0
      ).getDate(),
    [month]
  );

  const calendarDays = useMemo(
    () => [
      ...Array(firstDayOffset).fill(null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ],
    [firstDayOffset, daysInMonth]
  );

  const keyFor = (day: number) =>
    `${month.getFullYear()}-${String(
      month.getMonth() + 1
    ).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const moveMonth = (amount: number) => {
    setMonth(
      new Date(
        month.getFullYear(),
        month.getMonth() + amount,
        1
      )
    );
  };

  const getMarker = (key: string) => {
    if (holidays.includes(key)) return "holiday";
    if (leaveDays.includes(key)) return "leave";
    if (compOffDays.includes(key)) return "compoff";
    return "";
  };

  const handleDateSelect = (day: number) => {
    const date = new Date(
      month.getFullYear(),
      month.getMonth(),
      day
    );
    setSelected(date);
    onDateSelect?.(date);
  };

  const isSelected = (day: number) =>
    selected?.getFullYear() === month.getFullYear() &&
    selected?.getMonth() === month.getMonth() &&
    selected?.getDate() === day;

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.monthTitle}>
            {monthNames[month.getMonth()]} {month.getFullYear()}
          </Text>
          <Text style={styles.subtitle}>
            Select a date to view details
          </Text>
        </View>

        <View style={styles.arrows}>
          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => moveMonth(-1)}
            activeOpacity={0.7}
            accessibilityLabel="Previous month"
          >
            <ChevronLeft size={19} color={COLORS.text} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.arrowButton}
            onPress={() => moveMonth(1)}
            activeOpacity={0.7}
            accessibilityLabel="Next month"
          >
            <ChevronRight size={19} color={COLORS.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Calendar */}
      <View style={styles.calendarGrid}>
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
          (day) => (
            <View key={day} style={styles.weekdayCell}>
              <Text style={styles.weekdayText}>{day}</Text>
            </View>
          )
        )}

        {calendarDays.map((day, index) => {
          if (day === null) {
            return (
              <View
                key={`blank-${index}`}
                style={styles.dayCell}
              />
            );
          }

          const key = keyFor(day);
          const marker = getMarker(key);
          const active = isSelected(day);

          const markerColor =
            marker === "holiday"
              ? COLORS.holiday
              : marker === "leave"
              ? COLORS.leave
              : marker === "compoff"
              ? COLORS.compOff
              : null;

          return (
            <TouchableOpacity
              key={key}
              style={styles.dayCell}
              onPress={() => handleDateSelect(day)}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={`${monthNames[month.getMonth()]} ${day}`}
              accessibilityState={{ selected: active }}
            >
              <View
                style={[
                  styles.dayCircle,
                  active && styles.selectedDay,
                  !active && marker === "leave" && styles.leaveDay,
                  !active && marker === "holiday" && styles.holidayDay,
                  !active && marker === "compoff" && styles.compOffDay,
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    active && styles.selectedDayText,
                    !active && marker === "leave" && styles.leaveDayText,
                    !active && marker === "holiday" && styles.holidayDayText,
                    !active && marker === "compoff" && styles.compOffDayText,
                  ]}
                >
                  {day}
                </Text>
              </View>

              {marker !== "" && (
                <View
                  style={[
                    styles.markerDot,
                    { backgroundColor: markerColor ?? COLORS.muted },
                  ]}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <LegendItem color={COLORS.teal} label="Present" />
        <LegendItem color={COLORS.leave} label="Leave" />
        <LegendItem color={COLORS.holiday} label="Holiday" />
        <LegendItem color={COLORS.compOff} label="Comp-Off" />
      </View>
    </View>
  );
}

function LegendItem({
  color,
  label,
}: {
  color: string;
  label: string;
}) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.background,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    width: "100%",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  monthTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 4,
  },

  arrows: {
    flexDirection: "row",
    gap: 8,
  },

  arrowButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
  },

  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  weekdayCell: {
    width: `${100 / 7}%`,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  weekdayText: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.muted,
  },

  dayCell: {
    width: `${100 / 7}%`,
    height: 43,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 3,
  },

  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  dayText: {
    fontSize: 12,
    fontWeight: "500",
    color: COLORS.text,
  },

  selectedDay: {
    backgroundColor: COLORS.teal,
  },

  selectedDayText: {
    color: COLORS.white,
    fontWeight: "700",
  },

  leaveDay: {
    backgroundColor: COLORS.leaveLight,
  },

  leaveDayText: {
    color: COLORS.leave,
  },

  holidayDay: {
    backgroundColor: COLORS.holidayLight,
  },

  holidayDayText: {
    color: COLORS.holiday,
  },

  compOffDay: {
    backgroundColor: COLORS.compOffLight,
  },

  compOffDayText: {
    color: COLORS.compOff,
  },

  markerDot: {
    position: "absolute",
    bottom: 1,
    width: 4,
    height: 4,
    borderRadius: 2,
  },

  legend: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 14,
    marginTop: 12,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  legendText: {
    fontSize: 10,
    color: COLORS.muted,
  },
});
