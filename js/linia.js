// Lletrabonk · js/linia.js · comptes i classificacions en línia (Supabase, opcional)
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {$,CHARS,PORTRAITS,esc,fmt,fmtTime,hasOwn,roman,showScreen}=L;
let {G}=L; // canvien durant la partida

// ================= EN LÍNIA =================
// Comptes i classificacions (decisió de l'autor, 19 i 20-12-2026; vegeu docs/disseny.md i servidor/).
// És opcional: sense connexió o sense compte, el joc funciona igual. Només es parla amb el projecte
// Supabase de Lletrabonk, amb fetch i sense cap biblioteca. Aquí només hi ha la clau PÚBLICA: la
// seguretat la donen les funcions del servidor (servidor/esquema.sql). La sessió es desa en una clau
// pròpia de localStorage, mai dins `save`, perquè el codi d'exportació no la porti.
const NET_URL='https://nkuduphpineuswqfvvfw.supabase.co',NET_KEY='sb_publishable_tSByPNEXZQVA7jtaAC4L6w_tZ_pEOhM';
const NET_DOM='jugadors.lletrabonk.invalid',GAME_VERSION='0.2.0-dev';
const ACC_KEY='lletrabonk_compte',PEND_KEY='lletrabonk_pendent',NET_MAXAGE=48*3600*1000;
const NOM_RE=/^[a-z0-9_]{3,16}$/;
let lbUsed=false;// es fa servir el ganxo de proves window.__lb: les partides ja no compten
const lsMem={};// si el navegador no deixa desar res, es guarda en memòria mentre la pàgina és oberta
const lsGet=k=>{if(hasOwn(lsMem,k))return lsMem[k];try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};
const lsSet=(k,v)=>{try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));delete lsMem[k];}catch(e){lsMem[k]=v;}};
function loadSess(){const o=lsGet(ACC_KEY);
  return o&&typeof o==='object'&&typeof o.nom==='string'&&NOM_RE.test(o.nom)&&typeof o.at==='string'&&typeof o.rt==='string'&&typeof o.exp==='number'?{nom:o.nom,at:o.at,rt:o.rt,exp:o.exp}:null;}
const NET={sess:loadSess(),busy:false};
const readQ=()=>{const q=lsGet(PEND_KEY);return Array.isArray(q)?q.filter(it=>it&&typeof it==='object'&&typeof it.k==='string'&&typeof it.nom==='string'&&(it.fn==='fita'||it.fn==='acaba_partida')&&it.args&&typeof it.args==='object'&&typeof it.ts==='number'&&Date.now()-it.ts<NET_MAXAGE):[];};
const dropQ=k=>{const q=readQ().filter(it=>it.k!==k);lsSet(PEND_KEY,q.length?q:null);};
function setSess(r,nom){
  if(!r||typeof r.access_token!=='string'||typeof r.refresh_token!=='string'){NET.sess=null;lsSet(ACC_KEY,null);return;}
  NET.sess={nom,at:r.access_token,rt:r.refresh_token,exp:Date.now()/1000+(Number(r.expires_in)||3600)};lsSet(ACC_KEY,NET.sess);}
