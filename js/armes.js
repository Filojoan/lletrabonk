// Lletrabonk · js/armes.js · les 12 armes i els topalls
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {LLULL_L,TAU,fmt1,hasOwn,pick,rand,sfx}=L;
let G; // canvien durant la partida
let addProj,hitEnemy,nearestEnemies,query; // d'altres fitxers, disponibles quan tot s'ha carregat

// ================= ARMES =================
const CAP={haste:4,area:3,dur:3,speed:2.5,evade:.6};
const hasteOf=()=>Math.min(G.p.haste,CAP.haste);
const areaOf=()=>Math.min(G.p.area,CAP.area);
const durOf=()=>Math.min(G.p.dur,CAP.dur);
// Avís per a les cartes: el tom es pot continuar triant, però el seu efecte ja ha arribat al topall.
const TOME_CAP={cadencia:p=>p.haste>=CAP.haste,area:p=>p.area>=CAP.area,durada:p=>p.dur>=CAP.dur,rapidesa:p=>p.speedMul>=CAP.speed,evasio:p=>p.evade>=CAP.evade,sort:p=>p.crit>=1};
const tomeCapped=id=>hasOwn(TOME_CAP,id)&&TOME_CAP[id](G.p);
const WEAPONS={
  dicc:{name:'Diccionari normatiu',ab:'DIC',color:'#1f3fbf',desc:"Llança diccionaris contra l'enemic més proper.",
    st:L=>({dmg:14+5*(L-1),n:Math.min(6,1+Math.floor(L/3)),pierce:Math.floor(L/2),cd:.8*Math.pow(.94,L-1)}),
    info:s=>`Dany ${fmt1(s.dmg)} · ${s.n} ${s.n===1?'projectil':'projectils'} · perfora ${s.pierce}`,
    update(w,dt){w.cd-=dt*hasteOf();if(w.cd>0)return;const s=this.st(w.lvl);const n=Math.min(10,s.n+G.p.extraProj);
      const ts=nearestEnemies(G.p.x,G.p.y,n,440);if(!ts.length){w.cd=.1;return;}w.cd=s.cd;
      for(let i=0;i<n;i++){const e=ts[i%ts.length];const a=Math.atan2(e.y-G.p.y,e.x-G.p.x)+(i>=ts.length?rand(-.3,.3):0);addProj('book',a,560,s.dmg,s.pierce,1.5,10);}
      sfx('shoot');}},
  roda:{name:"Roda de l'Ars Magna",ab:'ARS',color:'#7a2e8f',desc:'Lletres lul·lianes que orbiten al teu voltant.',
    st:L=>({dmg:12+4*(L-1),n:Math.min(9,2+Math.floor(L/2)),R:72+8*(L-1),spd:3.2+.12*(L-1)}),
    info:s=>`Dany ${fmt1(s.dmg)} · ${s.n} lletres · radi ${Math.round(s.R)}`,
    update(w,dt){const s=this.st(w.lvl);const R=s.R*areaOf();const orbR=13*Math.sqrt(areaOf());
      w.ang=(w.ang||0)+dt*s.spd*(.6+.4*hasteOf());w.orbs=[];w.orbR=orbR;w.R=R;
      for(let i=0;i<s.n;i++){const a=w.ang+i*TAU/s.n;const ox=G.p.x+Math.cos(a)*R,oy=G.p.y+Math.sin(a)*R;w.orbs.push({x:ox,y:oy,l:LLULL_L[i%LLULL_L.length]});
        query(ox,oy,orbR,e=>{const dx=e.x-ox,dy=e.y-oy,rr=e.r+orbR;if(dx*dx+dy*dy<rr*rr){const lt=e.lastHit.roda;if(lt===undefined||G.t-lt>=.4){e.lastHit.roda=G.t;hitEnemy(e,s.dmg,{kx:dx,ky:dy,kb:130});}}});}}},
  espasa:{name:'Espasa de Tirant',ab:'ESP',color:'#b3261e',desc:'Tall ample cap on mires. Al nivell 4, també enrere.',
    st:L=>({dmg:20+7*(L-1),R:105+9*(L-1),cd:1.15*Math.pow(.93,L-1),both:L>=4,arc:L>=7?2.5:2.05}),
    info:s=>`Dany ${fmt1(s.dmg)} · abast ${Math.round(s.R)}${s.both?' · doble tall':''}`,
    update(w,dt){w.cd-=dt*hasteOf();if(w.cd>0)return;const s=this.st(w.lvl);w.cd=s.cd;const R=s.R*areaOf();const p=G.p;
      const dirs=[p.face];if(s.both)dirs.push(p.face+Math.PI);const sw=++G.swing;
      for(const a of dirs){G.slashes.push({a,R,arc:s.arc,t:0,dur:.2,dead:false});
        query(p.x,p.y,R,e=>{if(e.lastHit.swing===sw)return;const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy);if(d>R+e.r*.6)return;let da=Math.atan2(dy,dx)-a;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;
          if(Math.abs(da)<=s.arc/2||d<e.r+p.r){e.lastHit.swing=sw;hitEnemy(e,s.dmg,{kx:dx,ky:dy,kb:230});}});}
      sfx('slash');}},
  coloms:{name:'Coloms de la plaça',ab:'COL',color:'#1d7a5c',desc:"Coloms que persegueixen l'error més proper.",
    st:L=>({dmg:12+4*(L-1),n:Math.min(8,1+Math.floor((L+1)/2)),cd:1.15*Math.pow(.94,L-1),pierce:L>=5?1:0}),
    info:s=>`Dany ${fmt1(s.dmg)} · ${s.n} ${s.n===1?'colom':'coloms'}${s.pierce?' · perforen':''}`,
    update(w,dt){w.cd-=dt*hasteOf();if(w.cd>0)return;if(!G.enemies.length){w.cd=.15;return;}const s=this.st(w.lvl);w.cd=s.cd;const n=Math.min(10,s.n+G.p.extraProj);
      for(let i=0;i<n;i++)addProj('dove',rand(0,TAU),330,s.dmg,s.pierce,3.5,11,{retarget:0,target:null,flap:rand(0,TAU)});sfx('dove');}},
  accents:{name:'Accents oberts i tancats',ab:'ACC',color:'#0f6a8f',desc:'Dispara accents en totes direccions, girant.',
    st:L=>({dmg:7+3*(L-1),n:Math.min(12,2+Math.floor(L/2)),cd:1.05*Math.pow(.95,L-1),pierce:1+Math.floor(L/3)}),
    info:s=>`Dany ${fmt1(s.dmg)} · ${s.n} accents · perforen ${s.pierce}`,
    update(w,dt){w.cd-=dt*hasteOf();if(w.cd>0)return;const s=this.st(w.lvl);w.cd=s.cd;w.rot=(w.rot||0)+.55;const n=Math.min(14,s.n+G.p.extraProj);
      for(let i=0;i<n;i++)addProj('accent',w.rot+i*TAU/n,430,s.dmg,s.pierce,1.25,9,{ch:i%2?'`':'´'});sfx('shoot');}},
  punt:{name:'Punt volat',ab:'L·L',color:'#3d4a73',desc:'Aura de punts volats que crema i alenteix.',
    st:L=>({dmg:4+2.5*(L-1),R:62+10*(L-1),tick:.5*Math.pow(.96,L-1)}),
    info:s=>`Dany ${fmt1(s.dmg)} cada ${fmt1(s.tick)} s · radi ${Math.round(s.R)}`,
    update(w,dt){const s=this.st(w.lvl);w.R=s.R*areaOf();w.cd-=dt*hasteOf();if(w.cd>0)return;w.cd=s.tick;const p=G.p;
      query(p.x,p.y,w.R,e=>{const dx=e.x-p.x,dy=e.y-p.y,rr=w.R+e.r*.5;if(dx*dx+dy*dy<rr*rr){hitEnemy(e,s.dmg,{quiet:true});e.slowT=.6*durOf();}});}},
  flama:{name:'Flama del Canigó',ab:'FLA',color:'#c2560c',desc:'Encén focs sota els enemics.',
    st:L=>({dmg:8+3*(L-1),n:Math.min(5,1+Math.floor((L+1)/3)),R:50+5*(L-1),cd:1.8*Math.pow(.93,L-1)}),
    info:s=>`Dany ${fmt1(s.dmg)} per cremada · ${s.n} ${s.n===1?'foc':'focs'} · radi ${Math.round(s.R)}`,
    update(w,dt){w.cd-=dt*hasteOf();if(w.cd>0)return;const s=this.st(w.lvl);w.cd=s.cd;const c=nearestEnemies(G.p.x,G.p.y,24,480);
      for(let i=0;i<s.n;i++){let x,y;if(c.length){const e=pick(c);x=e.x;y=e.y;}else{const a=rand(0,TAU);x=G.p.x+Math.cos(a)*rand(60,220);y=G.p.y+Math.sin(a)*rand(60,220);}
        const life=2.6*durOf();G.zones.push({x,y,r:s.R*areaOf(),life,dur:life,tick:0,dmg:s.dmg,dead:false});}
      sfx('fire');}},
  veles:{name:'Veles e vents',ab:'VEL',color:'#2b8ac2',desc:'Ràfega de vent que empeny els enemics i desvia els trets.',
    st:L=>({dmg:8+3*(L-1),R:170+12*(L-1),cd:1.9*Math.pow(.93,L-1),arc:1.3+.05*(L-1)}),
    info:s=>`Dany ${fmt1(s.dmg)} · abast ${Math.round(s.R)} · empenta forta`,
    update(w,dt){w.cd-=dt*hasteOf();if(w.cd>0)return;const s=this.st(w.lvl);w.cd=s.cd;const p=G.p,a=p.face,R=s.R*areaOf(),half=s.arc/2;
      G.gusts.push({a,R,arc:s.arc,t:0,dur:.4,dead:false});
      const inCone=(x,y,extra)=>{const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy);if(d>R+extra)return false;let da=Math.atan2(dy,dx)-a;while(da>Math.PI)da-=TAU;while(da<-Math.PI)da+=TAU;return Math.abs(da)<=half||d<p.r+extra;};
      query(p.x,p.y,R,e=>{if(inCone(e.x,e.y,e.r*.6))hitEnemy(e,s.dmg,{kx:e.x-p.x,ky:e.y-p.y,kb:900});});
      for(const b of G.eprojs)if(!b.dead&&inCone(b.x,b.y,0))b.dead=true;
      sfx('wind');}},
  pi:{name:'Pi de Formentor',ab:'PI',color:'#2e7d32',desc:'Arrels que atrapen els enemics i els fan mal.',
    st:L=>({dmg:14+5*(L-1),n:Math.min(7,1+Math.floor((L+1)/2)),cd:1.9*Math.pow(.93,L-1),root:1.2+.1*(L-1),R:48+4*(L-1)}),
    info:s=>`Dany ${fmt1(s.dmg)} · ${s.n} arrels · atrapa ${fmt1(s.root)} s`,
    update(w,dt){w.cd-=dt*hasteOf();if(w.cd>0)return;const c=nearestEnemies(G.p.x,G.p.y,20,460);if(!c.length){w.cd=.2;return;}const s=this.st(w.lvl);w.cd=s.cd;
      const used=new Set();
      for(let i=0;i<s.n&&used.size<c.length;i++){let e=pick(c),g=0;while(used.has(e)&&g++<20)e=pick(c);used.add(e);
        const R=s.R*areaOf(),rt=s.root*durOf(),x=e.x,y=e.y;G.roots.push({x,y,r:R,t:0,dur:Math.max(.5,rt),dead:false});
        query(x,y,R,o=>{const dx=o.x-x,dy=o.y-y,rr=R+o.r*.5;if(dx*dx+dy*dy<rr*rr){o.rootT=Math.max(o.rootT,o.boss?rt*.35:rt);hitEnemy(o,s.dmg,{quiet:true});}});}
      sfx('root');}},
  rima:{name:'Rima consonant',ab:'RIM',color:'#8a3bd1',desc:'Un raig que salta de rima en rima entre enemics.',
    st:L=>({dmg:10+4*(L-1),chain:Math.min(10,2+L),cd:1.5*Math.pow(.94,L-1)}),
    info:s=>`Dany ${fmt1(s.dmg)} · salta ${s.chain} cops`,
    update(w,dt){w.cd-=dt*hasteOf();if(w.cd>0)return;let cur=nearestEnemies(G.p.x,G.p.y,1,400)[0];if(!cur){w.cd=.15;return;}const s=this.st(w.lvl);w.cd=s.cd;
      const pts=[{x:G.p.x,y:G.p.y}],hit=[];const n=Math.min(14,s.chain+G.p.extraProj);
      for(let i=0;i<n&&cur;i++){pts.push({x:cur.x,y:cur.y});hit.push(cur.id);const tg=cur;hitEnemy(tg,s.dmg,{quiet:true});cur=nearestEnemies(tg.x,tg.y,1,170,hit)[0];}
      G.bolts.push({pts,t:0,dur:.2,dead:false});sfx('zap');}},
  apos:{name:'Apòstrof boomerang',ab:"L'",color:'#9c4a12',desc:'Un apòstrof que va i torna, travessant-ho tot.',
    st:L=>({dmg:12+5*(L-1),n:Math.min(5,1+Math.floor(L/3)),cd:1.5*Math.pow(.94,L-1),range:240+12*(L-1)}),
    info:s=>`Dany ${fmt1(s.dmg)} · ${s.n} ${s.n===1?'apòstrof':'apòstrofs'} · abast ${Math.round(s.range)}`,
    update(w,dt){w.cd-=dt*hasteOf();if(w.cd>0)return;const s=this.st(w.lvl);w.cd=s.cd;const t=nearestEnemies(G.p.x,G.p.y,1,520)[0];
      const a0=t?Math.atan2(t.y-G.p.y,t.x-G.p.x):G.p.face;const n=Math.min(8,s.n+G.p.extraProj);
      for(let i=0;i<n;i++)addProj('boom',a0+(i-(n-1)/2)*.45,520,s.dmg,9999,4,13,{tOut:s.range*Math.sqrt(durOf())/520,back:false,spin:0});sfx('shoot');}},
  guio:{name:'Guionet',ab:'—',color:'#1a1d2e',desc:"Una llança que travessa tota una fila d'enemics.",
    st:L=>({dmg:16+6*(L-1),n:Math.min(4,1+Math.floor(L/4)),cd:1.6*Math.pow(.94,L-1)}),
    info:s=>`Dany ${fmt1(s.dmg)} · ${s.n} ${s.n===1?'guionet':'guionets'} · travessen tot`,
    update(w,dt){w.cd-=dt*hasteOf();if(w.cd>0)return;const s=this.st(w.lvl);w.cd=s.cd;const t=nearestEnemies(G.p.x,G.p.y,1,620)[0];
      const a0=t?Math.atan2(t.y-G.p.y,t.x-G.p.x):G.p.face;const n=Math.min(8,s.n+G.p.extraProj);
      for(let i=0;i<n;i++)addProj('lance',a0+(i-(n-1)/2)*.12,900,s.dmg,9999,.9,10);sfx('slash');}}
};
const BASE_SLOTS=6,MAX_SLOTS=9,WEAPON_MAX=10,TOME_MAX=10,DEAL_MAX=10;

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{CAP,areaOf,tomeCapped,WEAPONS,BASE_SLOTS,MAX_SLOTS,WEAPON_MAX,TOME_MAX,DEAL_MAX});
L.link.push(()=>{({addProj,hitEnemy,nearestEnemies,query}=L);});
L.sync.push(()=>{({G}=L);});
})(window.__lletrabonk);
