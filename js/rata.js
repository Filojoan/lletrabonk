// Lletrabonk · js/rata.js · la rata, cap del tercer prejudici: patrons d'atac i dibuix
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {SALA,TAU,acabaEspecial,clamp,crit,ctx,drawProteccio,eshoot,fasePrej,imatge,iniciaPrej,rand,seguentEspecial,sfx,tinted}=L;
let {save}=L; // canvien durant la partida
let G; // canvien durant la partida
let addPart,hurtPlayer,playerSpeed; // d'altres fitxers, disponibles quan tot s'ha carregat

// ================= LA RATA · TERCER PREJUDICI =================
// Idea de l'autor (26-12-2026): una rata malalta, tòxica i repulsiva, amb un tret de virus i una rapinyada en con. «La plaga» és
// de Claude, a petició de l'autor («qualque atac més que sigui més perillós»). Les xifres són de Claude, pendents de revisió.
const RATA={
  mal:{cos:.14,petit:.07,gros:.12,urpa:.2,plaga:.25},
  pausa:[5.5,4.6,3.8],
  terra:[2/3,1/3,.06],            // miasma: vegeu el capoll de l'aranya
  // Tret de virus: n virus grossos segons la fase; al cap de rep segons, cada un es replica en tres de petits
  virus:{avis:.6,n:[1,2,3],v:190,rep:1,vp:235,obre:.45},
  infec:{temps:3,mal:.02},        // part de la vida màxima que lleva cada segon; mai no deixa el jugador a menys d'1
  // Rapinyada: corre fins a prop, avisa i esgarrapa dins un con; des de la fase 2, dues vegades
  urpa:{prop:150,corre:360,avis:.7,cop:.36,r:190,mig:1},
  // La plaga: files de rates de paret a paret, amb un forat. d: canvi de lloc màxim del forat; entre: segons entre files
  plaga:{avis:1.5,entre:1.9,v:380,obert:105,d:260,gruix:22}
};
const ESPECIALS=['virus','urpa','plaga'];
const VERD='#9be04a';
function iniciaRata(e){iniciaPrej(e,RATA,ESPECIALS);e.files=[];}
function comenca(e){
  const k=seguentEspecial(e,ESPECIALS),p=G.p,A=G.arena;e.esp={k,t:0};
  if(k==='virus'){crit(e,'Tret de virus!',"Allunya't abans que es repliqui!");sfx('rugit');}
  else if(k==='urpa'){e.esp.k='acosta';e.esp.n=e.ph>1?2:1;crit(e,'Rapinyada!',"Posa't darrere la rata!");sfx('rugit');}
  else{const P=RATA.plaga,m=A.h/2-P.obert-12,dir=p.x>0?1:-1;let y=p.y; // surten de la paret més allunyada
    crit(e,'La plaga!','Corre cap al forat!');sfx('plaga');
    for(let i=0;i<e.ph;i++){let c=y+(Math.random()<.5?-1:1)*rand(P.d*.6,P.d);if(Math.abs(c)>m)c=2*y-c;y=clamp(c,-m,m); // si no hi cap, cap a l'altre costat
      e.files.push({dir,x:-dir*(A.w/2+30),y,t:P.avis+i*P.entre,fet:false,passat:false});}}
}
function mouFiles(e,dt){ // les files continuen encara que la rata ja faci una altra cosa
  const P=RATA.plaga,p=G.p,A=G.arena;
  for(const f of e.files){if(f.t>0){f.t-=dt;if(f.t<=0)sfx('plaga');continue;}
    f.x+=f.dir*P.v*dt;if((f.x-p.x)*f.dir>P.gruix+p.r)f.passat=true;
    if(p.dashT>0&&Math.abs(f.x-p.x)<70)f.fet=true; // esquivar a prop de la fila sempre compta
    if(!f.fet&&p.inv<=0&&Math.abs(f.x-p.x)<P.gruix&&Math.abs(p.y-f.y)>P.obert-4){f.fet=true;hurtPlayer(e.dmg*1.6,RATA.mal.plaga);}}
  e.files=e.files.filter(f=>f.x*f.dir<A.w/2+60);
}
// Un virus gros es divideix en tres de petits, que també infecten
function replica(e,dt){
  for(const b of G.eprojs){if(b.dead||!(b.rep>0))continue;b.rep-=dt;if(b.rep>0)continue;
    b.dead=true;const a=Math.atan2(b.vy,b.vx),V=RATA.virus;for(let i=-1;i<=1;i++)eshoot({x:b.x,y:b.y,dmg:e.dmg},a+i*V.obre,V.vp,.5,{kind:'virus',r:11,infecta:true,cap:RATA.mal.petit,life:3.5});
    for(let i=0;i<8;i++)addPart(b.x,b.y,VERD);sfx('virus');}
}
// Angle de tret cap on serà el jugador si continua caminant (k: 0, on és ara; 1, on serà). Si no, a qui camina no el tocarien mai.
function punteria(e,v,k){const p=G.p,t=p.moving&&p.atur<=0?Math.min(1.6,Math.hypot(p.x-e.x,p.y-e.y)/v)*playerSpeed()*k:0;
  return Math.atan2(p.y+Math.sin(p.face)*t-e.y,p.x+Math.cos(p.face)*t-e.x);}
