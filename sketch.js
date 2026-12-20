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
// Paramètres d'URL : ?n=148&mode=aleatoire|deterministe|mixte|seriel&graine=148
// Le mode « seriel » continue la série depuis son dernier fait réel,
// l'Objeto 147 : état paramétrique reconstruit de cet export, puis une
// seule mutation mesurée par numéro (voir la section Mode sériel).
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
  } else if (PARAMS.mode === 'seriel') {
    compositionSerielle(PARAMS.numero);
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

// —————————————————————————————————————————————————————————————————————————————
// Mode sériel graduel — la continuation de la série depuis son dernier fait
//
// Consigne de Jackson (20 décembre 2026, 07:23 et 07:25) : la séquence se
// respecte ; les changements viennent de forme gradative, sans changements
// brusques ; la continuation part du dernier fait réel — l'Objeto 147 et
// le processus exact qui l'a produit — et chaque numéro suivant applique
// un changement minimal unique, les nouveautés entrant très lentement.
//
// L'étude de sérialisation (document de chantier, section « Sérialisation
// — loi de gradualité ») dégage la loi historique de la série : à
// l'intérieur d'un régime, un seul paramètre bouge à la fois ; les
// nouveautés entrent en marge et en petit, puis grandissent lentement
// (le triangle : point solitaire à l'Objet 21, rangée du bas de la grille
// à l'Objet 44, moitié des cellules à l'Objet 51 ; les lignes : deux à
// l'Objet 125, champ entier au segment 138–147) ; les dérives continues
// avancent par petits pas réguliers (le carré des Objets 4 à 9 perd
// environ la moitié de son côté à chaque pas).
//
// Le segment 138–147 vit du processus « cercles libres et lignes
// diagonales aux couleurs élargies » : chaque numéro historique y est un
// tirage complet de la même grammaire. La continuation resserre la loi à
// son expression la plus stricte : l'état paramétrique de l'Objeto 147,
// reconstruit depuis son export réel (mesures : centres, diamètres et
// couleurs échantillonnés sur le fichier), puis UNE mutation par numéro,
// tirée de la table ci-dessous. La chaîne est déterministe de proche en
// proche : l'état du numéro N applique à l'état de base les mutations des
// numéros 148 à N, dans l'ordre. La graine reste le numéro, par cohérence
// avec le reste du générateur ; le dessin sériel, entièrement décrit par
// l'état, vit sans tirage aléatoire.
// —————————————————————————————————————————————————————————————————————————————

// État de l'Objeto 147, reconstruit depuis l'export réel du dossier Drive
// Design > Objetos (800 × 1000, fond bleu). Ordre de dessin : les lignes
// d'abord (extrémités arrondies), les cercles ensuite, pleins.
const ETAT_147 = {
  lignes: [
    // Grande diagonale verte, du haut-droite vers le bas-gauche.
    { x1: 670, y1: 0, x2: 72, y2: 1000, epaisseur: 22, couleur: [0, 140, 70] },
    // Écho court de la diagonale verte, segment parallèle décalé.
    { x1: 262, y1: 752, x2: 233, y2: 822, epaisseur: 18, couleur: [0, 140, 70] },
    // Grande diagonale orange rouille, du bord gauche vers le bas.
    { x1: -37, y1: 370, x2: 509, y2: 1010, epaisseur: 46, couleur: [190, 65, 0] },
    // Bande jaune du coin haut-droit, entrée par le haut, sortie par la droite.
    { x1: 590, y1: -15, x2: 815, y2: 155, epaisseur: 55, couleur: [255, 255, 30] },
    // Bande jaune descendante, derrière le grand cercle, sortie en bas-droite.
    { x1: 575, y1: -10, x2: 800, y2: 810, epaisseur: 55, couleur: [255, 255, 30] },
    // Segment jaune dont l'extrémité arrondie paraît au-dessus du grand cercle.
    { x1: 560, y1: 55, x2: 592, y2: 265, epaisseur: 40, couleur: [255, 255, 30] },
    // Ligne magenta verticale, à droite du cercle jaune central.
    { x1: 448, y1: 395, x2: 448, y2: 726, epaisseur: 20, couleur: [195, 45, 115] },
    // Ligne rouge fine, du cercle jaune vers le grand cercle.
    { x1: 388, y1: 462, x2: 562, y2: 328, epaisseur: 8, couleur: [200, 40, 30] },
    // Deux lignes fines jaune pâle, traversées légères du champ.
    { x1: 110, y1: 320, x2: 800, y2: 437, epaisseur: 2, couleur: [215, 238, 150] },
    { x1: 228, y1: 414, x2: 738, y2: 617, epaisseur: 2, couleur: [215, 238, 150] }
  ],
  cercles: [
    // Grand cercle vert foncé, haut-droite.
    { x: 600, y: 250, d: 200, couleur: [40, 107, 0] },
    // Cercle jaune central.
    { x: 400, y: 500, d: 100, couleur: [255, 229, 16] },
    // Cercle vert vif, bas-centre.
    { x: 400, y: 750, d: 100, couleur: [9, 190, 16] }
  ]
};

// La table des mutations graduelles : une entrée par numéro, un seul
// geste par entrée, d'amplitude mesurée. Les gestes futurs s'ajoutent à
// la suite, un par numéro, en gardant plusieurs numéros de stabilisation
// entre deux nouveautés.
const MUTATIONS_SERIELLES = [
  {
    numero: 148,
    geste: 'Dérive de taille — le cercle jaune central grandit d\u2019un pas : diamètre 100 → 110.',
    appliquer(e) { e.cercles[1].d = 110; }
  },
  {
    numero: 149,
    geste: 'Dérive de position — la ligne magenta glisse de 12 px vers la droite.',
    appliquer(e) { e.lignes[6].x1 += 12; e.lignes[6].x2 += 12; }
  },
  {
    numero: 150,
    geste: 'Dérive d\u2019épaisseur — la diagonale orange rouille s\u2019épaissit d\u2019un pas : 46 → 52.',
    appliquer(e) { e.lignes[2].epaisseur = 52; }
  }
];

function etatSeriel(numero) {
  const e = JSON.parse(JSON.stringify(ETAT_147));
  for (const m of MUTATIONS_SERIELLES) {
    if (numero >= m.numero) m.appliquer(e);
  }
  return e;
}

function compositionSerielle(numero) {
  const etat = etatSeriel(numero);
  strokeCap(ROUND);
  for (const l of etat.lignes) {
    stroke(l.couleur[0], l.couleur[1], l.couleur[2]);
    strokeWeight(l.epaisseur);
    line(l.x1, l.y1, l.x2, l.y2);
  }
  noStroke();
  for (const c of etat.cercles) {
    fill(c.couleur[0], c.couleur[1], c.couleur[2]);
    circle(c.x, c.y, c.d);
  }
  strokeWeight(UNITE / 75);
}

// —————————————————————————————————————————————————————————————————————————————

function keyPressed() {
  if (key === 'e' || key === 'E') {
    saveCanvas('Objeto ' + PARAMS.numero, 'png');
  }
}
