// ChromaHide – Phaser 3 Game Client  (Sprite Edition)

// ── MAP DEFINITIONS ──────────────────────────────────────────────────────────
const MAPS = [
  {
    id:0, name:'Jungle Garden', bg:0x1a3d0a, bgTop:0x0d2205, bgBot:0x2a5a12,
    palette:[0x2d6b1a,0x3a7a20,0x4a8a25,0x7ab83a,0x8b4513,0x7a4a1a,0xff4444,0xffd700,0xff69b4,0x888888,0xa0522d,0xffffff],
    objects:[
      {x:60, y:70, w:110,h:75, color:0x2d6b1a,shape:'rect'},
      {x:790,y:70, w:110,h:75, color:0x2d6b1a,shape:'rect'},
      {x:60, y:380,w:110,h:75, color:0x3a7a20,shape:'rect'},
      {x:790,y:380,w:110,h:75, color:0x3a7a20,shape:'rect'},
      {x:290,y:90, w:80, h:55, color:0x4a8a25,shape:'rect'},
      {x:590,y:90, w:80, h:55, color:0x4a8a25,shape:'rect'},
      {x:290,y:390,w:80, h:55, color:0x4a8a25,shape:'rect'},
      {x:590,y:390,w:80, h:55, color:0x4a8a25,shape:'rect'},
      {x:190,y:210,w:42, h:42, color:0xff4444,shape:'circle'},
      {x:420,y:255,w:42, h:42, color:0xffd700,shape:'circle'},
      {x:620,y:210,w:42, h:42, color:0xff69b4,shape:'circle'},
      {x:760,y:275,w:36, h:36, color:0xff4444,shape:'circle'},
      {x:195,y:330,w:36, h:36, color:0xffd700,shape:'circle'},
      {x:120,y:155,w:32, h:130,color:0x7a4a1a,shape:'rect'},
      {x:810,y:155,w:32, h:130,color:0x7a4a1a,shape:'rect'},
      {x:440,y:175,w:65, h:48, color:0x888888,shape:'rect'},
      {x:340,y:335,w:58, h:42, color:0x9a9a9a,shape:'rect'},
      {x:565,y:335,w:58, h:42, color:0x888888,shape:'rect'},
      {x:425,y:240,w:95, h:60, color:0x4a8a25,shape:'rect'},
      {x:452,y:222,w:42, h:42, color:0xff69b4,shape:'circle'},
    ]
  },
  {
    id:1, name:'Deep Aquarium', bg:0x040e2a, bgTop:0x020818, bgBot:0x0a2040,
    palette:[0xff5522,0xcc2200,0xff8844,0xcc44cc,0xaa22aa,0x2a8a3a,0xf0d090,0xff8c00,0x4488ff,0x88aaff,0x1a4a9a,0xffffff],
    objects:[
      {x:50, y:110,w:95, h:125,color:0xff5522,shape:'rect'},
      {x:815,y:110,w:95, h:125,color:0xcc2200,shape:'rect'},
      {x:340,y:80, w:85, h:105,color:0xff6633,shape:'rect'},
      {x:195,y:295,w:62, h:84, color:0xff8844,shape:'rect'},
      {x:660,y:295,w:62, h:84, color:0xff6633,shape:'rect'},
      {x:490,y:345,w:72, h:62, color:0xdd4411,shape:'rect'},
      {x:148,y:198,w:52, h:52, color:0xcc44cc,shape:'circle'},
      {x:758,y:198,w:52, h:52, color:0xaa22aa,shape:'circle'},
      {x:445,y:202,w:46, h:46, color:0xdd55dd,shape:'circle'},
      {x:275,y:195,w:22, h:135,color:0x2a8a3a,shape:'rect'},
      {x:306,y:207,w:16, h:115,color:0x1a7a2a,shape:'rect'},
      {x:625,y:185,w:22, h:145,color:0x2a8a3a,shape:'rect'},
      {x:158,y:378,w:46, h:46, color:0xff8c00,shape:'circle'},
      {x:705,y:378,w:46, h:46, color:0xff8c00,shape:'circle'},
      {x:425,y:388,w:42, h:42, color:0xffaa22,shape:'circle'},
      {x:90, y:418,w:125,h:52, color:0xe8d590,shape:'rect'},
      {x:710,y:418,w:125,h:52, color:0xd4b87a,shape:'rect'},
      {x:555,y:155,w:42, h:42, color:0x88aaff,shape:'circle'},
      {x:248,y:135,w:36, h:36, color:0x99bbff,shape:'circle'},
    ]
  },
  {
    id:2, name:'Neon Gallery', bg:0x08080f, bgTop:0x040408, bgBot:0x0e0e1a,
    palette:[0xff0066,0x00ddaa,0x00ffcc,0x6600ff,0xff6600,0xffff00,0xff00ff,0x00ff00,0x444455,0x222233,0xffffff,0xaa8833],
    objects:[
      {x:50, y:90, w:145,h:105,color:0xff0066,shape:'rect'},
      {x:765,y:90, w:145,h:105,color:0x00ddaa,shape:'rect'},
      {x:345,y:72, w:125,h:95, color:0xff6600,shape:'rect'},
      {x:50, y:335,w:145,h:105,color:0x6600ff,shape:'rect'},
      {x:765,y:335,w:145,h:105,color:0xffff00,shape:'rect'},
      {x:235,y:325,w:62, h:62, color:0xff0066,shape:'circle'},
      {x:480,y:305,w:72, h:72, color:0x00ffcc,shape:'circle'},
      {x:680,y:325,w:62, h:62, color:0xff6600,shape:'circle'},
      {x:210,y:382,w:115,h:42, color:0x444455,shape:'rect'},
      {x:442,y:372,w:115,h:42, color:0x444455,shape:'rect'},
      {x:652,y:382,w:115,h:42, color:0x444455,shape:'rect'},
      {x:198,y:188,w:165,h:16, color:0xff0066,shape:'rect'},
      {x:578,y:188,w:165,h:16, color:0x00ffcc,shape:'rect'},
      {x:378,y:368,w:135,h:16, color:0xffff00,shape:'rect'},
      {x:348,y:298,w:32, h:32, color:0xff0066,shape:'circle'},
      {x:552,y:218,w:32, h:32, color:0x6600ff,shape:'circle'},
      {x:158,y:268,w:26, h:26, color:0x00ffcc,shape:'circle'},
      {x:772,y:268,w:26, h:26, color:0xff6600,shape:'circle'},
    ]
  }
];

// ── COLOR UTILITIES ───────────────────────────────────────────────────────────
function lighten(hex, amt) {
  return ((Math.min(255,((hex>>16)&0xff)+amt)<<16)|
          (Math.min(255,((hex>>8)&0xff)+amt)<<8)|
           Math.min(255,(hex&0xff)+amt));
}
function darken(hex, amt) {
  return ((Math.max(0,((hex>>16)&0xff)-amt)<<16)|
          (Math.max(0,((hex>>8)&0xff)-amt)<<8)|
           Math.max(0,(hex&0xff)-amt));
}
function lerpColor(c1, c2, t) {
  const r1=(c1>>16)&0xff, g1=(c1>>8)&0xff, b1=c1&0xff;
  const r2=(c2>>16)&0xff, g2=(c2>>8)&0xff, b2=c2&0xff;
  return ((Math.round(r1+(r2-r1)*t)<<16)|(Math.round(g1+(g2-g1)*t)<<8)|Math.round(b1+(b2-b1)*t));
}
function clamp(v){ return Math.max(0,Math.min(255,Math.round(v))); }
function applyStress(color, stress, time) {
  if(stress<25) return color;
  const f=(stress-25)/75;
  const r=(color>>16)&0xff, g=(color>>8)&0xff, b=color&0xff;
  const osc=Math.sin(time*0.005)*f*40;
  return (clamp(r+osc)<<16)|(clamp(g-osc*0.5)<<8)|clamp(b+osc*0.8);
}

