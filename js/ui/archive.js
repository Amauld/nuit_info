/** Salle d'archive : la caméra s'approche du tableau puis la scène interactive s'ouvre. */
import { YEARS } from "../data/index.js";
import { startStage, stopStage, showShape } from "./stage.js";
import { roomProgress } from "../scene/dimensions.js";
import { canvas } from "../scene/core.js";
import { scrollToProgressNow } from "../controls/scroll.js";
import { stopTour } from "../controls/tour.js";
import { hideHud } from "./hud.js";
import { archiveOpened, archiveClosed } from "./mascot.js";
import { getLang, t } from "../i18n.js";
import { state, focus } from "../state.js";
import { $, setRoomColors } from "../utils.js";

const panel = $("arc");
const works = $("works");
let selected = 0; // 0 = l'année, 1…n = une œuvre
// une seule animation à la fois : évite que l'ouverture et la fermeture se mélangent
let transition = null;
let closing = false;

/** Le casino récompense l'exploration. */
const announceVisit = (index) =>
  document.dispatchEvent(new CustomEvent("chrono:visit", { detail: YEARS[index].year }));

/** Met en scène l'année (0) ou une de ses œuvres. */
function select(choice) {
  const room = YEARS[focus.index];
  const lang = getLang();
  selected = choice;
  const item = room.items[choice - 1];
  showShape(item ? { icon: item.icon } : { year: room.year }, room.color);
  [...works.children].forEach((b, i) => b.setAttribute("aria-pressed", i === choice));
  $("caption").textContent = item ? item.text[lang] : "";
  $("stage").setAttribute("aria-label", item ? item.title[lang] : String(room.year));
}

export function refreshArchive(index, rewind = false) {
  const room = YEARS[index];
  const lang = getLang();
  focus.index = index;
  setRoomColors(panel, room);
  panel.setAttribute("aria-label", `${t("room")} ${room.year}`);
  $("aT").textContent = room.title[lang];
  $("aL").textContent = room.text[lang];
  const labels = [room.year, ...room.items.map((item) => item.title[lang])];
  works.innerHTML = labels.map((label, i) => `<button data-i="${i}">${label}</button>`).join("");
  if (rewind) {
    selected = 0;
    startStage();
  }
  select(selected);
  // première et dernière salle : pas de bouton qui ne fait rien
  $("prevY").disabled = index === 0;
  $("nextY").disabled = index === YEARS.length - 1;
}

const worksIn = () =>
  gsap.fromTo(
    "#works button",
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, stagger: 0.08, duration: 0.6, ease: "power3.out" },
  );

function showPanel(timeline, position) {
  return timeline.to(panel, {
    autoAlpha: 1,
    duration: 0.45,
    onComplete: () => {
      state.paused = true; // la 3D est cachée : inutile de la calculer
      $("close").focus({ preventScroll: true });
    },
  }, position);
}

export function openArchive(index) {
  if (state.isOpen) return;
  stopTour();
  state.isOpen = true;
  closing = false;
  state.hover = -1;
  canvas.style.cursor = "";
  hideHud();
  scrollToProgressNow(roomProgress(index));
  document.documentElement.style.overflow = "hidden";
  refreshArchive(index, true);
  archiveOpened(index);
  announceVisit(index);

  transition?.kill();
  transition = gsap.timeline().to(focus, { k: 1, duration: 1.4, ease: "power2.inOut" });
  showPanel(transition, "-=.35")
    .fromTo("#arc .top > *", { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: "power3.out" }, "<")
    .add(worksIn, "<.15");
}

export function closeArchive() {
  if (!state.isOpen || closing) return;
  closing = true;
  state.paused = false;
  transition?.kill();
  transition = gsap
    .timeline({
      onComplete: () => {
        state.isOpen = closing = false;
        stopStage();
        document.documentElement.style.overflow = "";
        archiveClosed();
      },
    })
    .to(panel, { autoAlpha: 0, duration: 0.35 })
    .to(focus, { k: 0, duration: 1.2, ease: "power2.inOut" }, "-=.1");
}

/** Passe à une autre salle sans repasser par l'interface du couloir. */
export function swapRoom(index) {
  if (closing || index < 0 || index >= YEARS.length || index === focus.index) return;
  state.paused = false;
  transition?.kill();
  const p = roomProgress(index);
  transition = gsap
    .timeline()
    .to(panel, { autoAlpha: 0, duration: 0.3 })
    .to(focus, { k: 0, duration: 0.7, ease: "power2.in" })
    .add(() => {
      scrollToProgressNow(p);
      state.target = p;
      refreshArchive(index, true);
      announceVisit(index);
    })
    .to(focus, { k: 1, duration: 1.6, ease: "power2.inOut" });
  showPanel(transition, "-=.3").add(worksIn, "<");
}

/** Œuvre suivante ou précédente (en boucle). */
export function stepCard(direction) {
  const count = YEARS[focus.index].items.length + 1;
  select((selected + direction + count) % count);
}

works.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) select(Number(button.dataset.i));
});
$("close").addEventListener("click", closeArchive);
$("prevY").addEventListener("click", () => swapRoom(focus.index - 1));
$("nextY").addEventListener("click", () => swapRoom(focus.index + 1));
