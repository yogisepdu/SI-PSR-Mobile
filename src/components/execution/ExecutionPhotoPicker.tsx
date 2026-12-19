import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors, Radius, Spacing } from "../../constants/theme";

export type ExecutionPhoto = {
  uri: string;
  fileName: string;
  mimeType: string;
  latitude?: number;
  longitude?: number;

  // Identitas foto yang sudah tersimpan di backend.
  serverPhotoId?: number;
  isUploaded?: boolean;
};

type Props = {
  photos: ExecutionPhoto[];
  onChange: (photos: ExecutionPhoto[]) => void;
  maxPhotos?: number;
};

type Notice = {
  title: string;
  message: string;
} | null;

export default function ExecutionPhotoPicker({
  photos,
  onChange,
  maxPhotos = 10,
}: Props) {
  const [sourceVisible, setSourceVisible] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);

  const showNotice = (title: string, message: string) => {
    setNotice({ title, message });
  };

  const getCurrentCoordinates = async (): Promise<{
    latitude: number;
    longitude: number;
  } | null> => {
    const permission = await Location.requestForegroundPermissionsAsync();

    if (!permission.granted) {
      showNotice(
        "Izin Lokasi Diperlukan",
        "Aktifkan izin lokasi perangkat agar koordinat GPS dapat disimpan bersama foto dokumentasi.",
      );
      return null;
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  };

  const addFromCamera = async () => {
    if (photos.length >= maxPhotos) {
      setSourceVisible(false);
      showNotice(
        "Batas Foto Tercapai",
        `Maksimal ${maxPhotos} foto untuk setiap kegiatan.`,
      );
      return;
    }

    try {
      setBusy(true);
      setSourceVisible(false);

      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        showNotice(
          "Izin Kamera Diperlukan",
          "Silakan izinkan akses kamera melalui pengaturan perangkat agar dapat mengambil foto dokumentasi.",
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        quality: 0.75,
      });

      if (result.canceled || !result.assets?.length) return;

      const asset = result.assets[0];

      const coordinates = await getCurrentCoordinates();

      if (!coordinates) return;

      onChange([
        ...photos,
        {
          uri: asset.uri,
          fileName: asset.fileName ?? `dokumentasi-${Date.now()}.jpg`,
          mimeType: asset.mimeType ?? "image/jpeg",
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,
        },
      ]);
    } catch {
      showNotice(
        "Kamera Tidak Dapat Dibuka",
        "Terjadi kendala saat membuka kamera. Silakan coba kembali.",
      );
    } finally {
      setBusy(false);
    }
  };

  const addFromGallery = async () => {
    const remaining = maxPhotos - photos.length;

    if (remaining <= 0) {
      setSourceVisible(false);
      showNotice(
        "Batas Foto Tercapai",
        `Maksimal ${maxPhotos} foto untuk setiap kegiatan.`,
      );
      return;
    }

    try {
      setBusy(true);
      setSourceVisible(false);

      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        showNotice(
          "Izin Galeri Diperlukan",
          "Silakan izinkan akses galeri melalui pengaturan perangkat untuk memilih foto dokumentasi.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsMultipleSelection: true,
        selectionLimit: remaining,
        quality: 0.75,
      });

      if (result.canceled || !result.assets?.length) return;

      const coordinates = await getCurrentCoordinates();

      if (!coordinates) return;

      const selected = result.assets
        .slice(0, remaining)
        .map((asset, index) => ({
          uri: asset.uri,
          fileName:
            asset.fileName ?? `dokumentasi-${Date.now()}-${index + 1}.jpg`,
          mimeType: asset.mimeType ?? "image/jpeg",
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,
        }));

      onChange([...photos, ...selected]);
    } catch {
      showNotice(
        "Galeri Tidak Dapat Dibuka",
        "Terjadi kendala saat membuka galeri. Silakan coba kembali.",
      );
    } finally {
      setBusy(false);
    }
  };

  const removePhoto = (index: number) => {
    onChange(photos.filter((_, photoIndex) => photoIndex !== index));
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.headingRow}>
        <Text style={styles.label}>Foto Dokumentasi</Text>

        <View style={styles.counterBadge}>
          <Text style={styles.counter}>
            {photos.length}/{maxPhotos} foto
          </Text>
        </View>
      </View>

      <Text style={styles.helper}>
        Lampirkan foto hasil pekerjaan sebagai bukti pelaksanaan kegiatan.
      </Text>

      {/* BUTTON TAMBAH FOTO */}
      <TouchableOpacity
        style={[styles.addButton, busy && styles.disabledButton]}
        activeOpacity={0.82}
        disabled={busy}
        onPress={() => setSourceVisible(true)}
      >
        <Ionicons name="camera-outline" size={21} color={Colors.primary} />

        <Text style={styles.addButtonText}>
          {busy ? "Memproses foto..." : "Tambah Foto"}
        </Text>

        <Ionicons name="add" size={19} color={Colors.primary} />
      </TouchableOpacity>

      {/* PREVIEW FOTO */}
      {photos.length > 0 && (
        <View style={styles.photoGrid}>
          {photos.map((photo, index) => (
            <View key={`${photo.uri}-${index}`} style={styles.photoWrap}>
              <Image source={{ uri: photo.uri }} style={styles.photo} />

              <TouchableOpacity
                accessibilityLabel={`Hapus foto ${index + 1}`}
                style={styles.removeButton}
                onPress={() => removePhoto(index)}
              >
                <Ionicons name="close" size={15} color="#FFFFFF" />
              </TouchableOpacity>

              <Text style={styles.photoName} numberOfLines={1}>
                Foto {index + 1}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* MODAL PILIH SUMBER FOTO */}
      <Modal
        transparent
        visible={sourceVisible}
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setSourceVisible(false)}
      >
        <View style={styles.modalRoot}>
          <Pressable
            style={styles.backdrop}
            onPress={() => setSourceVisible(false)}
          />

          <View style={styles.sourceModal}>
            <View style={styles.modalHandle} />

            <View style={styles.modalIconWrap}>
              <Ionicons
                name="images-outline"
                size={27}
                color={Colors.primary}
              />
            </View>

            <Text style={styles.modalTitle}>Tambah Foto Dokumentasi</Text>

            <Text style={styles.modalSubtitle}>
              Pilih sumber foto untuk melampirkan bukti pekerjaan yang telah
              dilaksanakan.
            </Text>

            {/* PILIH KAMERA */}
            <TouchableOpacity
              style={styles.sourceOption}
              activeOpacity={0.8}
              onPress={addFromCamera}
            >
              <View style={styles.sourceIconCamera}>
                <Ionicons name="camera" size={22} color={Colors.primary} />
              </View>

              <View style={styles.sourceTextWrap}>
                <Text style={styles.sourceTitle}>Ambil Foto</Text>

                <Text style={styles.sourceDescription}>
                  Gunakan kamera perangkat
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color={Colors.textSecondary}
              />
            </TouchableOpacity>

            {/* PILIH GALERI */}
            <TouchableOpacity
              style={styles.sourceOption}
              activeOpacity={0.8}
              onPress={addFromGallery}
            >
              <View style={styles.sourceIconGallery}>
                <Ionicons name="images" size={22} color="#2563EB" />
              </View>

              <View style={styles.sourceTextWrap}>
                <Text style={styles.sourceTitle}>Pilih dari Galeri</Text>

                <Text style={styles.sourceDescription}>
                  Pilih foto yang sudah tersimpan
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color={Colors.textSecondary}
              />
            </TouchableOpacity>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.cancelButton}
                activeOpacity={0.8}
                onPress={() => setSourceVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* MODAL INFORMASI */}
      <Modal
        transparent
        visible={!!notice}
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setNotice(null)}
      >
        <View style={styles.noticeRoot}>
          <Pressable style={styles.backdrop} onPress={() => setNotice(null)} />

          <View style={styles.noticeModal}>
            <View style={styles.noticeIconWrap}>
              <Ionicons name="information" size={27} color={Colors.primary} />
            </View>

            <Text style={styles.noticeTitle}>{notice?.title}</Text>

            <Text style={styles.noticeMessage}>{notice?.message}</Text>

            <TouchableOpacity
              style={styles.noticeButton}
              activeOpacity={0.85}
              onPress={() => setNotice(null)}
            >
              <Text style={styles.noticeButtonText}>Mengerti</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },

  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  label: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: "700",
  },

  counterBadge: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  counter: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: "700",
  },

  helper: {
    color: Colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
    marginBottom: 15,
  },

  addButton: {
    minHeight: 54,
    paddingHorizontal: 16,
    borderWidth: 1.3,
    borderColor: Colors.primary,
    borderStyle: "dashed",
    borderRadius: Radius.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#F0FDF4",
  },

  disabledButton: {
    opacity: 0.6,
  },

  addButtonText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: "700",
  },

  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: Spacing.md,
  },

  photoWrap: {
    width: 88,
  },

  photo: {
    width: 88,
    height: 88,
    borderRadius: Radius.md,
    backgroundColor: Colors.border,
  },

  removeButton: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#DC2626",
    alignItems: "center",
    justifyContent: "center",
  },

  photoName: {
    marginTop: 5,
    color: Colors.textSecondary,
    fontSize: 11,
    textAlign: "center",
  },

  modalRoot: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(15, 23, 42, 0.58)",
  },

  sourceModal: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 20,
    shadowColor: "#000000",
    shadowOpacity: 0.18,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    elevation: 15,
  },

  modalHandle: {
    width: 38,
    height: 4,
    borderRadius: 3,
    backgroundColor: "#E2E8F0",
    alignSelf: "center",
    marginBottom: 20,
  },

  modalIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  modalTitle: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.4,
  },

  modalSubtitle: {
    color: Colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
    marginBottom: 20,
  },

  sourceOption: {
    minHeight: 72,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 16,
    paddingHorizontal: 13,
    marginBottom: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
  },

  sourceIconCamera: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
  },

  sourceIconGallery: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
  },

  sourceTextWrap: {
    flex: 1,
    gap: 3,
  },

  sourceTitle: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: "700",
  },

  sourceDescription: {
    color: Colors.textSecondary,
    fontSize: 12,
  },

  modalFooter: {
    marginTop: 5,
  },

  cancelButton: {
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },

  cancelButtonText: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: "700",
  },

  noticeRoot: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 28,
  },

  noticeModal: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.16,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 15,
  },

  noticeIconWrap: {
    width: 58,
    height: 58,
    borderRadius: 19,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  noticeTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
  },

  noticeMessage: {
    color: Colors.textSecondary,
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
    marginTop: 9,
  },

  noticeButton: {
    width: "100%",
    minHeight: 48,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 22,
  },

  noticeButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});
