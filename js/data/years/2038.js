/** Salle 2038 : Habiter la Lune. */
export default {
  year: 2038,
  color: "#9fb4ff", // couleur néon de la salle
  icon: "dome",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "Habiter la Lune",
           en: "Living on the Moon" },
  text: { fr: "Une base permanente et internationale s’installe près du pôle Sud lunaire.",
          en: "A permanent international base opens near the lunar south pole." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "dome",
      title: { fr: "Base polaire",
        en: "Polar base" },
      text: { fr: "Des modules enterrés sous le régolithe protègent l’équipage des radiations.",
        en: "Modules buried under regolith shield the crew from radiation." },
    },
    {
      icon: "drop",
      title: { fr: "Eau de glace",
        en: "Ice into water" },
      text: { fr: "La glace des cratères fournit eau potable, oxygène et carburant.",
        en: "Crater ice provides drinking water, oxygen and fuel." },
    },
    {
      icon: "dish",
      title: { fr: "Télescope de la face cachée",
        en: "Far-side telescope" },
      text: { fr: "Une antenne radio géante écoute l’univers, à l’abri du bruit terrestre.",
        en: "A giant radio dish listens to the universe, shielded from Earth’s noise." },
    },
  ],
};