// ── ARTWORK ──────────────────────────────────────────────────────────────────
// Maps are painted once onto a canvas; the lobby preview uses the same painter.
// Object footprints and main colours match the data above, so blend scoring holds.
const css = (n, a = 1) => `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`;
function seeded(seed){ return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

function oval(ctx,x,y,rx,ry,fill,rot=0){ ctx.fillStyle=fill; ctx.beginPath(); ctx.ellipse(x,y,rx,ry,rot,0,Math.PI*2); ctx.fill(); }
function box(ctx,x,y,w,h,r,fill){ ctx.fillStyle=fill; ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fill(); }
function line(ctx,pts,color,width){
  ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(pts[0],pts[1]);
  if(pts.length===4) ctx.lineTo(pts[2],pts[3]); else ctx.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);
  ctx.stroke();
}
function vGrad(ctx,y0,y1,c0,c1){ const g=ctx.createLinearGradient(0,y0,0,y1); g.addColorStop(0,c0); g.addColorStop(1,c1); return g; }
function glow(ctx,x,y,r,color,a){
  const g=ctx.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,css(color,a)); g.addColorStop(1,css(color,0));
  ctx.fillStyle=g; ctx.fillRect(x-r,y-r,r*2,r*2);
}

// ── Jungle ──
function bgGarden(ctx,rnd){
  ctx.fillStyle=vGrad(ctx,0,540,'#10290a','#2c5416'); ctx.fillRect(0,0,960,540);
  for(let i=0;i<70;i++) oval(ctx,rnd()*960,rnd()*540,30+rnd()*60,20+rnd()*35,css(rnd()<0.5?0x1d4410:0x3b6b1c,0.22));
  glow(ctx,480,260,380,0x9ccf4a,0.16);
  // winding dirt path
  line(ctx,[-30,330,330,160,520,300],'rgba(120,92,50,0.28)',70);
  line(ctx,[520,300,720,450,990,250],'rgba(120,92,50,0.28)',70);
  for(let i=0;i<900;i++){
    const x=rnd()*960, y=rnd()*540, h=4+rnd()*9;
    line(ctx,[x,y,x+(rnd()-0.5)*7,y-h],css(rnd()<0.5?0x4f8a24:0x1f4a10,0.55),1.5);
  }
  for(let i=0;i<90;i++) oval(ctx,rnd()*960,rnd()*540,1.5,1.5,css([0xfff2a0,0xffffff,0xffb0c8][i%3],0.45));
}
function objGarden(ctx,o,rnd){
  const {x,y,w,h,color}=o, cx=x+w/2, cy=y+h/2;
  oval(ctx,cx+5,y+h-3,w*0.56,Math.max(7,h*0.16),'rgba(0,0,0,0.32)');
  if(o.shape==='circle'){                       // flower
    const r=w/2;
    for(let i=0;i<6;i++) oval(ctx,cx+Math.cos(i*1.047+0.3)*r*1.0,cy+Math.sin(i*1.047+0.3)*r*1.0,r*0.42,r*0.22,css(0x2f6d18),i*1.047+0.3);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      oval(ctx,cx+Math.cos(a)*r*0.55,cy+Math.sin(a)*r*0.55,r*0.55,r*0.36,css(darken(color,22)),a);
      oval(ctx,cx+Math.cos(a)*r*0.52,cy+Math.sin(a)*r*0.52,r*0.45,r*0.27,css(color),a);
    }
    oval(ctx,cx,cy,r*0.5,r*0.5,css(color));
    oval(ctx,cx,cy,r*0.22,r*0.22,css(darken(color,55)));
    for(let i=0;i<7;i++) oval(ctx,cx+(rnd()-0.5)*r*0.3,cy+(rnd()-0.5)*r*0.3,1.3,1.3,'#fff6b0');
  } else if(color===0x7a4a1a||color===0x8b4513){ // trunk
    box(ctx,x,y,w,h,9,css(color));
    for(const [dx,s] of [[-7,-1],[w+7,1]]) oval(ctx,x+dx-s*4,y+h-5,12,6,css(darken(color,15)));
    for(let i=0;i<14;i++){ const lx=x+4+rnd()*(w-8), ly=y+6+rnd()*(h-30); line(ctx,[lx,ly,lx+(rnd()-0.5)*4,ly+10+rnd()*18],css(darken(color,35),0.8),2); }
    box(ctx,x+3,y+4,5,h-8,3,css(lighten(color,30),0.5));
    for(let i=0;i<14;i++) oval(ctx,cx+(rnd()-0.5)*w*1.8,y+(rnd()-0.5)*20,11,6,css(rnd()<0.5?0x2d6b1a:0x4a8a25),rnd()*3);
  } else if(color===0x888888||color===0x9a9a9a){ // boulder
    ctx.fillStyle=css(color); ctx.beginPath();
    for(let i=0;i<9;i++){ const a=i/9*Math.PI*2, k=0.92+rnd()*0.16; ctx.lineTo(cx+Math.cos(a)*w*0.56*k, cy+Math.sin(a)*h*0.56*k); }
    ctx.closePath(); ctx.fill();
    oval(ctx,cx-w*0.14,cy-h*0.17,w*0.27,h*0.19,css(lighten(color,32),0.7),-0.3);
    oval(ctx,cx+w*0.1,cy+h*0.22,w*0.36,h*0.18,css(darken(color,35),0.45));
    line(ctx,[cx-4,cy-h*0.3,cx+7,cy,cx+2,cy+h*0.28],css(darken(color,55),0.6),1.5);
    for(let i=0;i<6;i++) oval(ctx,x+rnd()*w*0.45,y+rnd()*h*0.4,4,2.5,css(0x5f9a30,0.55));
  } else {                                        // bush
    box(ctx,x,y,w,h,Math.min(w,h)*0.3,css(color));
    const n=Math.round(w*h/75);
    for(let i=0;i<n;i++){
      const lx=x+rnd()*w, ly=y+rnd()*h, t=(ly-y)/h, a=rnd()*3.14;
      const c=t<0.4?lighten(color,8+rnd()*26):darken(color,rnd()*(t>0.65?30:14));
      oval(ctx,lx,ly,9,5,css(c),a);
      if(i%4===0) line(ctx,[lx-Math.cos(a)*6,ly-Math.sin(a)*6,lx+Math.cos(a)*6,ly+Math.sin(a)*6],css(darken(color,30),0.6),1);
    }
  }
}

