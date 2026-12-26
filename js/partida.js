// Lletrabonk · js/partida.js · estat de la partida i regles del joc
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {set,$,ALPHA,ARENA_H,ARENA_W,BASE_SLOTS,BOSSK,BOSS_AT,BOSS_MULT,CAP,CHARS,CH_TIME,CORR,CORR_KEYS,DEAL_MAX,DET,ETYPES,FLAUTA,MAX_SLOTS,OBJS,OBJ_KEYS,
  PREJUDICIS,RARITIES,TARGETS,TAU,TOMES,TOME_MAX,WEAPONS,WEAPON_MAX,alentit,areaOf,bossAI,bossArt,bossDeadSprite,bossDown,chapterInfo,clamp,copVelocitat,enemySprite,esc,
  fmt,fmt1,fmtTime,SALA,infecta,infeccio,loadBosses,lv,makeBoss,mou,persist,pick,prejDe,prejReward,pushOut,rand,roman,sfx,spawnBoss,syncSave,tempsAturat,tomeDesc,trontolla,tryUlt,updateHazards,updateUlt,voreja}=L;
let {H,W,ZOOM,isTouch,save}=L; // canvien durant la partida
let lbUsed; // canvien durant la partida
let backToPlay,gameOver,netFita,openChoice,openLevelUp,openPick,setHud,showScreen; // d'altres fitxers, disponibles quan tot s'ha carregat

// ================= PARTIDA =================
let state='menu';let G=null;
const DASH_CD=2.2;
// Cap cop no treu més d'aquesta part de la vida màxima (decisió de Claude, 23-12-2026, pendent de revisió). Sense això, els grans caps
// dels capítols alts, i el Dimoni ja al primer, maten d'un sol cop un jugador amb tota la vida.
const COP_MAX=.65;
const MAX_GEMS=360,MAX_PROJ=480,MAX_PART=320,MAX_EPROJ=600,MAX_HAZ=40;
// Rendiment: cada segon es mira quant dura cada fotograma. El càlcul (workMs) no ho diu tot: la major part de la feina de pintar es fa
// després, fora del codi, i només es nota en la durada total (frameMs). Xifres de Claude, 26-12-2026.
// 1. Si el joc va lent, primer baixa el detall (DET, a art.js), que no canvia cap regla; si amb això no n'hi ha prou, el límit d'enemics.
// 2. Si va sobrat, el límit d'enemics puja, i el detall torna al cap d'una estona.
// 3. Si baixar el detall no serveix de res (per exemple, un mòbil que en estalvi de bateria només fa 30 imatges per segon), el torna a pujar.
const PERF={cap:isTouch?240:340,min:160,max:isTouch?420:650,acc:0,n:0,t:0,lents:0,bons:0,espera:12,abans:0,bloc:0,seg:0,pujat:-99};
const LENT=24,FLUID=18.5; // ms per fotograma: menys de 42 imatges per segon és lent; més de 54, fluid
const enCap=()=>PERF.cap;
function detall(n){if(DET.n===n)return;const r=DET.n>1||n>1;DET.n=n;PERF.lents=PERF.bons=0;if(r)DET.canvi=true;}
function perfTick(workMs,frameMs){
  if(state!=='playing'||!G||!(frameMs<500))return;
  PERF.acc+=workMs;PERF.n++;PERF.t+=frameMs;if(PERF.t<1000)return;
  const avg=PERF.acc/PERF.n,fot=PERF.t/PERF.n,lent=fot>LENT;PERF.acc=0;PERF.n=0;PERF.t=0;PERF.seg++;
  PERF.lents=lent?PERF.lents+1:0;PERF.bons=fot<FLUID?PERF.bons+1:0;PERF.bloc=Math.max(0,PERF.bloc-1);
  let prou=false; // ja té el detall mínim i continua lent
  if(lent&&!PERF.bloc){
    if(DET.n<2){if(PERF.lents>=2){if(DET.n===0){PERF.abans=fot;if(PERF.seg-PERF.pujat<15)PERF.espera=Math.min(120,PERF.espera*2);}detall(DET.n+1);}}
    else if(PERF.lents>=3){if(fot>PERF.abans*.9){detall(0);PERF.bloc=300;}else prou=true;}
  }else if(DET.n&&PERF.bons>=PERF.espera){detall(DET.n-1);PERF.pujat=PERF.seg;}
  if(avg<7&&!lent&&!DET.n&&G.enemies.length>=PERF.cap*.85)PERF.cap=Math.min(PERF.max,PERF.cap+40);
  else if(avg>12||prou)PERF.cap=Math.max(PERF.min,PERF.cap-50);
}
const xpNeed=l=>Math.floor(5+4*l+.55*l*l);
const overtime=()=>Math.max(0,G.ct-CH_TIME);
const otMul=()=>1+overtime()/30;
const chMul=()=>Math.pow(1.35,G.chapter-1);
function vitState(){const v=G.vit;return v>=70?'viva':(v<=10?'perill':(v<30?'malmesa':'estable'));}
const VIT_LABEL={viva:'llengua viva',estable:'estable',malmesa:'llengua malmesa',perill:'llengua en perill'};
function vitMods(){const s=vitState();return s==='perill'?{spawn:1.8,hp:1.5}:s==='malmesa'?{spawn:1.4,hp:1.25}:{spawn:1,hp:1};}
// Resistència segons el nivell del jugador: com més nivell, més vida tenen els enemics.
const levelMul=()=>{const l=G.level-1;return 1+.035*l+.0006*l*l;};
const hpScale=()=>Math.pow(3.2,G.chapter-1)*(1+G.ct/110)*Math.pow(1.5,overtime()/20)*vitMods().hp*(1+G.p.curse*.5)*levelMul();
const dmgScale=()=>Math.pow(1.6,G.chapter-1)*(1+G.ct/200)*Math.pow(1.3,overtime()/20)*(1+.01*(G.level-1));
const spawnDist=()=>Math.hypot(W,H)/2/ZOOM+50;

function newRun(charId){
  const C=CHARS.find(c=>c.id===charId)||CHARS[0];const b=C.bonus;
  const p={x:0,y:0,r:17,face:0,moving:false,inv:1,dashT:0,dashCd:0,dashDx:1,dashDy:0,
    maxHp:C.hp+10*lv('vida'),dmg:1+(b.dmg||0)+.05*lv('dany'),speedMul:1+(b.speed||0)+.03*lv('vel'),
    magnetBase:130,magnetMul:1+(b.magnet||0)+.08*lv('iman'),xpMul:1+(b.xp||0)+.05*lv('xp'),regen:.2*lv('regen')+(b.regen||0),haste:1+(b.haste||0),area:1+(b.area||0),
    armor:b.armor||0,crit:.05+(b.crit||0),luck:0,extraProj:0,ultGain:1+.06*lv('ult'),evade:0,dur:1+(b.dur||0),fortune:0,curse:0,bounce:0,atur:0,infec:0}; // atur: aturdit o desorientat (talp); infec: infectat (rata)
  p.hp=p.maxHp;
  set({G:{t:0,ct:0,p,char:C,chapter:1,enemies:[],projs:[],eprojs:[],gems:[],zones:[],chests:[],parts:[],floaters:[],slashes:[],deadFx:[],gusts:[],roots:[],bolts:[],objs:[],
    weapons:[],tomes:{},tomeLog:[],level:1,xp:0,xpNeed:xpNeed(1),pending:0,kills:0,dealt:0,spawnAcc:0,nextElite:45,nextObj:10,
    bossIdx:0,bossOfIdx:[],bossWarned:false,bossGroup:0,groups:{},bossKills:0,finalDown:false,portal:null,portalBlock:false,portals:0,otAnnounced:false,
    ult:0,ultFx:null,ultCount:0,rerolls:1+lv('reroll'),word:pick(TARGETS),wi:0,wordsDone:0,disc:new Set(),banner:null,shake:0,eid:0,swing:0,
    choices:[],pickMode:'level',lvOpen:0,choice:null,vit:clamp(50+3*lv('vit'),0,100),vitPrev:'estable',deals:[],rejected:0,goodTaken:0,
    tintaAcc:0,tintaFlat:0,dropMul:1,enemySpeed:1,anglBoost:0,maxW:BASE_SLOTS,hazards:[],dealN:{},follet:null,
    rid:Date.now().toString(36)+'-'+Math.floor(performance.now()*1000).toString(36),arena:null,prejTinta:0,prejWins:0,prejOpen:false,finalSpawnT:0,finalFight:null,tocada:lbUsed,net:null}});
  G.vitPrev=vitState();set({wantDash:false,wantUlt:false});
  addWeapon(C.weapon);loadBosses(1);
}
function addWeapon(id){G.weapons.push({id,lvl:1,cd:0});}
function playerSpeed(){return 210*Math.min(G.p.speedMul,CAP.speed)*copVelocitat();}

