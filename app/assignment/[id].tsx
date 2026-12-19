import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

import { Colors } from "../../src/constants/theme";
import { assignments } from "../../src/data/assignments";
import { assignmentDetailStyles as styles } from "../../src/styles/assignment-detail.styles";

export default function AssignmentDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const assignment = assignments.find((item) => item.id === Number(id));

  if (!assignment) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.content}>
          <Text style={styles.cardTitle}>kegiatan tidak ditemukan.</Text>
          <Pressable style={styles.primaryButton} onPress={() => router.back()}>
            <Text style={styles.primaryButtonText}>Kembali</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const statusColor =
    assignment.status === "Selesai"
      ? { background: "#DCFCE7", text: "#15803D" }
      : assignment.status === "Sedang Dikerjakan"
        ? { background: "#DBEAFE", text: "#1D4ED8" }
        : { background: "#FEF3C7", text: "#B45309" };

  const allCompleted = assignment.activities.every(
    (activity) => activity.completed >= activity.target,
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={23} color="#FFFFFF" />
          </Pressable>

          <Text style={styles.headerTitle}>Detail kegiatan</Text>

          <Text style={styles.headerDescription}>
            Informasi dan daftar kegiatan lapangan.
          </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.card}>
            <View style={styles.stageBadge}>
              <Text style={styles.stageText}>
                {assignment.stage} | {assignment.stageName}
              </Text>
            </View>

            <Text style={styles.assignmentTitle}>{assignment.title}</Text>

            <Text style={styles.groupName}>{assignment.group}</Text>

            <View style={styles.divider} />

            <View style={styles.informationRow}>
              <View style={styles.informationIcon}>
                <Ionicons
                  name="person-outline"
                  size={21}
                  color={Colors.primary}
                />
              </View>
              <View style={styles.informationText}>
                <Text style={styles.informationLabel}>Nama Petani</Text>
                <Text style={styles.informationValue}>{assignment.farmer}</Text>
              </View>
            </View>

            <View style={styles.informationRow}>
              <View style={styles.informationIcon}>
                <Ionicons name="map-outline" size={21} color={Colors.primary} />
              </View>
              <View style={styles.informationText}>
                <Text style={styles.informationLabel}>Nomor Bidang</Text>
                <Text style={styles.informationValue}>{assignment.land}</Text>
              </View>
            </View>

            <View style={styles.informationRow}>
              <View style={styles.informationIcon}>
                <Ionicons
                  name="resize-outline"
                  size={21}
                  color={Colors.primary}
                />
              </View>
              <View style={styles.informationText}>
                <Text style={styles.informationLabel}>Luas Lahan</Text>
                <Text style={styles.informationValue}>{assignment.area}</Text>
              </View>
            </View>

            <View style={styles.informationRow}>
              <View style={styles.informationIcon}>
                <Ionicons
                  name="location-outline"
                  size={21}
                  color={Colors.primary}
                />
              </View>
              <View style={styles.informationText}>
                <Text style={styles.informationLabel}>Lokasi Lahan</Text>
                <Text style={styles.informationValue}>
                  {assignment.location}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View
              style={[
                styles.statusBadge,
                { backgroundColor: statusColor.background },
              ]}
            >
              <Text style={[styles.statusText, { color: statusColor.text }]}>
                {assignment.status}
              </Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Daftar Kegiatan</Text>

            {assignment.activities.map((activity, index) => (
              <View key={activity.id} style={styles.activityItem}>
                <View style={styles.activityHeader}>
                  <Text style={styles.activityName}>
                    {index + 1}. {activity.name}
                  </Text>

                  <Ionicons
                    name={
                      activity.completed >= activity.target
                        ? "checkmark-circle"
                        : "ellipse-outline"
                    }
                    size={23}
                    color={
                      activity.completed >= activity.target
                        ? Colors.success
                        : Colors.textSecondary
                    }
                  />
                </View>

                <Text style={styles.activityDescription}>
                  {activity.description}
                </Text>

                <Text style={styles.activityProgress}>
                  Realisasi: {activity.completed} / {activity.target}{" "}
                  {activity.unit}
                </Text>
              </View>
            ))}
          </View>

          <Pressable
            style={[
              styles.primaryButton,
              (assignment.status === "Selesai" || allCompleted) &&
                styles.disabledButton,
            ]}
            disabled={assignment.status === "Selesai" || allCompleted}
            onPress={() =>
              router.push({
                pathname: "/assignment/execute/[id]",
                params: {
                  id: String(assignment.id),
                },
              })
            }
          >
            <Ionicons name="clipboard-outline" size={21} color="#FFFFFF" />
            <Text style={styles.primaryButtonText}>
              Mulai Pelaksanaan Kegiatan
            </Text>
          </Pressable>

          <Text style={styles.noteText}>
            Pastikan kegiatan dilaksanakan sesuai kegiatan dan kondisi aktual di
            lapangan.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
