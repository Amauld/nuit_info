/** Les tableaux accrochés, leurs halos et l'année incrustée au sol. */
import { THREE, scene, addMesh, camera } from "./core.js";
import { canvasTexture, redraw, radialTexture, glowMaterial } from "./textures.js";
import { drawPainting } from "./painting.js";
import { HALF_WIDTH, frameZ, sideOf } from "./dimensions.js";
import { YEARS } from "../data/index.js";
import { state } from "../state.js";
import { clamp, lerp } from "../utils.js";

const boxGeometry = new THREE.BoxGeometry(2.55, 3.15, 0.1);
const boxMaterial = new THREE.MeshLambertMaterial({ color: 0xc29a5e, emissive: 0x2a1c0a });
const paintGeometry = new THREE.PlaneGeometry(2.25, 2.8);
const glowGeometry = new THREE.PlaneGeometry(5.5, 5.5);
const poolGeometry = new THREE.PlaneGeometry(3.2, 2.4);
const yearGeometry = new THREE.PlaneGeometry(2.2, 1.7);

const glows = []; // halos dont l'intensité dépend de la distance

const drawFloorYear = (room) => (ctx, w, h) => {
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '700 160px "PT Serif", Georgia, serif';
  ctx.shadowColor = room.color;
  ctx.shadowBlur = 10;
  ctx.fillStyle = room.color;
  // chiffres étirés : vus en rasant le sol, ils retrouvent des proportions normales
  ctx.translate(w / 2, h / 2);
  ctx.scale(1, 2);
  ctx.fillText(room.year, 0, 0);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
};

/** Année lumineuse au sol, lisible en marchant vers le fond. */
function addFloorYear(room, z) {
  const texture = canvasTexture(512, 400);
  const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false });
  addMesh(yearGeometry, material, 0, 0.02, z + 3).rotation.x = -Math.PI / 2;
  return { texture, room };
}

const frames = [];
const floorYears = [];

YEARS.forEach((room, index) => {
  const side = sideOf(index);
  const z = frameZ(index);
  const color = new THREE.Color(room.color);

  const group = new THREE.Group();
  group.position.set(side * (HALF_WIDTH - 0.06), 2.55, z);
  group.rotation.y = (-side * Math.PI) / 2;
  scene.add(group);

  const glow = addMesh(glowGeometry, glowMaterial(radialTexture, color, 0.5), 0, 0, -0.02, group);
  const box = addMesh(boxGeometry, boxMaterial, 0, 0, 0, group);
  const texture = canvasTexture(768, 960);
  const paint = addMesh(paintGeometry, new THREE.MeshBasicMaterial({ map: texture }), 0, 0, 0.052, group);
  box.userData.index = paint.userData.index = index;

  const pool = addMesh(poolGeometry, glowMaterial(radialTexture, color, 0.35), side * (HALF_WIDTH - 1.1), 0.01, z);
  pool.rotation.x = -Math.PI / 2;

  glows.push({ mesh: glow, z, base: 0.5, index }, { mesh: pool, z, base: 0.35 });
  frames.push({ box, paint, texture, room });
  floorYears.push(addFloorYear(room, z));
});

export function drawFrames() {
  frames.forEach(({ texture, room }, i) => redraw(texture, drawPainting(room, i)));
  floorYears.forEach(({ texture, room }) => redraw(texture, drawFloorYear(room)));
}

export function updateGlows(cameraZ) {
  for (const { mesh, z, base, index } of glows) {
    let opacity = base * clamp(1 - (Math.abs(cameraZ - z) - 8) / 36);
    if (index !== undefined && index === state.hover) opacity *= 1.9;
    mesh.material.opacity = lerp(mesh.material.opacity, opacity, 0.15);
  }
}

// --- sélection à la souris ou au doigt ---
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const pickables = frames.flatMap((f) => [f.box, f.paint]);

/** Index du tableau sous le point (x, y), ou -1. */
export function pickFrame(x, y, height) {
  pointer.set((x / innerWidth) * 2 - 1, -(y / height) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const hit = raycaster.intersectObjects(pickables, false)[0];
  return hit && hit.distance < 26 ? hit.object.userData.index : -1;
}
