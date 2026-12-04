/** Clavier, souris et tactile. */
import { canvas, isTouch } from "../scene/core.js";
import { pickFrame } from "../scene/frames.js";
import { pixelsPerMetre, scrollToRoom } from "./scroll.js";
import { ROOM_COUNT } from "../scene/dimensions.js";
import { stopTour } from "./tour.js";
import { openArchive, closeArchive, stepCard } from "../ui/archive.js";
import { isPlainOpen, closePlain } from "../ui/plain.js";
import { isTableOpen, closeTable } from "../casino/table.js";
import { state } from "../state.js";
import { damp } from "../utils.js";

/** Position de la souris, de 0 à 1 (centre par défaut). */
export const pointer = { x: 0.5, y: 0.5, touch: isTouch };

const keys = new Set();
const WALK_KEYS = ["w", "s", "arrowup", "arrowdown", " "];
let velocity = 0;

/** Avance ou recule tant que les touches sont enfoncées. */
export function walkWithKeys(dt) {
  const forward = keys.has("w") || keys.has("arrowup") || keys.has(" ");
  const backward = keys.has("s") || keys.has("arrowdown");
  velocity = damp(velocity, Number(forward) - Number(backward), 8, dt);
  if (!state.isOpen && Math.abs(velocity) > 0.01) scrollBy(0, velocity * 5 * pixelsPerMetre * dt);
}

addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  if (isTableOpen()) {
    if (key === "escape") closeTable();
    return;
  }
  if (isPlainOpen()) {
    if (key === "escape") closePlain();
    return;
  }
  if (state.isOpen) {
    if (key === "escape") closeArchive();
    if (key === "arrowright") stepCard(1);
    if (key === "arrowleft") stepCard(-1);
    return;
  }
  // ne pas voler les touches aux boutons et aux réglages
  if (event.target.closest?.("button, input, select, textarea")) return;
  if (WALK_KEYS.includes(key)) {
    event.preventDefault();
    keys.add(key);
    stopTour();
  }
  // mode aléatoire : R téléporte devant une salle au hasard
  if (key === "r" && !event.ctrlKey && !event.metaKey) {
    stopTour();
    scrollToRoom(Math.floor(Math.random() * ROOM_COUNT));
  }
  if (key === "e" && typeof state.near === "number" && state.near >= 0) openArchive(state.near);
});
addEventListener("keyup", (event) => keys.delete(event.key.toLowerCase()));
addEventListener("blur", () => keys.clear());

addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return;
  pointer.x = event.clientX / innerWidth;
  pointer.y = event.clientY / innerHeight;
  if (!state.isOpen && event.target === canvas) {
    state.hover = pickFrame(event.clientX, event.clientY, canvas.clientHeight);
    canvas.style.cursor = state.hover >= 0 ? "pointer" : "";
  }
});

canvas.addEventListener("click", (event) => {
  if (state.isOpen) return;
  const index = pickFrame(event.clientX, event.clientY, canvas.clientHeight);
  if (index >= 0) openArchive(index);
});
