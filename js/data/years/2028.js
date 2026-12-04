/** Salle 2028 : Le robot quitte l’usine. */
export default {
  year: 2028,
  color: "#7ee0c3", // couleur néon de la salle
  icon: "robot",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "Le robot quitte l’usine",
           en: "Robots leave the factory" },
  text: { fr: "Les humanoïdes apprennent les gestes du quotidien en observant les humains.",
          en: "Humanoids learn everyday skills by watching people." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "robot",
      title: { fr: "Humanoïde domestique",
        en: "Household humanoid" },
      text: { fr: "Il plie le linge, range la vaisselle et apprend une nouvelle tâche après quelques démonstrations.",
        en: "It folds laundry, clears dishes and learns a new chore from a few demonstrations." },
    },
    {
      icon: "exo",
      title: { fr: "Exosquelettes de soin",
        en: "Care exoskeletons" },
      text: { fr: "Des combinaisons souples redonnent de la force aux soignants et aux personnes âgées.",
        en: "Soft suits give strength back to caregivers and older people." },
    },
    {
      icon: "farm",
      title: { fr: "Fermes verticales autonomes",
        en: "Autonomous vertical farms" },
      text: { fr: "Des tours cultivées par des robots produisent des légumes au cœur des villes.",
        en: "Robot-tended towers grow vegetables in the middle of cities." },
    },
  ],
};