// ── Aquarium ──
function bgAquarium(ctx,rnd){
  ctx.fillStyle=vGrad(ctx,0,540,'#0c3a66','#030b22'); ctx.fillRect(0,0,960,540);
  for(let i=0;i<7;i++){
    const x=40+i*145+rnd()*60;
    ctx.fillStyle=vGrad(ctx,0,420,'rgba(140,220,255,0.13)','rgba(140,220,255,0)');
    ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x+34,0); ctx.lineTo(x+130,440); ctx.lineTo(x+20,440); ctx.fill();
  }
  for(let i=0;i<24;i++) oval(ctx,i*42+rnd()*20,472+rnd()*14,30+rnd()*34,30+rnd()*46,'rgba(3,14,36,0.55)');
  ctx.fillStyle=vGrad(ctx,440,540,'#7d6a45','#3c3224');
  ctx.beginPath(); ctx.moveTo(0,462);
  for(let x=0;x<=960;x+=80) ctx.quadraticCurveTo(x+40,448+rnd()*28,x+80,462);
  ctx.lineTo(960,540); ctx.lineTo(0,540); ctx.fill();
  for(let i=0;i<420;i++) oval(ctx,rnd()*960,468+rnd()*72,1+rnd()*2,1+rnd(),css(rnd()<0.5?0xc9b27c:0x2a2318,0.5));
}
function objAquarium(ctx,o,rnd){
  const {x,y,w,h,color}=o, cx=x+w/2, cy=y+h/2, r=w/2;
  if(color===0xff8c00||color===0xffaa22){        // starfish
    oval(ctx,cx+4,cy+6,r,r*0.8,'rgba(0,0,0,0.3)');
    ctx.fillStyle=css(color); ctx.strokeStyle=css(color); ctx.lineWidth=8; ctx.lineJoin='round'; ctx.beginPath();
    for(let i=0;i<10;i++){ const a=i*Math.PI/5-Math.PI/2, d=i%2?r*0.45:r*1.0; ctx.lineTo(cx+Math.cos(a)*d,cy+Math.sin(a)*d); }
    ctx.closePath(); ctx.stroke(); ctx.fill();
    for(let i=0;i<5;i++){ const a=i*Math.PI*2/5-Math.PI/2; for(let k=1;k<4;k++) oval(ctx,cx+Math.cos(a)*r*0.25*k,cy+Math.sin(a)*r*0.25*k,2,2,css(lighten(color,60),0.8)); }
  } else if(color===0x88aaff||color===0x99bbff){ // jellyfish
    glow(ctx,cx,cy,r*2.2,color,0.3);
    for(let i=0;i<6;i++){ const tx=cx-r*0.65+i*r*0.26; line(ctx,[tx,cy,tx+(rnd()-0.5)*18,cy+r*0.8,tx+(rnd()-0.5)*10,cy+r*1.5],css(color,0.6),2); }
    ctx.fillStyle=css(color); ctx.beginPath(); ctx.arc(cx,cy,r,Math.PI,0); ctx.quadraticCurveTo(cx,cy+r*0.55,cx-r,cy); ctx.fill();
    oval(ctx,cx-r*0.3,cy-r*0.45,r*0.3,r*0.18,'rgba(255,255,255,0.6)',-0.4);
  } else if(o.shape==='circle'){                  // anemone
    oval(ctx,cx+3,y+h,r*0.9,7,'rgba(0,0,0,0.3)');
    for(let i=0;i<22;i++){
      const a=i/22*Math.PI*2, ex=cx+Math.cos(a)*r*(0.95+rnd()*0.15), ey=cy+Math.sin(a)*r*(0.95+rnd()*0.15);
      line(ctx,[cx,cy,cx+Math.cos(a+0.35)*r*0.6,cy+Math.sin(a+0.35)*r*0.6,ex,ey],css(color),6);
      oval(ctx,ex,ey,3.5,3.5,css(lighten(color,55)));
    }
    oval(ctx,cx,cy,r*0.62,r*0.62,css(color));
    oval(ctx,cx,cy,r*0.25,r*0.25,css(darken(color,50)));
  } else if(color===0x2a8a3a||color===0x1a7a2a){ // kelp
    const pts=[]; for(let i=0;i<=10;i++) pts.push(cx+Math.sin(i*1.1)*w*0.22);
    for(let i=0;i<10;i++) line(ctx,[pts[i],y+h-i*h/10,pts[i+1],y+h-(i+1)*h/10],css(color),w*0.55);
    for(let i=1;i<9;i++){ const s=i%2?1:-1; oval(ctx,pts[i]+s*w*0.34,y+h-i*h/10,w*0.45,6,css(i%3?color:lighten(color,22)),s*-0.7); }
  } else if(color===0xe8d590||color===0xd4b87a){ // shell bed
    oval(ctx,cx+3,y+h-4,w*0.55,h*0.22,'rgba(0,0,0,0.3)');
    box(ctx,x,y+4,w,h-4,h*0.5,css(color));
    for(let i=0;i<4;i++){
      const sx=x+18+i*(w-36)/3, sy=cy+6;
      ctx.fillStyle=css(lighten(color,18)); ctx.beginPath(); ctx.arc(sx,sy+5,13,Math.PI,0); ctx.fill();
      for(let k=0;k<5;k++) line(ctx,[sx,sy+5,sx-11+k*5.5,sy-6],css(darken(color,45),0.7),1);
    }
    for(let i=0;i<40;i++) oval(ctx,x+6+rnd()*(w-12),y+9+rnd()*(h-14),1.4,1.4,css(darken(color,35),0.6));
  } else {                                        // coral
    oval(ctx,cx+5,y+h,w*0.56,8,'rgba(0,0,0,0.32)');
    box(ctx,x,y+h*0.16,w,h*0.84,16,css(color));
    const n=Math.max(3,Math.round(w/22));
    for(let i=0;i<n;i++){
      const bx=x+(i+0.5)*w/n, top=y+rnd()*h*0.14+4;
      line(ctx,[bx,y+h*0.4,bx+(rnd()-0.5)*10,top],css(color),w/n*0.78);
      line(ctx,[bx,y+h*0.3,bx+(i%2?14:-14),top+14],css(color),7);
    }
    for(let i=0;i<w*h/230;i++){
      const px=x+6+rnd()*(w-12), py=y+h*0.22+rnd()*h*0.72;
      oval(ctx,px,py,3,3,css(darken(color,42),0.7)); oval(ctx,px-0.8,py-0.8,1.4,1.4,css(lighten(color,55),0.8));
    }
  }
}

// ── Gallery ──
function bgGallery(ctx,rnd){
  ctx.fillStyle=vGrad(ctx,0,430,'#0b0b16','#181828'); ctx.fillRect(0,0,960,430);
  for(let x=0;x<=960;x+=120) line(ctx,[x,0,x,430],'rgba(255,255,255,0.035)',2);
  ctx.fillStyle=vGrad(ctx,430,540,'#20203a','#0a0a12'); ctx.fillRect(0,430,960,110);
  line(ctx,[0,431,960,431],'rgba(150,150,220,0.35)',2);
  for(let x=-240;x<=1200;x+=96) line(ctx,[480+(x-480)*0.72,431,x,540],'rgba(150,150,220,0.14)',1);
  for(const y of [448,470,500,536]) line(ctx,[0,y,960,y],'rgba(150,150,220,0.12)',1);
  for(const x of [122,408,838]) { glow(ctx,x,40,240,0xfff1d0,0.10); box(ctx,x-18,0,36,9,3,'#3a3a52'); }
  for(let i=0;i<260;i++) oval(ctx,rnd()*960,rnd()*540,1,1,'rgba(255,255,255,0.07)');
}
function objGallery(ctx,o,rnd){
  const {x,y,w,h,color}=o, cx=x+w/2, cy=y+h/2, r=w/2;
  const plain=color===0x444455||color===0x222233;
  if(!plain) glow(ctx,cx,cy,Math.max(w,h)*0.95,color,0.22);
  if(plain){                                      // plinth
    oval(ctx,cx,y+h+3,w*0.58,8,'rgba(0,0,0,0.45)');
    box(ctx,x,y,w,h,4,vGrad(ctx,y,y+h,css(lighten(color,22)),css(darken(color,14))));
    box(ctx,x-4,y,w+8,7,2,css(lighten(color,45)));
  } else if(o.shape==='circle'){                  // glossy sculpture
    oval(ctx,cx+3,y+h+2,r*0.85,6,'rgba(0,0,0,0.4)');
    const g=ctx.createRadialGradient(cx-r*0.35,cy-r*0.4,1,cx,cy,r);
    g.addColorStop(0,css(lighten(color,120))); g.addColorStop(0.3,css(color)); g.addColorStop(0.8,css(color)); g.addColorStop(1,css(darken(color,70)));
    oval(ctx,cx,cy,r,r,g);
    ctx.strokeStyle='rgba(255,255,255,0.3)'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.ellipse(cx,cy,r*1.25,r*0.42,-0.45,0,Math.PI*2); ctx.stroke();
  } else if(h<=20){                               // neon tube
    box(ctx,x,y,w,h,h/2,css(color));
    box(ctx,x+8,y+h*0.3,w-16,h*0.28,3,'rgba(255,255,255,0.65)');
    for(const ex of [x,x+w-7]) box(ctx,ex,y-1,7,h+2,2,'#55556e');
  } else {                                        // framed artwork
    box(ctx,x-5,y-3,w+14,h+14,4,'rgba(0,0,0,0.45)');
    box(ctx,x-4,y-4,w+8,h+8,4,'#d9d4c4');
    box(ctx,x,y,w,h,2,css(color));
    ctx.save(); ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip();
    for(let i=0;i<6;i++){
      const px=x+rnd()*w, py=y+rnd()*h, c=css(i%2?lighten(color,45):darken(color,45),0.5);
      if(i%3===0) oval(ctx,px,py,10+rnd()*22,10+rnd()*22,c);
      else if(i%3===1) line(ctx,[px-40,py+rnd()*30,px,py-30,px+50,py+10],c,3+rnd()*6);
      else box(ctx,px,py,14+rnd()*30,8+rnd()*26,2,c);
    }
    ctx.restore();
    box(ctx,cx-14,y+h+8,28,7,1,'#8a8672');
  }
}

function paintMap(ctx,mapId){
  const map=MAPS[mapId], rnd=seeded(9001+mapId);
  const [bg,obj]=[[bgGarden,objGarden],[bgAquarium,objAquarium],[bgGallery,objGallery]][mapId];
  ctx.clearRect(0,0,960,540);
  bg(ctx,rnd);
  for(const o of map.objects) obj(ctx,o,rnd);
}

