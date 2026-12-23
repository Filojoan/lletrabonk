// Lletrabonk · js/desament.js · progrés al navegador (localStorage)
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {set,CHARS,CORR,SHOP,hasOwn}=L;

// ================= DESAMENT =================
const SAVE_KEY='lletrabonk_v2',OLD_KEY='lletrabonk_v1';
const MAX_CH=9999; // topall del rècord en llegir un desament: una xifra enorme penjaria el joc
const defaultSave=()=>({tinta:0,totalTinta:0,shop:{},unlocked:{fabra:true},maxChapter:1,bestTime:0,bestLevel:0,runs:0,kills:0,gloss:[],muted:false,lastChar:'fabra',portals:0,bestVit:0,prej:{},spaced:false,calm:!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)});
function sanitize(o){
  const s=defaultSave();if(!o||typeof o!=='object')return s;
  const num=(v,d,min)=>(typeof v==='number'&&isFinite(v)&&v>=min)?v:d;
  s.tinta=num(o.tinta,0,0);s.totalTinta=num(o.totalTinta,0,0);s.bestTime=num(o.bestTime,0,0);s.bestLevel=num(o.bestLevel,0,0);s.runs=num(o.runs,0,0);s.kills=num(o.kills,0,0);
  s.portals=num(o.portals,0,0);s.bestVit=num(o.bestVit,0,0);s.maxChapter=Math.min(MAX_CH,Math.floor(num(o.maxChapter,1,1)));
  if(o.shop&&typeof o.shop==='object')for(const it of SHOP){const v=o.shop[it.id];if(typeof v==='number'&&isFinite(v)&&v>=0)s.shop[it.id]=Math.floor(v);}
  if(o.unlocked&&typeof o.unlocked==='object')for(const c of CHARS)if(o.unlocked[c.id]===true)s.unlocked[c.id]=true;
  s.unlocked.fabra=true;
  if(Array.isArray(o.gloss))s.gloss=[...new Set(o.gloss.filter(w=>typeof w==='string'&&hasOwn(CORR,w)))];
  s.muted=o.muted===true;s.spaced=o.spaced===true;if(typeof o.calm==='boolean')s.calm=o.calm;
  if(typeof o.lastChar==='string'&&CHARS.some(c=>c.id===o.lastChar))s.lastChar=o.lastChar;
  // Prejudicis vençuts: {id:{n: vegades, best: millor temps en segons}}. Es conserven encara que l'id ja no existeixi.
  if(o.prej&&typeof o.prej==='object'&&!Array.isArray(o.prej))for(const id of Object.keys(o.prej).slice(0,60)){const r=o.prej[id];
    if(id!=='__proto__'&&/^[a-z0-9_-]{1,40}$/.test(id)&&r&&typeof r==='object')s.prej[id]={n:Math.floor(num(r.n,0,0)),best:num(r.best,0,0)};}
  return s;
}
let memorySave=null;
function loadSave(){
  try{const r=localStorage.getItem(SAVE_KEY);if(r)return sanitize(JSON.parse(r));const old=localStorage.getItem(OLD_KEY);if(old)return sanitize(JSON.parse(old));}catch(e){}
  return memorySave?sanitize(memorySave):defaultSave();
}
// Amb dues pestanyes obertes, cadascuna té la seva còpia de `save`. lastRaw és el text que aquesta pestanya ha llegit o
// escrit per última vegada: si el desat és diferent, l'ha canviat una altra pestanya i cal partir d'aquell.
let lastRaw=null;const readRaw=()=>{try{return localStorage.getItem(SAVE_KEY);}catch(e){return null;}};
function persist(){memorySave=JSON.parse(JSON.stringify(save));const raw=JSON.stringify(save);try{localStorage.setItem(SAVE_KEY,raw);lastRaw=raw;}catch(e){}}
let save=loadSave();lastRaw=readRaw();
// Cal cridar-la abans de sumar o canviar res de `save`. Torna true si ha canviat.
function syncSave(){const raw=readRaw();if(!raw||raw===lastRaw)return false;try{set({save:sanitize(JSON.parse(raw))});}catch(e){return false;}lastRaw=raw;return true;}
const lv=id=>save.shop[id]||0;
const encodeSave=()=>btoa(unescape(encodeURIComponent(JSON.stringify(save))));
const decodeSave=str=>JSON.parse(decodeURIComponent(escape(atob(str.trim()))));

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{SAVE_KEY,MAX_CH,defaultSave,sanitize,persist,save,syncSave,lv,encodeSave,decodeSave});
L.sync.push(()=>{({save}=L);});
})(window.__lletrabonk);
