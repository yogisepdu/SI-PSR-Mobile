import { StyleSheet } from "react-native";
import { Colors, Radius } from "../constants/theme";

export const homeStyles = StyleSheet.create({
  // Main Container
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  scrollContent: {
    flexGrow: 1,
  },

  // Header
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  greetingSection: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    paddingRight: 12,
  },

  avatar: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  greetingText: {
    flex: 1,
  },

  greetingLabel: {
    fontSize: 17,
    fontWeight: "500",
    color: "#DCFCE7",
    marginBottom: 3,
  },

  userName: {
    fontSize: 25,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 5,
  },

  greetingDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: "#DCFCE7",
  },

  notificationButton: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.14)",
    justifyContent: "center",
    alignItems: "center",
  },

  notificationDot: {
    position: "absolute",
    top: 9,
    right: 10,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#FACC15",
  },

  // Main Content
  content: {
    paddingHorizontal: 20,
    paddingTop: 26,
    paddingBottom: 30,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.text,
    letterSpacing: 0.2,
  },

  sectionSubtitle: {
    fontSize: 16,
    fontWeight: "400",
    color: Colors.textSecondary,
    marginTop: 5,
    lineHeight: 23,
  },

  // Statistics
  statisticsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 14,
    marginBottom: 30,
  },

  statisticCard: {
    width: "48.3%",
    minHeight: 150,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: 17,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  statisticIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  statisticValue: {
    fontSize: 30,
    fontWeight: "800",
    color: Colors.text,
    marginBottom: 5,
  },

  statisticTitle: {
    fontSize: 15,
    fontWeight: "500",
    color: Colors.textSecondary,
    lineHeight: 21,
    marginTop: 2,
  },

  // Quick Action
  quickActionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 17,
    gap: 14,
    marginBottom: 30,
  },

  quickActionIcon: {
    width: 54,
    height: 54,
    borderRadius: 15,
    backgroundColor: Colors.lightGreen,
    alignItems: "center",
    justifyContent: "center",
  },

  quickActionText: {
    flex: 1,
  },

  quickActionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.text,
    lineHeight: 24,
  },

  quickActionDescription: {
    fontSize: 15,
    fontWeight: "400",
    color: Colors.textSecondary,
    marginTop: 5,
    lineHeight: 22,
  },

  cardPressed: {
    opacity: 0.8,
  },

  seeAll: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.primary,
  },

  // Empty State
  emptyCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 20,
    paddingVertical: 28,
    alignItems: "center",
    marginBottom: 20,
  },

  emptyIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.lightGray,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: Colors.text,
    textAlign: "center",
  },

  emptyDescription: {
    fontSize: 15,
    fontWeight: "400",
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 23,
    marginTop: 8,
  },

  // Information Card
  informationCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: Colors.lightGreen,
    borderRadius: Radius.lg,
    padding: 18,
    gap: 13,
    marginTop: 2,
  },

  informationIcon: {
    paddingTop: 2,
  },

  informationText: {
    flex: 1,
  },

  informationTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.primary,
  },

  informationDescription: {
    fontSize: 15,
    fontWeight: "400",
    color: Colors.primary,
    lineHeight: 23,
    marginTop: 6,
  },

  // Application Version
  versionText: {
    fontSize: 14,
    fontWeight: "400",
    color: Colors.textSecondary,
    textAlign: "center",
    marginTop: 26,
  },
});
