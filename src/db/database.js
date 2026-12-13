import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("commandes.db");

// Exercice 1 : Création de la table commandes au démarrage
export function initDB() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS commandes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT,
      total REAL,
      contenu TEXT
    );
  `);
}

// Exercice 2.1 : Insérer une commande (items converti en JSON)
export function sauvegarderCommande(items, total) {
  const dateISO = new Date().toISOString();
  const contenuJSON = JSON.stringify(items);

  const result = db.runSync(
    "INSERT INTO commandes (date, total, contenu) VALUES (?, ?, ?);",
    [dateISO, total, contenuJSON]
  );
  return result.lastInsertRowId;
}

// Exercice 2.2 : Lire toutes les commandes (plus récente en premier, contenu reconverti)
export function getCommandes() {
  const rows = db.getAllSync("SELECT * FROM commandes ORDER BY id DESC;");
  return rows.map((row) => ({
    ...row,
    contenu: JSON.parse(row.contenu || "[]"),
  }));
}

// Exercice 2.3 : Supprimer une commande par son identifiant
export function supprimerCommande(id) {
  db.runSync("DELETE FROM commandes WHERE id = ?;", [id]);
}

export default db;