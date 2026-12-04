/** El Gato, la mascotte : conseils selon le contexte, avec une fréquence réglable. */
import { YEARS } from "../data/index.js";
import { startTour, isTouring } from "../controls/tour.js";
import { scrollToProgress } from "../controls/scroll.js";
import { openArchive, stepCard } from "./archive.js";
import { initIntox, refreshIntox } from "./intox.js";
import { triggerOoeeaa } from "./ooeeaa.js";
import { getLang, t } from "../i18n.js";
import { state } from "../state.js";
import { $, storage } from "../utils.js";

// niveaux : 0 = à la demande, 1 = équilibré, 2 = guidage
const PREF_KEY = "chrono-mascot-preferences";
const mascot = $("mascot");

function loadPreferences() {
  let saved = {};
  try {
    saved = JSON.parse(storage.get(PREF_KEY)) ?? {};
  } catch (error) {
    console.warn("Préférences de la mascotte illisibles :", error);
  }
  return {
    level: [0, 1, 2].includes(saved.level) ? saved.level : 1,
    muted: saved.muted === true,
    collapsed: saved.collapsed === true,
  };
}
const prefs = loadPreferences();
const savePreferences = () => storage.set(PREF_KEY, JSON.stringify(prefs));
const quiet = () => prefs.muted || prefs.level === 0;

let context = null;   // sujet du message affiché
let room = -1;        // salle dont parle le message
let started = false;
let idleTimer = 0;
let mode = "infos";   // "infos" (défaut) ou "intox"

/** Message et bouton d'action de chaque contexte (clés de traduction). */
const TIPS = {
  welcome: { message: "mascotWelcome", action: "mascotWelcomeAction", run: () => startTour() },
  room:    { message: "mascotRoom",    action: "mascotRoomAction",    run: () => openArchive(room) },
  archive: { message: "mascotArchive", action: "mascotArchiveAction", run: () => stepCard(1) },
  idle:    { message: "mascotIdle",    action: "mascotIdleAction",    run: () => startTour() },
  end:     { message: "mascotEnd",     action: "mascotEndAction",     run: () => scrollToProgress(0, 2.6) },
  manual:  { message: "mascotManual" },
};

function updateControls() {
  const toggleLabel = t(prefs.collapsed ? "mascotExpand" : "mascotCollapse");
  mascot.setAttribute("aria-label", t("mascotRegion"));
  mascot.dataset.collapsed = prefs.collapsed;
  $("mascot-name").textContent = t("mascotName");
  $("mascot-kind").textContent = t("mascotKind");
  $("mascot-settings").textContent = "⚙";
  $("mascot-settings").title = t("mascotSettings");
  $("mascot-settings").setAttribute("aria-label", t("mascotSettings"));
  $("mascot-settings").setAttribute("aria-expanded", !$("mascot-settings-panel").hidden);
  $("mascot-collapse").textContent = prefs.collapsed ? "+" : "−";
  for (const id of ["mascot-collapse", "mascot-avatar"]) {
    $(id).title = toggleLabel;
    $(id).setAttribute("aria-label", toggleLabel);
    $(id).setAttribute("aria-expanded", !prefs.collapsed);
  }
  $("mascot-level-label").textContent = t("mascotLevelLabel");
  $("mascot-level").value = prefs.level;
  $("mascot-level").setAttribute("aria-valuetext", t(`mascotLevel${prefs.level}`));
  [0, 1, 2].forEach((n) => {
    const label = $(`mascot-level-${n}`);
    label.textContent = t(`mascotLevel${n}`);
    label.classList.toggle("active", n === prefs.level);
  });
  $("mascot-mute").textContent = t(prefs.muted ? "mascotUnmute" : "mascotMute");
  $("mascot-mute").setAttribute("aria-pressed", prefs.muted);
  $("mascot-ooeeaa").textContent = t("mascotOoeeaa");
  $("mascot-mode-infos").textContent = t("mascotModeInfos");
  $("mascot-mode-intox").textContent = t("mascotModeIntox");
}

function render(next = "manual") {
  context = next;
  const tip = TIPS[next];
  let message = t(tip.message);
  if (next === "room") {
    message = message
      .replace("{year}", YEARS[room].year)
      .replace("{title}", YEARS[room].title[getLang()]);
  }
  $("mascot-message").textContent = message;
  $("mascot-action").textContent = tip.action ? t(tip.action) : "";
  $("mascot-action").hidden = !tip.action;
  updateControls();
}

