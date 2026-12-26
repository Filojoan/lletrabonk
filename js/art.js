// Lletrabonk · js/art.js · imatges, llenç i dibuixos que es guarden en memòria
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {set,$,BOSSK,ETYPES,FONT,OBJ_KEYS,TAU,clamp}=L;
let {save}=L; // canvien durant la partida
let G; // canvien durant la partida

// ================= ART DELS AUTORS =================
// Fulls de 8 fotogrames en una fila: 0-3 caminar, 4-5 repòs, 6 cop rebut, 7 atac especial.
// fw/fh: mida del fotograma en píxels; body: alçada del cos (sense els efectes de l'atac especial); cx: centre del cos (0-1).
const SPRITES={"fabra":{"fw":105,"fh":125,"body":112,"frames":8,"cx":0.488},"llull":{"fw":120,"fh":118,"body":112,"frames":8,"cx":0.472},"tirant":{"fw":121,"fh":114,"body":112,"frames":8,"cx":0.432},"rodoreda":{"fw":132,"fh":126,"body":112,"frames":8,"cx":0.461},"verdaguer":{"fw":92,"fh":120,"body":112,"frames":8,"cx":0.522},"march":{"fw":127,"fh":120,"body":112,"frames":8,"cx":0.464},"costa":{"fw":94,"fh":114,"body":112,"frames":8,"cx":0.491},"salva":{"fw":100,"fh":116,"body":112,"frames":8,"cx":0.47},"catala":{"fw":117,"fh":114,"body":112,"frames":8,"cx":0.495}};
const PORTRAITS={fabra:'assets/retrats/fabra.webp',llull:'assets/retrats/llull.webp',tirant:'assets/retrats/tirant.webp',rodoreda:'assets/retrats/rodoreda.webp',verdaguer:'assets/retrats/verdaguer.webp',march:'assets/retrats/march.webp',costa:'assets/retrats/costa.webp',salva:'assets/retrats/salva.webp',catala:'assets/retrats/catala.webp'};
const ART={};
for(const id in SPRITES){const img=new Image();ART[id]={img,ok:false};img.onload=()=>{ART[id].ok=true;};img.onerror=()=>{ART[id].ok=false;};img.src='assets/sprites/'+id+'.webp';}
for(const id in PORTRAITS){if(!ART[id])ART[id]={ok:false};const im=new Image();im.onerror=()=>{ART[id].por=false;};im.src=PORTRAITS[id];}
// Sprites dels caps (assets/caps/<clau>.webp), amb el mateix format de 8 fotogrames que els autors.
// El Follet té dues versions: la gran (fase 1) i la petita (quan es multiplica a la fase 2).
const BOSS_SPRITES={"follet":{"fw":200,"fh":260,"body":256,"frames":8,"cx":0.454},"follet-petit":{"fw":151,"fh":163,"body":160,"frames":8,"cx":0.514},
  "bruixa":{"fw":291,"fh":292,"body":288,"frames":8,"cx":0.512},"dimoni":{"fw":284,"fh":292,"body":288,"frames":8,"cx":0.494},"ciclop":{"fw":278,"fh":292,"body":288,"frames":8,"cx":0.495},"gegant":{"fw":290,"fh":292,"body":288,"frames":8,"cx":0.476},
  "mopia":{"fw":318,"fh":293,"body":288,"frames":8,"cx":0.49},"aranya":{"fw":334,"fh":307,"body":288,"frames":8,"cx":0.502},
  "talp":{"fw":356,"fh":337,"body":288,"frames":8,"cx":0.454},"rata":{"fw":336,"fh":317,"body":288,"frames":8,"cx":0.497}};
// Mida al joc de cada aspecte de cap: h = alçada del cos en px (l'autor fa 58), r = radi de col·lisió (com a màxim MAXR-4),
// fly = px que s'enlaira mentre camina (la bruixa camina volant amb l'escombra). Els grans caps (dimoni, gegant) són els més grans.
// Xifres de Claude, pendents de revisió de l'autor (l'autor va demanar que el Follet fos com a mínim el doble del protagonista).
const BOSS_LOOK={follet:{art:'follet',h:128,r:50},'follet-petit':{art:'follet-petit',h:76,r:30},
  bruixa:{art:'bruixa',h:128,r:46,fly:16},ciclop:{art:'ciclop',h:136,r:50},dimoni:{art:'dimoni',h:150,r:56},gegant:{art:'gegant',h:160,r:56},
  mopia:{art:'mopia',h:128,r:46},
  talp:{art:'talp',h:150,r:54},rata:{art:'rata',h:150,r:54}, // caps de la sala
  aranya:{art:'aranya',h:160,r:54}}; // cap de la sala; si el sprite no carrega, la dibuixa drawAranya (js/prejudicis.js)
