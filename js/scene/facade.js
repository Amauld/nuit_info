/** Extérieur : parvis, ciel étoilé, façade, enseigne et porte de bronze. */
import { THREE, scene, addMesh } from "./core.js";
import { canvasTexture, redraw } from "./textures.js";
import { START_Z } from "./dimensions.js";
import { t } from "../i18n.js";
import { clamp, smooth } from "../utils.js";

const DOOR_HALF = 1.6;
const DOOR_HEIGHT = 3.6;

// --- parvis ---
const groundTexture = canvasTexture(128, 128, (ctx, w, h) => {
  ctx.fillStyle = "#171a21";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(255,255,255,.05)";
  ctx.fillRect(0, 0, w, 2);
  ctx.fillRect(0, 0, 2, h);
}, [60, 30]);
addMesh(new THREE.PlaneGeometry(240, 120), new THREE.MeshBasicMaterial({ map: groundTexture }), 0, -0.01, 60)
  .rotation.x = -Math.PI / 2;

// --- étoiles sur une demi-sphère ---
const STARS = 1400;
const positions = new Float32Array(STARS * 3);
for (let i = 0; i < STARS; i++) {
  const azimuth = Math.random() * Math.PI * 2;
  const elevation = 0.08 + Math.random() * 1.3;
  positions.set(
    [
      Math.cos(azimuth) * Math.cos(elevation) * 170,
      Math.sin(elevation) * 170,
      Math.sin(azimuth) * Math.cos(elevation) * 170,
    ],
    i * 3,
  );
}
const starGeometry = new THREE.BufferGeometry();
starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
scene.add(new THREE.Points(starGeometry, new THREE.PointsMaterial({
  color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.75,
})));

// --- mur de pierre percé d'une arche ---
const stoneTexture = canvasTexture(512, 512, (ctx, w, h) => {
  ctx.fillStyle = "#262932";
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 4; j++) {
      ctx.fillStyle = `rgba(255,255,255,${0.014 + ((i * 3 + j) % 3) * 0.01})`;
      ctx.fillRect((i * w) / 2 + 4, (j * h) / 4 + 4, w / 2 - 8, h / 4 - 8);
    }
}, [0.25, 0.25]);

const wall = new THREE.Shape();
wall.moveTo(-22, 0);
wall.lineTo(-DOOR_HALF, 0);
wall.lineTo(-DOOR_HALF, DOOR_HEIGHT);
wall.absarc(0, DOOR_HEIGHT, DOOR_HALF, Math.PI, 0, true);
wall.lineTo(DOOR_HALF, 0);
wall.lineTo(22, 0);
wall.lineTo(22, 15);
wall.lineTo(-22, 15);
wall.closePath();
addMesh(new THREE.ShapeGeometry(wall, 32), new THREE.MeshLambertMaterial({ map: stoneTexture }));

// --- moulures dorées ---
const gold = new THREE.MeshBasicMaterial({ color: 0xc79e59 });
addMesh(new THREE.TorusGeometry(DOOR_HALF + 0.1, 0.07, 8, 48, Math.PI), gold, 0, DOOR_HEIGHT, 0.06);
for (const x of [-DOOR_HALF - 0.1, DOOR_HALF + 0.1])
  addMesh(new THREE.BoxGeometry(0.14, DOOR_HEIGHT, 0.14), gold, x, DOOR_HEIGHT / 2, 0.06);
addMesh(new THREE.BoxGeometry(44, 0.08, 0.08), gold, 0, 6.9, 0.06);

// --- enseigne ---
const signTexture = canvasTexture(2048, 420);
addMesh(
  new THREE.PlaneGeometry(14, (14 * 420) / 2048),
  new THREE.MeshBasicMaterial({ map: signTexture, transparent: true }),
  0, 8.4, 0.08,
);

export function drawFacadeSign() {
  redraw(signTexture, (ctx, w) => {
    ctx.textAlign = "center";
    ctx.shadowColor = "#d9b47a";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#f0dfb8";
    ctx.font = '700 230px "PT Serif", Georgia, serif';
    ctx.fillText("C H R O N O", w / 2, 250);
    ctx.shadowBlur = 4;
    ctx.fillStyle = "#c79e59";
    ctx.font = '700 54px "PT Sans", Arial, sans-serif';
    ctx.fillText(t("sign"), w / 2, 370);
  });
}

// --- les deux battants, chacun monté sur un pivot ---
const leafTexture = [canvasTexture(256, 832, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, "#3b2c1d");
  g.addColorStop(0.5, "#4b3923");
  g.addColorStop(1, "#2b2015");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#c9a46a";
  ctx.lineWidth = 20;
  // ctx.strokeRect(22, h * 0.35, w - 44, h * 0.6);
  ctx.strokeRect(0, 0, w, h);
  ctx.strokeStyle = "#c9a46a66";
  ctx.lineWidth = 2;
  // for (let y = h * 0.4; y < h * 0.93; y += 34) {
  for (let y = 0; y < h; y += 64) {
    ctx.beginPath();
    // ctx.moveTo(36, y);
    // ctx.lineTo(w - 36, y);
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.fillStyle = "#f2d59c";
  // ctx.fillRect(w * 0.86, h * (1 - 1.6 / 5.2), 10, h * 0.12);
  ctx.fillRect(w * 0.8, h * 0.65, 10, h * 0.12);
}, [1 / 1.6, 1 / 5.2]),
canvasTexture(256, 832, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, "#3b2c1d");
  g.addColorStop(0.5, "#4b3923");
  g.addColorStop(1, "#2b2015");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "#c9a46a";
  ctx.lineWidth = 20;
  // ctx.strokeRect(22, h * 0.35, w - 44, h * 0.6);
  ctx.strokeRect(0, 0, w, h);
  ctx.strokeStyle = "#c9a46a66";
  ctx.lineWidth = 2;
  // for (let y = h * 0.4; y < h * 0.93; y += 34) {
  for (let y = 0; y < h; y += 64) {
    ctx.beginPath();
    // ctx.moveTo(36, y);
    // ctx.lineTo(w - 36, y);
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.fillStyle = "#f2d59c";
  // ctx.fillRect(w * 0.86, h * (1 - 1.6 / 5.2), 10, h * 0.12);
  ctx.fillRect(w * 0.2 - 10, h * 0.65, 10, h * 0.12);
}, [1 / 1.6, 1 / 5.2])];


var flip = 0;
const leaves = [1, -1].map((dir) => {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(dir * DOOR_HALF, 0);
  shape.lineTo(dir * DOOR_HALF, DOOR_HEIGHT + DOOR_HALF);
  shape.absarc(dir * DOOR_HALF, DOOR_HEIGHT, DOOR_HALF, Math.PI / 2, dir > 0 ? Math.PI : 0, dir < 0);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: false });
  geometry.translate(0, 0, -0.04);
  const pivot = new THREE.Group();
  pivot.position.set(-dir * DOOR_HALF, 0, 0);
  var texture = leafTexture[flip];
  flip = 1;
  addMesh(geometry, new THREE.MeshLambertMaterial({ map: texture, color: 0xffe2c0 }), 0, 0, 0, pivot);
  scene.add(pivot);
  return { pivot, dir };
});

/** La porte s'ouvre à mesure qu'on approche. */
export function updateDoors(z) {
  const open = smooth(clamp((START_Z - z) / 5)) * 1.85;
  leaves.forEach(({ pivot, dir }) => (pivot.rotation.y = dir * open));
}