// ── Chameleon: greyscale so the player's paint colour can tint it ──
const CHAM_POSES = {
  circle:  { W:108, H:96,  body:[50,48,30,26], head:[75,36,17], tail:[24,56, 4,72, 22,86], curl:[22,76,10], legs:[[40,68,32,86],[62,68,70,86]] },
  rect:    { W:140, H:68,  body:[68,34,44,16], head:[112,29,15], tail:[30,38, 6,34, 10,50], curl:[19,49,9], legs:[[48,44,40,60],[90,44,98,60]] },
  diamond: { W:84,  H:130, body:[40,70,24,36], head:[48,32,17], tail:[30,96, 10,112, 30,122], curl:[31,112,10], legs:[[58,60,74,68],[56,88,72,100]] },
};
function paintChameleon(ctx,p){
  const [bx,by,rx,ry]=p.body, [hx,hy,hr]=p.head, [qx,qy,qr]=p.curl;
  const shape=(grow,color)=>{
    line(ctx,[p.tail[0],p.tail[1],p.tail[2],p.tail[3],p.tail[4],p.tail[5]],color,9+grow);
    ctx.strokeStyle=color; ctx.lineWidth=6+grow; ctx.beginPath(); ctx.arc(qx,qy,qr,Math.PI*0.5,Math.PI*2); ctx.stroke();
    for(const [a,b,c,d] of p.legs){ line(ctx,[a,b,c,d],color,7+grow); oval(ctx,c,d,5+grow/2,3.5+grow/2,color); }
    oval(ctx,bx,by,rx+grow/2,ry+grow/2,color);
    for(let i=0;i<5;i++){ const sx=bx-rx*0.6+i*rx*0.28, sy=by-ry*Math.sqrt(1-Math.pow((sx-bx)/rx,2)); oval(ctx,sx,sy,4+grow/2,5+grow/2,color); }
    ctx.strokeStyle=color; ctx.fillStyle=color; ctx.lineWidth=grow+1; ctx.lineJoin='round';
    ctx.beginPath(); ctx.moveTo(hx-hr,hy-4); ctx.lineTo(hx-hr*0.55,hy-hr-8); ctx.quadraticCurveTo(hx+hr*0.6,hy-hr-2,hx+hr+7,hy+4);
    ctx.quadraticCurveTo(hx+hr,hy+hr,hx-2,hy+hr*0.85); ctx.closePath(); ctx.fill(); ctx.stroke();
    oval(ctx,hx,hy,hr+grow/2,hr+grow/2,color);
  };
  shape(5,'#6e6e6e');
  shape(0,'#e6e6e6');
  oval(ctx,bx-rx*0.15,by-ry*0.3,rx*0.62,ry*0.45,'rgba(255,255,255,0.85)',-0.2);
  oval(ctx,bx+2,by+ry*0.55,rx*0.72,ry*0.3,'rgba(0,0,0,0.12)');
  for(let i=0;i<4;i++) line(ctx,[bx-rx*0.5+i*rx*0.3,by-ry*0.15,bx-rx*0.6+i*rx*0.3,by+ry*0.3,bx-rx*0.45+i*rx*0.3,by+ry*0.6],'rgba(0,0,0,0.14)',3);
  line(ctx,[hx+4,hy+8,hx+hr,hy+11,hx+hr+5,hy+5],'#555555',1.8);
  oval(ctx,hx+4,hy-4,9.5,9.5,'#8c8c8c'); oval(ctx,hx+4,hy-4,7.5,7.5,'#ffffff');
  oval(ctx,hx+6,hy-4,3.8,3.8,'#101010'); oval(ctx,hx+7.5,hy-5.5,1.4,1.4,'#ffffff');
}

// ── Seeker: a ranger with a wide hat and a torch ──
function paintSeeker(ctx){
  line(ctx,[52,52,72,46],'#33333a',9); oval(ctx,73,46,4,6,'#fff3b0'); glow(ctx,73,46,11,0xfff3b0,0.8);
  for(const x of [32,50]) box(ctx,x,66,10,13,4,'#2a1c14');
  box(ctx,23,38,36,34,13,'#4a0f0f'); box(ctx,25,40,32,30,11,vGrad(ctx,40,70,'#ff5a4d','#a81c1c'));
  box(ctx,25,59,32,6,1,'#2a1c14'); box(ctx,37,58,8,8,2,'#f0b429');
  oval(ctx,42,34,15,15,'#4a0f0f'); oval(ctx,42,34,13,13,'#f2c29a');
  for(const x of [37,48]){ oval(ctx,x,34,3.2,3.6,'#ffffff'); oval(ctx,x+1,34,1.7,2,'#14100c'); }
  line(ctx,[32,28,39,31],'#4a2a16',2); line(ctx,[52,28,45,31],'#4a2a16',2);
  line(ctx,[38,42,43,39,48,42],'#8a4a30',1.8);
  oval(ctx,42,24,25,8,'#4a0f0f'); oval(ctx,42,23,23,6,'#c22a22');
  box(ctx,30,8,24,17,8,'#a81c1c'); box(ctx,30,19,24,5,1,'#f0b429');
}

// ── PHASER GAME SCENE ────────────────────────────────────────────────────────
class GameScene extends Phaser.Scene {
  constructor(){ super('GameScene'); }

  // ── PRELOAD: build textures ────────────────────────────────────────────────
  preload(){
    const make=(key,w,h,paint)=>{ const t=this.textures.createCanvas(key,w,h); paint(t.getContext()); t.refresh(); };
    for(const [pose,p] of Object.entries(CHAM_POSES)) make('cham_'+pose, p.W, p.H, ctx=>paintChameleon(ctx,p));
    make('seeker', 84, 84, paintSeeker);
  }

  // ── CREATE ─────────────────────────────────────────────────────────────────
  create(){
    this.mapGfx = this.add.graphics().setDepth(1);
    this.dynGfx = this.add.graphics().setDepth(2);
    this.decGfx = this.add.graphics().setDepth(3);
    this.plrGfx = this.add.graphics().setDepth(4);
    this.fxGfx  = this.add.graphics().setDepth(5);
    this.dustGfx = this.add.graphics().setDepth(4.2);
    this.hudGfx = this.add.graphics().setDepth(6);

    const mapTex=this.textures.createCanvas('mapbg',960,540);
    paintMap(mapTex.getContext(), this.registry.get('roomState').mapId);
    mapTex.refresh();
    this.mapImg=this.add.image(0,0,'mapbg').setOrigin(0).setDepth(0);

    // sprite pools
    this.playerSprites = new Map();
    this.decoySprites  = new Map();

    // feel systems
    this.dustPuffs = [];
    this.mySpeed   = 0;

    const T=(x,y,sz,fill,ox=0,oy=0,dep=8)=>
      this.add.text(x,y,'',{fontFamily:"'Rajdhani',Arial,sans-serif",fontSize:sz+'px',fill,stroke:'#000000cc',strokeThickness:4}).setOrigin(ox,oy).setDepth(dep);

    this.tTimer = T(480,2,38,'#ffffff',0.5,0);
    this.tPhase = T(480,42,13,'#f0b429',0.5,0);
    this.tRole  = T(22,12,19,'#ffffff',0,0);
    this.tScore = T(22,35,14,'#ffd166',0,0);
    this.tRight = T(938,22,20,'#ffffff',1,0);
    this.tHint  = T(480,472,15,'#f1f0e4',0.5,1);
    this.tAb    = [0,1].map(i=>T(20+i*160,488,15,'#ffffff',0,0));
    this.tAbSub = [0,1].map(i=>T(20+i*160,508,12,'#c8cab4',0,0));

    this.nameTags=[];
    for(let i=0;i<10;i++) this.nameTags.push(
      this.add.text(0,-200,'',{fontFamily:"'Rajdhani',Arial,sans-serif",fontSize:'13px',fill:'#ffffff',backgroundColor:'#000000bb',padding:{x:5,y:2}}).setDepth(7)
    );

    this.cursors=this.input.keyboard.createCursorKeys();
    this.wasd=this.input.keyboard.addKeys({up:'W',left:'A',down:'S',right:'D'});
    const K=this.input.keyboard.addKeys('ONE,TWO,THREE,Q,F');
    this.k1=K.ONE; this.k2=K.TWO; this.k3=K.THREE; this.kQ=K.Q; this.kF=K.F;
    this.input.on('pointerdown',ptr=>this.onClick(ptr.x,ptr.y));

    this.socket   = this.registry.get('socket');
    this.myId     = this.registry.get('myId');
    this.myName   = this.registry.get('myName');
    const state   = this.registry.get('roomState');

    this.phase='prep'; this.mapId=state.mapId; this.timeLeft=0;
    this.myRole=null; this.players=new Map(); this.decoys=new Map();
    this.effects=[]; this.stress=0; this.blendPct=0;
    this.ab1End=0; this.ab2End=0;
    this.thermalList=null; this.thermalUntil=0;
    this.pingAngle=0; this.pingDist=0; this.pingUntil=0;
    this.palColors=MAPS[this.mapId].palette; this.selPalIdx=-1;
    this.lastMoveT=0; this.tagCoolUntil=0;

    this.bubbles=Array.from({length:8},(_,i)=>({
      x:70+i*120+Math.random()*60, y:450+Math.random()*70,
      r:2.5+Math.random()*4.5, spd:0.3+Math.random()*0.55,
      wobble:Math.random()*Math.PI*2
    }));
    this.dynT=0;

    state.players.forEach(p=>this.players.set(p.id,{...p}));
    const me=this.players.get(this.myId);
    if(me){ this.myRole=me.role; }
    this.wireSocket();
  }

