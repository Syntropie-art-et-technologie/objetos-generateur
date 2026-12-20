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
- **Le cycle de variation** du mode déterministe se prolonge par l'indice `(numero + 1) mod 4` sur le cycle cercle → carré → triangle → losange : il redonne cercle pour 47 et carré pour 48, et donne triangle pour 149. **Écart documenté par l'étude de sérialisation** (voir la section suivante) : dans la série réelle, la variation de la grille avançait de proche en proche, une cellule à la fois, le triangle entrant par la rangée du bas (Objet 44) avant de gagner ses voisines ; le cycle global reste le mécanisme du mode déterministe pris isolément, et la continuation officielle de la série passe par le mode sériel graduel.
- **Le mode mixte** compose la grille colorée du gabarit avec les triangles d'encre en contour et la forme de variation pleine encre. Il demeure un outil d'exploration ; la consigne de Jackson du 20 décembre 2026 (07:25) écarte les mélanges de processus de la continuation de la série.

## Le mode sériel graduel — continuer depuis le dernier fait

L'étude de sérialisation menée sur 55 exports de la série (document de chantier, section « Sérialisation — loi de gradualité ») dégage la loi de la série : à l'intérieur d'un régime, **un seul paramètre bouge à la fois** ; les nouveautés entrent en marge et en petit, puis grandissent lentement (le triangle : point solitaire à l'Objet 21, rangée du bas de la grille à l'Objet 44 ; les lignes : deux à l'Objet 125, champ entier au segment 138–147) ; les dérives continues avancent par pas réguliers (le carré des Objets 4 à 9 perd environ la moitié de son côté à chaque pas).

Le mode `seriel` applique cette loi à la continuation, depuis le **dernier fait réel, l'Objeto 147** (segment 138–147 : cercles libres et lignes diagonales aux couleurs élargies) :

- `ETAT_147` : l'état paramétrique de l'Objet 147, reconstruit depuis son export réel — trois cercles mesurés (centres, diamètres, couleurs échantillonnées) et dix lignes (géométrie relevée sur le fichier). Écart de la reconstruction avec l'export réel : 7,0 % de pixels, la composition, la palette et l'ordre de dessin fidèles.
- `MUTATIONS_SERIELLES` : la table des mutations graduelles — **une seule mutation par numéro**, d'amplitude mesurée : 148, dérive de taille (le cercle jaune grandit, diamètre 100 → 110) ; 149, dérive de position (la ligne magenta glisse de 12 px) ; 150, dérive d'épaisseur (la diagonale orange passe de 46 à 52). L'état d'un numéro applique à l'état de base les mutations de tous les numéros précédents : la chaîne est déterministe de proche en proche, et chaque pas diffère du précédent de moins de 1 % de pixels (mesuré : 0,24 %, 0,92 %, 0,76 % ; cumul 147 → 150 : 1,92 %).
- Les gestes futurs s'ajoutent à la table, un par numéro, en gardant des numéros de stabilisation entre deux nouveautés.

```bash
node rendu.js --sortie=exports-test-seriel 147:seriel 148:seriel 149:seriel 150:seriel
```

Sur la décision de Jackson du 20 décembre 2026 (07:25 : « Change ces images ; elles ne sont pas bien inscrites dans la continuité »), les successeurs graduels 148, 149 et 150 ont **remplacé** dans Drive Design > Objetos les premiers rendus du générateur (modes mélangés), à identifiants et noms constants ; les rendus remplacés sont conservés dans `rendus-remplaces-20-dec-2026/`.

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

Les rendus partent dans `exports-test/` sous le nom de la série, « Objeto N.png » (le mode sériel écrit dans `exports-test-seriel/`). La première série de test — **Objeto 148 (aléatoire), Objeto 149 (déterministe), Objeto 150 (mixte)** — a été déposée au dossier Design > Objetos le 20 décembre 2026, puis remplacée le même jour par les successeurs graduels du mode sériel, sur la décision de Jackson (voir la section du mode sériel).

## Chaîne de publication visée

génération (ce dépôt) → export PNG 800 × 1000 → dépôt Drive Design > Objetos → publication Instagram sur @syntropie_art.et.technologie selon le pattern du compte (reconnaissance du pattern à la liaison du compte) → circulation vers l'Univers Syntropie.

Document de chantier : Syntropie > IA, dossier 06 Site et communication, `objetos-automatisation-publication-20-dec-2026.md`.
