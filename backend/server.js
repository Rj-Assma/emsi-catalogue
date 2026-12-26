const express = require("express");
const QRCode = require("qrcode");
const db = require("./db");

const app = express();
app.use(express.json());

const echapper = (t) =>
  String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Une coordonnée doit être un vrai nombre, sinon on enregistre NULL
function nombreOuNull(valeur) {
  return typeof valeur === "number" && Number.isFinite(valeur) ? valeur : null;
}

app.get("/", (req, res) => res.send('<a href="/carte">Carte</a> · <a href="/etiquettes">Étiquettes</a>'));

// Un produit : on renvoie le code comme id, comme dans le catalogue de l'app
app.get("/api/produits/:id", (req, res) => {
  const p = db.prepare("SELECT * FROM produits WHERE id = ?").get(Number(req.params.id) || 0);
  if (!p) return res.status(404).json({ erreur: "Produit introuvable" });
  res.json({ id: p.code, nom: p.nom, prix: p.prix });
});

app.post("/api/commandes", (req, res) => {
  const { login, articles, latitude, longitude, ville } = req.body ?? {};
  if (!login || !Array.isArray(articles) || articles.length === 0) {
    return res.status(400).json({ erreur: "Commande invalide" });
  }
  // Le prix vient toujours de la base, jamais de l'app
  const chercher = db.prepare("SELECT * FROM produits WHERE code = ?");
  const lignes = [];
  let total = 0;
  for (const a of articles) {
    const p = chercher.get(String(a?.id));
    const quantite = Number(a?.quantite);
    if (!p || !Number.isInteger(quantite) || quantite < 1) {
      return res.status(400).json({ erreur: "Article invalide" });
    }
    lignes.push({ id: p.code, nom: p.nom, prix: p.prix, quantite });
    total += p.prix * quantite;
  }
  total = Number(total.toFixed(2));
  const date = new Date().toISOString();
  const { lastInsertRowid } = db
    .prepare("INSERT INTO commandes (login, date, total, contenu, latitude, longitude, ville) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run(String(login), date, total, JSON.stringify(lignes), nombreOuNull(latitude), nombreOuNull(longitude), ville ? String(ville) : null);
  res.status(201).json({ id: Number(lastInsertRowid), total, date });
});

// Carte de toutes les commandes qui ont une position
app.get("/carte", (req, res) => {
  const commandes = db
    .prepare("SELECT id, login, date, total, latitude, longitude, ville FROM commandes WHERE latitude IS NOT NULL")
    .all();
  const donnees = JSON.stringify(commandes).replaceAll("<", "\\u003c");
  res.send(`<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><title>Carte des commandes</title>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<style>body{margin:0;font-family:system-ui,sans-serif} header{padding:12px 20px;background:#172B4D;color:white} #carte{height:calc(100vh - 50px)}</style>
</head><body>
<header>Carte des commandes (${commandes.length})</header>
<div id="carte"></div>
<script>
  const commandes = ${donnees};
  const carte = L.map("carte").setView([31.8, -7.1], 6);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap" }).addTo(carte);
  for (const c of commandes) {
    const texte = document.createElement("div");
    texte.textContent = "Commande n°" + c.id + " – " + c.login + " – " + c.total + " DH – " + (c.ville ?? "") + " – " + c.date;
    L.marker([c.latitude, c.longitude]).addTo(carte).bindPopup(texte);
  }
  if (commandes.length > 0) {
    carte.fitBounds(commandes.map((c) => [c.latitude, c.longitude]), { padding: [40, 40], maxZoom: 15 });
  }
</script></body></html>`);
});

// Une étiquette imprimable par produit, avec son QR code
app.get("/etiquettes", async (req, res) => {
  const produits = db.prepare("SELECT * FROM produits ORDER BY id").all();
  let cartes = "";
  for (const p of produits) {
    const image = await QRCode.toDataURL("EMSI-PRODUIT:" + p.id, { width: 220, margin: 1 });
    cartes += `<div class="e"><img src="${image}" alt="QR ${echapper(p.nom)}"><b>${echapper(p.nom)}</b><span>${p.prix} DH</span></div>`;
  }
  res.send(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Étiquettes</title>
<style>body{font-family:system-ui,sans-serif;margin:24px} .g{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.e{border:2px dashed #94A3B8;border-radius:10px;padding:12px;display:flex;flex-direction:column;align-items:center;gap:6px}
.e img{width:180px;height:180px} @media print{button{display:none}}</style></head>
<body><button onclick="window.print()">Imprimer</button><div class="g">${cartes}</div></body></html>`);
});

app.listen(3000, "0.0.0.0", () => console.log("Back end sur http://localhost:3000"));
