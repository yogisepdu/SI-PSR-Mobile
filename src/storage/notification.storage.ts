import AsyncStorage from "@react-native-async-storage/async-storage";

const NOTIFICATION_SETTINGS_KEY = "@si_psr_notification_settings";

export type NotificationSettings = {
  enabled: boolean;
  assignment: boolean;
  report: boolean;
  sync: boolean;
};

export const defaultNotificationSettings: NotificationSettings = {
  enabled: true,
  assignment: true,
  report: true,
  sync: true,
};

export const notificationStorage = {
  async getSettings(): Promise<NotificationSettings> {
    try {
      const stored = await AsyncStorage.getItem(NOTIFICATION_SETTINGS_KEY);

      if (!stored) {
        return defaultNotificationSettings;
      }

      const parsed = JSON.parse(stored);

      return {
        ...defaultNotificationSettings,
        ...parsed,
      };
    } catch {
      return defaultNotificationSettings;
    }
  },

  async saveSettings(settings: NotificationSettings): Promise<void> {
    await AsyncStorage.setItem(
      NOTIFICATION_SETTINGS_KEY,
      JSON.stringify(settings),
    );
  },
};
