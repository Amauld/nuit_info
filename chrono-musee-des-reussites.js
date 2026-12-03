import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";
{
  const status = document.getElementById("status");
  if (!window.gsap) {
    status.textContent =
      "GSAP could not load — check your internet connection.";
    throw 0;
  }

  /* ---------- content ---------- */
  const C = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const O = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
  const R = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
  const G = {
    agent:
      "M18 24h84v54H56L36 96V78H18z M60 34l4 10 10 4-10 4-4 10-4-10-10-4 10-4z",
    glasses:
      C(36, 62, 18) + C(84, 62, 18) + "M54 60q6-6 12 0M18 58L8 46M102 58l10-12",
    battery: R(32, 30, 56, 74) + "M50 30v-8h20v8M60 48v16M52 56h16M52 86h16",
    robot:
      R(40, 16, 40, 30) +
      C(53, 31, 4) +
      C(67, 31, 4) +
      R(34, 54, 52, 38) +
        "M60 46v8M34 64H20v22M86 64h14v22M48 92v18M72 92v18",
    exo: C(60, 16, 8) +
        "M60 24v36M40 36h40M40 36l-6 30M80 36l6 30M50 60l-6 26v24M70 60l6 26v24M44 86h32",
    farm: R(20, 18, 80, 86) +
        "M20 46h80M20 75h80M38 46c0-10 8-16 14-16 0 9-5 16-14 16zM68 75c0-10 8-16 14-16 0 9-5 16-14 16zM44 104c0-10 8-16 14-16 0 9-5 16-14 16z",
    brain: "M60 18c-14 0-24 8-24 20-10 2-16 10-14 20 2 8 8 12 14 12 0 12 10 22 24 22s24-10 24-22c6 0 12-4 14-12 2-10-4-18-14-20 0-12-10-20-24-20zM60 18v74M44 42c6 0 10 4 10 10M76 42c-6 0-10 4-10 10M44 70c6 0 10-4 10-10M76 70c-6 0-10-4-10-10",
    wave: "M12 60h18l8-24 12 48 10-36 8 24 8-12h32" +
        O(60, 60, 50, 46),
    translate: "M12 20h52v34H34l-12 10V54H12zM56 60h52v34h-10v12L86 94H56z M26 37h24M70 77h24",
    drop: "M60 12c18 26 28 42 28 58a28 28 0 0 1-56 0c0-16 10-32 28-58zM46 74a14 14 0 0 0 14 14",
    cloud: "M30 70a18 18 0 0 1 4-35 24 24 0 0 1 46-4 18 18 0 0 1 10 39zM36 84v10M52 84v18M68 84v10M84 84v18",
    qubit: C(60, 60, 40) + O(60, 60, 40, 12) + "M60 60l20-28" + C(80, 32, 4),
    molecule:
      C(60, 60, 10) +
      C(26, 32, 8) +
      C(94, 32, 8) +
      C(26, 90, 8) +
      C(94, 90, 8) +
      "M52 54L32 38M68 54l20-16M52 66L32 84M68 66l20 18",
    lock: R(30, 54, 60, 50) + "M42 54V40a18 18 0 0 1 36 0v14M60 72v14",
    fusion:
      O(60, 60, 48, 22) +
      O(60, 60, 20, 8) +
      "M12 60c0 18 22 32 48 32s48-14 48-32",
    magnet:
      "M28 18v52a32 32 0 0 0 64 0V18H74v52a14 14 0 0 1-28 0V18zM28 32h18M74 32h18",
    grid: "M60 10L40 110M60 10l20 100M44 38h32M38 66h44M46 38l28 28M74 38L46 66M16 38h88M16 38v10M104 38v10",
    syringe:
      "M84 12l24 24M96 24L46 74 28 56l50-50M58 62l-8-8M68 52l-8-8M78 42l-8-8M24 60l36 36M37 83L12 108",
    sat:
      C(48, 54, 17) +
      "M61 64l42 28M58 69l26 34M64 58l44 10M54 71l10 36M78 26a20 20 0 0 1 16 16M80 14a32 32 0 0 1 26 26",
    heart:
      "M60 96L22 58a20 20 0 0 1 38-26 20 20 0 0 1 38 26zM28 110h64M60 96v14M46 54l8 8 14-16",
    dome:
      "M8 94h104M22 94a38 38 0 0 1 76 0M42 94V78h16v16M40 62h40" +
      C(94, 26, 10),
    dish:
      "M18 46a48 48 0 0 0 72 34zM54 63l30-30M50 80l-12 28h44l-10-22" +
      C(86, 31, 4),
    city:
      R(18, 44, 30, 66) +
      R(58, 18, 40, 92) +
      "M26 56h14M26 70h14M26 84h14M66 32h24M66 46h24M66 60h24M66 74h24M58 10c6-6 14-6 20 0M74 6c4-4 10-4 14 0",
    tree: "M60 110V62M60 80L44 68M60 92l16-12" + C(60, 40, 28),
    fish:
      "M12 60c16-22 46-28 70-12l24-16v56L82 72C58 88 28 82 12 60z" +
      C(34, 56, 4),
    twin:
      C(38, 22, 10) +
      "M38 32v40M22 46h32M38 72l-12 34M38 72l12 34" +
      C(84, 22, 10) +
      "M84 32v40M68 46h32M84 72l-12 34M84 72l12 34M58 20h6M58 50h6M58 80h6",
    dna: "M40 10c0 30 40 30 40 50s-40 20-40 50M80 10c0 30-40 30-40 50s40 20 40 50M46 24h28M44 44h32M44 76h32M46 96h28",
    book:
      R(26, 18, 68, 88) +
      "M60 18v88M36 36h16M36 50h16M68 36h16M68 50h16M68 64h12",
    signal:
      "M60 104V52" +
      C(60, 46, 6) +
      "M44 30a22 22 0 0 0 0 30M76 30a22 22 0 0 1 0 30M32 18a38 38 0 0 0 0 54M88 18a38 38 0 0 1 0 54",
    mars:
      C(60, 60, 40) +
      "M28 46c10 4 22 0 32 6M42 82c10-6 26-4 38 2" +
      C(78, 38, 6),
    flask: "M46 12h28M52 12v36L22 104h76L68 48V12M36 80h48",
    greenhouse:
      "M12 98h96M18 98V58l42-30 42 30v40M40 98V80M60 98V70M80 98V80M40 80c-6 0-10-4-10-10 6 0 10 4 10 10zM60 70c6 0 10-4 10-10-6 0-10 4-10 10z",
  };
  const EX = [
    {
      y: 2026,
      c: "#ffb86b",
      g: "agent",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "Les agents prennent le relais",
        "Les assistants IA ne se contentent plus de répondre : ils agissent, planifient et terminent des tâches entières.",
      ],
      en: [ // Version anglaise
        "Agents take over the busywork",
        "AI assistants stop just answering: they act, plan and finish whole tasks.",
      ],
      items: [
          /*
          * Les informations complémentaires (les cartes sous le big titre),
          */
        {
          g: "agent",
          fr: [ // Version française
            "Agents autonomes",
            "Ils réservent, codent, comparent et relancent vos dossiers pendant des jours, en ne demandant votre avis qu’aux moments clés.",
          ],
          en: [ // Version anglaise
            "Autonomous agents",
            "They book, code, compare and follow up for days, checking in only at the moments that matter.",
          ],
        },
        {
          g: "glasses",
          fr: [ // Version française
            "Lunettes augmentées",
            "Des montures légères affichent traduction, itinéraire et notes directement dans le champ de vision.",
          ],
          en: [ // Version anglaise
            "Augmented glasses",
            "Lightweight frames show translation, directions and notes right in your field of view.",
          ],
        },
        {
          g: "battery",
          fr: [ // Version française
            "Stockage sodium-ion",
            "Des batteries sans lithium, moins chères, stabilisent les réseaux solaires et éoliens.",
          ],
          en: [ // Version anglaise
            "Sodium-ion storage",
            "Cheaper, lithium-free batteries steady solar and wind grids.",
          ],
        },
      ],
    },
    {
      y: 2028,
      c: "#7ee0c3",
      g: "robot",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "Le robot quitte l’usine",
        "Les humanoïdes apprennent les gestes du quotidien en observant les humains.",
      ],
      en: [ // Version anglaise
        "Robots leave the factory",
        "Humanoids learn everyday skills by watching people.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "robot",
          fr: [ // Version française
            "Humanoïde domestique",
            "Il plie le linge, range la vaisselle et apprend une nouvelle tâche après quelques démonstrations.",
          ],
          en: [ // Version anglaise
            "Household humanoid",
            "It folds laundry, clears dishes and learns a new chore from a few demonstrations.",
          ],
        },
        {
          g: "exo",
          fr: [ // Version française
            "Exosquelettes de soin",
            "Des combinaisons souples redonnent de la force aux soignants et aux personnes âgées.",
          ],
          en: [ // Version anglaise
            "Care exoskeletons",
            "Soft suits give strength back to caregivers and older people.",
          ],
        },
        {
          g: "farm",
          fr: [ // Version française
            "Fermes verticales autonomes",
            "Des tours cultivées par des robots produisent des légumes au cœur des villes.",
          ],
          en: [ // Version anglaise
            "Autonomous vertical farms",
            "Robot-tended towers grow vegetables in the middle of cities.",
          ],
        },
      ],
    },
    {
      y: 2030,
      c: "#c9a0ff",
      g: "brain",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "Penser, c’est cliquer",
        "Les interfaces cerveau-machine sortent des laboratoires et redonnent la parole aux patients.",
      ],
      en: [ // Version anglaise
        "Think to click",
        "Brain–computer interfaces leave the lab and give patients their voice back.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "brain",
          fr: [ // Version française
            "Implant de la parole",
            "Un implant traduit l’intention de parler en voix de synthèse pour les patients paralysés.",
          ],
          en: [ // Version anglaise
            "Speech implant",
            "An implant turns the intention to speak into a synthetic voice for paralysed patients.",
          ],
        },
        {
          g: "wave",
          fr: [ // Version française
            "Casque non invasif",
            "Un bandeau lit l’attention et la fatigue pour adapter l’écran et la lumière.",
          ],
          en: [ // Version anglaise
            "Non-invasive headset",
            "A headband reads focus and fatigue to adapt screens and lighting.",
          ],
        },
        {
          g: "translate",
          fr: [ // Version française
            "Traduction universelle",
            "Des oreillettes traduisent une conversation en temps réel, avec la voix de chacun.",
          ],
          en: [ // Version anglaise
            "Universal translation",
            "Earbuds translate a conversation live, in each speaker’s own voice.",
          ],
        },
      ],
    },
    {
      y: 2031,
      c: "#5ec8ff",
      g: "drop",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "L’eau pour tous",
        "Le dessalement solaire à bas coût apporte l’eau potable aux régions les plus arides.",
      ],
      en: [ // Version anglaise
        "Water for everyone",
        "Low-cost solar desalination brings drinking water to the driest regions.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "drop",
          fr: [ // Version française
            "Dessalement solaire",
            "Des membranes alimentées par le soleil rendent l’eau de mer potable pour quelques centimes.",
          ],
          en: [ // Version anglaise
            "Solar desalination",
            "Sun-powered membranes make seawater drinkable for a few cents.",
          ],
        },
        {
          g: "cloud",
          fr: [ // Version française
            "Capteurs de brume",
            "Des filets intelligents récoltent l’humidité de l’air le long des déserts côtiers.",
          ],
          en: [ // Version anglaise
            "Fog harvesters",
            "Smart nets pull moisture from the air along desert coasts.",
          ],
        },
        {
          g: "farm",
          fr: [ // Version française
            "Irrigation de précision",
            "Des capteurs dans le sol divisent par deux l’eau utilisée par l’agriculture.",
          ],
          en: [ // Version anglaise
            "Precision irrigation",
            "Soil sensors halve the water used by farming.",
          ],
        },
      ],
    },
    {
      y: 2033,
      c: "#6be4ff",
      g: "qubit",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "L’avantage quantique",
        "Un ordinateur quantique corrigé résout un problème de chimie hors de portée des supercalculateurs.",
      ],
      en: [ // Version anglaise
        "Quantum advantage",
        "An error-corrected quantum computer solves a chemistry problem no supercomputer can.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "qubit",
          fr: [ // Version française
            "Qubits logiques",
            "Des milliers de qubits physiques forment enfin des qubits logiques fiables.",
          ],
          en: [ // Version anglaise
            "Logical qubits",
            "Thousands of physical qubits finally form reliable logical qubits.",
          ],
        },
        {
          g: "molecule",
          fr: [ // Version française
            "Le catalyseur parfait",
            "Une molécule simulée rend la fabrication d’engrais bien moins gourmande en énergie.",
          ],
          en: [ // Version anglaise
            "The perfect catalyst",
            "A simulated molecule makes fertiliser production far less energy-hungry.",
          ],
        },
        {
          g: "lock",
          fr: [ // Version française
            "Cryptographie post-quantique",
            "Banques, messageries et États ont migré vers des chiffrements résistants au quantique.",
          ],
          en: [ // Version anglaise
            "Post-quantum cryptography",
            "Banks, messaging apps and governments have moved to quantum-safe encryption.",
          ],
        },
      ],
    },
    {
      y: 2035,
      c: "#ffd36b",
      g: "fusion",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "Une étoile sur le réseau",
        "Une centrale pilote à fusion injecte pour la première fois de l’électricité sur le réseau.",
      ],
      en: [ // Version anglaise
        "A star on the grid",
        "A pilot fusion plant feeds electricity into the grid for the first time.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "fusion",
          fr: [ // Version française
            "Centrale pilote",
            "Un plasma à plus de 100 millions de degrés, confiné pendant des heures.",
          ],
          en: [ // Version anglaise
            "Pilot plant",
            "A plasma above 100 million degrees, held for hours.",
          ],
        },
        {
          g: "magnet",
          fr: [ // Version française
            "Supraconducteurs chauds",
            "Des aimants plus compacts rendent les réacteurs plus petits et moins chers.",
          ],
          en: [ // Version anglaise
            "Warm superconductors",
            "More compact magnets make reactors smaller and cheaper.",
          ],
        },
        {
          g: "grid",
          fr: [ // Version française
            "Réseau bas carbone",
            "Plusieurs pays produisent toute leur électricité sans émissions fossiles.",
          ],
          en: [ // Version anglaise
            "Low-carbon grid",
            "Several countries generate all their power without fossil emissions.",
          ],
        },
      ],
    },
    {
      y: 2036,
      c: "#ff7a8a",
      g: "syringe",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "La fin du paludisme",
        "Vaccins, prévention et surveillance par satellite éliminent le paludisme de régions entières.",
      ],
      en: [ // Version anglaise
        "The end of malaria",
        "Vaccines, prevention and satellite tracking wipe out malaria across whole regions.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "syringe",
          fr: [ // Version française
            "Vaccin nouvelle génération",
            "Une seule dose protège les enfants pendant des années.",
          ],
          en: [ // Version anglaise
            "Next-generation vaccine",
            "A single dose protects children for years.",
          ],
        },
        {
          g: "sat",
          fr: [ // Version française
            "Alerte par satellite",
            "Les zones à risque sont repérées avant même l’arrivée des moustiques.",
          ],
          en: [ // Version anglaise
            "Satellite early warning",
            "Risk zones are spotted before the mosquitoes even arrive.",
          ],
        },
        {
          g: "heart",
          fr: [ // Version française
            "Soins de proximité",
            "Des agents de santé équipés de diagnostics de poche dans chaque village.",
          ],
          en: [ // Version anglaise
            "Community care",
            "Health workers with pocket diagnostics in every village.",
          ],
        },
      ],
    },
    {
      y: 2038,
      c: "#9fb4ff",
      g: "dome",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "Habiter la Lune",
        "Une base permanente et internationale s’installe près du pôle Sud lunaire.",
      ],
      en: [ // Version anglaise
        "Living on the Moon",
        "A permanent international base opens near the lunar south pole.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "dome",
          fr: [ // Version française
            "Base polaire",
            "Des modules enterrés sous le régolithe protègent l’équipage des radiations.",
          ],
          en: [ // Version anglaise
            "Polar base",
            "Modules buried under regolith shield the crew from radiation.",
          ],
        },
        {
          g: "drop",
          fr: [ // Version française
            "Eau de glace",
            "La glace des cratères fournit eau potable, oxygène et carburant.",
          ],
          en: [ // Version anglaise
            "Ice into water",
            "Crater ice provides drinking water, oxygen and fuel.",
          ],
        },
        {
          g: "dish",
          fr: [ // Version française
            "Télescope de la face cachée",
            "Une antenne radio géante écoute l’univers, à l’abri du bruit terrestre.",
          ],
          en: [ // Version anglaise
            "Far-side telescope",
            "A giant radio dish listens to the universe, shielded from Earth’s noise.",
          ],
        },
      ],
    },
    {
      y: 2040,
      c: "#7cf29a",
      g: "tree",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "Le grand virage",
        "Les émissions mondiales reculent enfin chaque année, et les forêts regagnent du terrain.",
      ],
      en: [ // Version anglaise
        "The great turn",
        "Global emissions finally fall every year, and forests win back ground.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "tree",
          fr: [ // Version française
            "Reforestation par drones",
            "Des drones replantent des millions d’arbres sur les terres brûlées.",
          ],
          en: [ // Version anglaise
            "Drone reforestation",
            "Drones replant millions of trees on burnt land.",
          ],
        },
        {
          g: "fish",
          fr: [ // Version française
            "Océans protégés",
            "Un tiers des océans devient réserve ; les populations de poissons remontent.",
          ],
          en: [ // Version anglaise
            "Protected oceans",
            "A third of the oceans become reserves; fish populations recover.",
          ],
        },
        {
          g: "city",
          fr: [ // Version française
            "Villes à carbone négatif",
            "Béton et façades captent plus de CO₂ que la ville n’en émet.",
          ],
          en: [ // Version anglaise
            "Carbon-negative cities",
            "Concrete and façades absorb more CO₂ than the city emits.",
          ],
        },
      ],
    },
    {
      y: 2042,
      c: "#ff9de2",
      g: "twin",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "Le corps jumeau",
        "Chaque patient possède un double numérique pour tester un traitement avant de le prendre.",
      ],
      en: [ // Version anglaise
        "The twin body",
        "Every patient has a digital double to test a treatment before taking it.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "twin",
          fr: [ // Version française
            "Jumeau numérique",
            "Un modèle de vos organes prédit l’effet d’un médicament sur vous, pas sur la moyenne.",
          ],
          en: [ // Version anglaise
            "Digital twin",
            "A model of your organs predicts how a drug affects you, not the average patient.",
          ],
        },
        {
          g: "dna",
          fr: [ // Version française
            "Vaccins anticancer sur mesure",
            "Un vaccin conçu à partir de la tumeur de chaque patient, produit en quelques jours.",
          ],
          en: [ // Version anglaise
            "Personal cancer vaccines",
            "A vaccine designed from each patient’s tumour, made in days.",
          ],
        },
        {
          g: "heart",
          fr: [ // Version française
            "Organes imprimés",
            "Les premiers tissus imprimés en 3D remplacent des greffes en attente.",
          ],
          en: [ // Version anglaise
            "Printed organs",
            "The first 3D-printed tissues replace transplants on waiting lists.",
          ],
        },
      ],
    },
    {
      y: 2044,
      c: "#ffcf5e",
      g: "book",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "Un tuteur pour chaque enfant",
        "Chaque élève dispose d’un tuteur IA qui s’adapte à son rythme, dans sa langue.",
      ],
      en: [ // Version anglaise
        "A tutor for every child",
        "Every pupil has an AI tutor that adapts to their pace, in their own language.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "book",
          fr: [ // Version française
            "Tuteur personnel",
            "Il explique autrement quand on bloque, sans jamais se lasser, et laisse l’enseignant guider la classe.",
          ],
          en: [ // Version anglaise
            "Personal tutor",
            "It explains differently when you’re stuck, never tires, and leaves the teacher free to guide the class.",
          ],
        },
        {
          g: "translate",
          fr: [ // Version française
            "Savoir sans frontières",
            "Les cours des universités sont traduits en direct dans des centaines de langues.",
          ],
          en: [ // Version anglaise
            "Knowledge without borders",
            "University courses are translated live into hundreds of languages.",
          ],
        },
        {
          g: "signal",
          fr: [ // Version française
            "Internet partout",
            "Des constellations de satellites relient les dernières écoles isolées.",
          ],
          en: [ // Version anglaise
            "Internet everywhere",
            "Satellite constellations connect the last isolated schools.",
          ],
        },
      ],
    },
    {
      y: 2046,
      c: "#ff8a6b",
      g: "mars",

      /*
      * Description de "l'evenement" principal
      */

      fr: [ // Version française
        "Premiers pas sur Mars",
        "Un équipage humain se pose sur Mars, sous les yeux de toute la planète.",
      ],
      en: [ // Version anglaise
        "First steps on Mars",
        "A human crew lands on Mars, watched by the whole planet.",
      ],
      items: [

        /*
        * Les informations complémentaires (les cartes sous le big titre),
        */

        {
          g: "mars",
          fr: [ // Version française
            "Équipage martien",
            "Quatre astronautes de quatre pays vivent un an et demi à la surface avant la fenêtre de retour.",
          ],
          en: [ // Version anglaise
            "Martian crew",
            "Four astronauts from four countries spend a year and a half on the surface before the return window.",
          ],
        },
        {
          g: "flask",
          fr: [ // Version française
            "Carburant local",
            "Le CO₂ de l’atmosphère et la glace du sol produisent le carburant du retour.",
          ],
          en: [ // Version anglaise
            "Local fuel",
            "Atmospheric CO₂ and ground ice are turned into the fuel to fly home.",
          ],
        },
        {
          g: "greenhouse",
          fr: [ // Version française
            "Serre martienne",
            "Les premières salades cultivées sur une autre planète.",
          ],
          en: [ // Version anglaise
            "Martian greenhouse",
            "The first salads grown on another planet.",
          ],
        },
      ],
    },
  ];
  const T = {
    fr: {
      brand: "Musée des réussites · 2026 → 2046",
      sub: "Musée des réussites de l’humanité · 2026 → 2046",
      story: "Vous revenez de 2046. Pendant quelques minutes, vous avez vu ce que l’humanité allait réussir. Vos souvenirs s’effacent déjà : venez les voir avant qu’il ne soit trop tard.",
      go: "Entrer au musée",
      hintK: "Faites défiler ou <kbd>W</kbd> <kbd>S</kbd> pour avancer · cliquez un tableau pour entrer",
      hintT: "Glissez pour avancer · touchez un tableau",
      tour: "Visite guidée",
      tourStop: "Arrêter",
      plain: "Version texte",
      closePlain: "Retour au musée ✕",
      enter: "Entrer dans la salle",
      close: "Retour au hall ✕",
      prevC: "← Précédent",
      nextC: "Suivant →",
      prevY: "Salle précédente",
      nextY: "Salle suivante",
      note: "Souvenirs du futur : tous ces événements sont imaginés.",
      room: "Salle",
      works: "œuvres",
      sign: "MUSÉE DES RÉUSSITES DE L’HUMANITÉ  ·  2026 → 2046",
      endT: "Retour en 2026",
      endS: "Vos souvenirs s’effacent… À vous de construire cet avenir.",
      back: "Recommencer la visite",
      loading: "Allumage des salles…",
      nogl: "La 3D n’est pas disponible sur cet appareil : ouvrez la version texte.",
      mascotName: "Lueur",
      mascotRegion: "Compagnon du musée",
      mascotKind: "Veilleuse des archives",
      mascotSettings: "Réglages",
      mascotExpand: "Développer Lueur",
      mascotCollapse: "Réduire Lueur",
      mascotLevelLabel: "Fréquence des conseils",
      mascotLevel0: "À la demande",
      mascotLevel1: "Équilibrée",
      mascotLevel2: "Guidage",
      mascotMute: "Me laisser en veille",
      mascotUnmute: "Réactiver les conseils",
      mascotAsk: "Demander un conseil",
      mascotManual: "Je reste en veille. Ouvrez les réglages pour choisir mes interventions, ou demandez-moi un conseil quand vous le souhaitez.",
      mascotWelcome: "Je suis Lueur, la veilleuse des archives. Faites défiler ou utilisez W/S pour avancer. E ouvre la salle devant vous.",
      mascotWelcomeAction: "Lancer la visite guidée",
      mascotRoom: "Salle {year} — « {title} ». Appuyez sur E ou choisissez « Entrer dans la salle » pour découvrir les œuvres.",
      mascotRoomAction: "Ouvrir cette salle",
      mascotArchive: "Les œuvres se parcourent horizontalement. Utilisez ←/→ ou les boutons Précédent et Suivant; Échap vous ramène au hall.",
      mascotArchiveAction: "Voir la carte suivante",
      mascotIdle: "Une pause ? Je peux vous faire découvrir les salles une par une avec la visite guidée.",
      mascotIdleAction: "Lancer la visite guidée",
      mascotEnd: "Vous avez terminé le parcours et retrouvé 2026. Revenir à l’entrée permet de refaire la visite.",
      mascotEndAction: "Revenir à l’entrée",
    },
    en: {
      brand: "Museum of achievements · 2026 → 2046",
      sub: "Museum of humanity’s achievements · 2026 → 2046",
      story:
        "You’ve just come back from 2046. For a few minutes you saw what humanity would achieve. Your memories are already fading: come and see them before it’s too late.",
      go: "Enter the museum",
      hintK:
        "Scroll or <kbd>W</kbd> <kbd>S</kbd> to walk · click a painting to enter",
      hintT: "Swipe to walk · tap a painting",
      tour: "Guided tour",
      tourStop: "Stop",
      plain: "Text version",
      closePlain: "Back to the museum ✕",
      enter: "Enter the room",
      close: "Back to the hall ✕",
      prevC: "← Previous",
      nextC: "Next →",
      prevY: "Previous room",
      nextY: "Next room",
      note: "Memories of the future: every event here is imagined.",
      room: "Room",
      works: "works",
      sign: "MUSEUM OF HUMANITY’S ACHIEVEMENTS  ·  2026 → 2046",
      endT: "Back to 2026",
      endS: "Your memories are fading… Now go build this future.",
      back: "Start the visit again",
      loading: "Turning on the lights…",
      nogl: "3D isn’t available on this device: open the text version.",
      mascotName: "Lueur",
      mascotRegion: "Museum companion",
      mascotKind: "Archive nightlight",
      mascotSettings: "Settings",
      mascotExpand: "Expand Lueur",
      mascotCollapse: "Minimize Lueur",
      mascotLevelLabel: "Tip frequency",
      mascotLevel0: "On request",
      mascotLevel1: "Balanced",
      mascotLevel2: "Guided",
      mascotMute: "Keep me quiet",
      mascotUnmute: "Resume tips",
      mascotAsk: "Ask for a tip",
      mascotManual: "I’ll stay quiet. Open settings to choose how often I speak, or ask me for a tip whenever you like.",
      mascotWelcome: "I’m Lueur, your archive nightlight. Scroll or use W/S to walk. Press E to enter the room ahead.",
      mascotWelcomeAction: "Start the guided tour",
      mascotRoom: "Room {year} — “{title}”. Press E or choose “Enter the room” to explore its exhibits.",
      mascotRoomAction: "Open this room",
      mascotArchive: "Scroll the exhibits horizontally. Use ←/→ or the Previous and Next buttons; Escape takes you back to the hall.",
      mascotArchiveAction: "View the next card",
      mascotIdle: "Taking a pause? I can show you the rooms one by one with the guided tour.",
      mascotIdleAction: "Start the guided tour",
      mascotEnd: "You’ve finished the journey and returned to 2026. Head back to the entrance to explore again.",
      mascotEndAction: "Return to the entrance",
    },
  };
  let lang = "fr";
  try {
    lang = localStorage.getItem("chrono-lang") || "fr";
  } catch (e) {}
  const t = (k) => T[lang][k];
  EX.forEach((e) => {
    e.c2 = e.c + "99";
    e.c3 = e.c + "33";
  });
  const setC = (el, e) => {
    el.style.setProperty("--c", e.c);
    el.style.setProperty("--c2", e.c2);
    el.style.setProperty("--c3", e.c3);
  };
  const $ = (id) => document.getElementById(id);

  /* ---------- text version (works even without WebGL) ---------- */
  const plain = $("plain");
  function renderPlain() {
    $("plainList").innerHTML = EX.map(
      (e) =>
        `<article style="--c:${e.c}"><h3><span>${e.y}</span><em></em></h3><p></p><ul>${e.items.map(() => "<li><b></b><span></span></li>").join("")}</ul></article>`,
    ).join("");
    [...$("plainList").children].forEach((a, i) => {
      const e = EX[i];
      a.querySelector("em").textContent = e[lang][0];
      a.querySelector("p").textContent = e[lang][1];
      a.querySelector("em").style.fontStyle = "normal";
      [...a.querySelectorAll("li")].forEach((li, j) => {
        li.querySelector("b").textContent = e.items[j][lang][0];
        li.querySelector("span").textContent = e.items[j][lang][1];
      });
    });
  }
  function openPlain() {
    if (gl) {
      stopTour();
      paused = true;
    }
    renderPlain();
    document.documentElement.style.overflow = "hidden";
    gsap.to(plain, { autoAlpha: 1, duration: 0.3 });
    $("closePlain").focus({ preventScroll: true });
  }
  function closePlain() {
    const arcOpen = gl && isOpen;
    if (gl && !arcOpen && !$("intro")) paused = false;
    gsap.to(plain, {
      autoAlpha: 0,
      duration: 0.3,
      onComplete: () => {
        if (!arcOpen) document.documentElement.style.overflow = "";
      },
    });
  }
  $("plainBtn").addEventListener("click", openPlain);
  $("closePlain").addEventListener("click", closePlain);
  document
    .querySelectorAll("[data-t]")
    .forEach((el) => (el.innerHTML = t(el.dataset.t)));

  /* ---------- renderer ---------- */
  const cv = $("gl");
  let renderer = null,
    gl = true;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: cv,
      antialias: devicePixelRatio < 2,
      powerPreference: "high-performance",
    });
  } catch (e) {
    gl = false;
  }
  if (!gl) {
    status.textContent = t("nogl");
    $("go").disabled = false;
    $("go").onclick = () => {
      $("intro").remove();
      openPlain();
    };
    throw 0;
  }
  const touch = matchMedia("(pointer:coarse)").matches;
  let dpr = Math.min(devicePixelRatio, touch ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  const BG = 0x070a18;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 10, 50);
  const camera = new THREE.PerspectiveCamera(62, 1, 0.05, 260);
  camera.rotation.order = "YXZ";
  scene.add(new THREE.HemisphereLight(0x8fa0ff, 0x2a1d10, 1.6));
  const sun = new THREE.DirectionalLight(0xffe2b8, 1.4);
  sun.position.set(3, 8, 6);
  scene.add(sun);
  const porch = new THREE.PointLight(0xffc98a, 60, 22, 1.6);
  porch.position.set(0, 1.2, 3.5);
  scene.add(porch);

  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy()),
    allTex = [];
  function ctex(w, h, draw, rep) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    if (draw) draw(c.getContext("2d"), w, h);
    const tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = aniso;
    if (rep) {
      tx.wrapS = tx.wrapT = THREE.RepeatWrapping;
      tx.repeat.set(rep[0], rep[1]);
    }
    tx.userData.c = c;
    allTex.push(tx);
    return tx;
  }
  const redraw = (tx, draw) => {
    const c = tx.userData.c,
      x = c.getContext("2d");
    x.clearRect(0, 0, c.width, c.height);
    draw(x, c.width, c.height);
    tx.needsUpdate = true;
  };
  const add = (geo, mat, x = 0, y = 0, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    scene.add(m);
    return m;
  };
  const glowMat = (tx, color, op) =>
    new THREE.MeshBasicMaterial({
      map: tx,
      color,
      transparent: true,
      opacity: op,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });

  /* ---------- dimensions (metres) ---------- */
  const N = EX.length,
    SP = 8,
    HW = 4,
    HH = 6,
    L = 4 + N * SP + 12,
    EYE = 1.7;
  const E0 = innerWidth / innerHeight < 0.8 ? 20 : 13,
    E1 = -L + 7,
    STAND = 6; // portrait phones start further back to see the whole façade
  const frameZ = (i) => -(SP * 1.5 + i * SP); // centred between two pillars (pillars stand every SP metres)
  const sideOf = (i) => (i % 2 ? 1 : -1);

  /* ---------- textures ---------- */
  const radial = ctex(128, 128, (x, w, h) => {
    const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "#fff");
    g.addColorStop(0.35, "rgba(255,255,255,.35)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
  });
  const wallTx = ctex(
    1024,
    768,
    (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#161c3a");
      g.addColorStop(0.8, "#0e1226");
      g.addColorStop(1, "#0a0d1c");
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
      const wy = h * (1 - 1.1 / 6);
      x.fillStyle = "#090b18";
      x.fillRect(0, wy, w, h - wy);
      x.fillStyle = "#b48d5599";
      x.fillRect(0, wy - 2, w, 3);
      x.fillStyle = "#d9b47a66";
      x.fillRect(0, h - 10, w, 3);
      x.fillStyle = "#d9b47a33";
      x.fillRect(0, 14, w, 2);
      x.fillStyle = "rgba(255,255,255,.035)";
      for (let i = 0; i < 4; i++) x.fillRect((i * w) / 4, 18, 2, wy - 20);
      for (let i = 0; i < 4; i++)
        x.fillRect((i * w) / 4 + w / 8, wy + 8, 1, h - wy - 22);
    },
    [L / SP, 1],
  );
  const floorTx = ctex(
    512,
    512,
    (x, w, h) => {
      const g = x.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, "#05060c");
      g.addColorStop(0.5, "#151a30");
      g.addColorStop(1, "#05060c");
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
      x.fillStyle = "rgba(255,255,255,.045)";
      for (let i = 0; i < 4; i++) {
        x.fillRect((i * w) / 4, 0, 2, h);
        x.fillRect(0, (i * h) / 4, w, 2);
      }
      const r0 = w * (0.5 - 0.7 / 8),
        r1 = w * (0.5 + 0.7 / 8);
      x.fillStyle = "rgba(217,180,122,.07)";
      x.fillRect(r0, 0, r1 - r0, h);
      x.fillStyle = "rgba(217,180,122,.45)";
      x.fillRect(r0, 0, 2, h);
      x.fillRect(r1 - 2, 0, 2, h);
      const cg = x.createLinearGradient(w / 2 - 14, 0, w / 2 + 14, 0);
      cg.addColorStop(0, "rgba(255,230,190,0)");
      cg.addColorStop(0.5, "rgba(255,230,190,.25)");
      cg.addColorStop(1, "rgba(255,230,190,0)");
      x.fillStyle = cg;
      x.fillRect(w / 2 - 14, 0, 28, h);
    },
    [1, L / SP],
  );
  const groundTx = ctex(
    128,
    128,
    (x, w, h) => {
      x.fillStyle = "#0d0e1a";
      x.fillRect(0, 0, w, h);
      x.fillStyle = "rgba(255,255,255,.06)";
      x.fillRect(0, 0, w, 2);
      x.fillRect(0, 0, 2, h);
    },
    [60, 30],
  );
  const stoneTx = ctex(
    512,
    512,
    (x, w, h) => {
      x.fillStyle = "#211f29";
      x.fillRect(0, 0, w, h);
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 4; j++) {
          x.fillStyle = `rgba(255,255,255,${0.012 + ((i * 3 + j) % 3) * 0.01})`;
          x.fillRect((i * w) / 2 + 4, (j * h) / 4 + 4, w / 2 - 8, h / 4 - 8);
        }
    },
    [0.25, 0.25],
  );
  const leafTx = ctex(
    256,
    832,
    (x, w, h) => {
      const g = x.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, "#3b2c1d");
      g.addColorStop(0.5, "#4b3923");
      g.addColorStop(1, "#2b2015");
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
      x.strokeStyle = "#c9a46a";
      x.lineWidth = 4;
      x.strokeRect(22, h * 0.35, w - 44, h * 0.6);
      x.strokeStyle = "#c9a46a66";
      x.lineWidth = 2;
      for (let y = h * 0.4; y < h * 0.93; y += 34) {
        x.beginPath();
        x.moveTo(36, y);
        x.lineTo(w - 36, y);
        x.stroke();
      }
      x.fillStyle = "#f2d59c";
      x.fillRect(w * 0.86, h * (1 - 1.6 / 5.2), 10, h * 0.12);
    },
    [1 / 1.6, 1 / 5.2],
  );

  /* ---------- canvas painting of each exhibit (drawn once per language) ---------- */
  function wrap(x, text, max) {
    const out = [];
    let line = "";
    for (const w of text.split(" ")) {
      const s = line ? line + " " + w : w;
      if (x.measureText(s).width > max && line) {
        out.push(line);
        line = w;
      } else line = s;
    }
    if (line) out.push(line);
    return out;
  }
  const drawPainting = (e) => (x, w, h) => {
    x.fillStyle = "#070912";
    x.fillRect(0, 0, w, h);
    const g = x.createRadialGradient(
      w / 2,
      h * 0.42,
      0,
      w / 2,
      h * 0.42,
      w * 0.8,
    );
    g.addColorStop(0, e.c + "55");
    g.addColorStop(1, "#070912");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    x.fillStyle = "rgba(255,255,255,.04)";
    for (let i = 0; i < w; i += 48) x.fillRect(i, 0, 1, h);
    for (let j = 0; j < h; j += 48) x.fillRect(0, j, w, 1);
    x.textAlign = "center";
    x.fillStyle = e.c;
    x.shadowColor = e.c;
    x.shadowBlur = 22;
    x.font = '700 180px "Space Grotesk", Inter, sans-serif';
    x.fillText(e.y, w / 2, 212);
    x.save();
    x.translate(w / 2 - 140, 268);
    x.scale(280 / 120, 280 / 120);
    x.lineWidth = 3.2;
    x.lineCap = x.lineJoin = "round";
    x.strokeStyle = e.c;
    x.shadowBlur = 12;
    x.stroke(new Path2D(G[e.g]));
    x.restore();
    x.shadowBlur = 0;
    x.fillStyle = "#fff";
    x.font = "800 52px Inter, sans-serif";
    wrap(x, e[lang][0], 660)
      .slice(0, 2)
      .forEach((l, i) => x.fillText(l, w / 2, 660 + i * 62));
    x.fillStyle = "rgba(0,0,0,.5)";
    x.fillRect(0, h - 84, w, 84);
    x.fillStyle = "#d9b47a77";
    x.fillRect(0, h - 84, w, 2);
    x.fillStyle = "#e9dcc2";
    x.font = "500 30px Inter, sans-serif";
    x.fillText(
      `${t("room")} ${e.y}  ·  ${e.items.length} ${t("works")}`,
      w / 2,
      h - 32,
    );
  };
  const drawSign = (x, w, h) => {
    x.textAlign = "center";
    x.shadowColor = "#d9b47a";
    x.shadowBlur = 36;
    x.fillStyle = "#f6e6c6";
    x.font = '700 250px "Space Grotesk", Inter, sans-serif';
    x.fillText("C H R O N O", w / 2, 250);
    x.shadowBlur = 8;
    x.fillStyle = "#d6bd92";
    x.font = "500 58px Inter, sans-serif";
    x.fillText(t("sign"), w / 2, 370);
  };
  const drawEnd = (x, w, h) => {
    const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.6);
    g.addColorStop(0, "#24306e");
    g.addColorStop(0.5, "#111840");
    g.addColorStop(1, "#0b0e1d");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    x.textAlign = "center";
    x.fillStyle = "#9fb4ff";
    x.shadowColor = "#6f8cff";
    x.shadowBlur = 24;
    x.font = '300 70px "Space Grotesk", Inter, sans-serif';
    x.fillText("2046 → 2026", w / 2, 110);
    x.fillStyle = "#fff";
    x.font = "800 84px Inter, sans-serif";
    x.fillText(t("endT"), w / 2, 640);
    x.shadowBlur = 0;
    x.fillStyle = "#c7d1ff";
    x.font = "500 34px Inter, sans-serif";
    wrap(x, t("endS"), 820).forEach((l, i) =>
      x.fillText(l, w / 2, 692 + i * 42),
    );
  };

  /* ---------- outside ---------- */
  add(
    new THREE.PlaneGeometry(240, 120),
    new THREE.MeshBasicMaterial({ map: groundTx }),
    0,
    -0.01,
    60,
  ).rotation.x = -Math.PI / 2;
  {
    const n = 1400,
      p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2,
        el = 0.08 + Math.random() * 1.3;
      p.set(
        [
          Math.cos(a) * Math.cos(el) * 170,
          Math.sin(el) * 170,
          Math.sin(a) * Math.cos(el) * 170,
        ],
        i * 3,
      );
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    scene.add(
      new THREE.Points(
        g,
        new THREE.PointsMaterial({
          color: 0xffffff,
          size: 1.6,
          sizeAttenuation: false,
          fog: false,
          transparent: true,
          opacity: 0.75,
        }),
      ),
    );
  }
  const DW = 1.6,
    DH = 3.6;
  {
    const s = new THREE.Shape();
    s.moveTo(-22, 0);
    s.lineTo(-DW, 0);
    s.lineTo(-DW, DH);
    s.absarc(0, DH, DW, Math.PI, 0, true);
    s.lineTo(DW, 0);
    s.lineTo(22, 0);
    s.lineTo(22, 15);
    s.lineTo(-22, 15);
    s.closePath();
    add(
      new THREE.ShapeGeometry(s, 32),
      new THREE.MeshLambertMaterial({ map: stoneTx }),
    );
    const gold = new THREE.MeshBasicMaterial({ color: 0xf2d29a });
    add(
      new THREE.TorusGeometry(DW + 0.1, 0.07, 8, 48, Math.PI),
      gold,
      0,
      DH,
      0.06,
    );
    add(new THREE.BoxGeometry(0.14, DH, 0.14), gold, -DW - 0.1, DH / 2, 0.06);
    add(new THREE.BoxGeometry(0.14, DH, 0.14), gold, DW + 0.1, DH / 2, 0.06);
    add(new THREE.BoxGeometry(44, 0.08, 0.08), gold, 0, 6.9, 0.06);
  }
  const signTx = ctex(2048, 420);
  add(
    new THREE.PlaneGeometry(14, (14 * 420) / 2048),
    new THREE.MeshBasicMaterial({ map: signTx, transparent: true }),
    0,
    8.4,
    0.08,
  );
  const leaves = [1, -1].map((dir) => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(dir * DW, 0);
    s.lineTo(dir * DW, DH + DW);
    s.absarc(dir * DW, DH, DW, Math.PI / 2, dir > 0 ? Math.PI : 0, dir < 0);
    s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, {
      depth: 0.08,
      bevelEnabled: false,
    });
    geo.translate(0, 0, -0.04);
    const pivot = new THREE.Group();
    pivot.position.set(-dir * DW, 0, 0);
    pivot.add(
      new THREE.Mesh(
        geo,
        new THREE.MeshLambertMaterial({ map: leafTx, color: 0xffe2c0 }),
      ),
    );
    scene.add(pivot);
    return { pivot, dir };
  });

  /* ---------- hall ---------- */
  const wallMat = new THREE.MeshBasicMaterial({ map: wallTx });
  add(new THREE.PlaneGeometry(L, HH), wallMat, -HW, HH / 2, -L / 2).rotation.y =
    Math.PI / 2;
  add(new THREE.PlaneGeometry(L, HH), wallMat, HW, HH / 2, -L / 2).rotation.y =
    -Math.PI / 2;
  add(
    new THREE.PlaneGeometry(HW * 2, L),
    new THREE.MeshBasicMaterial({ map: floorTx }),
    0,
    0,
    -L / 2,
  ).rotation.x = -Math.PI / 2;
  add(
    new THREE.PlaneGeometry(HW * 2, L),
    new THREE.MeshBasicMaterial({ color: 0x06070e }),
    0,
    HH,
    -L / 2,
  ).rotation.x = Math.PI / 2;
  function instanced(geo, mat, pts) {
    const m = new THREE.InstancedMesh(geo, mat, pts.length),
      o = new THREE.Object3D();
    pts.forEach((p, i) => {
      o.position.set(...p);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    scene.add(m);
    return m;
  }
  const bays = [...Array(L / SP).keys()].map((k) => k + 1); // the first bay sits behind the façade
  instanced(
    new THREE.BoxGeometry(0.5, HH, 0.5),
    new THREE.MeshLambertMaterial({ color: 0x2a2f4a }),
    bays.flatMap((k) => [
      [-HW + 0.2, HH / 2, -k * SP],
      [HW - 0.2, HH / 2, -k * SP],
    ]),
  );
  instanced(
    new THREE.BoxGeometry(0.04, HH - 0.4, 0.04),
    new THREE.MeshBasicMaterial({ color: 0xc9a46a }),
    bays.flatMap((k) => [
      [-HW + 0.46, HH / 2, -k * SP + 0.26],
      [HW - 0.46, HH / 2, -k * SP + 0.26],
    ]),
  );
  instanced(
    new THREE.BoxGeometry(HW * 2, 0.35, 0.4),
    new THREE.MeshLambertMaterial({ color: 0x1d2238 }),
    bays.map((k) => [0, HH - 0.18, -k * SP]),
  );
  instanced(
    new THREE.BoxGeometry(0.18, 0.04, 3),
    new THREE.MeshBasicMaterial({ color: 0xfff0d2 }),
    bays.map((k) => [0, HH - 0.03, -k * SP + SP / 2]),
  );

  const fades = []; // additive glows, faded by distance each frame
  const boxGeo = new THREE.BoxGeometry(2.55, 3.15, 0.1),
    boxMat = new THREE.MeshLambertMaterial({
      color: 0xc29a5e,
      emissive: 0x2a1c0a,
    });
  const paintGeo = new THREE.PlaneGeometry(2.25, 2.8),
    glowGeo = new THREE.PlaneGeometry(5.5, 5.5),
    poolGeo = new THREE.PlaneGeometry(3.2, 2.4);
  const frames = EX.map((e, i) => {
    const s = sideOf(i),
      z = frameZ(i),
      col = new THREE.Color(e.c);
    const grp = new THREE.Group();
    grp.position.set(s * (HW - 0.06), 2.55, z);
    grp.rotation.y = (-s * Math.PI) / 2;
    scene.add(grp);
    const box = new THREE.Mesh(boxGeo, boxMat);
    const tx = ctex(768, 960);
    const paint = new THREE.Mesh(
      paintGeo,
      new THREE.MeshBasicMaterial({ map: tx }),
    );
    paint.position.z = 0.052;
    const glow = new THREE.Mesh(glowGeo, glowMat(radial, col, 0.5));
    glow.position.z = -0.02;
    grp.add(glow, box, paint);
    const pool = add(
      poolGeo,
      glowMat(radial, col, 0.35),
      s * (HW - 1.1),
      0.01,
      z,
    );
    pool.rotation.x = -Math.PI / 2;
    box.userData.i = paint.userData.i = i;
    fades.push({ m: glow, z, base: 0.5, i }, { m: pool, z, base: 0.35 });
    return { box, paint, tx };
  });
  const endTx = ctex(1024, 768);
  add(
    new THREE.PlaneGeometry(HW * 2, HH),
    new THREE.MeshBasicMaterial({ map: endTx }),
    0,
    HH / 2,
    -L + 0.02,
  );
  const portal = add(
    new THREE.TorusGeometry(1.25, 0.045, 8, 72),
    new THREE.MeshBasicMaterial({ color: 0xb8c8ff }),
    0,
    3.05,
    -L + 0.4,
  );
  const portalIn = add(
    new THREE.PlaneGeometry(3.4, 3.4),
    glowMat(radial, 0x6f8cff, 0.8),
    0,
    3.05,
    -L + 0.3,
  );
  const dust = (() => {
    const n = 450,
      p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++)
      p.set(
        [
          (Math.random() - 0.5) * 7.4,
          Math.random() * 5.6 + 0.2,
          -Math.random() * L,
        ],
        i * 3,
      );
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    const pts = new THREE.Points(
      g,
      new THREE.PointsMaterial({
        map: radial,
        color: 0xffe7c2,
        size: 0.05,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      }),
    );
    scene.add(pts);
    return pts;
  })();

  /* ---------- UI ---------- */
  const tl = $("tl"),
    hud = $("hud"),
    hint = $("hint"),
    bar = $("bar"),
    arc = $("arc"),
    cards = $("cards"),
    tourBtn = $("tour");
  tl.innerHTML = EX.map(
    (e, i) =>
      `<button data-i="${i}" style="--c:${e.c}" aria-label="${e.y}"><span class="num">${e.y}</span><i></i></button>`,
  ).join("");
  const tlBtns = [...tl.children];
  function applyLang() {
    document.documentElement.lang = lang;
    document
      .querySelectorAll("[data-t]")
      .forEach((el) => (el.innerHTML = t(el.dataset.t)));
    document
      .querySelectorAll("#lang button")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === lang));
    updateMascotControls();
    if (mascotContext) renderMascot(mascotContext);
    setTourLabel();
    $("enter").textContent = t("enter");
    frames.forEach((f, i) => redraw(f.tx, drawPainting(EX[i])));
    redraw(signTx, drawSign);
    redraw(endTx, drawEnd);
    hudI = -2;
    if (isOpen) fill(focus.i, false);
    if (plain.style.visibility === "visible") renderPlain();
  }
  $("lang").addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (!b || b.dataset.l === lang) return;
    lang = b.dataset.l;
    try {
      localStorage.setItem("chrono-lang", lang);
    } catch (e) {}
    applyLang();
    if (paused && !isOpen) renderer.render(scene, camera);
  });
  tl.addEventListener("click", (ev) => {
    const b = ev.target.closest("button");
    if (b) {
      stopTour();
      travel(+b.dataset.i);
    }
  });
  $("enter").addEventListener("click", () => {
    stopTour();
    near === "end" ? scrollToP(0, 2.6) : near >= 0 && openArc(near);
  });

  /* ---------- camera & scroll ---------- */
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  history.scrollRestoration = "manual";
  let target = 0,
    cur = 0,
    yaw = 0,
    pitch = 0,
    mx = 0.5,
    my = 0.5,
    near = -1,
    hudI = -2,
    vel = 0,
    isOpen = false,
    paused = true,
    hover = -1,
    lastW = 0;
  const keys = {},
    focus = { k: 0, i: 0 };
  const scroller = $("scroller"),
    pxPerM = () => (touch ? 85 : 110);
  function resize(force) {
    const w = innerWidth;
    if (touch && force !== true && w === lastW) return; // phone URL bar showing/hiding: nothing to rebuild
    lastW = w;
    const h = cv.clientHeight || innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.8 ? 76 : 62;
    camera.updateProjectionMatrix();
    scroller.style.height = innerHeight + (E0 - E1) * pxPerM() + "px";
    ScrollTrigger.refresh();
  }
  ScrollTrigger.create({
    trigger: scroller,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (s) => (target = s.progress),
  });
  resize(true);
  addEventListener("resize", resize);
  const pOfZ = (z) => (E0 - z) / (E0 - E1);
  const maxScroll = () => document.documentElement.scrollHeight - innerHeight;
  function scrollToP(p, dur = 1.8) {
    const o = { y: scrollY };
    return gsap.to(o, {
      y: p * maxScroll(),
      duration: dur,
      ease: "power2.inOut",
      onUpdate: () => scrollTo(0, o.y),
    });
  }
  const travel = (i) =>
    isOpen ? swapYear(i) : scrollToP(pOfZ(frameZ(i) + STAND), 1.8);

  /* guided tour: walks room to room and pauses at each painting */
  let tour = null;
  const MASCOT_PREF_KEY = "chrono-mascot-preferences";
  function loadMascotPreferences() {
    try {
      const saved = JSON.parse(localStorage.getItem(MASCOT_PREF_KEY) || "{}");
      return {
        level: [0, 1, 2].includes(saved.level) ? saved.level : 1,
        muted: saved.muted === true,
        collapsed: saved.collapsed === true,
      };
    } catch (error) {
      console.warn("Could not read mascot preferences:", error);
      return { level: 1, muted: false, collapsed: false };
    }
  }
  const mascotPrefs = loadMascotPreferences();
  let mascotContext = null,
    mascotTarget = -1,
    mascotFirstRoomTip = false,
    mascotLastNear = -2,
    mascotStarted = false,
    mascotIdleTimer = 0;
  const mascot = $("mascot");
  function saveMascotPreferences() {
    try {
      localStorage.setItem(MASCOT_PREF_KEY, JSON.stringify(mascotPrefs));
    } catch (error) {
      console.warn("Could not save mascot preferences:", error);
    }
  }
  function updateMascotControls() {
    mascot.setAttribute("aria-label", t("mascotRegion"));
    $("mascot-name").textContent = t("mascotName");
    $("mascot-kind").textContent = t("mascotKind");
    $("mascot-settings").textContent = "⚙";
    $("mascot-settings").setAttribute("aria-label", t("mascotSettings"));
    $("mascot-settings").setAttribute(
      "aria-expanded",
      !$("mascot-settings-panel").hidden,
    );
    $("mascot-collapse").textContent = mascotPrefs.collapsed ? "+" : "−";
    $("mascot-collapse").setAttribute(
      "aria-label",
      mascotPrefs.collapsed ? t("mascotExpand") : t("mascotCollapse"),
    );
    $("mascot-collapse").setAttribute(
      "aria-expanded",
      !mascotPrefs.collapsed,
    );
    $("mascot-avatar").setAttribute(
      "aria-label",
      mascotPrefs.collapsed ? t("mascotExpand") : t("mascotCollapse"),
    );
    $("mascot-avatar").setAttribute(
      "aria-expanded",
      !mascotPrefs.collapsed,
    );
    $("mascot-level-label").textContent = t("mascotLevelLabel");
    $("mascot-level").value = mascotPrefs.level;
    $("mascot-level").setAttribute(
      "aria-valuetext",
      t(`mascotLevel${mascotPrefs.level}`),
    );
    [0, 1, 2].forEach(
      (level) =>
        ($(`mascot-level-${level}`).textContent = t(`mascotLevel${level}`)),
    );
    $("mascot-mute").textContent = t(
      mascotPrefs.muted ? "mascotUnmute" : "mascotMute",
    );
    $("mascot-mute").setAttribute("aria-pressed", mascotPrefs.muted);
    $("mascot-ask").textContent = t("mascotAsk");
    mascot.dataset.collapsed = mascotPrefs.collapsed;
  }
  function renderMascot(context) {
    context = context || "manual";
    mascotContext = context;
    let message = t("mascotManual"),
      action = "";
    if (context === "welcome") {
      message = t("mascotWelcome");
      action = t("mascotWelcomeAction");
    } else if (context === "room" && mascotTarget >= 0) {
      const room = EX[mascotTarget];
      message = t("mascotRoom")
        .replace("{year}", room.y)
        .replace("{title}", room[lang][0]);
      action = t("mascotRoomAction");
    } else if (context === "archive") {
      message = t("mascotArchive");
      action = t("mascotArchiveAction");
    } else if (context === "idle") {
      message = t("mascotIdle");
      action = t("mascotIdleAction");
    } else if (context === "end") {
      message = t("mascotEnd");
      action = t("mascotEndAction");
    }
    $("mascot-message").textContent = message;
    $("mascot-action").textContent = action;
    $("mascot-action").hidden = !action;
    updateMascotControls();
  }
  function showMascot(context, automatic = true) {
    if (automatic && (mascotPrefs.muted || mascotPrefs.level === 0))
      return false;
    if (
      automatic &&
      context === "room" &&
      mascotPrefs.level === 1 &&
      mascotFirstRoomTip
    )
      return false;
    if (automatic && context === "archive" && mascotPrefs.level === 1)
      return false;
    if (context === "room") {
      mascotTarget = near;
      mascotFirstRoomTip = true;
    }
    mascot.hidden = false;
    renderMascot(context);
    return true;
  }
  function currentMascotContext() {
    if (isOpen) return "archive";
    if (near === "end") return "end";
    if (near >= 0) return "room";
    return "welcome";
  }
  function setMascotCollapsed(collapsed) {
    mascotPrefs.collapsed = collapsed;
    saveMascotPreferences();
    updateMascotControls();
  }
  $("mascot-avatar").addEventListener("click", () =>
    setMascotCollapsed(!mascotPrefs.collapsed),
  );
  $("mascot-collapse").addEventListener("click", () =>
    setMascotCollapsed(!mascotPrefs.collapsed),
  );
  $("mascot-settings").addEventListener("click", () => {
    if (mascotPrefs.collapsed) setMascotCollapsed(false);
    $("mascot-settings-panel").hidden =
      !$("mascot-settings-panel").hidden;
    updateMascotControls();
  });
  $("mascot-level").addEventListener("input", (event) => {
    mascotPrefs.level = Number(event.currentTarget.value);
    saveMascotPreferences();
    updateMascotControls();
    resetMascotIdleTimer();
  });
  $("mascot-mute").addEventListener("click", () => {
    mascotPrefs.muted = !mascotPrefs.muted;
    saveMascotPreferences();
    updateMascotControls();
    resetMascotIdleTimer();
  });
  $("mascot-ask").addEventListener("click", () => {
    setMascotCollapsed(false);
    showMascot(currentMascotContext(), false);
  });
  $("mascot-action").addEventListener("click", () => {
    if (mascotContext === "welcome" || mascotContext === "idle") {
      startTour();
    } else if (mascotContext === "room" && mascotTarget >= 0) {
      openArc(mascotTarget);
    } else if (mascotContext === "archive") {
      stepCard(1);
    } else if (mascotContext === "end") {
      scrollToP(0, 2.6);
    }
  });
  function resetMascotIdleTimer() {
    clearTimeout(mascotIdleTimer);
    if (
      !mascotStarted ||
      paused ||
      isOpen ||
      tour ||
      mascotPrefs.level === 0 ||
      mascotPrefs.muted
    )
      return;
    const delay = mascotPrefs.level === 2 ? 30000 : 60000;
    mascotIdleTimer = setTimeout(() => {
      if (!paused && !isOpen) showMascot("idle");
    }, delay);
  }
  function noteMascotActivity(event) {
    if (event.target.closest?.("#mascot")) return;
    resetMascotIdleTimer();
  }
  ["wheel", "keydown", "pointerdown", "touchstart"].forEach((name) =>
    addEventListener(name, noteMascotActivity, { passive: true }),
  );

  function setTourLabel() {
    tourBtn.setAttribute("aria-pressed", !!tour);
    tourBtn.querySelector(".lbl").textContent = tour
      ? t("tourStop")
      : t("tour");
    tourBtn.firstElementChild.textContent = tour ? "■" : "▶";
    tourBtn.setAttribute("aria-label", tour ? t("tourStop") : t("tour"));
  }
  function stopTour() {
    if (tour) {
      tour.kill();
      tour = null;
      setTourLabel();
    }
  }
  function startTour() {
    if (isOpen) return;
    clearTimeout(mascotIdleTimer);
    const o = { y: scrollY },
      step = (p, d) => ({
        y: p * maxScroll(),
        duration: d,
        ease: "power1.inOut",
        onUpdate: () => scrollTo(0, o.y),
      });
    tour = gsap.timeline({
      onComplete: () => {
        tour = null;
        setTourLabel();
        resetMascotIdleTimer();
      },
    });
    let from = Math.max(
      0,
      EX.findIndex((e, i) => frameZ(i) + STAND < lerp(E0, E1, cur) - 0.5),
    );
    for (let i = from; i < N; i++)
      tour
        .to(o, step(pOfZ(frameZ(i) + STAND), i === from ? 2.6 : 3))
        .to({}, { duration: 4.5 });
    tour.to(o, step(1, 3));
    setTourLabel();
  }
  tourBtn.addEventListener("click", () => (tour ? stopTour() : startTour()));
  ["wheel", "touchstart"].forEach((ev) =>
    addEventListener(
      ev,
      (e) => {
        if (tour && !e.target.closest?.("#tools")) stopTour();
      },
      { passive: true },
    ),
  );

  addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (plain.style.visibility === "visible") {
      if (k === "escape") closePlain();
      return;
    }
    if (isOpen) {
      if (k === "escape") closeArc();
      if (k === "arrowright") stepCard(1);
      if (k === "arrowleft") stepCard(-1);
      return;
    }
    if (
      ["w", "s", "arrowup", "arrowdown", " "].includes(k) &&
      !e.target.closest?.("button")
    ) {
      keys[k] = true;
      e.preventDefault();
      stopTour();
    }
    if (
      k === "e" &&
      near >= 0 &&
      !e.target.closest?.("button, input, select, textarea")
    )
      openArc(near);
  });
  addEventListener("keyup", (e) => (keys[e.key.toLowerCase()] = false));
  addEventListener("blur", () => {
    for (const k in keys) keys[k] = false;
  });

  const ray = new THREE.Raycaster(),
    ndc = new THREE.Vector2();
  const pickables = frames.flatMap((f) => [f.box, f.paint]);
  function pick(cx, cy) {
    ndc.set((cx / innerWidth) * 2 - 1, -(cy / cv.clientHeight) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(pickables, false)[0];
    return h && h.distance < 26 ? h.object.userData.i : -1;
  }
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX / innerWidth;
    my = e.clientY / innerHeight;
    if (!isOpen && e.target === cv) {
      hover = pick(e.clientX, e.clientY);
      cv.style.cursor = hover >= 0 ? "pointer" : "";
    }
  });
  cv.addEventListener("click", (e) => {
    if (isOpen) return;
    const i = pick(e.clientX, e.clientY);
    if (i >= 0) {
      stopTour();
      openArc(i);
    }
  });

  const lerp = (a, b, k) => a + (b - a) * k,
    clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    smooth = (k) => k * k * (3 - 2 * k);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let slow = 0,
    frameCount = 0,
    clock = 0;
  gsap.ticker.add((time, dtms) => {
    const dt = Math.min(dtms, 60) / 1000;
    clock += dt;
    if (paused) return;
    const fw = keys.w || keys.arrowup || keys[" "],
      bw = keys.s || keys.arrowdown;
    vel = lerp(vel, (fw ? 1 : 0) - (bw ? 1 : 0), 1 - Math.exp(-dt * 8));
    if (!isOpen && Math.abs(vel) > 0.01) scrollBy(0, vel * 5 * pxPerM() * dt);
    cur = lerp(cur, target, 1 - Math.exp(-dt * (touch ? 10 : 7)));
    let z = lerp(E0, E1, cur);
    const open = smooth(clamp((E0 - z) / 5)) * 1.85;
    leaves.forEach((l) => (l.pivot.rotation.y = l.dir * open));
    // auto-look toward the nearest painting ahead
    let best = -1,
      bw2 = 0,
      look = 0;
    for (let i = 0; i < N; i++) {
      const d = z - frameZ(i),
        w = clamp((12 - d) / 6) * clamp((d + 1) / 2.5);
      if (w > bw2) {
        bw2 = w;
        best = i;
        look =
          -sideOf(i) *
          Math.min(0.5, Math.atan(HW / Math.max(d, 1.2)) * 0.5) *
          w;
      }
    }
    near = bw2 > 0.45 ? best : z < E1 + 9 ? "end" : -1;
    const yT = look - (mx - 0.5) * 0.3,
      pT = (0.5 - my) * 0.16 + 0.14 * clamp((z - 4) / 8);
    yaw = lerp(yaw, yT, 1 - Math.exp(-dt * 3));
    pitch = lerp(pitch, pT, 1 - Math.exp(-dt * 3));
    const k = smooth(focus.k),
      fs = sideOf(focus.i),
      bob = calm ? 0 : Math.sin(z * 2.2) * 0.025;
    camera.position.set(
      fs * 1.35 * k,
      lerp(EYE + bob, 2.45, k),
      lerp(z, frameZ(focus.i), k),
    );
    camera.rotation.set(
      lerp(pitch, 0, k),
      lerp(yaw, (-fs * Math.PI) / 2, k),
      0,
    );
    const cz = camera.position.z;
    for (const f of fades) {
      let o = f.base * clamp(1 - (Math.abs(cz - f.z) - 8) / 36);
      if (f.i !== undefined && f.i === hover) o *= 1.9;
      f.m.material.opacity = lerp(f.m.material.opacity, o, 0.15);
    }
    portal.rotation.z += dt * 0.3;
    portalIn.material.opacity = 0.6 + Math.sin(clock * 1.6) * 0.2;
    dust.position.y = Math.sin(clock * 0.25) * 0.15;
    renderer.render(scene, camera);
    // UI
    bar.style.transform = `scaleX(${cur})`;
    hint.style.opacity = cur < 0.03 ? 1 : 0;
    if (near !== hudI && !isOpen) {
      hudI = near;
      if (near === "end") {
        setC(hud, { c: "#9fb4ff", c2: "#9fb4ff99", c3: "#9fb4ff33" });
        hud.querySelector(".y").textContent = "2026";
        hud.querySelector("h5").textContent = t("endT");
        hud.querySelector("p").textContent = t("endS");
        $("enter").textContent = t("back");
      } else if (near >= 0) {
        const e = EX[near];
        setC(hud, e);
        hud.querySelector(".y").textContent = e.y;
        hud.querySelector("h5").textContent = e[lang][0];
        hud.querySelector("p").textContent = e[lang][1];
        $("enter").textContent = t("enter");
      }
      hud.classList.toggle("show", near !== -1);
    }
    if (near !== mascotLastNear) {
      mascotLastNear = near;
      if (near === "end") showMascot("end");
      else if (near >= 0) showMascot("room");
    }
    let passed = -1;
    for (let i = 0; i < N; i++) if (z < frameZ(i) + 12) passed = i;
    tlBtns.forEach((b, i) => b.classList.toggle("on", i === passed));
    // adaptive resolution: lower the pixel ratio if the device struggles
    if (clock > 3) {
      frameCount++;
      if (dtms > 26) slow++;
      if (frameCount === 90) {
        if (slow > 45 && dpr > 0.75) {
          dpr = Math.max(0.75, dpr - 0.35);
          renderer.setPixelRatio(dpr);
          resize(true);
        }
        frameCount = slow = 0;
      }
    }
  });

  /* ---------- archive ---------- */
  function fill(i, reset = true) {
    const e = EX[i];
    setC(arc, e);
    focus.i = i;
    arc.setAttribute("aria-label", `${t("room")} ${e.y}`);
    $("aY").textContent = e.y;
    $("aT").textContent = e[lang][0];
    $("aL").textContent = e[lang][1];
    cards.innerHTML = e.items
      .map(
        (it) =>
          `<article class="card"><div class="art"><svg viewBox="0 0 120 120" aria-hidden="true"><path d="${G[it.g]}"/></svg></div><div class="tx"><time></time><h3></h3><p></p></div></article>`,
      )
      .join("");
    [...cards.children].forEach((c, j) => {
      const it = e.items[j];
      c.querySelector("time").textContent = `${t("room")} ${e.y}`;
      c.querySelector("h3").textContent = it[lang][0];
      c.querySelector("p").textContent = it[lang][1];
    });
    if (reset) cards.scrollLeft = 0;
  }
  const cardsIn = () =>
    gsap.fromTo(
      "#cards .card",
      { opacity: 0, y: 50, rotationY: -25 },
      {
        opacity: 1,
        y: 0,
        rotationY: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
      },
    );
  function openArc(i) {
    if (isOpen) return;
    isOpen = true;
    clearTimeout(mascotIdleTimer);
    stopTour();
    hud.classList.remove("show");
    hudI = -2;
    hover = -1;
    cv.style.cursor = "";
    focus.i = i;
    scrollTo(0, pOfZ(frameZ(i) + STAND) * maxScroll());
    document.documentElement.style.overflow = "hidden";
    fill(i);
    mascotTarget = i;
    if (!showMascot("archive")) {
      mascot.hidden = false;
      renderMascot(null);
    }
    gsap
      .timeline()
      .to(focus, { k: 1, duration: 1.4, ease: "power2.inOut" })
      .to(
        arc,
        {
          autoAlpha: 1,
          duration: 0.45,
          onComplete: () => {
            paused = true;
          },
        },
        "-=.35",
      )
      .from(
        "#arc .top > *",
        { y: 40, opacity: 0, stagger: 0.08, duration: 0.6, ease: "power3.out" },
        "<",
      )
      .add(cardsIn, "<.15");
    setTimeout(() => $("close").focus({ preventScroll: true }), 1000);
  }
  function closeArc() {
    if (!isOpen) return;
    paused = false;
    gsap
      .timeline({
        onComplete: () => {
          isOpen = false;
          document.documentElement.style.overflow = "";
          if (!mascotPrefs.muted && mascotPrefs.level > 0)
            showMascot(currentMascotContext(), false);
          else $("mascot-action").hidden = true;
          resetMascotIdleTimer();
        },
      })
      .to(arc, { autoAlpha: 0, duration: 0.35 })
      .to(focus, { k: 0, duration: 1.2, ease: "power2.inOut" }, "-=.1");
  }
  function swapYear(i) {
    if (i < 0 || i >= N || i === focus.i) return;
    paused = false;
    const p = pOfZ(frameZ(i) + STAND);
    gsap
      .timeline()
      .to(arc, { autoAlpha: 0, duration: 0.3 })
      .to(focus, { k: 0, duration: 0.7, ease: "power2.in" })
      .add(() => {
        scrollTo(0, p * maxScroll());
        target = p;
        fill(i);
      })
      .to(focus, { k: 1, duration: 1.6, ease: "power2.inOut" })
      .to(
        arc,
        {
          autoAlpha: 1,
          duration: 0.4,
          onComplete: () => {
            paused = true;
          },
        },
        "-=.3",
      )
      .add(cardsIn, "<");
  }
  function stepCard(dir) {
    const w = cards.firstElementChild?.getBoundingClientRect().width || 300;
    cards.scrollBy({ left: dir * (w + 22), behavior: "smooth" });
  }
  $("close").addEventListener("click", closeArc);
  $("prevC").addEventListener("click", () => stepCard(-1));
  $("nextC").addEventListener("click", () => stepCard(1));
  $("prevY").addEventListener("click", () => swapYear(focus.i - 1));
  $("nextY").addEventListener("click", () => swapYear(focus.i + 1));

  /* ---------- start: draw, upload every texture and compile shaders up front so nothing stalls mid-scroll ---------- */
  status.textContent = t("loading");
  const fontsReady = Promise.race([
    Promise.all(
      ['700 180px "Space Grotesk"', "800 52px Inter", "500 30px Inter"].map(
        (f) => document.fonts.load(f),
      ),
    ),
    new Promise((r) => setTimeout(r, 2500)),
  ]);
  fontsReady
    .catch(() => {})
    .then(() => {
      applyLang();
      scrollTo(0, 0);
      allTex.forEach((tx) => renderer.initTexture(tx));
      camera.position.set(0, EYE, E0);
      renderer.compile(scene, camera);
      renderer.render(scene, camera);
      status.textContent = "";
      $("go").disabled = false;
      $("go").focus({ preventScroll: true });
    });
  $("go").addEventListener("click", () => {
    paused = false;
    gsap
      .timeline()
      .to("#intro", {
        autoAlpha: 0,
        duration: 0.9,
        ease: "power2.out",
        onComplete: () => {
          $("intro").remove();
          mascotStarted = true;
          mascot.hidden = false;
          if (!showMascot("welcome")) renderMascot(null);
          resetMascotIdleTimer();
        },
      })
      .from(
        "#brand, #tl, #hint",
        { opacity: 0, stagger: 0.08, duration: 0.7 },
        "<.3",
      );
  });
}
