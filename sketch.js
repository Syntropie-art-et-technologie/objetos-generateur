// —————————————————————————————————————————————————————————————————————————————
// Objetos — générateur fidèle au gabarit de la série de Jackson Cardoso Leite
// Syntropie · Art et Technologie
//
// Grammaire reconnue dans les sketches originaux (editor.p5js.org,
// compte « cardosoleite99 ») et les exports du dossier Drive Design > Objetos :
//   · gabarit maître « Objet 91 (Base) » : unité = 200, canvas 800 × 1000
//     (4 × 5 unités), fond bleu (137, 207, 240), encre (0, 0, 26),
//     strokeWeight(unité/75), rectMode(CENTER) ;
//   · desenhar_triangulo(x1, y1, altura, angulo) avec
//     lado = altura * 2 / Math.sqrt(3) — formule née dans le Making-Of
//     de l'Objet 17 ;
//   · grille 3 × 3 de cercles pleins (positions width*1/4 à width*3/4,
//     d = width/4, environ la moitié des cases remplies, tailles
//     [d, d/2, d/4], couleurs fixes rouge [190, 12, 12], vert [0, 128, 0],
//     jaune [255, 255, 0]) ;
//   · mode aléatoire (type Objet 93) : couleurs des lignes en
//     randomGaussian autour des trois couleurs, lignes aléatoires
//     d'épaisseur randomGaussian(10, 20), noLoop ;
//   · mode déterministe (type Objets 47/48) : composition 2 colonnes ×
//     3 rangées, ligne séparatrice verticale à width/2, formes en encre
//     seule, une seule forme varie d'un numéro à l'autre au centre-gauche.
//
// Paramètres d'URL : ?n=148&mode=aleatoire|deterministe|mixte|seriel-cadre&graine=148
// Le mode « seriel-cadre » continue la série depuis son dernier segment
// (Objets 138–147) : un cadre paramétrique fixe encadre les
// randomisations qui tirent chaque composition — exactement la manière
// des codes de Jackson — et la gradualité dérive le cadre lui-même,
// un paramètre à la fois, très lentement (voir la section du mode).
// La graine (randomSeed) est l'ajout de l'automatisation : elle rend
// chaque rendu reproductible à l'identique. Les sketches originaux
// vivent sans graine ; le mode interactif sans paramètre « graine »
// retrouve ce comportement.
// Touche « e » : exporte le PNG « Objeto N.png » depuis le navigateur.
// —————————————————————————————————————————————————————————————————————————————

const UNITE = 200;
const FOND = [137, 207, 240];
const ENCRE = [0, 0, 26];
const ROUGE = [190, 12, 12];
const VERT = [0, 128, 0];
const JAUNE = [255, 255, 0];
const COULEURS = [ROUGE, VERT, JAUNE];

const PARAMS = { numero: 148, mode: 'aleatoire', graine: null };

function lireParametres() {
  const q = new URLSearchParams(window.location.search);
  if (q.get('n')) PARAMS.numero = parseInt(q.get('n'), 10);
  if (q.get('mode')) PARAMS.mode = q.get('mode');
  if (q.get('graine')) PARAMS.graine = parseInt(q.get('graine'), 10);
}

function setup() {
  lireParametres();
  pixelDensity(1);
  createCanvas(800, 1000);
  rectMode(CENTER);
  if (PARAMS.graine !== null) {
    randomSeed(PARAMS.graine);
    noiseSeed(PARAMS.graine);
  }
  background(FOND[0], FOND[1], FOND[2]);
  strokeWeight(UNITE / 75);
  if (PARAMS.mode === 'deterministe') {
    compositionDeterministe(PARAMS.numero);
  } else if (PARAMS.mode === 'seriel-cadre') {
    compositionSerielleCadre(PARAMS.numero);
  } else if (PARAMS.mode === 'mixte') {
    compositionMixte(PARAMS.numero);
  } else {
    compositionAleatoire();
  }
  noLoop();
  window.__objetoPret = true;
  window.__objetoInfo = {
    numero: PARAMS.numero,
    mode: PARAMS.mode,
    graine: PARAMS.graine,
    largeur: width,
    hauteur: height
  };
}

