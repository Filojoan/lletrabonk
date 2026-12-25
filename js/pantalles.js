// Lletrabonk · js/pantalles.js · cartes, decisions, pausa, final i menús
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {set,$,ART,BEH_INFO,CHARS,CH_TIME,CORR,ETYPES,FILLERS,GLOSS_TOTAL,MAX_CH,PORTRAITS,PREJUDICIS,RARITIES,SHOP,TOMES,VIT_LABEL,WEAPONS,WEAPON_MAX,
  addWeapon,applyTome,audioInit,availableTomes,banner,chapterInfo,encodeSave,esc,fosc,fillOut,fmt,fmt1,fmtTime,hasOwn,joy,keys,lv,newRun,overtime,persist,
  pick,rollRarity,roman,sfx,shopCost,spriteCache,syncSave,tomeCapped,tomeDesc,tomeMax,upgradable,vitState}=L;
let {G,isTouch,save,state}=L; // canvien durant la partida
let resetArmed; // canvien durant la partida
let PEND_KEY,compteLabel,lsGet,lsSet,netFinish,netItem,netStart,readQ,renderClass,renderCompte,renderMenuRank; // d'altres fitxers, disponibles quan tot s'ha carregat

// ================= CARTES =================
function wpick(arr){let s=0;for(const a of arr)s+=a.w;let r=Math.random()*s;for(let i=0;i<arr.length;i++){r-=arr[i].w;if(r<=0)return i;}return arr.length-1;}
function genChoices(){
  const pool=[];
  for(const w of upgradable())pool.push({kind:'up',id:w.id,w:2.5});
  if(G.weapons.length<G.maxW)for(const id in WEAPONS)if(!G.weapons.some(w=>w.id===id))pool.push({kind:'new',id,w:1.2});
  for(const T of availableTomes())pool.push({kind:'tome',id:T.id,w:T.w||1});
  const out=[];
  for(let k=0;k<3&&pool.length;k++){const c=pool.splice(wpick(pool),1)[0];
    if(c.kind==='tome'){const T=TOMES.find(t=>t.id===c.id);c.ri=T.fixed?1:rollRarity(0);c.v=T.fixed?1:T.base*RARITIES[c.ri].m;}
    out.push(c);}
  if(out.length&&!out.some(c=>c.kind!=='tome')){const wp=pool.filter(c=>c.kind!=='tome');if(wp.length)out[out.length-1]=pick(wp);}
  return fillOut(out);
}
function genDict(){
  const pool=availableTomes().slice();const out=[];
  for(let k=0;k<3&&pool.length;k++){const T=pool.splice(Math.floor(Math.random()*pool.length),1)[0];const ri=T.fixed?1:rollRarity(1);out.push({kind:'tome',id:T.id,ri,v:T.fixed?1:T.base*RARITIES[ri].m});}
  return fillOut(out);
}
function openLevelUp(){
  if(state!=='playing')return;G.pickMode='level';set({state:'levelup'});G.choices=genChoices();G.lvOpen=performance.now();
  renderLevel();showScreen('sLevel');setHud(false);sfx('level');
}
function openPick(mode){
  G.pickMode=mode;set({state:'levelup'});G.choices=genDict();G.lvOpen=performance.now();
  renderLevel();showScreen('sLevel');setHud(false);
}
function renderLevel(){
  const dict=G.pickMode==='dict';
  $('lvTitle').textContent=dict?'Diccionari obert':'Nivell '+(G.level-G.pending+1)+'!';
  $('lvCards').innerHTML=G.choices.map((c,i)=>{
    let tag,col,title,body;
    if(c.kind==='fill'){const F=FILLERS.find(f=>f.id===c.id);tag='Recompensa';col='#1d7a46';title=F.name;body=esc(F.desc());}
    else if(c.kind==='tome'){const T=TOMES.find(t=>t.id===c.id),R=RARITIES[c.ri];tag=T.fixed?'Especial':R.name;col=T.fixed?'#1d7a5c':R.c;title=T.name;body=esc(tomeDesc(T,c.v))+` · ${G.tomes[c.id]||0}/${tomeMax(T)}`+(tomeCapped(c.id)?`<br><span class="small"><b>${c.id==='sort'?'El crític ja és al topall: només dona més raresa.':'Ja és al topall: no tindrà cap efecte.'}</b></span>`:'');}
    else{const Wd=WEAPONS[c.id];col=Wd.color;
      if(c.kind==='new'){tag='Arma nova';title=Wd.name;body=esc(Wd.desc)+'<br><span class="small">'+esc(Wd.info(Wd.st(1)))+'</span>';}
      else{const w=G.weapons.find(x=>x.id===c.id);tag='Millora · Nv. '+w.lvl+' → '+(w.lvl+1)+(w.lvl+1>=WEAPON_MAX?' (màxim)':'');title=Wd.name;body=esc(Wd.info(Wd.st(w.lvl+1)));}}
    const ico=c.kind==='fill'?'+':(c.kind==='tome'?'TOM':WEAPONS[c.id].ab);
    return `<button class="card" data-i="${i}" style="border-color:${col}"><div class="row between"><span class="ico" style="background:${col}">${esc(ico)}</span><span class="key">${i+1}</span></div><span class="tag" style="color:${fosc(col)}">${esc(tag)}</span><h3>${esc(title)}</h3><div>${body}</div></button>`;
  }).join('');
  $('bReroll').style.display=dict?'none':'';
  $('bReroll').textContent='Canvia les opcions (R) · '+G.rerolls;$('bReroll').disabled=G.rerolls<=0;
  $('lvInfo').textContent=dict?'Un tom rar o millor, a triar.':(G.pending>1?`Encara tens ${G.pending-1} nivell${G.pending-1>1?'s':''} més per triar.`:'');
}
function choose(i){
  if(state!=='levelup'||performance.now()-G.lvOpen<220)return;const c=G.choices[i];if(!c)return;
  if(c.kind==='new')addWeapon(c.id);
  else if(c.kind==='up'){const w=G.weapons.find(x=>x.id===c.id);if(w&&w.lvl<WEAPON_MAX)w.lvl++;}
  else if(c.kind==='fill'){FILLERS.find(f=>f.id===c.id).ap();}
  else{applyTome(TOMES.find(t=>t.id===c.id),c.v,c.ri);}
  if(G.pickMode==='dict'){G.pickMode='level';backToPlay();return;}
  G.pending--;
  if(G.pending>0){G.choices=genChoices();G.lvOpen=performance.now();renderLevel();sfx('pick');}
  else backToPlay();
}
function reroll(){if(state!=='levelup'||G.pickMode!=='level'||G.rerolls<=0)return;G.rerolls--;G.choices=genChoices();renderLevel();sfx('pick');}
function backToPlay(){hideScreens();set({state:'playing'});setHud(true);blurActive();}