  // ── SOCKET ─────────────────────────────────────────────────────────────────
  wireSocket(){
    const s=this.socket;
    s.on('phaseChange',({phase,state})=>{
      this.phase=phase;
      if(state) state.players.forEach(p=>{
        if(this.players.has(p.id)) Object.assign(this.players.get(p.id),p);
        else this.players.set(p.id,{...p});
      });
      const me=this.players.get(this.myId);
      if(me) this.myRole=me.role;
      this.effects=[]; this.decoys.clear();
      this.thermalList=null; this.pingUntil=0;
      // clean up decoy sprites when phase changes
      for(const img of this.decoySprites.values()) img.destroy();
      this.decoySprites.clear();
    });
    s.on('timerTick',t=>{ this.timeLeft=t; });
    s.on('playerMoved',({id,x,y})=>{ const p=this.players.get(id); if(p){p.x=x;p.y=y;} });
    s.on('playerPainted',({id,color})=>{ const p=this.players.get(id); if(p) p.color=color; });
    s.on('playerPosed',({id,pose})=>{ const p=this.players.get(id); if(p) p.pose=pose; });
    s.on('playerJoined',({player})=>this.players.set(player.id,{...player}));
    s.on('playerLeft',({id})=>{
      this.players.delete(id);
      const img=this.playerSprites.get(id);
      if(img){ img.destroy(); this.playerSprites.delete(id); }
    });
    s.on('playerCaught',({caughtId,seekerId,infected})=>{
      const p=this.players.get(caughtId);
      if(p){
        if(infected){p.role='seeker';p.alive=true;p.color=0xee3333;}else p.alive=false;
        this.addFx(p.x,p.y,'catch');
        // screen shake on any catch
        this.cameras.main.shake(280, 0.009);
        // burst of dust on catch
        for(let i=0;i<14;i++) this._emitDust(p.x, p.y, 0xff3333, 2.5);
      }
    });
    s.on('proximityUpdate',({stress,blendScore})=>{ this.stress=stress; this.blendPct=blendScore; });
    s.on('investigateResult',({caught,x,y})=>this.addFx(x,y,caught?'catch':'clear'));
    s.on('decoyPlaced',({ownerId,decoy})=>this.decoys.set(ownerId,decoy));
    s.on('decoyRemoved',({ownerId})=>{
      this.decoys.delete(ownerId);
      const img=this.decoySprites.get(ownerId);
      if(img){ img.destroy(); this.decoySprites.delete(ownerId); }
    });
    s.on('decoyPopped',({ownerId})=>{
      this.decoys.delete(ownerId);
      const img=this.decoySprites.get(ownerId);
      if(img){ img.destroy(); this.decoySprites.delete(ownerId); }
    });
    s.on('thermalVision',({hiders,duration})=>{ this.thermalList=hiders; this.thermalUntil=Date.now()+duration; });
    s.on('pingResult',({angle,dist})=>{ this.pingAngle=angle; this.pingDist=dist; this.pingUntil=Date.now()+4000; });
    s.on('abilityActivated',({playerId})=>{
      const p=this.players.get(playerId);
      if(p){
        this.addFx(p.x,p.y,'ability');
        if(playerId===this.myId) this.cameras.main.shake(120,0.004);
        for(let i=0;i<6;i++) this._emitDust(p.x,p.y,0xaa88ff,1.5);
      }
    });
    s.on('abilityUsed',({ability,cooldown})=>{
      if(ability==='decoy'||ability==='thermal') this.ab1End=Date.now()+cooldown;
      else this.ab2End=Date.now()+cooldown;
    });
  }

  // ── UPDATE ─────────────────────────────────────────────────────────────────
  update(time,delta){
    this.dynT+=delta;
    if(this.phase==='prep'||this.phase==='hunt'){ this.doMove(time,delta); this.doKeys(); }
    this.draw(time);
  }

  doMove(time,delta){
    const me=this.players.get(this.myId);
    if(!me||!me.alive) return;
    if(this.phase==='prep'&&me.role==='seeker') return;

    const maxSpd = (this.phase==='hunt'&&me.role==='hider') ? 0.68 : 3.2;
    const dt=delta/16.67;

    let tx=0,ty=0;
    if(this.cursors.left.isDown||this.wasd.left.isDown)  tx=-1;
    if(this.cursors.right.isDown||this.wasd.right.isDown) tx=1;
    if(this.cursors.up.isDown||this.wasd.up.isDown)   ty=-1;
    if(this.cursors.down.isDown||this.wasd.down.isDown) ty=1;
    if(tx&&ty){tx*=0.707;ty*=0.707;}

    // momentum – lerp velocity toward target
    if(!me._vx) me._vx=0;
    if(!me._vy) me._vy=0;
    const accel = tx||ty ? 0.22 : 0.18;
    me._vx += (tx*maxSpd - me._vx) * accel;
    me._vy += (ty*maxSpd - me._vy) * accel;

    const spd = Math.hypot(me._vx, me._vy);
    this.mySpeed = spd;

    me.x = Math.max(22,Math.min(938, me.x + me._vx*dt));
    me.y = Math.max(68,Math.min(475, me.y + me._vy*dt));

    if(spd>0.05 && time-this.lastMoveT>40){
      this.socket.emit('playerMove',{x:me.x,y:me.y});
      this.lastMoveT=time;
    }
  }

  doKeys(){
    if(this.phase==='prep'&&this.myRole==='hider'){
      if(Phaser.Input.Keyboard.JustDown(this.k1)) this.doPose('circle');
      if(Phaser.Input.Keyboard.JustDown(this.k2)) this.doPose('rect');
      if(Phaser.Input.Keyboard.JustDown(this.k3)) this.doPose('diamond');
    }
    if(this.phase==='hunt'){
      if(Phaser.Input.Keyboard.JustDown(this.kQ)) this.socket.emit('useAbility',{ability:this.myRole==='hider'?'decoy':'thermal'});
      if(Phaser.Input.Keyboard.JustDown(this.kF)) this.socket.emit('useAbility',{ability:this.myRole==='hider'?'flashBlend':'ping'});
    }
  }

  doPose(pose){ const me=this.players.get(this.myId); if(me){me.pose=pose;this.socket.emit('setPose',{pose});} }

  onClick(cx,cy){
    const me=this.players.get(this.myId);
    if(!me||!me.alive) return;
    if(this.phase==='prep'&&this.myRole==='hider'&&cy>480){
      const x0=(960-12*42)/2, idx=Math.floor((cx-x0)/42);
      const pi=Math.floor((cx-81)/48);
      if(pi>=0&&pi<3){ this.doPose(['circle','rect','diamond'][pi]); return; }
      if(idx>=0&&idx<12){ const color=this.palColors[idx]; me.color=color; this.selPalIdx=idx; this.socket.emit('paintSelf',{color}); } return;
    }
    if(this.phase==='prep'&&this.myRole==='hider'){
      for(const obj of MAPS[this.mapId].objects){
        const ocx=obj.x+obj.w/2, ocy=obj.y+obj.h/2;
        const hit=obj.shape==='circle'?Math.hypot(cx-ocx,cy-ocy)<obj.w/2+14
          :cx>obj.x-8&&cx<obj.x+obj.w+8&&cy>obj.y-8&&cy<obj.y+obj.h+8;
        if(hit){ me.color=obj.color; this.selPalIdx=-1; this.socket.emit('paintSelf',{color:obj.color}); this.addFx(ocx,ocy,'sample'); return; }
      }
    }
    if(this.phase==='hunt'&&this.myRole==='seeker'){
      const now=Date.now();
      if(now<this.tagCoolUntil) return;
      this.tagCoolUntil=now+1800;
      this.socket.emit('investigate',{x:cx,y:cy});
      this.addFx(cx,cy,'investigate');
    }
  }

