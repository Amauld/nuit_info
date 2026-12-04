/**
 * La Table de Lueur : vos souvenirs de 2046 s'effacent, misez pour les retrouver.
 * Ce module ne fait que l'affichage ; les règles et l'IA sont côté Python.
 */
import { api } from "./api.js";
import { setWheel, spinTo } from "./wheel.js";
import { sounds, isMuted, toggleMuted } from "./sound.js";
import { YEARS } from "../data/index.js";
import { ICONS } from "../data/icons.js";
import { getLang, t, onLangChange } from "../i18n.js";
import { state } from "../state.js";
import { $, setRoomColors } from "../utils.js";

const SUITS = ["♠", "♥", "♣"];
const STAKES = [5, 10, 25];

const panel = $("casino");
let open = false;
let busy = false;       // une requête ou une animation est en cours
let game = null;        // dernier état reçu du serveur
let deal = null;        // manche en cours
let result = null;      // réponse de la dernière manche
let stake = 5;
let pick = null;        // carte choisie
let message = "casinoWelcome";
let before = {};        // état du musée à restaurer en quittant
let hooks = { goToRoom: () => {}, onRestored: () => {} };

export const isTableOpen = () => open;
export const configureTable = (next) => (hooks = { ...hooks, ...next });

const roomOf = (year) => YEARS.find((room) => room.year === year);
const percent = (value) => `${Math.round(value * 100)} %`;
const fill = (key, values = {}) =>
  Object.entries(values).reduce((text, [name, value]) => text.replace(`{${name}}`, value), t(key));
/** Mises possibles ; avec moins de 5 jetons, on ne peut que faire tapis. */
const stakes = () => {
  const affordable = STAKES.filter((value) => value <= game.chips);
  return affordable.length ? affordable : [Math.max(game.chips, 0)];
};

// ------------------------------------------------------------------ affichage
function renderScore() {
  if (!game) return;
  $("chips").textContent = game.chips;
  $("pot").textContent = game.pot;
  $("streak").textContent = "●".repeat(game.streak) + "○".repeat(3 - game.streak);
  $("memory").textContent = `${game.restored.length} / ${YEARS.length}`;
  $("aiTrust").textContent = percent(game.ai.trust);
  $("aiBluff").textContent = percent(game.ai.bluffProbability);
  $("aiRounds").textContent = game.ai.observed;
  // les trois salles les plus probables au prochain tirage
  $("odds").textContent = [...game.wheel]
    .sort((a, b) => b.probability - a.probability)
    .slice(0, 3)
    .map(({ year, probability }) => `${year} : ${percent(probability)}`)
    .join(" · ");
  hooks.onRestored(game.restored);
}

function renderCards() {
  const lang = getLang();
  $("cardsTable").replaceChildren(
    ...(deal?.cards ?? []).map((card, i) => {
      const button = document.createElement("button");
      button.className = "playing-card";
      button.dataset.i = i;
      button.setAttribute("aria-pressed", pick === i);
      if (result) {
        button.disabled = true;
        button.classList.add(i === result.intruder ? "intruder" : "genuine");
      }
      button.innerHTML = `
        <span class="suit">${SUITS[i]}</span>
        <svg viewBox="0 0 120 120" aria-hidden="true"><path d="${ICONS[card.icon]}"/></svg>
        <strong>${card.title[lang]}</strong>
        <span class="desc">${card.text[lang]}</span>
        ${!result && i === deal.hint ? `<span class="tip">${t("casinoTip")}</span>` : ""}
        ${result && i === result.intruder ? `<span class="verdict">${fill("casinoFrom", { year: result.intruderYear })}</span>` : ""}`;
      return button;
    }),
  );
}

function render() {
  renderScore();
  renderCards();
  const playing = Boolean(deal) && !result;
  $("wheelZone").hidden = Boolean(deal);
  $("spin").disabled = busy || !game;
  $("question").textContent = deal ? fill("casinoQuestion", { year: deal.year }) : "";

  $("stakes").hidden = !playing;
  if (playing) {
    if (!stakes().includes(stake)) stake = stakes()[0];
    $("stakeChips").innerHTML = stakes()
      .map((value) => `<button class="chip" data-v="${value}" aria-pressed="${value === stake}">${value}</button>`)
      .join("");
    $("bet").disabled = busy || pick === null;
  }

  $("after").hidden = !result;
  if (result) $("visitIntruder").textContent = fill("casinoGoRoom", { year: result.intruderYear });

  if (result) {
    const key = result.correct
      ? result.bluffed ? "casinoWinBluff" : "casinoWin"
      : result.bluffed && result.followed ? "casinoTrapped" : "casinoLose";
    const jackpot = result.jackpot ? ` ${fill("casinoJackpot", { n: result.jackpot })}` : "";
    $("dealer").textContent = fill(key, { n: Math.abs(result.gain) }) + jackpot;
  } else {
    $("dealer").textContent = t(message);
  }
  $("mute").textContent = isMuted() ? "🔇" : "🔊";
  $("mute").setAttribute("aria-label", t("casinoSound"));
  $("mute").setAttribute("aria-pressed", !isMuted());
}