function draw() {}

// —————————————————————————————————————————————————————————————————————————————
// La forme originaire de la série et ses dérivées
// —————————————————————————————————————————————————————————————————————————————

// Triangle équilatéral de hauteur « altura », centré sur (x1, y1),
// orienté par « angulo » (PI/2 = pointe vers le haut, comme aux Objets 47/48).
// Le côté vaut lado = altura * 2 / sqrt(3) ; le rayon du cercle circonscrit
// vaut altura * 2 / 3, soit lado / sqrt(3).
function desenhar_triangulo(x1, y1, altura, angulo) {
  const lado = altura * 2 / Math.sqrt(3);
  const R = lado / Math.sqrt(3);
  const x = [], y = [];
  for (let k = 0; k < 3; k++) {
    const a = angulo + k * TWO_PI / 3;
    x.push(x1 + R * Math.cos(a));
    y.push(y1 - R * Math.sin(a));
  }
  triangle(x[0], y[0], x[1], y[1], x[2], y[2]);
}

function triangulo(x_centro, y_centro, altura) {
  desenhar_triangulo(x_centro, y_centro, altura, PI / 2);
}

// Couleur voisine d'une couleur de base, par variation gaussienne
// des canaux — la signature chromatique de l'Objet 93.
function couleurGaussienne(base) {
  return color(
    constrain(base[0] + randomGaussian(0, 10), 0, 255),
    constrain(base[1] + randomGaussian(0, 10), 0, 255),
    constrain(base[2] + randomGaussian(0, 10), 0, 255)
  );
}

// —————————————————————————————————————————————————————————————————————————————
// Grille 3 × 3 de cercles du gabarit (Objets 91 et 93)
// —————————————————————————————————————————————————————————————————————————————

function grilleCercles(lignesGaussiennes) {
  const d = width / 4;
  const tailles = [d, d / 2, d / 4];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (random() < 0.5) continue; // environ la moitié des cases remplies
      const x = width * (i + 1) / 4;
      const y = height * (j + 1) / 4;
      const c = random(COULEURS);
      if (lignesGaussiennes) stroke(couleurGaussienne(c));
      else stroke(c[0], c[1], c[2]);
      fill(c[0], c[1], c[2]);
      circle(x, y, random(tailles));
    }
  }
  strokeWeight(UNITE / 75);
}

// —————————————————————————————————————————————————————————————————————————————
// Mode aléatoire — type Objet 93
// —————————————————————————————————————————————————————————————————————————————

function compositionAleatoire() {
  grilleCercles(true);
  const nLignes = floor(random(3, 7));
  for (let i = 0; i < nLignes; i++) {
    stroke(couleurGaussienne(random(COULEURS)));
    strokeWeight(max(1, randomGaussian(10, 20)));
    line(random(width), random(height), random(width), random(height));
  }
  strokeWeight(UNITE / 75);
}

// —————————————————————————————————————————————————————————————————————————————
// Mode déterministe — type Objets 47/48
// Motif de base (lecture ligne par ligne) : triangle, cercle, [variation],
// triangle, triangle, cercle. La variation siège au centre-gauche et
// suit le cycle cercle (47) → carré (48) → triangle → losange, par
// l'indice (numero + 1) mod 4 — convention de continuation du générateur.
// —————————————————————————————————————————————————————————————————————————————

const CYCLE_VARIATION = ['cercle', 'carre', 'triangle', 'losange'];

function formeVariation(numero) {
  return CYCLE_VARIATION[(numero + 1) % 4];
}

function dessinerForme(forme, x, y) {
  if (forme === 'cercle') {
    circle(x, y, UNITE);
  } else if (forme === 'carre') {
    rect(x, y, UNITE, UNITE);
  } else if (forme === 'losange') {
    push();
    translate(x, y);
    rotate(PI / 4);
    rect(0, 0, UNITE * 0.72, UNITE * 0.72);
    pop();
  } else {
    triangulo(x, y, UNITE);
  }
}

