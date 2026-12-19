import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { useLocalSearchParams, useRouter } from "expo-router";

import { Colors } from "../../../src/constants/theme";

import { activityBudgetService } from "../../../src/services/activity-budget.service";
import { activityReportService } from "../../../src/services/activity-report.service";
import { activityStageService } from "../../../src/services/activity-stage.service";
import { assignmentService } from "../../../src/services/assignment.service";

import type {
  ActivityBudgetData,
  ActivityBudgetItem,
} from "../../../src/types/activity-budget.types";

import type {
  Activity,
  ActivityStage,
  WorkCategory,
} from "../../../src/types/activity-stage.types";

import type { Assignment } from "../../../src/types/assignment.types";

import ExecutionDialog, {
  type DialogState,
  type DialogType,
} from "../../../src/components/execution/ExecutionDialog";

import ExecutionPhotoPicker, {
  type ExecutionPhoto,
} from "../../../src/components/execution/ExecutionPhotoPicker";

import { styles } from "../../../src/styles/execute.styles";

import {
  formatCurrency,
  formatNumber,
  parseVolume,
  unwrapResponse,
} from "../../../src/utils/execution.utils";

type Coordinates = {
  latitude: number;
  longitude: number;
};

type ExecutionItem = {
  activityId: number;
  activityCode: string;
  activityName: string;
  categoryName: string;
  unit: string;
  volume: number;
  notes: string;
  unitPrice: number;
  photos: ExecutionPhoto[];
  latitude: number | null;
  longitude: number | null;
  backendItemId?: number;
  uploadedPhotoUris: string[];
};

const initialDialog: DialogState = {
  visible: false,
  type: "info",
  title: "",
  message: "",
  buttonText: "Mengerti",
};

