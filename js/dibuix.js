// Lletrabonk · js/dibuix.js · tot el que es dibuixa al llenç: terra, objectes, enemics i HUD
// © 2026 Joan González Sastre · PolyForm Noncommercial 1.0.0 (vegeu LICENSE.md)
(function(L){
'use strict';
const {ART,DET,qualitat,BOSSK,BOSS_AT,CH_TIME,DASH_CD,ETYPES,FLAUTA,FOC_AX,FOC_D,FONT,HAZ_GEO,LSP,MART,OBJS,OBJ_SIGN,OBJ_W,PORTAL_GEO,PORTAL_W,PREJUDICIS,
  PREJ_REWARD,SPRITES,TAU,TERRA,TERRA_KEYS,TOMES,UI,VIT_LABEL,WART,WEAPONS,WEAPON_MAX,bossArt,bossTop,cardSprite,chapterInfo,clamp,ctx,SALA,drawBoss,drawSolids,drawSolidsDavant,
  enemySprite,fmt,fmt1,fmtTime,gemSprite,hash2,joy,loadTerra,martOk,nineSlice,otMul,overtime,pick,prejReward,rand,roman,rrect,setLS,solidsIn,tinted,vitState,wartOk,wdraw}=L;
let {DPR,G,H,RS,W,ZOOM,isTouch,save,state}=L; // canvien durant la partida

// ================= DIBUIX =================
let menuT=0,menuFixT=1.5;const menuWords=[];
// Terra de l'època: un bloc de 1024 px que es repeteix (tria de l'autor, 23-12-2026). No porta cap vel a sobre.
// Molt important: el patró es fa a partir d'una còpia en un llenç, mai directament de la imatge. Al Chromium (Chrome, Brave, Edge), un patró
// fet d'una imatge treu el llenç de la targeta gràfica per sempre i tot el que es dibuixa després va molt més lent (mesurat, 26-12-2026).
let floorKey='',floorPat=null,floorEra=-1;
function floorPattern(era){if(era!==floorEra){floorEra=era;loadTerra(era);}
  const k=TERRA_KEYS[era],T=k&&TERRA[k];if(!T||!T.ok)return null;
  if(floorKey!==k){const c=document.createElement('canvas');c.width=T.img.width;c.height=T.img.height;c.getContext('2d').drawImage(T.img,0,0);floorPat=ctx.createPattern(c,'repeat');floorKey=k;}
  return floorPat;}
function drawPaper(cx,cy,hue,ox,oy,stain,era,veil){ // veil: vel de paper (0-1), només al fons dels menús
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle=`hsl(${hue},40%,97%)`;ctx.fillRect(0,0,W,H);
  ctx.setTransform(RS,0,0,RS,DPR*W/2-RS*cx+ox*DPR,DPR*H/2-RS*cy+oy*DPR);
  const hw=W/2/ZOOM+40,hh=H/2/ZOOM+40,x0=cx-hw,x1=cx+hw,y0=cy-hh,y1=cy+hh;
  const pat=era===undefined?null:floorPattern(era);
  if(pat){ctx.imageSmoothingEnabled=true;ctx.fillStyle=pat;ctx.fillRect(x0,y0,x1-x0,y1-y0);
    if(veil){ctx.fillStyle=`rgba(253,253,247,${veil})`;ctx.fillRect(x0,y0,x1-x0,y1-y0);}}
  if(stain>0){const C=230;ctx.fillStyle=pat?'rgba(20,16,34,.42)':'rgba(26,29,46,.16)';
    for(let gx=Math.floor(x0/C)-1;gx<=Math.floor(x1/C)+1;gx++)for(let gy=Math.floor(y0/C)-1;gy<=Math.floor(y1/C)+1;gy++){
      const h=hash2(gx,gy);if((h%1000)/1000>=stain*.5)continue;
      const bx=gx*C+(h>>>10)%C,by=gy*C+(h>>>18)%C,r=18+(h>>>4)%40;
      ctx.beginPath();ctx.arc(bx,by,r,0,TAU);ctx.fill();
      for(let k=0;k<4;k++){const a=k*1.7+(h%7),dd=r+8+((h>>>(k*3))%20);ctx.beginPath();ctx.arc(bx+Math.cos(a)*dd,by+Math.sin(a)*dd,3+((h>>>(k*2))%6),0,TAU);ctx.fill();}}}
  if(pat)return;
  ctx.lineWidth=1.2;ctx.strokeStyle='rgba(31,63,191,.17)';ctx.beginPath();
  for(let y=Math.floor(y0/34)*34;y<=y1;y+=34){ctx.moveTo(x0,y);ctx.lineTo(x1,y);}ctx.stroke();
  ctx.strokeStyle='rgba(216,49,43,.32)';ctx.lineWidth=2;ctx.beginPath();
  for(let x=Math.floor(x0/900)*900+70;x<=x1;x+=900){ctx.moveTo(x,y0);ctx.lineTo(x,y1);}ctx.stroke();
  ctx.fillStyle='rgba(31,63,191,.10)';
  for(let x=Math.floor(x0/900)*900+28;x<=x1;x+=900)for(let y=Math.floor(y0/300)*300+150;y<=y1;y+=300){ctx.beginPath();ctx.arc(x,y,9,0,TAU);ctx.fill();}
}
function drawMenuBg(dt){
  menuT+=dt;
  if(!menuWords.length){const all=[];for(const k in ETYPES)if(!ETYPES[k].noGloss)for(const w of ETYPES[k].list)all.push([k,w]);
    for(let i=0;i<18;i++){const [k,w]=pick(all);menuWords.push({k,w,x:rand(0,1),y:rand(0,1),v:rand(.008,.025),ph:rand(0,TAU),fix:-1});}}
  menuFixT-=dt;if(menuFixT<=0){menuFixT=rand(1.6,3);const c=menuWords.filter(m=>m.fix<0&&m.x>.05&&m.x<.95);if(c.length)pick(c).fix=0;}
  const ci=chapterInfo(save.maxChapter);
  drawPaper(menuT*14,menuT*5,ci.hue,0,0,0,ci.i,.18);
  ctx.setTransform(DPR,0,0,DPR,0,0);
  for(const m of menuWords){m.x+=m.v*dt;if(m.x>1.15){m.x=-.15;m.y=rand(0,1);m.fix=-1;const all=ETYPES[m.k].list;m.w=pick(all);}
    if(m.fix>=0)m.fix+=dt;
    const T=ETYPES[m.k],ok=m.fix>.7,s=ok?cardSprite(T.words[m.w],'#1d7a46',T.size,'OK',false):cardSprite(m.w,T.color,T.size,'N',false,T.ic);
    const x=m.x*W,y=m.y*H+Math.sin(menuT+m.ph)*8,w=s.w*ZOOM,h=s.h*ZOOM;
    ctx.globalAlpha=ok?Math.min(.75,.5+(m.fix-.7)):.5;ctx.drawImage(s.c,x-w/2,y-h/2,w,h);
    if(m.fix>=0&&!ok){const f=Math.min(1,m.fix/.5);ctx.globalAlpha=.85;ctx.strokeStyle='#d8312b';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-w*.4,y);ctx.lineTo(x-w*.4+w*.8*f,y);ctx.stroke();}}
  ctx.globalAlpha=1;
}
function wtext(t,x,y,size,color,weight){ctx.font=`${weight||700} ${size}px ${FONT}`;setLS(ctx,LSP(size));ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=3.5;ctx.strokeStyle='rgba(253,253,247,.95)';ctx.strokeText(t,x,y);ctx.fillStyle=color;ctx.fillText(t,x,y);}
// Icona d'una arma (la mateixa del HUD, encabida en un quadrat de costat s), per a l'Arma del Follet.
function weaponIcon(wid,x,y,s){
  const id=WICON[wid]||wid;
  if(wartOk(id)){const A=WART[id],k=s/Math.max(A.fw,A.fh),w=A.fw*k,h=A.fh*k;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';wdraw(id,0,x-w/2,y-h/2,w,h);return;}
  const Wd=WEAPONS[wid]||WEAPONS.dicc;ctx.fillStyle=Wd.color;rrect(ctx,x-s/2,y-s/2,s,s,6);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#1a1d2e';ctx.stroke();
  ctx.fillStyle='#fff';ctx.font='800 11px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(Wd.ab,x,y+1);
}
// Dibuixa el sprite d'un objecte del mapa (amb l'origen ja al centre de l'objecte). Torna false si no s'ha carregat.
function drawObjArt(o){
  const A=MART['obj-'+o.kind];if(!A||!A.ok)return false;const img=A.img;
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  const S=OBJ_SIGN[o.kind];
  if(S){ctx.font=`bold 12px ${FONT}`;const k=24/S.ph,cw=S.cap*k,h=img.height*k,top=-S.py*k,tw=Math.max(ctx.measureText(o.word).width+16,2*cw+8);
    ctx.drawImage(img,0,0,S.cap,img.height,-tw/2,top,cw,h);
    ctx.drawImage(img,S.mid,0,4,img.height,-tw/2+cw-.5,top,tw-2*cw+1,h);
    ctx.drawImage(img,img.width-S.cap,0,S.cap,img.height,tw/2-cw,top,cw,h);
    ctx.fillStyle=o.kind==='publi'?'#d8312b':'#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o.word,0,1);return true;}
  const w=OBJ_W[o.kind]||40,h=w*img.height/img.width;
  if(o.kind==='armanova'){ // soca del Follet a sota i, surant a sobre, l'arma que deixa
    ctx.drawImage(img,-w/2,-2,w,h);const gl=4+Math.sin(G.t*6)*3,f=Math.sin(G.t*3)*2;
    ctx.fillStyle='rgba(255,225,77,.45)';ctx.beginPath();ctx.arc(0,-15+f,16+gl,0,TAU);ctx.fill();
    weaponIcon(o.wid,0,-15+f,28);return true;}
  ctx.drawImage(img,-w/2,-h/2,w,h);return true;
}
const PROJ_W={book:'dicc',dove:'coloms',boom:'apos',lance:'guio',accent:'accents'}; // arma de cada projectil
function drawCop(u){
  const p=G.p,fi=clamp((u.dur-u.t)/.4,0,1),or=tinted('fx-orbe','#ffc828');
  if(u.k==='llull'&&u.discs){ctx.imageSmoothingEnabled=true;for(const d of u.discs){ctx.globalAlpha=Math.min(1,u.t*4)*fi;const w=d.r*2.3;
    if(or)ctx.drawImage(or,d.x-w,d.y-w,w*2,w*2);
    if(wartOk('roda')){ctx.save();ctx.translate(d.x,d.y);ctx.rotate(u.t*3+d.a);ctx.drawImage(WART.roda.img,-w/2,-w/2,w,w);ctx.restore();}
    else{ctx.fillStyle='#7a2e8f';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,TAU);ctx.fill();}}ctx.globalAlpha=1;}
  else if(u.k==='tirant'&&u.R&&u.t<u.dur){ctx.globalAlpha=.3+.3*fi;ctx.fillStyle='#ffc828';ctx.beginPath();ctx.arc(p.x,p.y,u.R,0,TAU);ctx.fill();ctx.globalAlpha=fi;
    ctx.strokeStyle='#b3261e';ctx.lineWidth=6;for(let i=0;i<4;i++){const a=u.t*11+i*TAU/4;ctx.beginPath();ctx.arc(p.x,p.y,u.R-4,a,a+.9);ctx.stroke();}ctx.globalAlpha=1;}
  else if(u.k==='march'&&u.ones)for(const o of u.ones){const m=Math.hypot(W,H)/ZOOM*.6;if(!(o.r>0)||o.r>m)continue;ctx.globalAlpha=clamp((1-o.r/m)*1.6,0,1)*.9;
    ctx.strokeStyle='#2b8ac2';ctx.lineWidth=5;for(let i=0;i<10;i++){const a=i*TAU/10+o.t0*2+u.t*.8;for(const [q,l] of [[1,.42],[.9,.3],[.8,.18]]){ctx.beginPath();ctx.arc(p.x,p.y,o.r*q,a,a+l);ctx.stroke();}}ctx.globalAlpha=1;}
  else if(u.k==='costa'){ctx.globalAlpha=.16*fi;ctx.fillStyle='#2e7d32';ctx.fillRect(p.x-W/ZOOM,p.y-H/ZOOM,2*W/ZOOM,2*H/ZOOM);ctx.globalAlpha=1;}
  else if(u.k==='catala'){ctx.globalAlpha=.3*Math.min(1,u.t*5)*fi;ctx.fillStyle='#2f3a66';ctx.fillRect(p.x-W/ZOOM,p.y-H/ZOOM,2*W/ZOOM,2*H/ZOOM);
    ctx.globalAlpha=.75*fi;ctx.strokeStyle='#fdfdf7';ctx.lineWidth=5;ctx.beginPath();ctx.arc(p.x,p.y,70,-Math.PI/2,-Math.PI/2+TAU*Math.max(0,1-u.t/u.dur));ctx.stroke();ctx.globalAlpha=1;} // rellotge: el temps que queda
}
function drawObj(o){
  const O=OBJS[o.kind],x=o.x,y=o.y,b=Math.sin(G.t*3+o.ph)*3;const p=G.p;const near=Math.hypot(x-p.x,y-p.y)<240;
  if(o.kind==='ateneu'){
    ctx.save();ctx.fillStyle='rgba(29,122,70,.08)';ctx.beginPath();ctx.arc(x,y,88,0,TAU);ctx.fill();ctx.setLineDash([6,8]);ctx.lineWidth=2;ctx.strokeStyle='rgba(29,122,70,.6)';ctx.stroke();ctx.restore();
    if(o.prog>0){ctx.lineWidth=7;ctx.strokeStyle='#1d7a46';ctx.beginPath();ctx.arc(x,y,88,-Math.PI/2,-Math.PI/2+TAU*o.prog/5);ctx.stroke();}
  }
  ctx.fillStyle=O.good===null?'rgba(201,138,0,.2)':(O.good?'rgba(29,122,70,.16)':'rgba(91,42,110,.2)');ctx.beginPath();ctx.arc(x,y,30+Math.sin(G.t*4+o.ph)*2,0,TAU);ctx.fill();
  ctx.save();ctx.translate(x,y+b);ctx.lineWidth=2;ctx.strokeStyle='#1a1d2e';ctx.lineJoin='round';
  if(!drawObjArt(o))switch(o.kind){
    case 'dicc':
      ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(0,-8);ctx.quadraticCurveTo(-10,-15,-21,-10);ctx.lineTo(-21,11);ctx.quadraticCurveTo(-10,6,0,12);ctx.quadraticCurveTo(10,6,21,11);ctx.lineTo(21,-10);ctx.quadraticCurveTo(10,-15,0,-8);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(0,12);ctx.stroke();ctx.strokeStyle='#1f3fbf';ctx.lineWidth=1.2;
      for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-17,-4+i*5);ctx.lineTo(-4,-2+i*5);ctx.moveTo(4,-2+i*5);ctx.lineTo(17,-4+i*5);ctx.stroke();}break;
    case 'ateneu':
      ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-20,-5);ctx.lineTo(0,-19);ctx.lineTo(20,-5);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillRect(-16,-5,32,18);ctx.strokeRect(-16,-5,32,18);ctx.beginPath();for(const cx of [-9,0,9]){ctx.moveTo(cx,-3);ctx.lineTo(cx,13);}ctx.stroke();break;
    case 'rosa':
      ctx.fillStyle='#1f3fbf';ctx.fillRect(-15,2,30,11);ctx.strokeRect(-15,2,30,11);ctx.strokeStyle='#2e7d32';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(0,2);ctx.quadraticCurveTo(-4,-6,0,-11);ctx.stroke();
      ctx.lineWidth=2;ctx.strokeStyle='#1a1d2e';ctx.fillStyle='#d8312b';for(let i=0;i<5;i++){const a=i*TAU/5;ctx.beginPath();ctx.arc(Math.cos(a)*4,-15+Math.sin(a)*4,5,0,TAU);ctx.fill();}
      ctx.beginPath();ctx.arc(0,-15,8,0,TAU);ctx.stroke();break;
    case 'mestre':
      ctx.fillStyle='#2b3a42';ctx.fillRect(-21,-14,42,26);ctx.strokeRect(-21,-14,42,26);ctx.fillStyle='#fff';ctx.font=`16px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('l·l à é',0,-1);
      ctx.strokeStyle='#9c4a12';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-14,12);ctx.lineTo(-18,20);ctx.moveTo(14,12);ctx.lineTo(18,20);ctx.stroke();break;
    case 'retol':case 'publi':{
      const pub=o.kind==='publi';ctx.font=`bold 12px ${FONT}`;const tw=ctx.measureText(o.word).width+16,hh=22;
      ctx.strokeStyle='#1a1d2e';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-tw/2+6,hh/2);ctx.lineTo(-tw/2+6,22);ctx.moveTo(tw/2-6,hh/2);ctx.lineTo(tw/2-6,22);ctx.stroke();ctx.lineWidth=2;
      ctx.fillStyle=pub?'#ffe14d':'#1f3fbf';rrect(ctx,-tw/2,-hh/2,tw,hh,4);ctx.fill();ctx.stroke();
      ctx.fillStyle=pub?'#d8312b':'#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(o.word,0,1);break;}
    case 'font':
      ctx.fillStyle='#c9ced9';ctx.beginPath();ctx.ellipse(0,8,20,7,0,0,TAU);ctx.fill();ctx.stroke();ctx.fillRect(-4,-10,8,18);ctx.strokeRect(-4,-10,8,18);
      ctx.strokeStyle='#2b8ac2';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(0,-10);ctx.quadraticCurveTo(10,-18,14,4);ctx.moveTo(0,-10);ctx.quadraticCurveTo(-10,-18,-14,4);ctx.stroke();break;
    case 'traductor':
      ctx.fillStyle='#3a3f52';rrect(ctx,-13,-20,26,38,5);ctx.fill();ctx.stroke();ctx.fillStyle='#bfe3f5';ctx.fillRect(-9,-15,18,26);
      ctx.fillStyle='#1a1d2e';ctx.font='bold 10px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('A→Z',0,-2);break;
    case 'calcs':
      ctx.fillStyle='#5b2a6e';rrect(ctx,-18,-12,36,26,5);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-18,-2);ctx.lineTo(18,-2);ctx.stroke();
      ctx.fillStyle='#ffe14d';ctx.fillRect(-4,-6,8,9);ctx.strokeRect(-4,-6,8,9);break;
    case 'altaveu':
      ctx.fillStyle='#0f6a8f';ctx.beginPath();ctx.moveTo(-16,-5);ctx.lineTo(6,-15);ctx.lineTo(6,15);ctx.lineTo(-16,5);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillRect(-21,-5,6,10);ctx.strokeRect(-21,-5,6,10);
      ctx.strokeStyle='#5b2a6e';for(const r of [12,19]){ctx.beginPath();ctx.arc(6,0,r,-.7,.7);ctx.stroke();}break;
    case 'pacte':
      ctx.fillStyle='#efe3c4';ctx.fillRect(-16,-17,32,32);ctx.strokeRect(-16,-17,32,32);ctx.strokeStyle='#5b2a6e';ctx.lineWidth=1.2;
      for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-11,-11+i*6);ctx.lineTo(11,-11+i*6);ctx.stroke();}
      ctx.fillStyle='#b3261e';ctx.beginPath();ctx.arc(8,10,7,0,TAU);ctx.fill();ctx.strokeStyle='#1a1d2e';ctx.lineWidth=1.5;ctx.stroke();break;
    case 'follet':
      ctx.fillStyle='#2e7d32';ctx.beginPath();ctx.ellipse(0,12,11,8,0,0,TAU);ctx.fill();ctx.stroke();
      ctx.fillStyle='#f1c27d';ctx.beginPath();ctx.arc(0,-2,10,0,TAU);ctx.fill();ctx.stroke();
      ctx.fillStyle='#c62828';ctx.beginPath();ctx.moveTo(-11,-6);ctx.quadraticCurveTo(2,-34,14,-26);ctx.lineTo(9,-8);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle='#1a1d2e';ctx.beginPath();ctx.arc(-4,-2,1.8,0,TAU);ctx.arc(4,-2,1.8,0,TAU);ctx.fill();
      ctx.beginPath();ctx.arc(0,3,4,.2,Math.PI-.2);ctx.stroke();
      ctx.fillStyle='#ffe14d';const tw=Math.sin(G.t*6)*2;ctx.beginPath();ctx.arc(18,-18+tw,2.5,0,TAU);ctx.arc(-17,-12-tw,2,0,TAU);ctx.fill();break;
    case 'armanova':{const Wd=WEAPONS[o.wid]||WEAPONS.dicc;const gl=6+Math.sin(G.t*6)*3;
      ctx.fillStyle='rgba(255,225,77,.5)';ctx.beginPath();ctx.arc(0,0,22+gl,0,TAU);ctx.fill();
      ctx.fillStyle=Wd.color;rrect(ctx,-18,-16,36,32,7);ctx.fill();ctx.stroke();
      ctx.fillStyle='#fff';ctx.font='800 12px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(Wd.ab,0,1);break;}
  }
  ctx.restore();
  const col=O.good===null?'#9c6b00':(O.good?'#1d7a46':'#5b2a6e');
  wtext(o.kind==='armanova'?(WEAPONS[o.wid]||WEAPONS.dicc).name:O.name,x,y-42,12,col,800);
  if(near)wtext(o.kind==='ateneu'?`${O.desc} · ${fmt1(o.prog)}/5 s`:(O.good===false?'Toca\'l per veure el tracte':O.desc),x,y+40,12,'#1a1d2e',700);
}
const NUM_MAX=120,NUM_POCS=40; // números que es dibuixen alhora, amb tot el detall i amb menys (vegeu DET)
function render(dt){
  if(state==='menu'||!G){drawMenuBg(dt);return;}
  pageCheck();const p=G.p;let ox=0,oy=0;if(G.shake>0&&state==='playing'&&!save.calm){ox=rand(-G.shake,G.shake);oy=rand(-G.shake,G.shake);}
  const ci=chapterInfo(G.chapter);const stain=clamp((40-G.vit)/40,0,1);
  drawPaper(p.x,p.y,ci.hue,ox,oy,stain,ci.i);
  if(G.arena){const A=G.arena,hw=A.w/2,hh=A.h/2,B=6000,col=PREJUDICIS[A.pi].col; // fora de la sala, fosc
    ctx.fillStyle='rgba(26,29,46,.9)';ctx.fillRect(-B,-B,2*B,B-hh);ctx.fillRect(-B,hh,2*B,B-hh);ctx.fillRect(-B,-hh,B-hw,2*hh);ctx.fillRect(hw,-hh,B-hw,2*hh);
    ctx.lineWidth=10;ctx.strokeStyle='#1a1d2e';ctx.strokeRect(-hw-5,-hh-5,A.w+10,A.h+10);ctx.lineWidth=3;ctx.strokeStyle=col;ctx.strokeRect(-hw+4,-hh+4,A.w-8,A.h-8);const sc=SALA[PREJUDICIS[A.pi].cap];if(sc&&sc.fons)sc.fons(A);}
  const hw=W/2/ZOOM+80,hh=H/2/ZOOM+80,vx0=p.x-hw,vx1=p.x+hw,vy0=p.y-hh,vy1=p.y+hh;
  const vis=(x,y,m)=>x>vx0-(m||0)&&x<vx1+(m||0)&&y>vy0-(m||0)&&y<vy1+(m||0);
  const sols=solidsIn(vx0,vy0,vx1,vy1);drawSolids(sols); // elements sòlids: per sota de les paraules, els trets i els avisos
  // portal
  if(G.portal&&martOk('portal')&&martOk('remoli')&&vis(G.portal.x,G.portal.y,90)){const P=G.portal,g=PORTAL_GEO,pw=PORTAL_W,x0=P.x-g.dx*pw,y0=P.y-g.dy*pw;
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    // el disc gira darrere l'arc i només es veu dins l'obertura (mig punt i costats rectes)
    const ax=x0+g.ax*pw,ay=y0+g.ay*pw,r=g.r*pw+2,by=y0+g.by*pw+1,R=g.dr*pw+3;
    ctx.save();ctx.beginPath();ctx.arc(ax,ay,r,Math.PI,0);ctx.lineTo(ax+r,by);ctx.lineTo(ax-r,by);ctx.closePath();ctx.clip();
    ctx.translate(P.x,P.y);ctx.rotate(G.t*1.2);ctx.drawImage(MART.remoli.img,-R,-R,2*R,2*R);ctx.restore();
    ctx.drawImage(MART.portal.img,x0,y0,pw,pw*g.h);
    wtext('Portal · capítol '+roman(P.ch),P.x,y0-12,14,'#1f3fbf',800);}
  else if(G.portal&&vis(G.portal.x,G.portal.y,60)){const P=G.portal;
    for(let i=0;i<3;i++){ctx.strokeStyle=['#1f3fbf','#ffe14d','#8a3bd1'][i];ctx.lineWidth=6-i;ctx.beginPath();ctx.arc(P.x,P.y,P.r-i*10,G.t*(2+i)+i,G.t*(2+i)+i+TAU*.75);ctx.stroke();}
    ctx.fillStyle='rgba(31,63,191,.15)';ctx.beginPath();ctx.arc(P.x,P.y,P.r,0,TAU);ctx.fill();
    wtext('Portal · capítol '+roman(P.ch),P.x,P.y-P.r-16,14,'#1f3fbf',800);}
  // arrels
  if(wartOk('pi')){const A=WART.pi;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    for(const r of G.roots){if(!vis(r.x,r.y,r.r))continue;const k=r.t/r.dur;ctx.globalAlpha=k<.7?1:Math.max(0,1-(k-.7)/.3);
      const w=2*r.r,h=w*A.fh/A.fw;wdraw('pi',Math.min(3,Math.floor(r.t/.1)),r.x-w*A.ax,r.y-h*A.ay,w,h);}
    ctx.globalAlpha=1;}
  else for(const r of G.roots){if(!vis(r.x,r.y))continue;const k=r.t/r.dur;ctx.globalAlpha=1-k*.7;ctx.strokeStyle='#2e7d32';ctx.lineWidth=3;
    for(let i=0;i<7;i++){const a=i*TAU/7;ctx.beginPath();ctx.moveTo(r.x,r.y);ctx.quadraticCurveTo(r.x+Math.cos(a+.5)*r.r*.5,r.y+Math.sin(a+.5)*r.r*.5,r.x+Math.cos(a)*r.r,r.y+Math.sin(a)*r.r);ctx.stroke();}
    ctx.globalAlpha=1;}
  // lluïssor daurada de les armes al nivell màxim (decisió de Claude): un halo als projectils i una vora a les armes d'àrea
  const mx=new Set();for(const w of G.weapons)if(w.lvl>=WEAPON_MAX)mx.add(w.id);
  const orCercle=(x,y,r,a0,a1)=>{ctx.strokeStyle='rgba(255,200,40,.85)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r,a0||0,a1===undefined?TAU:a1);ctx.stroke();};
  if(mx.has('pi'))for(const r of G.roots)if(vis(r.x,r.y,r.r))orCercle(r.x,r.y,r.r*.9);
  if(mx.has('flama'))for(const z of G.zones)if(vis(z.x,z.y,z.r))orCercle(z.x,z.y,z.r);
  // zones de foc
  // com més focs propis hi ha a la pantalla, més transparents: no han de tapar els enemics, els seus trets ni les fogueres del Dimoni
  let nz=0;for(const z of G.zones)if(vis(z.x,z.y,z.r))nz++;const za=clamp(1-(nz-3)*.07,.45,1);
  if(wartOk('flama')){const A=WART.flama; // primer tots els cercles i després totes les muntanyes: es veu més net i és més ràpid
    for(const z of G.zones){if(!vis(z.x,z.y,z.r))continue;const a=clamp(z.life/z.dur*3,0,1)*za;
      ctx.globalAlpha=a;ctx.fillStyle='rgba(255,138,31,.13)';ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,TAU);ctx.fill(); // fins on crema
      ctx.strokeStyle='rgba(216,49,43,.28)';ctx.lineWidth=2;ctx.stroke();}
    for(const z of G.zones){if(!vis(z.x,z.y,z.r))continue;ctx.globalAlpha=clamp(z.life/z.dur*3,0,1)*za;
      const w=2*z.r*A.k,h=w*A.fh/A.fw,f=(Math.floor(G.t*8+z.x*.01)%4+4)%4;qualitat(A.fw,w);wdraw('flama',f,z.x-w*A.ax,z.y-h*A.ay,w,h);}
    ctx.globalAlpha=1;}
  else for(const z of G.zones){if(!vis(z.x,z.y))continue;const a=clamp(z.life/z.dur,0,1);
    ctx.globalAlpha=.35*a+.1;ctx.fillStyle='#ff8a1f';ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,TAU);ctx.fill();
    ctx.globalAlpha=.85*a;ctx.fillStyle='#d8312b';
    for(let i=0;i<5;i++){const an=i*TAU/5+G.t*.8,rx=z.x+Math.cos(an)*z.r*.5,ry=z.y+Math.sin(an)*z.r*.5,hgt=10+6*Math.sin(G.t*12+i);
      ctx.beginPath();ctx.moveTo(rx-6,ry+5);ctx.quadraticCurveTo(rx,ry-hgt*1.4,rx+6,ry+5);ctx.closePath();ctx.fill();}
    ctx.globalAlpha=1;}
  // aura del punt volat
  const pw=G.weapons.find(w=>w.id==='punt');
  if(pw&&pw.R){if(mx.has('punt'))orCercle(p.x,p.y,pw.R+3);ctx.save();ctx.strokeStyle='rgba(61,74,115,.45)';ctx.lineWidth=2;ctx.setLineDash([2,9]);ctx.lineDashOffset=-G.t*20;ctx.beginPath();ctx.arc(p.x,p.y,pw.R,0,TAU);ctx.stroke();ctx.restore();
    ctx.fillStyle='rgba(61,74,115,.07)';ctx.beginPath();ctx.arc(p.x,p.y,pw.R,0,TAU);ctx.fill();
    if(wartOk('punt')){const A=WART.punt,w=32,h=w*A.fh/A.fw,f=Math.floor(G.t*8)%2;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
      for(let i=0;i<6;i++){const a=G.t*1.5+i*TAU/6;wdraw('punt',f,p.x+Math.cos(a)*pw.R*.7-w/2,p.y+Math.sin(a)*pw.R*.7-h*A.ay,w,h);}}
    else{ctx.fillStyle='#3d4a73';for(let i=0;i<6;i++){const a=G.t*1.5+i*TAU/6;ctx.beginPath();ctx.arc(p.x+Math.cos(a)*pw.R*.7,p.y+Math.sin(a)*pw.R*.7,3,0,TAU);ctx.fill();}}}
  // objectes
  for(const o of G.objs)if(vis(o.x,o.y,90))drawObj(o);
  // lletres
  const need=G.word[G.wi];
  for(const g of G.gems){if(!vis(g.x,g.y))continue;const s=gemSprite(g.ch,g.ch===need,g.big);ctx.drawImage(s.c,g.x-s.w/2,g.y-s.h/2,s.w,s.h);}
  // cofres
  for(const c of G.chests){if(!vis(c.x,c.y))continue;const b=Math.sin(G.t*4)*3;
    if(martOk('cofre')){const A=MART.cofre.img,w=38,h=w*A.height/A.width;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(A,c.x-w/2,c.y-h/2+b,w,h);continue;}
    ctx.fillStyle='#ffe14d';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=2.5;rrect(ctx,c.x-18,c.y-14+b,36,28,5);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(c.x-18,c.y-4+b);ctx.lineTo(c.x+18,c.y-4+b);ctx.stroke();ctx.fillStyle='#1a1d2e';ctx.fillRect(c.x-3,c.y-7+b,6,8);}
  // bassals verds de la bruixa i fogueres del dimoni: primer l'avís (cercle discontinu) i després el sprite
  // (HAZ_GEO), que apareix en 0,15 s i s'esvaeix el darrer mig segon; si no carrega, el dibuix de sempre
  for(const h of G.hazards){if(!vis(h.x,h.y,h.r*1.4))continue;if(SALA.zones[h.kind]){SALA.zones[h.kind].dibuix(h);continue;}ctx.save();
    const gm=HAZ_GEO[h.kind];
    if(h.arm<=0&&gm&&martOk(gm.art)){const A=MART[gm.art].img,fw=A.width/4,fh=A.height,sx=h.r/(gm.rx*fw),sy=h.r/(gm.ry*fw),fr=Math.floor(G.t*gm.fps+(h.ph||0))%4;
      ctx.globalAlpha=(h.max?clamp((h.max-h.life)/.15,0,1):1)*clamp(h.life/.5,0,1);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
      ctx.drawImage(A,fr*fw,0,fw,fh,h.x-gm.cx*fw*sx,h.y-gm.cy*fw*sy,fw*sx,fh*sy);ctx.restore();continue;}
    if(h.kind==='verd'){
      if(h.arm>0){ctx.strokeStyle='rgba(46,125,50,.85)';ctx.setLineDash([8,6]);ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y,h.r*(1-h.arm*.3),0,TAU);ctx.stroke();ctx.fillStyle='rgba(46,125,50,.08)';ctx.fill();}
      else{ctx.globalAlpha=clamp(h.life/.6,0,1);const pr=h.r*(1+.03*Math.sin(G.t*6+h.x));
        ctx.fillStyle='rgba(56,160,60,.38)';ctx.beginPath();ctx.arc(h.x,h.y,pr,0,TAU);ctx.fill();
        ctx.lineWidth=3;ctx.strokeStyle='rgba(27,94,32,.85)';ctx.stroke();}
      ctx.restore();continue;}
    if(h.arm>0){ctx.strokeStyle='rgba(198,40,40,.8)';ctx.setLineDash([8,6]);ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y,h.r*(1-h.arm*.3),0,TAU);ctx.stroke();ctx.fillStyle='rgba(198,40,40,.08)';ctx.fill();}
    else if(tinted('fx-foc','#ff6a1f')){const f=tinted('fx-foc','#ff6a1f');ctx.globalAlpha=clamp(h.life/3,0,1)*.9+.1;ctx.fillStyle='rgba(198,40,40,.3)';ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,TAU);ctx.fill();
      ctx.lineWidth=2;ctx.strokeStyle='rgba(120,20,20,.7)';ctx.stroke();ctx.translate(h.x,h.y);
      for(let i=0;i<2;i++){ctx.save();ctx.rotate(G.t*(i?-1.7:1.2)+i);const d=h.r*(2.1-i*.5)*(1+.06*Math.sin(G.t*11+i));ctx.drawImage(f,-d/2,-d/2,d,d);ctx.restore();}}
    else{ctx.globalAlpha=clamp(h.life/3,0,1)*.9+.1;ctx.fillStyle='rgba(198,40,40,.3)';ctx.beginPath();ctx.arc(h.x,h.y,h.r,0,TAU);ctx.fill();ctx.fillStyle='#c62828';
      for(let i=0;i<7;i++){const an=i*TAU/7+G.t,rx=h.x+Math.cos(an)*h.r*.6,ry=h.y+Math.sin(an)*h.r*.6,hg=12+7*Math.sin(G.t*14+i);ctx.beginPath();ctx.moveTo(rx-7,ry+6);ctx.quadraticCurveTo(rx,ry-hg*1.4,rx+7,ry+6);ctx.closePath();ctx.fill();}}
    ctx.restore();}
  // avisos dels caps
  for(const e of G.enemies){if(e.dead||!e.boss)continue;
    if(e.slam){const k=1-e.slam.t;ctx.save();ctx.strokeStyle='rgba(141,85,36,.85)';ctx.setLineDash([10,8]);ctx.lineWidth=4;ctx.beginPath();ctx.arc(e.x,e.y,e.slam.r,0,TAU);ctx.stroke();
      ctx.fillStyle='rgba(141,85,36,.14)';ctx.beginPath();ctx.arc(e.x,e.y,e.slam.r*k,0,TAU);ctx.fill();ctx.restore();}
    if(e.charge&&e.charge.phase==='tele'){ctx.save();ctx.translate(e.x,e.y);ctx.rotate(e.charge.a);ctx.fillStyle='rgba(216,49,43,.16)';ctx.fillRect(0,-e.r,392,e.r*2);ctx.strokeStyle='rgba(216,49,43,.6)';ctx.setLineDash([10,8]);ctx.lineWidth=2;ctx.strokeRect(0,-e.r,392,e.r*2);ctx.restore();}
    if(e.tele){ctx.save();ctx.strokeStyle='rgba(15,106,143,.7)';ctx.setLineDash([6,6]);ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.tele.x,e.tele.y,e.r*(1+e.tele.t),0,TAU);ctx.stroke();ctx.restore();}
    if(e.flute){ // flauta del Follet: ones que s'eixamplen fins al radi d'atracció i notes que pugen
      const el=e.flute.dur-e.flute.t,fade=clamp(e.flute.t/.3,0,1),col=BOSSK.follet.col;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=3;
      for(let i=0;i<3;i++){const k=(el*.7+i/3)%1;ctx.globalAlpha=(1-k)*.45*fade;ctx.beginPath();ctx.arc(e.x,e.y,e.r+k*(FLAUTA.r-e.r),0,TAU);ctx.stroke();}
      ctx.fillStyle=col;ctx.lineWidth=2;const top=bossTop(e);
      for(let i=0;i<4;i++){const k=(el*.8+i/4)%1,side=i%2?1:-1,nx=e.x+side*(e.r*.9+12+8*Math.sin(el*5+i)),ny=e.y-k*(top+30);
        ctx.globalAlpha=Math.sin(k*Math.PI)*fade;ctx.beginPath();ctx.ellipse(nx,ny,5,3.6,-.4,0,TAU);ctx.fill();
        ctx.beginPath();ctx.moveTo(nx+4.5,ny-1);ctx.lineTo(nx+4.5,ny-16);ctx.quadraticCurveTo(nx+9,ny-13,nx+11,ny-8);ctx.stroke();}
      ctx.restore();}}
  // enemics morts (ratllats)
  for(const d of G.deadFx){if(!vis(d.x,d.y,120))continue;const k=d.t/d.dur,s=d.s;if(d.fig){ctx.globalAlpha=1-k;SALA[d.fig.bk].figura(d.fig);ctx.globalAlpha=1;continue;}
    ctx.globalAlpha=1-k;ctx.drawImage(s.c,d.x-s.w/2,d.y-s.h/2-k*12,s.w,s.h);
    ctx.strokeStyle='#d8312b';ctx.lineWidth=3;ctx.beginPath();const lw=s.w*.8*Math.min(1,k*3);ctx.moveTo(d.x-s.w*.4,d.y-k*12);ctx.lineTo(d.x-s.w*.4+lw,d.y-k*12-3);ctx.stroke();ctx.globalAlpha=1;}
  // enemics
  for(const e of G.enemies){if(e.dead||!vis(e.x,e.y,e.boss?200:0))continue;
    if(e.boss){const ba=bossArt(e),sc=SALA[e.bk];if(sc&&sc.cos&&sc.cos(e,ba))continue;if(ba){if(e.invis)ctx.globalAlpha=e.flash>0?.6:.2;drawBoss(e,ba);ctx.globalAlpha=1;continue;}
      if(sc&&sc.figura){sc.figura(e);continue;}}
    const s=enemySprite(e,e.flash>0);const by=e.boss?Math.sin(G.t*3)*4:0;
    if(e.rootT>0){ctx.strokeStyle='#2e7d32';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(e.x,e.y+s.h/2,s.w*.4,6,0,0,TAU);ctx.stroke();}
    const sh=e.st==='tele'&&!save.calm?rand(-2.5,2.5):0;
    if(e.invis)ctx.globalAlpha=e.flash>0?.6:.2;
    if(e.boss){ctx.drawImage(s.c,e.x-s.w/2,e.y-s.h/2+by,s.w,s.h);ctx.globalAlpha=1;continue;}
    // peus que caminen i un lleu balanceig (decisió de Claude): atrapades o amb «Menys moviment», les paraules no es balancegen
    const st=e.rootT>0||e.st==='tele'||(G.ultFx&&G.ultFx.k==='catala')?0:Math.sin(G.t*(7+e.speed*.05)+e.id*1.7),ft=e.y+s.h/2-(e.elite?8:5),fx=s.w*.2;
    ctx.fillStyle='#1a1d2e';ctx.fillRect(e.x-fx-4+sh,ft,8,6.5-Math.max(0,st)*4);ctx.fillRect(e.x+fx-4+sh,ft,8,6.5-Math.max(0,-st)*4);
    if(save.calm||!st)ctx.drawImage(s.c,e.x-s.w/2+sh,e.y-s.h/2,s.w,s.h);
    else{ctx.translate(e.x,e.y);ctx.rotate(st*.045);ctx.drawImage(s.c,-s.w/2,-s.h/2,s.w,s.h);ctx.rotate(-st*.045);ctx.translate(-e.x,-e.y);}
    ctx.globalAlpha=1;
    if(e.st==='tele'){ctx.fillStyle='#d8312b';ctx.font='900 18px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('!',e.x,e.y-s.h/2-10);}
    if(e.elite&&e.hp<e.maxHp){const bw=s.w*.7;ctx.fillStyle='rgba(26,29,46,.25)';ctx.fillRect(e.x-bw/2,e.y+s.h/2+2,bw,4);ctx.fillStyle='#d8312b';ctx.fillRect(e.x-bw/2,e.y+s.h/2+2,bw*clamp(e.hp/e.maxHp,0,1),4);}}
  for(const e of G.enemies)if(!e.dead&&e.boss&&SALA[e.bk]&&SALA[e.bk].fx)SALA[e.bk].fx(e); // atacs dels prejudicis
  // ràfegues de vent
  if(mx.has('veles'))for(const g of G.gusts)orCercle(p.x,p.y,g.R,g.a-g.arc/2,g.a+g.arc/2);
  if(wartOk('veles')&&wartOk('veles-objecte')){const A=WART.veles,F=WART['veles-objecte'];ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    for(const g of G.gusts){const k=g.t/g.dur;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(g.a);if(Math.cos(g.a)<0)ctx.scale(1,-1);
      ctx.globalAlpha=k<.75?1:Math.max(0,(1-k)/.25);
      const fx=p.r*.6,fw=20,fh=fw*F.fh/F.fw;wdraw('veles-objecte',0,fx,-fh/2,fw,fh);
      const x0=fx+fw-1,sc=Math.max(40,g.R-x0)/A.fw;wdraw('veles',Math.min(3,Math.floor(k*4)),x0,-A.oy*sc,A.fw*sc,A.fh*sc);
      ctx.restore();}
    ctx.globalAlpha=1;}
  else for(const g of G.gusts){const k=g.t/g.dur;ctx.globalAlpha=1-k;ctx.strokeStyle='#2b8ac2';ctx.lineWidth=3;
    for(let i=0;i<4;i++){const rr=g.R*(.35+.2*i)*(.6+.4*k);ctx.beginPath();ctx.arc(p.x,p.y,rr,g.a-g.arc/2*(1-i*.12),g.a+g.arc/2*(1-i*.12));ctx.stroke();}ctx.globalAlpha=1;}
  // projectils propis
  const or=mx.size||G.ultFx?tinted('fx-orbe','#ffc828'):null;
  // primer tots els halos i després els trets, agrupats per arma: canviar d'imatge a cada dibuix és lent
  const pv=G.projs.filter(pr=>vis(pr.x,pr.y));
  if(or&&!DET.n){qualitat(or.width,or.width);for(const pr of pv)if(pr.cop||mx.has(PROJ_W[pr.kind])){const d=pr.r*5;ctx.drawImage(or,pr.x-d/2,pr.y-d/2,d,d);}}
  for(const kd of new Set(pv.map(pr=>pr.kind)))for(const pr of pv){if(pr.kind!==kd)continue;ctx.save();ctx.translate(pr.x,pr.y);
    if(pr.kind==='book'&&wartOk('dicc')){ctx.rotate(pr.rot);const A=WART.dicc,k=pr.r/10,bw=22*k,bh=bw*A.fh/A.fw;qualitat(A.fw,bw);wdraw('dicc',0,-bw/2,-bh/2,bw,bh);}
    else if(pr.kind==='book'){ctx.rotate(pr.rot);const s=pr.r/10;ctx.fillStyle='#1f3fbf';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=1.5;ctx.fillRect(-9*s,-6.5*s,18*s,13*s);ctx.strokeRect(-9*s,-6.5*s,18*s,13*s);ctx.fillStyle='#fff';ctx.fillRect(-9*s,4*s,18*s,2.5*s);ctx.fillStyle='#ffe14d';ctx.fillRect(-2*s,-6.5*s,2.5*s,10*s);}
    else if(pr.kind==='dove'&&wartOk('coloms')){ctx.rotate(Math.atan2(pr.vy,pr.vx));const A=WART.coloms,k=pr.r/11,w=22*k,h=w*A.fh/A.fw;qualitat(A.fw,w);wdraw('coloms',Math.sin(pr.flap)>0?0:1,-w/2,-h/2,w,h);}
    else if(pr.kind==='dove'){ctx.rotate(Math.atan2(pr.vy,pr.vx));const f=Math.sin(pr.flap)*5;ctx.fillStyle='#fff';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-4,-8-f);ctx.lineTo(-2,0);ctx.lineTo(-4,8+f);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.ellipse(1,0,8,4,0,0,TAU);ctx.fill();ctx.stroke();}
    else if(pr.kind==='boom'&&wartOk('apos')){ctx.rotate(pr.spin);const A=WART.apos,k=pr.r/13,w=18*k,h=w*A.fh/A.fw;qualitat(A.fw,w);wdraw('apos',0,-w/2,-h/2,w,h);}
    else if(pr.kind==='boom'){ctx.rotate(pr.spin);ctx.fillStyle='#9c4a12';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=2;const s=pr.r/13;
      ctx.beginPath();ctx.arc(0,-5*s,7*s,0,TAU);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(3*s,-1*s);ctx.quadraticCurveTo(4*s,10*s,-5*s,14*s);ctx.lineTo(-3*s,9*s);ctx.quadraticCurveTo(0,5*s,-4*s,0);ctx.closePath();ctx.fill();ctx.stroke();}
    else if(pr.kind==='lance'&&wartOk('guio')){ctx.rotate(Math.atan2(pr.vy,pr.vx));const A=WART.guio,k=pr.r/10,w=56*k,h=w*A.fh/A.fw;qualitat(A.fw,w);wdraw('guio',0,-w/2,-h/2,w,h);}
    else if(pr.kind==='lance'){ctx.rotate(Math.atan2(pr.vy,pr.vx));ctx.lineCap='round';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-22,0);ctx.lineTo(22,0);ctx.stroke();ctx.strokeStyle='#ffe14d';ctx.lineWidth=3;ctx.stroke();}
    else if(pr.kind==='accent'&&wartOk('accents')){const A=WART.accents,k=pr.r/9,w=12*k,h=w*A.fh/A.fw;qualitat(A.fw,w);wdraw('accents',pr.ch==='`'?0:1,-w/2,-h/2,w,h);} // no giren: així es distingeix l'obert del tancat
    else{ctx.rotate(Math.atan2(pr.vy,pr.vx)+(pr.ch==='´'?-.6:.6));const L=9*pr.r/9;ctx.lineCap='round';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-L,0);ctx.lineTo(L,0);ctx.stroke();ctx.strokeStyle='#2bb3e0';ctx.lineWidth=4;ctx.stroke();}
    ctx.restore();}
  // raigs de rima
  if(mx.has('rima')){ctx.lineJoin='round';for(const bo of G.bolts){ctx.globalAlpha=Math.max(0,1-bo.t/bo.dur)*.6;ctx.strokeStyle='#ffc828';ctx.lineWidth=16;ctx.beginPath();bo.pts.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.stroke();}ctx.globalAlpha=1;}
  if(wartOk('rima')){const A=WART.rima,h=34;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    for(const bo of G.bolts){const k=bo.t/bo.dur;ctx.globalAlpha=Math.min(1,(1-k)*2);
      for(let i=1;i<bo.pts.length;i++){const a=bo.pts[i-1],b=bo.pts[i],L=Math.hypot(b.x-a.x,b.y-a.y);if(L<1)continue;
        ctx.save();ctx.translate(a.x,a.y);ctx.rotate(Math.atan2(b.y-a.y,b.x-a.x));wdraw('rima',(i+Math.floor(G.t*20))%3,0,-h/2,L,h);ctx.restore();}}
    ctx.globalAlpha=1;}
  else for(const bo of G.bolts){const k=bo.t/bo.dur;ctx.globalAlpha=1-k;ctx.lineJoin='round';
    for(const [c,wd] of [['#8a3bd1',6],['#fff',2]]){ctx.strokeStyle=c;ctx.lineWidth=wd;ctx.beginPath();bo.pts.forEach((q,i)=>{const jx=i&&i<bo.pts.length-1?rand(-4,4):0;if(i===0)ctx.moveTo(q.x,q.y);else ctx.lineTo(q.x+jx,q.y+jx);});ctx.stroke();}
    ctx.globalAlpha=1;}
  // roda de Llull
  const rw=G.weapons.find(w=>w.id==='roda');
  if(rw&&rw.orbs&&rw.orbs.length){ctx.strokeStyle='rgba(122,46,143,.25)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(p.x,p.y,rw.R,0,TAU);ctx.stroke();ctx.textAlign='center';ctx.textBaseline='middle';
    if(or&&mx.has('roda'))for(const o of rw.orbs){const d=rw.orbR*4;ctx.drawImage(or,o.x-d/2,o.y-d/2,d,d);}
    if(wartOk('roda')){const im=WART.roda.img,d=rw.orbR*2*32/26;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
      for(const o of rw.orbs){ctx.save();ctx.translate(o.x,o.y);ctx.rotate(Math.atan2(o.y-p.y,o.x-p.x)+Math.PI/2);ctx.drawImage(im,-d/2,-d/2,d,d);ctx.restore();}}
    else for(const o of rw.orbs){ctx.fillStyle='#7a2e8f';ctx.strokeStyle='#1a1d2e';ctx.lineWidth=2;ctx.beginPath();ctx.arc(o.x,o.y,rw.orbR,0,TAU);ctx.fill();ctx.stroke();
      ctx.fillStyle='#fff';ctx.font=`bold ${Math.round(rw.orbR*1.2)}px ${FONT}`;ctx.fillText(o.l,o.x,o.y+1);}}
  // talls d'espasa
  if(mx.has('espasa'))for(const s of G.slashes)orCercle(p.x,p.y,s.R,s.a-s.arc/2,s.a+s.arc/2);
  if(wartOk('espasa')){const A=WART.espasa;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    for(const s of G.slashes){const k=s.t/s.dur,sc=s.R/A.R;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(s.a);if(Math.cos(s.a)<0)ctx.scale(1,-1); // el tall sempre va de dalt a baix
      ctx.globalAlpha=k<.75?1:Math.max(0,(1-k)/.25);wdraw('espasa',Math.min(3,Math.floor(k*4)),-A.cx*sc,-A.cy*sc,A.fw*sc,A.fh*sc);ctx.restore();}
    ctx.globalAlpha=1;}
  else for(const s of G.slashes){const k=s.t/s.dur;ctx.globalAlpha=1-k;ctx.strokeStyle='#b3261e';ctx.lineWidth=10*(1-k)+2;ctx.beginPath();
    ctx.arc(p.x,p.y,s.R*(.75+.25*k),s.a-s.arc/2,s.a+s.arc/2);ctx.stroke();ctx.lineWidth=2;ctx.strokeStyle='#1a1d2e';ctx.beginPath();ctx.arc(p.x,p.y,s.R*(.6+.3*k),s.a-s.arc/2*.8,s.a+s.arc/2*.8);ctx.stroke();ctx.globalAlpha=1;}
  // jugador
  // invulnerable: parpelleja o, amb «Menys moviment», es veu mig transparent
  const invb=p.inv>0&&p.dashT<=0&&!(p.ultPose>0),blink=invb&&!save.calm&&Math.floor(G.t*20)%2===0;if(invb&&save.calm)ctx.globalAlpha=.55;
  const art=ART[G.char.id],sp=SPRITES[G.char.id];
  if(!blink&&art&&art.ok&&sp){
    ctx.fillStyle='rgba(26,29,46,.18)';ctx.beginPath();ctx.ellipse(p.x,p.y+p.r*.9,p.r*1.1,p.r*.38,0,0,TAU);ctx.fill();
    const fr=p.ultPose>0?7:(p.hurtT>0?6:(p.moving?Math.floor(G.t*9)%4:4+Math.floor(G.t*2)%2));
    const BODY_H=58,k=BODY_H/sp.body,DH=sp.fh*k,DW=sp.fw*k,feet=p.y+p.r*.95;
    ctx.save();ctx.translate(p.x,feet);if(p.flip)ctx.scale(-1,1);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    ctx.drawImage(art.img,fr*sp.fw,0,sp.fw,sp.fh,-sp.cx*DW,-DH,DW,DH);ctx.restore();
    const fx=p.x+Math.cos(p.face)*(p.r+16),fy=p.y+Math.sin(p.face)*(p.r+16);ctx.save();ctx.translate(fx,fy);ctx.rotate(p.face);ctx.fillStyle='rgba(26,29,46,.55)';ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-4,-5);ctx.lineTo(-4,5);ctx.closePath();ctx.fill();ctx.restore();
  }
  else if(!blink){ctx.fillStyle='rgba(26,29,46,.18)';ctx.beginPath();ctx.ellipse(p.x,p.y+p.r*.9,p.r*.9,p.r*.35,0,0,TAU);ctx.fill();
    ctx.fillStyle=G.char.color;ctx.strokeStyle='#1a1d2e';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,TAU);ctx.fill();ctx.stroke();
    ctx.fillStyle='#fff';ctx.font=`18px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(G.char.ini,p.x,p.y+1);
    const fx=p.x+Math.cos(p.face)*(p.r+9),fy=p.y+Math.sin(p.face)*(p.r+9);ctx.save();ctx.translate(fx,fy);ctx.rotate(p.face);ctx.fillStyle='#1a1d2e';ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-4,-5);ctx.lineTo(-4,5);ctx.closePath();ctx.fill();ctx.restore();}
  ctx.globalAlpha=1;
  for(const e of G.enemies)if(!e.dead&&e.boss&&SALA[e.bk]&&SALA[e.bk].sobre)SALA[e.bk].sobre(e);
  drawSolidsDavant(sols,p);
  // cop mestre: ona inicial i dibuix propi de cada autor
  if(G.ultFx)drawCop(G.ultFx);
  if(G.ultFx&&G.ultFx.ona){const u=G.ultFx;ctx.strokeStyle=G.char.color;ctx.globalAlpha=clamp(1-u.r/u.max,0,1);ctx.lineWidth=14;ctx.beginPath();ctx.arc(u.x,u.y,u.r,0,TAU);ctx.stroke();
    ctx.strokeStyle='#ffe14d';ctx.lineWidth=5;ctx.beginPath();ctx.arc(u.x,u.y,Math.max(0,u.r-14),0,TAU);ctx.stroke();ctx.globalAlpha=1;}
  // partícules
  for(const q of G.parts){if(!vis(q.x,q.y))continue;ctx.globalAlpha=clamp(q.life/q.max,0,1);ctx.fillStyle=q.c;ctx.fillRect(q.x-q.s/2,q.y-q.s/2,q.s,q.s);}ctx.globalAlpha=1;
  // textos flotants
  ctx.textAlign='center';ctx.textBaseline='middle';
  let sobren=G.floaters.length-(DET.n?NUM_POCS:NUM_MAX); // amb massa números alhora no se'n llegeix cap: es deixen de dibuixar els de dany més antics
  for(const f of G.floaters){if(sobren-->0&&!f.bold)continue;if(!vis(f.x,f.y))continue;ctx.globalAlpha=clamp(f.life/f.max*1.5,0,1);ctx.font=`${f.bold?'800 ':'700 '}${f.size}px ${FONT}`;setLS(ctx,LSP(f.size));ctx.lineWidth=3.5;ctx.strokeStyle='rgba(253,253,247,.95)';ctx.strokeText(f.text,f.x,f.y);ctx.fillStyle=f.c;ctx.fillText(f.text,f.x,f.y);}
  ctx.globalAlpha=1;
  // projectils enemics: damunt de tot (trets propis, flames i números) i amb una vora blanca i fosca, perquè sempre es vegin
  // (observació de l'autor, 26-12-2026). Les vores es fan totes en un sol traç, que és molt més ràpid.
  ctx.textAlign='center';ctx.textBaseline='middle';
  {const glow=tinted('fx-orbe','#ff3b2f');ctx.font='bold 11px '+FONT;setLS(ctx,'0px');ctx.textAlign='center';ctx.textBaseline='middle';
  const foc=martOk('foc')?MART.foc.img:null,ffw=foc?foc.width/2:0,ff=Math.floor(G.t*10)%2;
  // els halos, tots junts i abans que els trets: canviar d'imatge a cada dibuix és lent
  if(glow&&!DET.n){qualitat(glow.width,glow.width);ctx.globalAlpha=.75;for(const b of G.eprojs)if(!SALA.bales[b.kind]&&vis(b.x,b.y)){const d=b.r*4.2;ctx.drawImage(glow,b.x-d/2,b.y-d/2,d,d);}ctx.globalAlpha=1;}
  ctx.beginPath();for(const b of G.eprojs)if(!SALA.bales[b.kind]&&vis(b.x,b.y)){ctx.moveTo(b.x+b.r+4,b.y);ctx.arc(b.x,b.y,b.r+4,0,TAU);}
  ctx.fillStyle='rgba(122,0,40,.55)';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle='#4a0018';ctx.stroke();ctx.lineWidth=2.5;ctx.strokeStyle='#fff';ctx.stroke();
  for(const b of G.eprojs){if(!vis(b.x,b.y))continue;if(SALA.bales[b.kind]){SALA.bales[b.kind](b);continue;}
    if(foc){ // bola de foc: el centre de la bola, al punt del tret; la cua, enrere
      const w=(2*b.r+2)/FOC_D,h=w*foc.height/ffw;ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));
      qualitat(ffw,w);ctx.drawImage(foc,ff*ffw,0,ffw,foc.height,-w*FOC_AX,-h/2,w,h);ctx.restore();continue;}
    ctx.fillStyle='#d8312b';ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,TAU);ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#1a1d2e';ctx.stroke();ctx.fillStyle='#fff';ctx.fillText('!',b.x,b.y+1);}}
  drawDanger();
  drawHUD();
  drawPageTurn(dt);
}
// Vora vermella quan queda menys d'un 30% de vida: com menys en queda, més es veu.
let dangerG=null,dangerK='';
function drawDanger(){
  const k=1-G.p.hp/(G.p.maxHp*.3);if(!(k>0))return;
  ctx.setTransform(DPR,0,0,DPR,0,0);const key=W+'x'+H;
  if(dangerK!==key){dangerK=key;const R=Math.hypot(W,H)/2;dangerG=ctx.createRadialGradient(W/2,H/2,R*.55,W/2,H/2,R);dangerG.addColorStop(0,'rgba(200,25,25,0)');dangerG.addColorStop(1,'rgba(200,25,25,.5)');}
  ctx.globalAlpha=clamp(.35+.5*k+(save.calm?0:.12*Math.sin(G.t*5)),0,1);ctx.fillStyle=dangerG;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
}
// Pas de pàgina en canviar de capítol i en entrar a la sala: es guarda l'última imatge abans del canvi i es gira com un full.
const PAGE_DUR=.75;let pageC=null,pageT=-1,pageKey='',pageG=null;
function pageCheck(){const key=G.chapter+(G.arena?'s':'');
  if(pageG===G&&key!==pageKey&&!save.calm){const cv=ctx.canvas;pageC=pageC||document.createElement('canvas');pageC.width=cv.width;pageC.height=cv.height;pageC.getContext('2d').drawImage(cv,0,0);pageT=0;}
  else if(pageG!==G)pageT=-1;
  pageG=G;pageKey=key;}
function drawPageTurn(dt){
  if(pageT<0||!pageC)return;pageT+=dt;const k=pageT/PAGE_DUR;if(k>=1){pageT=-1;pageC.width=pageC.height=1;return;}
  ctx.setTransform(DPR,0,0,DPR,0,0);const e=k*k*(3-2*k),x=W*(1-e),f=Math.min(W*.22,(W-x)*.5)+6; // x: plec del full; f: amplada del dors
  ctx.drawImage(pageC,0,0,Math.max(1,x/W*pageC.width),pageC.height,0,0,x,H);
  let g=ctx.createLinearGradient(x,0,x+40,0);g.addColorStop(0,'rgba(26,29,46,.35)');g.addColorStop(1,'rgba(26,29,46,0)');ctx.fillStyle=g;ctx.fillRect(x,0,40,H);
  g=ctx.createLinearGradient(x-f,0,x,0);g.addColorStop(0,'#e9e6d8');g.addColorStop(.7,'#fdfdf7');g.addColorStop(1,'#cfcbb9');ctx.fillStyle=g;ctx.fillRect(x-f,0,f,H);
  ctx.fillStyle='rgba(31,63,191,.16)';for(let y=34;y<H;y+=34)ctx.fillRect(x-f,y,f,1.2);
  ctx.fillStyle='rgba(26,29,46,.4)';ctx.fillRect(x-f,0,1.5,H);
}
function hudText(t,x,y,size,color,align,weight,maxW){ctx.font=`${weight||800} ${size}px ${FONT}`;setLS(ctx,LSP(size));ctx.textAlign=align||'left';ctx.textBaseline='middle';ctx.lineWidth=4;ctx.strokeStyle='rgba(253,253,247,.92)';
  if(maxW){ctx.strokeText(t,x,y,maxW);ctx.fillStyle=color;ctx.fillText(t,x,y,maxW);}else{ctx.strokeText(t,x,y);ctx.fillStyle=color;ctx.fillText(t,x,y);}}
function bar(x,y,w,h,k,fill,back){ctx.fillStyle=back||'rgba(26,29,46,.14)';rrect(ctx,x,y,w,h,h/2);ctx.fill();if(k>0){ctx.save();rrect(ctx,x,y,w,h,h/2);ctx.clip();ctx.fillStyle=fill;ctx.fillRect(x,y,w*clamp(k,0,1),h);ctx.restore();}ctx.lineWidth=2;ctx.strokeStyle='#1a1d2e';rrect(ctx,x,y,w,h,h/2);ctx.stroke();}
// Zona lliure entre la targeta de dalt i la fila d'armes: les fletxes i el bàner no hi entren.
const HUDBOX={top:0,bottom:0};
function edgeArrow(wx,wy,color){
  const p=G.p,dx=(wx-p.x)*ZOOM,dy=(wy-p.y)*ZOOM;if(Math.abs(dx)<W/2-20&&H/2+dy>HUDBOX.top&&H/2+dy<HUDBOX.bottom)return;const a=Math.atan2(dy,dx); // si l'objectiu és visible i el HUD no el tapa, no cal fletxa
  const m=40,sx=clamp(W/2+dx,m,W-m),sy=clamp(H/2+dy,HUDBOX.top+24,Math.max(HUDBOX.top+24,HUDBOX.bottom-24));ctx.save();ctx.translate(sx,sy);ctx.rotate(a);ctx.fillStyle=color;ctx.strokeStyle='#1a1d2e';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-8,-10);ctx.lineTo(-8,10);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
}
// Icona de cada arma al HUD: el sprite de l'arma; si no n'hi ha, l'abreviatura.
const WICON={veles:'veles-objecte'};
function weaponSlot(w,x,y,s){
  const Wd=WEAPONS[w.id],id=WICON[w.id]||w.id;
  if(w.lvl>=WEAPON_MAX){ctx.globalAlpha=save.calm?.7:.6+.25*Math.sin(G.t*3);ctx.fillStyle='#ffc828';rrect(ctx,x-4,y-4,s+8,s+8,10);ctx.fill();ctx.globalAlpha=1;}
  ctx.fillStyle='rgba(255,255,255,.92)';rrect(ctx,x,y,s,s,7);ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle=Wd.color;ctx.stroke();
  if(wartOk(id)){const A=WART[id],k=Math.min((s-8)/A.fw,(s-8)/A.fh),dw=A.fw*k,dh=A.fh*k;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';wdraw(id,0,x+(s-dw)/2,y+(s-dh)/2,dw,dh);}
  else{ctx.fillStyle=Wd.color;rrect(ctx,x+4,y+4,s-8,s-8,5);ctx.fill();ctx.fillStyle='#fff';ctx.font='800 11px '+FONT;setLS(ctx,'0px');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(Wd.ab,x+s/2,y+s/2);}
  const lt=w.lvl>=WEAPON_MAX?'MÀX':String(w.lvl);ctx.font='800 10px '+FONT;setLS(ctx,'0px');const tw=ctx.measureText(lt).width+8;
  ctx.fillStyle='#1a1d2e';rrect(ctx,x+s-tw+3,y+s-11,tw,14,4);ctx.fill();ctx.fillStyle=w.lvl>=WEAPON_MAX?'#ffe14d':'#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lt,x+s-tw/2+3,y+s-4);
}
function drawHUD(){
  ctx.setTransform(DPR,0,0,DPR,0,0);const p=G.p;const narrow=W<560;const ot=overtime();const A=G.arena;
  // ----- targeta central (capítol, rellotge, caps, vitalitat, paraula i experiència) -----
  let cw=Math.min(560,W-16),cx0=(W-cw)/2;
  if(cx0+cw>W-104){cx0=Math.min(cx0,W-104-cw);if(cx0<8){cx0=8;cw=W-112;}} // no tapis el botó de pausa
  const tapes=!!(UI.tapes&&UI.tapes.ok),gruix=narrow?11:17,pad=tapes?gruix+(narrow?5:6):12,fs=narrow?12:13,y0=8,mid=cx0+cw/2;
  const rowH=narrow?22:24,bs=narrow?18:22;
  const ch=pad+rowH*3+bs+8+14+pad-4;
  if(tapes){ctx.fillStyle='rgba(247,238,214,.95)';ctx.fillRect(cx0+4,y0+4,cw-8,ch-8);nineSlice(ctx,'tapes',null,cx0,y0,cw,ch,gruix,17);}
  else if(UI['marc-hud']&&UI['marc-hud'].ok){ctx.fillStyle='rgba(253,253,247,.92)';ctx.fillRect(cx0+2,y0+2,cw-4,ch-4);nineSlice(ctx,'marc-hud','#1a1d2e',cx0,y0,cw,ch,15);}
  else{ctx.fillStyle='rgba(253,253,247,.9)';rrect(ctx,cx0,y0,cw,ch,12);ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#1a1d2e';ctx.stroke();
    ctx.fillStyle='rgba(26,29,46,.9)';rrect(ctx,cx0+3,y0+ch,cw-3,3,1.5);ctx.fill();}
  let y=y0+pad+rowH/2;
  // fila 1: capítol o prejudici · rellotge
  const clockW=narrow?64:80;
  if(A){const P=PREJUDICIS[A.pi];
    hudText(P.name,cx0+pad,y,fs+1,P.col,'left','800',cw-pad*2-clockW);
    hudText(fmtTime(A.t),cx0+cw-pad,y,narrow?20:24,'#1a1d2e','right','800');}
  else{
    const title=ot>0?'TEMPS AFEGIT · experiència i tinta ×'+fmt1(otMul()):(narrow?'Capítol '+roman(G.chapter):'Capítol '+roman(G.chapter)+' · '+chapterInfo(G.chapter).name);
    hudText(title,cx0+pad,y,fs,ot>0?'#d8312b':'#55607d','left','700',cw-pad*2-clockW);
    if(ot>0){ctx.globalAlpha=.75+.25*Math.sin(G.t*6);hudText('+'+fmtTime(ot),cx0+cw-pad,y,narrow?20:24,'#d8312b','right','800');ctx.globalAlpha=1;}
    else hudText(fmtTime(CH_TIME-G.ct),cx0+cw-pad,y,narrow?20:24,'#1a1d2e','right','800');}
  y+=rowH;
  // fila 2: caps del capítol (o tram de tinta a la sala) · errors corregits
  if(A){const r=prejReward(A.t),nx=PREJ_REWARD.find(q=>Math.floor(A.t)<=q[0]);
    const blink=A.flash>0&&(save.calm||Math.floor(G.t*8)%2===0);
    hudText(isFinite(nx[0])?`Fins a ${fmtTime(nx[0])} → ${r} de tinta`:`Ara → ${r} de tinta`,cx0+pad,y,fs,blink?'#d8312b':'#9c6b00','left','800',cw*.62);}
  else{
    const pipW=22,px0=cx0+pad+7;
    for(let i=0;i<3;i++){const cx=px0+i*pipW,cy=y;let st='next';if(i<G.bossIdx)st=G.groups[G.bossOfIdx[i]]?'alive':'done';
      ctx.beginPath();ctx.arc(cx,cy,i===2?8:6,0,TAU);
      ctx.fillStyle=st==='done'?'#1a1d2e':(st==='alive'?'#d8312b':'#fff');ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#1a1d2e';ctx.stroke();
      if(st==='alive'){ctx.globalAlpha=.5+.5*Math.sin(G.t*8);ctx.strokeStyle='#d8312b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,12,0,TAU);ctx.stroke();ctx.globalAlpha=1;}}
    let nextTxt='';if(G.bossIdx<3)nextTxt=(G.bossIdx===2?'Gran cap':'Cap')+' en '+fmtTime(BOSS_AT[G.bossIdx]-G.ct);else if(G.portal)nextTxt='Portal obert';else if(!G.finalDown)nextTxt='Venç el gran cap';
    if(nextTxt)hudText(nextTxt,px0+pipW*2+16,y,fs,G.portal?'#1f3fbf':'#b3261e','left','800',cw*.5);}
  hudText((narrow?'':'Corregits ')+fmt(G.kills),cx0+cw-pad,y,fs,'#1a1d2e','right','700');
  y+=rowH;
  // fila 3: vitalitat de la llengua
  const vs=vitState(),vcol=vs==='viva'?'#1d7a46':(vs==='estable'?'#8a6200':'#5b2a6e');
  const vlab=narrow?'Vitalitat':'Vitalitat de la llengua';ctx.font=`800 ${fs}px ${FONT}`;setLS(ctx,LSP(fs));const lw=ctx.measureText(vlab).width+10;
  hudText(vlab,cx0+pad,y,fs,vcol,'left','800');
  const vtxt=Math.round(G.vit)+' · '+(narrow?VIT_LABEL[vs].replace('llengua ',''):VIT_LABEL[vs]);ctx.font=`800 ${fs}px ${FONT}`;const tw2=ctx.measureText(vtxt).width+10;
  const vw=Math.max(50,cw-pad*2-lw-tw2);bar(cx0+pad+lw,y-6,vw,12,G.vit/100,vs==='estable'?'#c98a00':vcol);
  for(const t of [30,70]){ctx.fillStyle='#1a1d2e';ctx.fillRect(cx0+pad+lw+vw*t/100-1,y-9,2,18);}
  hudText(vtxt,cx0+cw-pad,y,fs,vcol,'right','800');
  y+=rowH/2+4;
  // fila 4: paraula objectiu
  const L=[...G.word],gap=4,ww=L.length*(bs+gap)-gap;let lx=mid-ww/2;
  for(let i=0;i<L.length;i++){const done=i<G.wi,next=i===G.wi;ctx.fillStyle=done?'#1f3fbf':(next?'#ffe14d':'rgba(255,255,255,.95)');rrect(ctx,lx,y,bs,bs,5);ctx.fill();
    ctx.lineWidth=next?2.5:1.5;ctx.strokeStyle=done||next?'#1a1d2e':'rgba(26,29,46,.35)';ctx.stroke();
    ctx.fillStyle=done?'#fff':(next?'#1a1d2e':'rgba(26,29,46,.45)');ctx.font=`800 ${bs*.6}px ${FONT}`;setLS(ctx,'0px');ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(L[i],lx+bs/2,y+bs/2+1);lx+=bs+gap;}
  y+=bs+8;
  // fila 5: nivell i experiència
  hudText('Nv. '+G.level,cx0+pad,y+5,fs+1,'#1f3fbf','left','800');ctx.font=`800 ${fs+1}px ${FONT}`;setLS(ctx,LSP(fs+1));const nl=ctx.measureText('Nv. '+G.level).width+10;
  bar(cx0+pad+nl,y,cw-pad*2-nl,10,G.xp/G.xpNeed,'#1f3fbf');
  let wy=y0+ch+14;
  // barres de caps, just a sota de la targeta
  let shown=0;for(const gk in G.groups){if(shown>=2)break;const gi=G.groups[gk];let sum=0;for(const e of G.enemies)if(e.boss&&!e.dead&&String(e.group)===gk)sum+=Math.max(0,e.hp);if(sum<=0)continue;
    const col=gi.col||BOSSK[gi.kind].col;const bw=Math.min(420,W*.7);hudText((gi.final?'★ ':'')+gi.name,W/2,wy+4,13,col,'center','800',bw);bar(W/2-bw/2,wy+13,bw,11,sum/gi.max,col);wy+=34;shown++;}
  HUDBOX.top=wy;
  // ----- al personatge: vida, cop mestre i esquivada -----
  const pcx=W/2,pby=H/2+p.r*1.5*ZOOM,hbw=62;
  bar(pcx-hbw/2,pby,hbw,8,p.hp/p.maxHp,p.hp<p.maxHp*.3?'#b3261e':'#d8312b','rgba(255,255,255,.75)');
  const ready=G.ult>=100;
  bar(pcx-hbw/2,pby+11,hbw-12,5,G.ult/100,ready?'#ffe14d':G.char.color,'rgba(255,255,255,.75)');
  const dk=1-p.dashCd/DASH_CD;ctx.beginPath();ctx.arc(pcx+hbw/2-4,pby+13.5,4,0,TAU);ctx.fillStyle=dk>=1?'#1d7a46':'rgba(26,29,46,.25)';ctx.fill();ctx.lineWidth=1.5;ctx.strokeStyle='#1a1d2e';ctx.stroke();
  if((p.hpShow||0)>0||p.hp<p.maxHp*.3)hudText(fmt(Math.ceil(p.hp))+' / '+fmt(p.maxHp),pcx,pby+28,11,'#1a1d2e','center','800');
  if(ready){ctx.globalAlpha=.6+.4*Math.sin(G.t*8);hudText(isTouch?'COP MESTRE A PUNT!':'COP MESTRE A PUNT · ESPAI',pcx,pby+(((p.hpShow||0)>0||p.hp<p.maxHp*.3)?44:28),11,'#b3261e','center','800');ctx.globalAlpha=1;}
  // ----- fila d'armes i toms, a baix -----
  const s=narrow?34:40,sg=4,nSlots=G.maxW;
  const leftX=isTouch?10:0,availW=isTouch?W-120:W-24;
  const perRow=Math.max(1,Math.min(nSlots,Math.floor((availW+sg)/(s+sg))));
  const rows=Math.ceil(nSlots/perRow),rowW=perRow*(s+sg)-sg;
  const tomeY=H-(isTouch?16:14),slotsY=tomeY-12-rows*(s+sg);
  const bx0=isTouch?leftX:W/2-rowW/2;
  for(let i=0;i<nSlots;i++){const r=Math.floor(i/perRow),c=i%perRow,x=bx0+c*(s+sg),yy=slotsY+r*(s+sg);
    const w=G.weapons[i];
    if(w)weaponSlot(w,x,yy,s);
    else{ctx.save();ctx.fillStyle='rgba(255,255,255,.45)';rrect(ctx,x,yy,s,s,7);ctx.fill();ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(26,29,46,.4)';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();}}
  const tl=Object.keys(G.tomes).filter(id=>G.tomes[id]>0).map(id=>{const T=TOMES.find(t=>t.id===id);return T.name.replace(/^Tom d(e |')/,'')+' '+G.tomes[id];}).join(' · ');
  if(tl){ctx.font='700 11px '+FONT;setLS(ctx,LSP(11));const mw=isTouch?W-130:W-24,tw=Math.min(mw,ctx.measureText(tl).width)+16,tx=isTouch?leftX:W/2-tw/2;
    ctx.fillStyle='rgba(253,253,247,.85)';rrect(ctx,tx,tomeY-9,tw,18,9);ctx.fill();
    hudText(tl,isTouch?leftX+8:W/2,tomeY,11,'#55607d',isTouch?'left':'center','700',mw-16);}
  HUDBOX.bottom=slotsY-6;
  // ----- fletxes -----
  for(const c of G.chests)edgeArrow(c.x,c.y,'#ffe14d');
  for(const o of G.objs)if(o.kind==='ateneu')edgeArrow(o.x,o.y,'#1d7a46');
  for(const e of G.enemies)if(e.boss&&!e.dead)edgeArrow(e.x,e.y,'#d8312b');
  if(G.portal)edgeArrow(G.portal.x,G.portal.y,'#8a3bd1');
  // ----- bàner (per sota de la targeta) -----
  if(G.banner){const b=G.banner;const k=b.t/b.dur;const a=k<.1?k/.1:(k>.8?(1-k)/.2:1);ctx.globalAlpha=clamp(a,0,1);
    const by=Math.max(H*.3,HUDBOX.top+(narrow?30:40));ctx.font=`800 ${narrow?28:40}px ${FONT}`;setLS(ctx,'1px');ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=6;ctx.strokeStyle='#fdfdf7';ctx.strokeText(b.title,W/2,by,W-24);ctx.fillStyle=b.color;ctx.fillText(b.title,W/2,by,W-24);
    if(b.sub){ctx.font=`700 ${narrow?13:17}px ${FONT}`;setLS(ctx,LSP(narrow?13:17));ctx.lineWidth=4;ctx.strokeText(b.sub,W/2,by+34,W-24);ctx.fillStyle='#1a1d2e';ctx.fillText(b.sub,W/2,by+34,W-24);}ctx.globalAlpha=1;}
  // joystick
  if(joy.active){ctx.strokeStyle='rgba(26,29,46,.35)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(joy.ox,joy.oy,55,0,TAU);ctx.stroke();ctx.fillStyle='rgba(31,63,191,.45)';ctx.beginPath();ctx.arc(joy.ox+joy.dx*55,joy.oy+joy.dy*55,22,0,TAU);ctx.fill();}
}

// ----- connexió amb la resta de fitxers -----
Object.assign(L,{render});
L.sync.push(()=>{({DPR,G,H,RS,W,ZOOM,isTouch,save,state}=L);});
})(window.__lletrabonk);
