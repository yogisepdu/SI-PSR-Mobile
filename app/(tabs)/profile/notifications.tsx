import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Switch,
  Text,
  View,
} from "react-native";

import {
  defaultNotificationSettings,
  notificationStorage,
  type NotificationSettings,
} from "../../../src/storage/notification.storage";

import { Colors } from "../../../src/constants/theme";
import { notificationStyles as styles } from "../../../src/styles/notifications.styles";

export default function NotificationsScreen() {
  const router = useRouter();

  const [settings, setSettings] = useState<NotificationSettings>(
    defaultNotificationSettings,
  );

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true);
      const data = await notificationStorage.getSettings();
      setSettings(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const updateSettings = async (
    key: keyof NotificationSettings,
    value: boolean,
  ) => {
    const updatedSettings = {
      ...settings,
      [key]: value,
    };

    setSettings(updatedSettings);
    setSaving(true);

    try {
      await notificationStorage.saveSettings(updatedSettings);
    } catch {
      setSettings(settings);
    } finally {
      setSaving(false);
    }
  };

  const renderSwitch = (
    title: string,
    description: string,
    value: boolean,
    onValueChange: (value: boolean) => void,
    disabled = false,
  ) => (
    <View style={styles.settingItem}>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingDescription}>{description}</Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled || saving}
        trackColor={{
          false: Colors.border,
          true: Colors.lightGreen,
        }}
        thumbColor={value ? Colors.primary : Colors.placeholder}
      />
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Memuat pengaturan...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifikasi</Text>
        <Text style={styles.headerSubtitle}>
          Atur pemberitahuan aplikasi SI-PSR Mobile.
        </Text>
      </View>

      <View style={styles.card}>
        <View style={styles.mainSetting}>
          <View style={styles.mainIcon}>
            <Text style={styles.iconText}>🔔</Text>
          </View>

          <View style={styles.mainContent}>
            <Text style={styles.mainTitle}>Notifikasi Aplikasi</Text>
            <Text style={styles.mainDescription}>
              Aktifkan atau nonaktifkan seluruh preferensi notifikasi.
            </Text>
          </View>

          <Switch
            value={settings.enabled}
            onValueChange={(value) => updateSettings("enabled", value)}
            disabled={saving}
            trackColor={{
              false: Colors.border,
              true: Colors.lightGreen,
            }}
            thumbColor={settings.enabled ? Colors.primary : Colors.placeholder}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Jenis Notifikasi</Text>

        <View style={styles.card}>
          {renderSwitch(
            "Penugasan Baru",
            "Pemberitahuan ketika Anda mendapatkan penugasan baru.",
            settings.assignment,
            (value) => updateSettings("assignment", value),
            !settings.enabled,
          )}

          <View style={styles.separator} />

          {renderSwitch(
            "Status Laporan",
            "Pemberitahuan ketika laporan disetujui atau ditolak.",
            settings.report,
            (value) => updateSettings("report", value),
            !settings.enabled,
          )}

          <View style={styles.separator} />

          {renderSwitch(
            "Sinkronisasi Data",
            "Pemberitahuan ketika sinkronisasi data berhasil atau gagal.",
            settings.sync,
            (value) => updateSettings("sync", value),
            !settings.enabled,
          )}
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Informasi</Text>
        <Text style={styles.infoDescription}>
          Pengaturan ini menyimpan preferensi notifikasi pada perangkat Anda.
          Pengiriman notifikasi aktual akan diintegrasikan melalui layanan
          notifikasi aplikasi.
        </Text>
      </View>

      <View style={styles.saveStatus}>
        {saving ? (
          <>
            <ActivityIndicator size="small" color={Colors.primary} />
            <Text style={styles.saveStatusText}>Menyimpan pengaturan...</Text>
          </>
        ) : (
          <Text style={styles.saveStatusText}>
            Pengaturan tersimpan di perangkat.
          </Text>
        )}
      </View>
    </ScrollView>
  );
}
