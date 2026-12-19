import { Text, View } from "react-native";
import { placeholderStyles as styles } from "../../src/styles/placeholder.styles";

export default function ReportsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Laporan Kegiatan</Text>
      <Text style={styles.description}>Halaman laporan kegiatan PSR.</Text>
    </View>
  );
}
