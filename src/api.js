import Constants from "expo-constants";

// L'adresse du PC est la même que celle d'Expo (mode LAN, même Wi-Fi)
const hote = Constants.expoConfig?.hostUri?.split(":")[0] ?? "localhost";
const BASE = "http://" + hote + ":3000";

async function appeler(chemin, options) {
  const controle = new AbortController();
  const minuteur = setTimeout(() => controle.abort(), 8000);
  let reponse;
  try {
    reponse = await fetch(BASE + chemin, { ...options, signal: controle.signal });
  } catch {
    throw new Error("Serveur injoignable (" + BASE + ")");
  } finally {
    clearTimeout(minuteur);
  }
  const data = await reponse.json().catch(() => ({}));
  if (!reponse.ok) throw new Error(data.erreur ?? "Erreur " + reponse.status);
  return data;
}

export const getJSON = (chemin) => appeler(chemin);
export const postJSON = (chemin, corps) =>
  appeler(chemin, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corps),
  });
