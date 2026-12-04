/** Version texte : tout le musée sans 3D. */
import { YEARS } from "../data/index.js";
import { getLang } from "../i18n.js";
import { state } from "../state.js";
import { $ } from "../utils.js";

const panel = $("plain");
let open = false;

export const isPlainOpen = () => open;

function render() {
  const lang = getLang();
  $("plainList").innerHTML = YEARS.map(
    (room) => `<article style="--c:${room.color}">
      <h3><span>${room.year}</span>${room.title[lang]}</h3>
      <p>${room.text[lang]}</p>
      <ul>${room.items.map((item) => `<li><b>${item.title[lang]}</b>${item.text[lang]}</li>`).join("")}</ul>
    </article>`,
  ).join("");
}

export const refreshPlain = () => open && render();

let pausedBefore = true;
let overflowBefore = "";

export function openPlain() {
  if (open) return;
  open = true;
  pausedBefore = state.paused;
  overflowBefore = document.documentElement.style.overflow;
  state.paused = true;
  render();
  document.documentElement.style.overflow = "hidden";
  gsap.to(panel, { autoAlpha: 1, duration: 0.3, overwrite: true });
  $("closePlain").focus({ preventScroll: true });
}

export function closePlain() {
  open = false;
  state.paused = pausedBefore;
  document.documentElement.style.overflow = overflowBefore;
  gsap.to(panel, { autoAlpha: 0, duration: 0.3, overwrite: true });
}

$("plainBtn").addEventListener("click", openPlain);
$("closePlain").addEventListener("click", closePlain);
