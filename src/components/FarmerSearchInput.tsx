import { Ionicons } from "@expo/vector-icons";
import {
  ActivityIndicator,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Colors } from "../constants/theme";

type Props = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  loading?: boolean;
};

export default function FarmerSearchInput({
  value,
  onChangeText,
  placeholder = "Cari nama petani, NIK, kelompok tani...",
  loading = false,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="search-outline" size={22} color={Colors.primary} />
      </View>

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.placeholder}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        selectionColor={Colors.primary}
      />

      {loading ? (
        <ActivityIndicator
          size="small"
          color={Colors.primary}
          style={styles.action}
        />
      ) : value.length > 0 ? (
        <TouchableOpacity
          style={styles.action}
          onPress={() => onChangeText("")}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Hapus pencarian"
        >
          <Ionicons
            name="close-circle"
            size={21}
            color={Colors.textSecondary}
          />
        </TouchableOpacity>
      ) : (
        <View style={styles.action}>
          <Ionicons
            name="options-outline"
            size={20}
            color={Colors.placeholder}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 16,
    paddingLeft: 13,
    paddingRight: 12,
    elevation: 2,
    shadowColor: "#0F172A",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.04,
    shadowRadius: 5,
  },

  iconContainer: {
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F0FDF4",
    borderRadius: 11,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.text,
    paddingVertical: 12,
    paddingHorizontal: 11,
  },

  action: {
    width: 30,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },
});
