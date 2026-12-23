// Lletrabonk · js/obstacles.js · elements sòlids del mapa: arbres, roques, columnes, fonts…
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {TAU,TERRA,TERRA_KEYS,ctx,hash2}=L;
let {G}=L; // canvia durant la partida

// ================= ELEMENTS SÒLIDS =================
// Idea de l'autor (23-12-2026): elements del mapa amb entitat física. Aturen el jugador i els enemics; els trets, les armes i
// els caps hi passen (decisió de l'autor). Les xifres són de Claude, pendents de revisió.
// Peces de cada època (proposta de Claude a les làmines; l'autor no n'ha tret cap), en l'ordre del full assets/terra/<època>-peces.webp: [x al full, amplada, alçada, radi de la base].
// La llista l'escriu tools/sprites.py terres.
const SOLIDS={
  "homilies":[[0,85,104,16],[87,64,91,29],[153,32,96,18],[187,64,63,28],[253,85,136,16],[340,25,96,16],[367,59,54,25],[428,64,63,28]],
  "besties":[[0,94,93,16],[96,94,93,16],[192,43,31,15],[237,59,54,25],[298,94,125,16],[394,94,93,16],[490,64,91,29],[556,85,104,16]],
  "segle-or":[[0,64,82,30],[66,32,81,16],[100,32,96,18],[134,32,77,16],[168,32,64,17],[202,32,96,18],[236,32,52,16],[270,24,45,14]],
  "decadencia":[[0,90,123,16],[92,94,93,16],[188,32,96,18],[222,64,91,29],[288,68,100,19],[358,94,93,16],[454,25,96,16],[481,43,31,15]],
  "renaixenca":[[0,85,136,16],[87,64,91,29],[153,85,104,16],[240,50,63,20],[292,85,104,16],[379,64,91,29],[445,94,93,16],[541,61,30,27]],
  "modernisme":[[0,18,128,14],[20,18,128,14],[40,32,77,16],[74,64,82,30],[140,18,128,14],[160,94,93,16],[256,32,52,16],[290,18,128,14]],
  "noucentisme":[[0,32,96,18],[34,94,125,16],[130,64,82,30],[196,64,91,29],[262,32,96,18],[296,32,81,16],[330,22,45,14],[354,85,136,16]],
  "avantguardes":[[0,32,96,18],[34,32,96,18],[68,18,128,14],[88,32,96,18],[122,32,96,18],[156,18,128,14],[176,31,52,14],[209,18,128,14]],
  "postguerra":[[0,68,100,19],[70,32,32,18],[104,48,61,26],[154,64,91,29],[220,90,123,16],[312,59,54,25],[373,32,32,18],[407,53,28,22]],
  "avui":[[0,18,80,14],[20,32,81,16],[54,14,31,14],[70,32,52,16],[104,94,125,16],[200,14,31,14],[216,30,30,17],[248,35,35,20]]
};
// El mapa es divideix en caselles de SOL_C px i cada casella té, com a màxim, una peça, sempre a SOL_M px o més de la vora.
// Així, entre dues peces hi ha almenys 180 px, ningú no pot quedar tancat i n'hi ha prou de mirar una sola casella.
const SOL_C=360,SOL_M=90,SOL_P=45,SOL_INICI=220; // SOL_P: percentatge de caselles amb peça; SOL_INICI: zona lliure al començament
let cau=new Map(),cauG=null,cauCh=0;
// Peça de la casella (cx,cy), o null. Surt de hash2: sempre és la mateixa, no cal desar-la i no gasta nombres a l'atzar.
function solidAt(cx,cy){
  if(cauG!==G||cauCh!==G.chapter||cau.size>4000){cau=new Map();cauG=G;cauCh=G.chapter;}
  const key=cx*100003+cy;let s=cau.get(key);if(s!==undefined)return s;
  const ch=G.chapter,k=TERRA_KEYS[(ch-1)%TERRA_KEYS.length],a=hash2(cx*7+ch*131+3,cy*13-ch*17);s=null;
  if(a%100<SOL_P){const P=SOLIDS[k],i=(a>>>8)%P.length,q=P[i],b=hash2(cy+977*ch,cx-331),lliure=SOL_C-2*(SOL_M+q[3]);
    const x=cx*SOL_C+SOL_M+q[3]+b%1000/999*lliure,y=cy*SOL_C+SOL_M+q[3]+(b>>>12)%1000/999*lliure;
    if(Math.hypot(x,y)>=SOL_INICI+q[3])s={x,y,r:q[3],k,sx:q[0],w:q[1],h:q[2]};}
  cau.set(key,s);return s;
}
// Treu un cercle de radi r (com a màxim SOL_M) de dins d'una peça. Torna la peça que tocava, o null. A la sala del prejudici no n'hi ha.
function pushOut(o,r){
  if(G.arena)return null;
  const s=solidAt(Math.floor(o.x/SOL_C),Math.floor(o.y/SOL_C));if(!s)return null;
  const dx=o.x-s.x,dy=o.y-s.y,m=s.r+r,d2=dx*dx+dy*dy;if(d2>=m*m)return null;
  const d=Math.sqrt(d2);if(d<1e-6){o.x=s.x+m;return s;}
  o.x=s.x+dx/d*m;o.y=s.y+dy/d*m;return s;
}
// Un enemic que topa amb una peça la voreja pel costat més curt cap on anava (mx,my); si li queda just al mig, tria costat segons el seu número.
function voreja(e,r,mx,my,pas){
  const s=pushOut(e,r);if(!s||!(pas>0))return;
  const nx=(e.x-s.x)/(s.r+r),ny=(e.y-s.y)/(s.r+r);if(mx*nx+my*ny>=0)return; // ja se n'allunya
  let t=nx*my-ny*mx;t=Math.abs(t)<.05?(e.id%2?1:-1):Math.sign(t);
  e.x-=ny*t*pas;e.y+=nx*t*pas;pushOut(e,r);
}
// Mou el jugador a passos curts, perquè l'esquivada no travessi cap peça.
function mou(p,dx,dy){
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/12));
  for(let i=0;i<n;i++){p.x+=dx/n;p.y+=dy/n;pushOut(p,p.r);}
}

