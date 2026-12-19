import { StyleSheet } from "react-native";
import { Colors, Radius } from "../constants/theme";

export const assignmentsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  scrollContent: {
    paddingBottom: 30,
  },

  // Header
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 28,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  headerTitle: {
    fontSize: 27,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  headerDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: "#DCFCE7",
    marginTop: 7,
  },

  // Summary
  summaryContainer: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 24,
    gap: 12,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: 15,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  summaryValue: {
    fontSize: 25,
    fontWeight: "800",
    color: Colors.primary,
  },

  summaryLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 5,
  },

  // Content
  content: {
    paddingHorizontal: 20,
  },

  cardPressed: {
    opacity: 0.75,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: Colors.text,
  },

  sectionDescription: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 5,
    marginBottom: 16,
  },

  // Filter
  filterContainer: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 20,
  },

  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  filterButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  filterText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textSecondary,
  },

  filterTextActive: {
    color: "#FFFFFF",
  },

  // Assignment Card
  assignmentCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 17,
    marginBottom: 15,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 15,
  },

  stageBadge: {
    backgroundColor: Colors.lightGreen,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
  },

  stageText: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.primary,
  },

  statusBadge: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },

  assignmentTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text,
    lineHeight: 25,
  },

  groupName: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 15,
  },

  informationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 11,
  },

  informationIcon: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: Colors.lightGray,
    justifyContent: "center",
    alignItems: "center",
  },

  informationTextContainer: {
    flex: 1,
  },

  informationLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
  },

  informationValue: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
    marginTop: 3,
  },

  // Detail Button
  detailButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 13,
    marginTop: 5,
    gap: 8,
  },

  detailButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  // Empty State
  emptyContainer: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: 25,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },

  emptyIcon: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: Colors.lightGray,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: Colors.text,
  },

  emptyDescription: {
    fontSize: 15,
    lineHeight: 23,
    color: Colors.textSecondary,
    textAlign: "center",
    marginTop: 8,
  },
});
