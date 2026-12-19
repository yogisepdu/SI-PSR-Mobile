import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Colors } from "../src/constants/theme";
import { authService } from "../src/services/auth.service";
import { loginStyles as styles } from "../src/styles/login.styles";

type AlertType = "error" | "warning" | "success";

type AlertConfig = {
  visible: boolean;
  title: string;
  message: string;
  type: AlertType;
};

const alertTheme = {
  error: {
    icon: "close-circle-outline" as const,
    color: "#DC2626",
    background: "#FEE2E2",
    button: "#14532D",
  },
  warning: {
    icon: "alert-circle-outline" as const,
    color: "#D97706",
    background: "#FEF3C7",
    button: "#14532D",
  },
  success: {
    icon: "checkmark-circle-outline" as const,
    color: "#16A34A",
    background: "#DCFCE7",
    button: "#14532D",
  },
};

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [alertConfig, setAlertConfig] = useState<AlertConfig>({
    visible: false,
    title: "",
    message: "",
    type: "error",
  });

  const showCustomAlert = (
    title: string,
    message: string,
    type: AlertType = "error",
  ) => {
    setAlertConfig({
      visible: true,
      title,
      message,
      type,
    });
  };

  const closeAlert = () => {
    setAlertConfig((previous) => ({
      ...previous,
      visible: false,
    }));
  };

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      showCustomAlert(
        "Data Belum Lengkap",
        "Silakan masukkan alamat email dan password untuk melanjutkan.",
        "warning",
      );
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      showCustomAlert(
        "Email Tidak Valid",
        "Periksa kembali alamat email yang kamu masukkan.",
        "warning",
      );
      return;
    }

    try {
      setIsLoading(true);

      const response = await authService.login({
        email: email.trim(),
        password,
      });

      if (response.success) {
        router.replace("/(tabs)");
      }
    } catch (error: any) {
      let message = "Terjadi kesalahan saat login.";

      if (error.response) {
        const status = error.response.status;
        const data = error.response.data;

        if (status === 422) {
          message =
            data.errors?.email?.[0] ||
            data.message ||
            "Email atau password tidak sesuai.";
        } else if (status === 403) {
          message =
            data.message || "Akun Anda tidak memiliki akses ke aplikasi.";
        } else if (status === 500) {
          message = "Terjadi kesalahan pada server. Silakan coba kembali.";
        } else {
          message =
            data.message || "Login gagal. Silakan periksa kembali akun Anda.";
        }
      } else if (error.code === "ECONNABORTED") {
        message = "Koneksi ke server terlalu lama. Silakan coba kembali.";
      } else if (error.message === "Network Error") {
        message =
          "Tidak dapat terhubung ke server. Pastikan server Laravel berjalan.";
      } else if (error.message) {
        message = error.message;
      }

      showCustomAlert("Login Gagal", message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  const currentAlertTheme = alertTheme[alertConfig.type];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* BRANDING */}
        <View style={styles.brandSection}>
          <View style={styles.logo}>
            <Image
              source={require("../assets/images/logo.png")}
              style={styles.logoImage}
              resizeMode="contain"
              accessibilityLabel="Logo PSR"
            />
          </View>

          <Text style={styles.brandTitle}>SI-PSR</Text>

          <Text style={styles.brandSubtitle}>
            Monitoring Peremajaan Sawit Rakyat
          </Text>

          <Text style={styles.brandDescription}>
            Sistem Informasi Monitoring Program PSR
          </Text>
        </View>

        {/* FORM LOGIN */}
        <View style={styles.formCard}>
          <View style={styles.formHeader}>
            <Text style={styles.welcome}>Selamat Datang</Text>

            <Text style={styles.description}>
              Silakan masuk menggunakan akun Petugas Anda.
            </Text>
          </View>

          {/* EMAIL */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="mail-outline"
                size={20}
                color={Colors.textSecondary}
              />

              <TextInput
                style={styles.input}
                placeholder="Masukkan alamat email"
                placeholderTextColor={Colors.placeholder}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                editable={!isLoading}
                returnKeyType="next"
              />
            </View>
          </View>

          {/* PASSWORD */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={Colors.textSecondary}
              />

              <TextInput
                style={styles.input}
                placeholder="Masukkan password"
                placeholderTextColor={Colors.placeholder}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="current-password"
                editable={!isLoading}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />

              <Pressable
                onPress={() => setShowPassword((previous) => !previous)}
                style={styles.eyeButton}
                hitSlop={10}
                disabled={isLoading}
                accessibilityRole="button"
                accessibilityLabel={
                  showPassword ? "Sembunyikan password" : "Lihat password"
                }
              >
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={22}
                  color={Colors.textSecondary}
                />
              </Pressable>
            </View>
          </View>

          {/* TOMBOL MASUK */}
          <Pressable
            onPress={handleLogin}
            disabled={isLoading}
            style={({ pressed }) => [
              styles.loginButton,
              pressed && !isLoading && styles.loginButtonPressed,
              isLoading && { opacity: 0.7 },
            ]}
          >
            {isLoading ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.loginButtonText}>MASUK</Text>

                <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
              </>
            )}
          </Pressable>

          <View style={styles.divider} />

          <View style={styles.footerCard}>
            <Ionicons
              name="shield-checkmark-outline"
              size={16}
              color={Colors.secondary}
            />

            <Text style={styles.footerCardText}>
              Aplikasi khusus Petugas Program PSR
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>SI-PSR Mobile • Versi 1.0.0</Text>
      </ScrollView>

      {/* CUSTOM ALERT MODAL */}
      <Modal
        visible={alertConfig.visible}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={closeAlert}
      >
        <View style={styles.overlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={closeAlert} />

          <View style={styles.card}>
            {/* CLOSE BUTTON */}
            <Pressable
              onPress={closeAlert}
              style={styles.closeButton}
              hitSlop={10}
            >
              <Ionicons name="close" size={20} color="#64748B" />
            </Pressable>

            {/* STATUS ICON */}
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: currentAlertTheme.background },
              ]}
            >
              <Ionicons
                name={currentAlertTheme.icon}
                size={36}
                color={currentAlertTheme.color}
              />
            </View>

            {/* MESSAGE */}
            <Text style={styles.title}>{alertConfig.title}</Text>

            <Text style={styles.message}>{alertConfig.message}</Text>

            {/* ACTION BUTTON */}
            <Pressable
              onPress={closeAlert}
              style={({ pressed }) => [
                styles.button,
                {
                  backgroundColor: currentAlertTheme.button,
                },
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>MENGERTI</Text>

              <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
            </Pressable>

            <Text style={styles.footerText}>
              SI-PSR Mobile • Sistem Informasi PSR
            </Text>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}
