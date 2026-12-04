/**
 * Point d'entrée.
 * 1. La version texte et les langues marchent toujours.
 * 2. La 3D n'est chargée que si GSAP et WebGL sont disponibles.
 */
import { t, translatePage, onLangChange } from "./i18n.js";
import { openPlain, refreshPlain } from "./ui/plain.js";
import { $ } from "./utils.js";

const status = $("status");

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2"));
  } catch {
    return false;
  }
}

/** Repli : le bouton d'entrée ouvre la version texte. */
function textOnly() {
  status.textContent = t("nogl");
  $("go").disabled = false;
  $("go").onclick = () => {
    $("intro").remove();
    openPlain();
  };
}

if (!window.gsap || !window.ScrollTrigger) {
  status.textContent = "GSAP could not load — check your internet connection.";
} else {
  translatePage();
  onLangChange(refreshPlain);
  if (hasWebGL()) {
    import("./app.js").catch((error) => {
      console.error(error);
      textOnly();
    });
  } else {
    textOnly();
  }
}
