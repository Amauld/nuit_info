/** Salle 2035 : Une étoile sur le réseau. */
export default {
  year: 2035,
  color: "#ffd36b", // couleur néon de la salle
  icon: "fusion",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "Une étoile sur le réseau",
           en: "A star on the grid" },
  text: { fr: "Une centrale pilote à fusion injecte pour la première fois de l’électricité sur le réseau.",
          en: "A pilot fusion plant feeds electricity into the grid for the first time." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "fusion",
      title: { fr: "Centrale pilote",
        en: "Pilot plant" },
      text: { fr: "Un plasma à plus de 100 millions de degrés, confiné pendant des heures.",
        en: "A plasma above 100 million degrees, held for hours." },
    },
    {
      icon: "magnet",
      title: { fr: "Supraconducteurs chauds",
        en: "Warm superconductors" },
      text: { fr: "Des aimants plus compacts rendent les réacteurs plus petits et moins chers.",
        en: "More compact magnets make reactors smaller and cheaper." },
    },
    {
      icon: "grid",
      title: { fr: "Réseau bas carbone",
        en: "Low-carbon grid" },
      text: { fr: "Plusieurs pays produisent toute leur électricité sans émissions fossiles.",
        en: "Several countries generate all their power without fossil emissions." },
    },
  ],
};
