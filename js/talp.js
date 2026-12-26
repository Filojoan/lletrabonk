// Lletrabonk · js/talp.js · el talp, cap del segon prejudici: patrons d'atac i dibuix
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {BOSS_LOOK,SALA,TAU,acabaEspecial,clamp,crit,ctx,drawBoss,drawProteccio,eshoot,fasePrej,imatge,iniciaPrej,rand,seguentEspecial,sfx}=L;
let {isTouch,save}=L; // canvien durant la partida
let G; // canvien durant la partida
let MAX_HAZ,addFloater,addPart,hurtPlayer; // d'altres fitxers, disponibles quan tot s'ha carregat

// ================= EL TALP · SEGON PREJUDICI =================
// Idea de l'autor (26-12-2026): un talp, un animal que no hi veu, amb «Ona sonora», «Forat a terra» i «Arenes movedisses».
// Les xifres són de Claude, pendents de revisió de l'autor. Els mals són una part de la vida màxima del jugador.
const TALP={
  mal:{cos:.14,terros:.08,ona:.1,forat:.22,arenes:.18},
  pausa:[5.5,4.6,3.8],            // segons entre atacs especials, a cada fase
  terra:[2/3,1/3,.06],            // cuirassa: la vida no baixa d'aquí fins que ha fet el primer, el segon i el tercer atac especial
  // Ona sonora: crida (avis), i l'ona creix a v px/s. Deixa el jugador 0,5 s aturdit i 1 s desorientat.
  // Si el jugador acaba d'esquivar, l'avís s'allarga perquè tengui l'esquivada a punt.
  ona:{avis:.9,v:430,gruix:15,atur:.5,desor:1},
  // Forat a terra: s'enfonsa, el munt persegueix el jugador (a v px/s o més, si és lluny), s'atura, avisa i surt; després queda quiet
  forat:{enfonsa:.6,v:320,segueix:1.8,avis:.9,r:105,surt:.45,quiet:1.6},
  // Arenes movedisses: n clots a cada fase, a més del de sota el jugador; xuclen cap al centre (més, com més a prop)
  arenes:{n:[2,3,4],r:100,arma:1,vida:8,xucla:[90,140],centre:20,max:8}
};
const ESPECIALS=['ona','forat','arenes'];
const iniciaTalp=e=>iniciaPrej(e,TALP,ESPECIALS);
function comenca(e){
  const k=seguentEspecial(e,ESPECIALS),p=G.p,A=G.arena;e.esp={k,t:0};
  if(k==='ona'){e.esp.avis=Math.max(TALP.ona.avis,p.dashCd+.1);e.esp.r=0;crit(e,'Ona sonora!',isTouch?"Esquiva per travessar l'ona!":"Esquiva (Maj) per travessar l'ona!");sfx('rugit');}
  else if(k==='forat'){e.sota=true;e.esp.k='enfonsa';crit(e,'Forat a terra!',"Surt del cercle quan s'aturi!");sfx('terra');}
  else{const T=TALP.arenes,fets=[];crit(e,'Arenes movedisses!','Camina cap enfora!');sfx('terra');
    for(const h of G.hazards)if(h.kind==='arenes'&&!h.dead)fets.push(h);
    const posa=(x,y)=>{x=clamp(x,-A.w/2+T.r,A.w/2-T.r);y=clamp(y,-A.h/2+T.r,A.h/2-T.r);
      if(fets.length>=T.max||G.hazards.length>=MAX_HAZ||fets.some(h=>Math.hypot(h.x-x,h.y-y)<2*T.r+50))return false; // sempre hi ha pas entre dos clots
      const h={kind:'arenes',x,y,r:T.r,arm:T.arma,life:T.vida,max:T.vida,ph:rand(0,TAU),tick:0,dmg:e.dmg,dead:false};G.hazards.push(h);fets.push(h);return true;};
    posa(p.x,p.y);
    for(let i=0;i<T.n[e.ph-1];i++)for(let j=0;j<10;j++){const a=rand(0,TAU),q=rand(250,460);if(posa(p.x+Math.cos(a)*q,p.y+Math.sin(a)*q))break;}}
}
function mouEspecial(e,dt){
  const S=e.esp,p=G.p,F=TALP.forat;S.t+=dt;
  if(S.k==='ona'){const N=TALP.ona;e.atkT=Math.max(e.atkT,.12);
    if(S.t<S.avis)return;
    if(!S.ences){S.ences=true;S.x=e.x;S.y=e.y;S.r=20;G.shake=8;sfx('boss');}
    S.r+=N.v*dt;const q=Math.hypot(p.x-S.x,p.y-S.y);
    if(p.dashT>0&&Math.abs(q-S.r)<70)S.fet=true; // esquivar a prop de l'ona sempre compta, també si es fuig d'ella
    if(!S.fet&&p.inv<=0&&Math.abs(q-S.r)<N.gruix+p.r*.5){S.fet=true;const v=p.hp;hurtPlayer(e.dmg,TALP.mal.ona);
      if(p.hp<v&&p.hp>0){p.atur=N.atur+N.desor;addFloater(p.x,p.y-60,'Aturdit!','#8a6200',20,1.2,true);}} // si l'evasió l'esquiva, tampoc no atordeix
    if(S.r>q+150)acabaEspecial(e,TALP);
    return;}
  if(S.k==='enfonsa'){if(S.t>=F.enfonsa){S.k='sota';S.t=0;S.v=Math.max(F.v,Math.hypot(p.x-e.x,p.y-e.y)/(F.segueix-.4));}return;}
  if(S.k==='sota'){const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1,s=Math.min(d,S.v*dt);e.x+=dx/d*s;e.y+=dy/d*s;S.flip=dx<0;
    if(!save.calm&&Math.random()<dt*20)addPart(e.x,e.y+40,'#5a4032');
    if(S.t>=F.segueix||(d<12&&S.t>.7)){S.k='avis';S.t=0;sfx('terra');}
    return;}
  if(S.k==='avis'){if(S.t>=F.avis){S.k='surt';S.t=0;e.sota=false;G.shake=14;sfx('boss');for(let i=0;i<14;i++)addPart(e.x+rand(-60,60),e.y+rand(0,60),'#5a4032');
      if(Math.hypot(p.x-e.x,p.y-e.y)<F.r+p.r*.4)hurtPlayer(e.dmg*1.5,TALP.mal.forat);}
    return;}
  if(S.k==='surt'){e.atkT=Math.max(e.atkT,.12);if(S.t>=F.surt){S.k='quiet';S.t=0;}return;}
  if(S.k==='quiet'){if(S.t>=F.quiet)acabaEspecial(e,TALP);return;}
  if(S.k==='arenes'){e.atkT=Math.max(e.atkT,.12);if(S.t>=TALP.arenes.arma)acabaEspecial(e,TALP);}
}
// retorna true si el talp controla el seu propi moviment aquest fotograma
function talpAI(e,dt,dx,dy,d){
  fasePrej(e);
  if(e.esp){mouEspecial(e,dt);return true;}
  if(G.p.atur>0)return true; // mentre el jugador està aturdit o desorientat, el talp no fa res
  e.t2-=dt;if(e.minHp>0&&e.hp<=e.minHp)e.t2=Math.min(e.t2,.3);
  if(e.t2<=0){comenca(e);return true;}
  // terrossos: ventall apuntat i, a la fase 3, també en anell
  const ph=e.ph,tir=(a,v)=>eshoot(e,a,v,.5,{kind:'terros',r:12,cap:TALP.mal.terros});
  e.t1-=dt;if(e.t1<=0){e.t1=[2.4,2.1,1.8][ph-1];e.atkT=.35;const n=ph===1?3:5,a0=Math.atan2(dy,dx);for(let i=0;i<n;i++)tir(a0+(i-(n-1)/2)*.22,240);sfx('terra');}
  if(ph===3){e.t4-=dt;if(e.t4<=0){e.t4=5.5;e.atkT=.4;const n=10,o=rand(0,TAU);for(let i=0;i<n;i++)tir(o+i*TAU/n,165);}}
  return false;
}
// Un clot d'arenes estira el jugador cap al centre; si hi arriba, l'engoleix, li fa mal i el clot es tanca. Esquivant no estira.
function xucla(h,dt){
  const p=G.p,T=TALP.arenes,dx=h.x-p.x,dy=h.y-p.y,d=Math.hypot(dx,dy);if(d>=h.r||h.fet||p.dashT>0||p.atur>0)return;
  if(d<T.centre){if(p.inv<=0){h.fet=true;h.life=Math.min(h.life,.6);hurtPlayer(h.dmg*1.2,TALP.mal.arenes);sfx('terra');}return;}
  const s=Math.min(d,(T.xucla[0]+(T.xucla[1]-T.xucla[0])*(1-d/h.r))*dt);p.x+=dx/d*s;p.y+=dy/d*s;
}
// Passos del jugador aturdit (no es mou) o desorientat (es desvien a un costat i a l'altre). Retorna la direcció que surt.
function trontolla(mx,my,dt){
  const p=G.p;p.atur=Math.max(0,p.atur-dt);if(p.atur>TALP.ona.desor)return [0,0];
  const a=1.05*Math.sin(p.atur*7),c=Math.cos(a),s=Math.sin(a);return [mx*c-my*s,mx*s+my*c];
}

