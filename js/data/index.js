/**
 * Liste des salles, dans l'ordre de la visite.
 * Ajouter une année = créer years/AAAA.js puis l'ajouter ici. Tout le reste suit.
 */
import y2026 from "./years/2026.js";
import y2028 from "./years/2028.js";
import y2030 from "./years/2030.js";
import y2031 from "./years/2031.js";
import y2033 from "./years/2033.js";
import y2035 from "./years/2035.js";
import y2036 from "./years/2036.js";
import y2038 from "./years/2038.js";
import y2040 from "./years/2040.js";
import y2042 from "./years/2042.js";
import y2044 from "./years/2044.js";
import y2046 from "./years/2046.js";

export const YEARS = [
  y2026, y2028, y2030, y2031, y2033, y2035, y2036, y2038, y2040, y2042, y2044, y2046,
]
  .sort((a, b) => a.year - b.year)
  // variantes translucides de la couleur (halos et fonds)
  .map((room) => ({ ...room, glow: room.color + "99", tint: room.color + "33" }));

export const FIRST_YEAR = YEARS[0].year;
export const LAST_YEAR = YEARS[YEARS.length - 1].year;
