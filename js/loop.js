/** Boucle d'animation : une image = clavier → caméra → décor → interface. */
import { renderer, scene, camera, adaptResolution } from "./scene/core.js";
import { updateCamera } from "./controls/camera.js";
import { walkWithKeys } from "./controls/input.js";
import { updateDoors } from "./scene/facade.js";
import { updateGlows } from "./scene/frames.js";
import { updateEffects } from "./scene/end.js";
import { updateHud } from "./ui/hud.js";
import { updateYearClouds } from "./scene/yearClouds.js";
import { state } from "./state.js";

export function startLoop() {
  let clock = 0;
  gsap.ticker.add((_time, deltaMs) => {
    const dt = Math.min(deltaMs, 60) / 1000;
    clock += dt;
    if (state.paused) return;

    walkWithKeys(dt);
    const z = updateCamera(dt);
    updateDoors(z);
    updateGlows(camera.position.z);
    updateEffects(clock, dt);
    updateYearClouds(camera.position.z, clock);
    renderer.render(scene, camera);
    updateHud(z);
    if (clock > 3) adaptResolution(deltaMs);
  });
}
