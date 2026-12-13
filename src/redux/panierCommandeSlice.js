import { createSlice } from "@reduxjs/toolkit";

const panierCommandeSlice = createSlice({
  name: "panierCommande",
  initialState: {
    items: [], // Format : { id, nom, prix, quantite }
  },
  reducers: {
    ajouterArticleCommande: (state, action) => {
      const existant = state.items.find((a) => a.id === action.payload.id);
      if (existant) {
        existant.quantite += 1;
      } else {
        state.items.push({ ...action.payload, quantite: action.payload.quantite ?? 1 });
      }
    },
    viderPanierCommande: (state) => {
      state.items = [];
    },
  },
});

export const { ajouterArticleCommande, viderPanierCommande } = panierCommandeSlice.actions;
export default panierCommandeSlice.reducer;