# CHRONO — Musée des réussites

Un musée 3D des réussites de l'humanité (2026 → 2046, **événements imaginés**),
avec **La table d’El Gato**, un casino de la mémoire sans argent réel.

## Lancer (Python 3.10+, aucune dépendance à installer)

    python3 server.py        # Windows : py server.py

puis ouvrir http://localhost:8000. Une connexion internet est nécessaire pour
Three.js, GSAP et les polices (CDN).

Tests : `python3 -m unittest -v`

## La fonctionnalité casino

**Le problème** : le visiteur revient de 2046 et ses souvenirs s'effacent.
**La réponse** : il les mise pour les retrouver.

1. **Roue du temps** : tire une salle. La taille des secteurs est la vraie probabilité du tirage.
2. **Trois cartes** : deux souvenirs de la salle, un intrus venu d'une autre année.
3. **Mise** de jetons ; El Gato désigne une carte, en bluffant parfois.
4. **Résultat** : lien vers la salle de l'intrus pour la revoir.

Intégration au musée : bouton dans la barre, « Parier sur ce souvenir » dans chaque salle,
jetons gagnés en explorant, salles restaurées marquées en vert dans la frise.

### Économie
| Événement | Jetons |
|---|---|
| Départ | 50 |
| Première visite d'une salle | +10 |
| Bonne réponse | +2 × mise (+1 × mise si El Gato bluffait) |
| Mauvaise réponse | −mise, versée au jackpot |
| 3 bonnes réponses d'affilée | jackpot |
| Plus aucun jeton | El Gato prête 10 jetons |

Aucun achat possible, aucune valeur hors du jeu.

### L'IA (`casino/ai.py`)
Un adversaire adaptatif écrit par nous, **pas un grand modèle de langage** : hors ligne,
sans clé d'API pour le casino, explicable et testé.

| Décision | Méthode |
|---|---|
| Quelle salle proposer | maîtrise par salle (loi bêta), roue pondérée par les lacunes |
| Quel intrus choisir | année proche si le joueur maîtrise, éloignée sinon |
| Bluffer ou non | confiance du joueur (moyenne glissante) → bluff entre 15 % et 75 % |

Le panneau « Ce que El Gato a appris de vous » montre ces valeurs au joueur.

## Info ou Intox (Gemini)
Dans la mascotte, onglet « Intox ? ». Le serveur appelle Gemini ; la clé reste côté serveur.
Mettre la clé dans la variable `GEMINI_API_KEY`, ou dans un fichier `.env` à la racine :

    GEMINI_API_KEY=votre_cle

(un ancien `.env.js` contenant `API_KEY: "..."` est aussi lu). Redémarrer le serveur ensuite.
Sans clé ou en cas de panne, l'analyse statistique locale prend le relais et le dit.
Le texte collé est envoyé à Google quand la clé est active.

## Références casino cachées
- Roue, cartes, jetons, mise, bluff, jackpot, probabilités
- Sons synthétisés (bouton 🔊)
- Page 404 « Mauvaise pioche » (ouvrir /nimporte)
- Mode aléatoire : touche **R** dans le couloir
- El Gato, le chat croupier
- Mode « oo ee aa » dans les réglages de la mascotte
- Easter egg : taper **777**, ou toucher cinq fois le logo
- Favicon pique

## Organisation
    server.py        serveur HTTP : fichiers publics + API JSON
    casino/          règles (game.py), IA (ai.py), données (rooms.py)
    data/years/      une année par fichier, lue par le navigateur ET par Python
    js/casino/       api, table (affichage), roue, sons, branchement au musée
    js/scene/ js/controls/ js/ui/    le musée
    css/             un fichier par zone
    tests/           règles, IA, API

Le serveur détient les règles : la solution n'est envoyée qu'après la mise, et une
manche ne se paie qu'une fois.

## Ajouter une année
Créer `data/years/2048.json` (sur le modèle de 2046) et ajouter 2048 dans `data/years/index.json`.

## Mettre en ligne
Il faut un hébergeur qui exécute Python (GitHub Pages ne suffit pas).
Sur Render, par exemple : pousser le dépôt sur GitHub, créer un *Web Service*
à partir du dépôt (le `Dockerfile` est détecté), puis tester l'adresse fournie.

## Limites connues
- La progression est en mémoire : elle est perdue si le serveur redémarre.
- Les textes des salles sont publics : un joueur curieux peut les lire pour tricher.
