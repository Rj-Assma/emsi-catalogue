import { useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Haptics from "expo-haptics";
import { getJSON } from "../api";
import { usePanier } from "../store/panierStore";

export default function Scanner() {
  const [permission, requestPermission] = useCameraPermissions();
  const [enPause, setEnPause] = useState(false);
  const [lampe, setLampe] = useState(false);
  const [message, setMessage] = useState("Visez le QR code d'un produit");
  const occupe = useRef(false); // bloque immédiatement les lectures en double
  const ajouter = usePanier((state) => state.ajouter);

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.centre}>
        <Text style={styles.texte}>L&apos;app a besoin de la caméra pour scanner les produits.</Text>
        <Pressable style={styles.bouton} onPress={requestPermission}>
          <Text style={styles.texteBouton}>Autoriser la caméra</Text>
        </Pressable>
      </View>
    );
  }

  async function quandScanne({ data }) {
    if (occupe.current) return;
    occupe.current = true;
    setEnPause(true);
    if (!data.startsWith("EMSI-PRODUIT:")) {
      setMessage("Ce QR code n'est pas un produit EMSI");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } else {
      try {
        const produit = await getJSON("/api/produits/" + encodeURIComponent(data.split(":")[1]));
        ajouter(produit);
        setMessage(produit.nom + " ajouté au panier");
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } catch (e) {
        setMessage(e.message);
      }
    }
    setTimeout(() => {
      occupe.current = false;
      setEnPause(false);
    }, 1500);
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        facing="back"
        enableTorch={lampe}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={enPause ? undefined : quandScanne}
      />
      <View style={styles.bas}>
        <Text style={styles.message}>{message}</Text>
        <Pressable style={styles.bouton} onPress={() => setLampe(!lampe)}>
          <Text style={styles.texteBouton}>{lampe ? "Éteindre la lampe" : "Allumer la lampe"}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centre: { flex: 1, justifyContent: "center", alignItems: "center", padding: 25, gap: 15 },
  texte: { textAlign: "center", fontSize: 16, color: "#172B4D" },
  bas: { padding: 15, gap: 10, backgroundColor: "#172B4D" },
  message: { color: "white", textAlign: "center", fontSize: 16 },
  bouton: { backgroundColor: "#1D4ED8", padding: 14, borderRadius: 8, alignItems: "center" },
  texteBouton: { color: "white", fontWeight: "bold" },
});
