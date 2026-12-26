import { router, useLocalSearchParams } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { ActivityIndicator, Button, StyleSheet, Text, View } from "react-native";
import { calculerTTC } from "../data/article.js";
import { getArticle } from "../services/articlesSupabase";

export default function Details() {

  // 1. Récupérer le code de l'article
  const { code } = useLocalSearchParams();

  // 2. Rechercher l'article
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    getArticle(code)
      .then(setArticle)
      .catch((e) => setErreur(e.message))
      .finally(() => setLoading(false));
  }, [code]);

  // 3. Mémoriser la quantité
  const [quantite, setQuantite] = useState(1);//useState:liason implicite du var avec fct chaque changement du fct la var ce change auto
  //useEffect("Alert.",[var,var]): link traitement avec var ,chaque changement de var alert s'affiche
  //useEffect("Alert.") :affiche Alert a chaque changemet
  //useEffect("Alert.",[]) :affiche a chaque ouverture
  //useContext: fichier context contient donnee needed pour les appel d'apres tous les fenettre(login user)
  

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  if (erreur !== "") return <Text>{erreur}</Text>;

  // Si l'article n'existe pas
  if (!article) {
    return <Text>Article introuvable</Text>;
  }

  // 4. Calculer le prix total
  const total = calculerTTC(article) * quantite;

  return (
    <View style={styles.container}>

      <Text style={styles.titre}>
        {article.nom}
      </Text>

      <Text>Code : {article.code}</Text>
      <Text>Marque : {article.unite}</Text>
      <Text>Prix HT : {article.prixHT} MAD</Text>
      <Text>TVA : {article.tva}%</Text>
      <Text>Stock : {article.stock}</Text>
      <Text style={styles.prix}>
        Prix TTC : {calculerTTC(article)} MAD
      </Text>

      <Text style={styles.quantite}>
        Quantité : {quantite}
      </Text>

      <View style={styles.boutons}>

        <Button
          title="-"
          onPress={() =>
            setQuantite(Math.max(1, quantite - 1))
          }
        />

        <Button
          title="+"
          onPress={() => setQuantite(quantite + 1)}
        />

      </View>

      <Text style={styles.total}>
        Total TTC : {total.toFixed(2)} MAD
      </Text>

      <Button
        title="Retour au catalogue"
        onPress={() => router.back()}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F3F6FA"
  },

  titre: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
  },

  prix: {
    fontSize: 18,
    marginTop: 15
  },

  quantite: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 15
  },

  boutons: {
    flexDirection: "row",
    gap: 20,
    marginBottom: 25
  },

  total: {
    fontSize: 22,
    fontWeight: "bold",
    color: "green",
    marginBottom: 25
  }
  
});