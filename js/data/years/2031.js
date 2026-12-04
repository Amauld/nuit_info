/** Salle 2031 : L’eau pour tous. */
export default {
  year: 2031,
  color: "#5ec8ff", // couleur néon de la salle
  icon: "drop",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "L’eau pour tous",
           en: "Water for everyone" },
  text: { fr: "Le dessalement solaire à bas coût apporte l’eau potable aux régions les plus arides.",
          en: "Low-cost solar desalination brings drinking water to the driest regions." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "drop",
      title: { fr: "Dessalement solaire",
        en: "Solar desalination" },
      text: { fr: "Des membranes alimentées par le soleil rendent l’eau de mer potable pour quelques centimes.",
        en: "Sun-powered membranes make seawater drinkable for a few cents." },
    },
    {
      icon: "cloud",
      title: { fr: "Capteurs de brume",
        en: "Fog harvesters" },
      text: { fr: "Des filets intelligents récoltent l’humidité de l’air le long des déserts côtiers.",
        en: "Smart nets pull moisture from the air along desert coasts." },
    },
    {
      icon: "farm",
      title: { fr: "Irrigation de précision",
        en: "Precision irrigation" },
      text: { fr: "Des capteurs dans le sol divisent par deux l’eau utilisée par l’agriculture.",
        en: "Soil sensors halve the water used by farming." },
    },
  ],
};
