# Nuit de l'Info 2026 - Nom du projet


## Fichiers
- `index.html` : la page
- `main.py` : la logique Python
- `style.css` : le style

## Lancer en local
```bash
python3 -m http.server 8000
```
Ouvrir http://localhost:8000 (une connexion internet est nécessaire pour charger PyScript).

## Déployer gratuitement static (GitHub Pages)
1. Créer un dépôt public sur GitHub.
2. Settings  Pages  Deploy from a branch → `main` / `(root)`  Save.
3. Le site arrive sur `https://TON_PSEUDO.github.io/NOM_DU_DEPOT/`.

## Modifier
- Contenu de la page : `index.html`
- Réactions aux actions : `main.py`, avec `@when("événement", "#id")`
- Besoin de bibliothèques comme numpy : remplacer `type="mpy"` par `type="py"` et les déclarer dans la configuration PyScript.

## Limites
Site statique pour l'instant on vera plus tard ,
