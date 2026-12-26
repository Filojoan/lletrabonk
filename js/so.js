// Lletrabonk · js/so.js · sons sintetitzats
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
let {save}=L; // canvien durant la partida

// ================= SO =================
let AC=null,master=null;const lastSfx={};
function audioInit(){
  if(!AC){try{const A=window.AudioContext||window.webkitAudioContext;if(A){AC=new A();master=AC.createGain();master.gain.value=.55;master.connect(AC.destination);}}catch(e){AC=null;}}
  if(AC&&AC.state!=='running'){try{AC.resume().catch(()=>{});}catch(e){}}
}
function tone(f1,f2,dur,type,vol,delay){
  const t0=AC.currentTime+(delay||0);const o=AC.createOscillator(),g=AC.createGain();o.type=type;
  o.frequency.setValueAtTime(f1,t0);o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t0+dur);
  g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+dur+.03);
}
const arp=(fs,type,vol,step)=>fs.forEach((f,i)=>tone(f,f,.15,type,vol,i*step));
const SFX={
  hit:[.045,()=>tone(320,140,.05,'square',.02)],
  shoot:[.08,()=>tone(540,380,.06,'triangle',.03)],
  slash:[.1,()=>tone(900,180,.12,'sawtooth',.025)],
  dove:[.12,()=>tone(1200,1700,.08,'sine',.03)],
  fire:[.2,()=>tone(170,60,.25,'sawtooth',.025)],
  wind:[.2,()=>tone(300,120,.35,'triangle',.04)],
  root:[.2,()=>tone(90,60,.25,'square',.03)],
  zap:[.1,()=>tone(1800,300,.12,'square',.025)],
  pick:[.035,()=>tone(880+Math.random()*200,1400,.05,'sine',.025)],
  level:[.2,()=>arp([523,659,784,1047],'triangle',.06,.08)],
  word:[.2,()=>arp([784,988,1175,1568],'triangle',.07,.07)],
  chest:[.2,()=>arp([659,880,1319],'sine',.07,.09)],
  good:[.2,()=>arp([587,740,880],'sine',.06,.07)],
  evil:[.2,()=>arp([330,311,233],'sawtooth',.05,.1)],
  portal:[.4,()=>{tone(200,1600,.9,'sine',.06);arp([523,784,1047,1568],'triangle',.05,.12);}],
  hurt:[.15,()=>tone(210,60,.2,'sawtooth',.06)],
  dash:[.1,()=>tone(380,900,.12,'sine',.04)],
  ult:[.5,()=>{tone(80,1200,.7,'sawtooth',.06);tone(1200,90,.7,'square',.025);}],
  boss:[.5,()=>tone(110,50,.6,'sawtooth',.07)],
  buy:[.08,()=>tone(660,990,.1,'triangle',.05)],
  seda:[.12,()=>tone(620,1500,.16,'triangle',.035)],
  rugit:[.4,()=>{tone(180,70,.7,'sawtooth',.06);tone(270,95,.6,'square',.02);}],
  terra:[.2,()=>tone(95,38,.35,'square',.045)],
  virus:[.15,()=>tone(300,720,.14,'sine',.04)],
  plaga:[.5,()=>arp([1500,1750,1400,1900,1600,2000],'square',.014,.06)],
  flauta:[.5,()=>arp([1047,1175,1319,1568,1319],'sine',.05,.09)]
};
function sfx(n){
  if(!AC||save.muted||AC.state!=='running')return;const d=SFX[n];if(!d)return;const now=AC.currentTime;
  if(lastSfx[n]!==undefined&&now-lastSfx[n]<d[0])return;lastSfx[n]=now;try{d[1]();}catch(e){}
}

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{audioInit,sfx});
L.sync.push(()=>{({save}=L);});
})(window.__lletrabonk);
