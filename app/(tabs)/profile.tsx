import { Text, View } from "react-native";
import { placeholderStyles as styles } from "../../src/styles/placeholder.styles";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil Petugas</Text>
      <Text style={styles.description}>Halaman informasi akun Petugas.</Text>
    </View>
  );
}
