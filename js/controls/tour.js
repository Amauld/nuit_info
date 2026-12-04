/** Visite guidée : avance de salle en salle avec une pause devant chacune. */
import { START_Z, END_Z, VIEW_DISTANCE, ROOM_COUNT, frameZ, roomProgress } from "../scene/dimensions.js";
import { scrollTween } from "./scroll.js";
import { state } from "../state.js";
import { t } from "../i18n.js";
import { resetIdleTimer } from "../ui/mascot.js";
import { $, lerp } from "../utils.js";

const button = $("tour");
let tour = null;

export const isTouring = () => tour !== null;

export function setTourLabel() {
  const label = t(tour ? "tourStop" : "tour");
  button.setAttribute("aria-pressed", isTouring());
  button.setAttribute("aria-label", label);
  button.querySelector(".lbl").textContent = label;
  button.firstElementChild.textContent = tour ? "■" : "▶";
}

export function stopTour() {
  if (!tour) return;
  tour.kill();
  tour = null;
  setTourLabel();
}

export function startTour() {
  if (state.isOpen) return;
  stopTour();
  const proxy = { y: scrollY };
  const z = lerp(START_Z, END_Z, state.progress);
  // reprendre à la prochaine salle devant soi
  const first = Math.max(0, [...Array(ROOM_COUNT).keys()].findIndex((i) => frameZ(i) + VIEW_DISTANCE < z - 0.5));

  tour = gsap.timeline({
    onComplete: () => {
      tour = null;
      setTourLabel();
      resetIdleTimer();
    },
  });
  for (let i = first; i < ROOM_COUNT; i++) {
    tour
      .to(proxy, scrollTween(proxy, roomProgress(i), i === first ? 2.6 : 3, "power1.inOut"))
      .to({}, { duration: 4.5 });
  }
  tour.to(proxy, scrollTween(proxy, 1, 3, "power1.inOut"));
  setTourLabel();
  resetIdleTimer();
}

button.addEventListener("click", () => (tour ? stopTour() : startTour()));
// tout geste du visiteur reprend la main
for (const name of ["wheel", "touchstart"])
  addEventListener(name, (e) => !e.target.closest?.("#tools, #mascot") && stopTour(), { passive: true });