const BART={};
// Sprites dels atacs de cada cap (assets/mapa/<clau>.webp), que es carreguen amb ell.
const BOSS_FX={dimoni:['foguera'],bruixa:['bassal'],aranya:['aranya-tela','aranya-bolla','aranya-flama','aranya-fil','aranya-lligams','aranya-capoll'],
  talp:['talp-ona','talp-estrelles','talp-munt','talp-forat','talp-erupcio','talp-arenes','talp-terros','talp-cuirassa'],
  rata:['rata-virus','rata-infeccio','rata-rapinyada','rata-petita','rata-miasma']};
// Els sprites dels caps són els fitxers més grossos: es carreguen quan s'acosta el seu capítol (loadBosses, a caps.js).
// Si un no ha arribat a temps o no hi ha connexió, el cap es dibuixa com a targeta i es torna a intentar més endavant.
function loadBossArt(kind){for(const id of kind==='follet'?['follet','follet-petit']:[kind])if(BOSS_SPRITES[id]&&!(BART[id]&&(BART[id].ok||BART[id].wait))){
  const img=new Image(),A=BART[id]={img,ok:false,wait:true,white:null};img.onload=()=>{A.ok=true;A.wait=false;};img.onerror=()=>{A.wait=false;};img.src='assets/caps/'+id+'.webp';}
  for(const h of BOSS_FX[kind]||[])if(!(MART[h]&&(MART[h].ok||MART[h].wait))){loadImg('assets/mapa/'+h+'.webp',MART,h);MART[h].wait=true;MART[h].img.addEventListener('error',()=>{MART[h].wait=false;});}}
// Sprites de les armes (assets/armes/<clau>.webp). Si un no carrega, el joc dibuixa la forma de sempre.
// n: fotogrames en una fila. Les altres xifres situen el dibuix (en píxels del fitxer o en fracció del fotograma).
const WEAPON_ART={
  dicc:{n:1},roda:{n:1},apos:{n:1},
  coloms:{n:2},accents:{n:2},punt:{n:2,ay:.6},
  espasa:{n:4,cx:-66.5,cy:291,R:312},           // centre i radi exterior del cercle del tall
  flama:{n:4,ax:.5,ay:.86,k:2/3},               // el peu del Canigó, al centre de la zona; amplada = 2/3 del diàmetre
  pi:{n:4,ax:.497,ay:.498},
  veles:{n:4,oy:228},'veles-objecte':{n:1},     // el vent surt del mig de l'esquerra; el ventall va a part
  rima:{n:3},                                   // tres variants del llamp; cada extrem toca el centre de la vora
  guio:{n:1}
};
const WART={};
for(const id in WEAPON_ART){const img=new Image();WART[id]=Object.assign({img,ok:false},WEAPON_ART[id]);img.onload=()=>{WART[id].ok=true;WART[id].fw=img.width/WART[id].n;WART[id].fh=img.height;};img.onerror=()=>{WART[id].ok=false;};img.src='assets/armes/'+id+'.webp';}
const wartOk=id=>WART[id]&&WART[id].ok;

// ================= TERRES, MARCS I EFECTES (LPC Revised i Kenney; vegeu assets/README.md) =================
// Terra de cada època, en el mateix ordre que ERES (tria de l'autor, 23-12-2026). Es genera amb tools/sprites.py terres.
// A TERRA hi ha, per a cada època, el terra (<clau>, bloc de 1024 px que es repeteix) i el full de peces sòlides (<clau>-peces).
const TERRA_KEYS=['homilies','besties','segle-or','decadencia','renaixenca','modernisme','noucentisme','avantguardes','postguerra','avui'];
const TERRA={},UI={};
function loadImg(src,obj,k,cb){const img=new Image();obj[k]={img,ok:false};img.onload=()=>{obj[k].ok=true;if(cb)cb();};img.onerror=()=>{obj[k].ok=false;};img.src=src;}
// Es carreguen el de l'època que es juga i el de la següent. Si un no arriba, es torna a provar en canviar d'època.
function loadTerra(era){for(const i of [era,(era+1)%TERRA_KEYS.length])for(const k of [TERRA_KEYS[i],TERRA_KEYS[i]+'-peces']){
  if(TERRA[k]&&(TERRA[k].ok||TERRA[k].wait))continue;loadImg('assets/terra/'+k+'.webp',TERRA,k);const T=TERRA[k];T.wait=true;T.img.addEventListener('error',()=>{T.wait=false;});}}
