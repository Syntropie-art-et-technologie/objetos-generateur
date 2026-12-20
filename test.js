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
verifier('mode sériel à cadre fixe présent',
  /compositionSerielleCadre/.test(source) && /CADRE_SEGMENT/.test(source) && /DERIVES_CADRE/.test(source));
verifier('mode sériel à composition figée retiré de la continuation',
  !/ETAT_147/.test(source) && !/MUTATIONS_SERIELLES/.test(source));
verifier('cadre du segment : probabilité, tailles et compte de lignes du code',
  /probabiliteCercle: 0\.5/.test(source) && /taillesCercles: \[200, 100, 50\]/.test(source)
  && /lignesMin: 1/.test(source) && /lignesMax: 10/.test(source));
verifier('familles gaussiennes de l’Objet 93 dans le cadre',
  /\[190, 30\], \[12, 50\], \[12, 50\]/.test(source)
  && /\[25, 25\], \[128, 30\], \[25, 25\]/.test(source)
  && /\[255, 30\], \[255, 30\], \[25, 25\]/.test(source));
verifier('table des dérives du cadre : une entrée par numéro (148, 149, 150)',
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

// 3. Continuation sérielle à cadre fixe : rendus 148 → 150 en mode seriel-cadre
console.log('Continuation sérielle à cadre fixe (mode seriel-cadre, segment 138–147) :');
const sortieCadre = execFileSync('node',
  ['rendu.js', '--sortie=exports-test-seriel', '148:seriel-cadre', '149:seriel-cadre', '150:seriel-cadre'],
  { cwd: __dirname, encoding: 'utf8' });
const rapportsCadre = sortieCadre.trim().split('\n').map((l) => JSON.parse(l));
verifier('trois rapports de rendu seriel-cadre', rapportsCadre.length === 3, rapportsCadre.length + ' objets');
for (const r of rapportsCadre) {
  verifier(`Objeto ${r.numero} (seriel-cadre) — dimensions et fond`,
    r.largeur === 800 && r.hauteur === 1000 && JSON.stringify(r.fond) === '[137,207,240]',
    `${r.largeur} × ${r.hauteur}, fond ` + r.fond.join(', '));
}
// Déterminisme du tirage : le même numéro, rendu deux fois, donne le même fichier.
execFileSync('node', ['rendu.js', '--sortie=exports-test-determinisme', '148:seriel-cadre'],
  { cwd: __dirname, encoding: 'utf8' });
try {
  const scriptPy = `
from PIL import Image
import numpy as np, json, hashlib
d = 'exports-test-seriel'
FOND = np.array([137, 207, 240])
BASES = [np.array([190, 12, 12]), np.array([0, 128, 0]), np.array([255, 255, 0])]
def charge(chemin):
    return np.asarray(Image.open(chemin).convert('RGB')).astype(int)
imgs = {n: charge(f'{d}/Objeto {n}.png') for n in (148, 149, 150)}
def diff(a, b):
    return float(np.mean(np.any(np.abs(imgs[a] - imgs[b]) > 12, axis=-1)))
def parente(img):
    # Parenté au cadre : le fond domine chaque coin (au moins la moitié
    # d'une fenêtre de 21x21 pixels au fond exact — les lignes du cadre
    # débordent le champ et traversent parfois un coin, comme dans le
    # code de l'Objet 93), et couleur de chaque centre de la grille 3x3
    # à distance de Tchebychev <= 150 d'une couleur de la palette du
    # gabarit (ou fond, case vide traversée d'antialiasing léger).
    fond_ok = True
    for cy, cx in ((0, 0), (0, 779), (979, 0), (979, 779)):
        fenetre = img[cy:cy + 21, cx:cx + 21]
        part_fond = float(np.mean(np.all(fenetre == FOND, axis=-1)))
        if part_fond < 0.5:
            fond_ok = False
    centres_ok = True
    for gy in (250, 500, 750):
        for gx in (200, 400, 600):
            px = img[gy, gx]
            if np.all(np.abs(px - FOND) <= 24):
                continue
            if not any(np.max(np.abs(px - b)) <= 150 for b in BASES):
                centres_ok = False
    return fond_ok and centres_ok
def md5(chemin):
    return hashlib.md5(open(chemin, 'rb').read()).hexdigest()
print(json.dumps({'148-149': diff(148, 149), '149-150': diff(149, 150),
                  'parente': {str(n): parente(imgs[n]) for n in (148, 149, 150)},
                  'md5_148': md5(f'{d}/Objeto 148.png'),
                  'md5_148_bis': md5('exports-test-determinisme/Objeto 148.png')}))
`;
  const resPy = execFileSync('python3', ['-c', scriptPy], { cwd: __dirname, encoding: 'utf8' });
  const mes = JSON.parse(resPy.trim().split('\n').pop());
  for (const cle of ['148-149', '149-150']) {
    verifier(`distinctivité ${cle} : compositions nouvelles`,
      mes[cle] > 0.15, (mes[cle] * 100).toFixed(1) + ' % de pixels différents (> 15 %)');
  }
  for (const n of ['148', '149', '150']) {
    verifier(`parenté ${n} : fond et palette du cadre`, mes.parente[n] === true,
      'fond dominant aux coins, centres de grille dans la palette élargie');
  }
  verifier('tirage reproductible : Objeto 148 rendu deux fois, fichiers identiques',
    mes.md5_148 === mes.md5_148_bis, 'MD5 ' + mes.md5_148);
} catch (e) {
  verifier('mesures de distinctivité et de parenté par Python/PIL', false, e.message.split('\n')[0]);
}

console.log(echecs === 0 ? '\nTOUS LES TESTS PASSENT' : `\n${echecs} ÉCHEC(S)`);
process.exit(echecs === 0 ? 0 : 1);
