/**
 * Les années en particules : elles se rassemblent quand on approche,
 * flottent devant la salle, puis éclatent quand on les traverse.
 */
import { THREE, scene } from "./core.js";
import { radialTexture } from "./textures.js";
import { frameZ, sideOf } from "./dimensions.js";
import { YEARS } from "../data/index.js";
import { focus } from "../state.js";
import { clamp, smooth } from "../utils.js";

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const W = 420;          // canvas d'échantillonnage
const H = 150;
const STEP = 3;         // une particule tous les 3 pixels
const PX_PER_METRE = 110;
const CENTRE_Y = 3.3;
const clouds = [];

/** Pixels opaques du texte → positions 3D des particules. */
function samplePoints(text) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.font = '700 140px "PT Serif", Georgia, serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  ctx.fillText(text, W / 2, H / 2 + 6, W - 10);
  const { data } = ctx.getImageData(0, 0, W, H);
  const points = [];
  for (let y = 0; y < H; y += STEP)
    for (let x = 0; x < W; x += STEP)
      if (data[(y * W + x) * 4 + 3] > 128)
        points.push([(x - W / 2) / PX_PER_METRE, CENTRE_Y + (H / 2 - y) / PX_PER_METRE]);
  return points;
}

function createCloud(room, index) {
  const home = [];      // forme du chiffre
  const scattered = []; // position éclatée de chaque particule
  for (const [x, y] of samplePoints(String(room.year))) {
    home.push(x, y, (Math.random() - 0.5) * 0.14);
    const angle = Math.atan2(y - CENTRE_Y, x) + (Math.random() - 0.5) * 1.4;
    const radius = 2 + Math.random() * 2.4;
    scattered.push(
      Math.cos(angle) * radius,
      Math.max(0.15, CENTRE_Y + Math.sin(angle) * radius),
      (Math.random() - 0.5) * 4,
    );
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(home.slice(), 3));
  const points = new THREE.Points(geometry, new THREE.PointsMaterial({
    map: radialTexture, color: room.color, size: 0.085, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  points.position.z = frameZ(index) - 0.5; // entière quand on s'arrête devant la salle
  points.frustumCulled = false;
  // en portrait : plus petit, et décalé vers le tableau que la caméra regarde
  if (innerWidth / innerHeight < 0.8) {
    points.scale.setScalar(0.65);
    points.material.size = 0.055; // sinon les points se chevauchent et blanchissent
    points.position.x = sideOf(index) * 0.8;
    points.position.y = CENTRE_Y * 0.35;
  }
  scene.add(points);
  return { points, geometry, home, scattered };
}

/** À appeler une fois les polices chargées. */
export function buildYearClouds() {
  YEARS.forEach((room, i) => clouds.push(createCloud(room, i)));
}

export function updateYearClouds(cameraZ, clock) {
  for (const { points, geometry, home, scattered } of clouds) {
    const distance = cameraZ - points.position.z;
    // apparition au loin, et effacement pendant le zoom dans une salle
    const opacity = clamp((13.5 - distance) / 5) * (1 - clamp(focus.k * 3));
    points.visible = distance > -1.5 && opacity > 0;
    if (!points.visible) continue;
    points.material.opacity = opacity;

    // 0 = chiffre net, 1 = particules dispersées
    const gather = smooth(clamp((distance - 7.5) / 6));  // elles arrivent
    const burst = smooth(clamp((4.8 - distance) / 4.3)); // elles éclatent
    const spread = calm ? 0 : Math.max(gather, burst);

    const position = geometry.attributes.position.array;
    for (let i = 0; i < position.length; i += 3) {
      const wave = calm ? 0 : Math.sin(clock * 2 + i) * 0.012;
      position[i] = home[i] + (scattered[i] - home[i]) * spread + wave;
      position[i + 1] = home[i + 1] + (scattered[i + 1] - home[i + 1]) * spread + wave;
      position[i + 2] = home[i + 2] + (scattered[i + 2] - home[i + 2]) * spread;
    }
    geometry.attributes.position.needsUpdate = true;
  }
}
