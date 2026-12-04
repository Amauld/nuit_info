/** Architecture du couloir : murs, sol, plafond, piliers, poutres. */
import { THREE, scene, addMesh } from "./core.js";
import { wallTexture, floorTexture } from "./textures.js";
import { BAY, HALF_WIDTH as W, HEIGHT as H, LENGTH as L } from "./dimensions.js";

const wallMaterial = new THREE.MeshBasicMaterial({ map: wallTexture });
addMesh(new THREE.PlaneGeometry(L, H), wallMaterial, -W, H / 2, -L / 2).rotation.y = Math.PI / 2;
addMesh(new THREE.PlaneGeometry(L, H), wallMaterial, W, H / 2, -L / 2).rotation.y = -Math.PI / 2;
addMesh(new THREE.PlaneGeometry(W * 2, L), new THREE.MeshBasicMaterial({ map: floorTexture }), 0, 0, -L / 2)
  .rotation.x = -Math.PI / 2;
addMesh(new THREE.PlaneGeometry(W * 2, L), new THREE.MeshBasicMaterial({ color: 0x111318 }), 0, H, -L / 2)
  .rotation.x = Math.PI / 2;

/** Répète un même objet en un seul appel de dessin. */
function instanced(geometry, material, positions) {
  const mesh = new THREE.InstancedMesh(geometry, material, positions.length);
  const dummy = new THREE.Object3D();
  positions.forEach((position, i) => {
    dummy.position.set(...position);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  });
  scene.add(mesh);
}

// la première travée est cachée derrière la façade
const bays = [...Array(Math.floor(L / BAY)).keys()].map((k) => k + 1);

instanced( // piliers
  new THREE.BoxGeometry(0.5, H, 0.5),
  new THREE.MeshLambertMaterial({ color: 0x2b2f3a }),
  bays.flatMap((k) => [[-W + 0.2, H / 2, -k * BAY], [W - 0.2, H / 2, -k * BAY]]),
);
instanced( // filets de bronze
  new THREE.BoxGeometry(0.04, H - 0.4, 0.04),
  new THREE.MeshBasicMaterial({ color: 0xc79e59 }),
  bays.flatMap((k) => [[-W + 0.46, H / 2, -k * BAY + 0.26], [W - 0.46, H / 2, -k * BAY + 0.26]]),
);
instanced( // poutres
  new THREE.BoxGeometry(W * 2, 0.35, 0.4),
  new THREE.MeshLambertMaterial({ color: 0x1d2028 }),
  bays.map((k) => [0, H - 0.18, -k * BAY]),
);
instanced( // réglettes lumineuses
  new THREE.BoxGeometry(0.18, 0.04, 3),
  new THREE.MeshBasicMaterial({ color: 0xf2e3c6 }),
  bays.map((k) => [0, H - 0.03, -k * BAY + BAY / 2]),
);