// ----- graella espacial -----
const CELL=64,MAXR=60;const grid=new Map();
const gkey=(cx,cy)=>cx*100003+cy;
function buildGrid(){grid.clear();for(const e of G.enemies){if(e.dead)continue;const k=gkey(Math.floor(e.x/CELL),Math.floor(e.y/CELL));let a=grid.get(k);if(!a){a=[];grid.set(k,a);}a.push(e);}}
function query(x,y,r,fn){
  const x0=Math.floor((x-r-MAXR)/CELL),x1=Math.floor((x+r+MAXR)/CELL),y0=Math.floor((y-r-MAXR)/CELL),y1=Math.floor((y+r+MAXR)/CELL);
  for(let cx=x0;cx<=x1;cx++)for(let cy=y0;cy<=y1;cy++){const a=grid.get(gkey(cx,cy));if(!a)continue;for(let i=0;i<a.length;i++){const e=a[i];if(e.dead)continue;if(fn(e)===true)return;}}
}
function nearestEnemies(x,y,n,maxD,excl){
  const out=[],ds=[];const md2=maxD*maxD;
  for(const e of G.enemies){if(e.dead)continue;if(excl&&excl.includes(e.id))continue;const dx=e.x-x,dy=e.y-y,d2=dx*dx+dy*dy;if(d2>md2)continue;
    if(out.length<n){let i=out.length;out.push(e);ds.push(d2);while(i>0&&ds[i-1]>d2){out[i]=out[i-1];ds[i]=ds[i-1];i--;}out[i]=e;ds[i]=d2;}
    else if(d2<ds[n-1]){let i=n-1;while(i>0&&ds[i-1]>d2){out[i]=out[i-1];ds[i]=ds[i-1];i--;}out[i]=e;ds[i]=d2;}}
  return out;
}

// ----- vitalitat -----
function changeVit(d){
  const before=G.vit;G.vit=clamp(G.vit+d,0,100);const real=G.vit-before;
  if(Math.abs(real)>=.5)addFloater(G.p.x,G.p.y-48,(real>0?'+':'')+Math.round(real)+' vitalitat',real>0?'#1d7a46':'#5b2a6e',17,1.4,true);
  const s=vitState();
  if(s!==G.vitPrev){
    const txt={viva:['La llengua reviu!','+15% experiència, més raresa i regeneració','#1d7a46'],estable:['La llengua s\'estabilitza','Sense bonificacions ni penalitzacions','#8a6200'],
      malmesa:['La llengua emmalalteix…','Més enemics i més resistents','#5b2a6e'],perill:['La llengua és en perill!','Onades molt més dures','#5b2a6e']}[s];
    banner(txt[0],txt[1],txt[2],2.6);G.vitPrev=s;
  }
}

