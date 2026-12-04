/** Dialogue avec le serveur Python. Le joueur est un identifiant anonyme. */
import { storage } from "../utils.js";

const KEY = "chrono-player";

// crypto.randomUUID n'existe qu'en HTTPS ou sur localhost
const newId = () =>
  crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

const player = storage.get(KEY) || newId();
storage.set(KEY, player);

async function post(route, body = {}) {
  const response = await fetch(`api/${route}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ player, ...body }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

export const api = {
  state: () => post("state"),
  visit: (year) => post("visit", { year }),
  spin: () => post("spin"),
  deal: (year) => post("deal", { year }),
  answer: (round, choice, stake) => post("answer", { round, choice, stake }),
};
