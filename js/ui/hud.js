/** Frise des années, panneau de salle, barre de progression et aide. */
import { YEARS, FIRST_YEAR } from "../data/index.js";
import { frameZ } from "../scene/dimensions.js";
import { scrollToRoom, scrollToProgress } from "../controls/scroll.js";
import { stopTour } from "../controls/tour.js";
import { openArchive, swapRoom } from "./archive.js";
import { onNearChange } from "./mascot.js";
import { getLang, t } from "../i18n.js";
import { state } from "../state.js";
import { $, setRoomColors } from "../utils.js";

const hud = $("hud");
const END_COLORS = { color: "#c79e59", glow: "#c79e5988", tint: "#c79e5928" };
let shown = null;    // ce que le panneau affiche (évite de réécrire à chaque image)
let announced = -2;  // dernière salle signalée à la mascotte

// --- frise cliquable ---
$("tl").innerHTML = YEARS.map(
  (room, i) =>
    `<button data-i="${i}" style="--c:${room.color}" aria-label="${room.year}"><span class="num">${room.year}</span><i></i></button>`,
).join("");
const dots = [...$("tl").children];

$("tl").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  stopTour();
  const index = Number(button.dataset.i);
  if (state.isOpen) swapRoom(index);
  else scrollToRoom(index);
});

$("enter").addEventListener("click", () => {
  stopTour();
  if (state.near === "end") scrollToProgress(0, 2.6);
  else if (state.near >= 0) openArchive(state.near);
});

function showPanel(near) {
  hud.classList.toggle("show", near !== -1);
  if (near === -1) return;
  const isEnd = near === "end";
  const room = isEnd ? null : YEARS[near];
  const lang = getLang();
  setRoomColors(hud, isEnd ? END_COLORS : room);
  hud.querySelector(".y").textContent = isEnd ? FIRST_YEAR : room.year;
  hud.querySelector("h2").textContent = isEnd ? t("endT") : room.title[lang];
  hud.querySelector("p").textContent = isEnd ? t("endS") : room.text[lang];
  $("enter").textContent = t(isEnd ? "back" : "enter");
}

export function refreshHud() {
  $("enter").textContent = t("enter");
  shown = null;
}

export function hideHud() {
  hud.classList.remove("show");
  shown = null;
}

export function updateHud(z) {
  $("bar").style.transform = `scaleX(${state.progress})`;
  $("hint").style.opacity = state.progress < 0.03 ? 1 : 0;

  if (!state.isOpen && state.near !== shown) {
    shown = state.near;
    showPanel(shown);
  }
  if (state.near !== announced) {
    announced = state.near;
    onNearChange(announced);
  }

  let passed = -1;
  for (let i = 0; i < YEARS.length; i++) if (z < frameZ(i) + 12) passed = i;
  dots.forEach((dot, i) => dot.classList.toggle("on", i === passed));
}