// ----- dibuix -----
function solidsIn(x0,y0,x1,y1){const out=[];if(G.arena)return out;
  for(let cy=Math.floor((y0-40)/SOL_C);cy<=Math.floor((y1+140)/SOL_C);cy++)for(let cx=Math.floor((x0-60)/SOL_C);cx<=Math.floor((x1+60)/SOL_C);cx++){const s=solidAt(cx,cy);if(s)out.push(s);}
  return out.sort((a,b)=>a.y-b.y);}
function drawSolid(s){
  const A=TERRA[s.k+'-peces'],peu=s.y+s.r*.5;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  if(A&&A.ok){ctx.drawImage(A.img,s.sx,0,s.w,s.h,s.x-s.w/2,peu-s.h,s.w,s.h);return;}
  // sense imatge, una roca: un obstacle no pot ser mai invisible
  ctx.fillStyle='#8b8794';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=2.5;ctx.beginPath();
  ctx.moveTo(s.x-s.r,peu);ctx.lineTo(s.x-s.r*.8,peu-s.r);ctx.lineTo(s.x-s.r*.1,peu-s.r*1.6);ctx.lineTo(s.x+s.r*.75,peu-s.r*1.1);ctx.lineTo(s.x+s.r,peu);ctx.closePath();ctx.fill();ctx.stroke();
}
function drawSolids(ss){
  ctx.fillStyle='rgba(20,16,34,.32)';for(const s of ss){ctx.beginPath();ctx.ellipse(s.x,s.y+s.r*.3,s.r*1.25+4,s.r*.6+2,0,0,TAU);ctx.fill();}
  for(const s of ss)drawSolid(s);
}
// Si el jugador passa per darrere d'una peça, es torna a dibuixar mig transparent, només sobre la seva figura (no sobre les paraules).
function drawSolidsDavant(ss,p){for(const s of ss)if(p.y<s.y&&Math.abs(p.x-s.x)<s.w/2+p.r&&p.y+p.r>s.y+s.r*.5-s.h){
  ctx.save();ctx.beginPath();ctx.ellipse(p.x,p.y-12,25,33,0,0,TAU);ctx.clip();ctx.globalAlpha=.5;drawSolid(s);ctx.restore();}}

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{SOLIDS,SOL_C,solidAt,pushOut,voreja,mou,solidsIn,drawSolids,drawSolidsDavant});
L.sync.push(()=>{({G}=L);});
})(window.__lletrabonk);