  addFx(x,y,type){
    const cfg={catch:[0xff3333,75,700],clear:[0x33ff77,58,600],ability:[0xaa88ff,65,650],investigate:[0x8899ff,52,520],sample:[0xffffff,42,420]};
    const [color,maxR,ttl]=cfg[type]||cfg.clear;
    this.effects.push({x,y,maxR,color,ttl,born:Date.now()});
  }

  // ── MASTER DRAW ──────────────────────────────────────────────────────────────
  draw(time){
    this.mapGfx.clear(); this.dynGfx.clear();
    this.decGfx.clear(); this.plrGfx.clear(); this.fxGfx.clear();
    this.dustGfx.clear(); this.hudGfx.clear();
    [...this.tAb,...this.tAbSub].forEach(t=>t.setText(''));


    const blind=this.phase==='prep'&&this.myRole==='seeker';
    this.mapImg.setVisible(!blind); // seekers must not see the map while hiders set up
    if(blind){
      this.drawBlind(); this.drawHUD(time); this.hideNames(); return;
    }

    this.drawAmbient(time);
    this.drawDust();
    this.drawDecoys();
    this.drawPlayers(time);
    this.drawFx();
    this.drawHUD(time);
    this.drawNames();
    if(this.phase==='prep'&&this.myRole==='hider') this.drawPalette();
    if(this.phase==='hunt') this.drawAbBar();
    if(this.thermalList&&Date.now()<this.thermalUntil) this.drawThermal();
    if(this.pingUntil>Date.now()) this.drawPing(time);
    this.drawVignette();
  }

  // ── BLIND SCREEN ─────────────────────────────────────────────────────────────
  drawBlind(){
    this.mapGfx.fillStyle(0x0a0c08,1).fillRect(0,0,960,540);
    for(let i=5;i>0;i--) this.mapGfx.fillStyle(0x0a0a1e,0.15*i).fillEllipse(480,270,200*i,150*i);
    this.mapGfx.fillStyle(0x0f0f20,1).fillRoundedRect(310,155,340,210,18);
    this.mapGfx.lineStyle(1.5,0x333366,0.9).strokeRoundedRect(310,155,340,210,18);
    this.mapGfx.fillStyle(0x1a1a40,1).fillEllipse(480,245,180,90);
    this.mapGfx.fillStyle(0x0a0a2a,1).fillEllipse(480,245,165,78);
    this.mapGfx.fillStyle(0x112260,1).fillCircle(480,245,32);
    this.mapGfx.fillStyle(0x1a33aa,1).fillCircle(480,245,22);
    this.mapGfx.fillStyle(0x111133,1).fillCircle(480,245,14);
    this.mapGfx.fillStyle(0xffffff,0.9).fillCircle(488,238,5);
    this.mapGfx.fillStyle(0xffffff,0.4).fillCircle(474,250,2.5);
    this.mapGfx.fillStyle(0x0f0f20,0.7).fillEllipse(480,218,170,55);
    this.mapGfx.fillStyle(0x0f0f20,0.7).fillEllipse(480,272,170,55);
    this.tHint.setText('👁  LOOK AWAY  ─  Hiders are camouflaging!  Hunt starts at 0');
  }

  // ── AMBIENT MOTION ─────────────────────────────────────────────────────────
  drawAmbient(time){
    if(this.mapId===0) this.animGarden();
    if(this.mapId===1) this.animAquarium();
    if(this.mapId===2) this.animGallery(time);
  }

  // ── MAP ANIMATIONS ───────────────────────────────────────────────────────────
  animGarden(){
    const t=this.dynT*0.001;
    for(let i=0;i<7;i++){                       // drifting leaves
      const lx=(i*150+t*14)%1000-20+Math.sin(t+i)*20, ly=(i*91+t*(16+i*2))%560-10;
      this.dynGfx.fillStyle(i%2?0x9ccf4a:0xd9a63a,0.55).fillEllipse(lx,ly,11,6);
    }
    for(let i=0;i<14;i++){                      // fireflies
      const fx=(i*137)%940+10+Math.sin(t*0.7+i)*26, fy=(i*89)%400+60+Math.cos(t*0.9+i*2)*18;
      const a=0.35+0.35*Math.sin(t*2+i);
      this.dynGfx.fillStyle(0xfff2a0,a*0.25).fillCircle(fx,fy,6).fillStyle(0xfff2a0,a).fillCircle(fx,fy,1.8);
    }
  }

  animAquarium(){
    for(const b of this.bubbles){
      b.y-=b.spd; b.x+=Math.sin(b.y*0.055+b.wobble)*0.45;
      if(b.y<70){ b.y=490+Math.random()*40; b.x=70+Math.random()*820; }
      this.dynGfx.fillStyle(0x88aaff,0.07).fillCircle(b.x,b.y,b.r);
      this.dynGfx.lineStyle(1.2,0xaaccff,0.38).strokeCircle(b.x,b.y,b.r);
      this.dynGfx.fillStyle(0xffffff,0.55).fillCircle(b.x-b.r*0.3,b.y-b.r*0.3,b.r*0.28);
    }
  }

  animGallery(time){
    const t=this.dynT*0.001;
    [[160,0],[760,Math.PI]].forEach(([sx,off])=>{
      const angle=Math.sin(t*0.42+off)*0.75;
      const tx=sx+Math.sin(angle)*230, ty=300+Math.cos(angle*0.8)*90;
      this.dynGfx.fillStyle(0xffffff,0.03).fillTriangle(sx,0,tx-32,ty,tx+32,ty);
      this.dynGfx.fillStyle(0xffffff,0.015).fillTriangle(sx,0,tx-55,ty+20,tx+55,ty+20);
    });
    const p=0.5+Math.sin(t*3.5)*0.5, p2=0.5+Math.sin(t*2.8+1)*0.5;
    this.dynGfx.lineStyle(3,0xff0066,p*0.85).strokeRect(198,188,165,16);
    this.dynGfx.lineStyle(3,0x00ffcc,p2*0.85).strokeRect(578,188,165,16);
    this.dynGfx.lineStyle(3,0xffff00,(0.5+Math.sin(t*4)*0.5)*0.7).strokeRect(378,368,135,16);
    [[266,386,0xff0066],[497,376,0x00ffcc],[711,386,0xff6600]].forEach(([rx,ry,rc])=>{
      this.dynGfx.fillStyle(rc,0.06+Math.sin(t*2)*0.03).fillEllipse(rx,ry+30,80,20);
    });
  }

  // ── DECOYS (sprites) ───────────────────────────────────────────────────────
  drawDecoys(){
    for(const img of this.decoySprites.values()) img.setVisible(false);

    for(const [ownerId, d] of this.decoys){
      // ground shadow
      this.decGfx.fillStyle(0x000000,0.18).fillEllipse(d.x+2,d.y+22,54,9);
      // shimmer ring
      this.decGfx.lineStyle(2,0xffffff,0.3+Math.sin(this.dynT*0.004)*0.2).strokeCircle(d.x,d.y,30);

      if(!this.decoySprites.has(ownerId)){
        this.decoySprites.set(ownerId, this.add.image(0,-999,'cham_circle').setDepth(3.5));
      }
      const img=this.decoySprites.get(ownerId);
      img.setTexture('cham_'+(d.pose||'circle'))
         .setPosition(d.x, d.y)
         .setTint(d.color)
         .setAlpha(0.7)
         .setVisible(true);
    }
  }

