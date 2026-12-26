// Lletrabonk · js/main.js · teclat, ratolí i dit, bucle i arrencada
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {set,$,ACC_KEY,BART,BOSS_LOOK,BOSS_SPRITES,CHARS,DET,ETYPES,MART,MR,NET,PERF,PREJUDICIS,PREJ_REWARD,SAVE_KEY,SHOP,TOMES,WART,WEAPONS,applySpaced,
  applyTome,arenaWin,audioInit,choose,closeFollet,cobraTancades,compteLabel,cv,decodeSave,defaultSave,desaTancada,encodeSave,enterArena,gameOver,
  genChoices,joy,keys,loadSess,lv,makeBoss,netFlush,nextChapter,openChest,pauseGame,perfTick,persist,prejContinue,prejReward,removeTome,render,
  renderCompte,renderGloss,renderMenu,renderPrejList,renderQuadern,renderSelect,renderShop,reroll,resize,resolveChoice,resume,sanitize,setHud,sfx,
  shopCost,showScreen,spawnBoss,spawnEnemy,spawnObject,startRun,syncSave,toggleCalm,toggleFollet,toggleSpaced,update}=L;
let {G,isTouch,lbUsed,save,selChar,state,wantDash,wantUlt}=L; // canvien durant la partida

// ================= ESDEVENIMENTS =================
document.addEventListener('click',e=>{
  const t=e.target.closest('button,[data-c]');if(!t)return;audioInit();
  if(t.dataset.go){if(t.dataset.go==='sPrivadesa')$('bPrivBack').dataset.go=t.dataset.back||'sCompte';showScreen(t.dataset.go);return;}
  if(t.dataset.tg){toggleFollet(t.dataset.tg);return;}
  if(t.dataset.buy){e.stopPropagation();syncSave();const c=CHARS.find(x=>x.id===t.dataset.buy);if(c&&!save.unlocked[c.id]&&save.tinta>=c.cost){save.tinta-=c.cost;save.unlocked[c.id]=true;set({selChar:c.id});persist();sfx('buy');renderSelect();}return;}
  if(t.dataset.shop){syncSave();const s=SHOP.find(x=>x.id===t.dataset.shop);const l=lv(s.id),c=shopCost(s,l);if(save.tinta>=c){save.tinta-=c;save.shop[s.id]=l+1;persist();sfx('buy');renderShop();}return;}
  if(t.dataset.c){if(save.unlocked[t.dataset.c]){set({selChar:t.dataset.c});renderSelect();}return;}
  if(t.dataset.i!==undefined){choose(+t.dataset.i);return;}
});
document.addEventListener('keydown',e=>{if(e.target&&e.target.dataset&&e.target.dataset.c&&(e.key==='Enter'||e.key===' ')&&state==='menu'){e.preventDefault();e.target.click();}});
$('bStart').onclick=startRun;
$('bAgain').onclick=()=>{if(!G)return;set({selChar:G.char.id});startRun();};
$('bMute').onclick=()=>{syncSave();save.muted=!save.muted;persist();renderMenu();};
$('bSpace').onclick=toggleSpaced;$('bSpace2').onclick=toggleSpaced;$('bCalm').onclick=toggleCalm;$('bCalm2').onclick=toggleCalm;
$('bMute2').onclick=()=>{syncSave();save.muted=!save.muted;persist();$('bMute2').textContent=save.muted?'So: desactivat':'So: activat';};
$('bPause').onclick=()=>pauseGame();
$('bResume').onclick=()=>resume();
$('bQuit').onclick=()=>{if(state==='paused'){set({state:'playing'});gameOver(true);}};
$('bReroll').onclick=()=>reroll();
$('fYes').onclick=()=>closeFollet(true);
$('fNo').onclick=()=>closeFollet(false);
$('pjGo').onclick=()=>prejContinue();
$('chA').onclick=()=>resolveChoice(0);
$('chB').onclick=()=>resolveChoice(1);
$('bCopy').onclick=()=>{const v=$('exportBox').value;const fail=()=>{$('exportBox').select();$('copyMsg').textContent='Selecciona i copia el text manualment.';};
  try{navigator.clipboard.writeText(v).then(()=>{$('copyMsg').textContent='Copiat.';},fail);}catch(err){fail();}};
