import { create } from "zustand";
import * as Haptics from "expo-haptics";

// Un article du panier : { id, nom, prix, quantite }
export const usePanier = create((set) => ({
  // 1. L'état : le panier commence vide
  articles: [],

  // 2. Les actions : les seules façons de modifier le panier
  // Ajouter un produit (ou +1 s'il est déjà dans le panier)
  ajouter: (produit) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    set((state) => {
      const article = {
        id: produit.id ?? produit.code,
        nom: produit.nom,
        prix:
          produit.prix ??
          Number(
            (produit.prixHT * (1 + (produit.tva ?? 20) / 100)).toFixed(2)
          ),
      };
      const existe = state.articles.find((a) => a.id === article.id);
      if (existe) {
        return {
          articles: state.articles.map((a) =>
            a.id === article.id ? { ...a, quantite: a.quantite + 1 } : a
          ),
        };
      }
      return {
        articles: [
          ...state.articles,
          { ...article, quantite: 1 },
        ],
      };
    });
  },

  // Enlever 1 (l'article disparaît quand sa quantité arrive à 0)
  diminuer: (id) =>
    set((state) => ({
      articles: state.articles
        .map((a) => (a.id === id ? { ...a, quantite: a.quantite - 1 } : a))
        .filter((a) => a.quantite > 0),
    })),

  // Supprimer complètement un article
  retirer: (id) =>
    set((state) => ({
      articles: state.articles.filter((a) => a.id !== id),
    })),

  // Vider tout le panier
  vider: () => set({ articles: [] }),
}));