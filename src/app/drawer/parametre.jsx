import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function Parametre() {
  const { user, logout } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Paramètres</Text>
      <Text style={styles.info}>Nom : {user?.nom}</Text>
      <Text style={styles.info}>Login : {user?.login}</Text>
      <Text style={styles.info}>Rôle : {user?.roles?.join(", ")}</Text>
      <Pressable style={styles.boutonDeconnexion} onPress={logout}>
        <Text style={styles.texteBouton}>Se déconnecter</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#F3F6FA",
  },
  titre: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#172B4D",
    marginBottom: 16,
  },
  info: {
    fontSize: 16,
    color: "#334155",
    marginBottom: 8,
  },
  boutonDeconnexion: {
    backgroundColor: "#DC2626",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  texteBouton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