// Petició a Supabase. Torna {ok, st (codi HTTP; 0 si no hi ha connexió), d (resposta)}.
async function netReq(method,path,body,token){
  const h={apikey:NET_KEY,'Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;
  const ac=typeof AbortController==='function'?new AbortController():null;const tm=ac?setTimeout(()=>ac.abort(),12000):0;
  try{const r=await fetch(NET_URL+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body),signal:ac?ac.signal:undefined});
    const txt=await r.text();let d=null;try{d=txt?JSON.parse(txt):null;}catch(e){d=txt;}
    return {ok:r.ok,st:r.status,d};}
  catch(e){return {ok:false,st:0,d:null};}
  finally{if(tm)clearTimeout(tm);}
}
// Errors temporals (sense connexió, massa peticions, servidor aturat): cal tornar-ho a provar i no donar res per perdut.
const netTemp=st=>st===0||st===408||st===425||st===429||st>=500;
// Testimoni vàlid de la sessió (el renova si caduca). null si no n'hi ha o no es pot renovar ara.
let refreshing=null;
async function netToken(){
  const S=NET.sess;if(!S)return null;
  if(S.exp-Date.now()/1000>90)return S.at;
  if(!refreshing)refreshing=(async()=>{
    // Cada testimoni de renovació només serveix una vegada: si una altra pestanya ja ha renovat la sessió, s'agafa la seva.
    const altra=()=>{const o=loadSess();return o&&o.nom===S.nom&&o.rt!==S.rt?o:null;};
    let o=altra();if(o&&o.exp-Date.now()/1000>90){NET.sess=o;return;}
    const r=await netReq('POST','/auth/v1/token?grant_type=refresh_token',{refresh_token:o?o.rt:S.rt});
    if(NET.sess!==S)return;// mentrestant s'ha sortit del compte o s'hi ha tornat a entrar
    if(r.ok){setSess(r.d,S.nom);return;}
    if(netTemp(r.st))return;
    const o2=altra();if(o2&&(!o||o2.rt!==o.rt)){NET.sess=o2;return;}
    NET.sess=null;lsSet(ACC_KEY,null);// sessió caducada o revocada: cal tornar a entrar
  })().finally(()=>{refreshing=null;});
  await refreshing;
  return NET.sess&&NET.sess!==S?NET.sess.at:null;
}
async function netRpc(fn,args,auth){
  let tok=null;if(auth){tok=await netToken();if(!tok)return {ok:false,st:NET.sess?0:401,d:null};}
  return netReq('POST','/rest/v1/rpc/'+fn,args||{},tok);
}
// Missatge per a l'usuari a partir de la resposta.
function netErr(r,ctx){
  const code=r&&r.d&&typeof r.d==='object'?(r.d.error_code||r.d.code||''):'';const msg=r&&r.d&&typeof r.d==='object'?String(r.d.msg||r.d.message||''):'';
  if(!r||r.st===0)return 'No hi ha connexió amb el servidor. Torna-ho a provar més tard.';
  if(r.st===429||code==='over_request_rate_limit')return 'Massa intents des d\'aquesta xarxa. Torna-ho a provar d\'aquí a uns minuts.';
  if(code==='user_already_exists')return 'Aquest nom ja és d\'un altre jugador. Tria\'n un altre.';
  if(code==='weak_password')return 'La contrasenya ha de tenir com a mínim 8 caràcters.';
  if(code==='same_password')return 'La contrasenya nova és igual que l\'actual.';
  if(code==='invalid_credentials')return 'El nom o la contrasenya no són correctes.';
  if(ctx==='crea'&&r.st>=500)return 'Aquest nom no es pot fer servir. Tria\'n un altre.';
  if(/massa partides/.test(msg))return 'Has començat massa partides en una hora: aquesta no comptarà per a la classificació.';
  if(/compte no disponible/.test(msg))return 'Aquest compte està bloquejat.';
  return 'No s\'ha pogut fer (error '+r.st+').';
}
const nomOk=nom=>NOM_RE.test(nom);
async function netSignup(nom,pw){
  const r=await netReq('POST','/auth/v1/signup',{email:nom+'@'+NET_DOM,password:pw});
  if(r.ok&&r.d&&r.d.access_token){setSess(r.d,nom);netFlush();return null;}
  return netErr(r,'crea');
}
async function netLogin(nom,pw){
  const r=await netReq('POST','/auth/v1/token?grant_type=password',{email:nom+'@'+NET_DOM,password:pw});
  if(r.ok&&r.d&&r.d.access_token){setSess(r.d,nom);netFlush();return null;}
  return netErr(r,'entra');
}
async function netLogout(){const tok=NET.sess?NET.sess.at:null;NET.sess=null;lsSet(ACC_KEY,null);if(tok)await netReq('POST','/auth/v1/logout?scope=local',{},tok);}
async function netChangePw(pw){
  const tok=await netToken();if(!tok)return netErr({st:NET.sess?0:401});
  const r=await netReq('PUT','/auth/v1/user',{password:pw},tok);return r.ok?null:netErr(r,'pw');
}
async function netDelete(){
  const r=await netRpc('esborra_compte',{},true);
  if(r.ok){const nom=NET.sess&&NET.sess.nom;NET.sess=null;lsSet(ACC_KEY,null);const q=readQ().filter(it=>it.nom!==nom);lsSet(PEND_KEY,q.length?q:null);return null;}
  return netErr(r,'esborra');
}