// ----- enemics -----
function pickType(){
  const t=G.ct*(1+.35*(G.chapter-1));const o=[];
  for(const k in ETYPES){const T=ETYPES[k];if(!T.w)continue;if(t>=T.unlock||(k==='angl'&&G.anglBoost>0))o.push([k,k==='angl'?T.w*(1+2*G.anglBoost):T.w]);}
  let s=0;for(const x of o)s+=x[1];let r=Math.random()*s;for(const x of o){r-=x[1];if(r<=0)return x[0];}return 'barb';
}
// Amplada dels enemics quan topen amb un element sòlid: els peus, no tota la paraula.
const peus=e=>Math.min(e.r,22);
function spawnEnemy(type,opt){
  opt=opt||{};const T=ETYPES[type];const elite=!!opt.elite;let x,y;
  if(opt.x!==undefined){x=opt.x;y=opt.y;}else{const a=rand(0,TAU),d=spawnDist();x=G.p.x+Math.cos(a)*d;y=G.p.y+Math.sin(a)*d;}
  const e={id:++G.eid,type,word:opt.word||pick(T.list),x,y,hp:T.hp*hpScale()*(elite?10:1),speed:T.speed*rand(.9,1.1)*(elite?.9:1),
    dmg:T.dmg*dmgScale()*(elite?1.5:1),xp:T.xp*(elite?15:1),elite,boss:false,flash:0,kx:0,ky:0,slowT:0,rootT:0,shootT:rand(1,2.5),lastHit:{},ultId:0,dead:false,r:T.r,
    beh:T.beh,ph:rand(0,TAU),st:'walk',tm:T.beh==='dup'?rand(2.5,4.5):rand(1,3),oa:0,ca:0,clone:!!opt.clone,dupDone:false};
  const s=enemySprite(e,false);e.r=clamp(Math.max(T.r*(elite?1.3:1),s.w*.34),10,MAXR-4);
  pushOut(e,peus(e));e.maxHp=e.hp;G.enemies.push(e);return e;
}
function spawnLogic(dt){
  const ch=G.chapter,p=G.p,ot=overtime(),vm=vitMods();
  let rate=Math.min(14,.9+Math.min(G.ct,CH_TIME)/22)*(1+.1*(ch-1))*vm.spawn*(1+p.curse)*(1+.02*(G.level-1));
  if(ot>0)rate*=Math.pow(1.4,ot/15);
  if(G.enemies.some(e=>e.boss&&!e.dead))rate*=.6;
  rate=Math.min(rate,150);
  G.spawnAcc+=rate*dt;
  while(G.spawnAcc>=1){G.spawnAcc-=1;if(G.enemies.length>=enCap()){G.spawnAcc=0;break;}spawnEnemy(pickType());}
  if(G.ct>=G.nextElite){G.nextElite+=ot>0?10:45/(1+p.fortune);spawnEnemy(pickType(),{elite:true});}
  if(G.bossIdx<3){const at=BOSS_AT[G.bossIdx];
    if(!G.bossWarned&&G.ct>=at-5){G.bossWarned=true;banner('Compte!',G.bossIdx===2?'El gran cap s\'acosta…':'Un cap s\'acosta…','#b3261e',2.2);}
    if(G.ct>=at){spawnBoss(G.bossIdx);G.bossIdx++;G.bossWarned=false;}}
  if(!G.otAnnounced&&G.ct>=CH_TIME){G.otAnnounced=true;G.shake=12;sfx('boss');
    if(G.portal)banner('Temps esgotat!','Temps afegit: el portal és obert, però cada segon hi ha més enemics','#b3261e',3.4);
    else banner('Temps esgotat!','El gran cap s\'enfureix. Venç-lo per obrir el portal','#b3261e',3.4);}
}
function updateEnemies(dt){
  const p=G.p,far=spawnDist()*1.6,decay=Math.max(0,1-dt*8);
  // follets que toquen la flauta: atreuen les paraules properes
  const fl=[];for(const e of G.enemies)if(e.boss&&!e.dead&&e.flute)fl.push(e);
  for(const e of G.enemies){
    if(e.dead)continue;
    e.flash=Math.max(0,e.flash-dt);e.slowT=Math.max(0,e.slowT-dt);
    const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;
    if(!e.boss&&d>far){const a=p.moving?p.face+rand(-.8,.8):rand(0,TAU);const sd=spawnDist();e.x=p.x+Math.cos(a)*sd;e.y=p.y+Math.sin(a)*sd;pushOut(e,peus(e));continue;}
    if(e.boss){e.hurtT=Math.max(0,e.hurtT-dt);e.atkT=Math.max(0,e.atkT-dt);if(dx<-4)e.flipX=true;else if(dx>4)e.flipX=false;}
    let ux=dx/d,uy=dy/d,pas=0;
    let own=false;if(e.boss)own=bossAI(e,dt,dx,dy,d);
    if(!own){
      let sp=e.speed*G.enemySpeed*(e.slowT>0?.65:1);if(e.rootT>0){e.rootT-=dt;sp=0;}
      if(e.boss&&e.final&&G.ct>CH_TIME)sp*=1.3;
      let mx=dx/d,my=dy/d;const beh=e.boss?'':e.beh;
      if(beh==='ranged'){
        if(d<230){mx=-mx;my=-my;}else if(d<330){const t=mx;mx=-my*.6;my=t*.6;}
        e.shootT-=dt;if(e.shootT<=0&&d<540&&G.eprojs.length<MAX_EPROJ){e.shootT=rand(2,3.2);G.eprojs.push({x:e.x,y:e.y,vx:dx/d*230,vy:dy/d*230,r:7,dmg:e.dmg*1.2,life:3.5,dead:false});}
      }else if(beh==='zigzag'){const z=Math.sin(G.t*5+e.ph)*1.1;mx+=-dy/d*z;my+=dx/d*z;}
      else if(beh==='charge'){e.tm-=dt;
        if(e.st==='tele'){sp=0;if(e.tm<=0){e.st='dash';e.tm=.5;}}
        else if(e.st==='dash'){mx=Math.cos(e.ca);my=Math.sin(e.ca);sp*=3.6;if(e.tm<=0){e.st='walk';e.tm=rand(2.5,4);}}
        else if(e.tm<=0&&d<400){e.st='tele';e.tm=.55;e.ca=Math.atan2(dy,dx);}}
      else if(beh==='orbit'){e.tm-=dt;
        if(e.st==='lunge'){mx=Math.cos(e.ca);my=Math.sin(e.ca);sp*=2.6;if(e.tm<=0){e.st='walk';e.tm=rand(2.5,3.5);}}
        else if(d<320){e.oa+=dt*1.6;const tx=p.x+Math.cos(e.oa)*210-e.x,ty=p.y+Math.sin(e.oa)*210-e.y,tl=Math.hypot(tx,ty)||1;mx=tx/tl;my=ty/tl;
          if(e.tm<=0){e.st='lunge';e.tm=.6;e.ca=Math.atan2(dy,dx);}}
        else e.oa=Math.atan2(-dy,-dx);}
      else if(beh==='dup'&&!e.clone&&!e.dupDone){e.tm-=dt;
        if(e.tm<=0){e.dupDone=true;if(G.enemies.length<enCap()){const c=spawnEnemy(e.type,{x:e.x+rand(-30,30),y:e.y+rand(-30,30),word:e.word,clone:true});c.hp=Math.min(c.hp,e.maxHp);c.maxHp=c.hp;addFloater(e.x,e.y-e.r-8,'×2','#8d6e00',16,.8,true);}}}
      if(fl.length&&!e.boss)for(const f of fl){const fx=f.x-e.x,fy=f.y-e.y,f2=fx*fx+fy*fy,near=f.r+40;
        if(f2<FLAUTA.r*FLAUTA.r&&f2>near*near){const fd=Math.sqrt(f2);mx=fx/fd;my=fy/fd;sp*=FLAUTA.mul;break;}}
      e.x+=(mx*sp+e.kx)*dt;e.y+=(my*sp+e.ky)*dt;ux=mx;uy=my;pas=sp*dt*.7;
    }else{e.x+=e.kx*dt;e.y+=e.ky*dt;}
    e.kx*=decay;e.ky*=decay;
    if(!e.boss){query(e.x,e.y,e.r,o=>{if(o===e)return;const sx=e.x-o.x,sy=e.y-o.y,rr=(e.r+o.r)*.8,d2=sx*sx+sy*sy;
      if(d2<rr*rr&&d2>.01){const dd=Math.sqrt(d2),push=(rr-dd)*.22;e.x+=sx/dd*push;e.y+=sy/dd*push;}});
      voreja(e,peus(e),ux,uy,pas);}
    if(!e.sota&&d<e.r*.85+p.r){const env=e.boss&&e.charge&&e.charge.phase==='go'?1.5:1;hurtPlayer(e.dmg*env,e.cop&&e.cop*env);}
  }
}
function hitEnemy(e,base,o){
  if(e.dead||e.sota)return;const p=G.p;let d=base*p.dmg;const crit=Math.random()<p.crit;if(crit)d*=2;if(e.beh==='armor'&&!e.boss)d*=.5;
  if(e.minHp>0&&e.hp-d<e.minHp){d=Math.max(0,e.hp-e.minHp);if(d<=0){e.flash=.07;return;}} // capoll, cuirassa o miasma (js/prejudicis.js)
  e.hp-=d;e.flash=.07;G.dealt+=d;
  if(o&&o.kb&&(o.kx||o.ky)&&!e.boss){const l=Math.hypot(o.kx,o.ky)||1,k=o.kb*(e.elite?.35:1);e.kx+=o.kx/l*k;e.ky+=o.ky/l*k;}
  const lim=o&&o.quiet?18:45;
  if(G.floaters.length<lim||crit)addFloater(e.x+rand(-10,10),e.y-e.r*.6,fmt(Math.max(1,d)),crit?'#8a6200':'#1a1d2e',crit?19:14,.6);
  sfx('hit');
  if(e.hp<=0)killEnemy(e);
}
// Errors corregits: n'hi ha un cada vegada que una paraula errònia de la llista es corregeix (criteri de Claude, 23-12-2026:
// l'autor va demanar «la manera més objectiva»). No en són ni les lletres soltes, com la «b» i la «v», ni els caps.
function corregeix(w){G.kills++;G.disc.add(w);}
function killEnemy(e){
  if(e.dead)return;e.dead=true;
  if(!G.ultFx)G.ult=Math.min(100,G.ult+(e.elite?6:.7)*G.p.ultGain);
  G.tintaAcc+=.25*chMul()*otMul();
  if(G.deadFx.length<70){const ba=e.boss&&bossArt(e);G.deadFx.push(!ba&&SALA[e.bk]&&SALA[e.bk].figura?{s:enemySprite(e,false),fig:e,x:e.x,y:e.y,t:0,dur:.6,dead:false}:ba?{s:bossDeadSprite(e,ba),x:e.x,y:e.y,t:0,dur:.6,dead:false}:{s:enemySprite(e,false),x:e.x,y:e.y,t:0,dur:.35,dead:false});}
  const col=e.boss?(e.col||BOSSK[e.bk].col):ETYPES[e.type].color;
  for(let i=0;i<(e.boss?40:5);i++)addPart(e.x,e.y,col);
  if(e.boss){bossDown(e);return;}
  const corr=CORR[e.word];
  if(corr){const fresh=!G.disc.has(e.word)&&!save.gloss.includes(e.word);corregeix(e.word);
    if(fresh||G.floaters.length<30)addFloater(e.x,e.y-e.r-10,(fresh?'nou! ':'')+'→ '+corr,'#1d7a46',fresh?20:16,fresh?1.6:1,true);}
  if(e.beh==='split')for(const w of ['b','v'])if(G.enemies.length<enCap()+10)spawnEnemy('mini',{x:e.x+rand(-24,24),y:e.y+rand(-24,24),word:w});
  const x2=G.ultFx&&G.ultFx.k==='fabra'?2:1; // cop mestre de Fabra
  if(e.elite){const c={x:e.x,y:e.y,dead:false};pushOut(c,24);G.chests.push(c);dropGem(e.x,e.y,e.xp*x2,true,true);}
  else if(Math.random()<G.dropMul)dropGem(e.x,e.y,e.xp*x2,e.xp>=3);
}
// max: part de la vida màxima que aquest cop pot treure, si és menys que el topall general.
function hurtPlayer(dmg,max){
  const p=G.p;if(p.inv>0||p.hp<=0)return;
  if(Math.random()<Math.min(CAP.evade,p.evade)){p.inv=.3;addFloater(p.x,p.y-p.r-8,'esquivat!','#1f3fbf',15,.7,true);return;}
  const d=Math.max(1,Math.min(dmg-p.armor,p.maxHp*(max||COP_MAX)));p.hp-=d;p.inv=.6;p.hurtT=.3;p.hpShow=2.5;G.shake=Math.min(12,G.shake+6);sfx('hurt');
  addFloater(p.x,p.y-p.r-8,'-'+fmt(Math.max(1,d)),'#d8312b',16,.7);
}

