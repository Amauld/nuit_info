/** Caméra : marche, regard vers le tableau proche, zoom dans une salle. */
import { camera } from "../scene/core.js";
import { START_Z, END_Z, EYE, HALF_WIDTH, ROOM_COUNT, frameZ, sideOf } from "../scene/dimensions.js";
import { state, focus } from "../state.js";
import { pointer } from "./input.js";
import { lerp, clamp, smooth, damp } from "../utils.js";

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let yaw = 0;
let pitch = 0;

/** Cherche le tableau le plus « intéressant » devant la position z. */
function nearestRoom(z) {
  let best = { index: -1, weight: 0, look: 0 };
  for (let i = 0; i < ROOM_COUNT; i++) {
    const distance = z - frameZ(i);
    const weight = clamp((12 - distance) / 6) * clamp((distance + 1) / 2.5);
    if (weight > best.weight) {
      const look = -sideOf(i) * Math.min(0.5, Math.atan(HALF_WIDTH / Math.max(distance, 1.2)) * 0.5) * weight;
      best = { index: i, weight, look };
    }
  }
  return best;
}

/** Place la caméra et renvoie la profondeur atteinte dans le couloir. */
export function updateCamera(dt) {
  state.progress = damp(state.progress, state.target, pointer.touch ? 10 : 7, dt);
  const z = lerp(START_Z, END_Z, state.progress);

  const room = nearestRoom(z);
  state.near = room.weight > 0.45 ? room.index : z < END_Z + 9 ? "end" : -1;

  yaw = damp(yaw, room.look - (pointer.x - 0.5) * 0.3, 3, dt);
  pitch = damp(pitch, (0.5 - pointer.y) * 0.16 + 0.14 * clamp((z - 4) / 8), 3, dt);

  const k = smooth(focus.k);
  const side = sideOf(focus.index);
  const bob = calm ? 0 : Math.sin(z * 2.2) * 0.025; // balancement des pas
  camera.position.set(side * 1.35 * k, lerp(EYE + bob, 2.45, k), lerp(z, frameZ(focus.index), k));
  camera.rotation.set(lerp(pitch, 0, k), lerp(yaw, (-side * Math.PI) / 2, k), 0);
  return z;
}
