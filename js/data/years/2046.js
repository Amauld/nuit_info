/** Salle 2046 : Premiers pas sur Mars. */
export default {
  year: 2046,
  color: "#ff8a6b", // couleur néon de la salle
  icon: "mars",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "Premiers pas sur Mars",
           en: "First steps on Mars" },
  text: { fr: "Un équipage humain se pose sur Mars, sous les yeux de toute la planète.",
          en: "A human crew lands on Mars, watched by the whole planet." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "mars",
      title: { fr: "Équipage martien",
        en: "Martian crew" },
      text: { fr: "Quatre astronautes de quatre pays vivent un an et demi à la surface avant la fenêtre de retour.",
        en: "Four astronauts from four countries spend a year and a half on the surface before the return window." },
    },
    {
      icon: "flask",
      title: { fr: "Carburant local",
        en: "Local fuel" },
      text: { fr: "Le CO₂ de l’atmosphère et la glace du sol produisent le carburant du retour.",
        en: "Atmospheric CO₂ and ground ice are turned into the fuel to fly home." },
    },
    {
      icon: "greenhouse",
      title: { fr: "Serre martienne",
        en: "Martian greenhouse" },
      text: { fr: "Les premières salades cultivées sur une autre planète.",
        en: "The first salads grown on another planet." },
    },
  ],
};
