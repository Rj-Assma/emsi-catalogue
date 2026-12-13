import { Tabs } from "expo-router";
import { useAuth } from "../../../context/AuthContext";
import { usePanier } from "../../../store/panierStore";

export default function TabsLayout() {
  const { user } = useAuth();
  const estAdmin = user?.roles?.includes("admin");
  const nombre = usePanier((state) =>
    state.articles.reduce((somme, article) => somme + article.quantite, 0),
  );

  return (
    <Tabs>
      <Tabs.Screen name="index" options={{ title: "Articles" }} />
      <Tabs.Screen
        name="panier"
        options={{
          title: "Panier",
          tabBarBadge: nombre > 0 ? nombre : undefined,
        }}
      />
      <Tabs.Screen
        name="client"
        options={{
          title: "Clients",
          href: estAdmin ? "/drawer/tabs/client" : null, // Si l'utilisateur n'est pas admin, le lien est désactivé
        }}
      />
      <Tabs.Screen name="profil" options={{ title: "Profil" }} />
    </Tabs>
  );
}
