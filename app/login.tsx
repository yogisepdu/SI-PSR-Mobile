import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { Colors } from "../src/constants/theme";
import { loginStyles as styles } from "../src/styles/login.styles";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      console.log("Email dan password wajib diisi.");
      return;
    }

    // Simulasi login berhasil.
    router.replace("/(tabs)");
  };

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
              />

              <Pressable
                onPress={() => setShowPassword((previous) => !previous)}
                style={styles.eyeButton}
                hitSlop={10}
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
            style={({ pressed }) => [
              styles.loginButton,
              pressed && styles.loginButtonPressed,
            ]}
          >
            <Text style={styles.loginButtonText}>MASUK</Text>

            <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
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
    </KeyboardAvoidingView>
  );
}
