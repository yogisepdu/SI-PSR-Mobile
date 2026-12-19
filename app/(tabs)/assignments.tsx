import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from "react-native";

import FarmerSearchInput from "../../src/components/FarmerSearchInput";
import { Colors } from "../../src/constants/theme";
import { assignmentService } from "../../src/services/assignment.service";
import type { Assignment } from "../../src/types/assignment.types";

import { assignmentsStyles as styles } from "../../src/styles/assignments.styles";

type FilterType = "Semua" | "Satu Lahan" | "Beberapa Lahan";

const filters: FilterType[] = ["Semua", "Satu Lahan", "Beberapa Lahan"];

const formatArea = (value: number | string): string => {
  const area = Number(value);

  if (!Number.isFinite(area)) return "0";

  return area.toLocaleString("id-ID", {
    maximumFractionDigits: 2,
  });
};

const formatDate = (value: string): string => {
  if (!value) return "-";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export default function AssignmentsScreen() {
  const router = useRouter();

  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterType>("Semua");

  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Mencegah response lama menimpa hasil pencarian terbaru.
  const requestId = useRef(0);

  const loadAssignments = useCallback(async (keyword = "", refresh = false) => {
    const currentRequest = ++requestId.current;

    try {
      if (refresh) {
        setIsRefreshing(true);
      } else if (keyword.trim()) {
        setIsSearching(true);
      } else {
        setIsLoading(true);
      }

      setErrorMessage("");

      const response = await assignmentService.getAssignments({
        page: 1,
        per_page: 50,
        search: keyword.trim() || undefined,
      });

      if (currentRequest !== requestId.current) return;

      setAssignments(Array.isArray(response.data) ? response.data : []);
    } catch (error: any) {
      if (currentRequest !== requestId.current) return;

      console.error("Assignment error:", error.response?.data || error.message);

      setErrorMessage(
        error.response?.data?.message ||
          error.message ||
          "Tidak dapat mengambil data penugasan. Periksa koneksi Anda.",
      );
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
        setIsSearching(false);
        setIsRefreshing(false);
      }
    }
  }, []);

  // Pencarian otomatis dengan jeda 500 milidetik.
  useEffect(() => {
    const timeout = setTimeout(() => {
      loadAssignments(search);
    }, 500);

    return () => clearTimeout(timeout);
  }, [search, loadAssignments]);

  // Filter berdasarkan jumlah lahan.
  const filteredAssignments = useMemo(() => {
    if (activeFilter === "Semua") {
      return assignments;
    }

    if (activeFilter === "Satu Lahan") {
      return assignments.filter((item) => item.lands?.length === 1);
    }

    return assignments.filter((item) => (item.lands?.length ?? 0) > 1);
  }, [activeFilter, assignments]);

  // Ringkasan penugasan.
  const totalAssignments = assignments.length;

  const totalLands = assignments.reduce(
    (total, item) =>
      total + (item.land_summary?.total_lands ?? item.lands?.length ?? 0),
    0,
  );

  const totalArea = assignments.reduce(
    (total, item) => total + Number(item.land_summary?.total_area ?? 0),
    0,
  );

  const summary = [
    {
      value: totalAssignments,
      label: "Total Tugas",
    },
    {
      value: totalLands,
      label: "Total Lahan",
    },
    {
      value: formatArea(totalArea),
      label: "Total Luas (Ha)",
    },
  ];

  // Navigasi menggunakan ID asli dari Laravel.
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
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => loadAssignments(search, true)}
            colors={[Colors.primary]}
            tintColor={Colors.primary}
          />
        }
      >
        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Kegiatan Saya</Text>

          <Text style={styles.headerDescription}>
            Daftar kegiatan lapangan yang menjadi tanggung jawab Anda.
          </Text>
        </View>

        {/* SUMMARY */}
        <View style={styles.summaryContainer}>
          {summary.map((item) => (
            <View key={item.label} style={styles.summaryCard}>
              <Text style={styles.summaryValue}>
                {isLoading ? "—" : item.value}
              </Text>

              <Text style={styles.summaryLabel}>{item.label}</Text>
            </View>
          ))}
        </View>

        {/* CONTENT */}
        {/* CONTENT */}
        <View style={styles.content}>
          <View style={{ marginBottom: 17 }}>
            <Text style={styles.sectionTitle}>Daftar Penugasan</Text>

            <Text style={styles.sectionDescription}>
              Cari penugasan berdasarkan identitas petani atau informasi lahan.
            </Text>
          </View>

          {/* SEARCH SECTION */}
          <View style={{ marginBottom: 19 }}>
            <FarmerSearchInput
              value={search}
              onChangeText={setSearch}
              loading={isSearching}
              placeholder="Nama petani, NIK, kelompok tani..."
            />

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: 9,
                paddingHorizontal: 3,
              }}
            >
              <Ionicons
                name="information-circle-outline"
                size={15}
                color={Colors.textSecondary}
              />

              <Text
                style={{
                  fontSize: 11,
                  color: Colors.textSecondary,
                  marginLeft: 5,
                }}
              >
                Kamu juga dapat mencari berdasarkan nomor bidang.
              </Text>
            </View>
          </View>

          {/* FILTER SECTION */}
          <View style={{ marginBottom: 20 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 11,
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: "700",
                  color: Colors.text,
                }}
              >
                Filter Penugasan
              </Text>

              <Text
                style={{
                  fontSize: 11,
                  color: Colors.textSecondary,
                }}
              >
                {filteredAssignments.length} penugasan
              </Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                gap: 9,
                paddingRight: 5,
              }}
            >
              {filters.map((filter) => {
                const isActive = activeFilter === filter;

                return (
                  <Pressable
                    key={filter}
                    onPress={() => setActiveFilter(filter)}
                    style={({ pressed }) => ({
                      minHeight: 42,
                      paddingHorizontal: 17,
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 12,
                      backgroundColor: isActive
                        ? Colors.primary
                        : Colors.surface,
                      borderWidth: 1,
                      borderColor: isActive ? Colors.primary : Colors.border,
                      opacity: pressed ? 0.8 : 1,
                      elevation: isActive ? 2 : 0,
                      shadowColor: Colors.primary,
                      shadowOffset: {
                        width: 0,
                        height: 2,
                      },
                      shadowOpacity: isActive ? 0.12 : 0,
                      shadowRadius: 4,
                    })}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isActive }}
                  >
                    {isActive && (
                      <Ionicons
                        name="checkmark-circle"
                        size={16}
                        color="#FFFFFF"
                        style={{ marginRight: 6 }}
                      />
                    )}

                    <Text
                      style={{
                        fontSize: 13,
                        fontWeight: isActive ? "700" : "600",
                        color: isActive ? "#FFFFFF" : Colors.textSecondary,
                      }}
                    >
                      {filter}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          {/* LOADING */}
          {(isLoading || isSearching) && (
            <View
              style={{
                paddingVertical: 35,
                alignItems: "center",
              }}
            >
              <ActivityIndicator size="large" color={Colors.primary} />

              <Text
                style={{
                  color: Colors.textSecondary,
                  fontSize: 14,
                  marginTop: 13,
                }}
              >
                {isSearching
                  ? "Mencari data petani..."
                  : "Mengambil data penugasan..."}
              </Text>
            </View>
          )}

          {/* ERROR */}
          {!isLoading && !isSearching && !!errorMessage && (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="cloud-offline-outline"
                  size={32}
                  color={Colors.danger}
                />
              </View>

              <Text style={styles.emptyTitle}>Gagal Memuat Data</Text>

              <Text style={styles.emptyDescription}>{errorMessage}</Text>

              <Pressable
                onPress={() => loadAssignments(search)}
                style={[styles.detailButton, { width: "100%", marginTop: 18 }]}
              >
                <Ionicons name="refresh" size={18} color="#FFFFFF" />

                <Text style={styles.detailButtonText}>Coba Lagi</Text>
              </Pressable>
            </View>
          )}

          {/* ASSIGNMENT CARDS */}
          {!isLoading &&
            !isSearching &&
            !errorMessage &&
            filteredAssignments.map((item) => {
              const firstLand = item.lands?.[0];

              const landCount =
                item.land_summary?.total_lands ?? item.lands?.length ?? 0;

              const landNumbers =
                item.lands
                  ?.slice(0, 2)
                  .map((land) => land.field_number)
                  .filter(Boolean)
                  .join(", ") || "-";

              const location =
                firstLand?.address || item.farmer?.address || "-";

              return (
                <View key={item.id} style={styles.assignmentCard}>
                  {/* CARD HEADER */}
                  <View style={styles.cardHeader}>
                    <View style={styles.stageBadge}>
                      <Text style={styles.stageText}>Penugasan Aktif</Text>
                    </View>

                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: "#DCFCE7" },
                      ]}
                    >
                      <Text style={[styles.statusText, { color: "#15803D" }]}>
                        Aktif
                      </Text>
                    </View>
                  </View>

                  <View style={styles.divider} />

                  {/* FARMER */}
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

                      <Text style={styles.informationValue}>
                        {item.farmer?.name || "-"}
                      </Text>
                    </View>
                  </View>

                  {/* NIK */}
                  <View style={styles.informationRow}>
                    <View style={styles.informationIcon}>
                      <Ionicons
                        name="card-outline"
                        size={19}
                        color={Colors.primary}
                      />
                    </View>

                    <View style={styles.informationTextContainer}>
                      <Text style={styles.informationLabel}>NIK</Text>

                      <Text style={styles.informationValue}>
                        {item.farmer?.nik || "-"}
                      </Text>
                    </View>
                  </View>

                  {/* FARMER GROUP */}
                  <View style={styles.informationRow}>
                    <View style={styles.informationIcon}>
                      <Ionicons
                        name="people-outline"
                        size={19}
                        color={Colors.primary}
                      />
                    </View>

                    <View style={styles.informationTextContainer}>
                      <Text style={styles.informationLabel}>Kelompok Tani</Text>

                      <Text style={styles.informationValue}>
                        {item.farmer_group?.name || "-"}
                      </Text>
                    </View>
                  </View>

                  {/* LAND */}
                  <View style={styles.informationRow}>
                    <View style={styles.informationIcon}>
                      <Ionicons
                        name="map-outline"
                        size={19}
                        color={Colors.primary}
                      />
                    </View>

                    <View style={styles.informationTextContainer}>
                      <Text style={styles.informationLabel}>Nomor Bidang</Text>

                      <Text style={styles.informationValue}>
                        {landNumbers}
                        {landCount > 2 ? ", dan lainnya" : ""}
                      </Text>
                    </View>
                  </View>

                  {/* AREA */}
                  <View style={styles.informationRow}>
                    <View style={styles.informationIcon}>
                      <Ionicons
                        name="resize-outline"
                        size={19}
                        color={Colors.primary}
                      />
                    </View>

                    <View style={styles.informationTextContainer}>
                      <Text style={styles.informationLabel}>
                        Jumlah Lahan / Luas
                      </Text>

                      <Text style={styles.informationValue}>
                        {landCount} Lahan •{" "}
                        {formatArea(item.land_summary?.total_area ?? 0)}{" "}
                        {item.land_summary?.area_unit || "Ha"}
                      </Text>
                    </View>
                  </View>

                  {/* LOCATION */}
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

                      <Text style={styles.informationValue}>{location}</Text>
                    </View>
                  </View>

                  {/* ASSIGNED DATE */}
                  <View style={styles.informationRow}>
                    <View style={styles.informationIcon}>
                      <Ionicons
                        name="calendar-outline"
                        size={19}
                        color={Colors.primary}
                      />
                    </View>

                    <View style={styles.informationTextContainer}>
                      <Text style={styles.informationLabel}>
                        Tanggal Penugasan
                      </Text>

                      <Text style={styles.informationValue}>
                        {formatDate(item.assigned_at)}
                      </Text>
                    </View>
                  </View>

                  {/* DETAIL BUTTON */}
                  <Pressable
                    style={({ pressed }) => [
                      styles.detailButton,
                      pressed && styles.cardPressed,
                    ]}
                    onPress={() => handleDetail(item)}
                    accessibilityRole="button"
                    accessibilityLabel={`Lihat detail penugasan ${item.farmer?.name || ""}`}
                  >
                    <Text style={styles.detailButtonText}>
                      Lihat Detail Penugasan
                    </Text>

                    <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
                  </Pressable>
                </View>
              );
            })}

          {/* EMPTY STATE */}
          {!isLoading &&
            !isSearching &&
            !errorMessage &&
            filteredAssignments.length === 0 && (
              <View style={styles.emptyContainer}>
                <View style={styles.emptyIcon}>
                  <Ionicons
                    name="search-outline"
                    size={32}
                    color={Colors.textSecondary}
                  />
                </View>

                <Text style={styles.emptyTitle}>
                  {search.trim()
                    ? "Petani Tidak Ditemukan"
                    : "Tidak Ada Penugasan"}
                </Text>

                <Text style={styles.emptyDescription}>
                  {search.trim()
                    ? "Data petani atau penugasan yang Anda cari tidak ditemukan. Periksa kembali kata kunci pencarian."
                    : assignments.length === 0
                      ? "Saat ini belum ada penugasan aktif yang diberikan kepada Anda."
                      : "Tidak ada penugasan yang sesuai dengan filter ini."}
                </Text>
              </View>
            )}
        </View>
      </ScrollView>
    </View>
  );
}
