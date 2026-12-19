import { StyleSheet } from "react-native";
import { Colors, Radius } from "../constants/theme";

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  // Branding
  brandSection: {
    alignItems: "center",
    marginBottom: 32,
  },

  logo: {
    width: 82,
    height: 82,
    borderRadius: Radius.lg,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    overflow: "hidden",
  },

  logoImage: {
    width: 66,
    height: 66,
  },

  brandTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: Colors.primary,
    letterSpacing: 1.5,
  },

  brandSubtitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.text,
    textAlign: "center",
    marginTop: 7,
  },

  brandDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: "center",
  },

  // Form Card
  formCard: {
    backgroundColor: Colors.surface,
    padding: 24,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  formHeader: {
    marginBottom: 26,
  },

  welcome: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.text,
  },

  description: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 8,
    lineHeight: 20,
  },

  // Input
  inputGroup: {
    marginBottom: 20,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 9,
  },

  inputContainer: {
    height: 54,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    gap: 10,
  },

  input: {
    flex: 1,
    height: "100%",
    fontSize: 14,
    color: Colors.text,
    paddingVertical: 0,
  },

  eyeButton: {
    width: 36,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
  },

  // Login Button
  loginButton: {
    height: 54,
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },

  loginButtonPressed: {
    opacity: 0.85,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginTop: 22,
    marginBottom: 18,
  },

  // Footer Card
  footerCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },

  footerCardText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },

  // Footer
  footer: {
    textAlign: "center",
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 28,
  },
});