// ----- partides -----
// Una partida compta si: hi ha sessió, el servidor l'ha començada (hora del servidor) i no s'ha tocat __lb.
// Les fites i el final es posen en una cua desada a localStorage i s'envien en ordre; si falla la xarxa,
// es tornen a provar en obrir el joc (dins les 48 h que el servidor accepta una partida).
function netStart(){
  if(!G)return;
  if(!NET.sess){G.net={off:'Juga amb un compte per entrar a la classificació.'};return;}
  if(G.tocada){G.net={off:'Aquesta partida no compta: s\'ha fet servir la consola de proves.'};return;}
  const g=G;g.net={id:null,nom:NET.sess.nom,off:null};
  g.net.p=netRpc('comenca_partida',{p_autor:g.char.id,p_versio:GAME_VERSION},true).then(r=>{
    if(r.ok&&typeof r.d==='string')g.net.id=r.d;
    else g.net.off=r.st===0?'Aquesta partida no compta: ha començat sense connexió.':netErr(r);
  });
}
const netItem=(n,fn,args,ts)=>({k:n.id+':'+fn+':'+(args.p_capitol||0),nom:n.nom,ts,fn,args:Object.assign({p_partida:n.id},args)});
function netQueue(op){
  const g=G;if(!g||!g.net||!g.net.p)return null;
  return g.net.p.then(()=>{
    if(g.net.off||!g.net.id)return null;
    if(g.tocada){g.net.off='Aquesta partida no compta: s\'ha fet servir la consola de proves.';return null;}
    const q=readQ();
    const it=netItem(g.net,op.fn,op.args,Date.now());
    q.push(it);lsSet(PEND_KEY,q.slice(-50));return netFlush().then(()=>SENT.get(it.k));
  });
}
const netFita=()=>{if(G)netQueue({fn:'fita',args:{p_capitol:G.chapter,p_t:G.t,p_errors:G.kills}});};
// Envia la cua en ordre i desa cada resposta a SENT. La cua es torna a llegir a cada pas, perquè netQueue hi pot afegir
// elements mentre s'envia. Un element només surt de la cua quan el servidor l'ha contestat: amb un error temporal
// s'hi queda (i també la resta de la mateixa partida, perquè les fites han d'arribar en ordre) i es torna a provar.
const SENT=new Map(),NET_RETRY=60000;let flushing=null,retryT=0;
function netFlush(){
  if(flushing)return flushing.then(()=>netFlush());
  flushing=(async()=>{const wait=new Set();let auth=false;
    while(NET.sess){
      const it=readQ().find(x=>x.nom===NET.sess.nom&&!wait.has(x.args.p_partida));if(!it)break;
      const r=await netRpc(it.fn,it.args,true);
      if(r.st===401){if(!NET.sess||auth)break;auth=true;NET.sess=Object.assign({},NET.sess,{exp:0});continue;}// testimoni refusat: es renova i es torna a provar una vegada
      if(r.st>=500){wait.add(it.args.p_partida);continue;}
      if(netTemp(r.st))break;
      dropQ(it.k);SENT.set(it.k,r);
    }
    const q=readQ();lsSet(PEND_KEY,q.length?q:null);
    clearTimeout(retryT);if(NET.sess&&q.some(x=>x.nom===NET.sess.nom))retryT=setTimeout(netFlush,NET_RETRY);})();
  return flushing.finally(()=>{flushing=null;});
}
// En acabar la partida: envia el resultat i mostra què ha passat a la pantalla final.
function netFinish(){
  const g=G,el=$('overNet');if(!g||!el)return;
  if(!g.net){el.textContent='';return;}
  if(g.net.off&&!g.net.p){el.textContent=g.net.off;return;}
  el.textContent='Classificació: enviant la partida…';
  const pr=netQueue({fn:'acaba_partida',args:{p_t:g.t,p_capitol:g.chapter,p_errors:g.kills,p_nivell:g.level}});
  if(!pr){el.textContent='';return;}
  pr.then(async r=>{
    if(g.net.off){el.textContent=g.net.off;return;}
    if(!r){el.textContent='Classificació: ara no hi ha connexió amb el servidor. El joc tornarà a enviar la partida tot sol, també si el tanques i el tornes a obrir abans de 48 h.';return;}
    if(!r.ok||!r.d){el.textContent='Classificació: '+netErr(r);return;}
    if(r.d.estat!=='acabada'){el.textContent='Aquesta partida no compta per a la classificació'+(r.d.motiu?' ('+r.d.motiu+')':'')+'.';return;}
    MR.cache={};// la taula del menú es tornarà a demanar
    const [a,b]=await Promise.all([netRpc('la_meva_posicio',{p_tipus:'capitols',p_periode:'total'},true),netRpc('la_meva_posicio',{p_tipus:'errors',p_periode:'total'},true)]);
    const pc=a.ok&&a.d&&a.d[0],pe=b.ok&&b.d&&b.d[0];
    el.textContent='Partida desada a la classificació.'+(pc?' La teva millor posició: '+pc.posicio+' en capítols':'')+(pe?(pc?' i ':' La teva millor posició: ')+pe.posicio+' en errors corregits':'')+(pc||pe?'.':'');
  }).catch(()=>{el.textContent='';});
}