// ----- projectils i zones -----
function addProj(kind,a,speed,dmg,pierce,life,r,extra){
  if(G.projs.length>=MAX_PROJ)return;
  const o={kind,x:G.p.x,y:G.p.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,dmg,pierce,life,r:r*Math.sqrt(areaOf()),hits:[],rot:a,bounces:0,dead:false};
  if(extra)Object.assign(o,extra);G.projs.push(o);
}
const BOUNCY={book:1,accent:1,dove:1};
function updateProjs(dt){
  const p=G.p;
  for(const pr of G.projs){
    if(pr.dead)continue;pr.life-=dt;if(pr.life<=0){pr.dead=true;continue;}
    if(pr.kind==='dove'){
      pr.retarget-=dt;pr.flap+=dt*14;
      if(!pr.target||pr.target.dead||pr.retarget<=0){pr.target=nearestEnemies(pr.x,pr.y,1,650,pr.hits)[0]||null;pr.retarget=.25;}
      if(pr.target){const want=Math.atan2(pr.target.y-pr.y,pr.target.x-pr.x);let cur=Math.atan2(pr.vy,pr.vx),df=want-cur;while(df>Math.PI)df-=TAU;while(df<-Math.PI)df+=TAU;
        cur+=clamp(df,-7*dt,7*dt);const sp=Math.hypot(pr.vx,pr.vy);pr.vx=Math.cos(cur)*sp;pr.vy=Math.sin(cur)*sp;}
    }else if(pr.kind==='boom'){
      pr.spin+=dt*14;
      if(!pr.back){pr.tOut-=dt;if(pr.tOut<=0){pr.back=true;pr.hits=[];}}
      else{const dx=p.x-pr.x,dy=p.y-pr.y,d=Math.hypot(dx,dy)||1;if(d<p.r+12){pr.dead=true;continue;}pr.vx=dx/d*640;pr.vy=dy/d*640;}
    }else if(pr.kind==='book')pr.rot+=dt*9;
    pr.x+=pr.vx*dt;pr.y+=pr.vy*dt;
    query(pr.x,pr.y,pr.r,e=>{
      if(pr.dead)return true;if(pr.hits.includes(e.id))return;
      const dx=e.x-pr.x,dy=e.y-pr.y,rr=e.r+pr.r;
      if(dx*dx+dy*dy<rr*rr){pr.hits.push(e.id);if(pr.cop){if(!e.boss)killEnemy(e);}else hitEnemy(e,pr.dmg,{kx:pr.vx,ky:pr.vy,kb:70});if(pr.kind==='dove')pr.target=null;
        if(pr.pierce--<=0){
          if(BOUNCY[pr.kind]&&pr.bounces<G.p.bounce){const nx=nearestEnemies(pr.x,pr.y,1,320,pr.hits)[0];
            if(nx){pr.bounces++;pr.pierce=0;const sp=Math.hypot(pr.vx,pr.vy),a=Math.atan2(nx.y-pr.y,nx.x-pr.x);pr.vx=Math.cos(a)*sp;pr.vy=Math.sin(a)*sp;pr.life=Math.max(pr.life,.8);return true;}}
          pr.dead=true;return true;}}
    });
  }
}
function updateEProjs(dt){
  const p=G.p;
  for(const b of G.eprojs){if(b.dead)continue;b.life-=dt;if(b.life<=0){b.dead=true;continue;}b.x+=b.vx*dt;b.y+=b.vy*dt;
    const dx=b.x-p.x,dy=b.y-p.y,rr=b.r+p.r*.8;if(dx*dx+dy*dy<rr*rr&&p.inv<=0){const v=p.hp;hurtPlayer(b.dmg,b.cap);b.dead=true;if(b.infecta&&p.hp<v)infecta();}}
}
function updateZones(dt){
  for(const z of G.zones){if(z.dead)continue;z.life-=dt;if(z.life<=0){z.dead=true;continue;}if(z.cop)continue;z.tick-=dt;
    if(z.tick<=0){z.tick=.3;query(z.x,z.y,z.r,e=>{const dx=e.x-z.x,dy=e.y-z.y,rr=z.r+e.r*.4;if(dx*dx+dy*dy<rr*rr)hitEnemy(e,z.dmg,{quiet:true});});}}
}

