/** Salle 2030 : Penser, c’est cliquer. */
export default {
  year: 2030,
  color: "#c9a0ff", // couleur néon de la salle
  icon: "brain",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "Penser, c’est cliquer",
           en: "Think to click" },
  text: { fr: "Les interfaces cerveau-machine sortent des laboratoires et redonnent la parole aux patients.",
          en: "Brain–computer interfaces leave the lab and give patients their voice back." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "brain",
      title: { fr: "Implant de la parole",
        en: "Speech implant" },
      text: { fr: "Un implant traduit l’intention de parler en voix de synthèse pour les patients paralysés.",
        en: "An implant turns the intention to speak into a synthetic voice for paralysed patients." },
    },
    {
      icon: "wave",
      title: { fr: "Casque non invasif",
        en: "Non-invasive headset" },
      text: { fr: "Un bandeau lit l’attention et la fatigue pour adapter l’écran et la lumière.",
        en: "A headband reads focus and fatigue to adapt screens and lighting." },
    },
    {
      icon: "translate",
      title: { fr: "Traduction universelle",
        en: "Universal translation" },
      text: { fr: "Des oreillettes traduisent une conversation en temps réel, avec la voix de chacun.",
        en: "Earbuds translate a conversation live, in each speaker’s own voice." },
    },
  ],
};
