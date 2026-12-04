/** Textures dessinées dans des canvas 2D : aucune image à télécharger. */
import { THREE, renderer } from "./core.js";
import { BAY, LENGTH } from "./dimensions.js";

const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
export const allTextures = [];

export function canvasTexture(width, height, draw, repeat) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw?.(canvas.getContext("2d"), width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  if (repeat) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(...repeat);
  }
  allTextures.push(texture);
  return texture;
}

export function redraw(texture, draw) {
  const { width, height } = texture.image;
  const ctx = texture.image.getContext("2d");
  ctx.clearRect(0, 0, width, height);
  draw(ctx, width, height);
  texture.needsUpdate = true;
}

/** Découpe un texte en lignes qui tiennent dans `maxWidth`. */
export function wrapText(ctx, text, maxWidth) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

/** Matériau lumineux additif (halos autour des tableaux, portail). */
export const glowMaterial = (map, color, opacity) =>
  new THREE.MeshBasicMaterial({
    map, color, opacity,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });

/** Halo rond, réutilisé partout. */
export const radialTexture = canvasTexture(128, 128, (ctx, w, h) => {
  const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, "#fff");
  g.addColorStop(0.35, "rgba(255,255,255,.35)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});

/** Mur du couloir : ardoise sobre, soubassement et filets de laiton. */
export const wallTexture = canvasTexture(1024, 768, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#262a33");
  g.addColorStop(0.8, "#1c1f27");
  g.addColorStop(1, "#16181f");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const plinth = h * (1 - 1.1 / 6);
  const band = (color, ...rect) => { ctx.fillStyle = color; ctx.fillRect(...rect); };
  band("#111318", 0, plinth, w, h - plinth);
  band("#b48d4f99", 0, plinth - 2, w, 3);
  band("#c79e5966", 0, h - 10, w, 3);
  band("#c79e5933", 0, 14, w, 2);
  for (let i = 0; i < 4; i++) {
    band("rgba(255,255,255,.035)", (i * w) / 4, 18, 2, plinth - 20);
    band("rgba(255,255,255,.035)", (i * w) / 4 + w / 8, plinth + 8, 1, h - plinth - 22);
  }
}, [LENGTH / BAY, 1]);

/** Sol : dalles ardoise et chemin central. */
export const floorTexture = canvasTexture(512, 512, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, "#101217");
  g.addColorStop(0.5, "#20242d");
  g.addColorStop(1, "#101217");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(255,255,255,.045)";
  for (let i = 0; i < 4; i++) {
    ctx.fillRect((i * w) / 4, 0, 2, h);
    ctx.fillRect(0, (i * h) / 4, w, 2);
  }
  const left = w * (0.5 - 0.7 / 8);
  const right = w * (0.5 + 0.7 / 8);
  ctx.fillStyle = "rgba(199,158,89,.08)";
  ctx.fillRect(left, 0, right - left, h);
  ctx.fillStyle = "rgba(199,158,89,.45)";
  ctx.fillRect(left, 0, 2, h);
  ctx.fillRect(right - 2, 0, 2, h);
  const center = ctx.createLinearGradient(w / 2 - 14, 0, w / 2 + 14, 0);
  center.addColorStop(0, "rgba(240,223,184,0)");
  center.addColorStop(0.5, "rgba(240,223,184,.2)");
  center.addColorStop(1, "rgba(240,223,184,0)");
  ctx.fillStyle = center;
  ctx.fillRect(w / 2 - 14, 0, 28, h);
}, [1, LENGTH / BAY]);
