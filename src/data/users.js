// Données fictives exclusivement pour le TP - PAS pour la production.
export const users = [
  {
    id: 1,
    nom: "Enseignant",
    login: "admin",
    Functiona: "Superviseur",
    password: "1234",
    roles: ["admin"],
  },
  {
    id: 2,
    nom: "Etudiant EMSI",
    login: "emsi",
    Functiona: "Normal",
    password: "2026",
    roles: ["etudiant"],
  },
  {
    id: 3,
    nom: "Service Scolarité",
    login: "scolarite",
    Functiona: "Normal",
    password: "2026",
    roles: ["scolarite"],
  },
];
export function verifierLogin(login, password) {
  return (
    users.find((u) => u.login === login.trim() && u.password === password) ??
    null
  );
}