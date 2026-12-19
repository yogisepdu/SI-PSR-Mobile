// src/styles/execute.styles.ts

import { StyleSheet } from "react-native";
import { Colors, Radius, Spacing } from "../constants/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.lg,
  },

  loadingText: {
    marginTop: Spacing.md,
    color: Colors.textSecondary,
    fontSize: 14,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.lightGray,
    marginRight: Spacing.md,
  },

  headerTextContainer: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text,
  },

  headerSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 3,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: Spacing.md,
    paddingBottom: 40,
  },

  sectionCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },

  sectionIcon: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    backgroundColor: Colors.lightGreen,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.text,
    flexShrink: 1,
  },

  fieldLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: Colors.textSecondary,
    marginBottom: 6,
  },

  informationValue: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
  },

  informationDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.sm,
  },

  helperText: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginBottom: Spacing.md,
  },

  selectionCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    backgroundColor: Colors.surface,
  },

  selectionCardActive: {
    borderColor: Colors.primary,
    backgroundColor: "#F0FDF4",
  },

  selectionMain: {
    flex: 1,
    marginHorizontal: Spacing.sm,
  },

  selectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
  },

  selectionTitleActive: {
    color: Colors.primary,
  },

  selectionDescription: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 17,
  },

  stageCode: {
    minWidth: 48,
    height: 38,
    borderRadius: Radius.sm,
    backgroundColor: Colors.lightGray,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },

  stageCodeText: {
    fontSize: 12,
    fontWeight: "700",
    color: Colors.primary,
  },

  categoryCode: {
    minWidth: 36,
    height: 36,
    borderRadius: Radius.sm,
    backgroundColor: Colors.lightGreen,
    alignItems: "center",
    justifyContent: "center",
  },

  categoryCodeText: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.primary,
  },

  selectedLandInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.sm,
  },

  selectedLandText: {
    marginLeft: 6,
    color: Colors.success,
    fontSize: 12,
    fontWeight: "600",
  },

  budgetCard: {
    backgroundColor: "#F0FDF4",
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: "#BBF7D0",
  },

  budgetHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  budgetIcon: {
    width: 38,
    height: 38,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },

  budgetHeaderText: {
    flex: 1,
    marginLeft: Spacing.sm,
  },

  budgetTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.text,
  },

  budgetSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 3,
  },

  budgetStats: {
    flexDirection: "row",
    marginTop: Spacing.md,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#BBF7D0",
  },

  budgetStatItem: {
    flex: 1,
  },

  budgetStatDivider: {
    width: 1,
    backgroundColor: "#BBF7D0",
    marginHorizontal: Spacing.md,
  },

  budgetStatLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
  },

  budgetStatValue: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.primary,
    marginTop: 5,
  },

  budgetGroupName: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: Spacing.sm,
  },

  activityOption: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },

  activityOptionActive: {
    borderColor: Colors.primary,
    backgroundColor: "#F0FDF4",
  },

  activityOptionMain: {
    flex: 1,
    paddingRight: Spacing.sm,
  },

  activityCode: {
    fontSize: 11,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: 4,
  },

  activityName: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.text,
  },

  activityBudgetText: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 5,
  },

  inputCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.primary,
  },

  inputCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },

  inputCardHeaderText: {
    flex: 1,
  },

  inputActivityName: {
    color: Colors.textSecondary,
    fontSize: 12,
    marginTop: 4,
  },

  volumeInfo: {
    backgroundColor: Colors.lightGray,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },

  volumeInfoLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
  },

  volumeInfoValue: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: "700",
    marginTop: 5,
  },

  volumeInputRow: {
    flexDirection: "row",
    marginBottom: Spacing.md,
  },

  volumeInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    fontSize: 15,
    color: Colors.text,
    backgroundColor: Colors.surface,
  },

  unitContainer: {
    minWidth: 65,
    marginLeft: Spacing.sm,
    borderRadius: Radius.md,
    backgroundColor: Colors.lightGray,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.sm,
  },

  unitText: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: "600",
  },

  notesInput: {
    minHeight: 90,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
    fontSize: 14,
    color: Colors.text,
    marginBottom: Spacing.md,
    backgroundColor: Colors.surface,
  },

  formButtonRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.lg,
    gap: Spacing.md,
  },

  addActivityButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    paddingHorizontal: Spacing.md,
  },

  addActivityButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 8,
  },

  cancelEditButton: {
    minHeight: 52,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.lightGray,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.md,
    marginRight: 0,
  },

  cancelEditText: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.textSecondary,
  },

  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  countBadge: {
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.lightGreen,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 7,
  },

  countBadgeText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: "700",
  },

  emptyList: {
    alignItems: "center",
    paddingVertical: Spacing.lg,
  },

  emptyListTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.text,
    marginTop: Spacing.sm,
  },

  emptyDescription: {
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 5,
  },

  emptyBox: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    backgroundColor: Colors.lightGray,
    borderRadius: Radius.md,
  },

  executionItem: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },

  executionItemTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  executionNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.lightGreen,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm,
  },

  executionNumberText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: "700",
  },

  executionItemInfo: {
    flex: 1,
  },

  executionCode: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: "700",
  },

  executionName: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: "600",
    marginTop: 3,
  },

  executionCategory: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginTop: 4,
  },

  executionActions: {
    flexDirection: "row",
  },

  smallActionButton: {
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    backgroundColor: Colors.lightGray,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 5,
  },

  executionItemBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderColor: Colors.border,
  },

  executionAmount: {
    alignItems: "flex-end",
  },

  executionMetaLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
  },

  executionMetaValue: {
    fontSize: 13,
    color: Colors.text,
    fontWeight: "700",
    marginTop: 4,
  },

  executionNotes: {
    backgroundColor: Colors.lightGray,
    borderRadius: Radius.sm,
    padding: Spacing.sm,
    marginTop: Spacing.sm,
  },

  executionNotesText: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 18,
  },

  summaryCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },

  summaryTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.text,
    marginBottom: Spacing.md,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
  },

  summaryLabel: {
    color: Colors.textSecondary,
    fontSize: 13,
  },

  summaryValue: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: "600",
  },

  summaryDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.sm,
  },

  totalAmountLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
  },

  totalAmountValue: {
    color: Colors.primary,
    fontSize: 22,
    fontWeight: "800",
    marginTop: 5,
  },

  bottomActions: {
    flexDirection: "row",
    marginBottom: Spacing.md,
  },

  saveDraftButton: {
    flex: 1,
    minHeight: 48,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.sm,
  },

  saveDraftText: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: "700",
    marginLeft: 6,
  },

  submitButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  submitButtonDisabled: {
    opacity: 0.45,
  },

  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
    marginLeft: 6,
  },

  bottomNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 3,
  },

  bottomNoteText: {
    flex: 1,
    color: Colors.textSecondary,
    fontSize: 11,
    lineHeight: 17,
    marginLeft: 7,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.48)",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.lg,
  },

  dialogCard: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    alignItems: "center",
  },

  dialogIconContainer: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },

  dialogTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },

  dialogMessage: {
    color: Colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    marginTop: Spacing.sm,
  },

  dialogButton: {
    width: "100%",
    minHeight: 46,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.lg,
  },

  dialogButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },

  primaryButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    marginTop: Spacing.md,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },

  emptyTitle: {
    color: Colors.text,
    fontSize: 17,
    fontWeight: "700",
    marginTop: Spacing.md,
    textAlign: "center",
  },
});
