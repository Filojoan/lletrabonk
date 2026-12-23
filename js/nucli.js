// Lletrabonk · js/nucli.js · objecte intern L i utilitats
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(){
'use strict';
// Cada fitxer del joc és una funció tancada: res no és visible des de la consola del navegador. Els fitxers comparteixen
// aquest objecte L, que main.js esborra de `window` quan tot s'ha carregat.
//  · L.link: funcions que cada fitxer executa al final per agafar el que ve de fitxers posteriors.
//  · L.sync i set({nom:valor}): les variables que canvien (G, state, save…) tenen una còpia a cada fitxer que les fa servir;
//    per canviar-les cal cridar sempre set(), que les actualitza a tot arreu. No hi assignis mai res directament.
const L=window.__lletrabonk={link:[],sync:[]};
const set=L.set=o=>{Object.assign(L,o);for(const f of L.sync)f();};

// ================= UTILITATS =================
const TAU=Math.PI*2;
const rand=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>v<a?a:(v>b?b:v);
const $=id=>document.getElementById(id);
// Tipografia de tot el joc (decisió de l'autor, 17-12-2026). Si no carrega, es fa servir la del sistema.
const FONT='"Atkinson Hyperlegible Next",system-ui,sans-serif';
const SUF=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
function fmt(n){
  if(!isFinite(n)) return '∞';
  if(n<0) return '-'+fmt(-n);
  if(n<1000) return String(Math.floor(n));
  let i=Math.floor(Math.log10(n)/3);if(n/Math.pow(1000,i)>=999.5)i++;
  if(i<SUF.length){const v=n/Math.pow(1000,i);return (v<10?v.toFixed(2):v<100?v.toFixed(1):v.toFixed(0)).replace('.',',')+SUF[i];}
  return n.toExponential(2).replace('.',',');
}
const fmt1=v=>String(Math.round(v*10)/10).replace('.',',');
const fmtTime=t=>{t=Math.max(0,Math.floor(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
function roman(n){if(!(n<1e5))return String(n);const m=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let s='';for(const [v,r] of m){while(n>=v){s+=r;n-=v;}}return s;}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Nombre sempre igual per a cada parella (a,b): serveix per col·locar coses al mapa infinit sense haver-les de desar.
function hash2(a,b){let h=(a*374761393+b*668265263)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0);}
const hasOwn=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
// Color de categoria, raresa o arma enfosquit, per escriure'l sobre el pergamí amb prou contrast (si el navegador no coneix color-mix, surt la tinta normal)
const fosc=c=>`color-mix(in srgb,${c} 74%,#000)`;

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{TAU,rand,pick,clamp,$,FONT,fmt,fmt1,fmtTime,roman,esc,fosc,hash2,hasOwn});
})();