/** Exécute une action serveur en bloquant les doubles clics. */
async function act(action) {
  if (busy) return;
  busy = true;
  render();
  try {
    await action();
  } catch (error) {
    console.warn("Table de Lueur :", error);
    // manche inconnue : le serveur a redémarré, on repart d'une table vide
    if (error.message === "no_round") deal = result = pick = null;
    message = "casinoOffline";
    $("casino").dataset.error = "true";
  }
  busy = false;
  render();
}

// ------------------------------------------------------------------ actions
async function dealRoom(year) {
  const next = await api.deal(year);
  deal = next;
  game = next.state;
  result = pick = null;
  // le serveur garde la manche commencée, même si une autre salle est demandée
  message = next.year === year ? "casinoChoose" : "casinoPending";
  setRoomColors(panel, roomOf(next.year));
  sounds.card();
  render();
  gsap.fromTo(
    ".playing-card",
    { opacity: 0, y: -60, rotationY: 180 },
    { opacity: 1, y: 0, rotationY: 0, stagger: 0.18, duration: 0.6, ease: "power3.out" },
  );
}

const spinWheel = () =>
  act(async () => {
    const { year, state: next } = await api.spin();
    game = next;
    setWheel(next.wheel);
    message = "casinoSpinning";
    render();
    sounds.wheel();
    await spinTo(year);
    await dealRoom(year);
  });

const placeBet = () =>
  act(async () => {
    if (pick === null || !deal) return;
    sounds.chip();
    result = await api.answer(deal.round, pick, stake);
    game = result.state;
    if (result.jackpot) {
      sounds.jackpot();
      chipRain();
    } else if (result.correct) sounds.win();
    else sounds.lose();
  });

function backToWheel() {
  deal = result = pick = null;
  message = "casinoWelcome";
  render();
  setWheel(game.wheel);
}

export function chipRain(count = 40) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < count; i++) {
    const chip = document.createElement("i");
    chip.className = "falling-chip";
    chip.style.left = `${Math.random() * 100}vw`;
    chip.style.setProperty("--hue", Math.random() * 360);
    document.body.append(chip);
    gsap.to(chip, {
      y: innerHeight + 80,
      rotation: Math.random() * 720,
      duration: 1.4 + Math.random() * 1.4,
      delay: Math.random() * 0.6,
      ease: "power1.in",
      onComplete: () => chip.remove(),
    });
  }
}

/** Ouvre la table ; avec une année, les cartes de cette salle sont distribuées. */
export function openTable(year) {
  if (open) return;
  open = true;
  before = {
    paused: state.paused,
    overflow: document.documentElement.style.overflow,
    focus: document.activeElement,
  };
  state.paused = true;
  document.documentElement.style.overflow = "hidden";
  document.body.classList.add("at-table");
  delete panel.dataset.error;
  render();
  gsap.to(panel, { autoAlpha: 1, duration: 0.35, overwrite: true });
  $("closeCasino").focus({ preventScroll: true });

  act(async () => {
    game = await api.state();
    setWheel(game.wheel);
    // une manche commencée est toujours reprise : le serveur renvoie la même
    if (year) await dealRoom(year);
    else if (deal && !result) await dealRoom(deal.year);
    else {
      deal = result = pick = null;
      message = "casinoWelcome";
    }
  });
}

export function closeTable() {
  if (!open) return;
  open = false;
  state.paused = before.paused;
  document.documentElement.style.overflow = before.overflow;
  document.body.classList.remove("at-table");
  gsap.to(panel, { autoAlpha: 0, duration: 0.3, overwrite: true });
  before.focus?.focus?.({ preventScroll: true });
}

/** Explorer rapporte des jetons. Sans serveur, le musée reste visitable. */
export async function rewardVisit(year) {
  try {
    const { reward, state: next } = await api.visit(year);
    game = next;
    renderScore();
    if (reward) {
      const toast = $("toast");
      toast.textContent = fill("casinoReward", { n: reward, year });
      sounds.chip();
      gsap.timeline({ overwrite: true })
        .fromTo(toast, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.3 })
        .to(toast, { autoAlpha: 0, duration: 0.5 }, "+=2.2");
    }
  } catch (error) {
    console.warn("Jetons indisponibles :", error);
  }
}

/** Au démarrage : marque dans la frise les souvenirs déjà retrouvés. */
export async function loadProgress() {
  try {
    game = await api.state();
    renderScore();
  } catch (error) {
    console.warn("Table de Lueur hors ligne :", error);
  }
}

$("closeCasino").addEventListener("click", closeTable);
$("spin").addEventListener("click", spinWheel);
$("bet").addEventListener("click", placeBet);
$("again").addEventListener("click", backToWheel);
$("mute").addEventListener("click", () => {
  toggleMuted();
  sounds.chip();
  render();
});
$("cardsTable").addEventListener("click", (event) => {
  const card = event.target.closest(".playing-card");
  if (!card || result || busy) return;
  pick = Number(card.dataset.i);
  sounds.card();
  render();
});
$("stakeChips").addEventListener("click", (event) => {
  const chip = event.target.closest(".chip");
  if (!chip) return;
  stake = Number(chip.dataset.v);
  sounds.chip();
  render();
});
$("visitIntruder").addEventListener("click", () => {
  const year = result.intruderYear;
  closeTable();
  hooks.goToRoom(year);
});
onLangChange(() => open && render());