const dinsCon=(e,a,m)=>{const p=G.p,dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy);if(d>RATA.urpa.r+(m||0))return false;if(d<30)return true;
  const q=Math.atan2(dy,dx)-a;return Math.abs(Math.atan2(Math.sin(q),Math.cos(q)))<RATA.urpa.mig;};
function mouEspecial(e,dt,dx,dy,d){
  const S=e.esp,U=RATA.urpa,V=RATA.virus;S.t+=dt;
  if(S.k==='acosta'){if(d<U.prop||S.t>2.5){S.k='avis';S.t=0;S.a=Math.atan2(dy,dx);}else{e.x+=dx/d*U.corre*dt;e.y+=dy/d*U.corre*dt;}return;}
  e.atkT=Math.max(e.atkT,.12);
  if(S.k==='virus'){
    if(!S.fet&&S.t>=V.avis){S.fet=true;const n=V.n[e.ph-1],a0=punteria(e,V.v,.6);for(let i=0;i<n;i++)eshoot(e,a0+(i-(n-1)/2)*.55,V.v,.8,{kind:'virus',r:22,rep:V.rep,infecta:true,cap:RATA.mal.gros});sfx('virus');}
    if(S.t>=V.avis+V.rep+.2)acabaEspecial(e,RATA); // quan ja s'han replicat
    return;}
  if(S.k==='avis'){if(S.t>=U.avis){S.k='cop';S.t=0;sfx('slash');G.shake=8;if(dinsCon(e,S.a,G.p.r*.4))hurtPlayer(e.dmg*1.5,RATA.mal.urpa);}return;}
  if(S.k==='cop'){if(S.t>=U.cop){if(--S.n>0){S.k='avis';S.t=0;S.a=Math.atan2(dy,dx);}else acabaEspecial(e,RATA);}return;}
  if(S.k==='plaga'&&e.ph>1)escup(e,dt);
  if(S.k==='plaga'&&(!e.files.length||e.files[0].passat))acabaEspecial(e,RATA); // no compta com a vist fins que la primera fila ha passat
}
// Virus petits que no infecten: un cap on va el jugador i, des de la fase 2, un altre cap on és
function escup(e,dt){
  e.t1-=dt;if(e.t1>0)return;e.t1=[1.1,1,.8][e.ph-1];e.atkT=.2;sfx('virus');
  for(let i=0;i<(e.ph>1?2:1);i++)eshoot(e,punteria(e,280,i?0:1)+rand(-.08,.08),280,.5,{kind:'virus',r:11,cap:RATA.mal.petit});
}
// retorna true si la rata controla el seu propi moviment aquest fotograma
function rataAI(e,dt,dx,dy,d){
  fasePrej(e);replica(e,dt);mouFiles(e,dt);
  if(e.esp){mouEspecial(e,dt,dx,dy,d);return true;}
  if(e.files.length){if(e.ph>1)escup(e,dt);return false;} // mentre passa la plaga no comença cap altre atac especial
  e.t2-=dt;if(e.minHp>0&&e.hp<=e.minHp)e.t2=Math.min(e.t2,.3);
  if(e.t2<=0){comenca(e);return true;}
  escup(e,dt);
  return false;
}
// El jugador infectat perd vida a poc a poc, però la infecció tota sola no el mata
function infeccio(dt){const p=G.p;p.infec=Math.max(0,p.infec-dt);if(p.hp>1){p.hp=Math.max(1,p.hp-p.maxHp*RATA.infec.mal*dt);p.hpShow=Math.max(p.hpShow||0,.5);}}
const infecta=()=>{G.p.infec=RATA.infec.temps;};