// ----- lletres i paraula objectiu -----
function dropGem(x,y,v,big){
  if(G.gems.length>=MAX_GEMS){const g=G.gems[Math.floor(Math.random()*G.gems.length)];if(g&&!g.dead){g.v+=v;g.big=true;return;}}
  const need=G.word[G.wi];const ch=(need&&Math.random()<.3)?need:pick(ALPHA);
  G.gems.push({x,y,v,ch,big:!!big,dead:false,pull:false,sp:0});
}
function updateGems(dt){
  const p=G.p,mag=p.magnetBase*p.magnetMul;
  for(const g of G.gems){if(g.dead)continue;const dx=p.x-g.x,dy=p.y-g.y,d=Math.hypot(dx,dy)||1;
    if(g.pull||d<mag){g.pull=true;g.sp=Math.min(1100,(g.sp||140)+1500*dt);const step=Math.min(d,g.sp*dt);g.x+=dx/d*step;g.y+=dy/d*step;}
    if(d<p.r+12){g.dead=true;collectGem(g);}}
}
function collectGem(g){
  sfx('pick');addXP(g.v);
  if(g.ch===G.word[G.wi]){G.wi++;addFloater(G.p.x,G.p.y-30,g.ch,'#8a6200',22,.7);if(G.wi>=G.word.length)wordComplete();}
}
function wordComplete(){
  const w=G.word;G.wordsDone++;const p=G.p;p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.25);G.ult=Math.min(100,G.ult+20);G.tintaAcc+=8*chMul();
  banner('Paraula completa!',w+' · +2 vitalitat','#8a6200',2.2);sfx('word');changeVit(2);
  for(let i=0;i<24;i++)addPart(p.x,p.y,'#ffe14d');
  let n=pick(TARGETS),guard=0;while(n===w&&guard++<10)n=pick(TARGETS);G.word=n;G.wi=0;
  addXP(G.xpNeed*.35/xpFactor());
}
function xpFactor(){return G.p.xpMul*(vitState()==='viva'?1.15:1)*otMul();}
function addXP(v){G.xp+=v*xpFactor();while(G.xp>=G.xpNeed){G.xp-=G.xpNeed;G.level++;G.xpNeed=xpNeed(G.level);G.pending++;G.tintaAcc+=2;}}

// ----- cofres -----
function rollRarity(min){
  const L=G.p.luck+(vitState()==='viva'?.6:0);const ws=[60,25*(1+L),11*(1+L*1.5),4*(1+L*2)];let s=0;for(let i=min;i<4;i++)s+=ws[i];let r=Math.random()*s;
  for(let i=min;i<4;i++){r-=ws[i];if(r<=0)return i;}return 3;
}
const tomeMax=T=>T.max||TOME_MAX;
function applyTome(T,v,ri){T.ap(G.p,v);G.tomes[T.id]=(G.tomes[T.id]||0)+1;G.tomeLog.push({id:T.id,v,ri});}
function availableTomes(){return TOMES.filter(t=>(G.tomes[t.id]||0)<tomeMax(t));}
function removeTome(id){
  let i=-1;for(let k=G.tomeLog.length-1;k>=0;k--)if(G.tomeLog[k].id===id){i=k;break;}if(i<0)return false;
  const e=G.tomeLog.splice(i,1)[0];TOMES.find(t=>t.id===id).ap(G.p,-e.v);
  G.tomes[id]--;if(G.tomes[id]<=0)delete G.tomes[id];
  const p=G.p;p.hp=Math.max(1,Math.min(p.hp,p.maxHp));return true;
}
const upgradable=()=>G.weapons.filter(w=>w.lvl<WEAPON_MAX);
// Cartes de recompensa quan armes i toms ja són al màxim
const FILLERS=[
  {id:'cura',name:'Repòs a la biblioteca',desc:()=>'Recuperes un 30% de la vida',ap:()=>{const p=G.p;p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.3);}},
  {id:'tinta',name:'Gota de tinta',desc:()=>`+${fmt(15*chMul())} de tinta en acabar la partida`,ap:()=>{G.tintaFlat+=Math.round(15*chMul());}},
  {id:'vit',name:'Lectura en veu alta',desc:()=>'+5 de vitalitat de la llengua',ap:()=>{changeVit(5);}}
];
function randomFiller(){const F=pick(FILLERS);F.ap();return F;}
function fillOut(out){const ids=FILLERS.map(f=>f.id).sort(()=>Math.random()-.5);while(out.length<3&&ids.length)out.push({kind:'fill',id:ids.pop()});return out;}
function updateChests(){
  const p=G.p;
  for(const c of G.chests){if(c.dead)continue;const dx=c.x-p.x,dy=c.y-p.y;if(dx*dx+dy*dy<(p.r+22)*(p.r+22)){c.dead=true;openChest();}}
}
function openChest(){
  sfx('chest');
  const ups=upgradable(),av=availableTomes();
  if(ups.length&&(Math.random()<.4||!av.length)){const w=pick(ups);w.lvl++;banner('Cofre de manuscrits',WEAPONS[w.id].name+' puja a Nv. '+w.lvl+(w.lvl>=WEAPON_MAX?' (màxim)':''),'#8a6200',2.4);return;}
  if(!av.length){const F=randomFiller();banner('Cofre de manuscrits',F.name+': '+F.desc(),'#1d7a46',2.4);return;}
  const T=pick(av);const ri=T.fixed?1:rollRarity(1);const v=T.fixed?1:T.base*RARITIES[ri].m;
  applyTome(T,v,ri);banner('Cofre de manuscrits',`${T.name} (${RARITIES[ri].name}): ${tomeDesc(T,v)}`,RARITIES[ri].c,2.6);
}