export const refreshMascot = () => {
  refreshIntox();
  if (context) render(context);
  else updateControls();
};

/** Affiche un conseil. `automatic` respecte les préférences du visiteur. */
function show(next, automatic = true) {
  if (automatic && quiet()) return false;
  if (next === "room") room = state.near;
  mascot.hidden = false;
  render(next);
  return true;
}

function currentContext() {
  if (state.isOpen) return "archive";
  if (state.near === "end") return "end";
  return state.near >= 0 ? "room" : "welcome";
}

export function onNearChange(near) {
  if (near === "end") show("end");
  else if (near >= 0) show("room");
  else if (!quiet() && context === "room") show("welcome");
}

export function archiveOpened(index) {
  clearTimeout(idleTimer);
  room = index;
  // dans la salle, seule la petite lueur reste : la carte cacherait l'année
  mascot.classList.add("compact");
  if (!show("archive")) {
    mascot.hidden = false;
    render();
  }
}

export function archiveClosed() {
  mascot.classList.remove("compact");
  if (!quiet()) show(currentContext(), false);
  else render();
  resetIdleTimer();
}

/** Propose la visite guidée après un moment d'inactivité. */
export function resetIdleTimer() {
  clearTimeout(idleTimer);
  if (!started || state.paused || state.isOpen || isTouring() || quiet()) return;
  idleTimer = setTimeout(() => {
    if (!state.paused && !state.isOpen) show("idle");
  }, prefs.level === 2 ? 30000 : 60000);
}

export function startMascot() {
  started = true;
  mascot.hidden = false;
  if (!show("welcome")) render();
  resetIdleTimer();
}

// --- boutons ---
export function toggle(collapsed = !prefs.collapsed) {
  // en mode compact, le premier clic déplie simplement la carte
  if (mascot.classList.contains("compact")) {
    mascot.classList.remove("compact");
    collapsed = false;
  }
  prefs.collapsed = collapsed;
  savePreferences();
  updateControls();
}
function change(key, value) {
  prefs[key] = value;
  savePreferences();
  if (!quiet() && context === "manual") show(currentContext(), false);
  else if (quiet() && context !== "manual") render("manual");
  else updateControls();
  resetIdleTimer();
}
function setMode(next) {
  mode = next;
  mascot.dataset.mode = mode;
  $("mascot-infos-pane").hidden = mode !== "infos";
  $("mascot-intox-pane").hidden = mode !== "intox";
  $("mascot-mode-infos").setAttribute("aria-pressed", mode === "infos");
  $("mascot-mode-intox").setAttribute("aria-pressed", mode === "intox");
  if (mode === "intox") $("mascot-intox-input").focus();
}
$("mascot-mode-infos").addEventListener("click", () => setMode("infos"));
$("mascot-mode-intox").addEventListener("click", () => setMode("intox"));
$("mascot-avatar").addEventListener("click", () => toggle());
$("mascot-collapse").addEventListener("click", () => toggle());
$("mascot-settings").addEventListener("click", () => {
  if (prefs.collapsed) toggle(false);
  $("mascot-settings-panel").hidden = !$("mascot-settings-panel").hidden;
  updateControls();
});
$("mascot-level").addEventListener("input", (e) => change("level", Number(e.currentTarget.value)));
[0, 1, 2].forEach((n) => $(`mascot-level-${n}`).addEventListener("click", () => change("level", n)));
$("mascot-mute").addEventListener("click", () => change("muted", !prefs.muted));
$("mascot-ooeeaa").addEventListener("click", (e) => triggerOoeeaa($("mascot-avatar"), e.currentTarget, toggle()));
$("mascot-action").addEventListener("click", () => TIPS[context]?.run?.());

function initAvatarStill() {
  const avatar = $("mascot-avatar");
  const still = $("mascot-avatar-still");
  const gif = $("mascot-avatar-gif");
  if (!avatar || !still || !gif) return;
  const drawFirstFrame = () => {
    still.width = gif.naturalWidth || 120;
    still.height = gif.naturalHeight || 120;
    still.getContext("2d")?.drawImage(gif, 0, 0, still.width, still.height);
    avatar.classList.add("has-still");
  };
  if (gif.complete && gif.naturalWidth) drawFirstFrame();
  else gif.addEventListener("load", drawFirstFrame, { once: true });
}

initAvatarStill();
initIntox();
setMode("infos");

for (const name of ["wheel", "keydown", "pointerdown", "touchstart"])
  addEventListener(name, (e) => !e.target.closest?.("#mascot") && resetIdleTimer(), { passive: true });
