/** Salle 2033 : L’avantage quantique. */
export default {
  year: 2033,
  color: "#6be4ff", // couleur néon de la salle
  icon: "qubit",

  // Événement principal (le tableau dans le couloir)
  title: { fr: "L’avantage quantique",
           en: "Quantum advantage" },
  text: { fr: "Un ordinateur quantique corrigé résout un problème de chimie hors de portée des supercalculateurs.",
          en: "An error-corrected quantum computer solves a chemistry problem no supercomputer can." },

  // Œuvres exposées dans la salle (les cartes)
  items: [
    {
      icon: "qubit",
      title: { fr: "Qubits logiques",
        en: "Logical qubits" },
      text: { fr: "Des milliers de qubits physiques forment enfin des qubits logiques fiables.",
        en: "Thousands of physical qubits finally form reliable logical qubits." },
    },
    {
      icon: "molecule",
      title: { fr: "Le catalyseur parfait",
        en: "The perfect catalyst" },
      text: { fr: "Une molécule simulée rend la fabrication d’engrais bien moins gourmande en énergie.",
        en: "A simulated molecule makes fertiliser production far less energy-hungry." },
    },
    {
      icon: "lock",
      title: { fr: "Cryptographie post-quantique",
        en: "Post-quantum cryptography" },
      text: { fr: "Banques, messageries et États ont migré vers des chiffrements résistants au quantique.",
        en: "Banks, messaging apps and governments have moved to quantum-safe encryption." },
    },
  ],
};
