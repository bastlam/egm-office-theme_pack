# Journal des modifications

## Non publié

- Chaque pièce a sa version vectorielle (`themes/vector/<id>.js`), dessinée quand le réglage
  `egmOffice.renderer` d'EGM Office est sur « Vectoriel » (version d'EGM Office à venir, qui lit
  les pièces vectorielles des extensions). Dans certaines pièces, Willy devient un autre
  personnage, avec toutes ses animations.
- Outils : `dev/vector.html` et `tools/vector-shots.mjs` (captures de jour, de nuit et des poses),
  test des pièces vectorielles ; le CI lit la branche `dev` d'EGM Office.

## 1.3.0 — 2026-12-22

- Nouvelle pièce : Casino (Willy en petit magicien).
- Le README décrit chaque pièce en français et en anglais.

## 1.2.0 — 2026-12-22

- Deux nouvelles pièces : Banquise (Willy en ours blanc) et Égypte antique (Willy en sphinx).
- Les huit pièces qu'EGM Office embarquait passent dans le pack : Forêt, Vaisseau spatial,
  Moyen Âge fantasy, Fond marin, Navire pirate, Chantier, Montagne et Far West.
- La release publie `SHA256SUMS` à côté du VSIX : EGM Office le vérifie avant d'installer le
  pack depuis « Plus de thèmes… ».

## 1.1.0 — 2026-12-22

- Trois nouvelles pièces : Fête foraine, Train de nuit et Jardin japonais (Willy en tanuki).

## 1.0.0 — 2026-12-22

- Première version : sept pièces pour EGM Office, Mine, Course de voitures, Jeux du stade,
  Cyberpunk, Ruche, Cuisine de restaurant et Atelier à vapeur, chacune avec son décor de jour
  et de nuit, ses costumes et ses rapports. Nécessite EGM Office 0.43.0 ou plus récent (contrat
  `themesApi: 1`).
