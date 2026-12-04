/** La roue du temps. La taille d'un secteur est la probabilité réelle du tirage. */
import { YEARS } from "../data/index.js";
import { $ } from "../utils.js";

const canvas = $("wheel");
const ctx = canvas.getContext("2d");
const SIZE = canvas.width;
const RADIUS = SIZE / 2 - 8;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const spin = { angle: 0 };
let sectors = []; // { year, color, start, end, probability }

function paint() {
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.save();
  ctx.translate(SIZE / 2, SIZE / 2);
  ctx.rotate(spin.angle);
  for (const { year, color, start, end } of sectors) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, RADIUS, start, end);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#07140f";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.save();
    ctx.rotate((start + end) / 2);
    ctx.fillStyle = "#0b0e1c";
    ctx.font = '700 20px "PT Serif", Georgia, serif';
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(year, RADIUS - 14, 0);
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 36, 0, Math.PI * 2);
  ctx.fillStyle = "#d9b47a";
  ctx.fill();
  ctx.restore();
  // repère fixe, en haut
  ctx.beginPath();
  ctx.moveTo(SIZE / 2 - 18, 0);
  ctx.lineTo(SIZE / 2 + 18, 0);
  ctx.lineTo(SIZE / 2, 40);
  ctx.fillStyle = "#fff";
  ctx.fill();
}

export function setWheel(wheel) {
  let start = 0;
  sectors = wheel.map(({ year, probability }) => {
    const sector = {
      year, probability, start,
      end: start + probability * Math.PI * 2,
      color: YEARS.find((room) => room.year === year).color,
    };
    start = sector.end;
    return sector;
  });
  paint();
}

/** Fait tourner la roue jusqu'à l'année tirée par le serveur. */
export function spinTo(year) {
  const { start, end } = sectors.find((s) => s.year === year);
  const turn = Math.PI * 2;
  const goal = -Math.PI / 2 - (start + end) / 2; // milieu du secteur sous le repère
  const current = spin.angle % turn;
  spin.angle = current;
  const delta = (((goal - current) % turn) + turn) % turn;
  return new Promise((resolve) =>
    gsap.to(spin, {
      angle: current + delta + turn * (calm ? 0 : 5),
      duration: calm ? 0.2 : 3.2,
      ease: "power3.out",
      onUpdate: paint,
      onComplete: resolve,
    }),
  );
}
