/** Fond du couloir : mur final, portail du retour et poussière en suspension. */
import { THREE, scene, addMesh } from "./core.js";
import { canvasTexture, redraw, wrapText, radialTexture, glowMaterial } from "./textures.js";
import { HALF_WIDTH, HEIGHT, LENGTH } from "./dimensions.js";
import { FIRST_YEAR, LAST_YEAR } from "../data/index.js";
import { t } from "../i18n.js";

const wallTexture = canvasTexture(1024, 768);
addMesh(new THREE.PlaneGeometry(HALF_WIDTH * 2, HEIGHT), new THREE.MeshBasicMaterial({ map: wallTexture }), 0, HEIGHT / 2, -LENGTH + 0.02);

export function drawEndWall() {
  redraw(wallTexture, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#262a33");
    g.addColorStop(0.6, "#1b1e26");
    g.addColorStop(1, "#14161c");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.textAlign = "center";
    ctx.fillStyle = "#c79e59";
    ctx.shadowColor = "#c79e59";
    ctx.shadowBlur = 10;
    ctx.font = '700 64px "PT Serif", Georgia, serif';
    ctx.fillText(`${LAST_YEAR} → ${FIRST_YEAR}`, w / 2, 110);
    ctx.fillStyle = "#f2efe8";
    ctx.font = '700 78px "PT Serif", Georgia, serif';
    ctx.fillText(t("endT"), w / 2, 640);
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#c8ccd6";
    ctx.font = '400 32px "PT Sans", Arial, sans-serif';
    wrapText(ctx, t("endS"), 820).forEach((line, i) => ctx.fillText(line, w / 2, 692 + i * 42));
  });
}

const portal = addMesh(
  new THREE.TorusGeometry(1.25, 0.045, 8, 72),
  new THREE.MeshBasicMaterial({ color: 0xd7b272 }),
  0, 3.05, -LENGTH + 0.4,
);
const portalCore = addMesh(new THREE.PlaneGeometry(3.4, 3.4), glowMaterial(radialTexture, 0xc79e59, 0.65), 0, 3.05, -LENGTH + 0.3);

// --- poussière ---
const COUNT = 450;
const positions = new Float32Array(COUNT * 3);
for (let i = 0; i < COUNT; i++)
  positions.set([(Math.random() - 0.5) * 7.4, Math.random() * 5.6 + 0.2, -Math.random() * LENGTH], i * 3);
const dustGeometry = new THREE.BufferGeometry();
dustGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
const dust = new THREE.Points(dustGeometry, new THREE.PointsMaterial({
  map: radialTexture, color: 0xffe7c2, size: 0.05, transparent: true, opacity: 0.55,
  blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
}));
scene.add(dust);

export function updateEffects(clock, dt) {
  portal.rotation.z += dt * 0.3;
  portalCore.material.opacity = 0.6 + Math.sin(clock * 1.6) * 0.2;
  dust.position.y = Math.sin(clock * 0.25) * 0.15;
}
