/** Salle 2026 : Les agents prennent le relais. */
export default {
  year: 2026,
  color: "#ffb86b", // couleur néon de la salle
  icon: "agent",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "Les agents prennent le relais",
           en: "Agents take over the busywork" },
  text: { fr: "Les assistants IA ne se contentent plus de répondre : ils agissent, planifient et terminent des tâches entières.",
          en: "AI assistants stop just answering: they act, plan and finish whole tasks." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "agent",
      title: { fr: "Agents autonomes",
        en: "Autonomous agents" },
      text: { fr: "Ils réservent, codent, comparent et relancent vos dossiers pendant des jours, en ne demandant votre avis qu’aux moments clés.",
        en: "They book, code, compare and follow up for days, checking in only at the moments that matter." },
    },
    {
      icon: "glasses",
      title: { fr: "Lunettes augmentées",
        en: "Augmented glasses" },
      text: { fr: "Des montures légères affichent traduction, itinéraire et notes directement dans le champ de vision.",
        en: "Lightweight frames show translation, directions and notes right in your field of view." },
    },
    {
      icon: "battery",
      title: { fr: "Stockage sodium-ion",
        en: "Sodium-ion storage" },
      text: { fr: "Des batteries sans lithium, moins chères, stabilisent les réseaux solaires et éoliens.",
        en: "Cheaper, lithium-free batteries steady solar and wind grids." },
    },
  ],
};
