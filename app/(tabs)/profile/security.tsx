import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Colors } from "../../../src/constants/theme";
import { accountService } from "../../../src/services/account.service";
import { securityStyles as styles } from "../../../src/styles/security.styles";

// =====================================================
// TYPES
// =====================================================

type NoticeType = "success" | "error" | "warning" | "info";

type NoticeData = {
  visible: boolean;
  type: NoticeType;
  title: string;
  message: string;
};

// =====================================================
// MAIN SCREEN
// =====================================================

export default function SecurityScreen() {
  // PASSWORD STATE
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // PASSWORD VISIBILITY
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // PROCESS STATE
  const [loading, setLoading] = useState(false);

  // CONFIRMATION MODAL
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);

  // NOTIFICATION MODAL
  const [notice, setNotice] = useState<NoticeData>({
    visible: false,
    type: "info",
    title: "",
    message: "",
  });

  // =====================================================
  // SHOW NOTIFICATION
  // =====================================================

  const showNotice = (type: NoticeType, title: string, message: string) => {
    setNotice({
      visible: true,
      type,
      title,
      message,
    });
  };

  const closeNotice = () => {
    setNotice((previous) => ({
      ...previous,
      visible: false,
    }));
  };

  // =====================================================
  // NOTICE APPEARANCE
  // =====================================================

  const getNoticeAppearance = () => {
    switch (notice.type) {
      case "success":
        return {
          icon: "checkmark-circle" as const,
          color: Colors.success,
          background: "#DCFCE7",
          button: Colors.primary,
          buttonText: "Mengerti",
        };

      case "error":
        return {
          icon: "close-circle" as const,
          color: Colors.danger,
          background: "#FEE2E2",
          button: Colors.danger,
          buttonText: "Tutup",
        };

      case "warning":
        return {
          icon: "alert-circle" as const,
          color: Colors.warning,
          background: "#FEF3C7",
          button: "#B45309",
          buttonText: "Periksa Kembali",
        };

      default:
        return {
          icon: "information-circle" as const,
          color: Colors.primary,
          background: Colors.lightGreen,
          button: Colors.primary,
          buttonText: "Mengerti",
        };
    }
  };

  // =====================================================
  // VALIDATE PASSWORD
  // =====================================================

  const handleChangePassword = () => {
    if (loading) return;

    if (!currentPassword || !newPassword || !confirmPassword) {
      showNotice(
        "warning",
        "Data Belum Lengkap",
        "Silakan lengkapi seluruh kolom password terlebih dahulu sebelum melanjutkan.",
      );
      return;
    }

    if (newPassword.length < 8) {
      showNotice(
        "warning",
        "Password Tidak Valid",
        "Password baru minimal terdiri dari 8 karakter. Silakan gunakan password yang lebih kuat.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      showNotice(
        "warning",
        "Konfirmasi Tidak Sesuai",
        "Konfirmasi password baru tidak sama. Periksa kembali kedua kolom password baru.",
      );
      return;
    }

    if (currentPassword === newPassword) {
      showNotice(
        "warning",
        "Password Tidak Berubah",
        "Password baru harus berbeda dari password saat ini. Silakan gunakan password yang lain.",
      );
      return;
    }

    setConfirmModalVisible(true);
  };

  // =====================================================
  // CLOSE CONFIRMATION MODAL
  // =====================================================

  const closeConfirmModal = () => {
    if (loading) return;

    setConfirmModalVisible(false);
  };

  // =====================================================
  // SUBMIT PASSWORD CHANGE
  // =====================================================

  const submitPasswordChange = async () => {
    if (loading) return;

    try {
      setLoading(true);

      const response = await accountService.changePassword({
        current_password: currentPassword,
        new_password: newPassword,
        new_password_confirmation: confirmPassword,
      });

      // Close confirmation modal.
      setConfirmModalVisible(false);

      // Reset password fields.
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      // Reset visibility.
      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);

      // Show success notification.
      showNotice(
        "success",
        "Password Berhasil Diubah",
        response.message ||
          "Password akun Anda telah berhasil diperbarui. Gunakan password baru saat login berikutnya.",
      );
    } catch (error: any) {
      const validationErrors = error.response?.data?.errors;

      let message =
        error.response?.data?.message ||
        error.message ||
        "Terjadi kesalahan ketika mengubah password. Silakan coba kembali.";

      // Get first Laravel validation error.
      if (validationErrors) {
        const firstError = Object.values(validationErrors)
          .flat()
          .find((value) => typeof value === "string");

        if (firstError) {
          message = String(firstError);
        }
      }

      setConfirmModalVisible(false);

      showNotice("error", "Gagal Mengubah Password", message);
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // PASSWORD INPUT COMPONENT
  // =====================================================

  const renderPasswordInput = (
    label: string,
    placeholder: string,
    value: string,
    onChangeText: (value: string) => void,
    visible: boolean,
    onToggleVisibility: () => void,
  ) => (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.placeholder}
          secureTextEntry={!visible}
          autoCapitalize="none"
          autoCorrect={false}
          editable={!loading}
          textContentType="none"
        />

        <TouchableOpacity
          style={styles.visibilityButton}
          onPress={onToggleVisibility}
          disabled={loading}
          activeOpacity={0.7}
        >
          <Ionicons
            name={visible ? "eye-off-outline" : "eye-outline"}
            size={21}
            color={Colors.textSecondary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  // =====================================================
  // RENDER
  // =====================================================

  const noticeAppearance = getNoticeAppearance();

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Keamanan Akun</Text>

          <Text style={styles.headerSubtitle}>
            Perbarui password untuk menjaga keamanan akun SI-PSR Mobile.
          </Text>
        </View>

        {/* SECURITY BANNER */}
        <View style={styles.securityBanner}>
          <View style={localStyles.bannerIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={26}
              color={Colors.primary}
            />
          </View>

          <View style={styles.securityBannerContent}>
            <Text style={styles.securityBannerTitle}>Lindungi Akun Anda</Text>

            <Text style={styles.securityBannerDescription}>
              Gunakan password yang kuat dan tidak mudah ditebak.
            </Text>
          </View>
        </View>

        {/* PASSWORD FORM */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Ubah Password</Text>

          {renderPasswordInput(
            "Password Saat Ini",
            "Masukkan password saat ini",
            currentPassword,
            setCurrentPassword,
            showCurrent,
            () => setShowCurrent(!showCurrent),
          )}

          {renderPasswordInput(
            "Password Baru",
            "Masukkan password baru",
            newPassword,
            setNewPassword,
            showNew,
            () => setShowNew(!showNew),
          )}

          {renderPasswordInput(
            "Konfirmasi Password Baru",
            "Ulangi password baru",
            confirmPassword,
            setConfirmPassword,
            showConfirm,
            () => setShowConfirm(!showConfirm),
          )}

          {/* PASSWORD REQUIREMENTS */}
          <View style={styles.passwordInfo}>
            <Text style={styles.passwordInfoTitle}>Ketentuan Password</Text>

            <Text style={styles.passwordInfoText}>• Minimal 8 karakter.</Text>

            <Text style={styles.passwordInfoText}>
              • Berbeda dari password saat ini.
            </Text>

            <Text style={styles.passwordInfoText}>
              • Konfirmasi harus sama dengan password baru.
            </Text>
          </View>

          {/* SUBMIT BUTTON */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              loading && styles.submitButtonDisabled,
            ]}
            onPress={handleChangePassword}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color={Colors.surface} />
            ) : (
              <>
                <Ionicons
                  name="lock-closed-outline"
                  size={19}
                  color={Colors.surface}
                />

                <Text style={styles.submitButtonText}>Ubah Password</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* FOOTER */}
        <View style={localStyles.footer}>
          <Ionicons
            name="information-circle-outline"
            size={17}
            color={Colors.textSecondary}
          />

          <Text style={styles.footerText}>
            Pastikan Anda tidak membagikan password kepada orang lain.
          </Text>
        </View>
      </ScrollView>

      {/* =================================================
          MODAL 1: KONFIRMASI PERUBAHAN PASSWORD
      ================================================= */}

      <Modal
        visible={confirmModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closeConfirmModal}
      >
        <View style={modalStyles.overlay}>
          <View style={modalStyles.container}>
            <View style={modalStyles.iconContainer}>
              <Ionicons
                name="shield-checkmark-outline"
                size={35}
                color={Colors.primary}
              />
            </View>

            <Text style={modalStyles.title}>Konfirmasi Perubahan Password</Text>

            <Text style={modalStyles.description}>
              Anda akan memperbarui password akun SI-PSR Mobile.
            </Text>

            <View style={modalStyles.infoBox}>
              <Ionicons
                name="information-circle-outline"
                size={21}
                color={Colors.primary}
              />

              <Text style={modalStyles.infoText}>
                Pastikan password baru sudah benar dan mudah Anda ingat.
                Perubahan ini akan berlaku untuk login berikutnya.
              </Text>
            </View>

            <View style={modalStyles.securityNote}>
              <Ionicons
                name="lock-closed-outline"
                size={16}
                color={Colors.textSecondary}
              />

              <Text style={modalStyles.securityNoteText}>
                Jangan bagikan password baru kepada siapa pun.
              </Text>
            </View>

            <View style={modalStyles.buttonContainer}>
              <TouchableOpacity
                style={modalStyles.cancelButton}
                onPress={closeConfirmModal}
                disabled={loading}
                activeOpacity={0.8}
              >
                <Text style={modalStyles.cancelButtonText}>
                  Periksa Kembali
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  modalStyles.confirmButton,
                  loading && modalStyles.confirmButtonDisabled,
                ]}
                onPress={submitPasswordChange}
                disabled={loading}
                activeOpacity={0.8}
              >
                {loading ? (
                  <ActivityIndicator size="small" color={Colors.surface} />
                ) : (
                  <>
                    <Ionicons
                      name="checkmark-circle-outline"
                      size={19}
                      color={Colors.surface}
                    />

                    <Text style={modalStyles.confirmButtonText}>
                      Ya, Ubah Password
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* =================================================
          MODAL 2: NOTIFICATION / ALERT
      ================================================= */}

      <Modal
        visible={notice.visible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closeNotice}
      >
        <View style={noticeStyles.overlay}>
          <View style={noticeStyles.container}>
            {/* ICON */}
            <View
              style={[
                noticeStyles.iconContainer,
                { backgroundColor: noticeAppearance.background },
              ]}
            >
              <Ionicons
                name={noticeAppearance.icon}
                size={35}
                color={noticeAppearance.color}
              />
            </View>

            {/* TITLE */}
            <Text style={noticeStyles.title}>{notice.title}</Text>

            {/* MESSAGE */}
            <Text style={noticeStyles.message}>{notice.message}</Text>

            {/* BUTTON */}
            <TouchableOpacity
              style={[
                noticeStyles.button,
                { backgroundColor: noticeAppearance.button },
              ]}
              onPress={closeNotice}
              activeOpacity={0.8}
            >
              <Text style={noticeStyles.buttonText}>
                {noticeAppearance.buttonText}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

// =====================================================
// LOCAL STYLES
// =====================================================

const localStyles = StyleSheet.create({
  bannerIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.lightGreen,
    justifyContent: "center",
    alignItems: "center",
  },

  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 18,
    marginBottom: 25,
    paddingHorizontal: 8,
  },
});

// =====================================================
// CONFIRMATION MODAL STYLES
// =====================================================

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.58)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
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

  securityNote: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 14,
  },

  securityNoteText: {
    flex: 1,
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 17,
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

  confirmButtonDisabled: {
    opacity: 0.7,
  },

  confirmButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.surface,
  },
});

// =====================================================
// NOTIFICATION MODAL STYLES
// =====================================================

const noticeStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.58)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 26,
  },

  container: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: Colors.surface,
    borderRadius: 22,
    paddingHorizontal: 24,
    paddingTop: 29,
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
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 19,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.text,
    textAlign: "center",
    lineHeight: 28,
    marginBottom: 11,
  },

  message: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textSecondary,
    textAlign: "center",
  },

  button: {
    width: "100%",
    height: 47,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },

  buttonText: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.surface,
  },
});
