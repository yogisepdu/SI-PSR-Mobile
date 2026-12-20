import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Colors } from "../../../src/constants/theme";
import { authService } from "../../../src/services/auth.service";
import { profileStyles as styles } from "../../../src/styles/profile.styles";
import type { AuthUser } from "../../../src/types/auth.types";

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];

export default function ProfileScreen() {
  const router = useRouter();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  // =====================================================
  // LOAD PROFILE
  // =====================================================

  const loadProfile = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const profile = await authService.getMe();
      setUser(profile);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          "Gagal mengambil informasi profil. Periksa koneksi internet Anda.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, [loadProfile]),
  );

  // =====================================================
  // GET INITIALS
  // =====================================================

  const getInitials = (name: string) => {
    if (!name?.trim()) {
      return "PT";
    }

    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("");
  };

  // =====================================================
  // LOGOUT MODAL
  // =====================================================

  const openLogoutModal = () => {
    if (loggingOut) return;
    setLogoutModalVisible(true);
  };

  const closeLogoutModal = () => {
    if (loggingOut) return;
    setLogoutModalVisible(false);
  };

  // =====================================================
  // CONFIRM LOGOUT
  // =====================================================

  const confirmLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await authService.logout();
    } catch {
      // Token lokal tetap dihapus oleh authService.logout().
      // Pengguna tetap dapat keluar jika server tidak dapat dihubungi.
    } finally {
      setLoggingOut(false);
      setLogoutModalVisible(false);
      router.replace("/login");
    }
  };

  // =====================================================
  // RENDER MENU
  // =====================================================

  const renderMenu = (
    icon: IoniconName,
    title: string,
    description: string,
    onPress?: () => void,
  ) => (
    <TouchableOpacity
      style={styles.menuItem}
      activeOpacity={0.7}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.menuIcon}>
        <Ionicons name={icon} size={22} color={Colors.primary} />
      </View>

      <View style={styles.menuContent}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuDescription}>{description}</Text>
      </View>

      {onPress ? (
        <Ionicons
          name="chevron-forward"
          size={20}
          color={Colors.textSecondary}
        />
      ) : null}
    </TouchableOpacity>
  );

  // =====================================================
  // LOADING
  // =====================================================

  if (loading && !user) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Memuat profil...</Text>
      </View>
    );
  }

  // =====================================================
  // MAIN CONTENT
  // =====================================================

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil</Text>
          <Text style={styles.headerSubtitle}>
            Informasi akun dan pengaturan aplikasi
          </Text>
        </View>

        {/* ERROR */}
        {error ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorText}>{error}</Text>

            <TouchableOpacity
              onPress={loadProfile}
              activeOpacity={0.7}
              disabled={loading}
            >
              <Text style={styles.retryText}>
                {loading ? "Memuat..." : "Coba Lagi"}
              </Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {/* PROFILE CARD */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user ? getInitials(user.name) : "PT"}
            </Text>
          </View>

          <Text style={styles.userName}>{user?.name || "Nama Petugas"}</Text>

          <Text style={styles.userEmail}>{user?.email || "-"}</Text>

          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>PETUGAS LAPANGAN</Text>
          </View>
        </View>

        {/* INFORMASI AKUN */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informasi Akun</Text>

          <View style={styles.card}>
            {/* NAMA */}
            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="person-outline"
                  size={21}
                  color={Colors.primary}
                />
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Nama Lengkap</Text>
                <Text style={styles.infoValue}>{user?.name || "-"}</Text>
              </View>
            </View>

            <View style={styles.separator} />

            {/* EMAIL */}
            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="mail-outline"
                  size={21}
                  color={Colors.primary}
                />
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Alamat Email</Text>
                <Text style={styles.infoValue}>{user?.email || "-"}</Text>
              </View>
            </View>

            <View style={styles.separator} />

            {/* ROLE */}
            <View style={styles.infoItem}>
              <View style={styles.infoIcon}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={21}
                  color={Colors.primary}
                />
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Hak Akses</Text>
                <Text style={styles.infoValue}>Petugas Lapangan</Text>
              </View>
            </View>
          </View>
        </View>

        {/* PENGATURAN */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pengaturan</Text>

          <View style={styles.card}>
            {renderMenu(
              "notifications-outline",
              "Notifikasi",
              "Pengaturan pemberitahuan aplikasi",
              () => router.push("/(tabs)/profile/notifications"),
            )}

            <View style={styles.separator} />

            {renderMenu(
              "lock-closed-outline",
              "Keamanan Akun",
              "Ubah password akun Anda",
              () => router.push("/(tabs)/profile/security"),
            )}
          </View>
        </View>

        {/* TENTANG APLIKASI */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tentang Aplikasi</Text>

          <View style={styles.card}>
            <View style={styles.menuItem}>
              <View style={styles.menuIcon}>
                <Ionicons
                  name="information-circle-outline"
                  size={22}
                  color={Colors.primary}
                />
              </View>

              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>SI-PSR Mobile</Text>

                <Text style={styles.menuDescription}>
                  Aplikasi Monitoring Program Peremajaan Sawit Rakyat
                </Text>
              </View>
            </View>

            <View style={styles.separator} />

            <View style={styles.versionItem}>
              <Text style={styles.versionLabel}>Versi Aplikasi</Text>
              <Text style={styles.versionValue}>1.0.0</Text>
            </View>
          </View>
        </View>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.8}
          onPress={openLogoutModal}
          disabled={loggingOut}
        >
          <Ionicons name="log-out-outline" size={22} color={Colors.danger} />

          <Text style={styles.logoutText}>Keluar dari Akun</Text>
        </TouchableOpacity>

        {/* FOOTER */}
        <Text style={styles.footerText}>SI-PSR Mobile © 2026</Text>
      </ScrollView>

      {/* =====================================================
          LOGOUT CONFIRMATION MODAL
      ===================================================== */}

      <Modal
        visible={logoutModalVisible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closeLogoutModal}
      >
        <View style={modalStyles.overlay}>
          <View style={modalStyles.container}>
            {/* ICON */}
            <View style={modalStyles.iconContainer}>
              <Ionicons
                name="log-out-outline"
                size={34}
                color={Colors.danger}
              />
            </View>

            {/* TITLE */}
            <Text style={modalStyles.title}>Konfirmasi Keluar</Text>

            {/* DESCRIPTION */}
            <Text style={modalStyles.description}>
              Apakah Anda yakin ingin keluar dari akun SI-PSR Mobile?
            </Text>

            <Text style={modalStyles.note}>
              Anda harus login kembali untuk mengakses aplikasi.
            </Text>

            {/* ACTION BUTTONS */}
            <View style={modalStyles.buttonContainer}>
              <TouchableOpacity
                style={modalStyles.cancelButton}
                activeOpacity={0.8}
                onPress={closeLogoutModal}
                disabled={loggingOut}
              >
                <Text style={modalStyles.cancelButtonText}>Batal</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={modalStyles.confirmButton}
                activeOpacity={0.8}
                onPress={confirmLogout}
                disabled={loggingOut}
              >
                {loggingOut ? (
                  <ActivityIndicator size="small" color={Colors.surface} />
                ) : (
                  <>
                    <Ionicons
                      name="log-out-outline"
                      size={18}
                      color={Colors.surface}
                    />

                    <Text style={modalStyles.confirmButtonText}>
                      Ya, Keluar
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

// =====================================================
// MODAL STYLES
// =====================================================

import { StyleSheet } from "react-native";

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 28,
  },

  container: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: Colors.surface,
    borderRadius: 22,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
    alignItems: "center",
    elevation: 10,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },

  iconContainer: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.text,
    textAlign: "center",
    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    color: Colors.textSecondary,
    textAlign: "center",
  },

  note: {
    fontSize: 12,
    lineHeight: 18,
    color: Colors.placeholder,
    textAlign: "center",
    marginTop: 10,
  },

  buttonContainer: {
    flexDirection: "row",
    width: "100%",
    gap: 12,
    marginTop: 26,
  },

  cancelButton: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.surface,
  },

  cancelButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textSecondary,
  },

  confirmButton: {
    flex: 1,
    height: 46,
    borderRadius: 12,
    backgroundColor: Colors.danger,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
  },

  confirmButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.surface,
  },
});
