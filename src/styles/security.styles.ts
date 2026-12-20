import { StyleSheet } from "react-native";
import { Colors, Radius, Spacing } from "../constants/theme";

export const securityStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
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
    lineHeight: 20,
  },
  securityBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.lightGreen,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    marginBottom: Spacing.lg,
  },
  securityIcon: {
    fontSize: 27,
    marginRight: Spacing.md,
  },
  securityBannerContent: {
    flex: 1,
  },
  securityBannerTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.primary,
  },
  securityBannerDescription: {
    fontSize: 12,
    color: Colors.text,
    marginTop: 4,
    lineHeight: 18,
  },
  formCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: Spacing.lg,
  },
  inputGroup: {
    marginBottom: Spacing.md,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  inputContainer: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.surface,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    paddingVertical: 12,
  },
  visibilityButton: {
    paddingVertical: 8,
    paddingLeft: 8,
  },
  visibilityText: {
    fontSize: 11,
    fontWeight: "600",
    color: Colors.primary,
  },
  passwordInfo: {
    backgroundColor: Colors.lightGray,
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginTop: Spacing.sm,
  },
  passwordInfoTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 7,
  },
  passwordInfoText: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 21,
  },
  submitButton: {
    height: 50,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginTop: Spacing.lg,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: Colors.surface,
    fontSize: 14,
    fontWeight: "700",
  },
  footerText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.lg,
    lineHeight: 18,
  },
});

export const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.58)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  container: {
    width: "100%",
    maxWidth: 390,
    backgroundColor: Colors.surface,
    borderRadius: 24,
    paddingHorizontal: 23,
    paddingTop: 28,
    paddingBottom: 24,
    alignItems: "center",

    elevation: 12,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.16,
    shadowRadius: 15,
  },

  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.lightGreen,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 19,
  },

  title: {
    fontSize: 19,
    fontWeight: "700",
    color: Colors.text,
    textAlign: "center",
    lineHeight: 27,
    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 21,
  },

  infoBox: {
    width: "100%",
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#F0FDF4",
    borderWidth: 1,
    borderColor: "#DCFCE7",
    borderRadius: 13,
    padding: 13,
    marginTop: 21,
    gap: 10,
  },

  infoText: {
    flex: 1,
    fontSize: 12,
    color: "#166534",
    lineHeight: 19,
  },

  buttonContainer: {
    width: "100%",
    flexDirection: "column",
    gap: 10,
    marginTop: 25,
  },

  cancelButton: {
    width: "100%",
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    justifyContent: "center",
    alignItems: "center",
  },

  cancelButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.textSecondary,
  },

  confirmButton: {
    width: "100%",
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.primary,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  confirmButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.surface,
  },
});