// ----- dibuix -----
// Imatges de l'autor (assets/mapa/talp-*.webp). Si una no carrega, cada atac es dibuixa amb codi.
const FANG='#3a2820';
function drawArenes(h){
  ctx.save();
  if(h.arm>0){ctx.setLineDash([8,6]);for(const [w,c] of [[5,'rgba(26,29,46,.6)'],[3,'#ffe08a']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.arc(h.x,h.y,h.r*(1-Math.min(1,h.arm)*.3),0,TAU);ctx.stroke();}ctx.fillStyle='rgba(217,183,90,.18)';ctx.fill();ctx.restore();return;}
  ctx.globalAlpha=clamp(h.life/.5,0,1)*clamp((h.max-h.life)/.15+.1,0,1);ctx.translate(h.x,h.y);ctx.rotate(h.ph+(save.calm?0:G.t*1.1));
  const im=imatge('talp-arenes');if(im)ctx.drawImage(im,-h.r,-h.r,2*h.r,2*h.r);
  else{ctx.fillStyle='#d9b75a';ctx.strokeStyle=FANG;ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,0,h.r-4,0,TAU);ctx.fill();ctx.stroke();ctx.lineWidth=5;ctx.strokeStyle='#a97f34';
    for(let i=0;i<4;i++){ctx.rotate(TAU/4);ctx.beginPath();ctx.moveTo(h.r*.85,0);ctx.quadraticCurveTo(h.r*.5,h.r*.55,0,h.r*.15);ctx.stroke();}ctx.fillStyle='#1e1512';ctx.beginPath();ctx.arc(0,0,h.r*.16,0,TAU);ctx.fill();}
  ctx.restore();
}
function drawTerros(b){
  ctx.save();ctx.translate(b.x,b.y);ctx.rotate(G.t*6+b.vx);const im=imatge('talp-terros'),q=b.r*1.12;
  if(im)ctx.drawImage(im,-q,-q,2*q,2*q);else{ctx.fillStyle='#6b4c3a';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,b.r,0,TAU);ctx.fill();ctx.stroke();}
  ctx.restore();
}
const GW=230,OB=.42; // amplada del forat al joc i alçada del centre de l'obertura dins la imatge
function forat(x,y,al){const im=imatge('talp-forat');ctx.save();ctx.globalAlpha=al;
  if(im){const h=GW*im.height/im.width;ctx.drawImage(im,x-GW/2,y-h*OB,GW,h);}
  else{ctx.fillStyle='#120d12';ctx.strokeStyle=FANG;ctx.lineWidth=16;ctx.beginPath();ctx.ellipse(x,y,GW*.36,34,0,0,TAU);ctx.fill();ctx.stroke();}
  ctx.restore();}
