/** Salle 2044 : Un tuteur pour chaque enfant. */
export default {
  year: 2044,
  color: "#ffcf5e", // couleur néon de la salle
  icon: "book",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "Un tuteur pour chaque enfant",
           en: "A tutor for every child" },
  text: { fr: "Chaque élève dispose d’un tuteur IA qui s’adapte à son rythme, dans sa langue.",
          en: "Every pupil has an AI tutor that adapts to their pace, in their own language." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "book",
      title: { fr: "Tuteur personnel",
        en: "Personal tutor" },
      text: { fr: "Il explique autrement quand on bloque, sans jamais se lasser, et laisse l’enseignant guider la classe.",
        en: "It explains differently when you’re stuck, never tires, and leaves the teacher free to guide the class." },
    },
    {
      icon: "translate",
      title: { fr: "Savoir sans frontières",
        en: "Knowledge without borders" },
      text: { fr: "Les cours des universités sont traduits en direct dans des centaines de langues.",
        en: "University courses are translated live into hundreds of languages." },
    },
    {
      icon: "signal",
      title: { fr: "Internet partout",
        en: "Internet everywhere" },
      text: { fr: "Des constellations de satellites relient les dernières écoles isolées.",
        en: "Satellite constellations connect the last isolated schools." },
    },
  ],
};