loadTerra(0);
// Marcs (Fantasy UI Borders, blancs: el joc els tenyeix) i efectes (Particle Pack). Quan arriben, es refan els sprites de les paraules.
for(const k of ['marc-paraula','marc-elit','marc-cap','marc-gran','marc-hud','fx-orbe','fx-foc'])loadImg('assets/ui/'+k+'.png',UI,k,()=>{spriteCache.clear();});
// Tapes del llibre dels menús (CSS, classe «framed») i marc de la targeta del joc.
loadImg('assets/ui/tapes.png',UI,'tapes',()=>{document.body.classList.add('framed');});
// Sprites del mapa (assets/mapa/<clau>.webp, imatges de l'autor): cofre, tret enemic (2 fotogrames), lletres d'experiència
// (3 fotogrames: normal, grossa i daurada), portal (arc buit i disc del remolí, que gira darrere l'arc) i objectes
// del mapa (obj-<clau>). Si un no carrega, el joc dibuixa la forma de sempre.
// Les lletres es desen a la memòria cau: quan arriba la imatge, es refan.
const MART={};
for(const k of ['cofre','foc','lletres','portal','remoli'])loadImg('assets/mapa/'+k+'.webp',MART,k,()=>{spriteCache.clear();});
// Àrees dels caps (4 fotogrames en una fila): foguera del Dimoni i bassal verd de la Bruixa. Es carreguen amb el seu cap (loadBossArt).
const martOk=k=>MART[k]&&MART[k].ok;
// Geometria de les àrees, en fraccions de l'amplada d'un fotograma: cx, cy centre del terra (o del bassal);
// rx, ry els seus radis. El dibuix és una mica ovalat i el joc l'estira en vertical perquè el cercle
// on fa mal coincideixi amb el terra; fps: fotogrames per segon de l'animació (xifres de Claude).
const HAZ_GEO={foc:{art:'foguera',cx:.4987,cy:.5544,rx:.4973,ry:.4358,fps:8},verd:{art:'bassal',cx:.4953,cy:.4502,rx:.4863,ry:.4342,fps:4}};
// Títol en imatge (proposta 3): si no carrega, torna el títol en text
for(const im of document.querySelectorAll('h1.logo img')){const no=()=>im.parentNode.classList.add('noimg');if(im.complete&&!im.naturalWidth)no();else im.addEventListener('error',no);}
// Geometria de l'arc del portal, en fraccions de la seva amplada: h alçada; ax, ay centre del mig punt i r el seu radi;
// by peu de l'obertura; dx, dy centre del disc (el punt del portal) i dr radi del disc que cobreix tota l'obertura.
const PORTAL_W=104,PORTAL_GEO={h:1.0971,ax:.5,ay:.4612,r:.2621,by:.9563,dx:.5,dy:.5777,dr:.4425};
// Amplada al joc de cada objecte del mapa (l'alçada surt de la imatge).
const OBJ_W={dicc:42,ateneu:44,rosa:36,mestre:40,font:40,traductor:26,calcs:38,altaveu:40,pacte:32,follet:38,armanova:40};
// Rètol i Publicitat: es dibuixen en tres trossos (cap esquerre, tros del mig estirat i cap dret) perquè s'allarguin
// segons la paraula. En píxels del fitxer: cap, amplada de cada cap; mid, columna que s'estira; py i ph, centre i alçada del panell.
const OBJ_SIGN={retol:{cap:34,mid:78,py:33,ph:65},publi:{cap:24,mid:78,py:32,ph:63}};
const FOC_AX=.729,FOC_D=.528; // centre de la bola (fracció de l'amplada del fotograma) i diàmetre de la bola / amplada
// Qualitat de l'escalat: l'alta només quan la imatge s'encongeix a menys de la meitat; altrament no es nota i és molt més lenta.
function qualitat(ample,desti){ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=desti*RS<ample*.5?'high':'low';}
// Dibuixa el fotograma f d'un sprite d'arma amb la cantonada a (x,y) i mida w×h.
function wdraw(id,f,x,y,w,h){const A=WART[id];ctx.drawImage(A.img,f*A.fw,0,A.fw,A.fh,x,y,w,h);}
for(const k of OBJ_KEYS)loadImg('assets/mapa/obj-'+k+'.webp',MART,'obj-'+k); // sprites dels objectes del mapa