function compositionDeterministe(numero) {
  stroke(ENCRE[0], ENCRE[1], ENCRE[2]);
  strokeWeight(UNITE / 75);
  line(width / 2, 0, width / 2, height); // séparatrice verticale
  const motif = ['triangle', 'cercle', formeVariation(numero),
                 'triangle', 'triangle', 'cercle'];
  const colonnes = [width / 4, 3 * width / 4];
  const rangees = [height / 6, 3 * height / 6, 5 * height / 6];
  fill(ENCRE[0], ENCRE[1], ENCRE[2]);
  noStroke();
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 2; c++) {
      dessinerForme(motif[r * 2 + c], colonnes[c], rangees[r]);
    }
  }
}

// —————————————————————————————————————————————————————————————————————————————
// Mode mixte — la grille colorée du gabarit rencontre la composition d'encre
// —————————————————————————————————————————————————————————————————————————————

function compositionMixte(numero) {
  grilleCercles(false); // couleurs fixes
  stroke(ENCRE[0], ENCRE[1], ENCRE[2]);
  strokeWeight(UNITE / 75);
  noFill();
  const rangees = [height / 6, 3 * height / 6, 5 * height / 6];
  for (let r = 0; r < 3; r++) {
    triangulo(width / 4, rangees[r], UNITE); // triangles d'encre en contour
  }
  fill(ENCRE[0], ENCRE[1], ENCRE[2]);
  noStroke();
  dessinerForme(formeVariation(numero), 3 * width / 4, height / 2);
}

// Mode sériel à cadre fixe randomisé — la continuation du dernier segment
//
// Remarque de Jackson (20 décembre 2026, 07:37) : « Le problème c'est
// que, maintenant, les quatre sont égales ; si vous regardez les codes,
// ils possèdent des paramètres fixes pour des randomisations. »
// Extension (07:38) : « Étudiez attentivement tous les codes et la
// manière qu'ils ont été développés ; et alors donnez continuité au
// processus. »
//
// Le mode sériel précédent (composition figée de l'Objet 147 +
// micro-dérives sur son image) est retiré de la continuation : il
// reproduisait une image, quand le processus réel de la série tire une
// composition nouvelle à chaque numéro. L'étude complète des 76 codes
// de la série (document de chantier, section « Étude des codes ») le
// montre : les codes portent des paramètres fixes qui encadrent des
// randomisations, et chaque numéro re-tire sa composition dans ce
// cadre. La gradualité porte sur le cadre lui-même, qui dérive très
// lentement, un paramètre à la fois.
//
// Le cadre ci-dessous formalise le processus du dernier segment
// (Objets 138–147). Chaque paramètre cite sa source — le code de
// l'Objet 93 (bW4M43Jfq, sketch le plus récent, mis à jour le
// 16 décembre 2026), dernier état codé du processus, recoupé par les
// mesures des exports réels 138–147 (document de chantier, section 8) :
//   · fond bleu (137, 207, 240) — tous les codes de la série ;
//   · les lignes d'abord, les cercles ensuite — ordre de dessin du
//     draw() de l'Objet 93, confirmé sur l'export de l'Objet 147 ;
//   · lignes : compte lignes = int(random(1, 10)), boucle i <= lignes
//     (2 à 10 lignes dessinées ; l'Objet 147 en compte 10) ; extrémités
//     random(-unité, width + unité) et random(-unité, height + unité)
//     — les lignes débordent le champ d'une unité de chaque côté ;
//   · épaisseurs des lignes : le code de l'Objet 93 tire
//     randomGaussian(10, 20) ; les exports du segment mesurent une
//     distribution épaissie (Objet 147 : 2 à 55, moyenne 26,8) — le
//     cadre retient l'état mesuré du segment, randomGaussian(27, 24)
//     borné à 2, et consigne la dérive entre le code et l'export ;
//   · cercles : la grille 3 × 3 du gabarit (boucle de l'Objet 91
//     (Base), reprise à l'Objet 93) — centres width*{1/4, 2/4, 3/4} et
//     height*{1/4, 2/4, 3/4} ; chance = int(random(0, 2)), case
//     remplie si chance == 0 (probabilité 1/2 ; 52 cases remplies sur
//     90 dans le segment) ; diamètre dans [d, d/2, d/4], d = width/4,
//     indice int(random(0, 3)) ;
//   · couleurs : trois familles tirées par int(random(0, 3)), chaque
//     canal en randomGaussian(moyenne, écart) selon le code de
//     l'Objet 93 — rouge [gauss(190, 30), gauss(12, 50), gauss(12, 50)],
//     vert [gauss(25, 25), gauss(128, 30), gauss(25, 25)], jaune
//     [gauss(255, 30), gauss(255, 30), gauss(25, 25)]. La palette
//     élargie du segment (orange rouille, magenta, brun, lime) naît
//     des canaux libres à fort écart (12, 50) et (25, 25).
// —————————————————————————————————————————————————————————————————————————————

