/** Animation « oo ee aa » : joue le son et fait danser le GIF sur tout l'écran puis revient à sa place. */
import {toggle} from './mascot.js';

const GIF_SRC = "assets/gifs/oo_ee_e_a.gif";
const SOUND_SRC = "assets/sounds/oo-ee-a-e-a.mp3";
const FALLBACK_MS = 9200;

// Trajectoire ludique sur tout l'écran pendant les 9 secondes du son
const MOVES = [
  { syl: "OO", dur: 320, x: 0.50, y: 0.48, scale: 1.5, tilt: -6 },
  { syl: "EE", dur: 240, x: 0.22, y: 0.28, scale: 1.25, tilt: 10 },
  { syl: "EE", dur: 240, x: 0.78, y: 0.28, scale: 1.3, tilt: -10 },
  { syl: "AA", dur: 340, x: 0.50, y: 0.54, scale: 1.85, tilt: 5 },
  { syl: "EE", dur: 260, x: 0.24, y: 0.72, scale: 1.3, tilt: -9 },
  { syl: "OO", dur: 320, x: 0.76, y: 0.72, scale: 1.5, tilt: 8 },
  { syl: "EE", dur: 240, x: 0.30, y: 0.38, scale: 1.35, tilt: -12 },
  { syl: "EE", dur: 240, x: 0.70, y: 0.40, scale: 1.4, tilt: 12 },
  { syl: "A !", dur: 400, x: 0.50, y: 0.50, scale: 2.0, tilt: 0 },
];

let playing = false;

function centerOf(element) {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function spawnBurst(stage, x, y, text) {
  const ring = document.createElement("div");
  ring.className = "ooeeaa-ring";
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  stage.appendChild(ring);

  const label = document.createElement("div");
  label.className = "ooeeaa-word";
  label.textContent = text;
  label.style.left = `${x}px`;
  label.style.top = `${Math.max(52, y - 96)}px`;
  stage.appendChild(label);

  setTimeout(() => {
    ring.remove();
    label.remove();
  }, 620);
}

/** Lance le GIF et le son sur tout l'écran puis ramène l'avatar à sa place. */
export function triggerOoeeaa(anchor, triggerButton) {
  if (playing || !anchor) return;
  playing = true;
  if (triggerButton) triggerButton.disabled = true;

  const audio = new Audio(SOUND_SRC);
  const stage = document.createElement("div");
  stage.id = "ooeeaa-stage";
  stage.setAttribute("aria-hidden", "true");

  const cat = document.createElement("div");
  cat.className = "ooeeaa-cat";
  const img = document.createElement("img");
  img.src = GIF_SRC;
  img.alt = "";
  cat.appendChild(img);
  stage.appendChild(cat);
  document.body.appendChild(stage);

  const start = centerOf(anchor);
  cat.style.left = `${start.x}px`;
  cat.style.top = `${start.y}px`;
  cat.style.transform = "translate(-50%, -50%) scale(0.45)";
  anchor.classList.add("ooeeaa-away");

  let stepTimer = 0;
  let endTimer = 0;
  let stepIndex = 0;
  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(stepTimer);
    clearTimeout(endTimer);
    removeEventListener("keydown", onKey);
    audio.removeEventListener("ended", finish);
    audio.pause();
    audio.currentTime = 0;

    const back = centerOf(anchor);
    cat.style.transition = "left .45s cubic-bezier(.22,1,.36,1), top .45s cubic-bezier(.22,1,.36,1), transform .45s cubic-bezier(.22,1,.36,1), opacity .35s ease";
    cat.style.left = `${back.x}px`;
    cat.style.top = `${back.y}px`;
    cat.style.transform = "translate(-50%, -50%) rotate(0deg) scale(0.42)";
    stage.classList.remove("beating");

    setTimeout(() => {
      anchor.classList.remove("ooeeaa-away");
      stage.remove();
      playing = false;
      if (triggerButton) triggerButton.disabled = false;
      toggle();
    }, 460);
  };

  const onKey = (e) => {
    if (e.key === "Escape") finish();
  };
  addEventListener("keydown", onKey);
  audio.addEventListener("ended", finish);
  endTimer = setTimeout(finish, FALLBACK_MS);

  const runStep = () => {
    if (finished) return;
    const step = MOVES[stepIndex % MOVES.length];
    stepIndex += 1;

    const x = Math.round(window.innerWidth * step.x);
    const y = Math.round(window.innerHeight * step.y);

    stage.classList.add("beating");
    cat.style.transition = `left ${step.dur}ms cubic-bezier(.2,1.15,.4,1), top ${step.dur}ms cubic-bezier(.2,1.15,.4,1), transform ${step.dur}ms ease-out`;
    cat.style.left = `${x}px`;
    cat.style.top = `${y}px`;
    cat.style.transform = `translate(-50%, -50%) rotate(${step.tilt}deg) scale(${step.scale})`;

    spawnBurst(stage, x, y, step.syl);
    stepTimer = setTimeout(runStep, step.dur);
  };

  audio.play().catch(() => {});
  requestAnimationFrame(runStep);
}
