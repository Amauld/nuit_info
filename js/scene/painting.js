/** Dessin du tableau d'une année (canvas 768 × 960). */
import { wrapText } from "./textures.js";
import { ICONS } from "../data/icons.js";
import { YEARS, FIRST_YEAR, LAST_YEAR } from "../data/index.js";
import { getLang, t } from "../i18n.js";

/** Frise 2026 → 2046 : situe l'année du tableau parmi toutes les salles. */
function drawTimeline(ctx, room, width, y) {
  const left = 84;
  const right = width - 84;
  const at = (year) => left + ((year - FIRST_YEAR) / (LAST_YEAR - FIRST_YEAR || 1)) * (right - left);

  ctx.fillStyle = "#ffffff30";
  ctx.fillRect(left, y, right - left, 3);
  ctx.fillStyle = room.color; // chemin déjà parcouru
  ctx.fillRect(left, y, at(room.year) - left, 3);

  for (const other of YEARS) {
    const current = other.year === room.year;
    ctx.beginPath();
    ctx.arc(at(other.year), y + 1.5, current ? 13 : 5, 0, Math.PI * 2);
    ctx.fillStyle = other.year <= room.year ? room.color : "#6a7090";
    ctx.shadowBlur = current ? 22 : 0;
    ctx.fill();
  }
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#9aa2b0";
  ctx.font = '700 24px "PT Sans", Arial, sans-serif';
  ctx.fillText(FIRST_YEAR, left, y + 48);
  ctx.fillText(LAST_YEAR, right, y + 48);
}

export const drawPainting = (room, index) => (ctx, w, h) => {
  const lang = getLang();

  // fond : ardoise sombre et quadrillage sobre (ère 2010)
  ctx.fillStyle = "#14161c";
  ctx.fillRect(0, 0, w, h);
  const wash = ctx.createLinearGradient(0, 0, 0, h);
  wash.addColorStop(0, room.color + "33");
  wash.addColorStop(0.6, "#171a22");
  wash.addColorStop(1, "#12141a");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgba(255,255,255,.035)";
  for (let x = 0; x < w; x += 48) ctx.fillRect(x, 0, 1, h);
  for (let y = 0; y < h; y += 48) ctx.fillRect(0, y, w, 1);

  ctx.textAlign = "center";
  ctx.shadowColor = room.color;

  // numéro de salle
  ctx.fillStyle = "#e6d8bd";
  ctx.font = '700 26px "PT Sans", Arial, sans-serif';
  const pad = (n) => String(n).padStart(2, "0");
  ctx.fillText(`${t("room").toUpperCase()}  ${pad(index + 1)} / ${pad(YEARS.length)}`, w / 2, 58);

  // l'année, en grand : serif classique net
  ctx.font = '700 230px "PT Serif", Georgia, serif';
  ctx.strokeStyle = room.color + "55";
  ctx.lineWidth = 3;
  ctx.strokeText(room.year, w / 2 + 6, 276);
  const ink = ctx.createLinearGradient(0, 90, 0, 270);
  ink.addColorStop(0.2, "#f5f2eb");
  ink.addColorStop(1, room.color);
  ctx.fillStyle = ink;
  ctx.shadowBlur = 10;
  ctx.fillText(room.year, w / 2, 270);

  // icône
  ctx.save();
  ctx.translate(w / 2 - 120, 312);
  ctx.scale(2, 2);
  ctx.lineWidth = 3.2;
  ctx.lineCap = ctx.lineJoin = "square";
  ctx.strokeStyle = room.color;
  ctx.shadowBlur = 6;
  ctx.stroke(new Path2D(ICONS[room.icon]));
  ctx.restore();

  // titre (deux lignes au plus)
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#f2efe8";
  ctx.font = '700 50px "PT Serif", Georgia, serif';
  wrapText(ctx, room.title[lang], 660)
    .slice(0, 2)
    .forEach((line, i) => ctx.fillText(line, w / 2, 640 + i * 62));

  drawTimeline(ctx, room, w, 778);

  // cartel
  ctx.fillStyle = "rgba(18,20,26,.85)";
  ctx.fillRect(0, h - 84, w, 84);
  ctx.fillStyle = "#c79e5988";
  ctx.fillRect(0, h - 84, w, 2);
  ctx.fillStyle = "#e6d8bd";
  ctx.font = '700 28px "PT Sans", Arial, sans-serif';
  ctx.fillText(`${t("room")} ${room.year}  ·  ${room.items.length} ${t("works")}`, w / 2, h - 32);
};