// ================= DECISIONS =================
function openChoice(){
  const c=G.choice;set({state:'choice'});G.lvOpen=performance.now();
  $('chTitle').textContent=c.title;$('chText').textContent=c.text;$('chFx').innerHTML=c.fx;
  const first=c.swap?c.b:c.a,second=c.swap?c.a:c.b;
  $('chA').textContent=first.label;$('chA').className='btn '+first.cls;$('chB').textContent=second.label;$('chB').className='btn '+second.cls;
  showScreen('sChoice');setHud(false);
}
function resolveChoice(which){
  if(state!=='choice'||!G.choice||performance.now()-G.lvOpen<250)return;
  const c=G.choice;const first=c.swap?c.b:c.a,second=c.swap?c.a:c.b;G.choice=null;
  backToPlay();(which===0?first:second).fn();
}

// ================= PAUSA I FINAL =================
function pauseGame(){
  if(state!=='playing')return;set({state:'paused'});setHud(false);
  const ws=`<div class="small">Espais d'arma: ${G.weapons.length} de ${G.maxW}</div>`+G.weapons.map(w=>`<div class="stat"><span>${esc(WEAPONS[w.id].name)}</span><b>Nv. ${w.lvl}/${WEAPON_MAX}</b></div>`).join('');
  const ts=Object.keys(G.tomes).map(id=>{const T=TOMES.find(t=>t.id===id);return `<span class="chip">${esc(T.name)} ${G.tomes[id]}/${tomeMax(T)}</span>`;}).join(' ');
  const dl=G.deals.map(n=>`<span class="chip b">${esc(n)}</span>`).join(' ');
  const p=G.p;
  $('pauseBuild').innerHTML=`<p><b>${esc(G.char.name)}</b> · capítol ${roman(G.chapter)} · ${G.ct>CH_TIME?'temps afegit +'+fmtTime(overtime()):'queden '+fmtTime(CH_TIME-G.ct)} · nivell ${G.level}</p>
   <div class="vit">Vitalitat ${Math.round(G.vit)} <i><b style="left:calc(${G.vit}% - 2px)"></b></i> ${esc(VIT_LABEL[vitState()])}</div>
   <div style="margin-top:10px">${ws}</div>
   <div class="row" style="margin-top:10px">${ts||'<span class="small">Encara no tens cap tom.</span>'}</div>
   ${dl?`<div class="row" style="margin-top:10px"><span class="small">Tractes acceptats:</span> ${dl}</div>`:''}
   <p class="small" style="margin-top:10px">Dany ×${fmt1(p.dmg)} · cadència ×${fmt1(Math.min(p.haste,4))} · àrea ×${fmt1(Math.min(p.area,3))} · crític ${Math.round(Math.min(p.crit,1)*100)}% · evasió ${Math.round(Math.min(p.evade,.6)*100)}% · armadura ${fmt1(p.armor)} · regeneració ${fmt1(p.regen)}/s</p>`;
  $('bMute2').textContent=save.muted?'So: desactivat':'So: activat';
  showScreen('sPause');
}
function resume(){if(state!=='paused')return;backToPlay();}
const QUIPS=['Fins i tot Fabra va necessitar més d\'una edició.','Cap diccionari s\'ha escrit en una sola tarda.','La llengua és viva: torna-hi amb més tinta.','Els errors tornaran. Tu també.','Un bon copista mai no deixa la ploma.'];
const vitFactor=()=>.7+G.vit/100*.8;
const runTinta=()=>Math.floor((G.tintaAcc*vitFactor()+G.tintaFlat)*(1+.08*lv('tinta')));
// ----- partida tancada a mitges -----
// Quan la pàgina s'amaga o es tanca, es desa un resum de la partida a part (mai dins `save`). Si la partida ja no
// continua, la pròxima vegada que s'obre el joc se'n sumen la tinta i les correccions, com si s'hagués abandonat.
// {identificador: {ts, fi (la pàgina s'ha tancat), done (ja cobrada), tinta, kills, t, level, vit, ch, gloss, net}}
const TANC_KEY='lletrabonk_tancada',TANC_VELLA=3600e3,TANC_MAX=48*3600e3;
const readTanc=()=>{const o=lsGet(TANC_KEY);return o&&typeof o==='object'&&!Array.isArray(o)?o:{};};
const writeTanc=o=>lsSet(TANC_KEY,Object.keys(o).length?o:null);
function desaTancada(fi){
  if(!G||state==='menu'||state==='gameover')return;const o=readTanc(),old=o[G.rid],n=G.net;
  if(old&&old.done)return; // ja cobrada des d'una altra pestanya: gameOver en sumarà la diferència
  o[G.rid]={ts:Date.now(),fi:!!fi,done:false,tinta:runTinta(),kills:G.kills,t:G.t,level:G.level,vit:Math.round(G.vit),ch:G.chapter,gloss:[...G.disc],
    net:n&&n.id&&!n.off&&!G.tocada?{id:n.id,nom:n.nom}:null};
  writeTanc(o);
}
function treuTancada(rid){const o=readTanc(),r=o[rid];if(!r)return null;delete o[rid];writeTanc(o);return r.done?{tinta:+r.tinta||0,kills:+r.kills||0,runs:1}:null;}
let tancMsg='';
function cobraTancades(){
  const o=readTanc(),now=Date.now(),num=v=>typeof v==='number'&&isFinite(v)&&v>=0?v:0;let tinta=0,n=0;const q=[];
  for(const id of Object.keys(o)){const r=o[id];
    if(!r||typeof r!=='object'||!(now-r.ts<TANC_MAX)&&r.done){delete o[id];continue;}
    if(r.done||!(r.fi||now-r.ts>TANC_VELLA))continue; // potser encara es juga en una altra pestanya
    if(!n)syncSave();n++;r.done=true;const t=Math.floor(num(r.tinta));tinta+=t;
    save.tinta+=t;save.totalTinta+=t;save.runs++;save.kills+=Math.floor(num(r.kills));save.bestTime=Math.max(save.bestTime,num(r.t));save.bestLevel=Math.max(save.bestLevel,Math.floor(num(r.level)));
    save.bestVit=Math.max(save.bestVit,Math.min(100,num(r.vit)));save.maxChapter=Math.max(save.maxChapter,Math.min(MAX_CH,Math.floor(num(r.ch))));
    if(Array.isArray(r.gloss))for(const w of r.gloss)if(typeof w==='string'&&hasOwn(CORR,w)&&!save.gloss.includes(w))save.gloss.push(w);
    if(r.net&&typeof r.net.id==='string'&&typeof r.net.nom==='string')q.push(netItem(r.net,'acaba_partida',{p_t:num(r.t),p_capitol:Math.floor(num(r.ch)),p_errors:Math.floor(num(r.kills)),p_nivell:Math.floor(num(r.level))},r.ts));
    r.gloss=[];r.net=null;}
  writeTanc(o);if(!n)return;
  persist();if(q.length)lsSet(PEND_KEY,readQ().concat(q).slice(-50));
  set({tancMsg:(n===1?'La partida que vas tancar a mitges s\'ha desat':'Les partides que vas tancar a mitges s\'han desat')+': +'+fmt(tinta)+' de tinta.'});
}
function gameOver(abandon){
  if(state==='gameover'||!G)return;set({state:'gameover'});keys.clear();joy.active=false;
  syncSave();const vf=vitFactor(),earned=runTinta(),newBest=G.t>save.bestTime;
  // si una altra pestanya ja havia cobrat aquesta partida (vegeu cobraTancades), només se'n suma la diferència
  const ja=treuTancada(G.rid)||{tinta:0,kills:0,runs:0};const dif=Math.max(0,earned-ja.tinta);
  save.tinta+=dif;save.totalTinta+=dif;save.runs+=1-ja.runs;save.kills+=Math.max(0,G.kills-ja.kills);save.bestTime=Math.max(save.bestTime,G.t);save.bestLevel=Math.max(save.bestLevel,G.level);save.bestVit=Math.max(save.bestVit,Math.round(G.vit));
  save.maxChapter=Math.max(save.maxChapter,G.chapter);
  const before=save.gloss.length;for(const w of G.disc)if(!save.gloss.includes(w))save.gloss.push(w);const newGloss=save.gloss.length-before;
  persist();set({tancMsg:''});
  {const op=$('overPic');if(PORTRAITS[G.char.id]&&ART[G.char.id]&&ART[G.char.id].por!==false){op.src=PORTRAITS[G.char.id];op.alt='Retrat de '+G.char.name;op.hidden=false;}else op.hidden=true;}
  $('overTitle').textContent=abandon?'Partida abandonada':'T\'han corregit a tu';
  $('overSub').textContent=pick(QUIPS);
  const rows=[['Autor',esc(G.char.name)],['Capítol assolit',roman(G.chapter)+' · '+esc(chapterInfo(G.chapter).name)],['Portals travessats',G.portals],['Temps total',fmtTime(G.t)+(newBest?' · rècord!':'')],['Nivell',G.level],
    ['Errors corregits',fmt(G.kills)],['Caps vençuts',G.bossKills],['Paraules completes',G.wordsDone],['Dany total',fmt(G.dealt)],
    ['Vitalitat final',Math.round(G.vit)+' · '+VIT_LABEL[vitState()]+' · tinta ×'+fmt1(vf)],['Tractes acceptats / rebutjats',G.deals.length+' / '+G.rejected],['Correccions noves al glossari',newGloss],
    ...(G.prejWins>0||G.arena?[['Prejudicis vençuts',G.prejWins+(G.prejTinta?' · +'+G.prejTinta+' de tinta (desada en vèncer-los)':'')+(G.arena&&!G.arena.won?' · la sala no s\'ha superat':'')]]:[]),
    ['Tinta guanyada','<span class="ink">+'+fmt(earned)+'</span>'],['Tinta total',fmt(save.tinta)]];
  $('overStats').innerHTML=rows.map(r=>`<div class="stat"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('');
  setHud(false);showScreen('sOver');netFinish();
}

// ================= PANTALLES =================
const SCREENS=['sInici','sMenu','sSelect','sShop','sGloss','sHelp','sSave','sCredits','sQuadern','sPrejList','sCompte','sClass','sPrivadesa','sLevel','sChoice','sFollet','sPrej','sPause','sOver'];
const MENU_SCREENS=['sInici','sMenu','sSelect','sShop','sGloss','sHelp','sSave','sCredits','sQuadern','sPrejList','sCompte','sClass','sPrivadesa'];
function hideScreens(){for(const s of SCREENS)$(s).classList.remove('on');}
function showScreen(id){
  for(const s of SCREENS)$(s).classList.toggle('on',s===id);
  if(MENU_SCREENS.includes(id)){set({state:'menu'});set({G:null});setHud(false);}
  if(id==='sMenu'){renderMenu();renderMenuRank();}if(id==='sSelect')renderSelect();if(id==='sShop')renderShop();if(id==='sGloss')renderGloss();if(id==='sQuadern')renderQuadern();if(id==='sPrejList')renderPrejList();if(id==='sHelp'||id==='sPause')spacedLabels();if(id==='sCompte')renderCompte();if(id==='sClass')renderClass();
  if(id==='sSave'){$('exportBox').value=encodeSave();$('importMsg').textContent='';$('copyMsg').textContent='';set({resetArmed:false});$('bReset').textContent='Esborra tot el progrés';}
  const f=id==='sInici'?$('inNom'):$(id).querySelector('.btn.go,.card');if(f&&!isTouch&&MENU_SCREENS.includes(id)){try{f.focus({preventScroll:true});}catch(e){}}
}
function setHud(on){$('hudBtns').style.display=on?'block':'none';$('touch').style.display=on&&isTouch?'flex':'none';}
function blurActive(){if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();}
const isNarrow=()=>window.innerWidth<=720;
function prejWon(){return PREJUDICIS.filter(P=>save.prej[P.id]&&save.prej[P.id].n>0).length;}
function renderMenu(){
  const c=CHARS.find(x=>x.id===selChar&&save.unlocked[x.id])||CHARS[0];
  $('menuHero').innerHTML=(PORTRAITS[c.id]?`<img class="por" src="${PORTRAITS[c.id]}" alt="Retrat de ${esc(c.name)}">`:`<div class="pic" style="background:${c.color}">${c.ini}</div>`)+
    `<div><h3>${esc(c.name)}</h3><div class="small">${esc(c.tag)} · ${esc(WEAPONS[c.weapon].name)}</div><button class="btn" data-go="sSelect" style="margin-top:8px">Canvia d'autor</button></div>`;
  const ks=[['Tinta','<span class="ink">'+fmt(save.tinta)+'</span>'],['Rècord','capítol '+roman(save.maxChapter)],['Glossari',save.gloss.length+' / '+GLOSS_TOTAL],[isNarrow()?'Prejudicis':'Prejudicis vençuts',prejWon()+' / '+PREJUDICIS.length]];
  $('menuStats').innerHTML=ks.map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('');
  $('bMute').textContent=save.muted?'So: desactivat':'So: activat';
  $('menuMsg').textContent=tancMsg;compteLabel();
}
function renderQuadern(){
  const rows=[['Tinta disponible','<span class="ink">'+fmt(save.tinta)+'</span>'],['Tinta guanyada en total',fmt(save.totalTinta)],['Capítol més alt',roman(save.maxChapter)+' · '+esc(chapterInfo(save.maxChapter).name)],
    ['Portals travessats',save.portals],['Prejudicis vençuts',prejWon()+' / '+PREJUDICIS.length],['Millor temps',fmtTime(save.bestTime)],['Millor nivell',save.bestLevel],['Millor vitalitat final',save.bestVit],['Partides',save.runs],['Errors corregits',fmt(save.kills)],
    ['Glossari',save.gloss.length+' / '+GLOSS_TOTAL],['Autors',CHARS.filter(c=>save.unlocked[c.id]).length+' / '+CHARS.length]];
  $('quadStats').innerHTML=rows.map(r=>`<div class="stat"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('');
}
function renderPrejList(){
  $('plCount').textContent=prejWon()+' / '+PREJUDICIS.length;
  $('plList').innerHTML=PREJUDICIS.map((P,i)=>{const r=save.prej[P.id];
    if(!r||!r.n)return `<div><b style="color:${fosc(P.col)}">${esc(P.name)}</b> <span class="small">· capítol ${roman(i+1)} · encara no l'has vençut</span></div>`;
    const txt=String(P.text||'').trim();
    return `<div><b style="color:${fosc(P.col)}">${esc(P.name)}</b> <span class="chip g">Vençut ${r.n} ${r.n===1?'vegada':'vegades'} · millor temps ${fmtTime(r.best)}</span>`+(P.frase?`<div>«${esc(P.frase)}»</div>`:'')+
      (txt?txt.split(/\n\s*\n/).map(q=>`<p style="margin:8px 0 0">${esc(q)}</p>`).join(''):`<p class="small" style="margin:8px 0 0">Explicació pendent de l'autor.</p>`)+`</div>`;}).join('');
}
// Lletra més espaiada (proposta de Claude aprovada per l'autor, 17-12-2026): més espai entre lletres i paraules,
// i paraules dels enemics de 18 px com a mínim.
function spacedLabels(){const t='Lletra més espaiada: '+(save.spaced?'sí':'no');for(const id of ['bSpace','bSpace2'])$(id).textContent=t;const m='Menys moviment: '+(save.calm?'sí':'no');for(const id of ['bCalm','bCalm2'])$(id).textContent=m;}
// Menys moviment: sense sacsejades, tremolors ni parpelleigs. D'entrada, el que digui el sistema.
function toggleCalm(){syncSave();save.calm=!save.calm;persist();spacedLabels();}
function applySpaced(){document.body.classList.toggle('spaced',save.spaced);spriteCache.clear();spacedLabels();}
function toggleSpaced(){syncSave();save.spaced=!save.spaced;persist();applySpaced();}
let selChar='fabra';
function renderSelect(){
  if(!save.unlocked[selChar])set({selChar:'fabra'});
  $('selTinta').textContent=fmt(save.tinta);
  $('charCards').innerHTML=CHARS.map(c=>{const un=!!save.unlocked[c.id];const Wd=WEAPONS[c.weapon];
    return `<div class="card ${un?'':'locked'} ${c.id===selChar?'sel':''}" data-c="${c.id}" tabindex="0" role="button" aria-label="${esc(c.name)}">
      ${PORTRAITS[c.id]?`<img class="por" src="${PORTRAITS[c.id]}" alt="Retrat de ${esc(c.name)}">`:`<div class="pic" style="background:${un?c.color:'#9aa0b4'}">${c.ini}</div>`}<h3>${esc(c.name)}</h3><div class="small">${esc(c.tag)}</div>
      <div><b>Arma:</b> ${esc(Wd.name)}</div><div><b>Passiva:</b> ${esc(c.passive)}</div><div><b>Cop mestre:</b> ${esc(c.ult)}. <span class="small">${esc(c.ultd)}.</span></div>
      ${un?'':`<button class="btn" data-buy="${c.id}" ${save.tinta>=c.cost?'':'disabled'}>Desbloqueja · ${fmt(c.cost)} tinta</button>`}</div>`;}).join('');
  $('selInfo').textContent=`Les partides comencen al capítol I i avancen travessant portals. Rècord: capítol ${roman(save.maxChapter)}.`;
}
function renderShop(){
  $('shopTinta').textContent=fmt(save.tinta);
  $('shopList').innerHTML=SHOP.map(s=>{const l=lv(s.id),c=shopCost(s,l);
    return `<div class="shop"><div><b>${esc(s.name)}</b> <span class="chip">Nv. ${l}</span><div class="small">Ara: ${l?esc(s.fx(l)):'res'} · següent: ${esc(s.fx(l+1))}${s.top&&l>=s.top?' · <b>ja és al topall del joc: un altre nivell no tindrà efecte</b>':''}</div></div>
      <button class="btn" data-shop="${s.id}" ${save.tinta>=c?'':'disabled'}>${fmt(c)} tinta</button></div>`;}).join('');
}
function renderGloss(){
  $('glossCount').textContent=save.gloss.length+' / '+GLOSS_TOTAL;
  $('glossList').innerHTML=Object.keys(ETYPES).filter(k=>!ETYPES[k].noGloss).map(k=>{const T=ETYPES[k];
    return `<h3 style="color:${fosc(T.color)};margin-top:12px"><b class="cat" style="background:${T.color}" aria-hidden="true">${T.ic}</b> ${esc(T.name)} <span class="small">· ${esc(BEH_INFO[T.beh])}</span></h3><div class="gloss">${T.list.map(w=>save.gloss.includes(w)?`<div><s>${esc(w)}</s> → <span class="ok">${esc(T.words[w])}</span></div>`:`<div class="small">· · · → · · ·</div>`).join('')}</div>`;}).join('');
}
function startRun(){
  audioInit();syncSave();if(!save.unlocked[selChar])return;save.lastChar=selChar;persist();
  newRun(selChar);netStart();hideScreens();set({state:'playing'});setHud(true);blurActive();keys.clear();
  if(save.runs===0)banner('Mou-te!',isTouch?'Arrossega el dit per moure\'t. Les armes ataquen soles.':'WASD o fletxes per moure\'t. Les armes ataquen soles.','#1f3fbf',4);
  else banner('Capítol I',chapterInfo(1).name,'#1f3fbf',2.4);
}

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{genChoices,openLevelUp,openPick,choose,reroll,backToPlay,openChoice,resolveChoice,pauseGame,resume,desaTancada,tancMsg,cobraTancades,
  gameOver,showScreen,setHud,renderMenu,renderQuadern,renderPrejList,toggleCalm,applySpaced,toggleSpaced,selChar,renderSelect,renderShop,renderGloss,
  startRun});
L.link.push(()=>{({PEND_KEY,compteLabel,lsGet,lsSet,netFinish,netItem,netStart,readQ,renderClass,renderCompte,renderMenuRank}=L);});
L.sync.push(()=>{({G,isTouch,resetArmed,save,state,tancMsg,selChar}=L);});
})(window.__lletrabonk);