// ----- objectes del mapa -----
const tomeTypes=()=>Object.keys(G.tomes).filter(id=>G.tomes[id]>0).length;
const folletOk=()=>tomeTypes()>=3&&G.maxW<MAX_SLOTS;
function pickObjKind(){
  const ks=OBJ_KEYS.filter(k=>OBJS[k].w>0&&!(OBJS[k].good===false&&(G.dealN[k]||0)>=DEAL_MAX)&&!(k==='follet'&&(!folletOk()||G.objs.some(o=>o.kind==='follet'))));
  let s=0;for(const k of ks)s+=OBJS[k].w;let r=Math.random()*s;for(const k of ks){r-=OBJS[k].w;if(r<=0)return k;}return 'dicc';
}
function spawnObject(){
  const kind=pickObjKind();const a=rand(0,TAU),d=rand(420,780);
  const o={kind,x:G.p.x+Math.cos(a)*d,y:G.p.y+Math.sin(a)*d,ph:rand(0,TAU),prog:0,word:pick(CORR_KEYS),dead:false};pushOut(o,44);G.objs.push(o);
}
function updateObjects(dt){
  const p=G.p;
  if(!G.arena&&G.ct>=G.nextObj){G.nextObj=G.ct+16/(1+p.fortune);if(G.objs.length<6)spawnObject();}
  for(const o of G.objs){
    if(state!=='playing')return; // un altre objecte ja ha obert una pantalla: la resta espera
    if(o.dead)continue;const dx=o.x-p.x,dy=o.y-p.y,d=Math.hypot(dx,dy);
    if(d>2600){o.dead=true;continue;}
    if(o.kind==='ateneu'){
      const inside=d<88;o.prog=clamp(o.prog+(inside?dt:-dt*.5),0,5);
      if(o.prog>=5){o.dead=true;ateneuReward();}
      continue;
    }
    if(o.kind==='follet'){
      if(o.cool>0){o.cool-=dt;continue;}
      if(d<p.r+26){if(folletOk()){openFollet(o);return;}o.cool=2.5;addFloater(o.x,o.y-52,G.maxW>=MAX_SLOTS?'Ja no et puc donar més espais!':'Porta-me 3 toms diferents!','#9c6b00',16,1.8,true);}
      continue;
    }
    if(o.kind==='armanova'){if(d<p.r+26){o.dead=true;takeFolletWeapon(o);}continue;}
    if(d<p.r+26){
      if(OBJS[o.kind].good){o.dead=true;applyGood(o);}
      else{openBadChoice(o);return;}
    }
  }
}
function ateneuReward(){
  const p=G.p;G.goodTaken++;p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.3);
  changeVit(OBJS.ateneu.vit);sfx('good');const ups=upgradable();
  if(ups.length){const w=pick(ups);w.lvl++;banner('Ateneu popular','La gent s\'hi aplega: '+WEAPONS[w.id].name+' puja a Nv. '+w.lvl,'#1d7a46',2.8);}
  else{const F=randomFiller();banner('Ateneu popular',F.name+': '+F.desc(),'#1d7a46',2.8);}
}
function applyGood(o){
  const p=G.p,O=OBJS[o.kind];G.goodTaken++;sfx('good');
  switch(o.kind){
    case 'dicc':changeVit(O.vit);openPick('dict');return;
    case 'rosa':for(const g of G.gems)g.pull=true;p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.2);banner('Rosa i llibre','Totes les lletres venen cap a tu','#1d7a46',2.2);break;
    case 'mestre':{let txt;
      const dup=G.tomeLog.filter(e=>{const T=TOMES.find(t=>t.id===e.id);return !T.fixed&&G.tomes[e.id]<tomeMax(T);});const fresh=availableTomes().filter(t=>!t.fixed);
      if(dup.length){const e=pick(dup);const T=TOMES.find(t=>t.id===e.id);applyTome(T,e.v,e.ri);txt=`Duplica ${T.name}: ${tomeDesc(T,e.v)}`;}
      else if(fresh.length){const T=pick(fresh);const v=T.base*RARITIES[1].m;applyTome(T,v,1);txt=`Et regala ${T.name}: ${tomeDesc(T,v)}`;}
      else{const F=randomFiller();txt=F.name+': '+F.desc();}
      banner("Mestre d'escola",txt,'#1d7a46',2.8);break;}
    case 'retol':{const c=CORR[o.word];corregeix(o.word);addXP(G.xpNeed*.25/xpFactor());
      addFloater(o.x,o.y-40,o.word+' → '+c,'#1d7a46',20,1.8,true);banner('Rètol corregit',`On deia «${o.word}» ara diu «${c}»`,'#1d7a46',2.6);break;}
    case 'font':p.hp=p.maxHp;banner('Font del Canigó','Vida plena','#1d7a46',2);break;
  }
  changeVit(O.vit);
}
function openBadChoice(o){
  const O=OBJS[o.kind];const nv=clamp(G.vit+O.vit,0,100);
  G.choice={
    title:O.name,
    text:o.kind==='publi'?`Un cartell gegant diu «${o.word}». Si el deixes estar, et paguen. Si el corregeixes, hi posarà «${CORR[o.word]}».`:'Aquest objecte et dona poder a canvi de malmetre la llengua.',
    fx:`<div class="fx"><div class="g">Guanyes: ${esc(O.desc)}</div><div class="b">Preu: ${esc(O.cost)}</div><div class="b">Vitalitat: ${Math.round(G.vit)} → ${Math.round(nv)}</div></div>`,
    a:{label:'1 · Accepta el tracte',cls:'evil',fn:()=>{o.dead=true;applyBad(o);}},
    b:{label:'2 · Rebutja i corregeix (+3)',cls:'ok',fn:()=>{o.dead=true;G.rejected++;changeVit(3);sfx('good');if(o.kind==='publi')corregeix(o.word);banner('Rebutjat','La llengua t\'ho agraeix','#1d7a46',1.8);}}
  };
  openChoice();
}
function applyBad(o){
  const p=G.p,O=OBJS[o.kind];G.deals.push(O.name);G.dealN[o.kind]=(G.dealN[o.kind]||0)+1;sfx('evil');
  switch(o.kind){
    case 'traductor':p.dmg+=.35;G.dropMul*=.8;break;
    case 'calcs':{const av=availableTomes().filter(t=>!t.fixed);G.enemySpeed*=1.15;
      if(av.length){const T=pick(av);const v=T.base*RARITIES[3].m;applyTome(T,v,3);addFloater(p.x,p.y-70,T.name+' llegendari','#8a6200',18,1.8,true);}
      else{G.tintaFlat+=Math.round(40*chMul());addFloater(p.x,p.y-70,'Toms plens: +'+fmt(40*chMul())+' tinta','#8a6200',18,1.8,true);}break;}
    case 'publi':G.tintaFlat+=Math.round(30*chMul());addFloater(p.x,p.y-70,'+'+fmt(30*chMul())+' tinta','#8a6200',18,1.6,true);break;
    case 'altaveu':p.extraProj+=1;G.anglBoost+=1;break;
    case 'pacte':p.hp=p.maxHp;for(let i=0;i<3;i++){G.level++;G.xpNeed=xpNeed(G.level);G.pending++;}G.xp=0;break;
  }
  banner(O.name,O.desc+' · '+O.cost,'#5b2a6e',2.6);
  changeVit(O.vit);
}

// ----- Pacte amb el Follet -----
function openFollet(o){
  G.follet={o,sel:[]};set({state:'choice'});G.lvOpen=performance.now();renderFollet();showScreen('sFollet');setHud(false);
}
function renderFollet(){
  const f=G.follet;const ids=Object.keys(G.tomes).filter(id=>G.tomes[id]>0);
  $('fList').innerHTML=ids.map(id=>{const T=TOMES.find(t=>t.id===id);const on=f.sel.includes(id);
    return `<button class="btn tg${on?' on':''}" data-tg="${id}" aria-pressed="${on}">${esc(T.name)} <span class="small">×${G.tomes[id]}</span></button>`;}).join('');
  $('fCount').textContent=`Triats: ${f.sel.length} de 3 · Espais d'arma: ${G.maxW} → ${G.maxW+1}`;
  $('fYes').disabled=f.sel.length!==3;
}
function toggleFollet(id){const f=G.follet;if(!f)return;const i=f.sel.indexOf(id);if(i>=0)f.sel.splice(i,1);else if(f.sel.length<3)f.sel.push(id);renderFollet();}
function closeFollet(accept){
  const f=G.follet;if(!f||performance.now()-G.lvOpen<250)return;G.follet=null;
  if(accept&&f.sel.length===3){
    for(const id of f.sel)removeTome(id);G.maxW++;f.o.dead=true;G.deals.push('Pacte amb el Follet');
    const free=Object.keys(WEAPONS).filter(id=>!G.weapons.some(w=>w.id===id));const a=rand(0,TAU);
    const o={kind:'armanova',wid:pick(free),x:G.p.x+Math.cos(a)*170,y:G.p.y+Math.sin(a)*170,ph:0,prog:0,word:'',dead:false};pushOut(o,44);G.objs.push(o);
    sfx('portal');banner('Pacte segellat',`Ara tens ${G.maxW} espais d'arma. Recull l'arma que t'ha deixat el Follet`,'#9c6b00',3);
  }else f.o.cool=3;
  backToPlay();
}
function takeFolletWeapon(o){
  let id=o.wid;const free=Object.keys(WEAPONS).filter(k=>!G.weapons.some(w=>w.id===k));if(!free.includes(id))id=free.length?pick(free):null;
  if(id&&G.weapons.length<G.maxW){addWeapon(id);sfx('chest');banner('Arma del Follet',WEAPONS[id].name+' · '+WEAPONS[id].desc,'#9c6b00',2.8);return;}
  const ups=upgradable();if(ups.length){const w=pick(ups);w.lvl++;banner('Arma del Follet',WEAPONS[w.id].name+' puja a Nv. '+w.lvl,'#9c6b00',2.4);return;}
  const F=randomFiller();banner('Arma del Follet',F.name+': '+F.desc(),'#9c6b00',2.4);
}

