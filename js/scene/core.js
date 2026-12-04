/** Moteur Three.js : renderer, scène, caméra, lumières. */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";
export { THREE };

export const canvas = document.getElementById("gl");
export const isTouch = matchMedia("(pointer:coarse)").matches;

export const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: devicePixelRatio < 2,
  powerPreference: "high-performance",
});
let pixelRatio = Math.min(devicePixelRatio, isTouch ? 1.5 : 1.75);
renderer.setPixelRatio(pixelRatio);

const NIGHT = 0x15171c;
export const scene = new THREE.Scene();
scene.background = new THREE.Color(NIGHT);
scene.fog = new THREE.Fog(NIGHT, 10, 50);

export const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 260);
camera.rotation.order = "YXZ"; // d'abord tourner la tête, puis la lever

scene.add(new THREE.HemisphereLight(0xd4d6de, 0x2b241c, 1.55));
const moon = new THREE.DirectionalLight(0xf3e4c8, 1.35);
moon.position.set(3, 8, 6);
const porch = new THREE.PointLight(0xdcb577, 55, 22, 1.6);
porch.position.set(0, 1.2, 3.5);
scene.add(moon, porch);

export function setSize() {
  const width = innerWidth;
  const height = canvas.clientHeight || innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.fov = camera.aspect < 0.8 ? 76 : 62; // plus large en portrait
  camera.updateProjectionMatrix();
}

/** Si plus de la moitié de 90 images sont lentes, on baisse la résolution. */
let frames = 0;
let slow = 0;
export function adaptResolution(deltaMs) {
  frames++;
  if (deltaMs > 26) slow++;
  if (frames < 90) return;
  if (slow > 45 && pixelRatio > 0.75) {
    pixelRatio = Math.max(0.75, pixelRatio - 0.35);
    renderer.setPixelRatio(pixelRatio);
    setSize();
  }
  frames = slow = 0;
}

/** Crée un mesh, le place et l'ajoute à la scène (ou à un groupe). */
export function addMesh(geometry, material, x = 0, y = 0, z = 0, parent = scene) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