export default function ExecuteAssignmentScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    id: string;
    landId?: string;
    reportUuid?: string;
  }>();

  const assignmentId = Number(params.id);

  const requestedLandId = params.landId ? Number(params.landId) : null;

  const requestedReportUuid = params.reportUuid
    ? String(params.reportUuid)
    : null;

  // =========================================================
  // DATA UTAMA
  // =========================================================

  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [stages, setStages] = useState<ActivityStage[]>([]);
  const [budget, setBudget] = useState<ActivityBudgetData | null>(null);

  // =========================================================
  // PILIHAN DATA
  // =========================================================

  const [selectedLandId, setSelectedLandId] = useState<number | null>(
    requestedLandId,
  );

  const [selectedStageId, setSelectedStageId] = useState<number | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  );
  const [selectedActivityId, setSelectedActivityId] = useState<number | null>(
    null,
  );

  // =========================================================
  // FORM INPUT
  // =========================================================

  const [volume, setVolume] = useState("");
  const [notes, setNotes] = useState("");
  const [photos, setPhotos] = useState<ExecutionPhoto[]>([]);

  // Koordinat GPS untuk dokumentasi foto kegiatan.
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [locationLoading, setLocationLoading] = useState(false);

  // =========================================================
  // DATA REALISASI
  // =========================================================

  const [executionItems, setExecutionItems] = useState<ExecutionItem[]>([]);
  const [reportUuid, setReportUuid] = useState<string | null>(null);

  const [editingActivityId, setEditingActivityId] = useState<number | null>(
    null,
  );

  // =========================================================
  // STATUS
  // =========================================================

  const [loading, setLoading] = useState(true);
  const [budgetLoading, setBudgetLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // =========================================================
  // DIALOG
  // =========================================================

  const [dialog, setDialog] = useState<DialogState>(initialDialog);

  const showDialog = useCallback(
    (
      type: DialogType,
      title: string,
      message: string,
      buttonText = "Mengerti",
      onConfirm?: () => void,
    ) => {
      setDialog({
        visible: true,
        type,
        title,
        message,
        buttonText,
        onConfirm,
      });
    },
    [],
  );

  const closeDialog = useCallback(() => {
    const callback = dialog.onConfirm;
    setDialog(initialDialog);
    callback?.();
  }, [dialog]);

  // =========================================================
  // AMBIL KOORDINAT DARI GPS HP
  // =========================================================

  const handleGetCurrentLocation = async () => {
    if (locationLoading || saving) return;

    try {
      setLocationLoading(true);

      const permission = await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        throw new Error(
          "Izin lokasi belum diberikan. Aktifkan izin lokasi aplikasi SI-PSR pada pengaturan HP.",
        );
      }

      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const newCoordinates: Coordinates = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };

      setCoordinates(newCoordinates);

      showDialog(
        "success",
        "Lokasi GPS berhasil diperoleh",
        `Latitude: ${newCoordinates.latitude.toFixed(7)}\nLongitude: ${newCoordinates.longitude.toFixed(7)}`,
      );
    } catch (error: any) {
      showDialog(
        "error",
        "Gagal mengambil koordinat GPS",
        error?.message ??
          "Lokasi HP tidak dapat diperoleh. Pastikan GPS aktif dan coba kembali.",
      );
    } finally {
      setLocationLoading(false);
    }
  };

  // =========================================================
  // MEMUAT DATA PENUGASAN DAN TAHAPAN
  // =========================================================

  const loadInitialData = useCallback(async () => {
    if (!Number.isFinite(assignmentId) || assignmentId <= 0) {
      showDialog(
        "error",
        "Penugasan tidak valid",
        "ID penugasan tidak ditemukan.",
      );

      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const [assignmentResponse, stageResponse] = await Promise.all([
        assignmentService.getAssignment(assignmentId),
        activityStageService.getActivityStages(),
      ]);

      const assignmentData = unwrapResponse<Assignment>(assignmentResponse);

      const stageData = unwrapResponse<ActivityStage[]>(stageResponse);

      if (!assignmentData) {
        throw new Error("Data penugasan tidak ditemukan.");
      }

      const availableStages = Array.isArray(stageData) ? stageData : [];

      const availableLands = assignmentData.lands ?? [];

      setAssignment(assignmentData);
      setStages(availableStages);

      // =====================================================
      // JIKA DIBUKA DARI TOMBOL LANJUTKAN DRAFT
      // =====================================================

      if (requestedReportUuid) {
        const report =
          await activityReportService.getReport(requestedReportUuid);

        // Pastikan laporan masih berstatus Draft.
        if (report.status !== "draft") {
          throw new Error(
            "Laporan ini bukan lagi berstatus Draft dan tidak dapat dilanjutkan.",
          );
        }

        // Pastikan laporan berasal dari penugasan yang benar.
        if (Number(report.assignment?.id) !== assignmentId) {
          throw new Error(
            "Penugasan laporan tidak sesuai dengan penugasan yang dipilih.",
          );
        }

        // Pastikan lahan masih termasuk penugasan.
        const reportLand = availableLands.find(
          (land) => land.id === Number(report.land.id),
        );

        if (!reportLand) {
          throw new Error(
            "Lahan pada laporan tidak ditemukan dalam daftar penugasan.",
          );
        }

        // Cari tahapan yang digunakan oleh laporan lama.
        const reportStage = availableStages.find(
          (stage) => stage.id === Number(report.activity_stage.id),
        );

        if (!reportStage) {
          throw new Error("Tahapan kegiatan pada laporan tidak ditemukan.");
        }

        // ===================================================
        // MUAT ANGGARAN TAHAPAN
        // ===================================================

        const budgetResponse = await activityBudgetService.getBudget(
          assignmentId,
          reportStage.id,
        );

        const budgetData = unwrapResponse<ActivityBudgetData>(budgetResponse);

        if (!budgetData) {
          throw new Error("Anggaran kegiatan untuk Draft ini tidak ditemukan.");
        }

        // ===================================================
        // PULIHKAN DAFTAR KEGIATAN
        // ===================================================

        const restoredItems: ExecutionItem[] = report.items.map(
          (reportItem) => {
            const category = reportStage.work_categories?.find((categoryItem) =>
              categoryItem.activities?.some(
                (activity) => activity.id === reportItem.activity_id,
              ),
            );

            const activity = category?.activities?.find(
              (activityItem) => activityItem.id === reportItem.activity_id,
            );

            if (!category || !activity) {
              throw new Error(
                `Kegiatan ${reportItem.activity?.name ?? reportItem.activity_id} tidak ditemukan pada tahapan laporan.`,
              );
            }

            const budgetItem = budgetData.items?.find(
              (item) => item.activity_id === reportItem.activity_id,
            );

            // Foto yang berasal dari server harus menggunakan
            // URL server, bukan URI lokal perangkat sebelumnya.
            const restoredPhotos: ExecutionPhoto[] = (
              reportItem.photos ?? []
            ).map((photo) => ({
              uri: photo.url,
              fileName: photo.original_name,
              mimeType: photo.mime_type,

              latitude:
                photo.latitude !== null ? Number(photo.latitude) : undefined,

              longitude:
                photo.longitude !== null ? Number(photo.longitude) : undefined,
            }));

            return {
              activityId: reportItem.activity_id,
              activityCode: activity.code,
              activityName: activity.name,
              categoryName: category.name,

              unit: reportItem.unit,

              volume: Number(reportItem.volume),

              notes: reportItem.notes ?? "",

              unitPrice: Number(budgetItem?.unit_price ?? 0),

              photos: restoredPhotos,

              latitude:
                restoredPhotos.find(
                  (photo) => typeof photo.latitude === "number",
                )?.latitude ?? null,

              longitude:
                restoredPhotos.find(
                  (photo) => typeof photo.longitude === "number",
                )?.longitude ?? null,

              backendItemId: reportItem.id,

              // Foto yang sudah berasal dari server tidak
              // perlu diunggah ulang ketika Draft disimpan.
              uploadedPhotoUris: restoredPhotos.map((photo) => photo.uri),
            };
          },
        );

        // ===================================================
        // SET SEMUA DATA KE STATE
        // ===================================================

        setReportUuid(report.uuid);

        setSelectedLandId(reportLand.id);

        setSelectedStageId(reportStage.id);

        setSelectedCategoryId(null);

        setSelectedActivityId(null);

        setBudget(budgetData);

        setExecutionItems(restoredItems);

        setVolume("");

        setNotes("");

        setPhotos([]);

        setCoordinates(null);

        setEditingActivityId(null);

        return;
      }

      // =====================================================
      // JIKA MEMBUAT LAPORAN BARU
      // =====================================================

      if (availableLands.length > 0) {
        const requestedLand = availableLands.find(
          (land) => land.id === requestedLandId,
        );

        setSelectedLandId(requestedLand?.id ?? availableLands[0].id);
      } else {
        setSelectedLandId(null);
      }

      setReportUuid(null);
      setSelectedStageId(null);
      setSelectedCategoryId(null);
      setSelectedActivityId(null);
      setExecutionItems([]);
      setBudget(null);
    } catch (error: any) {
      showDialog(
        "error",
        "Gagal memuat data laporan",
        error?.response?.data?.message ??
          error?.message ??
          "Data laporan tidak dapat dimuat.",
      );
    } finally {
      setLoading(false);
    }
  }, [assignmentId, requestedLandId, requestedReportUuid, showDialog]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  // =========================================================
  // DATA YANG SEDANG DIPILIH
  // =========================================================

  const selectedStage = useMemo(
    () => stages.find((stage) => stage.id === selectedStageId) ?? null,
    [stages, selectedStageId],
  );

  const categories: WorkCategory[] = useMemo(
    () => selectedStage?.work_categories ?? [],
    [selectedStage],
  );

  const selectedCategory = useMemo(
    () =>
      categories.find((category) => category.id === selectedCategoryId) ?? null,
    [categories, selectedCategoryId],
  );

  const selectedLand = useMemo(
    () => assignment?.lands?.find((land) => land.id === selectedLandId) ?? null,
    [assignment, selectedLandId],
  );

  // =========================================================
  // MEMUAT ANGGARAN
  // =========================================================

  const loadBudget = useCallback(
    async (stageId: number) => {
      try {
        setBudgetLoading(true);
        setBudget(null);

        const response = await activityBudgetService.getBudget(
          assignmentId,
          stageId,
        );

        const budgetData = unwrapResponse<ActivityBudgetData>(response);
        setBudget(budgetData ?? null);
      } catch (error: any) {
        setBudget(null);

        showDialog(
          "error",
          "Anggaran tidak tersedia",
          error?.response?.data?.message ??
            error?.message ??
            "Anggaran kegiatan tidak dapat dimuat.",
        );
      } finally {
        setBudgetLoading(false);
      }
    },
    [assignmentId, showDialog],
  );

  // =========================================================
  // RESET FORM KEGIATAN
  // =========================================================

  const resetActivityForm = useCallback(() => {
    setSelectedActivityId(null);
    setVolume("");
    setNotes("");
    setPhotos([]);
    setCoordinates(null);
    setEditingActivityId(null);
  }, []);

  // =========================================================
  // PILIH TAHAPAN
  // =========================================================

  const handleSelectStage = (stage: ActivityStage) => {
    if (saving) return;

    if (reportUuid && selectedStageId !== stage.id) {
      showDialog(
        "warning",
        "Tahapan tidak dapat diganti",
        "Draft laporan sudah tersimpan. Selesaikan laporan ini terlebih dahulu sebelum membuat laporan untuk tahapan lain.",
      );
      return;
    }

    if (selectedStageId === stage.id) return;

    const changeStage = () => {
      setSelectedStageId(stage.id);
      setSelectedCategoryId(null);
      resetActivityForm();
      setExecutionItems([]);
      setBudget(null);
      loadBudget(stage.id);
    };

    if (executionItems.length > 0) {
      showDialog(
        "warning",
        "Ganti tahapan kegiatan?",
        "Daftar kegiatan yang sudah dimasukkan akan dikosongkan apabila tahapan diganti.",
        "Ya, ganti tahapan",
        changeStage,
      );
      return;
    }

    changeStage();
  };

  // =========================================================
  // PILIH KATEGORI
  // =========================================================

  const handleSelectCategory = (category: WorkCategory) => {
    setSelectedCategoryId(category.id);
    resetActivityForm();
  };

  // =========================================================
  // ANGGARAN KEGIATAN
  // =========================================================

  const getBudgetItem = useCallback(
    (activityId: number): ActivityBudgetItem | undefined =>
      budget?.items?.find((item) => item.activity_id === activityId),
    [budget],
  );

  const getAvailableVolume = useCallback(
    (activityId: number): number => {
      const budgetItem = getBudgetItem(activityId);

      const existingItem = executionItems.find(
        (item) => item.activityId === activityId,
      );

      const remainingVolume = Number(budgetItem?.remaining_volume ?? 0);
      const oldVolume = existingItem?.volume ?? 0;

      return Math.max(0, remainingVolume + oldVolume);
    },
    [executionItems, getBudgetItem],
  );

  // =========================================================
  // KEGIATAN YANG TERSEDIA
  // =========================================================

  const availableActivities: Activity[] = useMemo(() => {
    if (!selectedCategory || !budget?.items) return [];

    const budgetActivityIds = new Set(
      budget.items.map((item) => item.activity_id),
    );

    return (selectedCategory.activities ?? []).filter((activity) =>
      budgetActivityIds.has(activity.id),
    );
  }, [selectedCategory, budget]);

  const selectedBudgetItem = useMemo(
    () => (selectedActivityId ? getBudgetItem(selectedActivityId) : undefined),
    [selectedActivityId, getBudgetItem],
  );

  const selectedActivity = useMemo(
    () =>
      availableActivities.find(
        (activity) => activity.id === selectedActivityId,
      ) ?? null,
    [availableActivities, selectedActivityId],
  );

  // =========================================================
  // PILIH KEGIATAN
  // =========================================================

  const handleSelectActivity = (activity: Activity) => {
    setSelectedActivityId(activity.id);
    setVolume("");
    setNotes("");
    setPhotos([]);
    setCoordinates(null);
    setEditingActivityId(null);
  };

  // =========================================================
  // TAMBAH / PERBARUI KEGIATAN
  // =========================================================

  const handleAddActivity = () => {
    if (saving || locationLoading) return;

    if (!selectedCategory) {
      showDialog(
        "warning",
        "Kategori belum dipilih",
        "Silakan pilih kategori pekerjaan terlebih dahulu.",
      );
      return;
    }

    if (!selectedActivityId) {
      showDialog(
        "warning",
        "Kegiatan belum dipilih",
        "Silakan pilih kegiatan yang akan dimasukkan.",
      );
      return;
    }

    const activity = availableActivities.find(
      (item) => item.id === selectedActivityId,
    );

    const budgetItem = getBudgetItem(selectedActivityId);

    if (!activity || !budgetItem) {
      showDialog(
        "error",
        "Data kegiatan tidak ditemukan",
        "Kegiatan tidak tersedia dalam anggaran kelompok tani.",
      );
      return;
    }

    const inputVolume = parseVolume(volume);

    if (!Number.isFinite(inputVolume) || inputVolume <= 0) {
      showDialog(
        "warning",
        "Volume belum valid",
        "Masukkan volume kegiatan lebih besar dari 0.",
      );
      return;
    }

    const availableVolume = getAvailableVolume(selectedActivityId);

    if (inputVolume > availableVolume) {
      showDialog(
        "warning",
        "Volume melebihi anggaran",
        `Volume maksimal yang dapat dimasukkan adalah ${formatNumber(
          availableVolume,
        )} ${budgetItem.unit}.`,
      );
      return;
    }

    // Jika terdapat foto, koordinat GPS wajib sudah diperoleh.
    if (photos.length > 0 && !coordinates) {
      showDialog(
        "warning",
        "Koordinat GPS belum diambil",
        "Tekan tombol Ambil Lokasi GPS terlebih dahulu sebelum menambahkan kegiatan yang memiliki foto.",
      );
      return;
    }

    setExecutionItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.activityId === activity.id,
      );

      const selectedPhotoUris = new Set(photos.map((photo) => photo.uri));

      const newItem: ExecutionItem = {
        activityId: activity.id,
        activityCode: activity.code,
        activityName: activity.name,
        categoryName: selectedCategory.name,
        unit: budgetItem.unit,
        volume: inputVolume,
        notes: notes.trim(),
        unitPrice: Number(budgetItem.unit_price ?? 0),
        photos: [...photos],

        latitude: photos.length > 0 ? (coordinates?.latitude ?? null) : null,
        longitude: photos.length > 0 ? (coordinates?.longitude ?? null) : null,

        backendItemId: existingItem?.backendItemId,

        uploadedPhotoUris:
          existingItem?.uploadedPhotoUris?.filter((uri) =>
            selectedPhotoUris.has(uri),
          ) ?? [],
      };

      if (existingItem) {
        return currentItems.map((item) =>
          item.activityId === activity.id ? newItem : item,
        );
      }

      return [...currentItems, newItem];
    });

    resetActivityForm();
  };

  // =========================================================
  // EDIT KEGIATAN
  // =========================================================

  const handleEditActivity = (item: ExecutionItem) => {
    if (saving) return;

    const category = categories.find(
      (categoryItem) => categoryItem.name === item.categoryName,
    );

    if (!category) {
      showDialog(
        "error",
        "Kategori tidak ditemukan",
        "Kategori untuk kegiatan ini tidak tersedia pada tahapan yang dipilih.",
      );
      return;
    }

    setSelectedCategoryId(category.id);
    setSelectedActivityId(item.activityId);
    setVolume(String(item.volume));
    setNotes(item.notes);
    setPhotos(item.photos ?? []);

    setCoordinates(
      item.latitude !== null && item.longitude !== null
        ? {
            latitude: item.latitude,
            longitude: item.longitude,
          }
        : null,
    );

    setEditingActivityId(item.activityId);
  };

  // =========================================================
  // HAPUS KEGIATAN
  // =========================================================

  const handleDeleteActivity = (activityId: number) => {
    if (saving) return;

    const targetItem = executionItems.find(
      (item) => item.activityId === activityId,
    );

    if (!targetItem) return;

    showDialog(
      "warning",
      "Hapus kegiatan?",
      "Kegiatan ini akan dihapus dari daftar input dan jika sudah tersimpan, rincian tersebut juga akan dihapus dari server.",
      "Ya, hapus",
      async () => {
        try {
          setSaving(true);

          if (reportUuid && targetItem.backendItemId) {
            await activityReportService.deleteItem(
              reportUuid,
              targetItem.backendItemId,
            );
          }

          setExecutionItems((currentItems) =>
            currentItems.filter((item) => item.activityId !== activityId),
          );

          if (editingActivityId === activityId) {
            resetActivityForm();
          }

          showDialog(
            "success",
            "Kegiatan berhasil dihapus",
            "Data kegiatan telah dihapus dari daftar.",
          );
        } catch (error: any) {
          showDialog(
            "error",
            "Gagal menghapus kegiatan",
            error?.response?.data?.message ??
              error?.message ??
              "Rincian kegiatan tidak dapat dihapus.",
          );
        } finally {
          setSaving(false);
        }
      },
    );
  };

  // =========================================================
  // RINGKASAN
  // =========================================================

  const totalVolume = useMemo(
    () => executionItems.reduce((total, item) => total + item.volume, 0),
    [executionItems],
  );

  const totalEstimatedAmount = useMemo(
    () =>
      executionItems.reduce(
        (total, item) => total + item.volume * item.unitPrice,
        0,
      ),
    [executionItems],
  );

  // =========================================================
  // SINKRONISASI DRAFT KE BACKEND
  // =========================================================

  const syncDraftToBackend = async (): Promise<string> => {
    if (!assignment || !selectedLandId || !selectedStageId) {
      throw new Error(
        "Pilih penugasan, lahan, dan tahapan kegiatan terlebih dahulu.",
      );
    }

    if (executionItems.length === 0) {
      throw new Error(
        "Masukkan minimal satu kegiatan sebelum menyimpan laporan.",
      );
    }

    let currentUuid = reportUuid;

    if (!currentUuid) {
      const today = new Date();

      const reportDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0"),
      ].join("-");

      const report = await activityReportService.createReport({
        assignment_id: assignmentId,
        land_id: selectedLandId,
        activity_stage_id: selectedStageId,
        report_date: reportDate,
        notes: null,
      });

      currentUuid = report.uuid;
      setReportUuid(currentUuid);
    }

    for (const item of executionItems) {
      let backendItemId = item.backendItemId;

      const payload = {
        activity_id: item.activityId,
        volume: item.volume,
        notes: item.notes.trim() || null,
      };

      if (backendItemId) {
        await activityReportService.updateItem(
          currentUuid,
          backendItemId,
          payload,
        );
      } else {
        const savedItem = await activityReportService.addItem(
          currentUuid,
          payload,
        );

        backendItemId = savedItem.id;
      }

      setExecutionItems((currentItems) =>
        currentItems.map((currentItem) =>
          currentItem.activityId === item.activityId
            ? { ...currentItem, backendItemId }
            : currentItem,
        ),
      );

      const uploadedUris = [...(item.uploadedPhotoUris ?? [])];

      const pendingPhotos = item.photos.filter(
        (photo) => !uploadedUris.includes(photo.uri),
      );

      if (pendingPhotos.length > 0) {
        if (item.latitude === null || item.longitude === null) {
          throw new Error(
            `Koordinat GPS untuk kegiatan ${item.activityCode} belum tersedia. Edit kegiatan dan ambil lokasi GPS terlebih dahulu.`,
          );
        }

        // Setiap foto dikirim dengan koordinat GPS kegiatan.
        const photosWithCoordinates = pendingPhotos.map((photo) => ({
          ...photo,
          latitude: item.latitude as number,
          longitude: item.longitude as number,
        }));

        await activityReportService.uploadPhotos(
          currentUuid,
          backendItemId,
          photosWithCoordinates,
        );

        const updatedUploadedUris = [
          ...uploadedUris,
          ...pendingPhotos.map((photo) => photo.uri),
        ];

        setExecutionItems((currentItems) =>
          currentItems.map((currentItem) =>
            currentItem.activityId === item.activityId
              ? {
                  ...currentItem,
                  backendItemId,
                  uploadedPhotoUris: updatedUploadedUris,
                }
              : currentItem,
          ),
        );
      }
    }

    return currentUuid;
  };

  // =========================================================
  // SIMPAN DRAFT
  // =========================================================

  const handleSaveDraft = async () => {
    if (saving) return;

    if (!selectedLandId || !selectedStageId) {
      showDialog(
        "warning",
        "Data belum lengkap",
        "Pilih lahan dan tahapan kegiatan terlebih dahulu.",
      );
      return;
    }

    if (executionItems.length === 0) {
      showDialog(
        "warning",
        "Belum ada kegiatan",
        "Masukkan minimal satu kegiatan sebelum menyimpan draft.",
      );
      return;
    }

    try {
      setSaving(true);

      await syncDraftToBackend();

      showDialog(
        "success",
        "Draft berhasil disimpan",
        `${executionItems.length} kegiatan berhasil disimpan ke server. Laporan masih berstatus Draft.`,
      );
    } catch (error: any) {
      showDialog(
        "error",
        "Gagal menyimpan Draft",
        error?.response?.data?.message ??
          error?.message ??
          "Terjadi kesalahan saat menyimpan laporan.",
      );
    } finally {
      setSaving(false);
    }
  };

  // =========================================================
  // KIRIM LAPORAN
  // =========================================================

  const handleSubmitReport = () => {
    if (saving) return;

    if (!selectedLandId || !selectedStageId) {
      showDialog(
        "warning",
        "Data belum lengkap",
        "Pastikan lahan dan tahapan kegiatan sudah dipilih.",
      );
      return;
    }

    if (executionItems.length === 0) {
      showDialog(
        "warning",
        "Belum ada kegiatan",
        "Masukkan minimal satu kegiatan sebelum mengirim laporan.",
      );
      return;
    }

    showDialog(
      "warning",
      "Kirim laporan kegiatan?",
      `Anda akan mengirim ${executionItems.length} kegiatan dengan total estimasi biaya ${formatCurrency(
        totalEstimatedAmount,
      )}. Pastikan seluruh data sudah benar.`,
      "Ya, kirim laporan",
      async () => {
        try {
          setSaving(true);

          const uuid = await syncDraftToBackend();

          await activityReportService.submitReport(uuid);

          showDialog(
            "success",
            "Laporan berhasil dikirim",
            "Laporan kegiatan berhasil dikirim ke server untuk proses pemeriksaan.",
            "Kembali",
            () => router.back(),
          );
        } catch (error: any) {
          showDialog(
            "error",
            "Gagal mengirim laporan",
            error?.response?.data?.message ??
              error?.message ??
              "Terjadi kesalahan saat mengirim laporan.",
          );
        } finally {
          setSaving(false);
        }
      },
    );
  };

  // =========================================================
  // TAMPILAN LOADING
  // =========================================================

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={Colors.background}
        />

        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Memuat data penugasan...</Text>
      </SafeAreaView>
    );
  }

  // =========================================================
  // PENUGASAN TIDAK DITEMUKAN
  // =========================================================

  if (!assignment) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={Colors.background}
        />

        <Ionicons
          name="document-text-outline"
          size={48}
          color={Colors.textSecondary}
        />

        <Text style={styles.emptyTitle}>Data penugasan tidak ditemukan</Text>

        <Text style={styles.emptyDescription}>
          Silakan kembali dan pilih penugasan yang tersedia.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.primaryButtonText}>Kembali</Text>
        </TouchableOpacity>

        <ExecutionDialog dialog={dialog} onClose={closeDialog} />
      </SafeAreaView>
    );
  }

  // =========================================================
  // TAMPILAN UTAMA
  // =========================================================

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.surface} />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          disabled={saving}
        >
          <Ionicons name="arrow-back" size={22} color={Colors.text} />
        </TouchableOpacity>

        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Input Realisasi Kegiatan</Text>
          <Text style={styles.headerSubtitle}>
            Pelaporan kegiatan penugasan PSR
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* INFORMASI PENUGASAN */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeading}>
            <View style={styles.sectionIcon}>
              <Ionicons
                name="person-outline"
                size={19}
                color={Colors.primary}
              />
            </View>
            <Text style={styles.sectionTitle}>Informasi Penugasan</Text>
          </View>

          <Text style={styles.fieldLabel}>Nama Petani</Text>
          <Text style={styles.informationValue}>
            {assignment.farmer?.name ?? "-"}
          </Text>

          <View style={styles.informationDivider} />

          <Text style={styles.fieldLabel}>Kelompok Tani</Text>
          <Text style={styles.informationValue}>
            {assignment.farmer_group?.name ?? "-"}
          </Text>

          <View style={styles.informationDivider} />

          <Text style={styles.fieldLabel}>NIK</Text>
          <Text style={styles.informationValue}>
            {assignment.farmer?.nik ?? "-"}
          </Text>
        </View>

        {/* PILIH LAHAN */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeading}>
            <View style={styles.sectionIcon}>
              <Ionicons
                name="location-outline"
                size={19}
                color={Colors.primary}
              />
            </View>
            <Text style={styles.sectionTitle}>Lokasi Lahan</Text>
          </View>

          {assignment.lands?.length ? (
            assignment.lands.map((land) => {
              const isSelected = selectedLandId === land.id;

              return (
                <TouchableOpacity
                  key={land.id}
                  activeOpacity={0.8}
                  disabled={saving || !!reportUuid}
                  style={[
                    styles.selectionCard,
                    isSelected && styles.selectionCardActive,
                  ]}
                  onPress={() => {
                    if (selectedLandId === land.id) return;

                    if (reportUuid) {
                      showDialog(
                        "warning",
                        "Lahan tidak dapat diganti",
                        "Draft laporan sudah tersimpan. Selesaikan laporan ini terlebih dahulu sebelum membuat laporan untuk lahan lain.",
                      );
                      return;
                    }

                    const changeLand = () => {
                      setSelectedLandId(land.id);
                      setExecutionItems([]);
                      resetActivityForm();
                    };

                    if (executionItems.length > 0) {
                      showDialog(
                        "warning",
                        "Ganti lahan?",
                        "Daftar kegiatan yang sudah dimasukkan akan dikosongkan.",
                        "Ya, ganti lahan",
                        changeLand,
                      );
                    } else {
                      changeLand();
                    }
                  }}
                >
                  <View style={styles.selectionMain}>
                    <Text
                      style={[
                        styles.selectionTitle,
                        isSelected && styles.selectionTitleActive,
                      ]}
                    >
                      Bidang {land.field_number}
                    </Text>

                    <Text style={styles.selectionDescription}>
                      Luas {formatNumber(land.area)} Ha
                    </Text>

                    {!!land.address && (
                      <Text style={styles.selectionDescription}>
                        {land.address}
                      </Text>
                    )}
                  </View>

                  <Ionicons
                    name={isSelected ? "radio-button-on" : "radio-button-off"}
                    size={22}
                    color={isSelected ? Colors.primary : Colors.textSecondary}
                  />
                </TouchableOpacity>
              );
            })
          ) : (
            <Text style={styles.emptyDescription}>
              Data lahan tidak tersedia.
            </Text>
          )}

          {selectedLand && (
            <View style={styles.selectedLandInfo}>
              <Ionicons
                name="checkmark-circle"
                size={16}
                color={Colors.success}
              />
              <Text style={styles.selectedLandText}>
                Lahan terpilih: Bidang {selectedLand.field_number}
              </Text>
            </View>
          )}
        </View>

        {/* PILIH TAHAPAN */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeading}>
            <View style={styles.sectionIcon}>
              <Ionicons
                name="layers-outline"
                size={19}
                color={Colors.primary}
              />
            </View>
            <Text style={styles.sectionTitle}>Tahapan Kegiatan</Text>
          </View>

          <Text style={styles.helperText}>
            Pilih tahapan kegiatan sesuai pekerjaan yang dilaksanakan.
          </Text>

          {stages.map((stage) => {
            const isSelected = selectedStageId === stage.id;

            return (
              <TouchableOpacity
                key={stage.id}
                activeOpacity={0.8}
                disabled={saving || !!reportUuid}
                style={[
                  styles.selectionCard,
                  isSelected && styles.selectionCardActive,
                ]}
                onPress={() => handleSelectStage(stage)}
              >
                <View style={styles.stageCode}>
                  <Text style={styles.stageCodeText}>{stage.code}</Text>
                </View>

                <View style={styles.selectionMain}>
                  <Text
                    style={[
                      styles.selectionTitle,
                      isSelected && styles.selectionTitleActive,
                    ]}
                  >
                    {stage.name}
                  </Text>
                  <Text style={styles.selectionDescription}>
                    Tahap {stage.stage_number}
                  </Text>
                </View>

                <Ionicons
                  name={isSelected ? "radio-button-on" : "radio-button-off"}
                  size={22}
                  color={isSelected ? Colors.primary : Colors.textSecondary}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ANGGARAN */}
        {selectedStage && (
          <View style={styles.budgetCard}>
            <View style={styles.budgetHeader}>
              <View style={styles.budgetIcon}>
                <Ionicons
                  name="wallet-outline"
                  size={20}
                  color={Colors.primary}
                />
              </View>

              <View style={styles.budgetHeaderText}>
                <Text style={styles.budgetTitle}>Anggaran Kegiatan</Text>
                <Text style={styles.budgetSubtitle}>
                  {selectedStage.code} - {selectedStage.name}
                </Text>
              </View>

              {budgetLoading && (
                <ActivityIndicator size="small" color={Colors.primary} />
              )}
            </View>

            {budget && !budgetLoading ? (
              <>
                <View style={styles.budgetStats}>
                  <View style={styles.budgetStatItem}>
                    <Text style={styles.budgetStatLabel}>Luas Anggaran</Text>
                    <Text style={styles.budgetStatValue}>
                      {formatNumber(budget.budget?.area_snapshot)} Ha
                    </Text>
                  </View>

                  <View style={styles.budgetStatDivider} />

                  <View style={styles.budgetStatItem}>
                    <Text style={styles.budgetStatLabel}>Jumlah Item</Text>
                    <Text style={styles.budgetStatValue}>
                      {budget.items?.length ?? 0}
                    </Text>
                  </View>
                </View>

                <Text style={styles.budgetGroupName}>
                  {budget.farmer_group?.name ?? "-"}
                </Text>
              </>
            ) : (
              !budgetLoading && (
                <Text style={styles.emptyDescription}>
                  Data anggaran belum tersedia.
                </Text>
              )
            )}
          </View>
        )}

        {/* KATEGORI PEKERJAAN */}
        {selectedStage && budget && !budgetLoading && (
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeading}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="grid-outline"
                  size={19}
                  color={Colors.primary}
                />
              </View>
              <Text style={styles.sectionTitle}>Kategori Pekerjaan</Text>
            </View>

            {categories.map((category) => {
              const isSelected = selectedCategoryId === category.id;

              return (
                <TouchableOpacity
                  key={category.id}
                  activeOpacity={0.8}
                  disabled={saving}
                  style={[
                    styles.selectionCard,
                    isSelected && styles.selectionCardActive,
                  ]}
                  onPress={() => handleSelectCategory(category)}
                >
                  <View style={styles.categoryCode}>
                    <Text style={styles.categoryCodeText}>{category.code}</Text>
                  </View>

                  <View style={styles.selectionMain}>
                    <Text
                      style={[
                        styles.selectionTitle,
                        isSelected && styles.selectionTitleActive,
                      ]}
                    >
                      {category.name}
                    </Text>
                    <Text style={styles.selectionDescription}>
                      {category.activities?.length ?? 0} kegiatan terdaftar
                    </Text>
                  </View>

                  <Ionicons
                    name={isSelected ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={isSelected ? Colors.primary : Colors.textSecondary}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* PILIH KEGIATAN */}
        {selectedCategory && budget && (
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeading}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="construct-outline"
                  size={19}
                  color={Colors.primary}
                />
              </View>
              <Text style={styles.sectionTitle}>Pilih Kegiatan</Text>
            </View>

            {availableActivities.length > 0 ? (
              availableActivities.map((activity) => {
                const item = getBudgetItem(activity.id);
                const isSelected = selectedActivityId === activity.id;

                return (
                  <TouchableOpacity
                    key={activity.id}
                    activeOpacity={0.8}
                    disabled={saving}
                    style={[
                      styles.activityOption,
                      isSelected && styles.activityOptionActive,
                    ]}
                    onPress={() => handleSelectActivity(activity)}
                  >
                    <View style={styles.activityOptionMain}>
                      <Text style={styles.activityCode}>{activity.code}</Text>
                      <Text style={styles.activityName}>{activity.name}</Text>

                      <Text style={styles.activityBudgetText}>
                        Sisa anggaran:{" "}
                        {formatNumber(
                          Number(item?.remaining_volume ?? 0) +
                            Number(
                              executionItems.find(
                                (executionItem) =>
                                  executionItem.activityId === activity.id,
                              )?.volume ?? 0,
                            ),
                        )}{" "}
                        {item?.unit ?? ""}
                      </Text>
                    </View>

                    <Ionicons
                      name={isSelected ? "radio-button-on" : "radio-button-off"}
                      size={22}
                      color={isSelected ? Colors.primary : Colors.textSecondary}
                    />
                  </TouchableOpacity>
                );
              })
            ) : (
              <View style={styles.emptyBox}>
                <Ionicons
                  name="information-circle-outline"
                  size={22}
                  color={Colors.textSecondary}
                />
                <Text style={styles.emptyDescription}>
                  Tidak ada kegiatan dalam anggaran untuk kategori ini.
                </Text>
              </View>
            )}
          </View>
        )}

        {/* FORM INPUT KEGIATAN */}
        {selectedActivity && selectedBudgetItem && (
          <View style={styles.inputCard}>
            <View style={styles.inputCardHeader}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="create-outline"
                  size={19}
                  color={Colors.primary}
                />
              </View>

              <View style={styles.inputCardHeaderText}>
                <Text style={styles.sectionTitle}>
                  {editingActivityId !== null
                    ? "Edit Realisasi Kegiatan"
                    : "Input Realisasi Kegiatan"}
                </Text>

                <Text style={styles.inputActivityName}>
                  {selectedActivity.code} - {selectedActivity.name}
                </Text>
              </View>
            </View>

            <View style={styles.volumeInfo}>
              <Text style={styles.volumeInfoLabel}>
                Sisa volume yang dapat diinput
              </Text>
              <Text style={styles.volumeInfoValue}>
                {formatNumber(getAvailableVolume(selectedActivityId!))}{" "}
                {selectedBudgetItem.unit}
              </Text>
            </View>

            <Text style={styles.fieldLabel}>Volume Realisasi</Text>

            <View style={styles.volumeInputRow}>
              <TextInput
                value={volume}
                onChangeText={setVolume}
                placeholder="Contoh: 10"
                placeholderTextColor={Colors.placeholder}
                keyboardType="decimal-pad"
                editable={!saving}
                style={styles.volumeInput}
              />

              <View style={styles.unitContainer}>
                <Text style={styles.unitText}>{selectedBudgetItem.unit}</Text>
              </View>
            </View>

            <Text style={styles.fieldLabel}>Keterangan</Text>

            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Masukkan keterangan (opsional)"
              placeholderTextColor={Colors.placeholder}
              multiline
              editable={!saving}
              textAlignVertical="top"
              style={styles.notesInput}
            />

            {/* FORM KOORDINAT GPS */}
            <View
              style={{
                marginTop: 18,
                padding: 14,
                borderWidth: 1,
                borderColor: Colors.border,
                borderRadius: 14,
                backgroundColor: Colors.lightGray,
                gap: 10,
              }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              >
                <Ionicons name="location" size={21} color={Colors.primary} />
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "700",
                    color: Colors.text,
                  }}
                >
                  Koordinat Lokasi Kegiatan
                </Text>
              </View>

              <Text
                style={{
                  fontSize: 13,
                  lineHeight: 19,
                  color: Colors.textSecondary,
                }}
              >
                Ambil koordinat langsung dari GPS HP di lokasi pelaksanaan
                kegiatan. Koordinat ini akan disimpan bersama dokumentasi foto.
              </Text>

              <View style={{ gap: 5 }}>
                <Text style={styles.fieldLabel}>Latitude</Text>
                <View
                  style={{
                    minHeight: 46,
                    justifyContent: "center",
                    paddingHorizontal: 12,
                    borderWidth: 1,
                    borderColor: Colors.border,
                    borderRadius: 9,
                    backgroundColor: Colors.surface,
                  }}
                >
                  <Text style={{ color: Colors.text, fontSize: 15 }}>
                    {coordinates
                      ? coordinates.latitude.toFixed(7)
                      : "Belum diambil"}
                  </Text>
                </View>
              </View>

              <View style={{ gap: 5 }}>
                <Text style={styles.fieldLabel}>Longitude</Text>
                <View
                  style={{
                    minHeight: 46,
                    justifyContent: "center",
                    paddingHorizontal: 12,
                    borderWidth: 1,
                    borderColor: Colors.border,
                    borderRadius: 9,
                    backgroundColor: Colors.surface,
                  }}
                >
                  <Text style={{ color: Colors.text, fontSize: 15 }}>
                    {coordinates
                      ? coordinates.longitude.toFixed(7)
                      : "Belum diambil"}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={0.85}
                disabled={locationLoading || saving}
                onPress={handleGetCurrentLocation}
                style={{
                  minHeight: 48,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 9,
                  paddingHorizontal: 12,
                  borderRadius: 10,
                  backgroundColor: Colors.primary,
                  opacity: locationLoading || saving ? 0.7 : 1,
                }}
              >
                {locationLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Ionicons name="navigate-outline" size={19} color="#FFFFFF" />
                )}

                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: 14,
                    fontWeight: "700",
                  }}
                >
                  {locationLoading
                    ? "Mengambil Lokasi..."
                    : coordinates
                      ? "Perbarui Lokasi GPS"
                      : "Ambil Lokasi GPS"}
                </Text>
              </TouchableOpacity>

              {coordinates && (
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Ionicons
                    name="checkmark-circle"
                    size={16}
                    color={Colors.success}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      color: Colors.success,
                      fontWeight: "600",
                    }}
                  >
                    Koordinat GPS berhasil diperoleh dari HP.
                  </Text>
                </View>
              )}
            </View>

            {/* DOKUMENTASI FOTO */}
            <ExecutionPhotoPicker
              photos={photos}
              onChange={setPhotos}
              maxPhotos={10}
            />

            <View style={styles.formButtonRow}>
              {editingActivityId !== null && (
                <TouchableOpacity
                  style={styles.cancelEditButton}
                  disabled={saving}
                  onPress={resetActivityForm}
                >
                  <Text style={styles.cancelEditText}>Batal</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                activeOpacity={0.85}
                disabled={saving || locationLoading}
                style={styles.addActivityButton}
                onPress={handleAddActivity}
              >
                <Ionicons
                  name={
                    editingActivityId !== null
                      ? "save-outline"
                      : "add-circle-outline"
                  }
                  size={19}
                  color="#FFFFFF"
                />

                <Text style={styles.addActivityButtonText}>
                  {editingActivityId !== null
                    ? "Perbarui Kegiatan"
                    : "Tambahkan Kegiatan"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* DAFTAR REALISASI */}
        <View style={styles.sectionCard}>
          <View style={styles.listHeader}>
            <View style={styles.sectionHeading}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="list-outline"
                  size={19}
                  color={Colors.primary}
                />
              </View>
              <Text style={styles.sectionTitle}>Daftar Realisasi Kegiatan</Text>
            </View>

            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{executionItems.length}</Text>
            </View>
          </View>

          <Text style={styles.helperText}>
            Kegiatan yang ditambahkan akan dikumpulkan dalam satu daftar.
          </Text>

          {executionItems.length === 0 ? (
            <View style={styles.emptyList}>
              <Ionicons
                name="clipboard-outline"
                size={36}
                color={Colors.placeholder}
              />

              <Text style={styles.emptyListTitle}>Belum ada kegiatan</Text>

              <Text style={styles.emptyDescription}>
                Pilih kegiatan, masukkan volume, kemudian tekan tombol Tambahkan
                Kegiatan.
              </Text>
            </View>
          ) : (
            executionItems.map((item, index) => (
              <View key={item.activityId} style={styles.executionItem}>
                <View style={styles.executionItemTop}>
                  <View style={styles.executionNumber}>
                    <Text style={styles.executionNumberText}>{index + 1}</Text>
                  </View>

                  <View style={styles.executionItemInfo}>
                    <Text style={styles.executionCode}>
                      {item.activityCode}
                    </Text>

                    <Text style={styles.executionName}>
                      {item.activityName}
                    </Text>

                    <Text style={styles.executionCategory}>
                      {item.categoryName}
                    </Text>
                  </View>

                  <View style={styles.executionActions}>
                    <TouchableOpacity
                      style={styles.smallActionButton}
                      disabled={saving}
                      onPress={() => handleEditActivity(item)}
                    >
                      <Ionicons
                        name="create-outline"
                        size={19}
                        color={Colors.primary}
                      />
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.smallActionButton}
                      disabled={saving}
                      onPress={() => handleDeleteActivity(item.activityId)}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={19}
                        color={Colors.danger}
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.executionItemBottom}>
                  <View>
                    <Text style={styles.executionMetaLabel}>Volume</Text>
                    <Text style={styles.executionMetaValue}>
                      {formatNumber(item.volume)} {item.unit}
                    </Text>
                  </View>

                  <View style={styles.executionAmount}>
                    <Text style={styles.executionMetaLabel}>
                      Estimasi biaya
                    </Text>
                    <Text style={styles.executionMetaValue}>
                      {formatCurrency(item.volume * item.unitPrice)}
                    </Text>
                  </View>
                </View>

                {!!item.notes && (
                  <View style={styles.executionNotes}>
                    <Text style={styles.executionNotesText}>
                      Catatan: {item.notes}
                    </Text>
                  </View>
                )}

                {item.photos.length > 0 && (
                  <View style={styles.executionNotes}>
                    <Text style={styles.executionNotesText}>
                      Dokumentasi: {item.photos.length} foto
                    </Text>
                  </View>
                )}

                {item.latitude !== null && item.longitude !== null && (
                  <View style={styles.executionNotes}>
                    <Text style={styles.executionNotesText}>
                      Koordinat GPS: {item.latitude.toFixed(7)},{" "}
                      {item.longitude.toFixed(7)}
                    </Text>
                  </View>
                )}
              </View>
            ))
          )}
        </View>

        {/* RINGKASAN */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Ringkasan Realisasi</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Jumlah kegiatan</Text>
            <Text style={styles.summaryValue}>
              {executionItems.length} kegiatan
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total volume</Text>
            <Text style={styles.summaryValue}>{formatNumber(totalVolume)}</Text>
          </View>

          <View style={styles.summaryDivider} />

          <Text style={styles.totalAmountLabel}>Total estimasi biaya</Text>
          <Text style={styles.totalAmountValue}>
            {formatCurrency(totalEstimatedAmount)}
          </Text>
        </View>

        {/* TOMBOL AKSI */}
        <View style={styles.bottomActions}>
          <TouchableOpacity
            activeOpacity={0.85}
            disabled={saving || executionItems.length === 0}
            style={styles.saveDraftButton}
            onPress={handleSaveDraft}
          >
            {saving ? (
              <ActivityIndicator color={Colors.primary} />
            ) : (
              <>
                <Ionicons
                  name="save-outline"
                  size={19}
                  color={Colors.primary}
                />
                <Text style={styles.saveDraftText}>Simpan Draft</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            disabled={saving || executionItems.length === 0}
            style={[
              styles.submitButton,
              (saving || executionItems.length === 0) &&
                styles.submitButtonDisabled,
            ]}
            onPress={handleSubmitReport}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Ionicons name="send-outline" size={18} color="#FFFFFF" />
                <Text style={styles.submitButtonText}>Kirim Laporan</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.bottomNote}>
          <Ionicons
            name="shield-checkmark-outline"
            size={16}
            color={Colors.textSecondary}
          />
          <Text style={styles.bottomNoteText}>
            Pastikan data realisasi kegiatan telah sesuai dengan kondisi di
            lapangan.
          </Text>
        </View>
      </ScrollView>

      <ExecutionDialog dialog={dialog} onClose={closeDialog} />
    </SafeAreaView>
  );
}
