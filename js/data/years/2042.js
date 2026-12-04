/** Salle 2042 : Le corps jumeau. */
export default {
  year: 2042,
  color: "#ff9de2", // couleur néon de la salle
  icon: "twin",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "Le corps jumeau",
           en: "The twin body" },
  text: { fr: "Chaque patient possède un double numérique pour tester un traitement avant de le prendre.",
          en: "Every patient has a digital double to test a treatment before taking it." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "twin",
      title: { fr: "Jumeau numérique",
        en: "Digital twin" },
      text: { fr: "Un modèle de vos organes prédit l’effet d’un médicament sur vous, pas sur la moyenne.",
        en: "A model of your organs predicts how a drug affects you, not the average patient." },
    },
    {
      icon: "dna",
      title: { fr: "Vaccins anticancer sur mesure",
        en: "Personal cancer vaccines" },
      text: { fr: "Un vaccin conçu à partir de la tumeur de chaque patient, produit en quelques jours.",
        en: "A vaccine designed from each patient’s tumour, made in days." },
    },
    {
      icon: "heart",
      title: { fr: "Organes imprimés",
        en: "Printed organs" },
      text: { fr: "Les premiers tissus imprimés en 3D remplacent des greffes en attente.",
        en: "The first 3D-printed tissues replace transplants on waiting lists." },
    },
  ],
};
