import { StyleSheet } from "react-native";
import { Colors, Radius, Spacing } from "../constants/theme";

export const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  contentContainer: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },

  loadingText: {
    marginTop: Spacing.md,
    color: Colors.textSecondary,
    fontSize: 14,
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

  // Error
  errorCard: {
    backgroundColor: "#FEF2F2",
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },

  errorText: {
    color: Colors.danger,
    fontSize: 13,
  },

  retryText: {
    color: Colors.primary,
    fontWeight: "700",
    marginTop: 10,
  },

  // Profile Card
  profileCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    alignItems: "center",
    marginBottom: Spacing.lg,
  },

  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: Colors.lightGreen,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.md,
  },

  avatarText: {
    fontSize: 27,
    fontWeight: "700",
    color: Colors.primary,
  },

  userName: {
    fontSize: 19,
    fontWeight: "700",
    color: Colors.text,
    textAlign: "center",
  },

  userEmail: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 5,
  },

  roleBadge: {
    backgroundColor: Colors.lightGreen,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: Radius.xl,
    marginTop: Spacing.md,
  },

  roleText: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  // Section
  section: {
    marginBottom: Spacing.lg,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: Spacing.sm,
  },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md,
  },

  // Account Information
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
  },

  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.lightGray,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },

  infoIconText: {
    fontSize: 18,
  },

  infoContent: {
    flex: 1,
  },

  infoLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },

  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
  },

  separator: {
    height: 1,
    backgroundColor: Colors.border,
  },

  // Menu
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
  },

  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.lightGray,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },

  menuIconText: {
    fontSize: 18,
  },

  menuContent: {
    flex: 1,
  },

  menuTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
  },

  menuDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },

  chevron: {
    fontSize: 24,
    color: Colors.placeholder,
    marginLeft: 8,
  },

  // Application Version
  versionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
  },

  versionLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
  },

  versionValue: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text,
  },

  // Logout
  logoutButton: {
    height: 52,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: "#FECACA",
    backgroundColor: Colors.surface,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: Spacing.sm,
  },

  logoutIcon: {
    fontSize: 20,
    color: Colors.danger,
  },

  logoutText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.danger,
  },

  footerText: {
    textAlign: "center",
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: Spacing.lg,
  },
});
