import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { Pressable, ScrollView, Text, View } from "react-native";
import { Colors } from "../../src/constants/theme";
import { homeStyles as styles } from "../../src/styles/home.styles";

export default function HomeScreen() {
  const router = useRouter();

  // Data sementara untuk keperluan desain.
  // Nantinya akan diganti dengan data dari Laravel API.
  const statistics = [
    {
      title: "Petani Binaan",
      value: "—",
      icon: "people-outline" as const,
      color: Colors.primary,
      background: Colors.lightGreen,
    },
    {
      title: "Lahan Binaan",
      value: "—",
      icon: "map-outline" as const,
      color: "#2563EB",
      background: "#DBEAFE",
    },
    {
      title: "Menunggu Review",
      value: "—",
      icon: "time-outline" as const,
      color: Colors.warning,
      background: "#FEF3C7",
    },
    {
      title: "Disetujui",
      value: "—",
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
                <Text style={styles.userName}>Petugas PSR</Text>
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

          <View style={styles.statisticsGrid}>
            {statistics.map((item) => (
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

            <Text style={styles.emptyTitle}>Belum Ada Aktivitas</Text>

            <Text style={styles.emptyDescription}>
              Laporan kegiatan yang Anda buat akan ditampilkan di sini.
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
