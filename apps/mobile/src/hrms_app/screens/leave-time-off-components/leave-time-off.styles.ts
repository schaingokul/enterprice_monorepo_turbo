import { StyleSheet } from "react-native";

export const palette = {
  navy: "#0F172A",
  slate: "#334155",
  muted: "#64748B",
  blueGray: "#94A3B8",
  mist: "#E2E8F0",
  background: "#F8FAFC",
  white: "#FFFFFF",

  teal: "#0D9488",
  amber: "#D97706",
  rose: "#E11D48",
  violet: "#7C3AED",
  blue: "#2563EB",

  greenBg: "#DCFCE7",
  green: "#166534",
  amberBg: "#FEF3C7",
  roseBg: "#FFE4E6",
  tealBg: "#CCFBF1",
  violetBg: "#EDE9FE",
  blueBg: "#DBEAFE",
};

export const toneColors = {
  teal: {
    background: palette.tealBg,
    foreground: palette.teal,
    progress: palette.teal,
  },
  amber: {
    background: palette.amberBg,
    foreground: palette.amber,
    progress: palette.amber,
  },
  rose: {
    background: palette.roseBg,
    foreground: palette.rose,
    progress: palette.rose,
  },
  violet: {
    background: palette.violetBg,
    foreground: palette.violet,
    progress: palette.violet,
  },
  blue: {
    background: palette.blueBg,
    foreground: palette.blue,
    progress: palette.blue,
  },
};

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
  },

  content: {
    padding: 16,
    paddingBottom: 36,
    gap: 16,
  },

  pageHeader: {
    gap: 6,
    marginBottom: 4,
  },

  pageTitle: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: "800",
    color: palette.navy,
    flexShrink: 1,
  },

  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: palette.muted,
  },

  primaryButton: {
    minHeight: 44,
    backgroundColor: palette.navy,
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    alignSelf: "flex-start",
  },

  primaryButtonText: {
    color: palette.white,
    fontSize: 14,
    fontWeight: "700",
  },

  card: {
    backgroundColor: palette.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: palette.mist,
    gap: 16,
    shadowColor: palette.navy,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },

  cardTitle: {
    color: palette.navy,
    fontSize: 17,
    fontWeight: "800",
    flexShrink: 1,
  },

  linkButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 4,
  },

  linkText: {
    color: palette.slate,
    fontSize: 12,
    fontWeight: "700",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  balanceTile: {
    width: "48%",
    flexGrow: 1,
    flexBasis: 120,
    backgroundColor: palette.background,
    borderWidth: 1,
    borderColor: palette.mist,
    borderRadius: 14,
    padding: 12,
    gap: 6,
  },

  tileHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  tileNameWrap: {
    flex: 1,
    gap: 3,
  },

  tileName: {
    fontSize: 12,
    fontWeight: "700",
    color: palette.navy,
  },

  tileCode: {
    fontSize: 11,
    color: palette.muted,
  },

  countRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
    flexWrap: "wrap",
  },

  count: {
    color: palette.navy,
    fontSize: 24,
    fontWeight: "800",
  },

  countTotal: {
    color: palette.muted,
    fontSize: 11,
  },

  progressTrack: {
    height: 6,
    borderRadius: 10,
    backgroundColor: palette.mist,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 10,
  },

  row: {
    flexDirection: "row",
    
    gap: 10,
  },

  requestRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  dashboardRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
  },

  dashboardColumn: {
    flexDirection: "column",
  },

  muted: {
    fontSize: 12,
    color: palette.muted,
    lineHeight: 18,
  },

  bodyText: {
    fontSize: 13,
    color: palette.slate,
    lineHeight: 19,
  },

  divider: {
    height: 1,
    backgroundColor: palette.mist,
    marginBottom: 12,
  },

  fieldLabel: {
    color: palette.slate,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
  },

  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: palette.mist,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: palette.navy,
    backgroundColor: palette.white,
    fontSize: 13,
  },

  reasonInput: {
    minHeight: 84,
    textAlignVertical: "top",
  },

  field: {
    gap: 0,
  },

  formStack: {
    gap: 12,
  },

  choiceRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  choice: {
    borderWidth: 1,
    borderColor: palette.mist,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: palette.white,
  },

  choiceActive: {
    backgroundColor: palette.navy,
    borderColor: palette.navy,
  },

  choiceText: {
    color: palette.slate,
    fontSize: 12,
    fontWeight: "600",
  },

  choiceTextActive: {
    color: palette.white,
  },

  status: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    alignSelf: "flex-start",
  },

  statusText: {
    fontSize: 10,
    fontWeight: "800",
  },

  listItem: {
    gap: 10,
    paddingVertical: 2,
  },

  requestTitle: {
    color: palette.navy,
    fontSize: 13,
    fontWeight: "700",
  },

  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: palette.mist,
    alignItems: "center",
    justifyContent: "center",
  },

  avatarText: {
    color: palette.slate,
    fontSize: 12,
    fontWeight: "800",
  },

  flexOne: {
    flex: 1,
    gap: 3,
  },

  smallButton: {
    borderWidth: 1,
    borderColor: palette.mist,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },

  smallButtonText: {
    color: palette.slate,
    fontSize: 11,
    fontWeight: "700",
  },

  approveButton: {
    backgroundColor: palette.navy,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },

  approveText: {
    color: palette.white,
    fontSize: 11,
    fontWeight: "700",
  },

  approvalActions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 8,
  },

  calendarMonth: {
    color: palette.navy,
    fontSize: 14,
    fontWeight: "700",
  },

  calendarWeek: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  calendarDayWidth: {
    width: 34,
    fontWeight: "700",
  },

  dayCell: {
    width: 34,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  dayText: {
    fontSize: 12,
    color: palette.slate,
  },

  daySelected: {
    backgroundColor: palette.navy,
  },

  daySelectedText: {
    color: palette.white,
    fontWeight: "800",
  },

  dayLeave: {
    backgroundColor: palette.tealBg,
  },

  dayLeaveText: {
    color: palette.teal,
    fontWeight: "800",
  },

  calendarLabel: {
    fontSize: 12,
    color: palette.muted,
    textAlign: "center",
  },

  legendDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },

  emptyText: {
    color: palette.muted,
    fontSize: 13,
    textAlign: "center",
    paddingVertical: 12,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.45)",
    justifyContent: "center",
    padding: 16,
  },

  modalContainer: {
    maxHeight: "90%",
    backgroundColor: palette.background,
    borderRadius: 20,
    overflow: "hidden",
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },

  modalTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: palette.navy,
  },

  modalContent: {
    padding: 12,
    paddingBottom: 20,
  },
  paginationRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: 12,
  paddingTop: 4,
},

paginationButton: {
  width: 32,
  height: 32,
  borderRadius: 10,
  backgroundColor: "#F1F5F9",
  alignItems: "center",
  justifyContent: "center",
},

paginationDisabled: {
  opacity: 0.4,
},

paginationDots: {
  flexDirection: "row",
  alignItems: "center",
  gap: 6,
},

paginationDot: {
  width: 7,
  height: 7,
  borderRadius: 4,
  backgroundColor: "#CBD5E1",
},

paginationDotActive: {
  width: 20,
  backgroundColor: "#0F172A",
},

pageLabel: {
  color: "#334155",
  fontSize: 12,
  fontWeight: "700",
},
});