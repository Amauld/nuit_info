/**
 * Les salles, lues depuis data/years/*.json (aussi utilisées par le serveur Python).
 * Ajouter une année = créer data/years/AAAA.json et l'inscrire dans index.json.
 */
const load = async (name) => {
  const response = await fetch(new URL(`../../data/years/${name}.json`, import.meta.url));
  if (!response.ok) throw new Error(`Salle introuvable : ${name}`);
  return response.json();
};

const list = await load("index");

export const YEARS = (await Promise.all(list.map(load)))
  .sort((a, b) => a.year - b.year)
  // variantes translucides de la couleur (halos et fonds)
  .map((room) => ({ ...room, glow: room.color + "99", tint: room.color + "33" }));

export const FIRST_YEAR = YEARS[0].year;
export const LAST_YEAR = YEARS[YEARS.length - 1].year;