// ----- portal i capítols -----
function updatePortal(){
  const P=G.portal;if(!P)return;const p=G.p;const d=Math.hypot(P.x-p.x,P.y-p.y);
  if(G.portalBlock){if(d>P.r+p.r+80)G.portalBlock=false;return;}
  if(d<P.r+p.r*.5){
    G.portalBlock=true;const ot=overtime();
    G.choice={title:'Portal a la sala del prejudici',text:"Abans del capítol "+roman(P.ch)+" (" +chapterInfo(P.ch).name+") t'espera un prejudici lingüístic en una sala tancada. Com més de pressa el vencis, més tinta guanyaràs: 1000 fins a 1:00, 300 fins a 2:00 i 100 si triges més. Conserves el nivell, les armes, els toms i la vitalitat.",
      fx:`<div class="fx">${ot>0?`<div class="b">Ara ets en temps afegit: experiència i tinta ×${fmt1(otMul())}, però els enemics creixen sense aturador.</div>`:`<div>Queden ${fmtTime(CH_TIME-G.ct)} de capítol. Si et quedes, quan s'acabi el temps començarà el temps afegit.</div>`}</div>`,
      a:{label:"2 · Queda't",cls:'',fn:()=>{}},
      b:{label:'1 · Entra a la sala',cls:'go',fn:enterArena},swap:true};
    openChoice();
  }
}
// Buida el camp de joc (entre el capítol i la sala, i entre la sala i el capítol següent).
function clearField(){G.enemies=[];G.eprojs=[];G.projs=[];G.gems=[];G.zones=[];G.chests=[];G.objs=[];G.roots=[];G.gusts=[];G.bolts=[];G.deadFx=[];G.slashes=[];G.hazards=[];}
function gemsLeft(){let v=0;for(const g of G.gems)if(!g.dead)v+=g.v;return v;}
// ----- sala del prejudici -----
const ARENA_TYPES=Object.keys(ETYPES).filter(k=>ETYPES[k].w>0);
function enterArena(){
  const p=G.p,xpLeft=gemsLeft();
  // Vida del cap (decisió de Claude, pendent de revisió): el dany per segon que el jugador va fer al gran cap, × 60 s.
  // Al capítol I, × 130: a la sala totes les armes van contra un sol cap i el dany és més del doble (mesurat amb el jugador simulat,
  // 25-12-2026). Així, vèncer-lo en menys d'un minut demana jugar bé.
  const ff=G.finalFight,base=700*BOSS_MULT[2]*hpScale();
  // Capítols II i III (talp i rata, 26-12-2026): × 85 i × 68, també mesurat.
  const [vs,v0,v1]=[[130,1.4,7],[85,.85,3.5],[68,.7,2.9]][G.chapter-1]||[60,.6,2.5],hp=ff?clamp(ff.hp/ff.t*vs,ff.hp*v0,ff.hp*v1):base;
  const P=prejDe(G.chapter),pi=PREJUDICIS.indexOf(P),kind=P.cap||'prej';
  clearField();G.portal=null;G.portalBlock=false;G.groups={};G.ultFx=null;G.follet=null;
  p.x=0;p.y=200;p.hp=Math.min(p.maxHp,p.hp+p.maxHp*.5);p.inv=2;p.atur=p.infec=0;
  G.portals++;syncSave();save.portals++;persist();
  const group=++G.bossGroup;G.groups[group]={name:P.name,max:hp,final:true,kind,col:P.col};
  const e=makeBoss(kind,0,-200,hp,true,group,P.name);
  Object.assign(e,{prej:true,col:P.col,ph:1,t1:2,t2:4,t3:0,t4:6,t5:3});if(SALA[kind])SALA[kind].inicia(e);
  G.ct=0;G.arena={pi,t:0,w:ARENA_W,h:ARENA_H,tier:prejReward(0),flash:0,won:false,reward:0};
  if(xpLeft>0)addXP(xpLeft);
  banner(P.name,P.frase?'«'+P.frase+'»':"Prejudici lingüístic · venç-lo en menys d'un minut i guanyaràs 1000 de tinta",P.col,3.4);sfx('portal');G.shake=10;
}
function arenaLogic(dt){
  const A=G.arena;A.flash=Math.max(0,A.flash-dt);
  const r=prejReward(A.t);if(r!==A.tier){A.tier=r;A.flash=1.5;addFloater(G.p.x,G.p.y-60,'Ara: '+r+' de tinta','#9c6b00',18,1.6,true);}
}
// Parets de la sala: el jugador i els enemics no en surten; els trets s'aturen a la paret.
function arenaWalls(){
  const A=G.arena,hw=A.w/2,hh=A.h/2,p=G.p;
  p.x=clamp(p.x,-hw+p.r,hw-p.r);p.y=clamp(p.y,-hh+p.r,hh-p.r);
  for(const e of G.enemies){if(e.dead)continue;const m=Math.min(e.r,40);e.x=clamp(e.x,-hw+m,hw-m);e.y=clamp(e.y,-hh+m,hh-m);}
  for(const b of G.eprojs)if(!b.dead&&(b.x<-hw||b.x>hw||b.y<-hh||b.y>hh))b.dead=true;
  for(const b of G.projs)if(!b.dead&&(b.x<-hw-100||b.x>hw+100||b.y<-hh-100||b.y>hh+100))b.dead=true;
  for(const g of G.gems){g.x=clamp(g.x,-hw+10,hw-10);g.y=clamp(g.y,-hh+10,hh-10);}
}
// En vèncer el prejudici: la tinta és una xifra fixa i es desa a l'acte (decisió de l'autor).
function arenaWin(){
  const A=G.arena;if(!A||A.won)return;A.won=true;
  const r=prejReward(A.t);A.reward=r;
  syncSave();save.tinta+=r;save.totalTinta+=r;
  const P=PREJUDICIS[A.pi],rec=save.prej[P.id]||{n:0,best:0};rec.n++;rec.best=rec.best>0?Math.min(rec.best,A.t):A.t;save.prej[P.id]=rec;
  persist();
  G.prejTinta+=r;G.prejWins++;G.p.inv=99;G.shake=16;sfx('portal');
  for(const o of G.enemies)if(!o.boss)o.dead=true;for(const b of G.eprojs)b.dead=true;
}
function openPrej(){
  const A=G.arena,P=PREJUDICIS[A.pi];set({state:'choice'});G.lvOpen=performance.now();G.prejOpen=true;
  $('pjTitle').textContent=P.name;$('pjTitle').style.color=P.col;
  $('pjFrase').textContent=P.frase?'«'+P.frase+'»':'';$('pjFrase').hidden=!P.frase;
  $('pjTime').innerHTML=`L'has vençut en <b>${fmtTime(A.t)}</b> · <span class="ink">+${A.reward} de tinta</span> (ja és desada)`;
  const tiers=[['Fins a 1:00',1000],['De 1:01 a 2:00',300],['Més de 2:00',100]];
  $('pjTiers').innerHTML=tiers.map(t=>`<span class="chip${t[1]===A.reward?' g':''}">${t[0]} · ${t[1]}${t[1]===A.reward?' ✓':''}</span>`).join(' ');
  const txt=String(P.text||'').trim();
  $('pjText').innerHTML=txt?txt.split(/\n\s*\n/).map(q=>`<p>${esc(q)}</p>`).join(''):`<p class="small">Explicació pendent de l'autor.</p>`;
  $('pjGo').textContent='Continua al capítol '+roman(G.chapter+1);
  showScreen('sPrej');setHud(false);const q=$('sPrej').querySelector('.panel');if(q)q.scrollTop=0; // l'explicació, sempre des de dalt
}
function prejContinue(){
  if(state!=='choice'||!G||!G.prejOpen||performance.now()-G.lvOpen<250)return;
  G.prejOpen=false;nextChapter();backToPlay();
}
function nextChapter(){
  const p=G.p;
  const xpLeft=gemsLeft();
  G.chapter++;G.ct=0;G.arena=null;G.enemies=[];G.eprojs=[];G.projs=[];G.gems=[];G.zones=[];G.chests=[];G.objs=[];G.roots=[];G.gusts=[];G.bolts=[];G.deadFx=[];G.slashes=[];G.hazards=[];
  G.portal=null;G.portalBlock=false;G.bossIdx=0;G.bossOfIdx=[];G.bossWarned=false;G.groups={};G.finalDown=false;G.otAnnounced=false;G.spawnAcc=0;G.nextElite=45;G.nextObj=8;G.ultFx=null;G.finalFight=null;
  p.x=0;p.y=0;p.inv=2;p.atur=p.infec=0;
  if(xpLeft>0)addXP(xpLeft);
  banner('Capítol '+roman(G.chapter),chapterInfo(G.chapter).name,'#1f3fbf',3.2);sfx('portal');
  netFita();
}

