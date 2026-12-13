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

// ── PHASER GAME SCENE ────────────────────────────────────────────────────────
class GameScene extends Phaser.Scene {
  constructor(){ super('GameScene'); }

  // ── PRELOAD: build Canvas 2D textures ──────────────────────────────────────
  preload(){
    this._texChamCircle();
    this._texChamRect();
    this._texChamDiamond();
    this._texSeeker();
  }

  // White-grey chameleon – coiled pose  (96 × 94)
  _texChamCircle(){
    const W=96, H=94;
    const tex = this.textures.createCanvas('cham_circle', W, H);
    const ctx = tex.getContext();
    const cx=48, cy=42, bx=33, by=28;

    // tail (drawn first, behind body)
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,0.35)'; ctx.shadowBlur=5; ctx.shadowOffsetX=2; ctx.shadowOffsetY=3;
    ctx.strokeStyle='#9a9a9a'; ctx.lineWidth=11; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.beginPath();
    ctx.moveTo(cx-bx+2, cy+7);
    ctx.bezierCurveTo(cx-bx-12, cy+22, cx-bx-18, cy+42, cx-bx-4, cy+50);
    ctx.bezierCurveTo(cx-bx+10, cy+56, cx-bx+18, cy+48, cx-bx+12, cy+38);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle='#cccccc'; ctx.lineWidth=5; ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(cx-bx+2, cy+7);
    ctx.bezierCurveTo(cx-bx-12, cy+22, cx-bx-18, cy+42, cx-bx-4, cy+50);
    ctx.bezierCurveTo(cx-bx+10, cy+56, cx-bx+18, cy+48, cx-bx+12, cy+38);
    ctx.stroke();

    // body
    ctx.save();
    const bg = ctx.createRadialGradient(cx-10, cy-11, 1, cx, cy, bx+5);
    bg.addColorStop(0,'#ffffff'); bg.addColorStop(0.42,'#e4e4e4');
    bg.addColorStop(0.78,'#b8b8b8'); bg.addColorStop(1,'#888888');
    ctx.shadowColor='rgba(0,0,0,0.45)'; ctx.shadowBlur=10; ctx.shadowOffsetX=3; ctx.shadowOffsetY=5;
    ctx.fillStyle=bg;
    ctx.beginPath(); ctx.ellipse(cx,cy,bx,by,0,0,Math.PI*2); ctx.fill();
    ctx.restore();
    // bottom shade
    ctx.fillStyle='rgba(70,70,70,0.28)';
    ctx.beginPath(); ctx.ellipse(cx+1,cy+by*0.48,bx*0.8,by*0.38,0,0,Math.PI*2); ctx.fill();

    // dorsal spines
    for(let i=0;i<5;i++){
      const sx=cx-15+i*7.5, sh=9+i*2*(i<2?1:-1);
      ctx.fillStyle='#888888';
      ctx.beginPath(); ctx.moveTo(sx-3.5,cy-by+1); ctx.lineTo(sx+3.5,cy-by+1); ctx.lineTo(sx,cy-by-sh+1); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#d0d0d0';
      ctx.beginPath(); ctx.moveTo(sx-1,cy-by+1); ctx.lineTo(sx+1,cy-by+1); ctx.lineTo(sx,cy-by-sh*0.5+1); ctx.closePath(); ctx.fill();
    }
    // scale dots
    ctx.fillStyle='rgba(255,255,255,0.2)';
    for(let r=0;r<3;r++) for(let c=0;c<4;c++){
      ctx.beginPath(); ctx.arc(cx-13+c*9+(r%2)*4.5, cy-3+r*9, 2, 0, Math.PI*2); ctx.fill();
    }

