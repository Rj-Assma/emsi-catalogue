// Base SQLite intégrée à Node (version 22.13 ou plus)
const { DatabaseSync } = require("node:sqlite");
const path = require("path");

const db = new DatabaseSync(path.join(__dirname, "emsi.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS produits (
    id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT UNIQUE, nom TEXT, prix REAL);
  CREATE TABLE IF NOT EXISTS commandes (
    id INTEGER PRIMARY KEY AUTOINCREMENT, login TEXT, date TEXT, total REAL, contenu TEXT);
`);

// Remplir la table des produits (les doublons sont ignorés)
const inserer = db.prepare("INSERT OR IGNORE INTO produits (code, nom, prix) VALUES (?, ?, ?)");
for (const p of require("./produits.json")) inserer.run(p.code, p.nom, p.prix);

// Atelier GPS : ajouter les colonnes de position si elles n'existent pas encore
const colonnes = db.prepare("PRAGMA table_info(commandes)").all().map((c) => c.name);
if (!colonnes.includes("latitude")) db.exec("ALTER TABLE commandes ADD COLUMN latitude REAL");
if (!colonnes.includes("longitude")) db.exec("ALTER TABLE commandes ADD COLUMN longitude REAL");
if (!colonnes.includes("ville")) db.exec("ALTER TABLE commandes ADD COLUMN ville TEXT");

module.exports = db;