// ----- efectes -----
function addPart(x,y,c){if(G.parts.length>=MAX_PART)return;const a=rand(0,TAU),s=rand(60,220);G.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rand(.3,.6),max:.6,c,s:rand(2,5),dead:false});}
function addFloater(x,y,text,c,size,life,bold){G.floaters.push({x,y,text,c,size,life,max:life,bold:!!bold,dead:false});}
function banner(title,sub,color,dur){G.banner={title,sub,color,t:0,dur};}
function updateFx(dt){
  for(const q of G.parts){q.life-=dt;if(q.life<=0){q.dead=true;continue;}q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.92;q.vy*=.92;}
  for(const f of G.floaters){f.life-=dt;if(f.life<=0){f.dead=true;continue;}f.y-=40*dt;}
  for(const k of ['slashes','deadFx','gusts','roots','bolts'])for(const s of G[k]){s.t+=dt;if(s.t>=s.dur)s.dead=true;}
  if(G.banner){G.banner.t+=dt;if(G.banner.t>=G.banner.dur)G.banner=null;}
  G.shake=Math.max(0,G.shake-dt*30);
}
function compact(a){let j=0;for(let i=0;i<a.length;i++){const o=a[i];if(!o.dead)a[j++]=o;}a.length=j;}
const ARRS=['enemies','projs','eprojs','gems','zones','chests','parts','floaters','slashes','deadFx','gusts','roots','bolts','objs','hazards'];
function cleanup(){for(const k of ARRS)compact(G[k]);}

// ----- bucle de joc -----
const keys=new Set();let wantDash=false,wantUlt=false;
const joy={active:false,id:null,ox:0,oy:0,dx:0,dy:0};
function update(dt){
  G.t+=dt;if(G.arena)G.arena.t+=dt;else G.ct+=dt;const p=G.p;
  G.tintaAcc+=dt*.12*chMul()*otMul();
  let mx=0,my=0;
  if(keys.has('KeyA')||keys.has('ArrowLeft'))mx-=1;if(keys.has('KeyD')||keys.has('ArrowRight'))mx+=1;
  if(keys.has('KeyW')||keys.has('ArrowUp'))my-=1;if(keys.has('KeyS')||keys.has('ArrowDown'))my+=1;
  if(joy.active){mx+=joy.dx;my+=joy.dy;}
  const ml=Math.hypot(mx,my);if(ml>1){mx/=ml;my/=ml;}
  if(p.atur>0){if(p.atur>1)set({wantDash:false});[mx,my]=trontolla(mx,my,dt);} // ona sonora del talp
  if(p.infec>0)infeccio(dt); // virus de la rata
  p.moving=ml>.08&&(mx!==0||my!==0);if(p.moving)p.face=Math.atan2(my,mx);
  p.dashCd=Math.max(0,p.dashCd-dt);
  if(wantDash){set({wantDash:false});if(p.dashCd<=0){const a=p.moving?Math.atan2(my,mx):p.face;p.dashDx=Math.cos(a);p.dashDy=Math.sin(a);p.dashT=.18;p.dashCd=DASH_CD;p.inv=Math.max(p.inv,.25);sfx('dash');}}
  const sp=playerSpeed(),spc=sp*alentit(); // spc: caminant; les teranyines de l'aranya no alenteixen l'esquivada
  if(p.dashT>0){p.dashT-=dt;mou(p,p.dashDx*sp*3.4*dt,p.dashDy*sp*3.4*dt);addPart(p.x,p.y,'#1f3fbf');}
  else mou(p,mx*spc*dt,my*spc*dt);
  p.inv=Math.max(0,p.inv-dt);p.hurtT=Math.max(0,(p.hurtT||0)-dt);p.hpShow=Math.max(0,(p.hpShow||0)-dt);p.ultPose=Math.max(0,(p.ultPose||0)-dt);if(mx<-.1)p.flip=true;else if(mx>.1)p.flip=false;
  const regen=p.regen+(vitState()==='viva'?.5:0);
  if(regen>0)p.hp=Math.min(p.maxHp,p.hp+regen*dt);
  if(wantUlt){set({wantUlt:false});tryUlt();}
  const quiet=tempsAturat(); // cop mestre de Víctor Català: enemics, caps i trets s'aturen
  buildGrid();if(G.arena)arenaLogic(dt);else if(!quiet)spawnLogic(dt);
  if(quiet)for(const e of G.enemies)e.flash=Math.max(0,e.flash-dt);else updateEnemies(dt);
  if(G.arena)arenaWalls();
  for(const w of G.weapons)WEAPONS[w.id].update(w,dt);
  updateProjs(dt);if(!quiet)updateEProjs(dt);updateZones(dt);if(!quiet)updateHazards(dt);updateGems(dt);updateChests();updateUlt(dt);updateFx(dt);
  if(p.hp<=0){cleanup();p.hp=0;gameOver(false);return;}
  updateObjects(dt);if(state!=='playing'){cleanup();return;}
  updatePortal();cleanup();if(state!=='playing')return;
  if(G.arena&&G.arena.won){openPrej();return;}
  if(G.pending>0)openLevelUp();
}

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{state,G,DASH_CD,MAX_EPROJ,MAX_HAZ,PERF,enCap,perfTick,overtime,otMul,chMul,vitState,VIT_LABEL,hpScale,dmgScale,newRun,addWeapon,MAXR,
  query,nearestEnemies,spawnEnemy,hitEnemy,killEnemy,hurtPlayer,playerSpeed,addProj,dropGem,rollRarity,tomeMax,applyTome,availableTomes,removeTome,upgradable,FILLERS,
  fillOut,openChest,spawnObject,toggleFollet,closeFollet,ARENA_TYPES,enterArena,arenaWin,prejContinue,nextChapter,addPart,addFloater,banner,keys,
  wantDash,wantUlt,joy,update});
L.link.push(()=>{({backToPlay,gameOver,netFita,openChoice,openLevelUp,openPick,setHud,showScreen}=L);});
L.sync.push(()=>{({H,W,ZOOM,isTouch,lbUsed,save,state,G,wantDash,wantUlt}=L);});
})(window.__lletrabonk);