$('bImport').onclick=()=>{const v=$('importBox').value;if(!v.trim()){$('importMsg').textContent='Enganxa primer un codi.';return;}
  try{const o=decodeSave(v);if(!o||typeof o!=='object'||Array.isArray(o))throw 0;set({save:sanitize(o)});persist();applySpaced();$('exportBox').value=encodeSave();$('importMsg').textContent='Progrés carregat correctament.';$('importBox').value='';}
  catch(err){$('importMsg').textContent='Aquest codi no és vàlid.';}};
let resetArmed=false;
$('bReset').onclick=()=>{if(!resetArmed){set({resetArmed:true});$('bReset').textContent='Segur? Torna a clicar';return;}
  set({save:defaultSave()});persist();applySpaced();set({resetArmed:false});$('bReset').textContent='Esborra tot el progrés';$('exportBox').value=encodeSave();$('importMsg').textContent='Progrés esborrat.';set({selChar:'fabra'});};
const bindTouch=(id,fn)=>{$(id).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audioInit();fn();});$(id).addEventListener('click',e=>e.preventDefault());};
bindTouch('bUlt',()=>{set({wantUlt:true});});bindTouch('bDash',()=>{set({wantDash:true});});

const GAME_KEYS=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'];
addEventListener('keydown',e=>{
  const c=e.code;
  if(!e.ctrlKey&&!e.metaKey&&!e.altKey)keys.add(c); // en qualsevol estat: en tornar de les cartes, el moviment continua
  if(state==='playing'){
    if(GAME_KEYS.includes(c))e.preventDefault();
    if(!e.repeat){if(c==='Space'||c==='KeyE'||c==='KeyQ')set({wantUlt:true});if(c==='ShiftLeft'||c==='ShiftRight'||c==='KeyK')set({wantDash:true});if(c==='Escape'||c==='KeyP')pauseGame();}
  }else if(state==='levelup'){
    const m={Digit1:0,Digit2:1,Digit3:2,Numpad1:0,Numpad2:1,Numpad3:2}[c];
    if(m!==undefined){e.preventDefault();choose(m);}else if(c==='KeyR'){e.preventDefault();reroll();}
  }else if(state==='choice'&&G&&G.prejOpen){
    if(c==='Enter'||c==='NumpadEnter'||c==='Digit1'||c==='Numpad1'){e.preventDefault();prejContinue();}
  }else if(state==='choice'&&G&&G.follet){
    if(c==='Escape'){e.preventDefault();closeFollet(false);}
  }else if(state==='choice'){
    const m={Digit1:0,Digit2:1,Numpad1:0,Numpad2:1}[c];if(m!==undefined){e.preventDefault();resolveChoice(m);}
  }else if(state==='paused'){if(c==='Escape'||c==='KeyP'){e.preventDefault();resume();}}
});
addEventListener('keyup',e=>{keys.delete(e.code);if(e.key==='Meta')keys.clear();if(state==='playing'&&GAME_KEYS.includes(e.code))e.preventDefault();});
addEventListener('blur',()=>{keys.clear();joy.active=false;if(state==='playing')pauseGame();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(state==='playing')pauseGame();desaTancada(tancant);}});
let tancant=false;// en tancar la pàgina, alguns navegadors avisen primer amb «pagehide» i d'altres amb «visibilitychange»
addEventListener('pagehide',()=>{tancant=true;desaTancada(true);});
addEventListener('pageshow',e=>{tancant=false;if(e.persisted)desaTancada(false);}); // la pàgina ha tornat de la memòria: la partida continua
// Una altra pestanya ha canviat el progrés o la sessió.
addEventListener('storage',e=>{
  if(e.key===SAVE_KEY){if(syncSave()&&state==='menu')for(const [id,f] of [['sMenu',renderMenu],['sSelect',renderSelect],['sShop',renderShop],['sGloss',renderGloss],['sQuadern',renderQuadern],['sPrejList',renderPrejList]])if($(id).classList.contains('on'))f();}
  else if(e.key===ACC_KEY){NET.sess=loadSess();MR.cache={};compteLabel();if($('sCompte').classList.contains('on')&&!NET.busy)renderCompte();}
});
addEventListener('online',()=>netFlush());
cv.addEventListener('pointerdown',e=>{if(state!=='playing'||joy.active)return;audioInit();if(e.pointerType==='touch'&&!isTouch){set({isTouch:true});setHud(true);}joy.active=true;joy.id=e.pointerId;joy.ox=e.clientX;joy.oy=e.clientY;joy.dx=joy.dy=0;try{cv.setPointerCapture(e.pointerId);}catch(err){}});
cv.addEventListener('pointermove',e=>{if(!joy.active||e.pointerId!==joy.id)return;let dx=(e.clientX-joy.ox)/55,dy=(e.clientY-joy.oy)/55;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l;}joy.dx=dx;joy.dy=dy;});
const endJoy=e=>{if(e.pointerId===joy.id){joy.active=false;joy.dx=joy.dy=0;}};
for(const t of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(t,endJoy);
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('resize',resize);

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{resetArmed});
L.sync.push(()=>{({G,isTouch,lbUsed,save,selChar,state,wantDash,wantUlt,resetArmed}=L);});
for(const f of L.link)f();
set({});
delete window.__lletrabonk;
if($('falta'))$('falta').remove();

