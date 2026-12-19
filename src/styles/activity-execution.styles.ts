import { StyleSheet } from "react-native";
import { Colors, Radius } from "../constants/theme";

export const activityExecutionStyles = StyleSheet.create({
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
    paddingBottom: 26,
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
    marginBottom: 17,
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
    marginBottom: 17,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: 15,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
    marginBottom: 9,
  },

  input: {
    minHeight: 52,
    backgroundColor: Colors.lightGray,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 11,
    paddingHorizontal: 14,
    fontSize: 16,
    color: Colors.text,
  },

  inputMultiline: {
    minHeight: 105,
    textAlignVertical: "top",
    paddingTop: 13,
  },

  fieldDescription: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    marginTop: 7,
  },

  activityOption: {
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    marginBottom: 11,
  },

  activityOptionActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.lightGreen,
  },

  activityOptionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.text,
  },

  activityOptionDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginTop: 5,
  },

  unitText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: "600",
    marginTop: 7,
  },

  documentButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: Colors.primary,
    borderRadius: 12,
    padding: 18,
    backgroundColor: Colors.lightGreen,
  },

  documentButtonText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.primary,
  },

  primaryButton: {
    backgroundColor: Colors.primary,
    borderRadius: 13,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
  },

  primaryButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  secondaryButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 13,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 9,
    marginTop: 11,
  },

  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.primary,
  },

  noteText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 14,
  },
});
