/** État partagé de la visite : une seule source de vérité entre les modules. */
export const state = {
  target: 0,      // progression demandée par le défilement (0 → 1)
  progress: 0,    // progression lissée de la caméra
  near: -1,       // salle devant soi : index, "end" (portail) ou -1
  hover: -1,      // tableau survolé par la souris
  isOpen: false,  // une salle d'archive est ouverte
  paused: true,   // le rendu 3D est suspendu
};

/** Zoom de la caméra sur un tableau : k = 0 (couloir) → 1 (face au tableau). */
export const focus = { k: 0, index: 0 };
