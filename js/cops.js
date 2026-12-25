// Lletrabonk · js/cops.js · cops mestres: un de propi per a cada autor
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {TAU,fmt,rand,sfx}=L;
let {H,W,ZOOM}=L; // canvien durant la partida
let G; // canvia durant la partida
let addFloater,banner,killEnemy,nearestEnemies,query; // d'altres fitxers, disponibles quan tot s'ha carregat

// ================= COPS MESTRES =================
// Taula aprovada per l'autor (23-12-2026) a partir d'una proposta de Claude; xifres de Claude, pendents de revisió.
// Tots treuen un 12% de la vida màxima a cada cap (una sola vegada) i donen 1 s d'invulnerabilitat. Mentre dura, la barra no es carrega.
// G.ultFx és el cop en marxa: k autor, t temps, dur durada, r/max ona inicial, id número de cop.
const cor=()=>Math.hypot(W,H)/ZOOM; // diagonal de la pantalla, en unitats del joc
const aLaPantalla=(x,y,m)=>Math.abs(x-G.p.x)<W/2/ZOOM+m&&Math.abs(y-G.p.y)<H/2/ZOOM+m; // és a la pantalla?
// Enemics normals que toquen un cercle: queden corregits. Els caps no.
function escombra(x,y,r){query(x,y,r,e=>{if(e.boss)return;const dx=e.x-x,dy=e.y-y,rr=r+e.r*.7;if(dx*dx+dy*dy<rr*rr)killEnemy(e);});}
const COPS={
  // Fabra: corregeix tota la pantalla; les paraules donen el doble d'experiència (vegeu killEnemy)
  fabra:{dur:0,ona(e){killEnemy(e);},tret:true},
  // Llull: nou discs gegants que giren a distàncies diferents
  llull:{dur:6,start(u){u.discs=[];},update(u){
    for(let i=0;i<9;i++){const a=u.t*(i%2?-2.6:2.6)+i*TAU/9,R=110+(i%3)*105+18*Math.sin(u.t*3+i);const d=u.discs[i]||(u.discs[i]={});d.x=G.p.x+Math.cos(a)*R;d.y=G.p.y+Math.sin(a)*R;d.r=46;d.a=a;escombra(d.x,d.y,d.r);}}},
  // Tirant: càrrega invulnerable que arrasa el que toca (la velocitat s'aplica a update)
  tirant:{dur:3,update(u){G.p.inv=Math.max(G.p.inv,.3);u.R=78;escombra(G.p.x,G.p.y,u.R);}},
  // Rodoreda: 24 coloms que travessen els enemics
  rodoreda:{dur:5,start(){for(let i=0;i<24;i++){const a=i*TAU/24;
    G.projs.push({kind:'dove',x:G.p.x,y:G.p.y,vx:Math.cos(a)*430,vy:Math.sin(a)*430,dmg:0,cop:true,pierce:9999,life:5,r:14,hits:[],rot:a,bounces:0,dead:false,retarget:.35,target:null,flap:rand(0,TAU)});}}},
  // Verdaguer: anell de vuit focs que acompanya el jugador
  verdaguer:{dur:5,start(u){u.focs=[];for(let i=0;i<8;i++){const z={x:G.p.x,y:G.p.y,r:84,life:5,dur:5,tick:0,dmg:0,cop:true,dead:false};u.focs.push(z);G.zones.push(z);}},
    update(u){u.focs.forEach((z,i)=>{const a=i*TAU/8+u.t*.7,R=205*Math.min(1,u.t/.3);z.x=G.p.x+Math.cos(a)*R;z.y=G.p.y+Math.sin(a)*R;escombra(z.x,z.y,z.r);});}},
  // March: tres onades de vent que empenyen, esborren els trets i treuen cadascuna un 34% de la vida
  march:{dur:2.4,start(u){u.ones=[0,.6,1.2].map(t0=>({t0,r:0,fets:new Set()}));},update(u){const m=cor()*.6;
    for(const o of u.ones){if(u.t<o.t0)continue;o.r=(u.t-o.t0)/1.2*m;if(o.r>m)continue;const r2=o.r*o.r;
      for(const e of G.enemies){if(e.dead||e.boss||o.fets.has(e.id))continue;const dx=e.x-G.p.x,dy=e.y-G.p.y,d2=dx*dx+dy*dy;if(d2>r2)continue;o.fets.add(e.id);
        const d=Math.sqrt(d2)||1;e.kx+=dx/d*700;e.ky+=dy/d*700;e.flash=.1;e.hp-=e.maxHp*.34;if(e.hp<=0)killEnemy(e);}
      for(const b of G.eprojs){const dx=b.x-G.p.x,dy=b.y-G.p.y;if(dx*dx+dy*dy<=r2)b.dead=true;}}}},
  // Costa i Llobera: arrels a tota la pantalla; atrapen, consumeixen un 30% de la vida per segon i curen el jugador (un 40% en total)
  costa:{dur:4,start(u){u.tic=0;},update(u,dt){const p=G.p;p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.1*dt);u.tic-=dt;const tic=u.tic<=0;if(tic)u.tic=.5;
    for(const e of G.enemies){if(e.dead||!aLaPantalla(e.x,e.y,60))continue;if(!e.boss){e.rootT=Math.max(e.rootT,.3);e.kx=e.ky=0;if(tic){e.hp-=e.maxHp*.15;e.flash=.06;if(e.hp<=0)killEnemy(e);}}
      else if(tic)e.rootT=Math.max(e.rootT,.2);}
    if(tic)for(let i=0;i<14;i++)G.roots.push({x:p.x+rand(-.5,.5)*W/ZOOM,y:p.y+rand(-.5,.5)*H/ZOOM,r:rand(60,95),t:0,dur:1.4,dead:false});}},
  // Salvà: un llamp de 40 salts; en acabar, atreu totes les lletres, que valen un 50% més
  salva:{dur:.8,start(u){u.n=0;u.cur={x:G.p.x,y:G.p.y};},update(u){const fins=Math.min(40,Math.ceil(u.t/.8*40)),pts=[{x:u.cur.x,y:u.cur.y}];
    while(u.n<fins){u.n++;let e=nearestEnemies(u.cur.x,u.cur.y,6,420).find(o=>!o.boss);if(!e)e=nearestEnemies(G.p.x,G.p.y,12,cor()*.6).find(o=>!o.boss);if(!e)break;pts.push({x:e.x,y:e.y});u.cur={x:e.x,y:e.y};killEnemy(e);}
    if(pts.length>1)G.bolts.push({pts,t:0,dur:.35,dead:false});},
    fi(){for(const g of G.gems){if(g.dead)continue;g.v*=1.5;g.pull=true;}addFloater(G.p.x,G.p.y-60,'Lletres madures: ×1,5','#8a6200',18,1.4,true);}},
  // Víctor Català: el temps s'atura per als enemics, els caps i els trets (vegeu tempsAturat a update)
  catala:{dur:4}
};
const tempsAturat=()=>!!(G.ultFx&&G.ultFx.k==='catala');
const copVelocitat=()=>G.ultFx&&G.ultFx.k==='tirant'?1.9:1;
function tryUlt(){
  if(G.ult<100||G.ultFx)return;G.ult=0;G.ultCount++;G.p.ultPose=.8;const k=G.char.id,C=COPS[k];
  const u=G.ultFx={k,t:0,dur:C.dur,x:G.p.x,y:G.p.y,r:0,max:cor()*.75,id:G.ultCount,ona:true};
  G.p.inv=Math.max(G.p.inv,1);G.shake=14;sfx('ult');if(C.start)C.start(u);
  banner(G.char.ult.toUpperCase(),G.char.ultd,G.char.color,1.8);
}
function updateUlt(dt){
  const u=G.ultFx;if(!u)return;const C=COPS[u.k];u.t+=dt;u.x=G.p.x;u.y=G.p.y;
  // ona inicial: toca els caps (12%) i, amb Fabra, corregeix tothom i esborra els trets
  if(u.ona){u.r+=1500*dt;const r2=u.r*u.r;
    for(const e of G.enemies){if(e.dead||e.ultId===u.id||!(e.boss||C.ona))continue;const dx=e.x-u.x,dy=e.y-u.y;if(dx*dx+dy*dy>r2)continue;e.ultId=u.id;
      if(e.boss){const d=(G.groups[e.group]?G.groups[e.group].max:e.maxHp)*.12;e.hp=Math.max(e.hp-d,e.minHp||0);e.flash=.2;addFloater(e.x,e.y-e.r,fmt(d),'#8a6200',24,.9);if(e.hp<=0)killEnemy(e);}else C.ona(e);}
    if(C.tret)for(const b of G.eprojs){const dx=b.x-u.x,dy=b.y-u.y;if(dx*dx+dy*dy<=r2)b.dead=true;}
    if(u.r>=u.max)u.ona=false;}
  if(C.update&&u.t<=u.dur+dt)C.update(u,dt);
  if(!u.ona&&u.t>=u.dur){if(C.fi)C.fi(u);if(G.ultFx===u)G.ultFx=null;}
}

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{COPS,tryUlt,updateUlt,tempsAturat,copVelocitat});
L.link.push(()=>{({addFloater,banner,killEnemy,nearestEnemies,query}=L);});
L.sync.push(()=>{({G,H,W,ZOOM}=L);});
})(window.__lletrabonk);
