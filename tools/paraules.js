#!/usr/bin/env node
// Regenera docs/paraules.md a partir de la llista ETYPES de index.html i comprova la llista.
// Ús: node tools/paraules.js
const fs = require('fs');
const path = require('path');

const arrel = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(arrel, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
const js = scripts[scripts.length - 1][1];

const bloc = (nom) => {
  const m = js.match(new RegExp('const ' + nom + '=(\\{[\\s\\S]*?\\n\\});'));
  if (!m) throw new Error('No trobo ' + nom + ' dins index.html');
  return eval('(' + m[1] + ')');
};
const ETYPES = bloc('ETYPES');
const BEH = eval('(' + js.match(/const BEH_INFO=(\{[\s\S]*?\});/)[1] + ')');

// Comprovacions: cap error repetit i cap forma correcta que també surti com a error
const totes = {};
const repetides = [];
for (const k in ETYPES) {
  if (ETYPES[k].noGloss) continue;
  for (const w in ETYPES[k].words) {
    if (totes[w] !== undefined) repetides.push(w);
    totes[w] = ETYPES[k].words[w];
  }
}
const creuades = Object.values(totes).filter((c) => totes[c] !== undefined);
if (repetides.length) console.error('ATENCIÓ: errors repetits:', repetides.join(', '));
if (creuades.length) console.error('ATENCIÓ: formes correctes que també surten com a error:', creuades.join(', '));

let o = '# Paraules del joc\n\n';
o += 'Llista de tots els errors que apareixen com a enemics, amb la forma correcta que es mostra quan es corregeixen.\n';
o += 'Generada automàticament amb `node tools/paraules.js` a partir de `index.html`. No l\'editis a mà: canvia la llista `ETYPES` i torna a executar l\'eina.\n';
let n = 0;
for (const k in ETYPES) {
  const T = ETYPES[k];
  if (T.noGloss) continue;
  o += `\n## ${T.name}\n\nClau: \`${k}\` · Comportament: ${BEH[T.beh].toLowerCase()}.\n\n| Error | Forma correcta |\n|---|---|\n`;
  for (const w in T.words) { o += `| ${w} | ${T.words[w]} |\n`; n++; }
}
o += `\nTotal: ${n} paraules.\n`;
fs.writeFileSync(path.join(arrel, 'docs', 'paraules.md'), o);
console.log(`docs/paraules.md actualitzat: ${n} paraules.`);
