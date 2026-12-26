#!/usr/bin/env node
// Proves automàtiques de Lletrabonk. Juga partides simulades sense navegador i repeteix els errors que ja s'han corregit.
// Ús:  node tools/prova.js             totes les proves (menys d'un minut)
//      node tools/prova.js partides    només les partides simulades (la part lenta)
//      node tools/prova.js regles      tota la resta (uns segons)
//      node tools/prova.js empremta    només les xifres de les partides amb llavor fixa (per comparar dues versions)
// Cal passar-les abans de cada publicació. No necessita cap instal·lació ni connexió, i no toca cap fitxer.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const arrel = path.resolve(process.env.LB_ARREL || path.join(__dirname, '..'));
const html = fs.readFileSync(path.join(arrel, 'index.html'), 'utf8');

// Codi del joc: els fitxers de les etiquetes <script src>, en ordre.
const fitxers = [...html.matchAll(/<script src="([^"?]+)[^"]*"><\/script>/g)].map((m) => m[1]);
const codi = fitxers.map((f) => new vm.Script(fs.readFileSync(path.join(arrel, f), 'utf8'), { filename: f }));
if (!codi.length) { console.error('No trobo cap <script src> a index.html'); process.exit(1); }

const IMATGES = new Set(); // totes les imatges que el joc demana durant les proves
const AUTORS = ['fabra', 'llull', 'tirant', 'rodoreda', 'verdaguer', 'march', 'costa', 'salva', 'catala'];
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

// ----- navegador de mentida -----
const llapis = new Proxy({ letterSpacing: '0px', globalAlpha: 1 }, {
  get(t, k) { if (k in t) return t[k]; if (k === 'measureText') return (s) => ({ width: String(s).length * 8 }); if (k === 'createLinearGradient' || k === 'createRadialGradient') return (...n) => { if (!n.every(Number.isFinite)) throw new Error('degradat invàlid: ' + n); return { addColorStop() {} }; }; return () => ({}); },
  set(t, k, v) { if (typeof v === 'number' && !Number.isFinite(v)) throw new Error('llenç: ' + String(k) + ' = ' + v); t[k] = v; return true; },
});
function element() {
  const cl = new Set(), ev = {};
  return { style: {}, dataset: {}, children: [], textContent: '', innerHTML: '', value: '', hidden: false, _ev: ev,
    classList: { add: (x) => cl.add(x), remove: (x) => cl.delete(x), contains: (x) => cl.has(x), toggle: (x, f) => { const on = f === undefined ? !cl.has(x) : f; if (on) cl.add(x); else cl.delete(x); } },
    addEventListener(t, f) { (ev[t] = ev[t] || []).push(f); }, querySelector: () => null, focus() {}, blur() {}, remove() {}, select() {}, setPointerCapture() {}, getContext: () => llapis };
}
// ls: localStorage compartit (un objecte normal). xarxa: funció que fa de servidor. llavor: nombres a l'atzar repetibles.
function obre({ ls = {}, xarxa, llavor, finestres = [] } = {}) {
  const els = {}, ev = {}, dev = {}, rellotge = { ara: 0 };
  const M = {}; for (const k of Object.getOwnPropertyNames(Math)) M[k] = Math[k];
  if (llavor !== undefined) { let a = llavor >>> 0; M.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const f = {};
  const emet = (k) => { for (const o of finestres) if (o !== f) for (const g of o.ev.storage || []) g({ key: k }); };
  const w = { console, Math: M, JSON, Date, Promise, setTimeout: (g, ms) => { const t = setTimeout(g, ms); if (t.unref && ms > 5000) t.unref(); return t; }, clearTimeout, AbortController, btoa, atob, escape, unescape, encodeURIComponent, decodeURIComponent,
    performance: { now: () => rellotge.ara }, requestAnimationFrame() {}, fetch: xarxa || (() => Promise.reject(new Error('sense connexió'))),
    localStorage: { getItem: (k) => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); emet(k); }, removeItem: (k) => { delete ls[k]; emet(k); } },
    Image: class { set src(v) { this._src = v; IMATGES.add(v); } addEventListener() {} }, navigator: {}, innerWidth: 1366, innerHeight: 768, devicePixelRatio: 1,
    addEventListener(t, g) { (ev[t] = ev[t] || []).push(g); } };
  w.window = w;
  w.document = { hidden: false, body: element(), activeElement: null, getElementById: (i) => { if (!html.includes(`id="${i}"`)) throw new Error('No hi ha cap element amb id ' + i); return els[i] || (els[i] = element()); },
    createElement: element, querySelectorAll: () => [], addEventListener(t, g) { (dev[t] = dev[t] || []).push(g); } };
  vm.createContext(w);
  const abans = new Set(Object.getOwnPropertyNames(w));
  let L = null;
  for (const c of codi) { c.runInContext(w); if (w.__lletrabonk) L = w.__lletrabonk; }
  if (!L) throw new Error('No trobo l\'objecte intern del joc');
  const globals = Object.getOwnPropertyNames(w).filter((k) => !abans.has(k));
  Object.assign(f, { w, L, els, ev, dev, ls, rellotge, globals, doc: w.document,
    dispara: (t, e = {}) => { for (const g of ev[t] || []) g(Object.assign({ preventDefault() {}, stopPropagation() {} }, e)); },
    disparaDoc: (t, e = {}) => { for (const g of dev[t] || []) g(Object.assign({ preventDefault() {}, stopPropagation() {} }, e)); } });
  finestres.push(f);
  return f;
}
const jugar = (f, autor) => { f.L.save.unlocked[autor || 'fabra'] = true; f.L.set({ selChar: autor || 'fabra' }); f.L.startRun(); return f.L.G; };

// ----- jugador simulat -----
function partida(autor, segons, { llavor, invulnerable = false, limitMs = 20000 } = {}) {
  const f = obre({ llavor }), L = f.L; jugar(f, autor);
  const rnd = f.w.Math.random, t0 = Date.now(); let n = 0, maxE = 0, lent = 0;
  while (L.G && L.G.t < segons && Date.now() - t0 < limitMs) {
    f.rellotge.ara += 1000 / 30; n++; const G = L.G, p = G.p;
    if (L.state === 'playing') {
      if (invulnerable) p.maxHp = p.hp = 1e15;
      L.keys.clear(); const T = G.portal || G.chests[0] || G.objs.find((o) => !o.dead);
      const a = T ? Math.atan2(T.y - p.y, T.x - p.x) : G.t * .4;
      if (Math.cos(a) > .3) L.keys.add('KeyD'); if (Math.cos(a) < -.3) L.keys.add('KeyA'); if (Math.sin(a) > .3) L.keys.add('KeyS'); if (Math.sin(a) < -.3) L.keys.add('KeyW');
      const w0 = performance.now(); L.update(1 / 30); lent = Math.max(lent, performance.now() - w0);
      if (n % 45 === 0) L.render(1 / 30);
      maxE = Math.max(maxE, G.enemies.length);
      if (!Number.isFinite(p.x + p.y + p.hp)) throw new Error('jugador invàlid als ' + G.t);
      for (const e of G.enemies) if (!Number.isFinite(e.x + e.y) || Number.isNaN(e.hp)) throw new Error('enemic invàlid: ' + e.type + ' ' + (e.bk || ''));
      for (const w of G.weapons) if (w.lvl > 10) throw new Error('arma per sobre del nivell 10');
      for (const id in G.tomes) if (G.tomes[id] > 10) throw new Error('tom per sobre de 10');
      if (G.weapons.length > G.maxW || G.maxW > 9) throw new Error('massa espais d\'arma');
      if (G.vit < 0 || G.vit > 100) throw new Error('vitalitat fora de 0-100');
    } else if (L.state === 'levelup') { G.lvOpen = -1e9; L.choose(Math.floor(rnd() * 3)); }
    else if (L.state === 'choice') { G.lvOpen = -1e9; if (G.prejOpen) L.prejContinue(); else if (G.follet) { G.follet.sel = Object.keys(G.tomes).slice(0, 3); L.closeFollet(true); } else L.resolveChoice(rnd() < .75 ? 0 : 1); }
    else break;
  }
  return { f, G: L.G, maxE, lent };
}
const xifres = (r) => { const G = r.G; return [G.char.id, G.t.toFixed(3), G.chapter, G.level, G.kills, G.p.x.toFixed(4), G.p.y.toFixed(4), G.dealt.toExponential(9), G.weapons.map((w) => w.id + w.lvl).join('+'), G.enemies.length].join(' '); };

