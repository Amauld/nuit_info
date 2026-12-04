/** Plan du musée (en mètres). La caméra avance vers les z négatifs. */
import { YEARS } from "../data/index.js";

export const ROOM_COUNT = YEARS.length;
export const BAY = 8;          // espacement des piliers et des tableaux
export const HALF_WIDTH = 4;
export const HEIGHT = 6;
export const LENGTH = 4 + ROOM_COUNT * BAY + 12;
export const EYE = 1.7;
export const VIEW_DISTANCE = 6; // recul pour regarder un tableau
// en portrait on part plus loin, pour voir toute la façade
export const START_Z = innerWidth / innerHeight < 0.8 ? 20 : 13;
export const END_Z = -LENGTH + 7;

export const frameZ = (i) => -(BAY * 1.5 + i * BAY); // centré entre deux piliers
export const sideOf = (i) => (i % 2 ? 1 : -1);       // gauche, droite, gauche…

/** Conversion position ↔ progression du défilement. */
export const progressAt = (z) => (START_Z - z) / (START_Z - END_Z);
export const roomProgress = (i) => progressAt(frameZ(i) + VIEW_DISTANCE);
