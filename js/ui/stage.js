/**
 * La scène interactive d'une salle : un nuage de particules (canvas 2D) qui forme
 * l'année ou le dessin d'une œuvre, fuit le pointeur et éclate au clic.
 */
import { ICONS } from "../data/icons.js";
import { $ } from "../utils.js";

const canvas = $("stage");
const ctx = canvas.getContext("2d");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pointer = { x: -999, y: -999 };

let particles = [];
let width = 0;
let height = 0;
let shape = null; // { year } ou { icon }
let color = "#fff";
let frame = 0;    // identifiant requestAnimationFrame (0 = arrêté)

/** Dessine la forme voulue hors écran et renvoie les points à occuper. */
function targets() {
  const off = document.createElement("canvas");
  off.width = width;
  off.height = height;
  const o = off.getContext("2d", { willReadFrequently: true });
  o.fillStyle = o.strokeStyle = "#fff";
  if (shape.year) {
    const size = Math.min(height * 0.9, width * 0.4);
    o.font = `700 ${size}px "PT Serif", Georgia, serif`;
    o.textAlign = "center";
    o.textBaseline = "middle";
    o.fillText(shape.year, width / 2, height / 2 + size * 0.04);
  } else {
    const scale = Math.min(width, height) / 128;
    o.translate(width / 2 - 60 * scale, height / 2 - 60 * scale);
    o.scale(scale, scale);
    o.lineWidth = 5;
    o.lineCap = o.lineJoin = "round";
    o.stroke(new Path2D(ICONS[shape.icon]));
  }
  const { data } = o.getImageData(0, 0, width, height);
  const step = width < 500 ? 4 : 5;
  const points = [];
  for (let y = 0; y < height; y += step)
    for (let x = 0; x < width; x += step)
      if (data[(y * width + x) * 4 + 3] > 128) points.push({ x, y });
  // mélange : les particules se croisent pendant la métamorphose
  return points.sort(() => Math.random() - 0.5);
}

/** Donne une nouvelle destination à chaque particule. */
function morph() {
  if (!width || !shape) return;
  const points = targets();
  while (particles.length < points.length) {
    // les nouvelles naissent d'une particule existante, sinon n'importe où
    const from = particles[Math.floor(Math.random() * particles.length)];
    particles.push({
      x: from?.x ?? Math.random() * width,
      y: from?.y ?? Math.random() * height,
      vx: 0, vy: 0,
    });
  }
  particles.length = points.length;
  particles.forEach((p, i) => {
    p.tx = points[i].x;
    p.ty = points[i].y;
    if (calm) { p.x = p.tx; p.y = p.ty; }
  });
}

/** Projette les particules depuis un point. */
function burst(x, y, force = 22) {
  if (calm) return;
  for (const p of particles) {
    const dx = p.x - x;
    const dy = p.y - y;
    const distance = Math.hypot(dx, dy) || 1;
    const push = (force * Math.max(0, 1 - distance / 320)) / distance;
    p.vx += dx * push;
    p.vy += dy * push;
  }
}

function draw(time) {
  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = "lighter";
  ctx.fillStyle = color;
  const radius = 70;
  particles.forEach((p, i) => {
    // ressort vers la cible, répulsion près du pointeur, puis frottement
    p.vx += (p.tx - p.x) * 0.018;
    p.vy += (p.ty - p.y) * 0.018;
    const dx = p.x - pointer.x;
    const dy = p.y - pointer.y;
    const distance = Math.hypot(dx, dy);
    if (!calm && distance < radius && distance > 0) {
      const push = ((radius - distance) / radius) * 3.2;
      p.vx += (dx / distance) * push;
      p.vy += (dy / distance) * push;
    }
    p.vx *= 0.84;
    p.vy *= 0.84;
    p.x += p.vx;
    p.y += p.vy;
    const twinkle = calm ? 0 : Math.sin(time / 400 + i);
    ctx.globalAlpha = 0.75 + twinkle * 0.25;
    ctx.fillRect(p.x - 1.5, p.y - 1.5 + twinkle * 0.6, 3, 3);
  });
  ctx.globalAlpha = 1;
  frame = requestAnimationFrame(draw);
}

function resize() {
  const ratio = Math.min(devicePixelRatio, 2);
  width = Math.round(canvas.clientWidth);
  height = Math.round(canvas.clientHeight);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  morph();
}

export function showShape(nextShape, nextColor) {
  shape = nextShape;
  color = nextColor;
  morph();
}

export function startStage() {
  particles = [];
  resize();
  if (!frame) frame = requestAnimationFrame(draw);
}

export function stopStage() {
  cancelAnimationFrame(frame);
  frame = 0;
}

function track(event) {
  const box = canvas.getBoundingClientRect();
  pointer.x = event.clientX - box.left;
  pointer.y = event.clientY - box.top;
}
canvas.addEventListener("pointermove", track);
canvas.addEventListener("pointerdown", (event) => {
  track(event);
  burst(pointer.x, pointer.y);
});
for (const name of ["pointerleave", "pointerup", "pointercancel"])
  canvas.addEventListener(name, (e) => {
    if (name === "pointerleave" || e.pointerType !== "mouse") pointer.x = pointer.y = -999;
  });
addEventListener("resize", () => frame && resize());