// ----- pantalla del compte -----
function renderCompte(){
  const on=!!NET.sess;$('cuOff').hidden=on;$('cuOn').hidden=!on;
  if(on){$('cuNomOn').textContent=NET.sess.nom;$('cuNomHidden').value=NET.sess.nom;}
  $('cuMsg').textContent='';$('cuMsgOn').textContent='';delArmed=false;$('bEsborraCompte').textContent='Esborra el compte';
}
function compteLabel(){const t=NET.sess?'Compte: '+NET.sess.nom:'Entra amb compte';for(const id of ['bCompte','bCompte2'])if($(id))$(id).textContent=t;}
let delArmed=false;
// Entra o crea el compte des d'un formulari: f = {nom, pw, msg} (ids dels camps) i ok(kind), què fer quan va bé.
// El fan servir la pantalla del compte (CU_F) i la benvinguda (IN_F).
async function compteAct(kind,f){
  if(NET.busy)return;
  const msg=$(f.msg),nom=$(f.nom).value.trim().toLowerCase(),pw=$(f.pw).value;
  if(!nomOk(nom)){msg.textContent='El nom ha de tenir de 3 a 16 caràcters: lletres sense accents (a-z), xifres i guió baix (_).';return;}
  if(pw.length<8){msg.textContent='La contrasenya ha de tenir com a mínim 8 caràcters.';return;}
  NET.busy=true;msg.textContent=kind==='crea'?'Creant el compte…':'Entrant…';
  const err=kind==='crea'?await netSignup(nom,pw):await netLogin(nom,pw);NET.busy=false;
  if(err){msg.textContent=err;return;}
  $(f.pw).value='';msg.textContent='';MR.cache={};compteLabel();f.ok(kind);
}
const CU_F={nom:'cuNom',pw:'cuPw',msg:'cuMsg',ok:kind=>{renderCompte();$('cuMsgOn').textContent=kind==='crea'?'Compte creat. Benvingut!':'Has entrat.';}};
const IN_F={nom:'inNom',pw:'inPw',msg:'inMsg',ok:()=>{if($('sInici').classList.contains('on'))showScreen('sMenu');}};
$('cuForm').addEventListener('submit',e=>{e.preventDefault();compteAct('entra',CU_F);});
$('bCrea').onclick=()=>compteAct('crea',CU_F);
// ----- benvinguda -----
$('inForm').addEventListener('submit',e=>{e.preventDefault();compteAct('entra',IN_F);});
$('bInCrea').onclick=()=>compteAct('crea',IN_F);
$('bConvidat').onclick=()=>showScreen('sMenu');
$('cuPwForm').addEventListener('submit',async e=>{e.preventDefault();if(NET.busy)return;const m=$('cuMsgOn'),pw=$('cuPwNew').value;
  if(pw.length<8){m.textContent='La contrasenya ha de tenir com a mínim 8 caràcters.';return;}
  NET.busy=true;m.textContent='Canviant la contrasenya…';const err=await netChangePw(pw);NET.busy=false;
  if(!NET.sess){renderCompte();compteLabel();$('cuMsg').textContent='La sessió ha caducat. Torna a entrar.';return;}
  m.textContent=err||'Contrasenya canviada.';if(!err)$('cuPwNew').value='';});