  // ── PLAYERS (sprites + full animation) ────────────────────────────────────
  drawPlayers(time){
    for(const img of this.playerSprites.values()) img.setVisible(false);

    const all=[...this.players.values()];

    for(const p of all){
      // ── velocity tracking (for all players) ──
      if(p._px===undefined){ p._px=p.x; p._py=p.y; p._vx2=0; p._vy2=0; p._step=0; p._tilt=0; }
      const dvx = p.x - p._px;
      const dvy = p.y - p._py;
      p._vx2 += (dvx - p._vx2) * 0.35;
      p._vy2 += (dvy - p._vy2) * 0.35;
      p._px=p.x; p._py=p.y;
      const spd = Math.hypot(p._vx2, p._vy2);

      if(p.role==='seeker'){
        if(!p.alive) continue;

        p._step += spd * 0.5;
        p._tilt += (p._vx2 * 5 - p._tilt) * 0.15;
        const bob = spd>0.08 ? Math.sin(p._step*0.28)*3.5 : 0;
        const tilt = Phaser.Math.Clamp(p._tilt, -14, 14);
        const shadowW = 62 + Math.abs(bob)*1.2;

        // seeker color glow
        this.plrGfx.fillStyle(0xff3333,0.07).fillCircle(p.x,p.y,42);
        this.plrGfx.fillStyle(0xff3333,0.13).fillCircle(p.x,p.y,26);
        this.plrGfx.fillStyle(0x000000,0.28).fillEllipse(p.x+3,p.y+24+bob*0.3,shadowW,11);

        if(!this.playerSprites.has(p.id)){
          this.playerSprites.set(p.id, this.add.image(0,-999,'seeker').setDepth(4.5));
        }
        const img=this.playerSprites.get(p.id);
        img.setTexture('seeker')
           .setPosition(p.x, p.y+bob)
           .setAngle(tilt)
           .setScale(1.18, 1.18)
           .setFlipX(p._vx2 < -0.2)
           .clearTint().setAlpha(1).setVisible(true);

        // dust when running
        if(p.id===this.myId && spd>0.4 && Math.floor(p._step*0.28*10)%6===0){
          this._emitDust(p.x, p.y+18, 0xddbbaa, 0.9);
        }

        if(p.id===this.myId){
          const sc=0.4+Math.sin(time*0.006)*0.4;
          this.plrGfx.lineStyle(2.5,0xff4444,sc*0.8).strokeCircle(p.x,p.y,38+Math.sin(time*0.008)*3);
          this.plrGfx.lineStyle(1.5,0xff8888,sc*0.35).strokeCircle(p.x,p.y,48+Math.sin(time*0.007)*4);
        }

      } else {
        // hider
        if(!p.alive){
          this.plrGfx.fillStyle(0xffffff,0.12).fillCircle(p.x,p.y,22);
          this.plrGfx.lineStyle(1.5,0xffffff,0.22).strokeCircle(p.x,p.y,22);
          continue;
        }
        let col=p.color||0x44aa44;
        if(p.id===this.myId) col=applyStress(p.color,this.stress,time);

        // walking animation vars
        p._step += spd * 0.55;
        p._tilt += (p._vx2 * 4.5 - p._tilt) * 0.14;
        const bob   = spd>0.08 ? Math.sin(p._step*0.3)*3.0 : 0;
        const tilt  = Phaser.Math.Clamp(p._tilt, -12, 12);
        const scX   = 1 + Math.abs(p._vy2) * 0.035;
        const scY   = 1 - Math.abs(p._vy2) * 0.018;
        const shadowW = 56 - Math.abs(bob)*0.8;

        // character color glow aura

        // ground shadow (shrinks when bobbing up)
        this.plrGfx.fillStyle(0x000000,0.25).fillEllipse(p.x+2, p.y+22+bob*0.4, shadowW+6, 10);

        if(!this.playerSprites.has(p.id)){
          this.playerSprites.set(p.id, this.add.image(0,-999,'cham_circle').setDepth(4.5));
        }
        const img=this.playerSprites.get(p.id);
        img.setTexture('cham_'+(p.pose||'circle'))
           .setPosition(p.x, p.y+bob)
           .setAngle(tilt)
           .setScale(scX*1.14, scY*1.14)
           .setFlipX(p._vx2 < -0.2)
           .setTint(col)
           .setAlpha(1).setVisible(true);

        // footstep dust for all moving players
        if(spd>0.32){
          const prevSin = Math.sin((p._step-spd*0.55)*0.3);
          const currSin = Math.sin(p._step*0.3);
          if(prevSin * currSin < 0){
            this._emitDust(p.x+(Math.random()-0.5)*10, p.y+20, col, p.id===this.myId?0.85:0.55);
            if(p.id===this.myId) this._emitDust(p.x+(Math.random()-0.5)*10, p.y+20, col, 0.65);
          }
        }

        // self-indicator ring
        if(p.id===this.myId){
          this.plrGfx.lineStyle(2,0xffffff,0.22).strokeCircle(p.x,p.y,32);
          this.plrGfx.lineStyle(1,0xffffff,0.08).strokeCircle(p.x,p.y,40);
        }
        // stress pulse
        if(p.id===this.myId&&this.stress>50){
          const pulse=(this.stress-50)/50;
          this.plrGfx.lineStyle(2.5,0xff3333,pulse*0.9).strokeCircle(p.x,p.y,32+Math.sin(time*0.01)*4);
          this.plrGfx.lineStyle(1,0xff6666,pulse*0.4).strokeCircle(p.x,p.y,42+Math.sin(time*0.01+1)*5);
        }
      }
    }
  }

  // ── DUST PARTICLE EMITTER ──────────────────────────────────────────────────
  _emitDust(x, y, color, speedMult=1){
    for(let i=0;i<2;i++){
      this.dustPuffs.push({
        x: x+(Math.random()-0.5)*10,
        y: y+(Math.random()-0.5)*5,
        vx: (Math.random()-0.5)*0.7*speedMult,
        vy: -(0.15+Math.random()*0.35)*speedMult,
        r: 3.5+Math.random()*3.5,
        alpha: 0.38+Math.random()*0.2,
        decay: 0.032+Math.random()*0.018,
        color: color
      });
    }
  }

  // ── DUST DRAW ──────────────────────────────────────────────────────────────
  drawDust(){
    this.dustPuffs = this.dustPuffs.filter(d=>d.alpha>0.01);
    for(const d of this.dustPuffs){
      d.x += d.vx; d.y += d.vy;
      d.vy += 0.012;
      d.r  *= 1.045;
      d.vx *= 0.94;
      this.dustGfx.fillStyle(d.color, d.alpha);
      this.dustGfx.fillCircle(d.x, d.y, d.r);
      d.alpha -= d.decay;
    }
  }

  // ── EFFECTS ──────────────────────────────────────────────────────────────────
  drawFx(){
    const now=Date.now();
    this.effects=this.effects.filter(e=>now-e.born<e.ttl);
    for(const e of this.effects){
      const t=(now-e.born)/e.ttl, inv=1-t;
      const r=e.maxR*t;
      this.fxGfx.lineStyle(3,e.color,inv*0.75).strokeCircle(e.x,e.y,r);
      this.fxGfx.lineStyle(1.5,lighten(e.color,80),inv*0.4).strokeCircle(e.x,e.y,r*0.6);
      if(t<0.4){
        this.fxGfx.fillStyle(e.color,inv*0.22).fillCircle(e.x,e.y,r*0.45);
        this.fxGfx.fillStyle(0xffffff,inv*0.1).fillCircle(e.x,e.y,r*0.22);
      }
    }
  }

  // ── HUD ──────────────────────────────────────────────────────────────────────
  hudPanel(x,y,w,h,accent){
    this.hudGfx.fillStyle(0x0c0e0a,0.78).fillRoundedRect(x,y,w,h,4);
    if(accent!==undefined) this.hudGfx.fillStyle(accent,1).fillRect(x,y,4,h);
  }

