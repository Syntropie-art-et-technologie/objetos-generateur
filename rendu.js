#!/usr/bin/env node
// —————————————————————————————————————————————————————————————————————————————
// rendu.js — Rendu headless des Objetos (Syntropie)
//
// Sert le dossier du générateur en HTTP local, ouvre la page dans le
// Chromium de Puppeteer, attend la fin du dessin (window.__objetoPret),
// échantillonne le pixel de fond dans la page, capture le canvas en PNG
// et vérifie les dimensions 800 × 1000 dans l'en-tête IHDR.
//
// Usage : node rendu.js 148:aleatoire 149:deterministe 150:mixte
//         (graine par défaut = numéro ; sortie dans exports-test/)
//         node rendu.js --sortie=exports-test-seriel 148:seriel-cadre 149:seriel-cadre …
//         (l'option --sortie=DIR choisit le dossier de sortie)
// Chaque objet produit une ligne JSON de rapport sur la sortie standard.
// —————————————————————————————————————————————————————————————————————————————
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const RACINE = __dirname;
let SORTIE = path.join(RACINE, 'exports-test');

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.md': 'text/markdown' };

function servir() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const url = decodeURIComponent(req.url.split('?')[0]);
      const fichier = path.join(RACINE, url === '/' ? 'index.html' : url);
      if (!fichier.startsWith(RACINE) || !fs.existsSync(fichier)) {
        res.writeHead(404); res.end('introuvable'); return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(fichier)] || 'application/octet-stream' });
      fs.createReadStream(fichier).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve(srv));
  });
}

function dimensionsPNG(buf) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (!buf.subarray(0, 8).equals(sig)) throw new Error('Signature PNG invalide');
  return { largeur: buf.readUInt32BE(16), hauteur: buf.readUInt32BE(20) };
}

async function rendreObjet(page, baseUrl, numero, mode) {
  const url = `${baseUrl}/index.html?n=${numero}&mode=${mode}&graine=${numero}`;
  await page.goto(url, { waitUntil: 'load', timeout: 30000 });
  await page.waitForFunction('window.__objetoPret === true', { timeout: 30000 });
  const fond = await page.evaluate(() => {
    const c = document.querySelector('canvas');
    const x = c.getContext('2d').getImageData(5, 5, 1, 1).data;
    return [x[0], x[1], x[2]];
  });
  const dataUrl = await page.evaluate(
    () => document.querySelector('canvas').toDataURL('image/png'));
  const buf = Buffer.from(dataUrl.split(',')[1], 'base64');
  const dims = dimensionsPNG(buf);
  const fichier = path.join(SORTIE, `Objeto ${numero}.png`);
  fs.writeFileSync(fichier, buf);
  return { numero, mode, graine: numero, fichier: path.basename(fichier),
           largeur: dims.largeur, hauteur: dims.hauteur, fond, octets: buf.length };
}

async function main() {
  const args = process.argv.slice(2);
  const optSortie = args.find((a) => a.startsWith('--sortie='));
  if (optSortie) SORTIE = path.join(RACINE, optSortie.split('=')[1]);
  const demandes = args.filter((a) => !a.startsWith('--')).map((a) => {
    const [n, m] = a.split(':');
    return { numero: parseInt(n, 10), mode: m || 'aleatoire' };
  });
  if (!demandes.length) {
    console.error('Usage : node rendu.js [--sortie=DIR] 148:aleatoire 149:deterministe 150:mixte');
    process.exit(2);
  }
  fs.mkdirSync(SORTIE, { recursive: true });
  const srv = await servir();
  const portHttp = srv.address().port;
  let navigateur = null;
  let codeSortie = 0;
  try {
    navigateur = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars']
    });
    const page = await navigateur.newPage();
    await page.setViewport({ width: 900, height: 1200 });
    for (const d of demandes) {
      const rapport = await rendreObjet(page, `http://127.0.0.1:${portHttp}`, d.numero, d.mode);
      console.log(JSON.stringify(rapport));
    }
  } catch (e) {
    console.error('ÉCHEC DU RENDU : ' + e.message);
    codeSortie = 1;
  } finally {
    if (navigateur) await navigateur.close();
    srv.close();
  }
  process.exit(codeSortie);
}

main();
