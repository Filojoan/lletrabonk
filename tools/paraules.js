#!/usr/bin/env node
// Regenera docs/paraules.md a partir de la llista ETYPES de js/dades.js i comprova la llista.
// Ús: node tools/paraules.js
const fs = require('fs');
const path = require('path');

const arrel = path.join(__dirname, '..');
const js = fs.readFileSync(path.join(arrel, 'js', 'dades.js'), 'utf8');

const bloc = (nom) => {
  const m = js.match(new RegExp('const ' + nom + '=(\\{[\\s\\S]*?\\n\\});'));
  if (!m) throw new Error('No trobo ' + nom + ' dins js/dades.js');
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
o += 'Generada automàticament amb `node tools/paraules.js` a partir de `js/dades.js`. No l\'editis a mà: canvia la llista `ETYPES` i torna a executar l\'eina.\n';
// Significat del signe de cada categoria (camp `ic`), validat per l'autor el 23-12-2026
const SIGNES = {
  barb: 'Lletra del castellà que el català no té', falta: 'Una lletra accentuada', calc: "«Igual que»: copia l'estructura del castellà",
  doble: 'Dues lletres', angl: 'En català, només surt en manlleus i noms estrangers', dier: 'Una lletra amb dièresi', guio: 'El guionet mateix',
  bv: 'Una de les dues lletres', gal: 'Lletra pròpia del francès', ital: 'Per la doble zeta italiana (*pizza*)',
};
const cats = Object.keys(ETYPES).filter((k) => !ETYPES[k].noGloss);
for (const k of cats) if (!SIGNES[k]) console.error('ATENCIÓ: falta el significat del signe de', k);
o += '\n## Signes de les categories\n\nCada paraula porta un signe a la cantonada que n\'indica la categoria, per no dependre només del color. Signes validats per l\'autor el 23-12-2026.\n\n| Signe | Categoria | Per què | Paraules |\n|:-:|---|---|--:|\n';
for (const k of cats) o += `| **${ETYPES[k].ic}** | ${ETYPES[k].name} | ${SIGNES[k] || ''} | ${Object.keys(ETYPES[k].words).length} |\n`;
let n = 0;
for (const k in ETYPES) {
  const T = ETYPES[k];
  if (T.noGloss) continue;
  o += `\n## ${T.name}\n\nSigne: **${T.ic}** · Clau: \`${k}\` · Comportament: ${BEH[T.beh].toLowerCase()}.\n\n| Error | Forma correcta |\n|---|---|\n`;
  for (const w in T.words) { o += `| ${w} | ${T.words[w]} |\n`; n++; }
}
o += `\nTotal: ${n} paraules.\n`;
fs.writeFileSync(path.join(arrel, 'docs', 'paraules.md'), o);
console.log(`docs/paraules.md actualitzat: ${n} paraules.`);
