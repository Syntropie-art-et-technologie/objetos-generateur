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
- **Le cycle de variation** du mode déterministe se prolonge par l'indice `(numero + 1) mod 4` sur le cycle cercle → carré → triangle → losange : il redonne cercle pour 47 et carré pour 48, et donne triangle pour 149. **Écart documenté par l'étude de sérialisation** (voir la section suivante) : dans la série réelle, la variation de la grille avançait de proche en proche, une cellule à la fois, le triangle entrant par la rangée du bas (Objet 44) avant de gagner ses voisines ; le cycle global reste le mécanisme du mode déterministe pris isolément, et la continuation officielle de la série passe par le mode sériel à cadre fixe.
- **Le mode mixte** compose la grille colorée du gabarit avec les triangles d'encre en contour et la forme de variation pleine encre. Il demeure un outil d'exploration ; la consigne de Jackson du 20 décembre 2026 (07:25) écarte les mélanges de processus de la continuation de la série.

## Le mode sériel à cadre fixe — continuer le processus du dernier segment

Le dernier segment de la série (Objets 138–147) vit d'un processus à **paramètres fixes et randomisations** : chaque numéro re-tire sa composition dans un cadre stable. La remarque de Jackson du 20 décembre 2026 (07:37) a posé la règle de la continuation : les codes « possèdent des paramètres fixes pour des randomisations » — la gradualité porte sur le cadre, qui dérive très lentement, et chaque numéro tire une composition nouvelle. Le premier mode sériel construit ici (composition figée de l'Objet 147 et micro-dérives sur son image : quatre images quasi égales) a été retiré de la continuation et remplacé par le mode `seriel-cadre`.

**Le cadre du segment**, formalisé depuis l'étude complète des 76 codes de la série (récupérés par l'API publique de l'éditeur p5.js, corpus dans `references/codes-sketches/`) et les mesures des exports réels 138–147 (document de chantier, sections « Étude des codes » et 8). Chaque paramètre cite sa source :

- fond bleu du gabarit **(137, 207, 240)** — tous les codes de la série ;
- **lignes libres dessinées avant les cercles** — ordre du `draw()` de l'Objet 93 : compte `lignes = int(random(1, 10))`, boucle `i <= lignes` (2 à 10 lignes ; l'Objet 147 en compte 10) ; extrémités `random(-unité, width + unité)` — les lignes débordent le champ d'une unité ; épaisseur : le code tire `randomGaussian(10, 20)`, les exports du segment mesurent une distribution épaissie (Objet 147 : 2 à 55, moyenne 26,8) — le cadre retient l'état mesuré du segment, `randomGaussian(27, 24)` borné à 2 ;
- **cercles sur la grille 3 × 3 du gabarit** — la boucle de l'Objet 91 (Base), reprise à l'Objet 93 : centres à `width*{1/4, 2/4, 3/4}` et `height*{1/4, 2/4, 3/4}`, `chance = int(random(0, 2))`, case remplie si `chance == 0` (probabilité 1/2 ; 52 cases remplies sur 90 dans le segment), diamètre dans **[d, d/2, d/4]** par `int(random(0, 3))` ;
- **couleurs** : trois familles tirées par `int(random(0, 3))`, chaque canal en gaussienne selon le code de l'Objet 93 — rouge [gauss(190, 30), gauss(12, 50), gauss(12, 50)], vert [gauss(25, 25), gauss(128, 30), gauss(25, 25)], jaune [gauss(255, 30), gauss(255, 30), gauss(25, 25)]. La palette élargie du segment (orange rouille, magenta, brun, lime) naît des canaux libres à fort écart.

**Les dérives du cadre** (`DERIVES_CADRE`) — un paramètre par numéro, d'un pas minimal : 148, moyenne d'épaisseur des lignes 27 → 28 ; 149, écart des canaux libres de la famille rouge 50 → 52 ; 150, borne haute du compte de lignes int(random(1, 10)) → int(random(1, 11)). La composition de chaque numéro est tirée par les randomisations du cadre, graine = numéro : les Objetos 148, 149 et 150 sont trois compositions nouvelles, visiblement distinctes (16,8 % et 30,8 % de pixels différents entre numéros consécutifs) et visiblement de la même famille.

```bash
node rendu.js --sortie=exports-test-seriel 148:seriel-cadre 149:seriel-cadre 150:seriel-cadre
```

Sur la décision de Jackson du 20 décembre 2026 (07:25), les Objetos 148, 149 et 150 vivent dans Drive Design > Objetos ; leur contenu a connu trois remplacements successifs le même jour — les modes mélangés du matin, puis la composition figée, puis un premier tirage à cadre fixe mesuré sur les seuls exports — avant la forme fondée sur l'étude complète des codes : le cadre de l'Objet 93, tirages nouveaux, dérive lente du cadre. Les rendus remplacés sont conservés dans `rendus-remplaces-20-dec-2026/` (sous-dossiers `composition-figee/` et `tirage-premier-cadre/`).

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

Les rendus partent dans `exports-test/` sous le nom de la série, « Objeto N.png » (le mode sériel écrit dans `exports-test-seriel/`). La première série de test — **Objeto 148 (aléatoire), Objeto 149 (déterministe), Objeto 150 (mixte)** — a été déposée au dossier Design > Objetos le 20 décembre 2026, puis remplacée le même jour, en deux temps, par les successeurs du mode sériel — la forme finale étant le tirage à cadre fixe (voir la section du mode sériel à cadre fixe).

## Chaîne de publication visée

génération (ce dépôt) → export PNG 800 × 1000 → dépôt Drive Design > Objetos → publication Instagram sur @syntropie_art.et.technologie selon le pattern du compte (reconnaissance du pattern à la liaison du compte) → circulation vers l'Univers Syntropie.

Document de chantier : Syntropie > IA, dossier 06 Site et communication, `objetos-automatisation-publication-20-dec-2026.md`.
