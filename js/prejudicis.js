// Lletrabonk · js/prejudicis.js · caps de la sala del prejudici amb mecàniques pròpies: patrons d'atac i dibuix
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {BOSSK,BOSS_LOOK,TAU,bossTop,clamp,ctx,eshoot,martOk,MART,rand,sfx,tinted}=L;
let {isTouch,save}=L; // canvien durant la partida
let G; // canvien durant la partida
let MAX_HAZ,addFloater,addPart,hurtPlayer; // d'altres fitxers, disponibles quan tot s'ha carregat

// ================= CAPS DE LA SALA: PART COMUNA =================
// Cada cap hi posa: inicia(e), ai(e,…), i, si cal, fons(A) (decoració de la sala), cos(e,ba) (dibuix propi del cos; true si l'ha fet),
// fx(e) (per sobre dels enemics), sobre(e) (per sobre del jugador) i figura(e) (dibuix de reserva). zones: àrees a terra
// (pas i dibuix, segons h.kind); bales: dibuix dels trets (segons b.kind). C són les xifres del cap (ARANYA, TALP, RATA).
const SALA={zones:{},bales:{}};
function iniciaPrej(e,C,especials){
  Object.assign(e,{ph:1,t1:2.2,t2:3.5,t3:5,t4:4,esp:null,cua:especials.slice(),darrer:'',vists:0,minHp:e.maxHp*C.terra[0],cop:C.mal.cos,sota:false});
}
function crit(e,txt,sub){ // damunt el jugador, on sempre es veu: el nom de l'atac i, les primeres vegades, què s'ha de fer
  addFloater(G.p.x,G.p.y-90,txt,'#b3261e',23,1.7,true);if(sub&&e.vists<3)addFloater(G.p.x,G.p.y-64,sub,'#1f3fbf',18,2,true);
}
// El primer cop, els atacs surten en l'ordre de la llista; després, barrejats i sense repetir el darrer
function seguentEspecial(e,especials){
  if(!e.cua.length){e.cua=especials.slice().sort(()=>Math.random()-.5);if(e.cua[0]===e.darrer)e.cua.push(e.cua.shift());}
  return e.darrer=e.cua.shift();
}
function acabaEspecial(e,C){ // un atac especial acabat: la protecció cedeix fins al llindar següent
  e.esp=null;e.vists++;e.minHp=e.vists<3?e.maxHp*C.terra[e.vists]:0;e.t2=C.pausa[e.ph-1];e.t1=Math.max(e.t1,.8);e.t3=Math.max(e.t3,1.5);
}
function fasePrej(e){ // tres fases, segons la vida que queda
  const ph=e.hp<e.maxHp/3?3:(e.hp<e.maxHp*2/3?2:1);
  if(ph>e.ph){e.ph=ph;e.speed*=1.15;addFloater(e.x,e.y+bossTop(e)+30,'FASE '+ph,'#b3261e',22,1.4,true);sfx('boss');G.shake=10;}
  return ph;
}
// Capoll, cuirassa o miasma: es veu mentre la vida no li pot baixar més (e.minHp)
function drawProteccio(e,k,w,col){
  if(!(e.minHp>0&&e.hp<=e.minHp*1.0001))return;const im=imatge(k);
  if(im){const h=w*im.height/im.width;ctx.drawImage(im,e.x-w/2,e.y+BOSS_LOOK[e.bk].h/2+10-h,w,h);return;}
  ctx.save();ctx.translate(e.x,e.y);for(const [q,c] of [[5,TINTA],[2.5,col]]){ctx.lineWidth=q;ctx.strokeStyle=c;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(0,0,e.r*1.5,e.r*(.35+.28*i),i*.8+G.t*.6,0,TAU);ctx.stroke();}}ctx.restore();
}
function imatge(k){if(!martOk(k))return null;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';return MART[k].img;}

// ================= L'ARANYA · LA UTILITAT =================
// Idea de l'autor (25-12-2026): el prejudici «Hi ha llengües més útils que d'altres» és una aranya amb tres atacs especials:
// «No ets útil», «Teranyina lingüística» i «Fil d'aranya», i bolles de teranyina entre l'un i l'altre.
// Les xifres són de Claude, pendents de revisió de l'autor. Els mals són una part de la vida màxima del jugador: cap cop no en treu més
// (el del cos, ×1,5 si envesteix).
const ARANYA={
  mal:{cos:.14,bolla:.08,anell:.2,fil:.22},
  pausa:[5.5,4.6,3.8],            // segons entre atacs especials, a cada fase
  // No ets útil: l'anell segueix el jugador mentre avisa i després es tanca. Si el jugador acaba d'esquivar, l'avís s'allarga
  // (fins a 1,8 s): així sempre té una esquivada a punt quan l'anell se li acosta.
  anell:{r:150,avis:1.2,tanca:1.25,gruix:13},
  // Teranyina lingüística: n teranyines a cada fase, a més de la de sota el jugador; mul: velocitat del jugador a dins
  tela:{n:[3,4,6],r:92,arma:1,vida:9,mul:.45,max:14},
  // Fil d'aranya: es trenca a la distància L; estira el jugador a v px/s i, si s'acaba el temps, l'arrossega i el mossega
  fil:{prop:290,corre:330,avis:.7,temps:5,L:440,v:55,atordida:1.8},
  terra:[2/3,1/3,.06]             // capoll de seda: la vida no baixa d'aquí fins que ha fet el primer, el segon i el tercer atac especial
};
const ESPECIALS=['anell','tela','fil'];
const SEDA='#e9ecf5',TINTA='#1a1d2e';
// El jugador és dins d'una teranyina? (la fa servir playerSpeed; l'esquivada no s'alenteix)
function enTela(){for(const h of G.hazards)if(h.kind==='tela'&&!h.dead&&h.arm<=0){const dx=G.p.x-h.x,dy=G.p.y-h.y;if(dx*dx+dy*dy<h.r*h.r)return true;}return false;}
const alentit=()=>G.arena&&enTela()?ARANYA.tela.mul:1;
const iniciaAranya=e=>iniciaPrej(e,ARANYA,ESPECIALS);
const acaba=e=>acabaEspecial(e,ARANYA);
function comenca(e){
  const k=seguentEspecial(e,ESPECIALS),p=G.p,A=G.arena;e.esp={k,t:0};
  if(k==='anell'){Object.assign(e.esp,{x:p.x,y:p.y,r:ARANYA.anell.r,avis:Math.max(ARANYA.anell.avis,p.dashCd-.4),fet:false,ences:false});crit(e,'No ets útil!',isTouch?'Esquiva per travessar el foc!':'Esquiva (Maj) per travessar el foc!');sfx('evil');}
  else if(k==='tela'){const T=ARANYA.tela,n=T.n[e.ph-1],a0=rand(0,TAU);crit(e,'Teranyina lingüística!','No et quedis dins les teranyines!');sfx('seda');
    let hi=0;for(const h of G.hazards)if(h.kind==='tela'&&!h.dead)hi++;
    for(let i=0;i<=n&&hi<T.max&&G.hazards.length<MAX_HAZ;i++,hi++){const a=a0+(i-1)*TAU/n+rand(-.35,.35),d=i?rand(170,390):0;
      G.hazards.push({kind:'tela',x:clamp(p.x+Math.cos(a)*d,-A.w/2+60,A.w/2-60),y:clamp(p.y+Math.sin(a)*d,-A.h/2+60,A.h/2-60),r:T.r,arm:T.arma+i*.06,life:T.vida,max:T.vida,ph:rand(0,TAU),tick:0,dmg:0,dead:false});}}
  else{e.esp.k='acosta';crit(e,"Fil d'aranya!");}
}
function mouEspecial(e,dt,dx,dy,d){ // un pas de l'atac especial en marxa; l'aranya no fa res més
  const S=e.esp,p=G.p;S.t+=dt;e.atkT=Math.max(e.atkT,.12);
  if(S.k==='anell'){const N=ARANYA.anell;
    if(S.t<S.avis){S.x=p.x;S.y=p.y;return;}
    if(!S.ences){S.ences=true;sfx('fire');}
    S.r=N.r*(1-(S.t-S.avis)/N.tanca);
    if(!S.fet&&p.inv<=0&&Math.abs(Math.hypot(p.x-S.x,p.y-S.y)-Math.max(0,S.r))<N.gruix+p.r*.5){S.fet=true;hurtPlayer(e.dmg,ARANYA.mal.anell);}
    if(S.r<=0){for(let i=0;i<10;i++)addPart(S.x,S.y,'#ff8a1f');acaba(e);}
    return;}
  if(S.k==='tela'){if(S.t>=ARANYA.tela.arma)acaba(e);return;}
  const F=ARANYA.fil;
  if(S.k==='acosta'){ // s'acosta corrents fins que té el jugador a l'abast
    if(d<F.prop||S.t>4){S.k='avis';S.t=0;sfx('seda');}else{e.x+=dx/d*F.corre*dt;e.y+=dy/d*F.corre*dt;}
    return;}
  if(S.k==='avis'){if(S.t>=F.avis){S.k='lligat';S.t=0;sfx('zap');addFloater(p.x,p.y-64,'Corre i trenca el fil!','#1f3fbf',20,1.8,true);
      // la distància que el trenca sempre és dins la sala, encara que el jugador ja fos lluny
      const A=G.arena,lluny=Math.hypot(A.w/2+Math.abs(e.x),A.h/2+Math.abs(e.y))-60;S.L=Math.min(Math.max(F.L,d+90),lluny);}
    return;}
  if(S.k==='lligat'){
    if(d>=S.L){S.k='atordida';S.t=0;e.hurtT=F.atordida;sfx('good');addFloater(p.x,p.y-56,'Fil trencat!','#1d7a46',22,1.4,true);addFloater(e.x,e.y-bossTop(e)-26,'Atordida!','#1d7a46',20,1.5,true);
      for(let i=0;i<16;i++){const k=i/16;addPart(e.x+dx*k,e.y+dy*k,SEDA);}return;}
    if(p.dashT<=0){p.x-=dx/d*F.v*dt;p.y-=dy/d*F.v*dt;}
    if(S.t>=F.temps){S.k='estira';S.t=0;sfx('zap');addFloater(p.x,p.y-56,"T'arrossega!",'#b3261e',20,1,true);}
    return;}
  if(S.k==='estira'){const m=e.r+p.r;
    if(d>m){const s=Math.min(d-m,1100*dt);p.x-=dx/d*s;p.y-=dy/d*s;}
    if(d<=m+4||S.t>1.2){hurtPlayer(e.dmg*1.5,ARANYA.mal.fil);G.shake=12;acaba(e);}
    return;}
  if(S.k==='atordida'&&S.t>=F.atordida)acaba(e);
}
// retorna true si l'aranya controla el seu propi moviment aquest fotograma
function aranyaAI(e,dt,dx,dy,d){
  const ph=fasePrej(e);
  if(e.esp){mouEspecial(e,dt,dx,dy,d);return true;}
  e.t2-=dt;if(e.minHp>0&&e.hp<=e.minHp)e.t2=Math.min(e.t2,.3); // dins el capoll: l'atac especial que falta surt de seguida
  if(e.t2<=0){comenca(e);return true;}
  // bolles de teranyina: ventall apuntat i, a la fase 3, també en anell
  e.t1-=dt;if(e.t1<=0){e.t1=[2.4,2.1,1.8][ph-1];e.atkT=.35;const n=ph===1?3:5,a0=Math.atan2(dy,dx);for(let i=0;i<n;i++)eshoot(e,a0+(i-(n-1)/2)*.2,250,.5,{kind:'seda',r:11,cap:ARANYA.mal.bolla});sfx('seda');}
  if(ph===3){e.t4-=dt;if(e.t4<=0){e.t4=5.5;e.atkT=.4;const n=12,o=rand(0,TAU);for(let i=0;i<n;i++)eshoot(e,o+i*TAU/n,170,.5,{kind:'seda',r:11,cap:ARANYA.mal.bolla});}}
  if(ph>1){e.t3-=dt;if(e.t3<=0&&e.t2>1.6){e.t3=6;e.charge={phase:'tele',t:.75,a:Math.atan2(dy,dx)};return true;}}
  return false;
}

// ----- dibuix -----
// Imatges de l'autor (assets/mapa/aranya-*.webp). Si una no carrega, cada atac es dibuixa amb codi.
const BOLLA_AX=.755,BOLLA_D=.49; // centre de la bolla i el seu diàmetre, en fraccions de l'amplada del fotograma
// Teranyina rodona de radi r centrada a (x,y): radis i cercles que s'enfonsen entre radi i radi. Traç fosc a sota perquè es vegi sobre qualsevol terra.
function xarxa(x,y,r,rot,a0,a1){const tot=a1===undefined,n=tot?10:4,da=tot?TAU/n:(a1-a0)/n,ini=tot?rot:a0;
  ctx.beginPath();
  for(let i=0;i<(tot?n:n+1);i++){const a=ini+i*da;ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}
  for(const k of [.24,.45,.66,.87])for(let i=0;i<n;i++){const a=ini+i*da,b=a+da,m=a+da/2,q=r*k;
    ctx.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q);ctx.quadraticCurveTo(x+Math.cos(m)*q*.8,y+Math.sin(m)*q*.8,x+Math.cos(b)*q,y+Math.sin(b)*q);}
  ctx.lineWidth=4;ctx.strokeStyle='rgba(26,29,46,.5)';ctx.stroke();ctx.lineWidth=1.8;ctx.strokeStyle=SEDA;ctx.stroke();
}
function drawTela(h){
  ctx.save();
  if(h.arm>0){ctx.strokeStyle=TINTA;ctx.lineWidth=5;ctx.globalAlpha=.55;ctx.setLineDash([8,6]);ctx.beginPath();ctx.arc(h.x,h.y,h.r*(1-Math.min(1,h.arm)*.3),0,TAU);ctx.stroke();ctx.globalAlpha=1;ctx.strokeStyle=SEDA;ctx.lineWidth=3;ctx.stroke();}
  else{ctx.globalAlpha=clamp(h.life/.7,0,1)*clamp((h.max-h.life)/.15,0,1);ctx.fillStyle='rgba(215,220,236,.3)';ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,TAU);ctx.fill();
    const im=imatge('aranya-tela');if(im){ctx.translate(h.x,h.y);ctx.rotate(h.ph);ctx.drawImage(im,-h.r,-h.r,2*h.r,2*h.r);}else xarxa(h.x,h.y,h.r,h.ph);}
  ctx.restore();
}
// Teranyines a les quatre cantonades de la sala (només decoració)
function drawCau(A){const w=A.w/2,h=A.h/2,im=imatge('aranya-tela');ctx.save();ctx.globalAlpha=.75;
  if(im){ctx.beginPath();ctx.rect(-w,-h,A.w,A.h);ctx.clip();for(const [x,y] of [[-w,-h],[w,-h],[w,h],[-w,h]])ctx.drawImage(im,x-230,y-230,460,460);ctx.restore();return;}
  for(const [x,y,a] of [[-w,-h,0],[w,-h,Math.PI/2],[w,h,Math.PI],[-w,h,-Math.PI/2]])xarxa(x,y,230,0,a,a+Math.PI/2);ctx.restore();}