  drawHUD(time){
    const total={prep:30,hunt:90,results:10}[this.phase]||30;
    const pct=Phaser.Math.Clamp(this.timeLeft/total,0,1);
    const bc=pct>0.5?0x8fd14f:pct>0.25?0xf0b429:0xff5a4d;
    this.hudPanel(10,8,150,50,this.myRole==='seeker'?0xff5a4d:0x8fd14f);
    this.hudPanel(400,4,160,58);
    this.hudPanel(820,12,130,40,0xf0b429);
    this.hudGfx.fillStyle(0x000000,0.6).fillRect(410,58,140,4);
    this.hudGfx.fillStyle(bc,1).fillRect(410,58,140*pct,4);

    const m=Math.floor(this.timeLeft/60), s=this.timeLeft%60;
    this.tTimer.setText(`${m}:${s.toString().padStart(2,'0')}`);
    this.tPhase.setText(this.phase==='prep'?'PREP PHASE':this.phase==='hunt'?'HUNT PHASE':'');

    const me=this.players.get(this.myId);
    if(me){
      const rc=me.role==='seeker'?'#ff6666':'#66ff44';
      this.tRole.setColor(rc).setText(me.role==='seeker'?'SEEKER':'HIDER');
      this.tScore.setText(`SCORE  ${me.score||0}`);
    }

    if(this.myRole==='hider'&&this.phase==='hunt'){
      const bc2=this.blendPct>70?'#44ff77':this.blendPct>40?'#ffd700':'#ff4444';
      this.tRight.setColor(bc2).setText(`BLEND  ${this.blendPct}%`);
      if(this.stress>25){
        const a=((this.stress-25)/75)*0.12;
        this.hudGfx.fillStyle(0xff0000,a).fillRect(0,0,960,540);
        this.hudGfx.lineStyle(20,0xff0000,a*2.5).strokeRect(0,0,960,540);
      }
    } else if(this.myRole==='seeker'){
      const h=[...this.players.values()].filter(p=>p.role==='hider'&&p.alive).length;
      this.tRight.setColor('#ffffff').setText(`HIDING  ${h}`);
    } else { this.tRight.setText(this.phase==='hunt'?`BLEND  ${this.blendPct}%`:'PAINT UP'); }

    if(this.phase==='prep') this.tHint.setText(this.myRole==='hider'?'Click scenery or a swatch to paint  ·  Pick a pose with 1 2 3':'Waiting for hunt phase…');
    else if(this.phase==='hunt') this.tHint.setText(this.myRole==='seeker'?'Click to investigate  ·  Q = Thermal Vision  ·  F = Acoustic Ping':'Stay still!  ·  Q = Drop Decoy  ·  F = Flash Blend');
    else this.tHint.setText('');
    if(this.tHint.text){
      const w=this.tHint.width+24;
      this.hudPanel(480-w/2,452,w,22);
    }
  }

  // ── NAME TAGS ───────────────────────────────────────────────────────────────
  drawNames(){
    let i=0;
    for(const p of this.players.values()){
      if(i>=this.nameTags.length) break;
      const t=this.nameTags[i++];
      const show=this.phase==='prep'||p.id===this.myId||p.role==='seeker';
      if(!show||!p.alive){t.setVisible(false);continue;}
      t.setText(p.name+(p.id===this.myId?' ★':''));
      t.setPosition(p.x-t.width/2, p.y-42);
      t.setVisible(true);
    }
    for(;i<this.nameTags.length;i++) this.nameTags[i].setVisible(false);
  }
  hideNames(){ this.nameTags.forEach(t=>t.setVisible(false)); }

  // ── PALETTE ─────────────────────────────────────────────────────────────────
  drawPalette(){
    const sw=36,gap=6,ph=34,cols=12,totalW=cols*(sw+gap)-gap;
    const x0=(960-totalW)/2, y0=492;
    this.hudGfx.fillStyle(0x000000,0.8).fillRoundedRect(x0-12,y0-10,totalW+24,ph+20,10);
    this.hudGfx.lineStyle(1,0x333355,0.8).strokeRoundedRect(x0-12,y0-10,totalW+24,ph+20,10);
    this.palColors.forEach((c,i)=>{
      const bx=x0+i*(sw+gap), by=y0;
      const isSel=i===this.selPalIdx;
      this.hudGfx.fillStyle(0x000000,0.35).fillRoundedRect(bx+2,by+3,sw,ph,5);
      this.hudGfx.fillStyle(c,1).fillRoundedRect(bx,by,sw,ph,5);
      this.hudGfx.fillStyle(lighten(c,80),0.3).fillRoundedRect(bx+3,by+3,sw-6,ph*0.38,3);
      if(isSel){ this.hudGfx.lineStyle(2.5,0xffffff,1).strokeRoundedRect(bx-3,by-3,sw+6,ph+6,7); }
    });
    const me=this.players.get(this.myId);
    if(me){
      ['circle','rect','diamond'].forEach((pose,i)=>{
        const bx=x0-150+i*48,by=y0+1, mx=bx+22, my=by+16;
        const active=me.pose===pose;
        this.hudGfx.fillStyle(active?0xf0b429:0x14170f,0.95).fillRoundedRect(bx,by,44,ph-2,5);
        this.hudGfx.fillStyle(active?0x1b1500:0xf1f0e4,1);
        if(pose==='circle') this.hudGfx.fillCircle(mx,my,9);
        else if(pose==='rect') this.hudGfx.fillRoundedRect(mx-14,my-6,28,12,3);
        else this.hudGfx.fillTriangle(mx-9,my,mx,my-12,mx+9,my).fillTriangle(mx-9,my,mx,my+12,mx+9,my);
      });
    }
  }

  // ── ABILITY BAR ──────────────────────────────────────────────────────────────
  drawAbBar(){
    const me=this.players.get(this.myId);
    if(!me||!me.alive) return;
    const now=Date.now(), isH=this.myRole==='hider';
    const slots=isH
      ? [['Q  DECOY',this.ab1End,55000,0xb48ce0],['F  FLASH BLEND',this.ab2End,40000,0x5aa9e0]]
      : [['Q  THERMAL',this.ab1End,28000,0xff5a4d],['F  PING',this.ab2End,18000,0xf0b429]];
    slots.forEach(([name,end,total,col],i)=>{
      const x=10+i*160, y=482, ready=now>=end;
      this.hudPanel(x,y,150,50,ready?col:0x555555);
      if(!ready) this.hudGfx.fillStyle(col,0.3).fillRect(x+4,y,146*Phaser.Math.Clamp(1-(end-now)/total,0,1),50);
      this.tAb[i].setText(name).setAlpha(ready?1:0.6);
      this.tAbSub[i].setText(ready?'READY':Math.ceil((end-now)/1000)+'s');
    });
  }

  // ── THERMAL VISION ───────────────────────────────────────────────────────────
  drawThermal(){
    for(const h of this.thermalList){
      this.fxGfx.fillStyle(0xff1100,0.12).fillCircle(h.x,h.y,38);
      this.fxGfx.fillStyle(0xff3300,0.35).fillCircle(h.x,h.y,26);
      this.fxGfx.lineStyle(2,0xff6600,0.9).strokeCircle(h.x,h.y,26);
      this.fxGfx.lineStyle(1,0xffaa00,0.4).strokeCircle(h.x,h.y,36);
    }
  }

  // ── ACOUSTIC PING ─────────────────────────────────────────────────────────
  drawPing(time){
    const me=this.players.get(this.myId); if(!me) return;
    const pulse=0.4+Math.sin(time*0.013)*0.6;
    this.fxGfx.lineStyle(3,0xffff00,pulse*0.7).strokeCircle(me.x,me.y,44);
    this.fxGfx.lineStyle(1,0xffff00,pulse*0.3).strokeCircle(me.x,me.y,56);
    const tx=me.x+Math.cos(this.pingAngle)*92, ty=me.y+Math.sin(this.pingAngle)*92;
    this.fxGfx.lineStyle(2,0xffff00,pulse*0.6).lineBetween(me.x+Math.cos(this.pingAngle)*44,me.y+Math.sin(this.pingAngle)*44,tx,ty);
    this.fxGfx.fillStyle(0xffff00,pulse).fillTriangle(
      tx,ty,
      tx-Math.cos(this.pingAngle-0.42)*18,ty-Math.sin(this.pingAngle-0.42)*18,
      tx-Math.cos(this.pingAngle+0.42)*18,ty-Math.sin(this.pingAngle+0.42)*18
    );
  }

  // ── VIGNETTE + SPEED OVERLAY ──────────────────────────────────────────────
  drawVignette(){
    // base vignette
    for(let i=0;i<6;i++){
      const m=i*22, a=0.07-i*0.009;
      this.hudGfx.lineStyle(28,0x000000,a).strokeRect(m,m,960-m*2,540-m*2);
    }
    // speed vignette — darkens edges when running fast
    const spdFactor = Phaser.Math.Clamp((this.mySpeed-0.5)/2.5, 0, 1);
    if(spdFactor>0.05){
      for(let i=0;i<4;i++){
        const m=i*18;
        this.hudGfx.lineStyle(36,0x000000, spdFactor*0.18*(1-i*0.2)).strokeRect(m,m,960-m*2,540-m*2);
      }
    }
    // speed chromatic fringe — very subtle cyan tinge at left/right edges when fast
    if(spdFactor>0.5){
      const ca=spdFactor*0.04;
      this.hudGfx.fillStyle(0x0088ff,ca).fillRect(0,0,18,540);
      this.hudGfx.fillStyle(0xff2200,ca).fillRect(942,0,18,540);
    }
  }
}
