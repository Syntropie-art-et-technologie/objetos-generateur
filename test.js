#!/usr/bin/env node
// —————————————————————————————————————————————————————————————————————————————
// test.js — Vérifications du générateur Objetos (Syntropie)
//   1. La grammaire reconnue vit dans sketch.js (constantes et fonctions).
//   2. Le rendu des trois objets de test (148 aléatoire, 149 déterministe,
//      150 mixte) produit des PNG nommés « Objeto N.png », de dimensions
//      800 × 1000, au fond bleu exact (137, 207, 240).
// Usage : node test.js
// —————————————————————————————————————————————————————————————————————————————
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

let echecs = 0;
function verifier(nom, condition, detail) {
  console.log((condition ? '  ✓ ' : '  ✗ ') + nom + (detail ? ' — ' + detail : ''));
  if (!condition) echecs++;
}

// 1. Grammaire dans le code source
const source = fs.readFileSync(path.join(__dirname, 'sketch.js'), 'utf8');
console.log('Grammaire reconnue dans sketch.js :');
verifier('unité = 200', /const UNITE = 200/.test(source));
verifier('canvas 800 × 1000', /createCanvas\(800, 1000\)/.test(source));
verifier('fond bleu (137, 207, 240)', /FOND = \[137, 207, 240\]/.test(source));
verifier('encre (0, 0, 26)', /ENCRE = \[0, 0, 26\]/.test(source));
verifier('strokeWeight(unité/75)', /strokeWeight\(UNITE \/ 75\)/.test(source));
verifier('rectMode(CENTER)', /rectMode\(CENTER\)/.test(source));
verifier('formule lado = altura * 2 / sqrt(3)', /altura \* 2 \/ Math\.sqrt\(3\)/.test(source));
verifier('fonctions desenhar_triangulo et triangulo',
  /function desenhar_triangulo/.test(source) && /function triangulo/.test(source));
verifier('couleurs rouge/vert/jaune du gabarit',
  /\[190, 12, 12\]/.test(source) && /\[0, 128, 0\]/.test(source) && /\[255, 255, 0\]/.test(source));
verifier('randomGaussian (mode Objet 93)', /randomGaussian\(10, 20\)/.test(source));
verifier('trois modes présents',
  /compositionAleatoire/.test(source) && /compositionDeterministe/.test(source) && /compositionMixte/.test(source));
verifier('mode sériel graduel présent',
  /compositionSerielle/.test(source) && /ETAT_147/.test(source) && /MUTATIONS_SERIELLES/.test(source));
verifier('état sériel : trois cercles et dix lignes de l\u2019Objet 147',
  (source.match(/epaisseur:/g) || []).length >= 10 && /\[40, 107, 0\]/.test(source)
  && /\[255, 229, 16\]/.test(source) && /\[9, 190, 16\]/.test(source));
verifier('table des mutations : une entrée par numéro (148, 149, 150)',
  /numero: 148/.test(source) && /numero: 149/.test(source) && /numero: 150/.test(source));

// 2. Rendu et fichiers produits
console.log('Rendu des objets de test :');
const sortie = execFileSync('node', ['rendu.js', '148:aleatoire', '149:deterministe', '150:mixte'],
  { cwd: __dirname, encoding: 'utf8' });
const rapports = sortie.trim().split('\n').map((l) => JSON.parse(l));
verifier('trois rapports de rendu', rapports.length === 3, rapports.length + ' objets');
for (const r of rapports) {
  verifier(`Objeto ${r.numero} (${r.mode}) — nommage`,
    r.fichier === `Objeto ${r.numero}.png`, r.fichier);
  verifier(`Objeto ${r.numero} — dimensions 800 × 1000`,
    r.largeur === 800 && r.hauteur === 1000, `${r.largeur} × ${r.hauteur}`);
  verifier(`Objeto ${r.numero} — fond bleu exact`,
    JSON.stringify(r.fond) === '[137,207,240]', 'pixel (5,5) = ' + r.fond.join(', '));
  const chemin = path.join(__dirname, 'exports-test', r.fichier);
  verifier(`Objeto ${r.numero} — fichier présent`, fs.existsSync(chemin),
    fs.existsSync(chemin) ? fs.statSync(chemin).size + ' octets' : 'absent');
}

// 3. Chaîne sérielle graduelle : rendus 147 → 150 en mode seriel
console.log('Chaîne sérielle graduelle (mode seriel, depuis l\u2019Objet 147) :');
const sortieSeriel = execFileSync('node',
  ['rendu.js', '--sortie=exports-test-seriel', '147:seriel', '148:seriel', '149:seriel', '150:seriel'],
  { cwd: __dirname, encoding: 'utf8' });
const rapportsSeriel = sortieSeriel.trim().split('\n').map((l) => JSON.parse(l));
verifier('quatre rapports de rendu sériel', rapportsSeriel.length === 4, rapportsSeriel.length + ' objets');
for (const r of rapportsSeriel) {
  verifier(`Objeto ${r.numero} (seriel) — dimensions et fond`,
    r.largeur === 800 && r.hauteur === 1000 && JSON.stringify(r.fond) === '[137,207,240]',
    `${r.largeur} × ${r.hauteur}, fond ` + r.fond.join(', '));
}
// Gradualité mesurée : part de pixels différents entre numéros consécutifs.
// Chaque pas change peu (moins de 3 % du champ), chaque pas change quelque
// chose (plus de 0,05 %), et l'écart cumulé 147 → 150 reste mesuré (moins de 8 %).
try {
  const scriptPy = `
from PIL import Image
import numpy as np, json, sys
d = 'exports-test-seriel'
def charge(n):
    return np.asarray(Image.open(f'{d}/Objeto {n}.png').convert('RGB')).astype(int)
imgs = {n: charge(n) for n in (147, 148, 149, 150)}
def diff(a, b):
    return float(np.mean(np.any(np.abs(imgs[a] - imgs[b]) > 12, axis=-1)))
print(json.dumps({'147-148': diff(147, 148), '148-149': diff(148, 149),
                  '149-150': diff(149, 150), '147-150': diff(147, 150)}))
`;
  const resPy = execFileSync('python3', ['-c', scriptPy], { cwd: __dirname, encoding: 'utf8' });
  const diffs = JSON.parse(resPy.trim().split('\n').pop());
  for (const cle of ['147-148', '148-149', '149-150']) {
    verifier(`gradualité ${cle} : un changement minimal unique`,
      diffs[cle] > 0.0005 && diffs[cle] < 0.03,
      (diffs[cle] * 100).toFixed(2) + ' % de pixels différents');
  }
  verifier('gradualité cumulée 147-150 : dérive lente',
    diffs['147-150'] < 0.08, (diffs['147-150'] * 100).toFixed(2) + ' % de pixels différents');
} catch (e) {
  verifier('mesure de gradualité par Python/PIL', false, e.message.split('\n')[0]);
}

console.log(echecs === 0 ? '\nTOUS LES TESTS PASSENT' : `\n${echecs} ÉCHEC(S)`);
process.exit(echecs === 0 ? 0 : 1);
