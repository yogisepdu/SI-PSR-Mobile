import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";

import * as NavigationBar from "expo-navigation-bar";

import { Colors } from "../src/constants/theme";
import { authService } from "../src/services/auth.service";

export default function RootLayout() {
  const router = useRouter();

  const [isCheckingSession, setIsCheckingSession] = useState(true);

  // Pengaturan Full Screen Android.
  useEffect(() => {
    async function enableFullscreen() {
      if (Platform.OS === "android") {
        try {
          await NavigationBar.setVisibilityAsync("hidden");
        } catch (error) {
          console.warn("Gagal menyembunyikan Navigation Bar:", error);
        }
      }
    }

    enableFullscreen();
  }, []);

  // Pemeriksaan sesi autentikasi.
  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      try {
        const isAuthenticated = await authService.restoreSession();

        if (!isMounted) return;

        if (isAuthenticated) {
          router.replace("/(tabs)");
        } else {
          router.replace("/login");
        }
      } catch (error) {
        console.warn("Pemeriksaan sesi gagal:", error);

        if (!isMounted) return;

        router.replace("/login");
      } finally {
        if (isMounted) {
          setIsCheckingSession(false);
        }
      }
    };

    checkSession();

    return () => {
      isMounted = false;
    };
  }, [router]);

  // Tampilan selama pemeriksaan sesi.
  if (isCheckingSession) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar hidden />

        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>PSR</Text>
        </View>

        <Text style={styles.appTitle}>SI-PSR</Text>

        <Text style={styles.appDescription}>
          Monitoring Peremajaan Sawit Rakyat
        </Text>

        <ActivityIndicator
          size="small"
          color={Colors.primary}
          style={styles.loadingIndicator}
        />

        <Text style={styles.loadingText}>Memeriksa sesi Anda...</Text>

        <Text style={styles.footer}>SI-PSR Mobile • Versi 1.0.0</Text>
      </View>
    );
  }

  return (
    <>
      {/* Sembunyikan Status Bar Android */}
      <StatusBar hidden />

      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade",
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  logoContainer: {
    width: 82,
    height: 82,
    borderRadius: 22,
    backgroundColor: Colors.lightGreen,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  logoText: {
    fontSize: 26,
    fontWeight: "800",
    color: Colors.primary,
    letterSpacing: 1,
  },

  appTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: Colors.primary,
    letterSpacing: 1,
  },

  appDescription: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 6,
    textAlign: "center",
  },

  loadingIndicator: {
    marginTop: 38,
  },

  loadingText: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 12,
  },

  footer: {
    position: "absolute",
    bottom: 28,
    fontSize: 11,
    color: Colors.placeholder,
  },
});
