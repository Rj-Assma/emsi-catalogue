import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../context/AuthContext";
import {
  supprimerCommande,
  viderHistorique,
} from "../../redux/commandesSlice";

export default function Commandes() {
  const toutes = useSelector((state) => state.commandes.liste);
  const dispatch = useDispatch();
  const { user } = useAuth();

  const mesCommandes = toutes.filter(
    (commande) => commande.login === user?.login
  );

  if (mesCommandes.length === 0) {
    return (
      <View style={styles.vide}>
        <Text style={styles.titre}>Aucune commande pour le moment</Text>
        <Text style={styles.description}>
          Passez une commande depuis l&apos;onglet Panier.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={mesCommandes}
        keyExtractor={(commande) => String(commande.id)}
        renderItem={({ item }) => (
          <View style={styles.carte}>
            <Text style={styles.titre}>Commande du {item.date}</Text>

            {item.articles.map((article) => (
              <Text key={article.id}>
                • {article.nom} x {article.quantite} ={" "}
                {article.prix * article.quantite} DH
              </Text>
            ))}

            <Text style={styles.total}>Total : {item.total} DH</Text>

            <Pressable
              onPress={() => dispatch(supprimerCommande(item.id))}
            >
              <Text style={styles.supprimer}>Supprimer cette commande</Text>
            </Pressable>
          </View>
        )}
      />

      <Pressable
        style={styles.bouton}
        onPress={() => dispatch(viderHistorique(user?.login))}
      >
        <Text style={styles.texteBouton}>Vider mon historique</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#F3F6FA" },
  vide: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  carte: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
    gap: 4,
  },
  titre: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#172B4D",
    marginBottom: 4,
  },
  description: {
    color: "#475569",
    marginTop: 6,
    textAlign: "center",
  },
  total: {
    fontWeight: "bold",
    color: "#1D4ED8",
    marginTop: 6,
  },
  supprimer: { color: "#DC2626", marginTop: 8 },
  bouton: {
    backgroundColor: "#DC2626",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },
  texteBouton: { color: "white", fontWeight: "bold", fontSize: 16 },
});