// Le cadre du processus, à l'état du dernier segment (Objets 138–147).
const CADRE_SEGMENT = {
  probabiliteCercle: 0.5,          // chance = int(random(0, 2)), remplie si 0
  taillesCercles: [200, 100, 50],  // [d, d/2, d/4], d = width/4 (Objet 93)
  familles: [                      // canaux [moyenne, écart] par famille (Objet 93)
    [[190, 30], [12, 50], [12, 50]],   // rouge
    [[25, 25], [128, 30], [25, 25]],   // vert
    [[255, 30], [255, 30], [25, 25]]   // jaune (« jeune » dans le code)
  ],
  lignesMin: 1,                    // lignes = int(random(1, 10)) (Objet 93)
  lignesMax: 10,
  epaisseurMoyenne: 27,            // état mesuré du segment 138–147
  epaisseurSigma: 24,
  epaisseurMin: 2
};

// La table des dérives du cadre : une entrée par numéro, UN paramètre du
// cadre bouge d'un pas minimal ; la composition, elle, est re-tirée à
// chaque numéro par les randomisations du cadre (graine = numéro).
const DERIVES_CADRE = [
  {
    numero: 148,
    geste: 'Dérive du cadre — la moyenne d\u2019épaisseur des lignes avance d\u2019un pas : 27 → 28.',
    appliquer(c) { c.epaisseurMoyenne = 28; }
  },
  {
    numero: 149,
    geste: 'Dérive du cadre — l\u2019écart des canaux libres de la famille rouge s\u2019élargit d\u2019un pas : randomGaussian(12, 50) → randomGaussian(12, 52).',
    appliquer(c) { c.familles[0][1][1] = 52; c.familles[0][2][1] = 52; }
  },
  {
    numero: 150,
    geste: 'Dérive du cadre — la borne haute du compte de lignes monte d\u2019un pas : int(random(1, 10)) → int(random(1, 11)).',
    appliquer(c) { c.lignesMax = 11; }
  },
  // La série Instagram n° 1 « Gradation » (dossier 06, document
  // instagram-serie-1-gradation-20-dec-2026.md) prolonge la table :
  // chaque numéro de 151 à 159 porte exactement une dérive nouvelle,
  // un paramètre, un pas minimal, en rotation sur les familles du
  // cadre — la même discipline que les pas 148–150.
  {
    numero: 151,
    geste: 'Dérive du cadre — la plus petite taille de cercle avance d\u2019un pas : d/4 = 50 → 55.',
    appliquer(c) { c.taillesCercles = [200, 100, 55]; }
  },
  {
    numero: 152,
    geste: 'Dérive du cadre — l\u2019écart du canal central de la famille verte s\u2019élargit d\u2019un pas : randomGaussian(128, 30) → randomGaussian(128, 32).',
    appliquer(c) { c.familles[1][1][1] = 32; }
  },
  {
    numero: 153,
    geste: 'Dérive du cadre — la borne basse du compte de lignes monte d\u2019un pas : int(random(1, 11)) → int(random(2, 11)).',
    appliquer(c) { c.lignesMin = 2; }
  },
  {
    numero: 154,
    geste: 'Dérive du cadre — l\u2019écart des épaisseurs de lignes s\u2019élargit d\u2019un pas : sigma 24 → 25.',
    appliquer(c) { c.epaisseurSigma = 25; }
  },
  {
    numero: 155,
    geste: 'Dérive du cadre — l\u2019écart des canaux libres de la famille jaune s\u2019élargit d\u2019un pas : randomGaussian(25, 25) → randomGaussian(25, 27).',
    appliquer(c) { c.familles[2][2][1] = 27; }
  },
  {
    numero: 156,
    geste: 'Dérive du cadre — la moyenne d\u2019épaisseur des lignes avance d\u2019un second pas, espacé du premier : 28 → 29.',
    appliquer(c) { c.epaisseurMoyenne = 29; }
  },
  {
    numero: 157,
    geste: 'Dérive du cadre — la taille médiane de cercle avance d\u2019un pas : d/2 = 100 → 105.',
    appliquer(c) { c.taillesCercles = [200, 105, 55]; }
  },
  {
    numero: 158,
    geste: 'Dérive du cadre — la moyenne du canal principal de la famille rouge avance d\u2019un pas : randomGaussian(190, 30) → randomGaussian(192, 30).',
    appliquer(c) { c.familles[0][0][0] = 192; }
  },
  {
    numero: 159,
    geste: 'Dérive du cadre — la probabilité de remplissage de la grille se densifie d\u2019un pas : 1/2 → 0,55.',
    appliquer(c) { c.probabiliteCercle = 0.55; }
  }
];