    // head
    const hcx=cx+bx*0.88, hcy=cy-by*0.32;
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,0.4)'; ctx.shadowBlur=7; ctx.shadowOffsetX=2; ctx.shadowOffsetY=3;
    ctx.fillStyle='#888888';
    ctx.beginPath(); ctx.arc(hcx+2,hcy+2,16,0,Math.PI*2); ctx.fill();
    const hg=ctx.createRadialGradient(hcx-5,hcy-7,1,hcx,hcy,15);
    hg.addColorStop(0,'#ffffff'); hg.addColorStop(0.55,'#dddddd'); hg.addColorStop(1,'#aaaaaa');
    ctx.fillStyle=hg;
    ctx.beginPath(); ctx.arc(hcx,hcy,14,0,Math.PI*2); ctx.fill();
    ctx.restore();
    // casque
    ctx.fillStyle='#909090';
    ctx.beginPath(); ctx.moveTo(hcx-10,hcy-11); ctx.lineTo(hcx+10,hcy-11); ctx.lineTo(hcx,hcy-25); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#c8c8c8';
    ctx.beginPath(); ctx.moveTo(hcx-5,hcy-13); ctx.lineTo(hcx+4,hcy-13); ctx.lineTo(hcx,hcy-22); ctx.closePath(); ctx.fill();

    // eye
    const ex=hcx+8, ey=hcy-5;
    ctx.fillStyle='#555566'; ctx.beginPath(); ctx.arc(ex+1,ey+1,10,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#eeeeee'; ctx.beginPath(); ctx.arc(ex,ey,8.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#0d1428'; ctx.beginPath(); ctx.arc(ex,ey,5.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#020408'; ctx.beginPath(); ctx.arc(ex,ey,3,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(ex+2.5,ey-2.5,2.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.4)'; ctx.beginPath(); ctx.arc(ex-2,ey+2,1.2,0,Math.PI*2); ctx.fill();

    // legs
    ctx.strokeStyle='#9a9a9a'; ctx.lineWidth=5; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(cx+10,cy+by-2); ctx.lineTo(cx+18,cy+by+13); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx-5,cy+by-2); ctx.lineTo(cx-14,cy+by+13); ctx.stroke();
    ctx.strokeStyle='#cccccc'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(cx+9,cy+by-2); ctx.lineTo(cx+16,cy+by+12); ctx.stroke();

    tex.refresh();
  }

  // White-grey chameleon – stretched rect pose  (126 × 54)
  _texChamRect(){
    const W=126, H=54;
    const tex = this.textures.createCanvas('cham_rect', W, H);
    const ctx = tex.getContext();
    const cx=56, cy=25, bx=44, by=16;

    // tail
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,0.3)'; ctx.shadowBlur=4; ctx.shadowOffsetX=2; ctx.shadowOffsetY=2;
    ctx.strokeStyle='#9a9a9a'; ctx.lineWidth=10; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.beginPath();
    ctx.moveTo(cx-bx+2, cy+4);
    ctx.bezierCurveTo(cx-bx-10, cy+14, cx-bx-14, cy+28, cx-bx-2, cy+34);
    ctx.bezierCurveTo(cx-bx+8, cy+38, cx-bx+16, cy+32, cx-bx+10, cy+24);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle='#cccccc'; ctx.lineWidth=4.5; ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(cx-bx+2, cy+4);
    ctx.bezierCurveTo(cx-bx-10, cy+14, cx-bx-14, cy+28, cx-bx-2, cy+34);
    ctx.bezierCurveTo(cx-bx+8, cy+38, cx-bx+16, cy+32, cx-bx+10, cy+24);
    ctx.stroke();

    // body
    ctx.save();
    const bg=ctx.createRadialGradient(cx-14,cy-8,1,cx-6,cy,bx+4);
    bg.addColorStop(0,'#ffffff'); bg.addColorStop(0.4,'#e4e4e4');
    bg.addColorStop(0.78,'#b8b8b8'); bg.addColorStop(1,'#888888');
    ctx.shadowColor='rgba(0,0,0,0.4)'; ctx.shadowBlur=8; ctx.shadowOffsetX=3; ctx.shadowOffsetY=4;
    ctx.fillStyle=bg;
    ctx.beginPath(); ctx.ellipse(cx,cy,bx,by,0,0,Math.PI*2); ctx.fill();
    ctx.restore();
    ctx.fillStyle='rgba(70,70,70,0.28)';
    ctx.beginPath(); ctx.ellipse(cx,cy+by*0.45,bx*0.82,by*0.38,0,0,Math.PI*2); ctx.fill();

    // dorsal spines (6 for wide body)
    for(let i=0;i<6;i++){
      const sx=cx-bx*0.7+i*bx*0.26, sh=8+i*1.8*(i<3?1:-1);
      ctx.fillStyle='#888888';
      ctx.beginPath(); ctx.moveTo(sx-3,cy-by+1); ctx.lineTo(sx+3,cy-by+1); ctx.lineTo(sx,cy-by-sh+1); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#cccccc';
      ctx.beginPath(); ctx.moveTo(sx-1,cy-by+1); ctx.lineTo(sx+1,cy-by+1); ctx.lineTo(sx,cy-by-sh*0.5+1); ctx.closePath(); ctx.fill();
    }
    // scale dots
    ctx.fillStyle='rgba(255,255,255,0.2)';
    for(let r=0;r<2;r++) for(let c=0;c<5;c++){
      ctx.beginPath(); ctx.arc(cx-22+c*11+(r%2)*5.5, cy-3+r*8, 2, 0, Math.PI*2); ctx.fill();
    }

    // head
    const hcx=cx+bx+6, hcy=cy-1;
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,0.35)'; ctx.shadowBlur=6; ctx.shadowOffsetX=2; ctx.shadowOffsetY=3;
    ctx.fillStyle='#888888';
    ctx.beginPath(); ctx.arc(hcx+2,hcy+2,15,0,Math.PI*2); ctx.fill();
    const hg=ctx.createRadialGradient(hcx-5,hcy-6,1,hcx,hcy,14);
    hg.addColorStop(0,'#ffffff'); hg.addColorStop(0.55,'#dddddd'); hg.addColorStop(1,'#aaaaaa');
    ctx.fillStyle=hg;
    ctx.beginPath(); ctx.arc(hcx,hcy,13,0,Math.PI*2); ctx.fill();
    ctx.restore();
    // casque
    ctx.fillStyle='#909090';
    ctx.beginPath(); ctx.moveTo(hcx-9,hcy-10); ctx.lineTo(hcx+9,hcy-10); ctx.lineTo(hcx+1,hcy-22); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#c8c8c8';
    ctx.beginPath(); ctx.moveTo(hcx-4,hcy-12); ctx.lineTo(hcx+4,hcy-12); ctx.lineTo(hcx+1,hcy-19); ctx.closePath(); ctx.fill();

    // eye
    const ex=hcx+8, ey=hcy-5;
    ctx.fillStyle='#555566'; ctx.beginPath(); ctx.arc(ex+1,ey+1,9,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#eeeeee'; ctx.beginPath(); ctx.arc(ex,ey,7.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#0d1428'; ctx.beginPath(); ctx.arc(ex,ey,5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#020408'; ctx.beginPath(); ctx.arc(ex,ey,2.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(ex+2,ey-2,2,0,Math.PI*2); ctx.fill();

    // legs (short, below body)
    ctx.strokeStyle='#9a9a9a'; ctx.lineWidth=5; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(cx+8,cy+by-1); ctx.lineTo(cx+14,cy+by+10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx-12,cy+by-1); ctx.lineTo(cx-18,cy+by+10); ctx.stroke();
    ctx.strokeStyle='#cccccc'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(cx+7,cy+by-1); ctx.lineTo(cx+12,cy+by+9); ctx.stroke();

    tex.refresh();
  }

  // White-grey chameleon – upright diamond pose  (72 × 128)
  _texChamDiamond(){
    const W=72, H=128;
    const tex = this.textures.createCanvas('cham_diamond', W, H);
    const ctx = tex.getContext();
    const cx=36, cy=74, bx=26, by=34;

    // tail (from bottom, curls left — compact so it fits H=128)
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,0.3)'; ctx.shadowBlur=4; ctx.shadowOffsetX=1; ctx.shadowOffsetY=2;
    ctx.strokeStyle='#9a9a9a'; ctx.lineWidth=10; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.beginPath();
    ctx.moveTo(cx-4, cy+by-4);
    ctx.bezierCurveTo(cx-16, cy+by+5, cx-22, cy+by+14, cx-14, cy+by+20);
    ctx.bezierCurveTo(cx-6, cy+by+24, cx+2, cy+by+20, cx-2, cy+by+13);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle='#cccccc'; ctx.lineWidth=4.5; ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(cx-4, cy+by-4);
    ctx.bezierCurveTo(cx-16, cy+by+5, cx-22, cy+by+14, cx-14, cy+by+20);
    ctx.bezierCurveTo(cx-6, cy+by+24, cx+2, cy+by+20, cx-2, cy+by+13);
    ctx.stroke();

    // body
    ctx.save();
    const bg=ctx.createRadialGradient(cx-8,cy-14,1,cx,cy,by+4);
    bg.addColorStop(0,'#ffffff'); bg.addColorStop(0.42,'#e4e4e4');
    bg.addColorStop(0.78,'#b8b8b8'); bg.addColorStop(1,'#888888');
    ctx.shadowColor='rgba(0,0,0,0.4)'; ctx.shadowBlur=10; ctx.shadowOffsetX=3; ctx.shadowOffsetY=5;
    ctx.fillStyle=bg;
    ctx.beginPath(); ctx.ellipse(cx,cy,bx,by,0,0,Math.PI*2); ctx.fill();
    ctx.restore();
    ctx.fillStyle='rgba(70,70,70,0.28)';
    ctx.beginPath(); ctx.ellipse(cx+1,cy+by*0.48,bx*0.8,by*0.35,0,0,Math.PI*2); ctx.fill();

    // dorsal spines (along body top)
    for(let i=0;i<5;i++){
      const sx=cx-bx*0.7+i*bx*0.35, sh=8+i*2*(i<2?1:-1);
      ctx.fillStyle='#888888';
      ctx.beginPath(); ctx.moveTo(sx-3,cy-by+1); ctx.lineTo(sx+3,cy-by+1); ctx.lineTo(sx,cy-by-sh+1); ctx.closePath(); ctx.fill();
      ctx.fillStyle='#cccccc';
      ctx.beginPath(); ctx.moveTo(sx-1,cy-by+1); ctx.lineTo(sx+1,cy-by+1); ctx.lineTo(sx,cy-by-sh*0.5+1); ctx.closePath(); ctx.fill();
    }
    // scale dots
    ctx.fillStyle='rgba(255,255,255,0.2)';
    for(let r=0;r<4;r++) for(let c=0;c<3;c++){
      ctx.beginPath(); ctx.arc(cx-11+c*11+(r%2)*5.5, cy-14+r*11, 2, 0, Math.PI*2); ctx.fill();
    }

    // head (on top of body)
    const hcx=cx+4, hcy=cy-by-14;
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,0.4)'; ctx.shadowBlur=7; ctx.shadowOffsetX=2; ctx.shadowOffsetY=3;
    ctx.fillStyle='#888888';
    ctx.beginPath(); ctx.arc(hcx+2,hcy+2,16,0,Math.PI*2); ctx.fill();
    const hg=ctx.createRadialGradient(hcx-5,hcy-7,1,hcx,hcy,15);
    hg.addColorStop(0,'#ffffff'); hg.addColorStop(0.55,'#dddddd'); hg.addColorStop(1,'#aaaaaa');
    ctx.fillStyle=hg;
    ctx.beginPath(); ctx.arc(hcx,hcy,14,0,Math.PI*2); ctx.fill();
    ctx.restore();
    // casque
    ctx.fillStyle='#909090';
    ctx.beginPath(); ctx.moveTo(hcx-10,hcy-11); ctx.lineTo(hcx+10,hcy-11); ctx.lineTo(hcx+2,hcy-24); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#c8c8c8';
    ctx.beginPath(); ctx.moveTo(hcx-5,hcy-13); ctx.lineTo(hcx+5,hcy-13); ctx.lineTo(hcx+1,hcy-21); ctx.closePath(); ctx.fill();

    // eye
    const ex=hcx+8, ey=hcy-5;
    ctx.fillStyle='#555566'; ctx.beginPath(); ctx.arc(ex+1,ey+1,10,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#eeeeee'; ctx.beginPath(); ctx.arc(ex,ey,8.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#0d1428'; ctx.beginPath(); ctx.arc(ex,ey,5.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#020408'; ctx.beginPath(); ctx.arc(ex,ey,3,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(ex+2.5,ey-2.5,2.5,0,Math.PI*2); ctx.fill();

    // legs (wide stance for upright)
    ctx.strokeStyle='#9a9a9a'; ctx.lineWidth=5; ctx.lineCap='round';
    ctx.beginPath(); ctx.moveTo(cx+bx-4,cy+by*0.55); ctx.lineTo(cx+bx+4,cy+by*0.85); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx-bx+4,cy+by*0.55); ctx.lineTo(cx-bx-2,cy+by*0.85); ctx.stroke();
    ctx.strokeStyle='#cccccc'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(cx+bx-5,cy+by*0.54); ctx.lineTo(cx+bx+2,cy+by*0.82); ctx.stroke();

    tex.refresh();
  }

  // Seeker – red inspector character  (84 × 84)
  _texSeeker(){
    const W=84, H=84;
    const tex = this.textures.createCanvas('seeker', W, H);
    const ctx = tex.getContext();
    const cx=42, cy=44, R=26;

    // outer glow (drawn as light rings so tint adds color)
    ctx.fillStyle='rgba(255,100,100,0.1)';
    ctx.beginPath(); ctx.arc(cx,cy,R+10,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(255,80,80,0.18)';
    ctx.beginPath(); ctx.arc(cx,cy,R+5,0,Math.PI*2); ctx.fill();

    // body shadow
    ctx.save();
    ctx.shadowColor='rgba(0,0,0,0.55)'; ctx.shadowBlur=12; ctx.shadowOffsetX=3; ctx.shadowOffsetY=6;
    ctx.fillStyle='#661111';
    ctx.beginPath(); ctx.arc(cx+2,cy+2,R+1,0,Math.PI*2); ctx.fill();
    ctx.restore();

    // main body – red coat
    ctx.save();
    const bg=ctx.createRadialGradient(cx-8,cy-10,2,cx,cy,R);
    bg.addColorStop(0,'#ff5555'); bg.addColorStop(0.5,'#dd2222'); bg.addColorStop(1,'#881111');
    ctx.fillStyle=bg;
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.fill();
    ctx.restore();

    // coat bottom shade
    ctx.fillStyle='rgba(80,0,0,0.45)';
    ctx.beginPath(); ctx.ellipse(cx,cy+R*0.3,R*0.9,R*0.55,0,0,Math.PI*2); ctx.fill();

    // collar / cravat
    ctx.save();
    const cg=ctx.createRadialGradient(cx,cy-2,1,cx,cy+2,R*0.5);
    cg.addColorStop(0,'#cc1111'); cg.addColorStop(1,'#881111');
    ctx.fillStyle=cg;
    ctx.beginPath(); ctx.ellipse(cx,cy+2,R*0.62,R*0.32,0,0,Math.PI*2); ctx.fill();
    ctx.restore();
    // white cravat stripe
    ctx.fillStyle='rgba(255,255,255,0.55)';
    ctx.beginPath(); ctx.ellipse(cx,cy+1,R*0.18,R*0.28,0,0,Math.PI*2); ctx.fill();

    // hat brim
    ctx.fillStyle='#550808';
    ctx.beginPath(); ctx.ellipse(cx,cy-R*0.55,R*0.92,R*0.18,0,0,Math.PI*2); ctx.fill();
    // hat crown
    ctx.fillStyle='#661010';
    ctx.beginPath();
    ctx.roundRect(cx-R*0.42, cy-R*0.72-R*0.46, R*0.84, R*0.52, 4);
    ctx.fill();
    ctx.fillStyle='rgba(255,80,80,0.3)';
    ctx.fillRect(cx-R*0.38, cy-R*0.72-R*0.44, R*0.5, R*0.12);

    // eye whites
    ctx.fillStyle='rgba(255,255,255,0.92)';
    ctx.beginPath(); ctx.ellipse(cx-R*0.28,cy-R*0.08,R*0.2,R*0.16,0,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx+R*0.28,cy-R*0.08,R*0.2,R*0.16,0,0,Math.PI*2); ctx.fill();

    // glowing red irises
    ctx.save();
    ctx.shadowColor='#ff4400'; ctx.shadowBlur=8;
    ctx.fillStyle='#ff2200';
    ctx.beginPath(); ctx.arc(cx-R*0.28,cy-R*0.08,R*0.12,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx+R*0.28,cy-R*0.08,R*0.12,0,Math.PI*2); ctx.fill();
    ctx.restore();

    // pupils
    ctx.fillStyle='#1a0000';
    ctx.beginPath(); ctx.arc(cx-R*0.28,cy-R*0.08,R*0.07,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx+R*0.28,cy-R*0.08,R*0.07,0,Math.PI*2); ctx.fill();
    // eye catchlights
    ctx.fillStyle='#ffffff';
    ctx.beginPath(); ctx.arc(cx-R*0.24,cy-R*0.12,R*0.035,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx+R*0.32,cy-R*0.12,R*0.035,0,Math.PI*2); ctx.fill();

    // coat highlight
    ctx.fillStyle='rgba(255,120,120,0.22)';
    ctx.beginPath(); ctx.ellipse(cx-R*0.22,cy-R*0.28,R*0.6,R*0.38,0,0,Math.PI*2); ctx.fill();

    tex.refresh();
  }

  // ── CREATE ─────────────────────────────────────────────────────────────────
  create(){
    this.bgGfx  = this.add.graphics().setDepth(0);
    this.mapGfx = this.add.graphics().setDepth(1);
    this.dynGfx = this.add.graphics().setDepth(2);
    this.decGfx = this.add.graphics().setDepth(3);
    this.plrGfx = this.add.graphics().setDepth(4);
    this.fxGfx  = this.add.graphics().setDepth(5);
    this.dustGfx = this.add.graphics().setDepth(4.2);
    this.hudGfx = this.add.graphics().setDepth(6);

    // sprite pools
    this.playerSprites = new Map();
    this.decoySprites  = new Map();

    // feel systems
    this.dustPuffs = [];
    this.mySpeed   = 0;

    const T=(x,y,sz,fill,ox=0,oy=0,dep=8)=>
      this.add.text(x,y,'',{fontFamily:"'Rajdhani',Arial,sans-serif",fontSize:sz+'px',fill,stroke:'#000000cc',strokeThickness:4}).setOrigin(ox,oy).setDepth(dep);

    this.tTimer = T(480,10,42,'#ffffff',0.5,0);
    this.tPhase = T(480,55,15,'#00d4ff',0.5,0);
    this.tRole  = T(14,11,18,'#ffffff',0,0);
    this.tScore = T(14,33,15,'#ffd700',0,0);
    this.tRight = T(946,11,16,'#ffffff',1,0);
    this.tHint  = T(480,528,14,'#8899bb',0.5,1);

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
    this.bgGfx.clear(); this.mapGfx.clear(); this.dynGfx.clear();
    this.decGfx.clear(); this.plrGfx.clear(); this.fxGfx.clear();
    this.dustGfx.clear(); this.hudGfx.clear();

    const map=MAPS[this.mapId];
    this.drawBg(map);

    if(this.phase==='prep'&&this.myRole==='seeker'){
      this.drawBlind(); this.drawHUD(time); this.hideNames(); return;
    }

    this.drawMap(map,time);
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

  // ── GRADIENT BACKGROUND ───────────────────────────────────────────────────
  drawBg(map){
    const steps=16;
    for(let i=0;i<steps;i++){
      const t=i/steps;
      const c=lerpColor(map.bgTop,map.bgBot,t);
      this.bgGfx.fillStyle(c,1).fillRect(0,65+i*(415/steps),960,415/steps+2);
    }
    this.bgGfx.fillStyle(map.bgTop,1).fillRect(0,0,960,65);

    // ambient depth: subtle radial light blobs baked into background
    if(map.id===0){
      this.bgGfx.fillStyle(0x3a7a20,0.12).fillEllipse(480,290,680,340);
      this.bgGfx.fillStyle(0x4a9a25,0.07).fillEllipse(480,270,400,220);
    } else if(map.id===1){
      this.bgGfx.fillStyle(0x0a2a6a,0.18).fillEllipse(480,290,680,340);
      this.bgGfx.fillStyle(0x1a3a8a,0.08).fillEllipse(480,270,360,200);
    } else {
      this.bgGfx.fillStyle(0x1a0a2a,0.25).fillEllipse(480,290,640,320);
      this.bgGfx.fillStyle(0x2a0a4a,0.1).fillEllipse(480,270,320,180);
    }

    if(map.id===0){
      for(let i=0;i<steps/2;i++){
        const t=i/(steps/2);
        const c=lerpColor(0x2a5a12,0x3a7a1a,t);
        this.bgGfx.fillStyle(c,1).fillRect(0,430+i*10,960,11);
      }
      this.bgGfx.fillStyle(0x4a9a22,0.45);
      for(let x=0;x<960;x+=18){
        const h=8+Math.sin(x*0.3)*5;
        this.bgGfx.fillTriangle(x,480,x+6,480,x+3,480-h);
        this.bgGfx.fillTriangle(x+9,480,x+15,480,x+12,480-h*0.7);
      }
    } else if(map.id===1){
      for(let i=0;i<6;i++){
        const c=lerpColor(0x8a7040,0xb09050,i/6);
        this.bgGfx.fillStyle(c,1).fillRect(0,460+i*7,960,8);
      }
      this.bgGfx.lineStyle(1,0xd4b87a,0.3);
      for(let i=0;i<6;i++) this.bgGfx.strokeEllipse(480,475,700+i*40,10+i*3);
    } else {
      for(let i=0;i<8;i++){
        const c=lerpColor(0x0e0e1a,0x181828,i/8);
        this.bgGfx.fillStyle(c,1).fillRect(0,430+i*12,960,13);
      }
      this.bgGfx.lineStyle(1,0x2a2a44,0.35);
      for(let x=0;x<960;x+=80) this.bgGfx.lineBetween(x,430,x,540);
      for(let y=430;y<540;y+=22) this.bgGfx.lineBetween(0,y,960,y);
    }
  }

  // ── BLIND SCREEN ─────────────────────────────────────────────────────────────
  drawBlind(){
    this.mapGfx.fillStyle(0x06060e,1).fillRect(0,65,960,415);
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

  // ── MAP OBJECTS ───────────────────────────────────────────────────────────────
  drawMap(map,time){
    for(const obj of map.objects) this.drawObjHD(obj,map.id);
    if(map.id===0) this.animGarden();
    if(map.id===1) this.animAquarium();
    if(map.id===2) this.animGallery(time);
  }

  drawObjHD(obj,mapId){
    const g=this.mapGfx;
    const {x,y,w,h,color,shape}=obj;
    const cx=x+w/2, cy=y+h/2, r=w/2;
    const sh=darken(color,60), hl=lighten(color,70);

    // ── pseudo-3D depth walls (drawn first so main face covers their inner edges)
    if(shape==='rect'){
      const dh=11, dw=9;
      g.fillStyle(darken(color,105),1).fillRoundedRect(x+dw,y+h,w-dw+2,dh,{bl:6,br:6});
      g.fillStyle(darken(color,70),1).fillRect(x+w,y+dh*0.6,dw,h-dh*0.6);
      g.fillStyle(darken(color,130),1).fillRect(x+w,y+h,dw,dh);
      // left and top rim light for 3D pop
      g.fillStyle(lighten(color,55),0.45).fillRect(x,y,3,h);
      g.fillStyle(lighten(color,70),0.38).fillRect(x,y,w,3);
    } else {
      // circle objects: darker oval base for 3D sphere look
      g.fillStyle(darken(color,90),0.85).fillEllipse(cx+2,cy+r+3,w+4,14);
    }

    g.fillStyle(0x000000,0.3);
    if(shape==='circle')        g.fillEllipse(cx+4,cy+6,w+3,w*0.55);
    else                        g.fillRoundedRect(x+4,y+6,w,h,6);

    g.fillStyle(color,1);
    if(shape==='circle')        g.fillCircle(cx,cy,r);
    else                        g.fillRoundedRect(x,y,w,h,6);

    g.fillStyle(sh,0.42);
    if(shape==='circle')        g.fillEllipse(cx,cy+r*0.25,w*0.85,r*0.55);
    else                        g.fillRoundedRect(x+2,y+h*0.55,w-4,h*0.43,6);

    g.fillStyle(hl,0.35);
    if(shape==='circle')        g.fillEllipse(cx-r*0.18,cy-r*0.28,w*0.5,w*0.28);
    else                        g.fillRoundedRect(x+5,y+4,w*0.55,h*0.32,4);

    g.lineStyle(1.2,sh,0.55);
    if(shape==='circle')        g.strokeCircle(cx,cy,r);
    else                        g.strokeRoundedRect(x,y,w,h,6);

    if(mapId===0){
      if(shape==='circle'){
        for(let a=0;a<5;a++){
          const pa=a*Math.PI*2/5-Math.PI/2;
          g.fillStyle(lighten(color,85),0.4).fillCircle(cx+Math.cos(pa)*r*0.42,cy+Math.sin(pa)*r*0.42,r*0.32);
        }
        g.fillStyle(lighten(color,120),0.6).fillCircle(cx,cy,r*0.22);
        g.fillStyle(0xffee00,0.35).fillCircle(cx,cy,r*0.1);
      } else if(color===0x7a4a1a||color===0x8b4513){
        g.lineStyle(1,darken(color,25),0.55);
        for(let i=0;i<4;i++) g.lineBetween(x+5+i*(w/3.5),y+5,x+3+i*(w/3.5),y+h-5);
        g.lineStyle(1,lighten(color,25),0.2).lineBetween(x+w*0.3,y+3,x+w*0.25,y+h-3);
      } else if(w>70){
        g.lineStyle(1,sh,0.4).lineBetween(cx,y+4,cx,y+h-4);
        for(let i=1;i<4;i++){ g.lineBetween(cx,cy-h*0.1,x+8+i*(w/4),y+5); g.lineBetween(cx,cy+h*0.1,x+8+i*(w/4),y+h-5); }
        g.lineStyle(1,hl,0.18).lineBetween(x+w*0.2,y+5,x+w*0.15,y+h-5);
      } else if(w<=65&&shape==='rect'){
        g.lineStyle(1,sh,0.5).lineBetween(cx-5,y+3,cx+8,y+h-4);
        g.lineBetween(cx+4,y+4,cx-3,cy);
      }
    } else if(mapId===1){
      if(color===0xff8c00||color===0xffaa22){
        g.fillStyle(0x000000,0.2).fillCircle(cx+2,cy+3,r+2);
        for(let a=0;a<5;a++){
          const angle=a*Math.PI*2/5-Math.PI/2;
          const ex=cx+Math.cos(angle)*r*0.92, ey=cy+Math.sin(angle)*r*0.92;
          g.lineStyle(r*0.55,darken(color,30),1).lineBetween(cx,cy,ex,ey);
          g.lineStyle(r*0.35,color,1).lineBetween(cx,cy,ex,ey);
          g.lineStyle(r*0.14,lighten(color,50),0.45).lineBetween(cx+Math.cos(angle)*2,cy+Math.sin(angle)*2,cx+Math.cos(angle)*r*0.72,cy+Math.sin(angle)*r*0.72);
        }
        g.fillStyle(darken(color,35),1).fillCircle(cx,cy,r*0.25);
        g.fillStyle(lighten(color,40),1).fillCircle(cx-r*0.1,cy-r*0.1,r*0.12);
      } else if(color===0x2a8a3a||color===0x1a7a2a){
        g.lineStyle(1.5,hl,0.35);
        for(let i=0;i<4;i++) g.lineBetween(x+w*0.25,y+i*(h/4),x+w*0.75,y+(i+0.5)*(h/4));
      } else if(color===0xe8d590||color===0xd4b87a){
        g.lineStyle(1.2,darken(color,22),0.4);
        for(let i=0;i<5;i++) g.strokeEllipse(cx,cy,w*0.55+i*12,h*0.28+i*4);
      } else if(shape==='circle'&&(color===0xcc44cc||color===0xaa22aa||color===0xdd55dd)){
        g.lineStyle(3,darken(color,30),0.8);
        for(let a=0;a<10;a++){
          const angle=a*Math.PI*2/10;
          g.lineBetween(cx,cy,cx+Math.cos(angle)*r*0.8,cy+Math.sin(angle)*r*0.8);
        }
        g.fillStyle(color,1).fillCircle(cx,cy,r*0.55);
        g.fillStyle(hl,0.5).fillCircle(cx-r*0.15,cy-r*0.18,r*0.28);
      } else if(color===0x88aaff||color===0x99bbff){
        g.fillStyle(color,0.6).fillEllipse(cx,cy-r*0.1,w,h*0.7);
        g.fillStyle(hl,0.3).fillEllipse(cx-r*0.2,cy-r*0.3,w*0.4,h*0.25);
        g.lineStyle(1,color,0.5);
        for(let a=0;a<5;a++){
          const tx=cx+(a-2)*r*0.3;
          g.lineBetween(tx,cy+r*0.4,tx+Math.sin(a)*4,cy+r*1.2);
        }
      }
    } else {
      if(color!==0x444455&&color!==0x222233){
        g.lineStyle(8,color,0.08);
        if(shape==='circle') g.strokeCircle(cx,cy,r+9); else g.strokeRoundedRect(x-8,y-8,w+16,h+16,10);
        g.lineStyle(4,color,0.18);
        if(shape==='circle') g.strokeCircle(cx,cy,r+4); else g.strokeRoundedRect(x-4,y-4,w+8,h+8,8);
        g.lineStyle(2,lighten(color,60),0.6);
        if(shape==='circle') g.strokeCircle(cx,cy,r); else g.strokeRoundedRect(x,y,w,h,6);
        if(shape==='rect'&&w>30){
          g.fillStyle(darken(color,40),0.5);
          if(w>80) g.fillRoundedRect(x+8,y+8,w-16,h-16,4);
          g.lineStyle(1,hl,0.25).lineBetween(x+6,y+h/2,x+w-6,y+h/2);
        }
      } else {
        g.lineStyle(1.5,lighten(color,50),0.7).lineBetween(x+4,y+3,x+w-4,y+3);
        g.lineStyle(1,lighten(color,30),0.4).lineBetween(x+3,y+h-3,x+w-3,y+h-3);
      }
    }
  }

  // ── MAP ANIMATIONS ───────────────────────────────────────────────────────────
  animGarden(){
    const t=this.dynT*0.001;
    for(let i=0;i<6;i++){
      const lx=80+i*160+Math.sin(t*0.75+i*1.3)*28, ly=56+Math.sin(t*0.95+i*0.85)*14;
      this.dynGfx.fillStyle(0x55aa22,0.6).fillEllipse(lx,ly,30,13);
      this.dynGfx.fillStyle(0x7acc33,0.3).fillEllipse(lx-4,ly-3,18,8);
    }
    [190,420,620,760,195].forEach((ox,i)=>{
      const oy=[210,255,210,275,330][i];
      const sway=Math.sin(t*1.1+i*0.7)*4;
      this.dynGfx.fillStyle(lighten([0xff4444,0xffd700,0xff69b4,0xff4444,0xffd700][i],60),0.25).fillCircle(ox+21+sway,oy+21,14);
    });
  }

  animAquarium(){
    for(const b of this.bubbles){
      b.y-=b.spd; b.x+=Math.sin(b.y*0.055+b.wobble)*0.45;
      if(b.y<70){ b.y=490+Math.random()*40; b.x=70+Math.random()*820; }
      this.dynGfx.fillStyle(0x88aaff,0.07).fillCircle(b.x,b.y,b.r);
      this.dynGfx.lineStyle(1.2,0xaaccff,0.38).strokeCircle(b.x,b.y,b.r);
      this.dynGfx.fillStyle(0xffffff,0.55).fillCircle(b.x-b.r*0.3,b.y-b.r*0.3,b.r*0.28);
    }
    const t=this.dynT*0.001;
    [275,306,625].forEach((bx,i)=>{
      const sw=Math.sin(t*1.25+i*0.9)*9;
      this.dynGfx.fillStyle(0x44bb44,0.4).fillEllipse(bx+sw,190,14,20);
    });
    this.dynGfx.lineStyle(1,0x2244aa,0.15);
    for(let i=0;i<5;i++){
      const lx=100+i*180+Math.sin(t*0.6+i)*30;
      this.dynGfx.lineBetween(lx,68,lx+Math.sin(t+i)*20,200);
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
        this.plrGfx.fillStyle(col,0.07).fillCircle(p.x,p.y,38);
        this.plrGfx.fillStyle(col,0.13).fillCircle(p.x,p.y,22);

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
  drawHUD(time){
    // main panel
    this.hudGfx.fillStyle(0x000000,0.72).fillRect(0,0,960,65);
    // left orange accent wedge
    this.hudGfx.fillStyle(0xe87c2a,0.22).fillTriangle(0,0,160,0,0,65);
    this.hudGfx.lineStyle(2,0xe87c2a,0.75).lineBetween(0,63,440,63);
    // right cyan accent wedge
    this.hudGfx.fillStyle(0x00d4ff,0.12).fillTriangle(960,0,800,0,960,65);
    this.hudGfx.lineStyle(2,0x00d4ff,0.65).lineBetween(520,63,960,63);
    // center gap decoration
    this.hudGfx.fillStyle(0xe87c2a,1).fillRect(474,60,12,5);
    this.hudGfx.fillStyle(0x00d4ff,0.8).fillRect(440,62,30,2);
    this.hudGfx.fillStyle(0x00d4ff,0.8).fillRect(490,62,30,2);

    const total={prep:30,hunt:90,results:10}[this.phase]||30;
    const pct=total>0?this.timeLeft/total:0;
    const bc=pct>0.5?0x44cc66:pct>0.25?0xffd700:0xff3333;
    // thin progress bar just above accent line
    this.hudGfx.fillStyle(0x111122,1).fillRect(0,57,960,3);
    this.hudGfx.fillStyle(bc,0.95).fillRect(0,57,960*pct,3);
    this.hudGfx.fillStyle(lighten(bc,80),0.5).fillRect(0,57,960*pct,1);

    const m=Math.floor(this.timeLeft/60), s=this.timeLeft%60;
    this.tTimer.setText(`${m}:${s.toString().padStart(2,'0')}`);
    this.tPhase.setText(this.phase==='prep'?'◈  PREP PHASE  ◈':this.phase==='hunt'?'◈  HUNT PHASE  ◈':'');

    const me=this.players.get(this.myId);
    if(me){
      const rc=me.role==='seeker'?'#ff6666':'#66ff44';
      this.tRole.setColor(rc).setText(me.role==='seeker'?'[ SEEKER ]':'[ HIDER ]');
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
      this.tRight.setColor('#00d4ff').setText(`HIDING  ${h}`);
    } else { this.tRight.setText(''); }

    if(this.phase==='prep') this.tHint.setText(this.myRole==='hider'?'Click objects to copy color  ·  1=Circle  2=Square  3=Diamond  ·  Blend in before timer ends!':'Waiting for hunt phase…');
    else if(this.phase==='hunt') this.tHint.setText(this.myRole==='seeker'?'Click to investigate  ·  Q = Thermal Vision  ·  F = Acoustic Ping':'Stay still!  ·  Q = Drop Decoy  ·  F = Flash Blend');
    else this.tHint.setText('');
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
    const x0=(960-totalW)/2, y0=484;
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
      [['circle','⬤'],['rect','▬'],['diamond','◆']].forEach(([pose],i)=>{
        const bx=x0-150+i*48,by=y0+3;
        const active=me.pose===pose;
        this.hudGfx.fillStyle(active?0x6644cc:0x1a1a2a,1).fillRoundedRect(bx,by,44,ph-2,7);
        if(active) this.hudGfx.lineStyle(2,0xaa88ff,1).strokeRoundedRect(bx,by,44,ph-2,7);
        else this.hudGfx.lineStyle(1,0x333344,0.6).strokeRoundedRect(bx,by,44,ph-2,7);
      });
    }
  }

  // ── ABILITY BAR ──────────────────────────────────────────────────────────────
  drawAbBar(){
    const me=this.players.get(this.myId);
    if(!me||!me.alive) return;
    const now=Date.now(), isH=this.myRole==='hider';
    const draw=(bx,by,cdEnd,total,col)=>{
      const ready=now>=cdEnd;
      this.hudGfx.fillStyle(0x000000,0.75).fillRoundedRect(bx,by,120,40,9);
      this.hudGfx.fillStyle(ready?0x2a1a4a:0x111122,0.9).fillRoundedRect(bx+1,by+1,118,38,8);
      if(!ready&&total>0){
        const pct=1-(cdEnd-now)/total;
        this.hudGfx.fillStyle(col,0.45).fillRoundedRect(bx+1,by+1,118*Math.min(1,pct),38,8);
      }
      this.hudGfx.lineStyle(1.5,ready?col:0x333344,ready?0.85:0.4).strokeRoundedRect(bx,by,120,40,9);
      if(ready) this.hudGfx.fillStyle(col,0.08).fillRoundedRect(bx+2,by+2,118,16,7);
    };
    draw(8,  492,this.ab1End,isH?55000:28000,isH?0x9966ff:0xff4444);
    draw(138,492,this.ab2End,isH?40000:18000,isH?0x44aaff:0xffaa00);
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
