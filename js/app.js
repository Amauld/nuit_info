/** Assemble la scène 3D et l'interface, puis démarre la visite. */
import { renderer, scene, camera } from "./scene/core.js";
import { allTextures } from "./scene/textures.js";
import "./scene/hall.js";
import { buildYearClouds } from "./scene/yearClouds.js";
import { EYE, START_Z } from "./scene/dimensions.js";
import { drawFacadeSign } from "./scene/facade.js";
import { drawFrames } from "./scene/frames.js";
import { drawEndWall } from "./scene/end.js";
import { state, focus } from "./state.js";
import { t, onLangChange } from "./i18n.js";
import { initScroll } from "./controls/scroll.js";
import "./controls/input.js";
import { setTourLabel, stopTour } from "./controls/tour.js";
import { refreshHud } from "./ui/hud.js";
import { refreshArchive } from "./ui/archive.js";
import { refreshMascot, startMascot } from "./ui/mascot.js";
import { startLoop } from "./loop.js";
import { startCasino } from "./casino/index.js";
import { $ } from "./utils.js";

/** Redessine tout ce qui contient du texte (au démarrage et à chaque langue). */
function applyLanguage() {
  drawFrames();
  drawFacadeSign();
  drawEndWall();
  setTourLabel();
  refreshHud();
  refreshMascot();
  if (state.isOpen) refreshArchive(focus.index);
  if (state.paused && !state.isOpen) renderer.render(scene, camera);
}

/** Les polices doivent être prêtes avant de dessiner dans les canvas. */
const fontsReady = Promise.race([
  Promise.all(
    ['700 180px "PT Serif"', '700 52px "PT Sans"', '400 30px "PT Sans"'].map((font) =>
      document.fonts.load(font),
    ),
  ),
  new Promise((resolve) => setTimeout(resolve, 2500)),
]);

/** Allume les lumières, ouvre le rideau, accueille le visiteur. */
function enterMuseum() {
  state.paused = false;
  gsap
    .timeline()
    .to("#intro", {
      autoAlpha: 0,
      duration: 0.9,
      ease: "power2.out",
      onComplete: () => {
        $("intro").remove();
        startMascot();
        startCasino();
      },
    })
    .from("#brand, #tl, #hint", { opacity: 0, stagger: 0.08, duration: 0.7 }, "<.3");
}

// la visite guidée ne doit pas continuer derrière la version texte
$("plainBtn").addEventListener("click", stopTour);
initScroll();
startLoop();
$("status").textContent = t("loading");
$("go").addEventListener("click", enterMuseum);

fontsReady
  .catch(() => {})
  .then(() => {
    buildYearClouds();
    applyLanguage();
    onLangChange(applyLanguage);
    scrollTo(0, 0);
    // tout préparer maintenant évite les saccades pendant la visite
    allTextures.forEach((texture) => renderer.initTexture(texture));
    camera.position.set(0, EYE, START_Z);
    renderer.compile(scene, camera);
    renderer.render(scene, camera);
    $("status").textContent = "";
    $("go").disabled = false;
    $("go").focus({ preventScroll: true });
  });
