const URL_ARTICLES = process.env.EXPO_PUBLIC_SUPABASE_URL + "/rest/v1/articles";
const entetes = { apikey: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY };

const lire = async (filtre) => {
  const reponse = await fetch(URL_ARTICLES + filtre, { headers: entetes });
  if (!reponse.ok) {
    throw new Error("Erreur " + reponse.status + " : " + (await reponse.text()));
  }
  return await reponse.json();
};

// Tous les articles
export const getArticles = () => lire("?select=*&order=code.asc");

// Un seul article, ou undefined s'il n'existe pas
export const getArticle = async (code) => {
  const lignes = await lire("?select=*&code=eq." + encodeURIComponent(code));
  return lignes[0];
};
