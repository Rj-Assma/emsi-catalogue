//fichier garde structure de navigation de projet=menu de nav
import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { Provider } from "react-redux";
import { store } from "../redux/store";
import { useEffect } from "react";
import { initDB } from "../db/database";


// Navigation principale : choisit les écrans selon que l'utilisateur est connecté ou non
function RootNavigator() {
  const { user } = useAuth();
  const estConnecte = user !== null;

  return (
    <Stack>
      {/* Écrans accessibles UNIQUEMENT si connecté */}
      <Stack.Protected guard={estConnecte}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="drawer" options={{ headerShown: false }} />
        <Stack.Screen name="details" options={{ title: "Détails article" }} />
        <Stack.Screen name="detail-client" options={{ title: "Détail client" }} />
        <Stack.Screen name="scanner" options={{ title: "Scanner un produit" }} />
        <Stack.Screen name="commandes-sauvegardees" options={{ title: "Commandes sauvegardées" }} />
      </Stack.Protected>

      {/* Écran accessible UNIQUEMENT si NON connecté */}
      <Stack.Protected guard={!estConnecte}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

// Le Provider entoure TOUTE l'application
// ... RootNavigator ne change pas ...
export default function RootLayout() {
useEffect(() => {
initDB(); // Initialisation de la base de données SQLite au démarrage de l'application
}, []);

return (
<Provider store={store}>
<AuthProvider>
<RootNavigator />
</AuthProvider>
</Provider>
);
}