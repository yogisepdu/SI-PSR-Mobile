import { StyleSheet } from "react-native";
import { Colors, Radius, Spacing } from "../constants/theme";

export const notificationStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  contentContainer: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },

  // Loading
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },

  loadingText: {
    marginTop: Spacing.md,
    fontSize: 14,
    color: Colors.textSecondary,
  },

  // Header
  header: {
    marginBottom: Spacing.lg,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.text,
  },

  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 5,
  },

  // Card
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md,
  },

  // Main notification setting
  mainSetting: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
  },

  mainIcon: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.lightGray,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },

  iconText: {
    fontSize: 20,
  },

  mainContent: {
    flex: 1,
    marginRight: Spacing.sm,
  },

  mainTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.text,
  },

  mainDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },

  // Notification section
  section: {
    marginTop: Spacing.lg,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: Spacing.sm,
  },

  // Individual settings
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
  },

  settingContent: {
    flex: 1,
    paddingRight: Spacing.md,
  },

  settingTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
  },

  settingDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },

  separator: {
    height: 1,
    backgroundColor: Colors.border,
  },

  // Information
  infoCard: {
    backgroundColor: Colors.lightGreen,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginTop: Spacing.lg,
  },

  infoTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.primary,
  },

  infoDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: Colors.text,
    marginTop: 5,
  },

  // Save status
  saveStatus: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    marginTop: Spacing.lg,
  },

  saveStatusText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
});
