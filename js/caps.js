// Lletrabonk · js/caps.js · caps del folklore i prejudicis: aparició i patrons d'atac
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {BOSSK,BOSS_LOOK,BOSS_MULT,CH_TIME,FOLK,TAU,bossTop,loadBossArt,persist,prejDe,pushOut,pick,rand,roman,sfx,syncSave}=L;
let {save}=L; // canvien durant la partida
let G; // canvien durant la partida
let ARENA_TYPES,MAXR,MAX_EPROJ,MAX_HAZ,addFloater,SALA,addPart,arenaWin,banner,chMul,dmgScale,dropGem,enCap,hpScale,hurtPlayer,spawnEnemy; // d'altres fitxers, disponibles quan tot s'ha carregat

// Flauta del Follet (idea de l'autor, 21-12-2026): mentre toca, les paraules properes corren cap a ell.
// cada/dura: segons entre tocades i durada (follet gran); cadaP/duraP: el mateix per als follets petits;
// r: radi d'atracció; mul: velocitat de les paraules atretes. Xifres de Claude, pendents de revisió de l'autor.
const FLAUTA={cada:7,dura:3,cadaP:8,duraP:2,r:560,mul:1.7};
function makeBoss(kind,x,y,hp,final,group,word,r,look){
  loadBossArt(kind);look=look||(BOSS_LOOK[kind]?kind:null);if(!r&&look)r=BOSS_LOOK[look].r;
  const e={look,hurtT:0,atkT:0,flipX:false,id:++G.eid,type:'calc',bk:kind,word:word||BOSSK[kind].name,x,y,hp,maxHp:hp,speed:BOSSK[kind].speed*(final?1.1:1),dmg:(final?26:20)*dmgScale(),xp:0,elite:false,boss:true,final,group,
    flash:0,kx:0,ky:0,slowT:0,rootT:0,lastHit:{},ultId:0,dead:false,r:r||MAXR-4,t1:2.5,t2:4,t3:0,t4:5,flute:null,phase2:false,split:false,tele:null,charge:null,slam:null,seen:0,invis:false,spA:0};
  G.enemies.push(e);return e;
}
// Demana els sprites dels caps d'un capítol i el del seu prejudici. Es crida en començar la partida i, per al capítol següent, quan surt el primer cap.
function loadBosses(ch){for(let i=0;i<3;i++)loadBossArt(FOLK[(3*(ch-1)+i)%FOLK.length]);const c=prejDe(ch).cap;if(c)loadBossArt(c);}
function spawnBoss(idx){
  const final=idx===2;const kind=FOLK[(3*(G.chapter-1)+idx)%FOLK.length];
  const a=rand(0,TAU);const hp=700*BOSS_MULT[idx]*hpScale();const group=++G.bossGroup;
  G.groups[group]={name:BOSSK[kind].name,max:hp,final,kind};G.bossOfIdx[idx]=group;
  if(final)G.finalSpawnT=G.t;
  loadBosses(G.chapter);if(idx===0)loadBosses(G.chapter+1);
  makeBoss(kind,G.p.x+Math.cos(a)*440,G.p.y+Math.sin(a)*440,hp,final,group);
  sfx('boss');G.shake=10;
  banner(BOSSK[kind].name,final?'El gran cap del capítol! Venç-lo per obrir el portal':'Cap '+(idx+1)+' de 3','#b3261e',2.8);
}
function eshoot(e,a,sp,dm,mes){if(G.eprojs.length>=MAX_EPROJ)return;const b={x:e.x,y:e.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:8,dmg:e.dmg*dm,life:5,dead:false};if(mes)Object.assign(b,mes);G.eprojs.push(b);}
function ering(e,n,sp,dm){const off=rand(0,TAU);for(let i=0;i<n;i++)eshoot(e,off+i*TAU/n,sp,dm);sfx('boss');}
function summon(e,type,n){for(let i=0;i<n;i++){const a=i*TAU/n;if(G.enemies.length<enCap()+20)spawnEnemy(type,{x:e.x+Math.cos(a)*90,y:e.y+Math.sin(a)*90});}}
// retorna true si el cap controla el seu propi moviment aquest fotograma
function bossAI(e,dt,dx,dy,d){
  if(!e.prej&&!e.phase2&&!e.split&&e.hp<e.maxHp*.5){e.phase2=true;e.speed*=e.bk==='bruixa'?1.6:1.25;e.hurtT=.5;addFloater(e.x,e.y-bossTop(e)-24,'FASE 2','#b3261e',22,1.4,true);sfx('boss');
    if(e.bk==='follet')splitFollet(e);
    else if(e.bk==='bruixa')addFloater(e.x,e.y+bossTop(e)+34,'Més ràpida!',BOSSK.bruixa.col,22,1.4,true);
    else if(e.bk==='dimoni'){e.dmg*=2;addFloater(e.x,e.y+bossTop(e)+34,'Doble de mal!',BOSSK.dimoni.col,22,1.4,true);}}
  const P2=e.phase2||(e.final&&G.ct>CH_TIME);
  if(e.charge){const c=e.charge;c.t-=dt;
    if(c.phase==='tele'){if(c.t<=0){c.phase='go';c.t=.7;sfx('dash');}}
    else{e.x+=Math.cos(c.a)*560*dt;e.y+=Math.sin(c.a)*560*dt;if(c.t<=0)e.charge=null;}
    return true;}
  if(e.slam){e.slam.t-=dt;
    if(e.slam.t<=0){const R=e.slam.r;e.slam=null;G.shake=14;sfx('boss');const px=G.p.x-e.x,py=G.p.y-e.y;
      if(px*px+py*py<R*R)hurtPlayer(e.dmg*1.5);ering(e,P2?20:14,150,.5);for(let i=0;i<14;i++)addPart(e.x+rand(-R,R)*.7,e.y+rand(-R,R)*.7,BOSSK[e.bk].col);}
    return true;}
  if(SALA[e.bk])return SALA[e.bk].ai(e,dt,dx,dy,d); // caps dels prejudicis (js/prejudicis.js, js/talp.js, js/rata.js)
  switch(e.bk){
    case 'follet': // salta a prop del jugador, toca la flauta i, a la meitat de la vida, es multiplica
      if(e.flute){ // toca la flauta: s'atura i atreu les paraules (vegeu updateEnemies)
        e.flute.t-=dt;if(e.rootT>0)e.rootT=Math.max(0,e.rootT-dt);
        if(e.flute.t<=0)e.flute=null;
        return true;}
      if(!e.tele){e.t4-=dt;if(e.t4<=0){const d=e.split?FLAUTA.duraP:FLAUTA.dura;e.t4=e.split?FLAUTA.cadaP:FLAUTA.cada;e.flute={t:d,dur:d};
        addFloater(e.x,e.y-bossTop(e)-24,'La flauta!',BOSSK.follet.col,e.split?17:20,1.2,true);sfx('flauta');return true;}}
      if(e.tele){e.tele.t-=dt;if(e.tele.t<=0){e.x=e.tele.x;e.y=e.tele.y;e.tele=null;e.atkT=.45;ering(e,8,210,.5);}}
      else{e.t1-=dt;if(e.t1<=0){e.t1=P2?2.2:3.5;const a=rand(0,TAU);e.tele={x:G.p.x+Math.cos(a)*150,y:G.p.y+Math.sin(a)*150,t:.5};}}
      return false;
    case 'bruixa': // espiral de trets, invocacions i àrees verdes al seu voltant
      e.t1-=dt;if(e.t1<=0){e.t1=P2?3.5:5;e.atkT=.5;const n=P2?4:3;
        for(let i=0;i<n&&G.hazards.length<MAX_HAZ;i++){const a=rand(0,TAU),r=rand(90,320);G.hazards.push({kind:'verd',x:e.x+Math.cos(a)*r,y:e.y+Math.sin(a)*r,r:60,arm:1,life:4,max:4,ph:rand(0,4),tick:0,dmg:e.dmg*.35,dead:false});}}
      e.t3-=dt;if(e.t3<=0){e.t3=P2?.1:.17;e.spA+=.45;eshoot(e,e.spA,170,.45);if(P2)eshoot(e,e.spA+Math.PI,170,.45);}
      e.t2-=dt;if(e.t2<=0){e.t2=7;e.atkT=.6;summon(e,e.final?'dier':'falta',6);}
      return false;
    case 'dimoni': // anells de foc i fogueres sota el jugador
      e.t1-=dt;if(e.t1<=0){e.t1=P2?2.8:4;e.atkT=.5;ering(e,P2?16:12,190,.55);}
      e.t2-=dt;if(e.t2<=0){e.t2=P2?3.2:4.5;e.atkT=.5;const n=P2?2:1;
        for(let i=0;i<n&&G.hazards.length<MAX_HAZ;i++){const a=rand(0,TAU),r=i?rand(70,150):0;G.hazards.push({kind:'foc',x:G.p.x+Math.cos(a)*r,y:G.p.y+Math.sin(a)*r,r:P2?108:72,arm:.9,life:3,max:3,ph:rand(0,4),tick:0,dmg:e.dmg*.45,dead:false});}}
      return false;
    case 'mopia': // invisible mentre es mou; apareix de cop a prop del jugador
      if(e.tele){e.tele.t-=dt;if(e.tele.t<=0){e.x=e.tele.x;e.y=e.tele.y;e.tele=null;e.seen=1.3;e.atkT=.45;ering(e,P2?14:10,210,.55);}}
      else{e.t1-=dt;if(e.t1<=0){e.t1=P2?2.8:4;const a=rand(0,TAU);e.tele={x:G.p.x+Math.cos(a)*220,y:G.p.y+Math.sin(a)*220,t:.8};}}
      e.seen=Math.max(0,e.seen-dt);e.invis=e.seen<=0&&!e.tele;
      return false;
    case 'ciclop': // ventalls de trets apuntats; a la fase 2, envestides
      e.t1-=dt;if(e.t1<=0){e.t1=P2?2:2.6;e.atkT=.4;const n=P2?7:5,a0=Math.atan2(dy,dx);for(let i=0;i<n;i++)eshoot(e,a0+(i-(n-1)/2)*.13,260,.5);sfx('boss');}
      if(P2){e.t2-=dt;if(e.t2<=0){e.t2=5;e.charge={phase:'tele',t:.75,a:Math.atan2(dy,dx)};return true;}}
      return false;
    case 'gegant': // lent; cops de peu en cercle
      e.t1-=dt;if(e.t1<=0){e.t1=P2?2.8:4;e.slam={t:1,r:190};return true;}
      return false;
    case 'prej':{ // cap provisional dels prejudicis: tres fases (patrons de Claude, pendents de revisió de l'autor)
      const ph=e.hp<e.maxHp/3?3:(e.hp<e.maxHp*2/3?2:1);
      if(ph!==e.ph){e.ph=ph;e.speed*=1.15;addFloater(e.x,e.y-e.r-24,'FASE '+ph,e.col,22,1.4,true);sfx('boss');G.shake=10;}
      e.t1-=dt;if(e.t1<=0){e.t1=ph===1?2.4:(ph===2?2:1.7);const n=ph===1?5:7,a0=Math.atan2(dy,dx);for(let i=0;i<n;i++)eshoot(e,a0+(i-(n-1)/2)*.14,250,.5);sfx('boss');}
      e.t2-=dt;if(e.t2<=0){e.t2=ph===3?3.5:5;ering(e,ph===3?18:12,180,.5);}
      e.t4-=dt;if(e.t4<=0){e.t4=ph===1?8:6.5;summon(e,pick(ARENA_TYPES),ph===1?4:6);}
      if(ph>=2){e.t3-=dt;if(e.t3<=0){e.t3=ph===3?.12:.18;e.spA+=.42;eshoot(e,e.spA,165,.4);}}
      if(ph===3){e.t5-=dt;if(e.t5<=0){e.t5=4.2;if(Math.random()<.5)e.charge={phase:'tele',t:.75,a:Math.atan2(dy,dx)};else e.slam={t:1,r:170};return true;}}
      return false;}
  }
  return false;
}
function splitFollet(e){
  const sm=BOSS_LOOK['follet-petit'];
  const hp=G.groups[e.group].max*.5/3;e.hp=hp;e.maxHp=hp;e.split=true;e.word='follet';e.look='follet-petit';e.r=sm.r;e.hurtT=.5;
  // els petits són més àgils (idea de l'autor, 21-12-2026): ×1,6 de la velocitat base, xifra de Claude
  e.speed=BOSSK.follet.speed*1.6;e.flute=null;e.t4=rand(2,6);
  for(let i=0;i<2;i++){const a=rand(0,TAU);const o=makeBoss('follet',e.x+Math.cos(a)*80,e.y+Math.sin(a)*80,hp,e.final,e.group,'follet',sm.r,'follet-petit');o.split=true;o.phase2=true;o.speed=e.speed;o.t1=rand(1,3);o.t4=rand(2,6);o.flipX=e.flipX;}
  for(let i=0;i<24;i++)addPart(e.x+rand(-40,40),e.y+rand(-50,50),BOSSK.follet.col);
  addFloater(e.x,e.y+sm.h*.5+34,'Es multiplica!','#1d7a5c',22,1.4,true);
}
function updateHazards(dt){
  const p=G.p;
  for(const h of G.hazards){if(h.dead)continue;
    if(h.arm>0){h.arm-=dt;continue;}
    h.life-=dt;if(h.life<=0){h.dead=true;continue;}
    if(SALA.zones[h.kind]){const z=SALA.zones[h.kind];if(z.pas)z.pas(h,dt);continue;} // àrees dels prejudicis
    h.tick-=dt;if(h.tick<=0){const dx=p.x-h.x,dy=p.y-h.y;if(dx*dx+dy*dy<h.r*h.r){hurtPlayer(h.dmg);h.tick=.4;}}}
}
function bossDown(e){
  const alive=G.enemies.some(o=>o.boss&&!o.dead&&o.group===e.group);
  if(alive){G.shake=8;dropGem(e.x,e.y,8,true,true);return;}
  const info=G.groups[e.group];delete G.groups[e.group];
  G.bossKills++;
  if(e.prej){for(let i=0;i<16;i++)dropGem(e.x+rand(-70,70),e.y+rand(-70,70),12,true,true);arenaWin();return;}
  if(info.final)G.finalFight={hp:info.max,t:Math.max(1,G.t-G.finalSpawnT)};G.ult=Math.min(100,G.ult+30);G.shake=16;G.tintaAcc+=(info.final?80:25)*chMul();
  for(let i=0;i<16;i++)dropGem(e.x+rand(-70,70),e.y+rand(-70,70),6*(info.final?2:1),true,true);
  const cofre={x:e.x+40,y:e.y,dead:false};pushOut(cofre,24);G.chests.push(cofre);
  sfx('chest');
  if(info.final){
    G.finalDown=true;G.portal={x:e.x,y:e.y,r:48,ch:G.chapter+1};pushOut(G.portal,60); // els caps travessen les peces: el portal, sempre fora
    syncSave();if(save.maxChapter<G.chapter+1){save.maxChapter=G.chapter+1;persist();}
    banner('El gran cap ha caigut!','El portal al capítol '+roman(G.chapter+1)+' és obert. Entra-hi quan vulguis','#1d7a46',3.6);sfx('portal');
  }else banner('Cap vençut!','','#1d7a46',2);
}

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{loadBosses,FLAUTA,makeBoss,spawnBoss,eshoot,bossAI,updateHazards,bossDown});
L.link.push(()=>{({ARENA_TYPES,MAXR,MAX_EPROJ,MAX_HAZ,addFloater,SALA,addPart,arenaWin,banner,chMul,dmgScale,dropGem,enCap,hpScale,hurtPlayer,spawnEnemy}=L);});
L.sync.push(()=>{({G,save}=L);});
})(window.__lletrabonk);
