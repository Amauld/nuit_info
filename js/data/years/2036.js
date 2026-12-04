/** Salle 2036 : La fin du paludisme. */
export default {
  year: 2036,
  color: "#ff7a8a", // couleur néon de la salle
  icon: "syringe",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "La fin du paludisme",
           en: "The end of malaria" },
  text: { fr: "Vaccins, prévention et surveillance par satellite éliminent le paludisme de régions entières.",
          en: "Vaccines, prevention and satellite tracking wipe out malaria across whole regions." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "syringe",
      title: { fr: "Vaccin nouvelle génération",
        en: "Next-generation vaccine" },
      text: { fr: "Une seule dose protège les enfants pendant des années.",
        en: "A single dose protects children for years." },
    },
    {
      icon: "sat",
      title: { fr: "Alerte par satellite",
        en: "Satellite early warning" },
      text: { fr: "Les zones à risque sont repérées avant même l’arrivée des moustiques.",
        en: "Risk zones are spotted before the mosquitoes even arrive." },
    },
    {
      icon: "heart",
      title: { fr: "Soins de proximité",
        en: "Community care" },
      text: { fr: "Des agents de santé équipés de diagnostics de poche dans chaque village.",
        en: "Health workers with pocket diagnostics in every village." },
    },
  ],
};