function cadrePourNumero(numero) {
  const c = JSON.parse(JSON.stringify(CADRE_SEGMENT));
  for (const d of DERIVES_CADRE) {
    if (numero >= d.numero) d.appliquer(c);
  }
  return c;
}

// Couleur du cadre : une famille tirée au sort, chaque canal en
// gaussienne autour de sa moyenne propre — la mécanique exacte de
// l'Objet 93, d'où naît la palette élargie du segment.
function couleurCadre(cadre) {
  const famille = cadre.familles[floor(random(0, 3))];
  return color(
    constrain(randomGaussian(famille[0][0], famille[0][1]), 0, 255),
    constrain(randomGaussian(famille[1][0], famille[1][1]), 0, 255),
    constrain(randomGaussian(famille[2][0], famille[2][1]), 0, 255)
  );
}

function compositionSerielleCadre(numero) {
  const cadre = cadrePourNumero(numero);
  // Les lignes d'abord (ordre du draw() de l'Objet 93) : compte tiré
  // dans l'intervalle du cadre, boucle <= comme dans le code,
  // extrémités débordant le champ d'une unité, épaisseurs gaussiennes.
  strokeCap(ROUND);
  const lignes = floor(random(cadre.lignesMin, cadre.lignesMax));
  for (let i = 0; i <= lignes; i++) {
    stroke(couleurCadre(cadre));
    strokeWeight(max(cadre.epaisseurMin,
                     randomGaussian(cadre.epaisseurMoyenne, cadre.epaisseurSigma)));
    line(random(-UNITE, width + UNITE), random(-UNITE, height + UNITE),
         random(-UNITE, width + UNITE), random(-UNITE, height + UNITE));
  }
  // Les cercles ensuite, sur la grille 3 × 3 du gabarit : chaque case
  // se remplit selon la probabilité du cadre, le diamètre se tire dans
  // les tailles du cadre, la couleur suit les familles gaussiennes.
  const colonnes = [width / 4, width / 2, 3 * width / 4];
  const rangees = [height / 4, height / 2, 3 * height / 4];
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 3; i++) {
      if (random() > cadre.probabiliteCercle) continue;
      const c = couleurCadre(cadre);
      stroke(c);
      fill(c);
      circle(colonnes[i], rangees[j], random(cadre.taillesCercles));
    }
  }
  strokeWeight(UNITE / 75);
}

// —————————————————————————————————————————————————————————————————————————————

function keyPressed() {
  if (key === 'e' || key === 'E') {
    saveCanvas('Objeto ' + PARAMS.numero, 'png');
  }
}
