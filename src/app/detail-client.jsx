import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { clients } from "../data/client";

export default function DetailClient() {
  const { id } = useLocalSearchParams();
  const client = clients.find((item) => item.id === Number(id));

  if (!client) {
    return (
      <View style={styles.container}>
        <Text style={styles.titre}>Client introuvable</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{client.nom}</Text>
      <Text style={styles.texte}>Ville : {client.ville}</Text>
      <Text style={styles.texte}>Téléphone : {client.telephone}</Text>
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
    color: "#334155",
    marginBottom: 8,
  },
});
