import { StyleSheet, Text, View } from "react-native";

export default function ChiffreAffaires() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Chiffre d&apos;affaires</Text>
      <Text style={styles.texte}>
        Le suivi du chiffre d&apos;affaires n&apos;est pas encore disponible.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#F3F6FA",
  },
  titre: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#172B4D",
    marginBottom: 12,
  },
  texte: {
    fontSize: 16,
    lineHeight: 24,
    color: "#334155",
  },
});