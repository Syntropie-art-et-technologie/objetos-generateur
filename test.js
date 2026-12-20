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

console.log(echecs === 0 ? '\nTOUS LES TESTS PASSENT' : `\n${echecs} ÉCHEC(S)`);
process.exit(echecs === 0 ? 0 : 1);