if (process.argv[2] === 'empremta') {
  // amb el número d'un autor (0-8) només juga la seva partida: així es poden fer en paral·lel
  AUTORS.forEach((a, i) => { if (process.argv[3] === undefined || +process.argv[3] === i) console.log(xifres(partida(a, 260, { llavor: 100 + i, invulnerable: true, limitMs: 1e9 }))); });
  process.exit(0);
}

// ----- proves -----
let mal = 0, be = 0;
async function prova(nom, fn) { try { const r = await fn(); be++; console.log('  bé   ' + nom + (r ? ' · ' + r : '')); } catch (e) { mal++; console.log('  MAL  ' + nom + '\n       ' + String(e.stack || e).split('\n').slice(0, 3).join('\n       ')); } }
const cal = (c, m) => { if (!c) throw new Error(m || 'no es compleix'); };
const resposta = (st, d) => ({ ok: st < 400, status: st, text: async () => JSON.stringify(d === undefined ? null : d) });
const sessio = (x) => JSON.stringify(Object.assign({ nom: 'prova', at: 'a0', rt: 'r0', exp: Date.now() / 1000 + 3600 }, x));

(async () => {
  const part = process.argv[2];
  if (part !== 'regles') {
  console.log('Partides simulades');
  for (const [i, a] of AUTORS.entries()) await prova(a, () => { const r = partida(a, 200, { llavor: 7 + i, limitMs: 6000 }); return `${Math.floor(r.G.t)} s, nivell ${r.G.level}, ${r.G.kills} errors`; });
  await prova('partida llarga amb portal i sala del prejudici', () => { const r = partida('costa', 2400, { llavor: 5, invulnerable: true, limitMs: 25000 }); cal(r.G.chapter >= 2, 'no ha passat del capítol I'); cal(r.G.prejWins >= 1, 'cap prejudici vençut'); return `capítol ${r.G.chapter}, nivell ${r.G.level}, ${r.maxE} enemics alhora, pas més lent ${r.lent.toFixed(1)} ms`; });

  }
  if (part !== 'partides') {
  console.log('Fitxers');
  await prova('totes les imatges, estils i tipografies existeixen', () => {
    const f = obre(); for (let c = 1; c < 5; c++) f.L.loadBosses(c); for (let i = 0; i < 10; i++) f.L.loadTerra(i); const L = f.L;
    const css = [...html.matchAll(/<link rel="stylesheet" href="([^"?]+)/g)].map((m) => m[1]); cal(css.length, 'cap full d\'estils');
    const tot = new Set([...IMATGES, ...css, ...Object.values(L.PORTRAITS), ...[...html.matchAll(/<img src="([^"]+)"/g)].map((m) => m[1])]);
    for (const c of css) for (const m of fs.readFileSync(path.join(arrel, c), 'utf8').matchAll(/url\("?([^")]+)/g)) if (!m[1].startsWith('data:')) tot.add(path.join(path.dirname(c), m[1]));
    const falten = [...tot].filter((x) => !fs.existsSync(path.join(arrel, x))); cal(!falten.length, 'falten: ' + falten.join(', '));
    for (const k in L.BOSS_SPRITES) cal(IMATGES.has('assets/caps/' + k + '.webp'), 'cap sense carregar: ' + k); return tot.size + ' fitxers'; });
  console.log('Regles i partida');
  await prova('dos objectes alhora: no es perd la tria del Diccionari', () => { const f = obre(), G = jugar(f), L = f.L; G.objs.push({ kind: 'dicc', x: 0, y: 0, ph: 0, prog: 0, word: 'bueno', dead: false }, { kind: 'pacte', x: 0, y: 0, ph: 0, prog: 0, word: 'bueno', dead: false }); f.rellotge.ara = 1000; L.update(1 / 60); cal(L.state === 'levelup' && G.pickMode === 'dict' && !G.choice); f.rellotge.ara = 2000; L.choose(0); L.update(1 / 60); cal(L.state === 'choice' && G.choice, 'el segon objecte no ha esperat'); });
  await prova('el moviment continua després de triar carta', () => { const f = obre(), G = jugar(f), L = f.L; f.dispara('keydown', { code: 'KeyW' }); f.dispara('keydown', { code: 'KeyD' }); G.pending = 1; L.update(1 / 60); cal(L.state === 'levelup'); f.dispara('keyup', { code: 'KeyD' }); f.rellotge.ara = 1000; L.choose(0); cal(L.keys.has('KeyW') && !L.keys.has('KeyD')); f.dispara('blur'); cal(!L.keys.size); });
  await prova('un segon dit no pren la palanca', () => { const f = obre(); jugar(f); const c = f.els.c._ev, L = f.L, e = (id, x) => ({ pointerId: id, clientX: x, clientY: 0, pointerType: 'touch' }); c.pointerdown[0](e(1, 10)); c.pointerdown[0](e(2, 300)); cal(L.joy.id === 1 && L.joy.ox === 10); c.pointerup[0](e(2, 300)); cal(L.joy.active); c.pointerup[0](e(1, 10)); cal(!L.joy.active); });
  await prova('avís de topall als toms', () => { const f = obre(), G = jugar(f), L = f.L; cal(!L.tomeCapped('evasio')); G.p.evade = .6; cal(L.tomeCapped('evasio')); cal(!L.tomeCapped('forca')); });
  await prova('errors corregits: només compten les paraules errònies', () => { const f = obre(), G = jugar(f), L = f.L; const e = (t, w) => L.spawnEnemy(t, { x: 900, y: 900, word: w });
    L.killEnemy(e('bv', 'savata')); cal(G.kills === 1, 'savata: ' + G.kills); const m = G.enemies.filter((o) => o.type === 'mini'); cal(m.length === 2, 'no deixa la b i la v'); for (const o of m) L.killEnemy(o); cal(G.kills === 1, 'les lletres soltes compten');
    const b = L.makeBoss('follet', 900, 900, 10, false, 1); G.groups[1] = { name: 'x', max: 10, kind: 'follet' }; L.killEnemy(b); cal(G.kills === 1, 'el cap compta');
    for (const k of ['boutique', 'mozzarella']) cal(!(k in L.CORR), k + ' és al DIEC2'); });
  await prova('cap patró fet directament d\'una imatge (faria lent tot el llenç)', () => { for (const f of fitxers) for (const m of fs.readFileSync(path.join(arrel, f), 'utf8').matchAll(/createPattern\(([^,]+),/g)) cal(m[1] === 'c', f + ': createPattern(' + m[1] + ')'); });
  await prova('el detall baixa si els fotogrames triguen, i torna', () => { const f = obre(), G = jugar(f), L = f.L, P = L.PERF, D = L.DET, seg = (s, ms) => { for (let t = 0; t < s * 1000; t += ms) L.perfTick(2, ms); };
    seg(5, 16.7); cal(D.n === 0, 'baixa sense motiu'); seg(2.2, 110); cal(D.n === 1, 'no baixa: ' + D.n); D.canvi = false; seg(2.2, 40); cal(D.n === 2 && D.canvi, 'no abaixa la resolució'); const dpr = L.DPR; L.resize(); cal(L.DPR < dpr);
    const cap = P.cap; seg(2, 30); cal(P.cap === cap); seg(3, 30); cal(P.cap < cap, 'el límit d\'enemics no baixa'); seg(14, 16.7); cal(D.n === 1, 'no torna'); seg(14, 16.7); cal(D.n === 0); L.resize(); cal(L.DPR === dpr);
    const c2 = P.cap; seg(12, 33.4); cal(D.n === 0 && P.cap === c2, 'un mòbil limitat a 30 imatges no ha de perdre res'); cal(G === L.G); });
  await prova('cap cop no treu més del 65% de la vida', () => { const f = obre(), G = jugar(f), L = f.L, p = G.p; p.maxHp = p.hp = 100; p.armor = 0; p.evade = 0;
    p.inv = 0; L.hurtPlayer(1e6); cal(p.hp === 35, 'cop enorme: queda ' + p.hp); p.inv = 0; L.hurtPlayer(10); cal(p.hp === 25, 'cop petit: queda ' + p.hp); p.inv = 0; p.armor = 4; L.hurtPlayer(10); cal(p.hp === 19, 'armadura: queda ' + p.hp); p.inv = 0; L.hurtPlayer(1e6); cal(p.hp < 0, 'dos cops forts han de poder matar'); });
  console.log('Elements sòlids');
  const dins = (L, o, r) => { const s = L.solidAt(Math.floor(o.x / L.SOL_C), Math.floor(o.y / L.SOL_C)); return !!s && Math.hypot(o.x - s.x, o.y - s.y) < s.r + r - 1e-6; };
  const cerca = (L) => { for (let cx = 2; cx < 60; cx++) for (let cy = 2; cy < 9; cy++) { const s = L.solidAt(cx, cy); if (s) return s; } throw new Error('cap peça'); };
  const tranquil = (f, ch) => { const G = jugar(f), L = f.L; G.chapter = ch || 1; G.weapons.length = 0; G.p.maxHp = G.p.hp = 1e9; G.nextObj = 1e9; G.nextElite = 1e9; f.sensePartida = () => { G.spawnAcc = -1e9; G.xpNeed = 1e9; G.pending = 0; }; f.sensePartida(); return G; };
  await prova('peces: les vuit de cada època, separades i lluny de l\'inici', () => { const f = obre({ llavor: 1 }), L = f.L, G = tranquil(f); let n = 0, caselles = 0;
    for (let ch = 1; ch <= 20; ch++) { G.chapter = ch; const vistes = new Set();
      for (let cx = -15; cx < 15; cx++) for (let cy = -15; cy < 15; cy++) { caselles++; const s = L.solidAt(cx, cy); if (!s) continue; n++; vistes.add(s.sx);
        cal(Math.hypot(s.x, s.y) >= 220 + s.r, 'peça a l\'inici'); const m = Math.min(s.x - cx * L.SOL_C, s.y - cy * L.SOL_C, (cx + 1) * L.SOL_C - s.x, (cy + 1) * L.SOL_C - s.y); cal(m >= 90 + s.r - 1e-6, 'massa a prop de la vora: ' + m); }
      cal(vistes.size === 8, `capítol ${ch}: ${vistes.size} peces`); }
    cal(n / caselles > .4 && n / caselles < .5, 'densitat ' + n / caselles); return Math.round(n / caselles * 100) + '% de les caselles'; });
  await prova('el jugador no travessa cap peça, ni esquivant a tota velocitat', () => { const f = obre({ llavor: 2 }), L = f.L, G = tranquil(f), p = G.p; p.speedMul = 9;
    for (let ch = 1; ch <= 10; ch++) { G.chapter = ch; const s = cerca(L);
      for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12 + .01, D = s.r + p.r + 40; p.x = s.x + Math.cos(a) * D; p.y = s.y + Math.sin(a) * D; p.dashT = .18; p.dashDx = -Math.cos(a); p.dashDy = -Math.sin(a);
        for (let k = 0; k < 4; k++) { const ax = p.x, ay = p.y; f.sensePartida(); L.update(.05); cal(!dins(L, p, p.r), 'jugador dins');
          for (let t = 0; t <= 1; t += .02) { const q = { x: ax + (p.x - ax) * t, y: ay + (p.y - ay) * t }; cal(Math.hypot(q.x - s.x, q.y - s.y) > s.r * .5, 'l\'ha travessada'); } } } } });
  await prova('un enemic just darrere d\'una peça la voreja i arriba al jugador', () => { let pitjor = 0;
    for (let ch = 1; ch <= 10; ch++) for (const tipus of ['barb', 'falta', 'calc']) { const f = obre({ llavor: ch }), L = f.L, G = tranquil(f, ch), p = G.p, s = cerca(L), D = s.r + 60; p.x = s.x + D; p.y = s.y;
      const e = L.spawnEnemy(tipus, { x: s.x - D, y: s.y }); const recte = 2 * D / e.speed; let t = 0; for (; t < 30 && Math.hypot(p.x - e.x, p.y - e.y) > e.r + p.r; t += 1 / 60) { f.sensePartida(); p.inv = 9; L.update(1 / 60); cal(!dins(L, e, Math.min(e.r, 22)), 'enemic dins'); }
      cal(t < 30, `capítol ${ch}: ${tipus} encallat`); pitjor = Math.max(pitjor, t / recte); } return 'triga com a màxim ×' + pitjor.toFixed(1); });
  await prova('en una partida plena, cap enemic ni el jugador és dins d\'una peça', () => { const f = obre({ llavor: 9 }), L = f.L, G = tranquil(f), p = G.p; let mirats = 0;
    for (let i = 0; i < 300; i++) L.spawnEnemy(L.ARENA_TYPES[i % L.ARENA_TYPES.length]);
    for (let n = 0; n < 900; n++) { f.sensePartida(); p.hp = 1e9; L.keys.clear(); L.keys.add(['KeyD', 'KeyS', 'KeyA', 'KeyW'][Math.floor(n / 90) % 4]); if (n % 140 === 0) L.set({ wantDash: true }); L.update(1 / 30); cal(L.state === 'playing', L.state);
      if (n % 3 === 0) { cal(!dins(L, p, p.r), 'jugador'); for (const e of G.enemies) if (!e.boss) { mirats++; cal(!dins(L, e, Math.min(e.r, 22)), 'enemic ' + e.type); } } } return mirats + ' comprovacions'; });
  await prova('objectes, cofres, arma del Follet i portal sempre es poden agafar', () => { let moguts = 0;
    for (let ch = 1; ch <= 10; ch++) { const f = obre({ llavor: ch }), L = f.L, G = tranquil(f, ch), p = G.p, s = cerca(L);
      for (let i = 0; i < 400; i++) { p.x = i * 97; p.y = i * 61; G.objs.length = 0; L.spawnObject(); const o = G.objs[0]; cal(!dins(L, o, p.r), 'objecte ' + o.kind); }
      G.objs.length = 0; const el = L.spawnEnemy('barb', { x: s.x, y: s.y, elite: true }); el.x = s.x + 1; el.y = s.y; L.killEnemy(el); let c = G.chests[G.chests.length - 1]; cal(!dins(L, c, p.r), 'cofre d\'elit');
      const b = L.makeBoss('follet', s.x, s.y, 10, true, 1); cal(b.x === s.x && b.y === s.y, 'els caps hi han de passar'); G.groups[1] = { name: 'x', max: 10, kind: 'follet', final: true }; L.killEnemy(b); cal(!dins(L, G.portal, p.r), 'portal'); moguts++;
      c = G.chests[G.chests.length - 1]; cal(!dins(L, c, p.r), 'cofre del cap');
      for (let i = 0; i < 40; i++) { p.x = s.x + 170 * Math.cos(i); p.y = s.y + 170 * Math.sin(i); G.follet = { o: {}, sel: [] }; for (const id of ['forca', 'vida', 'area']) { G.tomes[id] = 1; G.tomeLog.push({ id, v: 0, ri: 0 }); } G.follet.sel = ['forca', 'vida', 'area']; G.lvOpen = -1e9; G.maxW = 6; L.closeFollet(true); const o = G.objs.pop(); cal(o.kind === 'armanova' && !dins(L, o, p.r), 'arma del Follet'); } } });
  await prova('els trets travessen les peces; a la sala del prejudici no n\'hi ha', () => { const f = obre({ llavor: 4 }), L = f.L, G = tranquil(f), s = cerca(L), p = G.p; p.x = s.x - 300; p.y = s.y;
    L.addProj('accent', 0, 600, 1, 9, 2, 8); G.eprojs.push({ x: s.x - 100, y: s.y, vx: 230, vy: 0, r: 7, dmg: 1, life: 3, dead: false }); for (let i = 0; i < 60; i++) { f.sensePartida(); L.update(1 / 60); } cal(G.projs.length && G.projs[0].x > s.x + 100, 'tret propi'); cal(G.eprojs.length && G.eprojs[0].x > s.x + 60, 'tret enemic');
    L.enterArena(); const q = { x: s.x, y: s.y }; cal(L.pushOut(q, 20) === null && L.solidsIn(-600, -600, 600, 600).length === 0, 'peces a la sala'); });
  for (const a of AUTORS) await prova('cop mestre de ' + a, () => {
    const f = obre({ llavor: 3 }), L = f.L; const G = jugar(f, a), p = G.p; p.maxHp = 1000; p.hp = 500; G.weapons.length = 0;
    for (let i = 0; i < 60; i++) { const r = 60 + i * 6, e = L.spawnEnemy('barb', { x: Math.cos(i) * r, y: Math.sin(i) * r }); e.maxHp = e.hp = 1e6; }
    const cap = L.makeBoss('gegant', 200, -200, 1e6, false, 1); G.groups[1] = { name: 'x', max: 1e6, kind: 'gegant' };
    G.eprojs.push({ x: 60, y: 0, vx: 0, vy: 0, r: 5, dmg: 0, life: 99, dead: false }); G.gems.push({ x: 600, y: 0, v: 10, ch: 'A', big: false, dead: false, pull: false, sp: 0 });
    const vius = G.enemies.slice(0, 60), abans = vius.map((e) => e.x), x0 = p.x; G.ult = 100; L.tryUlt(); const u = G.ultFx; cal(u && G.ult === 0, 'no comença');
    let quiets = true, v0 = 0; for (let i = 0; i < 30 * 8 && G.ultFx; i++) { if (L.state !== 'playing') { G.pending = 0; L.set({ state: 'playing' }); } if (a === 'tirant') L.keys.add('KeyD'); L.update(1 / 30); L.render(1 / 30); G.pending = 0; if (a === 'catala' && i < 110) quiets = quiets && vius.every((e, j) => e.x === abans[j]); if (i === 29) v0 = p.x - x0; }
    cal(!G.ultFx, 'no s\'acaba'); cal(Math.abs(cap.hp - 1e6 * .88) < 1, 'el cap no perd un 12%: ' + cap.hp);
    const morts = vius.filter((e) => e.dead).length;
    if (a === 'catala') { cal(quiets, 'els enemics es mouen'); cal(morts === 0); } else if (a === 'tirant') cal(v0 > 350, 'no corre: ' + v0); else cal(morts >= 25, 'només ' + morts + ' corregits');
    if (a === 'march' || a === 'fabra') cal(!G.eprojs.length, 'els trets no s\'esborren'); if (a === 'costa') cal(p.hp > 850, 'no cura');
    return morts + ' de 60 corregits en ' + (u.t).toFixed(1) + ' s'; });
  await prova('cop mestre a mig canvi de capítol o a la sala', () => { for (const a of AUTORS) { const f = obre({ llavor: 5 }), L = f.L, G = jugar(f, a); G.p.maxHp = G.p.hp = 1e6; const pas = (n) => { for (let i = 0; i < n; i++) { L.update(1 / 30); G.pending = 0; if (L.state !== 'playing') L.set({ state: 'playing' }); L.render(1 / 30); } };
      pas(60); G.ult = 100; L.tryUlt(); pas(8); L.nextChapter(); L.set({ state: 'playing' }); cal(!G.ultFx, a + ': el cop passa de capítol'); pas(30);
      G.finalFight = null; L.enterArena(); L.set({ state: 'playing' }); pas(5); const cap = G.enemies.find((e) => e.boss); cal(cap, a + ': no hi ha prejudici'); const v = cap.hp; G.ult = 100; L.tryUlt(); pas(40); cal(cap.hp < v * .9, a + ': no toca el prejudici'); pas(200); cal(!G.ultFx, a + ': no acaba'); cal([G.p.x, G.p.y, G.p.hp, cap.x, cap.hp].every(Number.isFinite), a + ': NaN'); } });
  // Aranya (prejudici «La utilitat»)
  const sala = (autor, llavor, cap) => { const f = obre({ llavor: llavor || 6 }), L = f.L, G = jugar(f, autor), p = G.p; G.weapons.length = 0; p.regen = 0; p.maxHp = p.hp = 1000; p.armor = p.evade = 0; G.chapter = cap || 1; L.enterArena(); const e = G.enemies.find((o) => o.boss); e.dmg = 300; p.inv = 0;
    f.pas = (n) => { for (let i = 0; i < (n || 1); i++) { G.pending = 0; if (L.state !== 'playing') return; L.update(1 / 60); if (i % 5 === 0) L.render(1 / 60); } }; f.fins = (c, max) => { let n = 0; while (!c()) { cal(n++ < (max || 1800), 'no arriba mai: ' + c); f.pas(); } };
    f.atac = (k) => { e.cua = [k]; e.esp = null; e.charge = null; e.t2 = 0; G.eprojs.length = G.hazards.length = 0; f.pas(); }; return { f, L, G, p, e }; };
  await prova('aranya: surt al capítol I amb nom, frase i explicació de l\'autor', () => { const { f, L, G, e } = sala(); cal(e.bk === 'aranya' && G.arena.w === 1500 && G.arena.h === 1000); const P = L.PREJUDICIS[0]; cal(P.id === 'p1' && P.name === 'LA UTILITAT' && P.text.split('\n\n').length === 4);
    e.minHp = 0; e.vists = 3; L.killEnemy(e); f.pas(); cal(G.prejOpen, 'no s\'obre la pantalla'); cal(/útils que d'altres/.test(f.els.pjFrase.textContent) && /doble vessant d’utilitat/.test(f.els.pjText.innerHTML)); cal(L.save.prej.p1.n === 1); f.rellotge.ara = 1e4; L.prejContinue(); cal(G.chapter === 2 && !G.hazards.length);
    for (const [ch, bk] of [[2, 'talp'], [3, 'rata'], [4, 'prej'], [10, 'prej'], [11, 'aranya'], [12, 'talp'], [13, 'rata']]) { G.chapter = ch; L.enterArena(); cal(G.enemies.find((o) => o.boss).bk === bk, `el capítol ${ch} ha de tenir ${bk}`); } });
  await prova('aranya, «No ets útil»: caminar no l\'evita i l\'esquivada sí, amb els nou autors', () => { for (const a of AUTORS) for (const mode of ['quiet', 'camina', 'esquiva']) { const { f, L, G, p, e } = sala(a); p.x = -300; p.y = 0; e.x = 500; e.y = 300; p.dashCd = 2.2; f.atac('anell'); p.inv = 0; // acaba d'esquivar: el pitjor cas
      if (mode === 'camina') L.keys.add('KeyA'); const S = e.esp; f.fins(() => S.ences); if (mode === 'esquiva') { f.fins(() => S.r < 95); cal(p.dashCd <= 0, a + ': l\'esquivada no és a punt'); L.keys.add('KeyA'); L.set({ wantDash: true }); } f.fins(() => e.esp !== S);
      if (mode === 'esquiva') cal(p.hp === 1000, a + ' esquiva i perd ' + (1000 - p.hp)); else cal(Math.abs(p.hp - 800) < 1 || p.hp < 1000 && p.hp > 800, `${a} ${mode}: ${p.hp}`); } });
  await prova('aranya, «Teranyina lingüística»: alenteix caminant, no l\'esquivada, i no fa mal', () => { const { f, L, G, p, e } = sala(); p.x = -300; p.y = 0; e.x = 600; e.y = 400; f.atac('tela'); const T = G.hazards.filter((h) => h.kind === 'tela'); cal(T.length === 4, T.length + ' teranyines'); for (const h of T) cal(Math.abs(h.x) <= 750 && Math.abs(h.y) <= 500, 'fora de la sala');
    f.fins(() => T[0].arm <= 0); e.t1 = e.t2 = e.t3 = 99; L.keys.add('KeyA'); let x = p.x; f.pas(10); const lent = (x - p.x) / 10 * 60; p.dashCd = 0; L.set({ wantDash: true }); x = p.x; f.pas(6); const esq = (x - p.x) / 6 * 60; p.x = -300; p.y = 0; G.hazards.length = 0; p.dashT = 0; x = p.x; f.pas(10); const norm = (x - p.x) / 10 * 60;
    cal(Math.abs(lent / norm - .45) < .02, 'velocitat ×' + lent / norm); cal(esq > norm * 3, 'esquivada lenta'); cal(p.hp === 1000, 'fa mal'); });
  await prova('aranya, «Fil d\'aranya»: corrent es trenca des de qualsevol punt; quiet, mossega', () => { let pitjor = 0;
    for (const [ex, ey, px, py] of [[0, 0, 100, 0], [0, 0, 0, 200], [700, 450, 733, 300], [-600, -400, -733, -483], [0, 400, 0, 483], [700, 0, -700, 0], [-700, -450, 733, 483]]) { const { f, L, G, p, e } = sala(); e.x = ex; e.y = ey; p.x = px; p.y = py; f.atac('fil'); f.fins(() => e.esp.k === 'lligat'); p.inv = 9; const S = e.esp; // corre cap al racó més proper on el fil es trenca
        const [cx, cy] = [[-733, -483], [733, -483], [-733, 483], [733, 483]].filter(([x, y]) => Math.hypot(x - e.x, y - e.y) > S.L + 20).sort((a, b) => Math.hypot(a[0] - p.x, a[1] - p.y) - Math.hypot(b[0] - p.x, b[1] - p.y))[0]; let t = 0; while (S.k === 'lligat') { t += 1 / 60; L.keys.clear(); if (cx - p.x > 20) L.keys.add('KeyD'); if (p.x - cx > 20) L.keys.add('KeyA'); if (cy - p.y > 20) L.keys.add('KeyS'); if (p.y - cy > 20) L.keys.add('KeyW'); f.pas(); } cal(S.k === 'atordida', `no es trenca des de ${[ex, ey, px, py]}`); pitjor = Math.max(pitjor, t); }
    const { f, p, e } = sala(); e.x = 0; e.y = 0; p.x = 250; p.y = 0; f.atac('fil'); f.fins(() => e.esp.k === 'lligat'); p.inv = 9; const S = e.esp; f.fins(() => S.k === 'estira'); p.hp = 1000; p.inv = 0; f.fins(() => e.esp !== S); cal(Math.abs(p.hp - 780) < 1, 'mossegada: ' + p.hp); return 'es trenca en ' + pitjor.toFixed(1) + ' s com a màxim'; });
  await prova('aranya: ningú no la pot vèncer sense veure els tres atacs especials', () => { const { f, L, G, p, e } = sala(); const vist = new Set(); p.inv = 1e9; let n = 0; while (!G.arena.won) { cal(n++ < 60 * 60, 'no mor mai'); if (e.esp) vist.add({ acosta: 'fil', avis: 'fil', lligat: 'fil', estira: 'fil', atordida: 'fil' }[e.esp.k] || e.esp.k); L.hitEnemy(e, 1e9, { quiet: true }); G.ult = 100; L.tryUlt(); if (!G.arena.won) f.pas(); if (G.prejOpen) break; } cal(vist.size === 3, [...vist].join()); return (n / 60).toFixed(1) + ' s amb dany infinit'; });
  await prova('aranya: cap cop no treu més del 22% de la vida, ni al capítol XXXI', () => { for (const ch of [1, 11, 31]) { const { f, G, p, e } = sala(); G.chapter = ch; e.dmg = 300 * Math.pow(1.6, ch - 1); e.vists = 3; e.minHp = 0; e.hp = e.maxHp * .2; let pitjor = 0; for (let i = 0; i < 60 * 60; i++) { const v = p.hp = 1000; f.pas(); pitjor = Math.max(pitjor, v - p.hp); } cal(pitjor > 100 && pitjor <= 220.01, `capítol ${ch}: ${pitjor}`); } });
  // Talp i rata (segon i tercer prejudicis)
  const TECLES = (L, x, y) => { L.keys.clear(); if (x > .38) L.keys.add('KeyD'); if (x < -.38) L.keys.add('KeyA'); if (y > .38) L.keys.add('KeyS'); if (y < -.38) L.keys.add('KeyW'); };
  const cap2 = (o, x, y) => { const dx = x - o.p.x, dy = y - o.p.y, d = Math.hypot(dx, dy); if (d < 8) TECLES(o.L, 0, 0); else TECLES(o.L, dx / d, dy / d); return d; };
  await prova('talp i rata: nom, frase i explicació de l\'autor, que surten en vèncer-los', () => { for (const [ch, id, nom, tros] of [[2, 'p2', 'EL GIR', 'bilingüisme actiu'], [3, 'p3', 'MINORIA?', 'entre Salses i Guardamar']]) { const { f, L, G, e } = sala('fabra', 6, ch); const P = L.PREJUDICIS[ch - 1]; cal(P.id === id && P.name === nom && P.frase && P.text.split('\n\n').length === 4);
      e.minHp = 0; e.vists = 3; L.killEnemy(e); f.pas(); cal(G.prejOpen && f.els.pjText.innerHTML.includes(tros) && f.els.pjTitle.textContent === nom && L.save.prej[id].n === 1); } });
  await prova('talp, «Ona sonora»: esquivar la travessa des de qualsevol lloc; si no, 10% de vida i 1,5 s d\'atordiment', () => { for (const a of AUTORS) for (const dist of [90, 350, 800]) for (const dir of dist < 100 ? ['quiet', 'D', 'W'] : ['quiet', 'D', 'A', 'W']) { const o = sala(a, 6, 2), { f, L, G, p, e } = o; e.x = -400; e.y = 0; p.x = -400 + dist; p.y = 0; p.dashCd = 2.2; f.atac('ona'); p.inv = 0; const S = e.esp; e.kx = e.ky = 0;
        if (dir === 'quiet') { f.fins(() => S.fet); cal(Math.abs(p.hp - 900) < 1, `${a} ${dist}: ${p.hp}`); cal(Math.abs(p.atur - 1.5) < .02); const x = p.x; L.keys.add('KeyD'); L.set({ wantDash: true }); f.pas(28); cal(p.x === x, 'es mou aturdit'); f.pas(20); cal(p.x !== x, 'no es mou desorientat'); const n = G.eprojs.length; f.fins(() => p.atur <= 0, 90); cal(G.eprojs.length <= n && !(e.esp && e.esp !== S), 'el talp ataca un jugador aturdit'); continue; }
        f.fins(() => S.ences && S.r > Math.hypot(p.x - S.x, p.y - S.y) - 45); cal(p.dashCd <= 0, 'l\'esquivada no és a punt'); L.keys.add('Key' + dir); L.set({ wantDash: true }); f.fins(() => e.esp !== S); cal(p.hp === 1000 && !(p.atur > 0), `${a} ${dist} ${dir}: ${p.hp}`); } });
  await prova('talp, «Forat a terra»: se n\'escapa caminant quan el munt s\'atura; quiet, 22%; davall terra no rep mal', () => { for (const a of AUTORS) for (const [x, y] of [[0, 0], [733, 483], [-733, 0]]) for (const camina of [true, false]) { const o = sala(a, 6, 2), { f, L, p, e } = o; e.x = x * .3; e.y = y * .3 - 150; p.x = x; p.y = y; f.atac('forat'); const S = e.esp, v = e.hp; p.inv = 9; f.fins(() => S.k === 'avis'); L.hitEnemy(e, 1e9, {}); cal(e.hp === v, 'rep mal davall terra'); p.inv = 0; cal(Math.hypot(e.x - p.x, e.y - p.y) < 45, 'no arriba davall el jugador');
        while (S.k === 'avis') { if (camina) cap2(o, x ? 0 : 400, y ? 0 : 0); f.pas(); } f.pas(3); if (camina) cal(p.hp === 1000, `${a} ${x},${y}: ${p.hp}`); else cal(Math.abs(p.hp - 780) < 1, 'quiet: ' + p.hp); f.fins(() => e.esp !== S); cal(!e.sota); } });
  await prova('talp, «Arenes movedisses»: se\'n surt caminant; quiet, engoleix una vegada; els clots no es toquen', () => { for (const a of AUTORS) for (let ll = 1; ll < 6; ll++) for (const camina of [true, false]) { const o = sala(a, ll, 2), { f, L, G, p, e } = o; p.x = ll * 140 - 420; p.y = ll * 90 - 260; e.x = -p.x; e.y = -p.y || 300; e.ph = 3; e.hp = e.maxHp * .3; e.minHp = 0; e.vists = 3; f.atac('arenes'); e.t1 = e.t4 = 99; const H = G.hazards.filter((h) => h.kind === 'arenes'); cal(H.length >= 2, 'pocs clots');
        for (const h of H) { cal(Math.abs(h.x) <= 650 && Math.abs(h.y) <= 400, 'fora de la sala'); for (const q of H) cal(h === q || Math.hypot(h.x - q.x, h.y - q.y) > 230, 'massa junts'); } p.inv = 9; f.fins(() => H[0].arm <= 0); G.hazards.length = 1; H[0].fet = false; H[0].life = 8; p.x = 0; p.y = 0; p.hp = 1000; e.x = p.x > 0 ? -700 : 700; e.y = 450; e.esp = null; e.t1 = e.t2 = e.t4 = 99; e.speed = 0; p.inv = 0;
        if (camina) { p.x = H[0].x + 30; p.y = H[0].y; let n = 0; while (Math.hypot(p.x - H[0].x, p.y - H[0].y) < 100) { cal(n++ < 150, a + ' no en surt'); TECLES(L, 1, 0); f.pas(); } cal(p.hp === 1000, `${a} ${ll} caminant: ${p.hp} hp, clot ${H[0].x},${H[0].y}, talp ${e.x},${e.y}, ${JSON.stringify(e.esp)}`); } else { p.x = H[0].x + 60; p.y = H[0].y; f.pas(240); cal(Math.abs(p.hp - 820) < 1, 'quiet: ' + p.hp); } } });
  await prova('rata, «Tret de virus»: es replica en tres, infecta i la infecció no mata; els virus petits normals no infecten', () => { for (const ph of [1, 2, 3]) { const { f, G, p, e } = sala('fabra', 6, 3); e.x = -600; e.y = 0; p.x = 600; p.y = 0; e.minHp = 0; e.vists = 3; e.hp = e.maxHp * [1, .6, .3][ph - 1]; e.ph = ph; f.atac('virus'); p.inv = 9; const S = e.esp; f.fins(() => S.fet); const V = () => G.eprojs.filter((b) => !b.dead && b.kind === 'virus'); cal(V().length === ph && V().every((b) => b.rep > 0)); f.pas(66); cal(V().length === 3 * ph && V().every((b) => !b.rep && b.infecta), V().length + ' virus'); }
      const { f, L, G, p, e } = sala('fabra', 6, 3); e.t1 = e.t2 = 99; const tret = (inf) => { G.eprojs.length = 0; p.inv = 0; G.eprojs.push({ x: p.x, y: p.y, vx: 0, vy: 0, r: 11, dmg: 300, cap: .07, life: 3, kind: 'virus', infecta: inf, dead: false }); f.pas(); };
      e.x = -700; p.x = 700; tret(false); cal(!p.infec && Math.abs(p.hp - 930) < 1); tret(true); cal(p.infec > 2.9); p.inv = 9; f.pas(200); cal(p.infec === 0 && Math.abs(p.hp - 800) < 2, 'infecció: ' + p.hp); p.hp = 5; p.infec = 3; f.pas(200); cal(p.hp >= 1 && p.hp < 1.01 && L.state === 'playing', 'la infecció mata: ' + p.hp); });
  await prova('rata, «Rapinyada»: se n\'escapa caminant enrere o cap al costat; quiet, 20%', () => { for (const a of AUTORS) for (const ph of [1, 3]) for (const mode of ['enrere', 'quiet']) for (const d0 of [80, 145, 500]) { const o = sala(a, 6, 3), { f, L, p, e } = o; e.x = -300; e.y = 0; p.x = -300 + d0; p.y = 0; e.ph = ph; e.minHp = 0; e.vists = 3; if (ph === 3) e.hp = e.maxHp * .3; f.atac('urpa'); const S = e.esp; p.inv = 0; f.fins(() => S.k === 'avis'); p.hp = 1000; e.t1 = 99;
        if (mode === 'quiet') { p.inv = 0; f.fins(() => S.k === 'cop'); f.pas(2); cal(Math.abs(p.hp - 800) < 1, `quiet ${d0}: ${p.hp}`); } else { TECLES(L, 1, 0); f.fins(() => e.esp !== S); cal(p.hp === 1000, `${a} fase ${ph} des de ${d0}: ${p.hp}`); } } });
  await prova('rata, «La plaga»: s\'arriba al forat caminant des de qualsevol lloc i a cada fase; esquivant també es travessa; fora, 25%', () => { let files = 0;
      for (const a of ['fabra', 'rodoreda', 'tirant']) for (const ph of [1, 2, 3]) for (let ll = 1; ll < 9; ll++) { const o = sala(a, ll * 13 + ph, 3), { f, G, p, e } = o; p.x = (ll % 4 - 1.5) * 460; p.y = ((ll * 5) % 8 - 3.5) * 135; e.ph = ph; e.hp = e.maxHp * [1, .6, .3][ph - 1]; e.minHp = 0; e.vists = 3; e.speed = 0; f.atac('plaga'); e.x = p.x > 0 ? -700 : 700; e.y = -450; const R = e.files.slice(); cal(R.length === ph); for (const r of R) cal(Math.abs(r.y) <= 395, 'forat fora de la sala'); files += ph;
        while (e.files.length) { const r = R.find((q) => !q.passat); if (r) cap2(o, p.x, r.y); f.pas(); G.eprojs.length = 0; e.t1 = e.t2 = 99; } cal(p.hp === 1000, `${a} fase ${ph} (${ll}): ${p.hp}`); }
      for (const mode of ['quiet', 'KeyD', 'KeyA']) { const { f, L, p, e } = sala('fabra', 6, 3); p.x = 0; p.y = 0; e.speed = 0; f.atac('plaga'); e.x = 600; e.y = 450; e.t1 = 99; const r = e.files[0]; p.y = r.y > 0 ? r.y - 200 : r.y + 200; f.fins(() => r.t <= 0 && Math.abs(r.x - p.x) < 45); if (mode !== 'quiet') { L.keys.add(mode); L.set({ wantDash: true }); } f.fins(() => r.passat); cal(mode === 'quiet' ? Math.abs(p.hp - 750) < 1 : p.hp === 1000, `${mode}: ${p.hp}`); } return files + ' files'; });
  await prova('talp i rata: ningú no els pot vèncer sense veure els tres atacs especials', () => { const T = { enfonsa: 'forat', sota: 'forat', avis: 'x', surt: 'forat', quiet: 'forat', acosta: 'urpa', cop: 'urpa' }; const R = []; for (const ch of [2, 3]) { const { f, L, G, p, e } = sala('fabra', 6, ch); const vist = new Set(); p.inv = 1e9; let n = 0; while (!G.prejOpen) { cal(n++ < 60 * 60, 'no mor mai'); if (e.esp) vist.add(T[e.esp.k] || e.esp.k); L.hitEnemy(e, 1e9, { quiet: true }); G.ult = 100; L.tryUlt(); f.pas(); } vist.delete('x'); cal(vist.size === 3, [...vist].join()); R.push((n / 60).toFixed(1) + ' s'); } return R.join(' i ') + ' amb dany infinit'; });
  await prova('talp i rata: cap cop no treu més del 25% de la vida, ni al capítol XXXIII', () => { for (const ch of [2, 3, 12, 13, 32, 33]) { const { f, G, p, e } = sala('fabra', ch, ch); e.dmg = 300 * Math.pow(1.6, ch - 1); e.vists = 3; e.minHp = 0; e.hp = e.maxHp * .2; let pitjor = 0; for (let i = 0; i < 60 * 60; i++) { const v = p.hp = 1000; f.pas(); pitjor = Math.max(pitjor, v - p.hp); cal([p.x, p.y, e.x, e.y, p.hp].every(Number.isFinite), 'NaN'); cal(Math.abs(p.x) <= 751 && Math.abs(p.y) <= 501, 'fora de la sala'); } cal(pitjor > 100 && pitjor <= 251, `capítol ${ch}: ${pitjor}`); } });
  await prova('talp i rata: l\'atordiment i la infecció no passen al capítol següent', () => { const { f, L, G, p } = sala('fabra', 6, 2); p.atur = 1.5; p.infec = 3; L.nextChapter(); cal(p.atur === 0 && p.infec === 0); p.atur = 1; G.finalFight = null; L.enterArena(); cal(p.atur === 0); });
  await prova('xifres grans', () => { const L = obre().L; cal(L.fmt(999999) === '1,00M', L.fmt(999999)); cal(L.fmt(1500) === '1,50K'); cal(L.fmt(999) === '999'); cal(L.fmt(Infinity) === '∞'); });

  console.log('Desament');
  await prova('una xifra enorme de capítol no penja el joc', () => { const f = obre({ ls: { lletrabonk_v2: JSON.stringify({ maxChapter: 1e18 }) } }); cal(f.L.save.maxChapter <= 9999); vm.runInContext('1', f.w); f.L.render(.016); });
  await prova('el glossari no accepta entrades falses', () => { const f = obre({ ls: { lletrabonk_v2: JSON.stringify({ gloss: ['constructor', 'toString', 'bueno'], prej: JSON.parse('{"__proto__":{"n":1,"best":1},"p1":{"n":2,"best":40}}') }) } }); cal(f.L.save.gloss.join() === 'bueno'); cal(f.L.save.prej.p1.n === 2 && f.L.save.prej.best === undefined); });
  await prova('un desament de la versió 0.1.0 es carrega', () => { const f = obre({ ls: { lletrabonk_v1: JSON.stringify({ tinta: 321, shop: { dany: 2 }, unlocked: { llull: true }, maxChapter: 4, gloss: ['bueno'] }) } }); const s = f.L.save; cal(s.tinta === 321 && s.shop.dany === 2 && s.unlocked.llull && s.maxChapter === 4 && s.calm === false && s.spaced === false); });
  await prova('dues pestanyes: cap no esborra el progrés de l\'altra', () => { const ls = {}, A = obre({ ls }), B = obre({ ls }); jugar(A).tintaFlat = 1000; jugar(B).tintaFlat = 500; A.L.gameOver(false); B.L.gameOver(false); const s = JSON.parse(ls.lletrabonk_v2); cal(s.tinta === 1500 && s.runs === 2, JSON.stringify([s.tinta, s.runs])); });
  await prova('partida tancada a mitges: es cobra una sola vegada', () => {
    const ls = {}, A = obre({ ls }), G = jugar(A); G.tintaFlat = 700; G.kills = 12; G.disc.add('bueno'); A.dispara('pagehide'); A.doc.hidden = true; A.disparaDoc('visibilitychange');
    const B = obre({ ls }); cal(B.L.save.tinta === 700 && B.L.save.runs === 1 && B.L.save.kills === 12 && B.L.save.gloss.includes('bueno'), 'no s\'ha cobrat: ' + B.L.save.tinta); cal(/700/.test(B.L.tancMsg), 'sense avís'); const C = obre({ ls }); cal(C.L.save.tinta === 700, 'cobrada dues vegades'); });
  await prova('pestanya només amagada: no es cobra mentre la partida pot continuar', () => { const ls = {}, A = obre({ ls }), G = jugar(A); G.tintaFlat = 700; A.doc.hidden = true; A.disparaDoc('visibilitychange'); const B = obre({ ls }); cal(!B.L.save.tinta); G.tintaFlat = 900; A.L.gameOver(false); cal(JSON.parse(ls.lletrabonk_v2).tinta === 900); cal(!ls.lletrabonk_tancada); });
  await prova('partida cobrada en una altra pestanya: només se\'n suma la diferència', () => { const ls = {}, A = obre({ ls }), G = jugar(A); G.tintaFlat = 700; A.dispara('pagehide'); obre({ ls }); A.dispara('pageshow', { persisted: true }); G.tintaFlat = 950; A.L.gameOver(false); const s = JSON.parse(ls.lletrabonk_v2); cal(s.tinta === 950 && s.runs === 1, JSON.stringify([s.tinta, s.runs])); });

  console.log('Trampes des de la consola');
  await prova('res del joc no és visible com a variable global', () => { const f = obre(); cal(f.globals.join() === '__lb', f.globals.join()); });
  await prova('qualsevol accés a __lb marca la partida', () => { for (const c of ['__lb.G', 'Object.getOwnPropertyDescriptor(__lb,"G")', 'Object.keys(__lb)', '"G" in __lb', 'Reflect.ownKeys(__lb)', '({...__lb})']) { const f = obre(), G = jugar(f); cal(!G.tocada); vm.runInContext(c, f.w); cal(G.tocada, c); } });

  console.log('Connexió amb el servidor');
  const servidor = (o) => { const vist = []; const fn = async (u, q) => { const nom = u.replace(/^https:\/\/[^/]+/, '').replace(/^\/(rest\/v1\/rpc|auth\/v1)\//, ''); const b = q.body ? JSON.parse(q.body) : null; vist.push([nom, b, q.headers.Authorization]); if (o[nom]) { const r = await o[nom](b, q); if (r) return r; } if (nom === 'comenca_partida') return resposta(200, 'id1'); if (nom === 'fita') return resposta(200, 'ok'); if (nom === 'acaba_partida') return resposta(200, { estat: 'acabada', motiu: null }); return resposta(200, []); }; fn.vist = vist; return fn; };
  await prova('error temporal (503): la fita es queda a la cua i es torna a enviar', async () => { let falla = true; const x = servidor({ fita: () => falla && resposta(503, {}) }), ls = { lletrabonk_compte: sessio() }, f = obre({ ls, xarxa: x }); jugar(f); await espera(5); f.L.nextChapter(); await espera(10); cal(/fita/.test(ls.lletrabonk_pendent), 'fita perduda'); f.L.gameOver(false); await espera(10); cal(!x.vist.some((v) => v[0] === 'acaba_partida'), 'el final s\'ha avançat a la fita'); falla = false; await f.L.netFlush(); cal(!ls.lletrabonk_pendent); cal(x.vist.filter((v) => /fita|acaba/.test(v[0])).slice(-2).map((v) => v[0]).join() === 'fita,acaba_partida'); });
  await prova('una partida encallada no bloqueja les altres', async () => { const x = servidor({ fita: () => resposta(500, {}) }), it = (id, fn) => ({ k: id + fn, nom: 'prova', ts: Date.now(), fn, args: { p_partida: id } }), ls = { lletrabonk_compte: sessio(), lletrabonk_pendent: JSON.stringify([it('p1', 'fita'), it('p1', 'acaba_partida'), it('p2', 'acaba_partida')]) }; obre({ ls, xarxa: x }); await espera(10); cal(JSON.parse(ls.lletrabonk_pendent).map((i) => i.args.p_partida).join() === 'p1,p1'); });
  await prova('un error definitiu (400) sí que surt de la cua', async () => { const x = servidor({ fita: () => resposta(400, { message: 'x' }) }), ls = { lletrabonk_compte: sessio() }, f = obre({ ls, xarxa: x }); jugar(f); await espera(5); f.L.nextChapter(); await espera(10); cal(!ls.lletrabonk_pendent); });
  await prova('testimoni refusat (401): es renova i es torna a provar', async () => { const x = servidor({ fita: (b, q) => q.headers.Authorization === 'Bearer a0' && resposta(401, {}), 'token?grant_type=refresh_token': () => resposta(200, { access_token: 'a1', refresh_token: 'r1', expires_in: 3600 }) }), ls = { lletrabonk_compte: sessio() }, f = obre({ ls, xarxa: x }); jugar(f); await espera(5); f.L.nextChapter(); await espera(15); cal(!ls.lletrabonk_pendent && JSON.parse(ls.lletrabonk_compte).at === 'a1'); });
  await prova('el final diu la veritat encara que hi hagi una fita de camí', async () => { const x = servidor({ fita: async () => { await espera(30); }, la_meva_posicio: () => resposta(200, [{ posicio: 3 }]) }), f = obre({ ls: { lletrabonk_compte: sessio() }, xarxa: x }); jugar(f); await espera(5); f.L.nextChapter(); await espera(5); f.L.gameOver(false); await espera(80); cal(/Partida desada/.test(f.els.overNet.textContent), f.els.overNet.textContent); });
  const renova = () => { let val = 'r0', n = 0; return servidor({ 'token?grant_type=refresh_token': (b) => { if (b.refresh_token !== val) return resposta(400, { error_code: 'refresh_token_already_used' }); val = 'r' + (++n); return resposta(200, { access_token: 'a' + n, refresh_token: val, expires_in: 3600 }); } }); };
  await prova('dues pestanyes: renovar la sessió no tanca el compte', async () => { const ls = { lletrabonk_compte: sessio({ exp: 1 }) }, x = renova(), A = obre({ ls, xarxa: x }), B = obre({ ls, xarxa: x }); const a = await A.L.netToken(), b = await B.L.netToken(); cal(a === 'a1' && b === 'a1' && ls.lletrabonk_compte, [a, b].join()); });
  await prova('dues pestanyes renovant alhora', async () => { const ls = { lletrabonk_compte: sessio({ exp: 1 }) }, x = renova(), A = obre({ ls, xarxa: x }), B = obre({ ls, xarxa: x }); await Promise.all([A.L.netToken(), B.L.netToken()]); cal(ls.lletrabonk_compte && A.L.NET.sess && B.L.NET.sess); });
  await prova('sortir del compte mentre es renova no el torna a obrir', async () => { const ls = { lletrabonk_compte: sessio({ exp: 1 }) }, x = servidor({ 'token?grant_type=refresh_token': async () => { await espera(20); return resposta(200, { access_token: 'z', refresh_token: 'z', expires_in: 3600 }); } }), f = obre({ ls, xarxa: x }); const t = f.L.netToken(); await f.L.netLogout(); await t; cal(!ls.lletrabonk_compte && !f.L.NET.sess); });
  await prova('partida tancada a mitges: el final s\'envia en tornar a obrir', async () => { const x = servidor({}), ls = { lletrabonk_compte: sessio() }, A = obre({ ls, xarxa: x }), G = jugar(A); await espera(5); G.kills = 9; A.dispara('pagehide'); obre({ ls, xarxa: x }); await espera(15); const v = x.vist.filter((q) => q[0] === 'acaba_partida'); cal(v.length === 1 && v[0][1].p_errors === 9 && v[0][1].p_partida === 'id1'); });

  }
  console.log(`\n${be} proves bé, ${mal} malament`);
  process.exit(mal ? 1 : 0);
})();