// ================= BUCLE =================
let last=performance.now();
function loop(ts){
  const frameMs=ts-last;let dt=frameMs/1000;last=ts;if(!(dt>0))dt=0;dt=Math.min(dt,.05);
  const w0=performance.now();
  try{if(DET.canvi){DET.canvi=false;resize();}if(state==='playing'&&G)update(dt);render(dt);perfTick(performance.now()-w0,frameMs);}
  catch(err){console.error(err);}
  requestAnimationFrame(loop);
}
resize();
set({selChar:save.unlocked[save.lastChar]?save.lastChar:'fabra'});
cobraTancades();netFlush();
applySpaced();showScreen(NET.sess?'sMenu':'sInici');// sense sessió, primer la benvinguda (convidat o compte)
requestAnimationFrame(loop);

// Ganxo de proves (inofensiu)
const LB={get state(){return state;},get G(){return G;},NET,netFlush,save:()=>save,start:c=>{set({selChar:c||'fabra'});startRun();},choose,resolveChoice,pause:pauseGame,resume,keys,gameOver,spawnObject,nextChapter,enterArena,arenaWin,PREJUDICIS,PREJ_REWARD,prejReward,spawnEnemy,makeBoss,spawnBoss,genChoices,openChest,applyTome,removeTome,TOMES,WEAPONS,PERF,DET,ETYPES,WART,MART,BOSS_SPRITES,BOSS_LOOK,BART};
// Qualsevol accés al ganxo des de la consola fa que les partides deixin de comptar per a la classificació.
const lbMark=()=>{set({lbUsed:true});if(G)G.tocada=true;};
window.__lb=new Proxy(LB,{get(t,k){lbMark();return t[k];},has(t,k){lbMark();return k in t;},ownKeys(t){lbMark();return Reflect.ownKeys(t);},
  getOwnPropertyDescriptor(t,k){lbMark();return Reflect.getOwnPropertyDescriptor(t,k);},set(t,k,v){lbMark();return Reflect.set(t,k,v);},defineProperty(t,k,d){lbMark();return Reflect.defineProperty(t,k,d);}});
})(window.__lletrabonk);
