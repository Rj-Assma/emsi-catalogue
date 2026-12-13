// fichier de base du projet
// map pour affiche les articles
// fct stack = router.push pour naviger a un autre article avec des parametre(code)
// useState= fct qui mise ajour(inc) l'affichage auto entre text et var. 
// useEffect= impacte sur le rendu de la page, si on change un var, useEffect va se declencher et mettre a jour l'affichage
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { clients } from "../../../data/client";

export default function Accueil() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>Catalogue EMSI</Text>

      {clients.map((a) => (
        <Pressable
          key={a.id}
          onPress={() =>
            router.push({
              pathname: "/detail-client",
              params: { id: a.id },
            })
          }
          style={styles.carte}
        >
          <Text style={{ fontWeight: "bold" }}>{a.nom}</Text>
          <Text>
            {a.nom} — {a.ville}
          </Text>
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
});
