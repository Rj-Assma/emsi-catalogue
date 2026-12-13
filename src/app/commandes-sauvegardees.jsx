import React, { useCallback, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { getCommandes, supprimerCommande } from "../db/database";
function formaterDate(isoString) {
  const date = new Date(isoString);
  return Number.isNaN(date.getTime()) ? isoString : date.toLocaleString("fr-FR");
}
export default function CommandesSauvegardees() {
  const [commandes, setCommandes] = useState([]);
  const chargerCommandes = useCallback(() => {
    setCommandes(getCommandes());
  }, []);
  useFocusEffect(
    useCallback(() => {
      chargerCommandes();
    }, [chargerCommandes])
  );
  function handleSupprimer(id) {
    supprimerCommande(id);
    chargerCommandes();
  }
  if (commandes.length === 0) {
    return (
      <View style={styles.videBox}>
        <Text style={styles.videTexte}>Aucune commande sauvegardée</Text>
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={commandes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.carte}>
            <Text style={styles.numero}>Commande #{item.id}</Text>
            <Text style={styles.date}>Date : {formaterDate(item.date)}</Text>
            {item.contenu.map((art, i) => (
              <Text key={art.id ?? i} style={styles.article}>
                • {art.nom} x {art.quantite}
              </Text>
            ))}
            <Text style={styles.total}>Total : {item.total} DH</Text>
            <Pressable style={styles.btnSuppr} onPress={() => handleSupprimer(item.id)}>
              <Text style={styles.txtSuppr}>Supprimer</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}