# CHRONO — Musée des réussites

## Lancer
Les modules JavaScript ne se chargent pas en ouvrant `index.html` directement : il faut un petit serveur.

    cd chrono
    python3 -m http.server 8000

puis ouvrir http://localhost:8000

## Organisation

    index.html          structure de la page
    css/                un fichier par zone de l'écran
    js/main.js          point d'entrée (repli texte si pas de 3D)
    js/app.js           assemblage et démarrage
    js/loop.js          boucle d'animation
    js/state.js         état partagé
    js/data/years/      UNE année par fichier
    js/data/locales/    textes de l'interface (fr, en)
    js/scene/           décor 3D (yearClouds.js : les années en particules)
    js/controls/        défilement, caméra, clavier, visite guidée
    js/ui/              panneau, salle (stage.js : particules interactives), mascotte, version texte

## Ajouter une année
1. Copier `js/data/years/2046.js` en `2048.js` et changer le contenu.
2. L'importer dans `js/data/index.js`.

La longueur du couloir, la frise et les tableaux s'adaptent seuls.
Les textes d'accueil mentionnent « 2026 → 2046 » : à changer dans `js/data/locales/`.
