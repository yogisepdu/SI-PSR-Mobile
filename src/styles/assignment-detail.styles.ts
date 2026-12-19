import { StyleSheet } from "react-native";
import { Colors, Radius } from "../constants/theme";

export const assignmentDetailStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  scrollContent: {
    paddingBottom: 35,
  },

  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 28,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  headerDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: "#DCFCE7",
    marginTop: 6,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 22,
  },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 17,
    marginBottom: 18,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 15,
  },

  stageBadge: {
    alignSelf: "flex-start",
    backgroundColor: Colors.lightGreen,
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
  },

  stageText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.primary,
  },

  assignmentTitle: {
    fontSize: 21,
    fontWeight: "700",
    color: Colors.text,
  },

  groupName: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 6,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 16,
  },

  informationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 15,
  },

  informationIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    backgroundColor: Colors.lightGray,
    justifyContent: "center",
    alignItems: "center",
  },

  informationText: {
    flex: 1,
  },

  informationLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
  },

  informationValue: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.text,
    marginTop: 4,
  },

  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
  },

  statusText: {
    fontSize: 13,
    fontWeight: "700",
  },

  activityItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  activityHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 10,
  },

  activityName: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text,
    lineHeight: 23,
  },

  activityDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
    marginTop: 6,
  },

  activityProgress: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.primary,
    marginTop: 9,
  },

  primaryButton: {
    backgroundColor: Colors.primary,
    borderRadius: 13,
    paddingVertical: 16,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    marginTop: 5,
  },

  primaryButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  disabledButton: {
    opacity: 0.5,
  },

  noteText: {
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textSecondary,
    textAlign: "center",
    marginTop: 12,
  },
});
