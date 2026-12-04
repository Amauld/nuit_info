/** Le défilement de la page fait avancer dans le couloir. */
import { setSize, isTouch } from "../scene/core.js";
import { START_Z, END_Z, roomProgress } from "../scene/dimensions.js";
import { state } from "../state.js";
import { $ } from "../utils.js";

export const pixelsPerMetre = isTouch ? 85 : 110;
const scroller = $("scroller");
let lastWidth = 0;

const maxScroll = () => document.documentElement.scrollHeight - innerHeight;
export const scrollToProgressNow = (p) => scrollTo(0, p * maxScroll());

/** Tween GSAP qui fait défiler jusqu'à la progression `p`. */
export function scrollTween(proxy, p, duration, ease) {
  return {
    y: p * maxScroll(),
    duration,
    ease,
    onUpdate: () => scrollTo(0, proxy.y),
  };
}

export function scrollToProgress(p, duration = 1.8) {
  const proxy = { y: scrollY };
  gsap.to(proxy, scrollTween(proxy, p, duration, "power2.inOut"));
}

export const scrollToRoom = (index) => scrollToProgress(roomProgress(index));

function resize() {
  // sur téléphone, la barre d'adresse change la hauteur : rien à reconstruire
  if (isTouch && innerWidth === lastWidth) return;
  lastWidth = innerWidth;
  setSize();
  scroller.style.height = innerHeight + (START_Z - END_Z) * pixelsPerMetre + "px";
  ScrollTrigger.refresh();
}

export function initScroll() {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  history.scrollRestoration = "manual";
  ScrollTrigger.create({
    trigger: scroller,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => (state.target = self.progress),
  });
  resize();
  addEventListener("resize", resize);
}
