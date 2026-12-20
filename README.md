# Objetos — Générateur

**Syntropie · Art et Technologie** — générateur fidèle au gabarit de la série *Objetos* de Jackson Cardoso Leite, construit pour l'automatisation de la publication de la série.

La série vit en deux ensembles qui se répondent : **76 sketches** sur editor.p5js.org (compte « cardosoleite99 » : 75 numérotés de 1 à 93, plus « Objet 17 (Making-Of) ») et **146 exports PNG** au dossier Drive Design > Objetos (« Objeto 1.png » à « Objeto 147.png », le n° 22 sans export). Ce dépôt outille la suite de la série : génération paramétrée par le numéro, rendu automatisé en PNG 800 × 1000 au nom de la série, chaîne prête pour le dépôt Drive et la publication Instagram.

## La grammaire reconnue

Reconnue par la lecture intégrale de six sketches (Objets 1, 17 Making-Of, 19, 47, 48, 91 Base, 93) et l'examen des exports correspondants :

- **Gabarit maître « Objet 91 (Base) »** : `unité = 200` ; canvas **800 × 1000** (4 × 5 unités) ; fond bleu **(137, 207, 240)** ; encre **(0, 0, 26)** ; `strokeWeight(unité/75)` ; `rectMode(CENTER)`.
- **Le triangle** : `desenhar_triangulo(x1, y1, altura, angulo)` avec `lado = altura * 2 / Math.sqrt(3)` — formule née dans le Making-Of de l'Objet 17 ; `triangulo(x_centro, y_centro, altura)` dessine le triangle centré, pointe vers le haut.
- **La grille du gabarit** : 3 × 3 cercles pleins aux positions `width*1/4` à `width*3/4`, `d = width/4`, environ la moitié des cases remplies, tailles `[d, d/2, d/4]`, couleurs fixes rouge `[190, 12, 12]`, vert `[0, 128, 0]`, jaune `[255, 255, 0]`.
- **Mode aléatoire (type Objet 93)** : couleurs des lignes en `randomGaussian` autour des trois couleurs, lignes aléatoires d'épaisseur `randomGaussian(10, 20)`, `noLoop`.
- **Mode déterministe (type Objets 47/48)** : composition 2 colonnes × 3 rangées (x à `width/4` et `3width/4` ; y à `height/6`, `3height/6`, `5height/6`), séparatrice verticale à `width/2`, formes en encre seule (triangle, cercle, carré de taille `unité`). Motif de base : triangle, cercle, **[variation]**, triangle, triangle, cercle — **une seule forme varie d'un numéro à l'autre**, au centre-gauche : cercle à l'Objet 47, carré à l'Objet 48.
- **Points communs de la série** : les exports vivent hors code (aucun `save` dans les sketches), aucune graine aléatoire, aucune classe, aucune interaction. La forme originaire, l'Objet 1, tient en un cercle central sur canvas 400 × 400 à unité 100.

## Les ajouts de l'automatisation

- **La graine** (`randomSeed` = numéro de l'objet) rend chaque rendu reproductible à l'identique ; la page sans paramètre `graine` retrouve le comportement libre des originaux.
- **Le cycle de variation** du mode déterministe se prolonge par l'indice `(numero + 1) mod 4` sur le cycle cercle → carré → triangle → losange : il redonne cercle pour 47 et carré pour 48, et donne triangle pour 149.
- **Le mode mixte** compose la grille colorée du gabarit avec les triangles d'encre en contour et la forme de variation pleine encre.

## Usage

Page autonome (p5.js 1.9.4 embarqué dans `lib/`) :

```
index.html?n=148&mode=aleatoire&graine=148
index.html?n=149&mode=deterministe
index.html?n=150&mode=mixte
```

Touche « e » : export du PNG depuis le navigateur.

Rendu automatisé (Node + Puppeteer, serveur HTTP local, capture du canvas, vérification des dimensions et du fond dans l'en-tête PNG) :

```bash
npm install
node rendu.js 148:aleatoire 149:deterministe 150:mixte
node test.js   # grammaire + rendu + contrôles des trois objets de test
```

Les rendus partent dans `exports-test/` sous le nom de la série, « Objeto N.png ». La première série de test — **Objeto 148 (aléatoire), Objeto 149 (déterministe), Objeto 150 (mixte)** — prolonge la numérotation Drive (147) et attend la validation de Jackson pour le dépôt au dossier Design > Objetos et la publication.

## Chaîne de publication visée

génération (ce dépôt) → export PNG 800 × 1000 → dépôt Drive Design > Objetos → publication Instagram sur @syntropie_art.et.technologie selon le pattern du compte (reconnaissance du pattern à la liaison du compte) → circulation vers l'Univers Syntropie.

Document de chantier : Syntropie > IA, dossier 06 Site et communication, `objetos-automatisation-publication-20-dec-2026.md`.