function drawBolla(b){ // bolla de seda: cabdell amb fils i cua
  ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));
  const im=imatge('aranya-bolla');if(im){const fw=im.width/2,w=2*b.r/BOLLA_D,h=w*im.height/fw;ctx.drawImage(im,Math.floor(G.t*9)%2*fw,0,fw,im.height,-w*BOLLA_AX,-h/2,w,h);ctx.restore();return;}
  for(const [w,c] of [[5,TINTA],[2.2,SEDA]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();for(const s of [-1,0,1]){ctx.moveTo(-b.r*.6,s*4);ctx.quadraticCurveTo(-b.r*1.4,s*7+Math.sin(G.t*14+s)*2,-b.r*2.1,s*5);}ctx.stroke();}
  ctx.rotate(G.t*7);ctx.fillStyle='#fff';ctx.strokeStyle=TINTA;ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(0,0,b.r,0,TAU);ctx.fill();ctx.stroke();
  ctx.strokeStyle='#8f97b3';ctx.lineWidth=1.5;ctx.beginPath();for(const a of [0,1.05,2.1]){ctx.moveTo(Math.cos(a)*b.r*.85,Math.sin(a)*b.r*.85);ctx.quadraticCurveTo(Math.cos(a+1.57)*b.r*.5,Math.sin(a+1.57)*b.r*.5,-Math.cos(a)*b.r*.85,-Math.sin(a)*b.r*.85);}ctx.stroke();
  ctx.restore();
}
function drawAnell(S){
  const N=ARANYA.anell,avis=S.t<S.avis,k=clamp(S.t/S.avis,0,1);ctx.save();
  if(avis){ctx.lineWidth=2*N.gruix;ctx.strokeStyle='rgba(255,106,31,'+(.14+.2*k)+')';ctx.beginPath();ctx.arc(S.x,S.y,S.r,0,TAU);ctx.stroke();
    ctx.lineWidth=3;ctx.strokeStyle='#d8312b';ctx.setLineDash([10,8]);ctx.lineDashOffset=save.calm?0:-S.t*40;ctx.beginPath();ctx.arc(S.x,S.y,S.r,0,TAU);ctx.stroke();ctx.setLineDash([]);
    ctx.lineWidth=5;ctx.beginPath();ctx.arc(S.x,S.y,S.r,-Math.PI/2,-Math.PI/2+TAU*k);ctx.stroke();ctx.restore();return;}
  const r=Math.max(1,S.r);if(S.fet)ctx.globalAlpha=.4;
  ctx.lineWidth=2*N.gruix;ctx.strokeStyle='rgba(142,27,27,.55)';ctx.beginPath();ctx.arc(S.x,S.y,r,0,TAU);ctx.stroke();
  ctx.lineWidth=N.gruix;ctx.strokeStyle='#ff8a1f';ctx.beginPath();ctx.arc(S.x,S.y,r,0,TAU);ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle='#ffe14d';ctx.beginPath();ctx.arc(S.x,S.y,r,0,TAU);ctx.stroke();
  const fl=imatge('aranya-flama');
  if(fl){const fw=fl.width/4,n=Math.max(6,Math.round(r*TAU/27)),fs=[]; // primer les del darrere (dalt) i després les del davant
    for(let i=0;i<n;i++){const a=i*TAU/n;fs.push([S.x+Math.cos(a)*r,S.y+Math.sin(a)*r,i]);}
    fs.sort((a,b)=>a[1]-b[1]);for(const [x,y,i] of fs){const w=38,h=w*fl.height/fw;ctx.drawImage(fl,(Math.floor(G.t*10)+i*3)%4*fw,0,fw,fl.height,x-w/2,y+N.gruix*.8-h,w,h);}
    ctx.restore();return;}
  const n=Math.max(8,Math.round(r*TAU/26)),im=tinted('fx-foc','#ff6a1f'); // flames dretes tot al voltant
  for(let i=0;i<n;i++){const a=i*TAU/n,x=S.x+Math.cos(a)*r,y=S.y+Math.sin(a)*r,h=30+8*Math.sin(G.t*13+i*2.4);
    if(im){const w=h*1.25;ctx.drawImage(im,x-w/2,y-w*.72,w,w);}
    ctx.fillStyle='#d8312b';ctx.beginPath();ctx.moveTo(x-8,y+7);ctx.quadraticCurveTo(x-9,y-h*.35,x+Math.sin(G.t*9+i)*4,y-h);ctx.quadraticCurveTo(x+9,y-h*.35,x+8,y+7);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ffb04d';ctx.beginPath();ctx.moveTo(x-4,y+6);ctx.quadraticCurveTo(x-4,y-h*.2,x,y-h*.55);ctx.quadraticCurveTo(x+4,y-h*.2,x+4,y+6);ctx.closePath();ctx.fill();}
  ctx.restore();
}
function drawFil(e){
  const S=e.esp,p=G.p,dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;ctx.save();ctx.lineCap='round';
  if(S.k==='avis'){ctx.setLineDash([10,9]);const k=clamp(S.t/ARANYA.fil.avis,0,1);for(const [w,c] of [[6,'rgba(26,29,46,.6)'],[3,SEDA]]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.lineTo(e.x+dx*k,e.y+dy*k);ctx.stroke();}ctx.restore();return;}
  const ten=clamp(d/(S.L||1),0,1),tr=save.calm||S.k!=='lligat'?0:Math.sin(G.t*40)*3*ten,nx=-dy/d,ny=dx/d,sag=(1-ten)*34+tr;
  if(S.k==='lligat'){ctx.setLineDash([14,10]);for(const [w,c] of [[6,'rgba(26,29,46,.45)'],[3,'#7ee29b']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.arc(e.x,e.y,S.L,0,TAU);ctx.stroke();}ctx.setLineDash([]);} // fora d'aquest cercle, el fil es trenca
  const im=imatge('aranya-fil');
  if(im){ // la corda es repeteix de cap a cap; com més tibada, més prima i més tremola
    const g=16-5*ten,tros=im.width*g/im.height;ctx.translate(e.x,e.y);ctx.rotate(Math.atan2(dy,dx));
    for(let x=0;x<d;x+=tros){const l=Math.min(tros,d-x);ctx.drawImage(im,0,0,im.width*l/tros,im.height,x,-g/2+tr*.6,l+.5,g);}
    ctx.restore();return;}
  for(const [w,c] of [[8,TINTA],[4.5-2*ten,ten>.8?'#ffb04d':'#fff']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.quadraticCurveTo(e.x+dx/2+nx*sag,e.y+dy/2+ny*sag+(1-ten)*20,p.x,p.y);ctx.stroke();}
  ctx.restore();
}
// El jugador lligat i el temps que li queda: per sobre del jugador
function drawLligams(e){
  const S=e.esp,p=G.p;if(!S||(S.k!=='lligat'&&S.k!=='estira'))return;ctx.save();
  const im=imatge('aranya-lligams');if(im){const w=52,h=w*im.height/im.width;ctx.drawImage(im,p.x-w/2,p.y-10-h/2,w,h);}
  else for(const [w,c] of [[5,TINTA],[2.5,'#fff']]){ctx.lineWidth=w;ctx.strokeStyle=c;for(const q of [-9,0,9]){ctx.beginPath();ctx.ellipse(p.x,p.y+q,p.r+3,6,0,0,TAU);ctx.stroke();}}
  if(S.k==='lligat'){ctx.lineWidth=6;ctx.strokeStyle=TINTA;ctx.beginPath();ctx.arc(p.x,p.y-66,11,0,TAU);ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle='#d8312b';ctx.beginPath();ctx.arc(p.x,p.y-66,11,-Math.PI/2,-Math.PI/2+TAU*(1-S.t/ARANYA.fil.temps));ctx.stroke();} // temps que queda
  ctx.restore();
}
// Avisos i atacs en marxa, per sobre dels enemics i per sota del jugador
function drawAranyaFx(e){
  drawProteccio(e,'aranya-capoll',240,'#fff');
  const S=e.esp;if(!S)return;if(S.k==='anell')drawAnell(S);else if(S.k==='avis'||S.k==='lligat'||S.k==='estira')drawFil(e);
}
// Aranya dibuixada amb codi: només si no carrega el sprite de l'autor (assets/caps/aranya.webp).
function drawAranya(e){
  const S=e.esp,k=BOSS_LOOK.aranya.h/145,tr=save.calm?0:1,camina=!(S&&S.k!=='acosta'),v=G.t*(e.charge||S?16:9)*tr,alça=e.atkT>0||e.charge?1:0,cos=e.flash>0?'#f3e9e4':'#2a2028',pota=e.flash>0?'#fff':'#3a2c35';
  ctx.fillStyle='rgba(26,29,46,.28)';ctx.beginPath();ctx.ellipse(e.x,e.y+58*k,92*k,20*k,0,0,TAU);ctx.fill();
  ctx.save();ctx.translate(e.x,e.y);if(e.flipX)ctx.scale(-1,1);ctx.scale(k,k);if(e.hurtT>0)ctx.rotate(-.12);ctx.lineCap=ctx.lineJoin='round';
  for(let i=0;i<8;i++){const dr=i<4?-1:1,j=i%4,pas=camina?Math.sin(v+i*2.1)*9:0,davant=j===0,pu=davant&&alça;
    const x0=-6+j*-9+(davant?16:0),y0=dr<0?-8:6,gx=[78,34,-44,-88][j]+dr*5,gy=pu?-62:-46+dr*8-Math.max(0,pas)*.5,fx=[112,58,-70,-124][j]+dr*6+pas,fy=pu?-26+dr*10:56+dr*6-Math.max(0,pas);
    for(const [w,c] of [[12,TINTA],[7,pota]]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(gx,gy);ctx.lineTo(fx,fy);ctx.stroke();}
    ctx.lineWidth=3;ctx.strokeStyle='#c98a00';ctx.beginPath();ctx.moveTo(gx-4,gy+2);ctx.lineTo(gx+4,gy+2);ctx.stroke();}
  ctx.lineWidth=4;ctx.strokeStyle=TINTA;ctx.fillStyle=cos;
  ctx.beginPath();ctx.ellipse(-46,-14,48,38,-.12,0,TAU);ctx.fill();ctx.stroke(); // abdomen, amb una moneda esquerdada que crema
  ctx.fillStyle='#c98a00';ctx.lineWidth=3;ctx.beginPath();ctx.arc(-50,-20,18,0,TAU);ctx.fill();ctx.stroke();ctx.strokeStyle='#ff6a1f';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-60,-33);ctx.lineTo(-49,-22);ctx.lineTo(-54,-14);ctx.lineTo(-42,-5);ctx.stroke();
  ctx.lineWidth=4;ctx.strokeStyle=TINTA;ctx.fillStyle=cos;ctx.beginPath();ctx.ellipse(16,-2,32,26,.1,0,TAU);ctx.fill();ctx.stroke();
  ctx.fillStyle='#efe3c4';ctx.lineWidth=2.5;const o=alça?6:0;for(const q of [0,13]){ctx.beginPath();ctx.moveTo(28+q-o*.3,12);ctx.quadraticCurveTo(44+q+o,20,33+q+o,40);ctx.quadraticCurveTo(28+q,26,20+q-o*.3,16);ctx.closePath();ctx.fill();ctx.stroke();} // ullals
  for(const [x,y,r] of [[30,-10,6],[42,-4,5],[20,-17,4],[34,-20,3.5],[44,-13,3],[25,-2,3]]){ctx.fillStyle='#ff2a1c';ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#ffd9a0';ctx.fillRect(x-r*.4,y-r*.5,r*.6,r*.6);}
  ctx.restore();
}

// ----- connexió amb la resta de fitxers -----
SALA.aranya={inicia:iniciaAranya,ai:aranyaAI,fons:drawCau,fx:drawAranyaFx,sobre:drawLligams,figura:drawAranya};
SALA.zones.tela={dibuix:drawTela}; // no fa mal: alenteix (vegeu alentit)
SALA.bales.seda=drawBolla;
Object.assign(L,{SALA,ARANYA,alentit,iniciaPrej,crit,seguentEspecial,acabaEspecial,fasePrej,drawProteccio,imatge});
L.link.push(()=>{({MAX_HAZ,addFloater,addPart,hurtPlayer}=L);});
L.sync.push(()=>{({G,isTouch,save}=L);});
})(window.__lletrabonk);
