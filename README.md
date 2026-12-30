# Le grand jeu du Réveillon

Plateau de jeu pour la soirée du 31 décembre, à afficher sur la télé, avec une vue arbitre sur téléphone.

- `index.html` : la page entière (vue télé `#tele`, vue arbitre `#arbitre`). Données partagées via la base de l'artifact Claude (`jeu/etat`), sinon mode local (localStorage).
- `avatars/` : médaillons des invités (photo ou version dessin animé).
- `toon2.js` : effet « dessin animé » appliqué à une photo (CoreImage + Vision, macOS) :
  `osascript -l JavaScript toon2.js visage.png sortie.png 6 48 .28 0.28`

Règles : défis XS 1, S 2, M 4, L 6 ; buzz juste = on vole les points du défi ; fausse alerte = −1 pt après 3 jokers.
