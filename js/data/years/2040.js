/** Salle 2040 : Le grand virage. */
export default {
  year: 2040,
  color: "#7cf29a", // couleur néon de la salle
  icon: "tree",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "Le grand virage",
           en: "The great turn" },
  text: { fr: "Les émissions mondiales reculent enfin chaque année, et les forêts regagnent du terrain.",
          en: "Global emissions finally fall every year, and forests win back ground." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "tree",
      title: { fr: "Reforestation par drones",
        en: "Drone reforestation" },
      text: { fr: "Des drones replantent des millions d’arbres sur les terres brûlées.",
        en: "Drones replant millions of trees on burnt land." },
    },
    {
      icon: "fish",
      title: { fr: "Océans protégés",
        en: "Protected oceans" },
      text: { fr: "Un tiers des océans devient réserve ; les populations de poissons remontent.",
        en: "A third of the oceans become reserves; fish populations recover." },
    },
    {
      icon: "city",
      title: { fr: "Villes à carbone négatif",
        en: "Carbon-negative cities" },
      text: { fr: "Béton et façades captent plus de CO₂ que la ville n’en émet.",
        en: "Concrete and façades absorb more CO₂ than the city emits." },
    },
  ],
};
