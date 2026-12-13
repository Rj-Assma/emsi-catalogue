import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useAuth } from "../../../context/AuthContext";
import { useSelector } from "react-redux";

export default function Profil() {
  const { user, logout } = useAuth(); // l'utilisateur connecté vient du contexte
  const nbCommandes = useSelector((state) =>
    state.commandes.liste.filter((commande) => commande.login === user?.login)
      .length
  );
  const [nom, setNom] = useState(user?.nom ?? "");
  const [email, setEmail] = useState(user?.login ? `${user.login}@emsi.ma` : "");
  const [message, setMessage] = useState("");

  function enregistrer() {
    setMessage("Profil mis à jour");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Profil</Text>
      <Text style={styles.label}>Connecté en tant que : {user?.login}</Text>
      <Text style={styles.label}>Commandes passées : {nbCommandes}</Text>

      <Text style={styles.champLabel}>Nom</Text>
      <TextInput
        style={styles.input}
        value={nom}
        onChangeText={setNom}
        placeholder="Nom"
      />

      <Text style={styles.champLabel}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        autoCapitalize="none"
      />

      {message !== "" && <Text style={styles.message}>{message}</Text>}

      <Pressable style={styles.bouton} onPress={enregistrer}>
        <Text style={styles.texteBouton}>Enregistrer</Text>
      </Pressable>

      <Pressable
        style={[styles.bouton, styles.boutonDeconnexion]}
        onPress={logout}
      >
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
    fontSize: 24,
    fontWeight: "bold",
    color: "#172B4D",
    marginBottom: 8,
  },
  label: {
    fontSize: 15,
    color: "#475569",
    marginBottom: 20,
  },
  champLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1E293B",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  message: {
    color: "#15803D",
    marginBottom: 12,
    fontWeight: "600",
  },
  bouton: {
    backgroundColor: "#1D4ED8",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  boutonDeconnexion: {
    backgroundColor: "#DC2626",
    marginTop: 12,
  },
  texteBouton: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});