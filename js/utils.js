/** Petites fonctions partagées. */
export const $ = (id) => document.getElementById(id);

export const lerp = (a, b, k) => a + (b - a) * k;
export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const smooth = (k) => k * k * (3 - 2 * k);
/** Lissage indépendant du nombre d'images par seconde. */
export const damp = (from, to, speed, dt) => lerp(from, to, 1 - Math.exp(-dt * speed));

/** Transmet la couleur d'une salle au CSS (--c, --c2, --c3). */
export function setRoomColors(element, { color, glow, tint }) {
  element.style.setProperty("--c", color);
  element.style.setProperty("--c2", glow);
  element.style.setProperty("--c3", tint);
}

/** localStorage peut être bloqué (navigation privée) : on ne plante jamais. */
export const storage = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* préférence non conservée */ }
  },
};
