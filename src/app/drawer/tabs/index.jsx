//fichier de base du projet:map pour affiche les articles
//fct stack =router.push pour naviger a un autre article avec des parametre(code)
//useState=fct qui mise ajour(inc) l'affichage auto entre text et var. useEffect=
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { getArticles } from "../../../services/articlesSupabase";
import { calculerTTC } from "../../../data/article.js";
import { usePanier } from "../../../store/panierStore";


export default function Accueil() {
  const ajouter = usePanier((state) => state.ajouter);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");

  // Lire les articles dans Supabase (GET)
  useEffect(() => {
    getArticles()
      .then(setArticles)
      .catch((e) => setErreur(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>Catalogue EMSI</Text>

      <Pressable style={[styles.boutonAjouter, { marginBottom: 15 }]} onPress={() => router.push("/scanner")}>
        <Text style={styles.texteBouton}>Scanner un QR code</Text>
      </Pressable>

      {erreur !== "" && <Text>{erreur}</Text>}

      {articles.map((a) => (
        <Pressable
          key={a.code}
          onPress={() =>
            router.push({//router.navigate:check memory and open window/.push:create new window in memory/.replace:free the memory and leave the win in path-after replace there's no back for example (login)/.back:return to previous win 
              pathname: "/details",
              params: { code: a.code },
            })
          }
          style={styles.carte}
        >
          <Text style={{ fontWeight: "bold" }}>{a.nom}</Text>
          <Text>
            {a.famille} — {a.gamme}
          </Text>
          <Text style={styles.prix}>{calculerTTC(a)} DH</Text> 
          <Pressable style={styles.boutonAjouter} onPress={() => ajouter(a)}> 
            <Text style={styles.texteBouton}>Ajouter au panier</Text> 
          </Pressable>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FA",
    padding: 15,
  },

  titre: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },

  carte: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
  },

  nom: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  prix: {
  fontSize: 16,
  fontWeight: "bold",
  color: "#1D4ED8",
  marginTop: 4,
},
boutonAjouter: {
  backgroundColor: "#1D4ED8",
  padding: 10,
  borderRadius: 8,
  alignItems: "center",
  marginTop: 8,
},
texteBouton: {
  color: "white",
  fontWeight: "bold",
},
});

