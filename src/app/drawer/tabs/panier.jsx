import { useCallback, useState } from "react";
import * as Haptics from "expo-haptics";
import * as Speech from "expo-speech";
import { postJSON } from "../../../api";
import { lirePosition } from "../../../utilitaires/position";
import { useSecousse } from "../../../utilitaires/secousse";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useDispatch } from "react-redux";
import { useRouter } from "expo-router";
import { usePanier } from "../../../store/panierStore";
import { useAuth } from "../../../context/AuthContext";
import { ajouterCommande } from "../../../redux/commandesSlice";
import { sauvegarderCommande } from "../../../db/database";
import NoteVocale from "../../../components/NoteVocale";

export default function Panier() {
  const articles = usePanier((state) => state.articles);
  const ajouter = usePanier((state) => state.ajouter);
  const diminuer = usePanier((state) => state.diminuer);
  const retirer = usePanier((state) => state.retirer);
  const vider = usePanier((state) => state.vider);

  const { user } = useAuth();
  const dispatch = useDispatch();
  const router = useRouter();
  const [message, setMessage] = useState("");

  const [envoi, setEnvoi] = useState(false);
  const [demandeVider, setDemandeVider] = useState(false);
  const demander = useCallback(() => {
    if (usePanier.getState().articles.length > 0) setDemandeVider(true);
  }, []);
  useSecousse(demander);

  let total = 0;
  for (const a of articles) {
    total = total + a.prix * a.quantite;
  }

  async function enregistrerLaCommande() {
    if (!articles || articles.length === 0) {
      Alert.alert(
        "Commande vide",
        "Votre panier est vide : ajoutez des articles avant d'enregistrer."
      );
      return;
    }

    const itemsCopie = articles.map((a) => ({ ...a }));

    setEnvoi(true);
    try {
      // 1. GPS (null si refusé)
      const position = await lirePosition();

      // 2. Envoi au back end
      const reponse = await postJSON("/api/commandes", {
        login: user?.login,
        articles: itemsCopie,
        ...position,
      });

      // 3. Sauvegarde locale SQLite + historique Redux
      sauvegarderCommande(itemsCopie, reponse.total);
      dispatch(ajouterCommande({
        id: Date.now(),
        date: new Date().toLocaleString("fr-FR"),
        login: user?.login,
        articles: itemsCopie,
        total: reponse.total,
      }));

      // 4. Vibration + voix
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Speech.speak(
        "Commande numéro " + reponse.id + " enregistrée. Total : " + reponse.total + " dirhams.",
        { language: "fr-FR" }
      );

      const texte = "Commande n°" + reponse.id + " enregistrée" + (position?.ville ? " à " + position.ville : "");
      setMessage(texte);
      setDemandeVider(false);
      vider();

      Alert.alert("Succès", texte, [
        { text: "OK", onPress: () => router.push("/commandes-sauvegardees") },
      ]);
    } catch (e) {
      Alert.alert("Erreur", e.message);
    } finally {
      setEnvoi(false);
    }
  }

  if (articles.length === 0) {
    return (
      <View style={styles.vide}>
        <Text style={styles.titre}>Votre panier est vide</Text>
        {message !== "" && <Text style={styles.succes}>{message}</Text>}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {demandeVider && (
        <View style={styles.bandeau}>
          <Text style={styles.texteBandeau}>Vous avez secoué le téléphone. Vider le panier ?</Text>
          <Pressable onPress={() => { vider(); setDemandeVider(false); }}>
            <Text style={styles.oui}>Oui, vider</Text>
          </Pressable>
          <Pressable onPress={() => setDemandeVider(false)}>
            <Text style={styles.non}>Non</Text>
          </Pressable>
        </View>
      )}
      <FlatList
        data={articles}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.ligne}>
            <View style={{ flex: 1 }}>
              <Text style={styles.nom}>{item.nom}</Text>
              <Text>
                {item.prix} DH x {item.quantite} = {item.prix * item.quantite} DH
              </Text>
            </View>
            <Pressable style={styles.petitBouton} onPress={() => diminuer(item.id)}>
              <Text style={styles.texteBouton}>-</Text>
            </Pressable>
            <Text style={styles.quantite}>{item.quantite}</Text>
            <Pressable style={styles.petitBouton} onPress={() => ajouter(item)}>
              <Text style={styles.texteBouton}>+</Text>
            </Pressable>
            <Pressable onPress={() => retirer(item.id)}>
              <Text style={styles.supprimer}>Supprimer</Text>
            </Pressable>
          </View>
        )}
      />
      <NoteVocale />
      <Text style={styles.total}>Total : {total} DH</Text>
      <Pressable style={styles.bouton} onPress={enregistrerLaCommande} disabled={envoi}>
        <Text style={styles.texteBouton}>{envoi ? "Envoi en cours..." : "Enregistrer la commande"}</Text>
      </Pressable>
      <Pressable style={[styles.bouton, styles.boutonVider]} onPress={vider}>
        <Text style={styles.texteBouton}>Vider le panier</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#F3F6FA" },
  vide: { flex: 1, justifyContent: "center", alignItems: "center", padding: 25 },
  titre: { fontSize: 20, fontWeight: "bold", color: "#172B4D" },
  succes: { color: "#16A34A", marginTop: 15, textAlign: "center" },
  ligne: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    gap: 8,
  },
  nom: { fontWeight: "bold", fontSize: 16, color: "#172B4D" },
  petitBouton: {
    backgroundColor: "#1D4ED8",
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  quantite: { fontSize: 16, fontWeight: "bold", minWidth: 20, textAlign: "center" },
  supprimer: { color: "#DC2626", marginLeft: 6 },
  total: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "right",
    marginVertical: 15,
    color: "#172B4D",
  },
  bouton: { backgroundColor: "#1D4ED8", padding: 15, borderRadius: 8, alignItems: "center" },
  bandeau: { backgroundColor: "#FEF3C7", padding: 12, borderRadius: 8, marginBottom: 10, gap: 8 },
  texteBandeau: { color: "#172B4D", fontWeight: "bold" },
  oui: { color: "#DC2626", fontWeight: "bold" },
  non: { color: "#1D4ED8", fontWeight: "bold" },
  boutonVider: { backgroundColor: "#DC2626", marginTop: 10 },
  texteBouton: { color: "white", fontWeight: "bold", fontSize: 16 },
});