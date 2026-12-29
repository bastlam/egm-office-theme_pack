# Journal des modifications

## 1.4.1 — 2026-12-29

- Bateau pirate (vectoriel) : le bord du tonneau ne passe plus devant le poisson qui nage.

## 1.4.0 — 2026-12-27

- Chaque pièce a sa version vectorielle (`themes/vector/<id>.js`), dessinée quand le réglage
  `egmOffice.renderer` d'EGM Office est sur « Vectoriel » (EGM Office 0.58.0 ou plus récent,
  qui lit les pièces vectorielles des extensions). Dans certaines pièces, Willy devient un autre
  personnage, avec toutes ses animations.
- Outils : `dev/vector.html` et `tools/vector-shots.mjs` (captures de jour, de nuit et des poses),
  test des pièces vectorielles.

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