$('bSurt').onclick=async()=>{if(NET.busy)return;NET.busy=true;await netLogout();NET.busy=false;MR.cache={};renderCompte();compteLabel();$('cuMsg').textContent='Has sortit del compte.';};
$('bEsborraCompte').onclick=async()=>{if(NET.busy)return;
  if(!delArmed){delArmed=true;$('bEsborraCompte').textContent='Segur? Torna a clicar';return;}
  NET.busy=true;$('cuMsgOn').textContent='Esborrant el compte…';const err=await netDelete();NET.busy=false;
  if(err){$('cuMsgOn').textContent=err;delArmed=false;$('bEsborraCompte').textContent='Esborra el compte';return;}
  MR.cache={};renderCompte();compteLabel();$('cuMsg').textContent='Compte esborrat.';};

// ----- pantalla de la classificació -----
const CL={tipus:'capitols',periode:'total',n:0};
async function renderClass(){
  const n=++CL.n,body=$('clBody'),mine=$('clMine');
  for(const b of $('clTipus').children)b.classList.toggle('sel',b.dataset.cl===CL.tipus);
  for(const b of $('clPeriode').children)b.classList.toggle('sel',b.dataset.cp===CL.periode);
  $('clWho').textContent=NET.sess?'Has entrat com a '+NET.sess.nom:'No has entrat a cap compte';compteLabel();
  body.innerHTML='<p class="small">Carregant…</p>';mine.textContent='';
  const args={p_tipus:CL.tipus,p_periode:CL.periode};
  const r=await netRpc('classificacio',args,false);if(n!==CL.n)return;
  if(!r.ok||!Array.isArray(r.d)){body.innerHTML='<p>'+(r.st===0?'La classificació no està disponible sense connexió.':esc(netErr(r)))+'</p>';return;}
  if(!r.d.length){body.innerHTML='<p>Encara no hi ha cap partida en aquesta classificació.</p>';return;}
  const me=NET.sess&&NET.sess.nom,cn=id=>{const c=CHARS.find(x=>x.id===id);return c?c.name:id;};
  body.innerHTML='<table class="lboard"><thead><tr><th class="n">#</th><th>Nom</th><th class="hm">Autor</th><th class="n">Capítol</th><th class="n">Errors</th><th class="n">Temps</th></tr></thead><tbody>'+
    r.d.map(x=>`<tr${x.nom===me?' class="me"':''}><td class="n">${Number(x.posicio)||''}</td><td>${esc(x.nom)}</td><td class="hm">${esc(cn(x.autor))}</td><td class="n">${roman(Math.max(1,Number(x.capitol)||1))}</td><td class="n">${fmt(Number(x.errors)||0)}</td><td class="n">${fmtTime(Number(x.t_joc)||0)}</td></tr>`).join('')+'</tbody></table>';
  if(me&&!r.d.some(x=>x.nom===me)){const m=await netRpc('la_meva_posicio',args,true);if(n!==CL.n)return;
    mine.textContent=m.ok&&m.d&&m.d[0]?'La teva posició: '+m.d[0].posicio+'.':'Encara no tens cap partida en aquesta classificació.';}
}
$('clTipus').addEventListener('click',e=>{const b=e.target.closest('[data-cl]');if(b){CL.tipus=b.dataset.cl;renderClass();}});
$('clPeriode').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b){CL.periode=b.dataset.cp;renderClass();}});
$('bClRefresh').onclick=()=>renderClass();
// ----- classificació al menú (idea de l'autor, 20-12-2026) -----
// Els 20 primers per capítol més alt, a la fitxa de la dreta (#menuRank); a les pantalles estretes,
// els 10 primers sota els botons (#menuRankM). Pestanyes «Aquesta setmana» (per defecte) i «Sempre».
// Les respostes es guarden 60 s per no demanar-les cada vegada que es torna al menú.
const MR={periode:'setmana',n:0,cache:{}},MR_TTL=60000;
function rkRow(x,me){
  const c=CHARS.find(k=>k.id===x.autor),p=Number(x.posicio)||0;
  const av=!c?'<span class="rkav"></span>':PORTRAITS[c.id]?`<img class="rkav" src="${PORTRAITS[c.id]}" alt="${esc(c.name)}" title="${esc(c.name)}">`:`<span class="rkav" style="background:${c.color}" title="${esc(c.name)}">${esc(c.ini)}</span>`;
  return `<li class="${x.nom===me?'me':''}${p>=1&&p<=3?' p'+p:''}"><span class="rkn">${p||''}</span>${av}<span class="rknom">${esc(x.nom)}</span><span class="rkc">${roman(Math.max(1,Number(x.capitol)||1))}</span></li>`;
}
function rkHtml(c,max){
  const me=NET.sess&&NET.sess.nom,P=MR.periode;
  let h='<div class="rkh"><h3>Classificació</h3><span class="small">Capítol més alt</span></div>'+
    '<div class="row tabs">'+[['setmana','Aquesta setmana'],['total','Sempre']].map(([k,t])=>`<button class="btn${P===k?' sel':''}" data-mr="${k}" type="button">${t}</button>`).join('')+'</div>';
  const ok=c&&c.r&&c.r.ok&&Array.isArray(c.r.d);
  if(!c)h+='<p class="small">Carregant…</p>';
  else if(!ok)h+='<p class="small">'+(c.r.st===0?'La classificació no està disponible sense connexió.':esc(netErr(c.r)))+'</p>';
  else if(!c.r.d.length)h+='<p class="small">'+(P==='setmana'?'Encara no hi ha cap partida aquesta setmana':'Encara no hi ha cap partida')+': la primera posició t\'espera.</p>';
  else h+='<div class="rkhd"><span class="rkn">#</span><span></span><span>Nom</span><span>Capítol</span></div><ol class="rklist">'+c.r.d.slice(0,max).map(x=>rkRow(x,me)).join('')+'</ol>';
  let ft='';
  if(ok){
    if(!me)ft='<p class="small">Juga amb un compte per sortir-hi.</p><button class="btn go" data-go="sCompte" type="button">Entra amb compte</button>';
    else{const i=c.r.d.findIndex(x=>x.nom===me),pos=i>=0?Number(c.r.d[i].posicio):c.mine;
      if(i<0||i>=max){if(pos)ft='<p class="small">La teva posició: <b>'+pos+'</b>.</p>';else if(pos===0)ft='<p class="small">Encara no hi surts. Juga una partida!</p>';}}
    if(c.r.d.length)ft+='<button class="btn" data-mrall="1" type="button">Classificació completa</button>';
  }
  return h+(ft?'<div class="rkft">'+ft+'</div>':'');
}
function paintRank(c){
  const a=$('menuRank'),b=$('menuRankM');
  if(a)a.innerHTML='<div class="rkIn">'+rkHtml(c,20)+'</div>';
  if(b)b.innerHTML='<div class="rkIn">'+rkHtml(c,10)+'</div>';
}
async function renderMenuRank(force){
  const n=++MR.n,P=MR.periode,old=MR.cache[P];
  if(old&&!force&&Date.now()-old.ts<MR_TTL){paintRank(old);return;}
  paintRank(old||null);// mentre es carrega, la llista anterior (si n'hi ha) o «Carregant…»
  const r=await netRpc('classificacio',{p_tipus:'capitols',p_periode:P},false);if(n!==MR.n)return;
  // c.mine: posició de qui ha entrat si no surt entre els que ha tornat el servidor (0 = encara no hi surt; null = no se sap)
  const c={ts:Date.now(),r:{ok:r.ok,st:r.st,d:r.d},mine:null};
  const me=NET.sess&&NET.sess.nom;
  if(r.ok&&Array.isArray(r.d)){
    if(me&&!r.d.some(x=>x.nom===me)){const m=await netRpc('la_meva_posicio',{p_tipus:'capitols',p_periode:P},true);if(n!==MR.n)return;
      if(m.ok&&Array.isArray(m.d))c.mine=m.d[0]?Number(m.d[0].posicio)||null:0;}
    MR.cache[P]=c;// només es guarden les respostes bones
  }
  paintRank(c);
}
for(const id of ['menuRank','menuRankM'])$(id).addEventListener('click',e=>{
  const b=e.target.closest('[data-mr],[data-mrall]');if(!b)return;
  if(b.dataset.mr){if(b.dataset.mr!==MR.periode){MR.periode=b.dataset.mr;renderMenuRank();}return;}
  CL.tipus='capitols';CL.periode=MR.periode;showScreen('sClass');
});
compteLabel();

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{ACC_KEY,PEND_KEY,lbUsed,lsGet,lsSet,loadSess,NET,readQ,netToken,netLogout,netStart,netItem,netFita,netFlush,netFinish,renderCompte,
  compteLabel,renderClass,MR,renderMenuRank});
L.sync.push(()=>{({G,lbUsed}=L);});
})(window.__lletrabonk);
