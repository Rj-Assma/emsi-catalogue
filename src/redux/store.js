import { configureStore } from "@reduxjs/toolkit";
import commandesReducer from "./commandesSlice";
import panierCommandeReducer from "./panierCommandeSlice";
export const store = configureStore({
reducer: {
commandes: commandesReducer, // l'état sera lu avec state.commandes
panierCommande: panierCommandeReducer, // l'état sera lu avec state.panierCommande
},
});