import { Drawer } from "expo-router/drawer";
import { Pressable, Text } from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function DrawerLayout() {
  const { user, logout } = useAuth();
  const estAdmin = user?.roles?.includes("admin");

  return (
    <Drawer
      screenOptions={{
        drawerActiveTintColor: "#1D4ED8",
        // Bouton "Déconnexion" en haut à droite de chaque écran du Drawer
        headerRight: () => (
          <Pressable onPress={logout} style={{ marginRight: 15 }}>
            <Text style={{ color: "#DC2626", fontWeight: "bold" }}>
              Déconnexion
            </Text>
          </Pressable>
        ),
      }}
    >
      <Drawer.Screen
        name="tabs"
        options={{ title: "Bonjour " + user?.nom, drawerLabel: "Accueil" }}
      />
      <Drawer.Screen
        name="commandes"
        options={{ title: "Mes commandes", drawerLabel: "Mes commandes" }}
      />
      <Drawer.Screen
        name="parametre"
        options={{ title: "Paramètres", drawerLabel: "Paramètres" }}
      />
      <Drawer.Screen
        name="apropos"
        options={{ title: "À propos", drawerLabel: "À propos" }}
      />
      <Drawer.Screen
        name="chiffre-d-affaires"
        options={{
          title: "Chiffre-d'Affaires",
          drawerLabel: "Chiffre-d'Affaires",
          href: estAdmin ? "/drawer/chiffre-d-affaires" : null, // Si l'utilisateur n'est pas admin, le lien est désactivé
        }}
      />
    </Drawer>
  );
}
