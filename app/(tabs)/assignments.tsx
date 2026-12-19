import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { Colors } from "../../src/constants/theme";

import {
  assignments,
  type Assignment,
  type AssignmentStatus,
} from "../../src/data/assignments";

import { assignmentsStyles as styles } from "../../src/styles/assignments.styles";

// Filter kegiatan
type FilterType = "Semua" | AssignmentStatus;

const filters: FilterType[] = [
  "Semua",
  "Belum Dikerjakan",
  "Sedang Dikerjakan",
  "Selesai",
];

// Warna berdasarkan status kegiatan
const getStatusColor = (status: AssignmentStatus) => {
  switch (status) {
    case "Belum Dikerjakan":
      return {
        background: "#FEF3C7",
        text: "#B45309",
      };

    case "Sedang Dikerjakan":
      return {
        background: "#DBEAFE",
        text: "#1D4ED8",
      };

    case "Selesai":
      return {
        background: "#DCFCE7",
        text: "#15803D",
      };

    default:
      return {
        background: "#F1F5F9",
        text: "#475569",
      };
  }
};

export default function AssignmentsScreen() {
  const router = useRouter();

  const [activeFilter, setActiveFilter] = useState<FilterType>("Semua");

  // Filter daftar kegiatan
  const filteredAssignments = useMemo(() => {
    if (activeFilter === "Semua") {
      return assignments;
    }

    return assignments.filter((item) => item.status === activeFilter);
  }, [activeFilter]);

  // Ringkasan kegiatan
  const totalAssignments = assignments.length;

  const pendingAssignments = assignments.filter(
    (item) => item.status === "Belum Dikerjakan",
  ).length;

  const completedAssignments = assignments.filter(
    (item) => item.status === "Selesai",
  ).length;

  // Navigasi ke halaman detail kegiatan

  const handleDetail = (assignment: Assignment) => {
    router.push({
      pathname: "/assignment/[id]",
      params: {
        id: String(assignment.id),
      },
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Kegiatan Saya</Text>

          <Text style={styles.headerDescription}>
            Daftar kegiatan lapangan yang menjadi tanggung jawab Anda.
          </Text>
        </View>

        {/* Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{totalAssignments}</Text>

            <Text style={styles.summaryLabel}>Total Tugas</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{pendingAssignments}</Text>

            <Text style={styles.summaryLabel}>Belum Dikerjakan</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{completedAssignments}</Text>

            <Text style={styles.summaryLabel}>Selesai</Text>
          </View>
        </View>

        {/* Assignment List */}
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Daftar Kegiatan</Text>

          <Text style={styles.sectionDescription}>
            Pilih kegiatan untuk melihat informasi lebih lanjut.
          </Text>

          {/* Filter */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterContainer}
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <Pressable
                  key={filter}
                  onPress={() => setActiveFilter(filter)}
                  style={({ pressed }) => [
                    styles.filterButton,
                    isActive && styles.filterButtonActive,
                    pressed && styles.cardPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityState={{
                    selected: isActive,
                  }}
                >
                  <Text
                    style={[
                      styles.filterText,
                      isActive && styles.filterTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Assignment Cards */}
          {filteredAssignments.length > 0 ? (
            filteredAssignments.map((item) => {
              const statusColor = getStatusColor(item.status);

              return (
                <View key={item.id} style={styles.assignmentCard}>
                  {/* Card Header */}
                  <View style={styles.cardHeader}>
                    <View style={styles.stageBadge}>
                      <Text style={styles.stageText}>{item.stage}</Text>
                    </View>

                    <View
                      style={[
                        styles.statusBadge,
                        {
                          backgroundColor: statusColor.background,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          {
                            color: statusColor.text,
                          },
                        ]}
                      >
                        {item.status}
                      </Text>
                    </View>
                  </View>

                  {/* Assignment Information */}
                  <Text style={styles.assignmentTitle}>{item.title}</Text>

                  <Text style={styles.groupName}>{item.group}</Text>

                  <View style={styles.divider} />

                  {/* Farmer */}
                  <View style={styles.informationRow}>
                    <View style={styles.informationIcon}>
                      <Ionicons
                        name="person-outline"
                        size={19}
                        color={Colors.primary}
                      />
                    </View>

                    <View style={styles.informationTextContainer}>
                      <Text style={styles.informationLabel}>Nama Petani</Text>

                      <Text style={styles.informationValue}>{item.farmer}</Text>
                    </View>
                  </View>

                  {/* Land */}
                  <View style={styles.informationRow}>
                    <View style={styles.informationIcon}>
                      <Ionicons
                        name="map-outline"
                        size={19}
                        color={Colors.primary}
                      />
                    </View>

                    <View style={styles.informationTextContainer}>
                      <Text style={styles.informationLabel}>
                        Nomor Bidang / Luas
                      </Text>

                      <Text style={styles.informationValue}>
                        {item.land} • {item.area}
                      </Text>
                    </View>
                  </View>

                  {/* Location */}
                  <View style={styles.informationRow}>
                    <View style={styles.informationIcon}>
                      <Ionicons
                        name="location-outline"
                        size={19}
                        color={Colors.primary}
                      />
                    </View>

                    <View style={styles.informationTextContainer}>
                      <Text style={styles.informationLabel}>Lokasi Lahan</Text>

                      <Text style={styles.informationValue}>
                        {item.location}
                      </Text>
                    </View>
                  </View>

                  {/* Detail Button */}
                  <Pressable
                    style={({ pressed }) => [
                      styles.detailButton,
                      pressed && styles.cardPressed,
                    ]}
                    onPress={() => handleDetail(item)}
                    accessibilityRole="button"
                    accessibilityLabel={`Lihat detail ${item.title}`}
                  >
                    <Text style={styles.detailButtonText}>
                      Lihat Detail Kegiatan
                    </Text>

                    <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
                  </Pressable>
                </View>
              );
            })
          ) : (
            // Empty State
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="clipboard-outline"
                  size={32}
                  color={Colors.textSecondary}
                />
              </View>

              <Text style={styles.emptyTitle}>Tidak Ada Kegiatan</Text>

              <Text style={styles.emptyDescription}>
                Belum ada kegiatan dengan status ini.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
