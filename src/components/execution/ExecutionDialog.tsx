// src/components/execution/ExecutionDialog.tsx

import { Ionicons } from "@expo/vector-icons";
import { Modal, Text, TouchableOpacity, View } from "react-native";

import { styles } from "../../styles/execute.styles";

export type DialogType = "success" | "error" | "warning" | "info";

export type DialogState = {
  visible: boolean;
  type: DialogType;
  title: string;
  message: string;
  buttonText: string;
  onConfirm?: () => void;
};

type ExecutionDialogProps = {
  dialog: DialogState;
  onClose: () => void;
};

const dialogConfig: Record<
  DialogType,
  {
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
    background: string;
  }
> = {
  success: {
    icon: "checkmark-circle",
    color: "#16A34A",
    background: "#DCFCE7",
  },
  error: {
    icon: "close-circle",
    color: "#DC2626",
    background: "#FEE2E2",
  },
  warning: {
    icon: "alert-circle",
    color: "#D97706",
    background: "#FEF3C7",
  },
  info: {
    icon: "information-circle",
    color: "#14532D",
    background: "#DCFCE7",
  },
};

export default function ExecutionDialog({
  dialog,
  onClose,
}: ExecutionDialogProps) {
  const config = dialogConfig[dialog.type];

  return (
    <Modal
      visible={dialog.visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.modalOverlay}>
        <View style={styles.dialogCard}>
          <View
            style={[
              styles.dialogIconContainer,
              { backgroundColor: config.background },
            ]}
          >
            <Ionicons name={config.icon} size={34} color={config.color} />
          </View>

          <Text style={styles.dialogTitle}>{dialog.title}</Text>

          <Text style={styles.dialogMessage}>{dialog.message}</Text>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.dialogButton}
            onPress={onClose}
          >
            <Text style={styles.dialogButtonText}>{dialog.buttonText}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
