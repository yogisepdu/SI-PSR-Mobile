import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { Colors } from "../../src/constants/theme";
import { activityReportListService } from "../../src/services/activity-report-list.service";

import type {
  ActivityReport,
  ActivityReportStatus,
} from "../../src/types/activity-report.types";

// =========================================================
// FILTER STATUS
// =========================================================

type StatusFilter = "all" | ActivityReportStatus;

const STATUS_FILTERS: {
  label: string;
  value: StatusFilter;
}[] = [
  { label: "Semua", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Dikirim", value: "submitted" },
  { label: "Disetujui", value: "approved" },
  { label: "Ditolak", value: "rejected" },
];

// =========================================================
// LABEL STATUS
// =========================================================

const getStatusLabel = (status: ActivityReportStatus) => {
  switch (status) {
    case "draft":
      return "Draft";

    case "submitted":
      return "Dikirim";

    case "approved":
      return "Disetujui";

    case "rejected":
      return "Ditolak";

    default:
      return status;
  }
};

// =========================================================
// WARNA STATUS
// =========================================================

const getStatusColor = (status: ActivityReportStatus) => {
  switch (status) {
    case "draft":
      return {
        background: "#FEF3C7",
        text: "#B45309",
        icon: "document-text-outline" as const,
      };

    case "submitted":
      return {
        background: "#DBEAFE",
        text: "#1D4ED8",
        icon: "time-outline" as const,
      };

    case "approved":
      return {
        background: "#DCFCE7",
        text: "#15803D",
        icon: "checkmark-circle-outline" as const,
      };

    case "rejected":
      return {
        background: "#FEE2E2",
        text: "#DC2626",
        icon: "close-circle-outline" as const,
      };
  }
};

// =========================================================
// FORMAT TANGGAL
// =========================================================

const formatDate = (date: string) => {
  if (!date) return "-";

  const parsedDate = new Date(`${date.slice(0, 10)}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

// =========================================================
// KOMPONEN STATUS
// =========================================================

function StatusBadge({ status }: { status: ActivityReportStatus }) {
  const config = getStatusColor(status);

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        backgroundColor: config.background,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
      }}
    >
      <Ionicons name={config.icon} size={13} color={config.text} />

      <Text
        style={{
          fontSize: 11,
          fontWeight: "700",
          color: config.text,
        }}
      >
        {getStatusLabel(status)}
      </Text>
    </View>
  );
}

// =========================================================
// KARTU LAPORAN
// =========================================================

function ReportCard({
  report,
  onOpen,
}: {
  report: ActivityReport;
  onOpen: (report: ActivityReport) => void;
}) {
  const statusConfig = getStatusColor(report.status);

  const canContinue = report.status === "draft";
  const canCreateNew = report.status === "rejected";
  const canOpen = canContinue || canCreateNew;

  return (
    <View
      style={{
        backgroundColor: Colors.surface,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
      }}
    >
      {/* HEADER KARTU */}

      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: Colors.primary,
              fontSize: 13,
              fontWeight: "700",
            }}
          >
            {report.activity_stage?.code ?? "-"}
          </Text>

          <Text
            style={{
              color: Colors.text,
              fontSize: 16,
              fontWeight: "700",
              marginTop: 4,
            }}
          >
            {report.activity_stage?.name ?? "Tahapan tidak tersedia"}
          </Text>
        </View>

        <StatusBadge status={report.status} />
      </View>

      {/* GARIS */}

      <View
        style={{
          height: 1,
          backgroundColor: Colors.border,
          marginVertical: 14,
        }}
      />

      {/* NAMA PETANI */}

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
        }}
      >
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: 11,
            backgroundColor: Colors.lightGreen,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name="person-outline" size={20} color={Colors.primary} />
        </View>

        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 11,
              color: Colors.textSecondary,
            }}
          >
            Nama Petani
          </Text>

          <Text
            style={{
              fontSize: 14,
              color: Colors.text,
              fontWeight: "700",
              marginTop: 2,
            }}
          >
            {report.farmer?.name ?? "-"}
          </Text>
        </View>
      </View>

      {/* INFORMASI LAPORAN */}

      <View
        style={{
          marginTop: 14,
          gap: 10,
        }}
      >
        {/* KELOMPOK TANI */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 9,
          }}
        >
          <Ionicons
            name="people-outline"
            size={16}
            color={Colors.textSecondary}
          />

          <Text
            style={{
              fontSize: 13,
              color: Colors.textSecondary,
              flex: 1,
            }}
          >
            {report.farmer?.farmer_group?.name ??
              "Kelompok tani tidak tersedia"}
          </Text>
        </View>

        {/* BIDANG LAHAN */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 9,
          }}
        >
          <Ionicons
            name="location-outline"
            size={16}
            color={Colors.textSecondary}
          />

          <Text
            style={{
              fontSize: 13,
              color: Colors.textSecondary,
              flex: 1,
            }}
          >
            Bidang {report.land?.field_number ?? "-"} •{" "}
            {report.land?.area ?? "-"} Ha
          </Text>
        </View>

        {/* TANGGAL */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 9,
          }}
        >
          <Ionicons
            name="calendar-outline"
            size={16}
            color={Colors.textSecondary}
          />

          <Text
            style={{
              fontSize: 13,
              color: Colors.textSecondary,
              flex: 1,
            }}
          >
            {formatDate(report.report_date)}
          </Text>
        </View>

        {/* JUMLAH KEGIATAN */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 9,
          }}
        >
          <Ionicons
            name="list-outline"
            size={16}
            color={Colors.textSecondary}
          />

          <Text
            style={{
              fontSize: 13,
              color: Colors.textSecondary,
              flex: 1,
            }}
          >
            {report.total_items ?? 0} kegiatan
          </Text>
        </View>
      </View>

      {/* STATUS DAN TOMBOL AKSI */}

      <View
        style={{
          marginTop: 15,
          paddingTop: 12,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
          gap: 12,
        }}
      >
        {/* KETERANGAN STATUS */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 6,
          }}
        >
          <Ionicons
            name={
              canContinue
                ? "create-outline"
                : canCreateNew
                  ? "alert-circle-outline"
                  : "lock-closed-outline"
            }
            size={16}
            color={canOpen ? statusConfig.text : Colors.textSecondary}
          />

          <Text
            style={{
              fontSize: 12,
              fontWeight: "600",
              color: canOpen ? statusConfig.text : Colors.textSecondary,
              flex: 1,
            }}
          >
            {canContinue
              ? "Laporan Draft dapat dilanjutkan"
              : canCreateNew
                ? "Laporan ditolak, buat laporan baru"
                : "Laporan hanya dapat dilihat"}
          </Text>

          <Text
            style={{
              color: Colors.textSecondary,
              fontSize: 11,
            }}
          >
            #{report.id}
          </Text>
        </View>

        {/* TOMBOL LANJUTKAN DRAFT */}

        {canContinue && (
          <Pressable
            onPress={() => onOpen(report)}
            style={({ pressed }) => ({
              backgroundColor: pressed ? "#166534" : Colors.primary,
              paddingVertical: 12,
              paddingHorizontal: 14,
              borderRadius: 10,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Ionicons name="create-outline" size={18} color="#FFFFFF" />

            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 13,
                fontWeight: "700",
              }}
            >
              Lanjutkan Draft
            </Text>
          </Pressable>
        )}

        {/* TOMBOL BUAT LAPORAN BARU */}

        {canCreateNew && (
          <Pressable
            onPress={() => onOpen(report)}
            style={({ pressed }) => ({
              backgroundColor: pressed ? "#166534" : Colors.primary,
              paddingVertical: 12,
              paddingHorizontal: 14,
              borderRadius: 10,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Ionicons name="add-circle-outline" size={18} color="#FFFFFF" />

            <Text
              style={{
                color: "#FFFFFF",
                fontSize: 13,
                fontWeight: "700",
              }}
            >
              Buat Laporan Baru
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

// =========================================================
// HALAMAN LAPORAN
// =========================================================

export default function ReportsScreen() {
  const router = useRouter();

  const [reports, setReports] = useState<ActivityReport[]>([]);

  const [selectedStatus, setSelectedStatus] = useState<StatusFilter>("all");

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const [counts, setCounts] = useState({
    all: 0,
    draft: 0,
    submitted: 0,
    approved: 0,
    rejected: 0,
  });

  // =======================================================
  // NAVIGASI LAPORAN
  // =======================================================

  const handleOpenReport = useCallback(
    (report: ActivityReport) => {
      // Laporan Draft dan Ditolak saja yang dapat
      // membuka halaman pelaksanaan kegiatan.

      if (report.status !== "draft" && report.status !== "rejected") {
        return;
      }

      // assignment_id diperlukan untuk memuat penugasan.
      // Gunakan pemeriksaan ini sampai tipe ActivityReport
      // dan respons backend sudah menyediakan assignment_id.

      const reportWithAssignment = report as ActivityReport & {
        assignment_id?: number;
      };

      const assignmentId = Number(reportWithAssignment.assignment_id);

      const landId = Number(report.land?.id);

      if (!Number.isInteger(assignmentId) || assignmentId <= 0) {
        Alert.alert(
          "Data Tidak Lengkap",
          "ID penugasan tidak ditemukan. Silakan periksa respons API daftar laporan.",
        );
        return;
      }

      if (!Number.isInteger(landId) || landId <= 0) {
        Alert.alert(
          "Data Tidak Lengkap",
          "Data lahan pada laporan tidak ditemukan.",
        );
        return;
      }

      // DRAFT:
      // Buka laporan yang sama berdasarkan UUID.
      //
      // REJECTED:
      // Buka formulir baru tanpa reportUuid.
      // Laporan lama tetap tersimpan sebagai riwayat.

      router.push({
        pathname: "/assignment/execute/[id]",
        params: {
          id: String(assignmentId),
          landId: String(landId),
          reportUuid: report.uuid,
          ...(report.status === "draft" ? { reportUuid: report.uuid } : {}),
        },
      });
    },
    [router],
  );

  // =======================================================
  // MEMUAT DAFTAR LAPORAN
  // =======================================================

  const loadReports = useCallback(async (refresh = false) => {
    try {
      if (refresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      // Ambil daftar laporan.

      const listResponse = await activityReportListService.getReports({
        page: 1,
        per_page: 50,
      });

      const list = Array.isArray(listResponse.data) ? listResponse.data : [];

      setReports(list);

      // Ambil jumlah masing-masing status.

      const statuses: ActivityReportStatus[] = [
        "draft",
        "submitted",
        "approved",
        "rejected",
      ];

      const countResults = await Promise.all(
        statuses.map(async (status) => {
          const response = await activityReportListService.getReports({
            status,
            page: 1,
            per_page: 1,
          });

          return {
            status,
            total: response.pagination?.total ?? 0,
          };
        }),
      );

      const newCounts = {
        all: listResponse.pagination?.total ?? 0,
        draft: 0,
        submitted: 0,
        approved: 0,
        rejected: 0,
      };

      countResults.forEach((result) => {
        newCounts[result.status] = result.total;
      });

      setCounts(newCounts);
    } catch (err: any) {
      setError(
        err.response?.data?.message ??
          err.message ??
          "Gagal mengambil daftar laporan.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  // =======================================================
  // FILTER DAN PENCARIAN
  // =======================================================

  const filteredReports = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return reports.filter((report) => {
      const matchStatus =
        selectedStatus === "all" || report.status === selectedStatus;

      const searchableText = [
        report.farmer?.name,
        report.farmer?.farmer_group?.name,
        report.activity_stage?.code,
        report.activity_stage?.name,
        report.land?.field_number,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchSearch = !keyword || searchableText.includes(keyword);

      return matchStatus && matchSearch;
    });
  }, [reports, selectedStatus, search]);

  // =======================================================
  // JUMLAH LAPORAN BERDASARKAN FILTER
  // =======================================================

  const getCount = (status: StatusFilter) => {
    return counts[status];
  };

  // =======================================================
  // TAMPILAN
  // =======================================================

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: Colors.background,
      }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 35,
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadReports(true)}
            colors={[Colors.primary]}
          />
        }
      >
        {/* HEADER */}

        <Text
          style={{
            fontSize: 23,
            fontWeight: "700",
            color: Colors.text,
          }}
        >
          Laporan Kegiatan
        </Text>

        <Text
          style={{
            fontSize: 14,
            color: Colors.textSecondary,
            marginTop: 6,
            marginBottom: 20,
          }}
        >
          Riwayat laporan realisasi kegiatan PSR.
        </Text>

        {/* RINGKASAN */}

        <View
          style={{
            flexDirection: "row",
            gap: 10,
            marginBottom: 20,
          }}
        >
          {/* TOTAL LAPORAN */}

          <View
            style={{
              flex: 1,
              backgroundColor: Colors.surface,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: Colors.border,
              padding: 15,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 7,
              }}
            >
              <Ionicons
                name="document-text-outline"
                size={17}
                color={Colors.primary}
              />

              <Text
                style={{
                  color: Colors.textSecondary,
                  fontSize: 12,
                }}
              >
                Total Laporan
              </Text>
            </View>

            <Text
              style={{
                color: Colors.text,
                fontSize: 25,
                fontWeight: "800",
                marginTop: 8,
              }}
            >
              {counts.all}
            </Text>
          </View>

          {/* MENUNGGU REVIEW */}

          <View
            style={{
              flex: 1,
              backgroundColor: Colors.surface,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: Colors.border,
              padding: 15,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 7,
              }}
            >
              <Ionicons name="time-outline" size={17} color="#2563EB" />

              <Text
                style={{
                  color: Colors.textSecondary,
                  fontSize: 12,
                }}
              >
                Menunggu Review
              </Text>
            </View>

            <Text
              style={{
                color: Colors.text,
                fontSize: 25,
                fontWeight: "800",
                marginTop: 8,
              }}
            >
              {counts.submitted}
            </Text>
          </View>
        </View>

        {/* PENCARIAN */}

        <View
          style={{
            height: 49,
            backgroundColor: Colors.surface,
            borderWidth: 1,
            borderColor: Colors.border,
            borderRadius: 12,
            paddingHorizontal: 13,
            flexDirection: "row",
            alignItems: "center",
            gap: 9,
          }}
        >
          <Ionicons
            name="search-outline"
            size={20}
            color={Colors.textSecondary}
          />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Cari petani, tahapan, nomor bidang..."
            placeholderTextColor={Colors.placeholder}
            style={{
              flex: 1,
              fontSize: 14,
              color: Colors.text,
              paddingVertical: 0,
            }}
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Ionicons
                name="close-circle"
                size={19}
                color={Colors.textSecondary}
              />
            </Pressable>
          )}
        </View>

        {/* FILTER STATUS */}

        <Text
          style={{
            fontSize: 15,
            fontWeight: "700",
            color: Colors.text,
            marginTop: 22,
            marginBottom: 11,
          }}
        >
          Status Laporan
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            gap: 8,
            paddingBottom: 4,
          }}
        >
          {STATUS_FILTERS.map((filter) => {
            const active = selectedStatus === filter.value;

            return (
              <Pressable
                key={filter.value}
                onPress={() => setSelectedStatus(filter.value)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 6,
                  paddingHorizontal: 13,
                  paddingVertical: 10,
                  borderRadius: 20,
                  backgroundColor: active ? Colors.primary : Colors.surface,
                  borderWidth: 1,
                  borderColor: active ? Colors.primary : Colors.border,
                }}
              >
                <Text
                  style={{
                    color: active ? "#FFFFFF" : Colors.text,
                    fontSize: 12,
                    fontWeight: "700",
                  }}
                >
                  {filter.label}
                </Text>

                <Text
                  style={{
                    color: active ? "#FFFFFF" : Colors.textSecondary,
                    fontSize: 11,
                    fontWeight: "600",
                  }}
                >
                  {getCount(filter.value)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* JUDUL DAFTAR */}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 22,
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: Colors.text,
            }}
          >
            Daftar Laporan
          </Text>

          <Text
            style={{
              color: Colors.textSecondary,
              fontSize: 12,
            }}
          >
            {filteredReports.length} ditampilkan
          </Text>
        </View>

        {/* LOADING */}

        {loading && (
          <View
            style={{
              alignItems: "center",
              paddingVertical: 40,
            }}
          >
            <ActivityIndicator size="large" color={Colors.primary} />

            <Text
              style={{
                color: Colors.textSecondary,
                marginTop: 12,
                fontSize: 13,
              }}
            >
              Memuat laporan kegiatan...
            </Text>
          </View>
        )}

        {/* ERROR */}

        {!loading && !!error && (
          <View
            style={{
              backgroundColor: Colors.surface,
              borderRadius: 14,
              padding: 22,
              alignItems: "center",
              borderWidth: 1,
              borderColor: Colors.border,
            }}
          >
            <Ionicons
              name="cloud-offline-outline"
              size={34}
              color={Colors.danger}
            />

            <Text
              style={{
                color: Colors.text,
                fontWeight: "600",
                marginTop: 12,
                textAlign: "center",
                fontSize: 14,
              }}
            >
              {error}
            </Text>

            <Pressable
              onPress={() => loadReports()}
              style={{
                backgroundColor: Colors.primary,
                paddingHorizontal: 20,
                paddingVertical: 11,
                borderRadius: 9,
                marginTop: 15,
              }}
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontWeight: "600",
                }}
              >
                Coba Lagi
              </Text>
            </Pressable>
          </View>
        )}

        {/* DATA LAPORAN */}

        {!loading &&
          !error &&
          filteredReports.map((report) => (
            <ReportCard
              key={report.uuid}
              report={report}
              onOpen={handleOpenReport}
            />
          ))}

        {/* DATA KOSONG */}

        {!loading && !error && filteredReports.length === 0 && (
          <View
            style={{
              backgroundColor: Colors.surface,
              borderRadius: 14,
              padding: 28,
              alignItems: "center",
              borderWidth: 1,
              borderColor: Colors.border,
            }}
          >
            <Ionicons
              name="document-text-outline"
              size={38}
              color={Colors.textSecondary}
            />

            <Text
              style={{
                fontSize: 15,
                fontWeight: "700",
                color: Colors.text,
                marginTop: 12,
              }}
            >
              Laporan tidak ditemukan
            </Text>

            <Text
              style={{
                fontSize: 13,
                color: Colors.textSecondary,
                textAlign: "center",
                marginTop: 6,
                lineHeight: 20,
              }}
            >
              Belum ada laporan dengan status atau kata pencarian tersebut.
            </Text>
          </View>
        )}

        {/* INFORMASI */}

        {!loading && !error && (
          <View
            style={{
              backgroundColor: "#EFF6FF",
              borderRadius: 12,
              padding: 13,
              marginTop: 8,
              flexDirection: "row",
              alignItems: "flex-start",
              gap: 9,
            }}
          >
            <Ionicons
              name="information-circle-outline"
              size={19}
              color="#1D4ED8"
            />

            <Text
              style={{
                flex: 1,
                color: "#1E40AF",
                fontSize: 12,
                lineHeight: 19,
              }}
            >
              Laporan Draft dapat dilanjutkan dan diperbaiki. Laporan Ditolak
              tidak dapat diedit; Petugas harus membuat laporan baru. Laporan
              yang sudah Dikirim atau Disetujui hanya dapat dilihat.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
