/** Petits sons synthétisés (Web Audio) : aucun fichier à charger. */
import { storage } from "../utils.js";

let context = null;
let muted = storage.get("chrono-muted") === "1";

export const isMuted = () => muted;

export function toggleMuted() {
  muted = !muted;
  storage.set("chrono-muted", muted ? "1" : "0");
}

function note(frequency, delay = 0, duration = 0.09, type = "triangle") {
  if (muted) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  context ??= new Audio();
  context.resume();
  const start = context.currentTime + delay;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.07, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
}

export const sounds = {
  chip: () => note(1500, 0, 0.05, "square"),
  card: () => note(300, 0, 0.06),
  wheel: () => { for (let i = 0; i < 22; i++) note(900, (i / 22) ** 2 * 3, 0.03, "square"); },
  win: () => [523, 659, 784].forEach((f, i) => note(f, i * 0.09, 0.2)),
  lose: () => [330, 247].forEach((f, i) => note(f, i * 0.16, 0.25, "sine")),
  jackpot: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => note(f, i * 0.08, 0.2)),
};
