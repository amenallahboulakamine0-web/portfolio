# Portfolio d’Amenallah Boulakamine

Le site présente mon parcours, mes compétences et mes projets de développement.

## Modifier une fiche projet

Dans [src/data/portfolioData.js](src/data/portfolioData.js), cherchez l’identifiant du projet dans `projects.items`, par exemple `maze`. Le champ `description` alimente la carte, `overview` la « Vue d’ensemble » et `technical` les « Détails techniques ». La carte et la fenêtre affichent l’illustration définie dans le même objet `image`.

Les onglets, les raccourcis clavier et le retour du focus sont gérés pour tous les projets dans [src/project-dialog.js](src/project-dialog.js).
