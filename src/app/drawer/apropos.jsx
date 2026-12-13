import { StyleSheet, Text, View } from "react-native";

export default function Apropos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>À propos</Text>
      <Text style={styles.texte}>
        EMSI Catalogue permet de consulter les articles et de gérer un panier de
        commandes.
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