// ----- dibuix -----
// Imatges de l'autor (assets/mapa/rata-*.webp). Si una no carrega, cada atac es dibuixa amb codi.
function drawVirus(b){
  const im=imatge('rata-virus'),q=b.r*1.35,creix=b.rep>0&&b.rep<.35&&!save.calm?1+.25*(1-b.rep/.35):1; // s'infla just abans de dividir-se
  if(b.infecta){const o=tinted('fx-orbe','#7dff2b');if(o){const d=b.r*5;ctx.globalAlpha=.7;ctx.drawImage(o,b.x-d/2,b.y-d/2,d,d);ctx.globalAlpha=1;}} // els que infecten brillen
  ctx.save();ctx.translate(b.x,b.y);ctx.rotate(G.t*2);ctx.scale(creix,creix);
  if(im){const fw=im.width/2;ctx.drawImage(im,Math.floor(G.t*6)%2*fw,0,fw,im.height,-q,-q,2*q,2*q);}
  else{ctx.fillStyle=VERD;ctx.strokeStyle='#1a1d2e';ctx.lineWidth=2.5;for(let i=0;i<8;i++){const a=i*TAU/8;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*q,Math.sin(a)*q);ctx.stroke();}ctx.beginPath();ctx.arc(0,0,b.r*.85,0,TAU);ctx.fill();ctx.stroke();}
  ctx.restore();
}
// Urpades: el cercle de la més llarga té el centre a (.426,.58) del fotograma i el radi fa .534 de l'amplada; el dibuix mira 37° amunt
const URP={cx:.426,cy:.58,r:.534,gir:.65};
function drawUrpa(e,S){
  const U=RATA.urpa;ctx.save();ctx.translate(e.x,e.y);ctx.rotate(S.a);
  if(S.k==='avis'){const k=clamp(S.t/U.avis,0,1);ctx.fillStyle='rgba(216,49,43,.14)';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,U.r,-U.mig,U.mig);ctx.closePath();ctx.fill();
    ctx.setLineDash([10,8]);for(const [w,c] of [[6,'rgba(26,29,46,.5)'],[3.5,'#d8312b']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke();}ctx.setLineDash([]);
    ctx.fillStyle='rgba(216,49,43,.22)';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,U.r*k,-U.mig,U.mig);ctx.closePath();ctx.fill();ctx.restore();return;}
  const f=clamp(Math.floor(S.t/U.cop*4),0,3),im=imatge('rata-rapinyada');
  if(im){const fw=im.width/4,w=U.r/URP.r,h=w*im.height/fw;ctx.rotate(URP.gir);ctx.drawImage(im,f*fw,0,fw,im.height,-w*URP.cx,-h*URP.cy,w,h);}
  else{ctx.globalAlpha=1-S.t/U.cop;ctx.strokeStyle='#d8312b';ctx.lineWidth=9;for(const q of [.55,.75,.95]){ctx.beginPath();ctx.arc(0,0,U.r*q,-U.mig,U.mig);ctx.stroke();}}
  ctx.restore();
}
function drawPlaga(e){
  const P=RATA.plaga,A=G.arena,hw=A.w/2,hh=A.h/2,ara=e.files.find(f=>!f.passat);
  if(ara){ctx.save(); // camí segur de la fila que ve
    ctx.fillStyle='rgba(126,226,155,.26)';ctx.fillRect(-hw,ara.y-P.obert,A.w,2*P.obert);ctx.setLineDash([14,10]);
    for(const [w,c] of [[6,'rgba(26,29,46,.45)'],[3,'#7ee29b']]){ctx.lineWidth=w;ctx.strokeStyle=c;for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(-hw,ara.y+s*P.obert);ctx.lineTo(hw,ara.y+s*P.obert);ctx.stroke();}}
    if(ara.t>0){ctx.setLineDash([]);const c=-ara.dir*hw; // fletxes vermelles a la paret d'on surten
      ctx.fillStyle='#d8312b';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=2.5;const av=save.calm?0:(G.t*50)%20;
      for(let y=-hh+40;y<hh;y+=60){if(Math.abs(y-ara.y)<P.obert)continue;const x=c+ara.dir*(16+av);ctx.beginPath();ctx.moveTo(x+ara.dir*24,y);ctx.lineTo(x,y-14);ctx.lineTo(x,y+14);ctx.closePath();ctx.fill();ctx.stroke();}}
    ctx.restore();}
  const im=imatge('rata-petita'),w=60;
  for(const f of e.files){if(f.t>0||Math.abs(f.x)>hw+20)continue;let i=0;
    for(let y=-hh+22;y<hh-4;y+=34,i++){if(Math.abs(y-f.y)<P.obert)continue;const x=f.x+((i*7)%5-2)*5;
      ctx.save();ctx.translate(x,y);ctx.scale(f.dir,1);
      if(im){const fw=im.width/4,h=w*im.height/fw;ctx.drawImage(im,(Math.floor(G.t*13)+i*3)%4*fw,0,fw,im.height,-w/2,-h*.6,w,h);}
      else{ctx.fillStyle='#3a3b30';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,0,24,12,0,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle='#ffe14d';ctx.fillRect(14,-5,4,4);}
      ctx.restore();}}
}
function drawRataFx(e){
  drawProteccio(e,'rata-miasma',260,VERD);if(e.files.length)drawPlaga(e);const S=e.esp;if(S&&(S.k==='avis'||S.k==='cop'))drawUrpa(e,S);
}
function drawInfeccio(){
  const p=G.p;if(!(p.infec>0))return;const im=imatge('rata-infeccio');ctx.save();ctx.globalAlpha=clamp(p.infec/.4,0,1);
  if(im){const fw=im.width/4,w=66,h=w*im.height/fw;ctx.drawImage(im,Math.floor(G.t*7)%4*fw,0,fw,im.height,p.x-w/2,p.y-12-h/2,w,h);}
  else{ctx.strokeStyle='#4c8a1e';ctx.lineWidth=4;ctx.beginPath();ctx.arc(p.x,p.y-10,30,0,TAU);ctx.stroke();}
  ctx.restore();
}

// ----- connexió amb la resta de fitxers -----
SALA.rata={inicia:iniciaRata,ai:rataAI,fx:drawRataFx,sobre:drawInfeccio};
SALA.bales.virus=drawVirus;
Object.assign(L,{RATA,infecta,infeccio});
L.link.push(()=>{({addPart,hurtPlayer,playerSpeed}=L);});
L.sync.push(()=>{({G,save}=L);});
})(window.__lletrabonk);
