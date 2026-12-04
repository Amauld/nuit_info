/** Langue courante et traductions. */
import fr from "./data/locales/fr.js";
import en from "./data/locales/en.js";
import { $, storage } from "./utils.js";

const LOCALES = { fr, en };
const listeners = [];
const saved = storage.get("chrono-lang");
// une valeur inconnue dans le stockage ne doit pas casser la page
let lang = saved in LOCALES ? saved : "fr";

export const getLang = () => lang;
export const t = (key) => LOCALES[lang][key];

/** Appelle `fn` à chaque changement de langue. */
export const onLangChange = (fn) => listeners.push(fn);

/** Met à jour tous les éléments marqués data-t="clé". */
export function translatePage() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => (el.innerHTML = t(el.dataset.t)));
  document
    .querySelectorAll("#lang button")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === lang));
}

$("lang").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || button.dataset.l === lang) return;
  lang = button.dataset.l;
  storage.set("chrono-lang", lang);
  translatePage();
  listeners.forEach((fn) => fn());
});
