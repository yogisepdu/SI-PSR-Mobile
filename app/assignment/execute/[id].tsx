import { Ionicons } from "@expo/vector-icons";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import { assignments } from "../../../src/data/assignments";
import { activityExecutionStyles as styles } from "../../../src/styles/activity-execution.styles";

export default function ActivityExecutionScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const assignment = assignments.find((item) => item.id === Number(id));

  const [selectedActivity, setSelectedActivity] = useState<number | null>(null);
  const [volume, setVolume] = useState("");
  const [description, setDescription] = useState("");

  if (!assignment) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Penugasan tidak ditemukan.</Text>
          <Pressable style={styles.primaryButton} onPress={() => router.back()}>
            <Text style={styles.primaryButtonText}>Kembali</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const activity = assignment.activities.find(
    (item) => item.id === selectedActivity,
  );

  const handleSaveDraft = () => {
    if (!selectedActivity || !volume.trim()) {
      Alert.alert(
        "Data Belum Lengkap",
        "Silakan pilih kegiatan dan isi volume pekerjaan.",
      );
      return;
    }

    Alert.alert(
      "Simulasi Simpan Draft",
      "Data formulir sudah diperiksa. Penyimpanan offline lokal belum diaktifkan pada tahap ini.",
      [{ text: "Mengerti" }],
    );
  };

  const handleSubmit = () => {
    if (!selectedActivity || !volume.trim()) {
      Alert.alert(
        "Data Belum Lengkap",
        "Silakan pilih kegiatan dan isi volume pekerjaan.",
      );
      return;
    }

    const numericVolume = Number(volume.replace(",", "."));

    if (!Number.isFinite(numericVolume) || numericVolume <= 0) {
      Alert.alert(
        "Volume Tidak Valid",
        "Masukkan volume pekerjaan berupa angka yang lebih besar dari nol.",
      );
      return;
    }

    if (numericVolume > (activity?.target ?? 0)) {
      Alert.alert(
        "Volume Melebihi Target",
        "Volume yang dilaporkan tidak boleh melebihi target kegiatan.",
      );
      return;
    }

    Alert.alert(
      "Simulasi Pengiriman Laporan",
      "Formulir sudah lolos pemeriksaan dasar. Pengiriman ke server dan proses review Admin belum diaktifkan.",
      [{ text: "Mengerti" }],
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={23} color="#FFFFFF" />
          </Pressable>

          <Text style={styles.headerTitle}>Pelaksanaan Kegiatan</Text>

          <Text style={styles.headerDescription}>
            Isi hasil pekerjaan berdasarkan kondisi aktual di lapangan.
          </Text>
        </View>

        <View style={styles.content}>
          {/* Assignment Information */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Informasi Penugasan</Text>

            <Text style={styles.label}>Kelompok Tani</Text>
            <Text style={styles.activityOptionTitle}>{assignment.group}</Text>

            <Text style={[styles.label, { marginTop: 13 }]}>
              Petani dan Lahan
            </Text>
            <Text style={styles.activityOptionDescription}>
              {assignment.farmer} • {assignment.land} • {assignment.area}
            </Text>

            <Text style={[styles.label, { marginTop: 13 }]}>Tahapan</Text>
            <Text style={styles.activityOptionTitle}>
              {assignment.stage} - {assignment.stageName}
            </Text>
          </View>

          {/* Select Activity */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Pilih Kegiatan</Text>

            {assignment.activities.map((item) => {
              const isSelected = selectedActivity === item.id;

              return (
                <Pressable
                  key={item.id}
                  style={[
                    styles.activityOption,
                    isSelected && styles.activityOptionActive,
                  ]}
                  onPress={() => setSelectedActivity(item.id)}
                >
                  <Text style={styles.activityOptionTitle}>{item.name}</Text>

                  <Text style={styles.activityOptionDescription}>
                    {item.description}
                  </Text>

                  <Text style={styles.unitText}>
                    Target: {item.target} {item.unit}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Volume */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Hasil Pelaksanaan</Text>

            <Text style={styles.label}>Volume Pekerjaan</Text>

            <TextInput
              style={styles.input}
              value={volume}
              onChangeText={setVolume}
              placeholder="Contoh: 10"
              placeholderTextColor="#94A3B8"
              keyboardType="decimal-pad"
            />

            <Text style={styles.fieldDescription}>
              {activity
                ? `Satuan: ${activity.unit}. Target kegiatan: ${activity.target} ${activity.unit}.`
                : "Pilih kegiatan terlebih dahulu untuk melihat satuan dan target."}
            </Text>

            <Text style={[styles.label, { marginTop: 20 }]}>
              Keterangan Pelaksanaan
            </Text>

            <TextInput
              style={[styles.input, styles.inputMultiline]}
              value={description}
              onChangeText={setDescription}
              placeholder="Tuliskan keterangan hasil pekerjaan di lapangan..."
              placeholderTextColor="#94A3B8"
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Documentation */}
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Dokumentasi Kegiatan</Text>

            <Pressable
              style={styles.documentButton}
              onPress={() =>
                Alert.alert(
                  "Dokumentasi",
                  "Fitur kamera dan galeri akan diintegrasikan pada tahap berikutnya.",
                )
              }
            >
              <Ionicons name="camera-outline" size={25} color="#14532D" />
              <Text style={styles.documentButtonText}>
                Tambahkan Foto Dokumentasi
              </Text>
            </Pressable>

            <Text style={styles.fieldDescription}>
              Dokumentasi foto digunakan sebagai bukti pelaksanaan kegiatan.
            </Text>
          </View>

          {/* Actions */}
          <Pressable style={styles.primaryButton} onPress={handleSubmit}>
            <Ionicons name="send-outline" size={20} color="#FFFFFF" />
            <Text style={styles.primaryButtonText}>Kirim Laporan</Text>
          </Pressable>

          <Pressable style={styles.secondaryButton} onPress={handleSaveDraft}>
            <Ionicons name="save-outline" size={20} color="#14532D" />
            <Text style={styles.secondaryButtonText}>Simpan Draft</Text>
          </Pressable>

          <Text style={styles.noteText}>
            Periksa kembali volume dan keterangan sebelum mengirim laporan.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