// ================= LLENÇ =================
const cv=$('c'),ctx=cv.getContext('2d');
const mctx=document.createElement('canvas').getContext('2d');
const spriteCache=new Map();
let W=1,H=1,DPR=1,ZOOM=1,RS=1;
// Nivell de detall, que baixa sol si el joc va lent (perfTick, a partida.js): 0 complet; 1 sense halos als trets i amb menys números;
// 2 també amb el llenç a menys resolució (RES_BAIXA). canvi: cal refer el llenç abans del fotograma següent.
const DET={n:0,canvi:false},RES_BAIXA=.7;
// Tàctil: ho és el dispositiu que té el dit com a entrada principal. Un portàtil amb pantalla tàctil comença com a ordinador
// i, si s'hi juga amb el dit, passa a mode tàctil (vegeu «pointerdown»).
let isTouch=window.matchMedia?matchMedia('(pointer:coarse)').matches:('ontouchstart' in window);
function resize(){
  set({DPR:Math.min(window.devicePixelRatio||1,2)*(DET.n>1?RES_BAIXA:1)});set({W:Math.max(1,window.innerWidth)});set({H:Math.max(1,window.innerHeight)});
  cv.width=Math.floor(W*DPR);cv.height=Math.floor(H*DPR);cv.style.width=W+'px';cv.style.height=H+'px';
  set({ZOOM:clamp(Math.min(W,H)/760,.6,1.15)});
  if(RS!==DPR*ZOOM){set({RS:DPR*ZOOM});spriteCache.clear();}
}
function getSprite(key,w,h,draw){
  let s=spriteCache.get(key);if(s)return s;
  const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*RS));c.height=Math.max(1,Math.ceil(h*RS));
  const g=c.getContext('2d');g.scale(RS,RS);draw(g,w,h);s={c,w,h};spriteCache.set(key,s);return s;
}
// Espai entre lletres (guia de la British Dyslexia Association). Només si el navegador ho admet al llenç.
const HAS_LS='letterSpacing' in ctx;
const LSP=size=>(Math.round(size*(save.spaced?.12:.06)*10)/10)+'px';
function setLS(g,v){if(HAS_LS)g.letterSpacing=v;}
// Quan la tipografia acaba de carregar, es tornen a fer els sprites de text que s'havien fet amb la del sistema.
if(document.fonts&&document.fonts.load)document.fonts.load('600 16px "Atkinson Hyperlegible Next"').then(()=>{spriteCache.clear();},()=>{});
function rrect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
// Imatges blanques tenyides d'un color (es desen en memòria).
const tintCache=new Map();
function tinted(k,col){const U=UI[k];if(!U||!U.ok)return null;const key=k+'|'+col;let c=tintCache.get(key);if(c)return c;
  c=document.createElement('canvas');c.width=U.img.width;c.height=U.img.height;const g=c.getContext('2d');g.drawImage(U.img,0,0);
  g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);tintCache.set(key,c);return c;}
// Marc de 9 trossos: les cantonades no es deformen i les vores s'estiren. cs: mida de la cantonada. Retorna false si el marc no ha carregat.
function nineSlice(g,k,col,x,y,w,h,cs,tall){const src=col?tinted(k,col):UI[k]&&UI[k].ok&&UI[k].img;if(!src)return false;const S=tall||src.width/3,fx=[0,S,src.width-S,src.width];cs=Math.min(cs,w/2,h/2); // tall: mida de les cantonades al fitxer (si no, un terç)
  const xs=[x,x+cs,x+w-cs,x+w],ys=[y,y+cs,y+h-cs,y+h];const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){if(r===1&&c===1)continue;const dw=xs[c+1]-xs[c],dh=ys[r+1]-ys[r];if(dw>0&&dh>0)g.drawImage(src,fx[c],fx[r],fx[c+1]-fx[c],fx[r+1]-fx[r],xs[c],ys[r],dw,dh);}
  g.imageSmoothingEnabled=sm;return true;}