// Fotograma f (0-3) de l'erupció de terra, amb l'anell de terra centrat a (x,y)
function erupcio(x,y,f,al){const im=imatge('talp-erupcio');ctx.save();ctx.globalAlpha=al;
  if(im){const fw=im.width/4,h=GW*im.height/fw;ctx.drawImage(im,f*fw,0,fw,im.height,x-GW/2,y-h*.76,GW,h);}
  else{ctx.strokeStyle=FANG;ctx.lineWidth=14;ctx.beginPath();ctx.ellipse(x,y,GW*.4,36,0,0,TAU);ctx.stroke();}
  ctx.restore();}
// Cos del talp mentre s'enfonsa, és davall terra o surt. Retorna true si l'ha dibuixat.
function cosTalp(e,ba){
  const S=e.esp,F=TALP.forat;if(!S||!['enfonsa','sota','avis','surt','quiet'].includes(S.k))return false;
  const H=BOSS_LOOK.talp.h,peus=e.y+H*.5;
  if(S.k==='sota'||S.k==='avis'){const im=imatge('talp-munt'),tr=S.k==='avis'&&!save.calm?Math.sin(G.t*60)*3:0,w=S.k==='avis'?100:88;
    ctx.save();ctx.translate(e.x+tr,e.y+34);if(S.flip)ctx.scale(-1,1);
    if(im){const fw=im.width/2,h=w*im.height/fw;ctx.drawImage(im,Math.floor(G.t*9)%2*fw,0,fw,im.height,-w/2,-h*.8,w,h);}
    else{ctx.fillStyle=FANG;ctx.beginPath();ctx.ellipse(0,0,w/2,24,0,Math.PI,0);ctx.fill();}
    ctx.restore();return true;}
  if(S.k==='quiet'){erupcio(e.x,peus,3,clamp((F.quiet-S.t)/.6,0,1));return false;} // quiet damunt la terra remoguda
  const k=S.k==='enfonsa'?clamp(S.t/F.enfonsa,0,1):clamp(1-S.t/(F.surt*.6),0,1);
  forat(e.x,peus,S.k==='enfonsa'?clamp(S.t/.12,0,1):1);
  if(ba){ctx.save();ctx.beginPath();ctx.rect(e.x-220,e.y-400,440,400+H*.5);ctx.ellipse(e.x,peus,GW*.3,26,0,0,Math.PI);ctx.clip();ctx.translate(0,k*H*1.15);drawBoss(e,ba);ctx.restore();}
  if(S.k==='surt')erupcio(e.x,peus,S.t<.08?0:S.t<.24?1:2,1);
  return true;
}
function drawTalpFx(e){
  const S=e.esp;if(!e.sota)drawProteccio(e,'talp-cuirassa',260,'#8a8f9c');
  if(!S)return;const F=TALP.forat;
  if(S.k==='avis'){const k=clamp(S.t/F.avis,0,1);ctx.save();ctx.fillStyle='rgba(216,49,43,.16)';ctx.beginPath();ctx.arc(e.x,e.y,F.r*k,0,TAU);ctx.fill();
    ctx.setLineDash([10,8]);for(const [w,c] of [[6,'rgba(26,29,46,.5)'],[3.5,'#d8312b']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.arc(e.x,e.y,F.r,0,TAU);ctx.stroke();}ctx.restore();return;}
  if(S.k!=='ona')return;
  if(!S.ences){const k=clamp(S.t/S.avis,0,1);ctx.save();ctx.setLineDash([10,8]);ctx.lineWidth=4;ctx.strokeStyle='#2f86b5';for(const q of [0,.33,.66]){const z=save.calm?q+.3:(k*2+q)%1;ctx.globalAlpha=.8*(1-z);ctx.beginPath();ctx.arc(e.x,e.y,e.r+z*70,0,TAU);ctx.stroke();}ctx.restore();return;}
  // l'ona: un tros de la imatge repetit tot al voltant, amb la cresta cap enfora
  const q=Math.hypot(G.p.x-S.x,G.p.y-S.y),im=imatge('talp-ona');ctx.save();ctx.globalAlpha=clamp((q+150-S.r)/90,0,1)*(S.fet?.6:1);
  if(im){const fw=im.width/4,n=Math.max(8,Math.round(S.r*TAU/42)),w=S.r*TAU/n+1.5,h=34;
    for(let i=0;i<n;i++){const a=i*TAU/n,x=S.x+Math.cos(a)*S.r,y=S.y+Math.sin(a)*S.r;if(Math.abs(x-G.p.x)>1100||Math.abs(y-G.p.y)>800)continue;
      ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.PI/2);ctx.drawImage(im,(Math.floor(G.t*12)+i)%4*fw,0,fw,im.height,-w/2,-h*.55,w,h);ctx.restore();}}
  else for(const [w,c] of [[26,'#2f86b5'],[16,'#8fd8f2'],[7,'#fff6d6']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.beginPath();ctx.arc(S.x,S.y,S.r,0,TAU);ctx.stroke();}
  ctx.restore();
}
// Estrelles damunt el cap del jugador aturdit o desorientat
function drawEstrelles(){
  const p=G.p;if(!(p.atur>0))return;const im=imatge('talp-estrelles'),y=p.y-58;
  if(im){const fw=im.width/4,w=58,h=w*im.height/fw;ctx.drawImage(im,Math.floor(G.t*8)%4*fw,0,fw,im.height,p.x-w/2,y-h/2,w,h);}
  else{ctx.fillStyle='#ffe14d';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=2;for(let i=0;i<3;i++){const a=G.t*5+i*TAU/3;ctx.beginPath();ctx.arc(p.x+Math.cos(a)*24,y+Math.sin(a)*8,5,0,TAU);ctx.fill();ctx.stroke();}}
}

// ----- connexió amb la resta de fitxers -----
SALA.talp={inicia:iniciaTalp,ai:talpAI,cos:cosTalp,fx:drawTalpFx,sobre:drawEstrelles};
SALA.zones.arenes={pas:xucla,dibuix:drawArenes};
SALA.bales.terros=drawTerros;
Object.assign(L,{TALP,trontolla});
L.link.push(()=>{({MAX_HAZ,addFloater,addPart,hurtPlayer}=L);});
L.sync.push(()=>{({G,isTouch,save}=L);});
})(window.__lletrabonk);
