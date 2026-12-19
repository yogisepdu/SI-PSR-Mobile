import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";

import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";

import { Colors } from "../../src/constants/theme";
import { dashboardService } from "../../src/services/dashboard.service";
import { homeStyles as styles } from "../../src/styles/home.styles";

import type { AuthUser } from "../../src/types/auth.types";
import type { DashboardData } from "../../src/types/dashboard.types";

const initialStatistics: DashboardData = {
  farmerCount: 0,
  landCount: 0,
  pendingReviewCount: 0,
  approvedCount: 0,
};

export default function HomeScreen() {
  const router = useRouter();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [statistics, setStatistics] =
    useState<DashboardData>(initialStatistics);

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadDashboard = useCallback(async (refresh = false) => {
    try {
      if (refresh) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      setErrorMessage("");

      const result = await dashboardService.getDashboard();

      setUser(result.user);
      setStatistics(result.statistics);
    } catch (error: any) {
      console.error("Dashboard error:", error.response?.data || error.message);

      setErrorMessage(
        error.response?.data?.message ||
          "Tidak dapat mengambil data Beranda. Periksa koneksi internet Anda.",
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const dashboardStatistics = [
    {
      title: "Petani Binaan",
      value: statistics.farmerCount,
      icon: "people-outline" as const,
      color: Colors.primary,
      background: Colors.lightGreen,
    },
    {
      title: "Lahan Binaan",
      value: statistics.landCount,
      icon: "map-outline" as const,
      color: "#2563EB",
      background: "#DBEAFE",
    },
    {
      title: "Menunggu Review",
      value: statistics.pendingReviewCount,
      icon: "time-outline" as const,
      color: Colors.warning,
      background: "#FEF3C7",
    },
    {
      title: "Disetujui",
      value: statistics.approvedCount,
      icon: "checkmark-circle-outline" as const,
      color: Colors.success,
      background: "#DCFCE7",
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => loadDashboard(true)}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.greetingSection}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={30} color={Colors.primary} />
              </View>

              <View style={styles.greetingText}>
                <Text style={styles.greetingLabel}>Selamat datang,</Text>

                <Text style={styles.userName}>
                  {user?.name || "Petugas PSR"}
                </Text>

                <Text style={styles.greetingDescription}>
                  Semangat menjalankan kegiatan hari ini.
                </Text>
              </View>
            </View>

            <Pressable
              style={styles.notificationButton}
              onPress={() => console.log("Notifikasi")}
              accessibilityRole="button"
              accessibilityLabel="Notifikasi"
            >
              <Ionicons
                name="notifications-outline"
                size={25}
                color="#FFFFFF"
              />

              <View style={styles.notificationDot} />
            </Pressable>
          </View>
        </View>

        {/* CONTENT */}
        <View style={styles.content}>
          {/* STATISTICS */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Ringkasan Aktivitas</Text>

              <Text style={styles.sectionSubtitle}>
                Informasi kegiatan penugasan Anda
              </Text>
            </View>
          </View>

          {isLoading ? (
            <View style={styles.statisticsGrid}>
              {dashboardStatistics.map((item) => (
                <View key={item.title} style={styles.statisticCard}>
                  <ActivityIndicator size="small" color={Colors.primary} />

                  <Text style={styles.statisticTitle}>{item.title}</Text>
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.statisticsGrid}>
              {dashboardStatistics.map((item) => (
                <View key={item.title} style={styles.statisticCard}>
                  <View
                    style={[
                      styles.statisticIcon,
                      { backgroundColor: item.background },
                    ]}
                  >
                    <Ionicons name={item.icon} size={23} color={item.color} />
                  </View>

                  <Text style={styles.statisticValue}>{item.value}</Text>

                  <Text style={styles.statisticTitle}>{item.title}</Text>
                </View>
              ))}
            </View>
          )}

          {/* ERROR MESSAGE */}
          {!!errorMessage && (
            <View
              style={{
                backgroundColor: "#FEF2F2",
                borderRadius: 12,
                padding: 14,
                marginTop: 14,
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Ionicons
                name="alert-circle-outline"
                size={22}
                color={Colors.danger}
              />

              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 13,
                    color: Colors.danger,
                    lineHeight: 19,
                  }}
                >
                  {errorMessage}
                </Text>
              </View>

              <Pressable onPress={() => loadDashboard()}>
                <Ionicons name="refresh" size={20} color={Colors.danger} />
              </Pressable>
            </View>
          )}

          {/* QUICK ACTION */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Akses Cepat</Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.quickActionCard,
              pressed && styles.cardPressed,
            ]}
            onPress={() => router.push("/(tabs)/reports")}
          >
            <View style={styles.quickActionIcon}>
              <Ionicons
                name="add-circle-outline"
                size={27}
                color={Colors.primary}
              />
            </View>

            <View style={styles.quickActionText}>
              <Text style={styles.quickActionTitle}>Buat Laporan Kegiatan</Text>

              <Text style={styles.quickActionDescription}>
                Catat aktivitas pelaksanaan program PSR.
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={21}
              color={Colors.textSecondary}
            />
          </Pressable>

          {/* RECENT ACTIVITIES */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Aktivitas Terbaru</Text>

              <Text style={styles.sectionSubtitle}>
                Riwayat laporan kegiatan Anda
              </Text>
            </View>

            <Pressable onPress={() => router.push("/(tabs)/reports")}>
              <Text style={styles.seeAll}>Lihat Semua</Text>
            </Pressable>
          </View>

          <View style={styles.emptyCard}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="document-text-outline"
                size={30}
                color={Colors.textSecondary}
              />
            </View>

            <Text style={styles.emptyTitle}>
              {statistics.pendingReviewCount + statistics.approvedCount === 0
                ? "Belum Ada Aktivitas"
                : "Laporan Tersedia"}
            </Text>

            <Text style={styles.emptyDescription}>
              Lihat riwayat laporan kegiatan Anda melalui menu Laporan.
            </Text>
          </View>

          {/* INFORMATION */}
          <View style={styles.informationCard}>
            <View style={styles.informationIcon}>
              <Ionicons
                name="information-circle-outline"
                size={22}
                color={Colors.primary}
              />
            </View>

            <View style={styles.informationText}>
              <Text style={styles.informationTitle}>Informasi Aplikasi</Text>

              <Text style={styles.informationDescription}>
                Pastikan laporan kegiatan dilengkapi dengan informasi dan
                dokumentasi yang sesuai.
              </Text>
            </View>
          </View>

          <Text style={styles.versionText}>SI-PSR Mobile • Versi 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}