// kind: N normal, E elit, B cap, F gran cap o prejudici, OK forma correcta (menú)
function cardSprite(word,color,size,kind,flash,ic){ // ic: signe de la categoria, en un cercle a la cantonada
  size=Math.max(save.spaced?18:16,size); // mida mínima per llegir bé les paraules (fase de llegibilitat, 17-12-2026)
  const key='c|'+kind+'|'+word+'|'+size+'|'+color+(flash?'|f':'')+(ic?'|'+ic:'');
  const font=`600 ${size}px ${FONT}`,ls=LSP(size);mctx.font=font;setLS(mctx,ls);const tw=mctx.measureText(word).width;
  const FK={N:'marc-paraula',OK:'marc-paraula',E:'marc-elit',B:'marc-cap',F:'marc-gran'}[kind];
  const framed=!!(UI[FK]&&UI[FK].ok),boss=kind==='B'||kind==='F',gold=kind==='E'||kind==='F';
  const h=size*1.9,cs=Math.round(h*(boss?.4:.32)),pad=Math.max(size*.55,framed?cs*.8:0),w=tw+pad*2,m=gold?7:4;
  return getSprite(key,w+m*2,h+m*2,g=>{
    g.translate(m,m);setLS(g,ls);
    if(gold){rrect(g,-4,-4,w+8,h+8,h*.35);g.fillStyle='#ffe14d';g.fill();g.lineWidth=1.5;g.strokeStyle='#1a1d2e';g.stroke();}
    const bg=flash?color:(boss?'#fff3f2':(kind==='E'?'#fffbe6':'#ffffff'));
    if(framed){const k=cs*.15;g.fillStyle=bg;g.fillRect(k,k,w-2*k,h-2*k);nineSlice(g,FK,flash?'#ffffff':(kind==='E'?'#8a6200':color),0,0,w,h,cs);}
    else{rrect(g,0,0,w,h,h*.3);g.fillStyle=bg;g.fill();g.lineWidth=boss?3.5:2;g.strokeStyle=kind==='E'?'#1a1d2e':color;g.stroke();}
    g.fillStyle=flash?'#fff':color;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(word,w/2,h/2-size*.1);
    if(!flash&&kind!=='OK'){g.strokeStyle='#e0302a';g.lineWidth=1.3;g.beginPath();const y=h/2+size*.6;let i=0;for(let x=pad;x<=w-pad;x+=2,i++){const yy=y+Math.sin(x*.9)*1.5;if(i===0)g.moveTo(x,yy);else g.lineTo(x,yy);}g.stroke();}
    if(ic){g.beginPath();g.arc(3,3,6.6,0,TAU);g.fillStyle=flash?'#fff':color;g.fill();g.lineWidth=.9;g.strokeStyle='#fff';g.stroke();g.fillStyle=flash?color:'#fff';g.font=`800 10px ${FONT}`;setLS(g,'0px');g.fillText(ic,3,3.4);}
  });
}
function enemySprite(e,flash){
  if(e.boss)return cardSprite(e.word,e.col||BOSSK[e.bk].col,e.final?26:22,e.final?'F':'B',flash);
  const T=ETYPES[e.type];
  return cardSprite(e.word,T.color,e.elite?T.size+4:T.size,e.elite?'E':'N',flash,T.ic);
}
// Sprite d'un cap, si en té i s'ha carregat; si no, null (i el cap es dibuixa com a targeta de text).
function bossArt(e){const L=e.look&&BOSS_LOOK[e.look];if(!L)return null;const A=BART[L.art];return A&&A.ok?{L,A,sp:BOSS_SPRITES[L.art]}:null;}
// Full blanc per al centelleig quan rep un cop (es fa una vegada per full).
function bossWhite(A){
  if(A.white===null){try{const c=document.createElement('canvas');c.width=A.img.naturalWidth;c.height=A.img.naturalHeight;const g=c.getContext('2d');
    g.drawImage(A.img,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.55)';g.fillRect(0,0,c.width,c.height);A.white=c;}catch(err){A.white=false;}}
  return A.white||null;
}
function bossFrame(e,b){
  if(e.esp&&e.esp.k==='quiet')return 4+Math.floor(G.t*3)%2; // el talp, quan acaba de sortir de terra
  if(e.hurtT>0)return 6;
  if(e.tele||e.flute||e.atkT>0||e.charge||e.slam)return 7;
  if(e.rootT>0)return 4+Math.floor(G.t*2)%2;
  return Math.floor(G.t*8+e.id*.7)%4;
}
// Distància del centre del cap fins a dalt del cap (per posar-hi textos).
function bossTop(e){const L=bossArt(e)&&BOSS_LOOK[e.look];return L?L.h*.5+(L.fly||0):e.r;}
// Dibuixa el cap amb els peus a e.y + h/2: el cercle de col·lisió queda al centre del cos.
function drawBoss(e,b){
  const {L,A,sp}=b,k=L.h/sp.body,DH=sp.fh*k,DW=sp.fw*k,feet=e.y+L.h*.5;
  ctx.fillStyle='rgba(26,29,46,.22)';ctx.beginPath();ctx.ellipse(e.x,feet,L.r*1.05,L.r*.32,0,0,TAU);ctx.fill();
  ctx.save();ctx.globalAlpha=.85;ctx.strokeStyle=e.final?'#c98a00':(e.col||BOSSK[e.bk].col);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,feet,L.r*1.2,L.r*.4,0,0,TAU);ctx.stroke();ctx.restore();
  if(e.rootT>0){ctx.strokeStyle='#2e7d32';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,feet,L.r*.9,L.r*.3,0,0,TAU);ctx.stroke();}
  const fr=bossFrame(e,b),src=e.flash>0?(bossWhite(A)||A.img):A.img,lift=L.fly&&fr<4?L.fly+Math.sin(G.t*4+e.id)*3:0;
  ctx.save();ctx.translate(e.x,feet-lift);if(e.flipX)ctx.scale(-1,1);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.drawImage(src,fr*sp.fw,0,sp.fw,sp.fh,-sp.cx*DW,-DH,DW,DH);ctx.restore();
  if(e.split&&e.hp<e.maxHp){const bw=L.r*1.8;ctx.fillStyle='rgba(26,29,46,.3)';ctx.fillRect(e.x-bw/2,feet+L.r*.45,bw,5);ctx.fillStyle='#d8312b';ctx.fillRect(e.x-bw/2,feet+L.r*.45,bw*clamp(e.hp/e.maxHp,0,1),5);}
}
// Figura del cap (fotograma de cop rebut) per a l'efecte de mort, centrada al cos.
function bossDeadSprite(e,b){
  const {L,A,sp}=b,k=L.h/sp.body,DH=sp.fh*k,DW=sp.fw*k,half=DW*Math.max(sp.cx,1-sp.cx),w=half*2,h=L.h+Math.max(0,DH-L.h)*2;
  return getSprite('bd|'+L.art+'|'+(e.flipX?1:0),w,h,g=>{g.translate(half,h/2+L.h*.5);if(e.flipX)g.scale(-1,1);g.imageSmoothingEnabled=true;g.drawImage(A.img,6*sp.fw,0,sp.fw,sp.fh,-sp.cx*DW,-DH,DW,DH);});
}
// Fitxa d'una lletra d'experiència: 20 px (26 px si és grossa). La lletra l'escriu sempre el joc.
function gemSprite(ch,gold,big){
  const r=big?13:10,art=martOk('lletres');
  return getSprite('g|'+ch+'|'+(gold?1:0)+(big?1:0)+(art?1:0),r*2+4,r*2+4,g=>{
    g.translate(r+2,r+2);
    if(art){const A=MART.lletres.img,fw=A.width/3;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(A,(gold?2:big?1:0)*fw,0,fw,A.height,-r,-r,2*r,2*r);}
    else{g.beginPath();g.arc(0,0,r,0,TAU);g.fillStyle=gold?'#ffe14d':(big?'#1d7a5c':'#1f3fbf');g.fill();
    g.lineWidth=1.5;g.strokeStyle='#1a1d2e';g.stroke();}
    g.fillStyle=gold?'#1a1d2e':'#fff';g.font=`bold ${big?14:12}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(ch,0,1);
  });
}

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{SPRITES,PORTRAITS,ART,BOSS_SPRITES,BOSS_LOOK,BART,loadBossArt,WART,wartOk,TERRA_KEYS,TERRA,loadTerra,UI,MART,martOk,HAZ_GEO,PORTAL_W,PORTAL_GEO,OBJ_W,
  OBJ_SIGN,FOC_AX,FOC_D,DET,qualitat,wdraw,cv,ctx,spriteCache,W,H,DPR,ZOOM,RS,isTouch,resize,LSP,setLS,rrect,tinted,nineSlice,cardSprite,enemySprite,bossArt,
  bossTop,drawBoss,bossDeadSprite,gemSprite});
L.sync.push(()=>{({G,save,W,H,DPR,ZOOM,RS,isTouch}=L);});
})(window.__lletrabonk);
