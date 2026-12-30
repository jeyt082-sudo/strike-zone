/* ============================================================
   سیستم اسکین: ۳۲ اسکین رایگان، نایابی، امتیاز، مأموریت، فروشگاه
   هیچ پولی در کار نیست؛ همه با بازی کردن باز می‌شوند.
   ============================================================ */
(function(){
'use strict';
const BASE=SKIN.length; /* اسکین‌های قبلی دست‌نخورده می‌مانند */
const RAR={C:{n:'معمولی',en:'Common',col:'#9aa7b8',cost:250},R:{n:'کمیاب',en:'Rare',col:'#3aa0ff',cost:700},E:{n:'حماسی',en:'Epic',col:'#b45cff',cost:1600},L:{n:'افسانه‌ای',en:'Legendary',col:'#ffb020',cost:3500}};
const CAT={mil:'🪖 نظامی',cyb:'🤖 سایبرپانک',nin:'🥷 نینجا',spc:'🚀 فضایی',myt:'🐉 افسانه‌ای',fut:'⚡ آینده'};
/* مأموریت‌ها: کلید آمار، متن */
const STAT={k:'کشتن در بازی اصلی',brk:'کشتن در بتل‌رویال',brm:'مسابقه‌ی بتل‌رویال',brw:'برد بتل‌رویال',day:'روز بازی کردن'};

/* [اسم، دسته، نایابی، رنگ اصلی، رنگ دوم، رنگ نور، طرح لباس، طرح سر، وسایل، مأموریت] */
const L=[
 ['سرباز بیابان','mil','C',0xb59a6a,0x7a6440,0x3a3222,'camo','helmet',['helmet','pack'],null],
 ['کماندوی جنگل','mil','C',0x3f5a2c,0x26361a,0x6b7a3a,'camo','paint',['cap','pack'],null],
 ['تکاور قطبی','mil','C',0xdfe8ee,0x9fb0bd,0x52687a,'camo','goggles',['helmet','scarf'],['brm',2]],
 ['نیروی شهری','mil','C',0x4a5058,0x2a2e34,0xffa21a,'vest','mask',['helmet','pads'],['k',20]],
 ['تفنگدار دریایی','mil','R',0x1d3557,0x0f1d33,0xe0c060,'vest','goggles',['cap','pads','pack'],['brk',15]],
 ['ژنرال طلایی','mil','E',0x2f3b22,0x1b2214,0xffc83a,'medal','paint',['cap','pads','cape'],['brw',3]],
 ['نئون‌رانر','cyb','C',0x14161f,0x262a3a,0x00f0ff,'circuit','visor',['pads'],null],
 ['هکر صورتی','cyb','R',0x1a0f24,0x2e1a40,0xff2fb0,'circuit','visor',['hood','antenna'],['k',40]],
 ['سایبورگ سرخ','cyb','R',0x2a2d33,0x14161a,0xff3030,'mech','cyborg',['pads','antenna'],['brk',20]],
 ['پانک سمی','cyb','R',0x101510,0x1f2a1c,0x7dff2a,'glitch','mask',['mohawk','pads'],['brm',6]],
 ['گلیچ','cyb','E',0x0d0d18,0x1a1a2e,0x35ffd0,'glitch','visor',['halo','pads'],['k',150]],
 ['سامورایی نئونی','cyb','L',0x160c1c,0x2a1236,0xff2bd6,'circuit','oni',['horns','pads','katana','aura'],['brw',8]],
 ['نینجای سایه','nin','C',0x15161b,0x0a0b0e,0x8a1f1f,'wrap','ninja',['scarf'],null],
 ['نینجای برف','nin','C',0xe6edf4,0xbac8d6,0x2a6fbf,'wrap','ninja',['scarf','katana'],['brm',3]],
 ['شینوبی سرخ','nin','R',0x7a1420,0x2a060a,0xffb0a0,'wrap','ninja',['scarf','katana'],['k',60]],
 ['استاد سم','nin','R',0x1c3a24,0x0d1d12,0x9dff3a,'wrap','ninja',['hood','katana'],['brk',30]],
 ['رونین','nin','E',0x2a2430,0x141018,0xff6a2a,'scale','oni',['straw','katana','cape'],['brw',4]],
 ['ارباب تاریکی','nin','L',0x0b0712,0x1a0f2a,0x9a4bff,'wrap','ninja',['hood','cape','katana','aura'],['brk',150]],
 ['فضانورد','spc','C',0xe8edf2,0x9aa4b0,0xff7a1a,'suit','astro',['bubble','pack'],null],
 ['خلبان مریخ','spc','R',0xb9522a,0x5a2412,0xffd27a,'suit','goggles',['bubble','pack'],['day',3]],
 ['بیگانه‌ی سبز','spc','R',0x1f6b4a,0x0e3426,0x8dffb0,'scale','alienx',['antenna'],['k',80]],
 ['کاشف سحابی','spc','E',0x1b1450,0x0b0826,0x7ad0ff,'galaxy','astro',['bubble','pack','aura'],['brm',20]],
 ['فرمانده کهکشان','spc','L',0x120a2e,0x2a1660,0xffd84a,'galaxy','visor',['halo','pads','cape','aura'],['day',10]],
 ['شوالیه‌ی نقره','myt','R',0x8d99a8,0x4a5462,0xffe08a,'armor','knight',['pads','cape'],['brk',40]],
 ['وایکینگ','myt','R',0x6a4a2a,0x3a2814,0xd8c090,'fur','paint',['vhorns','cape'],['brm',10]],
 ['ققنوس','myt','E',0x8a1c08,0x3a0802,0xffb000,'flame','visor',['wings','aura'],['brw',5]],
 ['ملکه‌ی یخ','myt','E',0xbfe6ff,0x5a9ad0,0xffffff,'ice','paint',['crown','cape','aura'],['k',300]],
 ['رستم دستان','myt','L',0x7a4a14,0x3a2006,0xffc23a,'babr','rostam',['whitehorns','pads','cape','aura'],['brw',12]],
 ['اژدهای سرخ','myt','L',0x5a0a0a,0x200202,0xff5a14,'scale','dragon',['horns','wings','tail','aura'],['brk',250]],
 ['اندروید سفید','fut','C',0xeef2f6,0xc2ccd6,0x22d3ee,'mech','robot',['pads'],['k',10]],
 ['تایتان','fut','E',0x3a3f4a,0x1c2028,0xff8a00,'mech','robot',['pads','pack','antenna','aura'],['brk',100]],
 ['کوانتوم','fut','L',0x061a22,0x0a3340,0x2affea,'circuit','robot',['halo','wings','pads','aura'],['brm',50]]
];

const hx=n=>'#'+n.toString(16).padStart(6,'0');
const rng=seed=>{let a=seed>>>0;return()=>{a=(a*1664525+1013904223)>>>0;return a/4294967296}};
L.forEach((q,i)=>{const [n,cat,r,b,c,gl,body,head,acc,m]=q;
 SKIN.push({n,cat,r,b,c,g:0,v:gl,h1:b,h2:c,t:'sz',al:['astro','robot','knight','mask','ninja','oni','dragon','alienx','visor','cyborg'].includes(head)?1:0,
  art:{seed:1000+i*37,body,head,gl,acc,req:m,cost:RAR[r].cost,free:!m&&r==='C'}})});

/* ---------- بافت لباس و صورت (۲۵۶ پیکسل؛ کم‌حافظه) ---------- */
function canvas(n){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.scale(n/128,n/128);return[c,x]}
function shade(x){const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(.4,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.38)');x.fillStyle=g;x.fillRect(0,0,128,128)}
/* glow=true فقط بخش‌های درخشان را روی زمینه‌ی سیاه می‌کشد */
function drawBody(x,s,glow){const a=s.art,R=rng(a.seed),B=hx(s.b),C=hx(s.c),G=hx(a.gl);
 x.fillStyle=glow?'#000':B;x.fillRect(0,0,128,128);
 const P=(col,fn)=>{if(glow&&col!==G)return;x.fillStyle=col;x.strokeStyle=col;fn()};
 const line=(w,pts)=>{x.lineWidth=w;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()};
 const dot=(px,py,r)=>{x.beginPath();x.arc(px,py,r,0,7);x.fill()};
 const belt=(col,y)=>P(col,()=>x.fillRect(0,y,128,8));
 switch(a.body){
 case'camo':for(const col of [C,G,C])P(col,()=>{for(let i=0;i<15;i++){x.beginPath();const px=R()*128,py=R()*128;x.moveTo(px,py);for(let k=0;k<6;k++)x.quadraticCurveTo(px+(R()-.5)*46,py+(R()-.5)*30,px+(R()-.5)*34,py+(R()-.5)*22);x.fill()}});
  belt('#221d14',98);P('#c9b060',()=>x.fillRect(58,97,12,10));P('#00000055',()=>{x.fillRect(20,34,30,24);x.fillRect(78,34,30,24)});break;
 case'vest':P(C,()=>{x.beginPath();x.moveTo(18,10);x.lineTo(48,10);x.lineTo(64,30);x.lineTo(80,10);x.lineTo(110,10);x.lineTo(114,112);x.lineTo(14,112);x.fill()});
  P('#00000066',()=>{for(let i=0;i<4;i++)x.fillRect(22+i*22,72,18,26)});P(G,()=>{x.fillRect(22,40,28,7);x.fillRect(84,38,18,12);for(let i=0;i<4;i++)x.fillRect(24+i*22,75,14,3)});belt('#111418',112);break;
 case'medal':P(C,()=>x.fillRect(56,0,16,128));P(G,()=>{line(2,[[54,0],[54,128]]);line(2,[[74,0],[74,128]]);for(let i=0;i<5;i++)dot(64,18+i*22,3.5);for(let i=0;i<3;i++){dot(22+i*10,42,4);x.fillRect(20+i*10,28,4,10)}for(let i=0;i<3;i++)x.fillRect(86,30+i*6,28,3)});belt(G,100);break;
 case'circuit':P(C,()=>{x.fillRect(16,0,96,70)});P(G,()=>{x.shadowColor=G;x.shadowBlur=5;for(let i=0;i<12;i++){let px=Math.round(R()*16)*8,py=Math.round(R()*16)*8;const pts=[[px,py]];for(let k=0;k<3;k++){if(k%2)px+=(R()-.5)*48;else py+=(R()-.5)*48;pts.push([px,py])}line(1.6,pts);dot(px,py,2.6)}
   line(3,[[34,14],[64,44],[94,14]]);dot(64,54,8);x.shadowBlur=0});break;
 case'glitch':P(C,()=>{for(let i=0;i<30;i++)x.fillRect(R()*128,R()*128,10+R()*44,2+R()*7)});P(G,()=>{for(let i=0;i<16;i++)x.fillRect(R()*128,R()*128,6+R()*30,1.5+R()*3)});P('#ff2b6a',()=>{for(let i=0;i<10;i++)x.fillRect(R()*128,R()*128,8+R()*24,2)});
  P(G,()=>{x.font='bold 22px monospace';x.textAlign='center';x.fillText('ERR_0x'+(a.seed%99),64,58)});break;
 case'mech':P(C,()=>{x.fillRect(12,8,104,50);x.fillRect(30,64,68,34);x.fillRect(12,104,48,24);x.fillRect(68,104,48,24)});P('#00000077',()=>{for(const y of [8,58,64,98,104])x.fillRect(8,y,112,2)});
  P(G,()=>{x.shadowColor=G;x.shadowBlur=8;dot(64,34,13);for(let i=0;i<3;i++)x.fillRect(40,72+i*8,48,3);x.fillRect(16,14,4,38);x.fillRect(108,14,4,38);x.shadowBlur=0});P('#ffffffcc',()=>dot(64,34,6));P('#22262d',()=>{for(const q of [[18,14],[110,14],[18,52],[110,52]])dot(q[0],q[1],2.5)});break;
 case'wrap':P(C,()=>{for(let i=0;i<7;i++){x.beginPath();x.moveTo(0,i*20);x.lineTo(128,i*20+22);x.lineTo(128,i*20+31);x.lineTo(0,i*20+9);x.fill()}});P('#00000066',()=>{line(10,[[20,0],[108,100]]);line(10,[[108,0],[20,100]])});
  P(G,()=>{belt(G,92);x.fillRect(56,92,16,26);dot(64,48,9)});P(B,()=>dot(64,48,4));break;
 case'suit':P(C,()=>{x.fillRect(0,0,18,128);x.fillRect(110,0,18,128);x.fillRect(0,104,128,24)});P('#2a313c',()=>x.fillRect(38,30,52,36));P(G,()=>{x.fillRect(44,36,18,6);x.fillRect(0,20,18,7);x.fillRect(110,20,18,7);x.fillRect(0,96,128,4);dot(78,56,4)});
  P('#3aff7a',()=>dot(68,56,3));P('#3aa0ff',()=>{dot(30,18,10)});P('#ffffff',()=>{line(1.5,[[22,18],[38,18]]);line(3,[[44,66],[30,104]]);line(3,[[84,66],[98,104]])});break;
 case'galaxy':{const g=x.createRadialGradient(46,40,4,64,70,95);if(!glow){g.addColorStop(0,hx(s.c));g.addColorStop(.45,'#3a1a6a');g.addColorStop(1,B);x.fillStyle=g;x.fillRect(0,0,128,128);for(let i=0;i<9;i++){const q=x.createRadialGradient(0,0,0,0,0,22);q.addColorStop(0,i%2?'rgba(255,90,200,.45)':'rgba(70,190,255,.45)');q.addColorStop(1,'rgba(0,0,0,0)');x.save();x.translate(R()*128,R()*128);x.fillStyle=q;x.fillRect(-22,-22,44,44);x.restore()}}
  P(G,()=>{for(let i=0;i<60;i++)dot(R()*128,R()*128,R()*1.5+.3);x.lineWidth=2;x.beginPath();x.ellipse(64,56,34,12,-.4,0,7);x.stroke();dot(64,56,10)});break}
 case'armor':P(C,()=>{x.beginPath();x.moveTo(16,6);x.lineTo(112,6);x.lineTo(104,84);x.lineTo(64,104);x.lineTo(24,84);x.fill();for(let i=0;i<3;i++)x.fillRect(8,104+i*8,112,5)});P('#ffffff66',()=>{line(3,[[24,14],[32,80]]);line(1.5,[[64,8],[64,100]])});
  P(G,()=>{x.fillRect(58,26,12,46);x.fillRect(44,38,40,11)});P('#1a1e26',()=>{for(const q of [[22,12],[106,12],[28,76],[100,76]])dot(q[0],q[1],3)});break;
 case'fur':P(C,()=>{for(let i=0;i<900;i++){const px=R()*128,py=R()*60;line(.9,[[px,py],[px+(R()-.5)*3,py+4+R()*6]])}});P('#3a2410',()=>{line(9,[[14,44],[114,108]]);belt('#3a2410',100)});P(G,()=>{dot(64,76,11);x.fillRect(54,98,20,12)});P('#3a2410',()=>dot(64,76,5));break;
 case'flame':{const cols=['#c22800','#ff6a00',G];cols.forEach((col,k)=>P(col,()=>{for(let i=0;i<10;i++){const bx=(i+.5)*12.8+(R()-.5)*8,w=8+R()*6,h=60+R()*55-k*22,sw=(R()-.5)*20;x.beginPath();x.moveTo(bx-w,128);x.bezierCurveTo(bx-w,128-h*.5,bx+sw*.4,128-h*.7,bx+sw,128-h);x.bezierCurveTo(bx+w*.6,128-h*.6,bx+w,128-h*.4,bx+w,128);x.fill()}}));
  P(G,()=>{x.beginPath();x.moveTo(64,18);x.quadraticCurveTo(40,30,22,22);x.quadraticCurveTo(40,50,64,44);x.quadraticCurveTo(88,50,106,22);x.quadraticCurveTo(88,30,64,18);x.fill()});break}
 case'ice':P(C,()=>{for(let i=0;i<22;i++){const px=R()*128,py=R()*128;x.beginPath();x.moveTo(px,py-14-R()*10);x.lineTo(px+6+R()*5,py);x.lineTo(px,py+8);x.lineTo(px-6-R()*5,py);x.fill()}});
  P(G,()=>{for(let k=0;k<6;k++){const an=k*Math.PI/3,px=64+Math.cos(an)*24,py=46+Math.sin(an)*24;line(2.4,[[64,46],[px,py]]);line(1.4,[[px-5,py],[px,py-5],[px+5,py]])}for(let i=0;i<20;i++)dot(R()*128,R()*128,.9)});break;
 case'scale':P(C,()=>{for(let r=0;r<14;r++)for(let i=0;i<12;i++){x.lineWidth=1.8;x.beginPath();x.arc(i*12+(r%2)*6,r*10,6.5,0,Math.PI);x.stroke()}});P('#ffffff22',()=>x.fillRect(46,0,36,128));
  P(G,()=>{x.shadowColor=G;x.shadowBlur=7;x.beginPath();x.moveTo(64,24);x.lineTo(78,48);x.lineTo(64,74);x.lineTo(50,48);x.fill();for(let i=0;i<4;i++)x.fillRect(61,84+i*11,6,7);x.shadowBlur=0});break;
 case'babr':P('#b8741c',()=>x.fillRect(0,0,128,128));P('#1c0e04',()=>{for(let i=0;i<26;i++){const px=R()*128,py=R()*128;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+14,py+3,px+24+R()*8,py-4);x.quadraticCurveTo(px+12,py+10,px,py);x.fill()}});
  P('#4a2c10',()=>{x.fillRect(30,14,68,62)});P(G,()=>{x.lineWidth=3;x.strokeRect(30,14,68,62);dot(64,45,17);for(let k=0;k<12;k++){const an=k*Math.PI/6;line(2,[[64+Math.cos(an)*20,45+Math.sin(an)*20],[64+Math.cos(an)*27,45+Math.sin(an)*27]])}});P('#4a2c10',()=>dot(64,45,7));belt(G,98);break;
 }
 if(!glow){shade(x);if(s.r==='L'||s.r==='E'){x.strokeStyle=hx(a.gl);x.globalAlpha=.85;x.lineWidth=3;x.strokeRect(3,3,122,122);x.globalAlpha=1}}}
/* صورت: مرکز جلوی کره‌ی سر در u=.75 (x=96) است */
function drawHead(x,s,glow){const a=s.art,G=hx(a.gl),B=hx(s.b),C=hx(s.c),cx=96,skin='#e0b890';
 const P=(col,fn)=>{if(glow&&col!==G)return;x.fillStyle=col;x.strokeStyle=col;fn()};
 const R=(px,py,w,h)=>x.fillRect(px,py,w,h),E=(px,py,rx,ry)=>{x.beginPath();x.ellipse(px,py,rx,ry,0,0,7);x.fill()};
 const eyes=(col,y,rx,ry)=>P(col,()=>{E(cx-11,y,rx,ry);E(cx+11,y,rx,ry)});
 const face=()=>{P(skin,()=>R(0,0,128,128));
  if(!glow){const soft=(px,py,r,col)=>{const q=x.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(224,184,144,0)');x.fillStyle=q;x.fillRect(px-r,py-r,r*2,r*2)};
   for(const e of [-1,1]){soft(cx+e*13,60,11,'rgba(120,70,50,.45)');soft(cx+e*17,75,12,'rgba(200,100,80,.3)')}soft(cx,68,7,'rgba(255,226,196,.8)');soft(cx,98,20,'rgba(70,45,35,.35)')}
  P(C,()=>R(0,0,128,40));eyes('#f7f3ee',60,5,3.3);eyes('#5a3a20',60,2.7,2.9);eyes('#120804',60,1.3,1.4);P('#ffffff',()=>{E(cx-10,58.8,.8,.8);E(cx+12,58.8,.8,.8)});
  P('#4a2e20',()=>{x.lineWidth=1;for(const e of [-1,1]){x.beginPath();x.ellipse(cx+e*11,60,5.4,3.7,0,Math.PI,Math.PI*2);x.stroke();x.lineWidth=2.6;x.beginPath();x.moveTo(cx+e*4,51);x.quadraticCurveTo(cx+e*11,47,cx+e*18,51);x.stroke();x.lineWidth=1}});
  P('#a4604a',()=>{x.lineWidth=1.2;x.beginPath();x.moveTo(cx-2,62);x.lineTo(cx-3.5,72);x.quadraticCurveTo(cx,75,cx+3.5,72);x.stroke()});
  P('#9a4a44',()=>E(cx,82,7,1.8));P('#c87868',()=>E(cx,84,5.5,1.6))};
 x.fillStyle=glow?'#000':B;x.fillRect(0,0,128,128);
 switch(a.head){
 case'paint':face();P(G,()=>{R(cx-22,66,16,4);R(cx+6,66,16,4);R(cx-20,72,13,3);R(cx+7,72,13,3)});break;
 case'helmet':face();P(B,()=>R(0,0,128,46));P(C,()=>R(0,40,128,6));break;
 case'goggles':face();P('#1a1c20',()=>R(0,52,128,16));eyes(G,60,9,7);eyes('#ffffff55',57,4,2);break;
 case'mask':face();P(B,()=>{R(0,68,128,60);R(0,0,128,44)});P(G,()=>{R(cx-8,78,16,3);R(cx-6,85,12,3)});eyes('#ffffff',59,6,3);eyes('#111',59,2.5,2.8);break;
 case'ninja':P(skin,()=>R(cx-26,50,52,19));eyes('#ffffff',59,6,3.5);eyes('#140a06',59,2.8,3);P('#2a160c',()=>{x.lineWidth=2.5;x.beginPath();x.moveTo(cx-19,51);x.lineTo(cx-4,55);x.moveTo(cx+19,51);x.lineTo(cx+4,55);x.stroke()});P(G,()=>R(0,38,128,8));P('#c9ccd4',()=>R(cx-13,37,26,11));break;
 case'visor':P(C,()=>R(0,64,128,64));P('#05070a',()=>R(cx-34,46,68,28));P(G,()=>{x.shadowColor=G;x.shadowBlur=10;R(cx-29,55,58,8);x.shadowBlur=0;R(cx-18,86,36,3)});P('#ffffffaa',()=>R(cx-24,56,16,2));break;
 case'cyborg':face();P('#8d96a3',()=>R(cx,20,34,78));P('#2a2f38',()=>{R(cx,20,2,78);E(cx+11,60,9,8)});P(G,()=>{x.shadowColor=G;x.shadowBlur=8;E(cx+11,60,4,4);x.shadowBlur=0;R(cx+4,82,26,2);R(cx+20,30,2,18)});break;
 case'oni':P(C,()=>R(0,0,128,128));P('#0c0608',()=>{E(cx-11,58,9,7);E(cx+11,58,9,7);R(cx-18,76,36,16)});eyes(G,58,4.5,3);P('#f2ead8',()=>{for(let i=0;i<5;i++){x.beginPath();x.moveTo(cx-16+i*7,76);x.lineTo(cx-12.5+i*7,i===0||i===4?89:83);x.lineTo(cx-9+i*7,76);x.fill()}});P(G,()=>{R(cx-2,34,4,16);R(cx-24,46,14,3);R(cx+10,46,14,3)});break;
 case'astro':face();P('#eef2f6',()=>R(0,0,128,30));P(G,()=>R(0,28,128,4));break;
 case'alienx':P(B,()=>R(0,0,128,128));eyes('#05080a',58,9,13);eyes(G,54,3,4);P('#04261a',()=>R(cx-6,84,12,2.5));P(G,()=>{E(cx,36,3,5);E(cx-9,40,2,3);E(cx+9,40,2,3)});break;
 case'knight':P('#8d99a8',()=>R(0,0,128,128));P('#ffffff55',()=>R(cx-20,0,7,128));P('#0b0d12',()=>{R(cx-28,54,56,8);R(cx-3,54,6,42);for(let i=0;i<3;i++){R(cx-20,72+i*8,10,3);R(cx+10,72+i*8,10,3)}});P(G,()=>{R(0,30,128,5);eyes(G,58,4,2)});break;
 case'robot':P(B,()=>R(0,0,128,128));P(C,()=>{R(0,0,128,28);R(cx-30,76,60,22)});P('#080b10',()=>R(cx-30,46,60,24));P(G,()=>{x.shadowColor=G;x.shadowBlur=9;R(cx-21,54,13,7);R(cx+8,54,13,7);x.shadowBlur=0;for(let i=0;i<6;i++)R(cx-22+i*8,82,4,10);R(cx-2,14,4,20)});break;
 case'dragon':P(B,()=>R(0,0,128,128));P(C,()=>{for(let r=0;r<12;r++)for(let i=0;i<12;i++){x.lineWidth=1.6;x.beginPath();x.arc(i*12+(r%2)*6,r*11,6,0,Math.PI);x.stroke()}});eyes(G,58,9,5);eyes('#1a0000',58,1.6,5);P('#f4e6c8',()=>{for(const s2 of [-1,1]){x.beginPath();x.moveTo(cx+s2*16,82);x.lineTo(cx+s2*11,96);x.lineTo(cx+s2*7,82);x.fill()}});P(G,()=>R(cx-18,81,36,2));break;
 case'rostam':face();P('#efe6d0',()=>{R(0,0,128,46);});P(G,()=>{R(0,42,128,7);E(cx,28,6,8)});P('#201008',()=>{x.beginPath();x.moveTo(cx-22,70);x.quadraticCurveTo(cx,128,cx+22,70);x.quadraticCurveTo(cx,84,cx-22,70);x.fill()});break;
 }
 if(!glow)shade(x)}
const texCache={};
const weak=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4;
function tex(s,part,glow){const k=s.n+part+(glow?'g':'');if(texCache[k])return texCache[k];const [c,x]=canvas(glow||weak?256:512);(part==='head'?drawHead:drawBody)(x,s,glow);const t=new THREE.CanvasTexture(c);t.anisotropy=8;return texCache[k]=t}

/* ---------- اتصال به رندر اصلی بازی ---------- */
const oldPat=patTex,oldHead=headTex,oldMats=skinMats;
patTex=s=>s.art?tex(s,'body'):oldPat(s);
headTex=s=>s.art?tex(s,'head'):oldHead(s);
const matCache=new Map(),glowMats=new Set();
skinMats=(s,tint)=>{if(!s.art)return oldMats(s,tint);const k=s.n+'|'+tint;let m=matCache.get(k);if(m)return m;
 const tm=new THREE.MeshLambertMaterial({map:tex(s,'body'),color:tint}),hm=new THREE.MeshLambertMaterial({map:tex(s,'head'),color:0xffffff}),ex=skinExtra(s,tint);
 if(s.r==='E'||s.r==='L'){for(const [mt,p] of [[tm,'body'],[hm,'head']]){mt.emissive.set(0xffffff);mt.emissiveMap=tex(s,p,true);glowMats.add(mt)}}
 m=[tm,hm,ex[0],ex[1]];matCache.set(k,m);return m};
setInterval(()=>{const v=.55+.45*Math.sin(performance.now()/300);for(const m of glowMats)m.emissiveIntensity=v},60);

/* ---------- وسایل روی بدن: کلاه، شاخ، بال، شنل، هاله… ---------- */
const geo={},G=(k,f)=>geo[k]||(geo[k]=f());
const mats={},lam=(c,e)=>mats['l'+c+(e||0)]||(mats['l'+c+(e||0)]=new THREE.MeshLambertMaterial({color:c,emissive:e?c:0,emissiveIntensity:e?.75:0,side:THREE.DoubleSide}));
const basic=(c,o)=>mats['b'+c+o]||(mats['b'+c+o]=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));
const box=()=>G('box',()=>new THREE.BoxGeometry(1,1,1)),cone=()=>G('cone',()=>new THREE.ConeGeometry(1,1,7)),ball=()=>G('ball',()=>new THREE.SphereGeometry(1,16,12)),cyl=()=>G('cyl',()=>new THREE.CylinderGeometry(1,1,1,14)),
 dome=()=>G('dome',()=>new THREE.SphereGeometry(1,18,10,0,Math.PI*2,0,Math.PI*.5)),ring=()=>G('ring',()=>new THREE.TorusGeometry(1,.09,8,28));
/* d: اندازه‌ی شخصیت {hy,hr ارتفاع و شعاع سر؛ ty,tw,th,td تنه؛ f جهت جلو} */
function szkDress(g,idx,d){
 for(let i=g.children.length-1;i>=0;i--)if(g.children[i].name==='szk')g.remove(g.children[i]);
 const s=SKIN[idx];
 /* موی پشت سر روی ماسک و کلاهخود دیده نشود */
 if(d.hair!=null){const m=g.children[d.hair];if(m&&m.isMesh)m.visible=!(s&&s.art&&s.al)}
 if(!s||!s.art)return;const a=s.art,{hy,hr,ty,tw,th,td}=d,f=d.f||-1,root=new THREE.Group();root.name='szk';g.add(root);
 const B=lam(s.b),C=lam(s.c),GL=lam(a.gl,1),WH=lam(0xf1ead6),DK=lam(0x1a1c22);
 const add=(ge,m,x,y,z,sx,sy,sz,p)=>{const o=new THREE.Mesh(ge,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.raycast=()=>{};(p||root).add(o);return o};
 const anim=(o,fn)=>{o.frustumCulled=false;o.onBeforeRender=()=>fn(o,performance.now()/1000)};
 const back=-f*(td/2),top=ty+th/2;
 for(const k of a.acc)switch(k){
  case'helmet':add(dome(),B,0,hy+hr*.18,0,hr*1.18,hr*1.12,hr*1.18);add(box(),C,0,hy+hr*.2,0,hr*2.45,hr*.14,hr*2.45);break;
  case'cap':add(dome(),C,0,hy+hr*.35,0,hr*1.08,hr*.85,hr*1.08);add(box(),C,0,hy+hr*.4,f*hr*1.15,hr*1.3,hr*.1,hr*.9);add(box(),GL,0,hy+hr*.6,f*hr*1.02,hr*.35,hr*.3,hr*.1);break;
  case'hood':{const h=add(G('hood',()=>new THREE.SphereGeometry(1,18,12,Math.PI*.5+1,Math.PI*2-2,0,Math.PI*.68)),C,0,hy+hr*.08,0,hr*1.22,hr*1.24,hr*1.22);h.rotation.y=f<0?Math.PI:0;break}
  case'straw':add(cone(),lam(0xc9a45a),0,hy+hr*1.05,0,hr*2.1,hr*.95,hr*2.1);add(ring(),DK,0,hy+hr*.62,0,hr*1.9,hr*1.9,hr).rotation.x=Math.PI/2;break;
  case'bubble':{const m=add(ball(),basic(0x9fdcff,.16),0,hy,0,hr*1.45,hr*1.45,hr*1.45);m.renderOrder=3;add(ring(),C,0,hy-hr*1.05,0,hr*1.1,hr*1.1,hr).rotation.x=Math.PI/2;break}
  case'scarf':{add(ring(),GL,0,top+.02,0,hr*.85,hr*.85,hr*1.6).rotation.x=Math.PI/2;const t=add(box(),GL,tw*.18,top-th*.2,back-f*.06,tw*.16,th*.6,.03);anim(t,(o,n)=>o.rotation.x=f*(.25+Math.sin(n*5)*.14));break}
  case'horns':case'vhorns':case'whitehorns':{const m=k==='horns'?GL:WH,big=k==='whitehorns';for(const e of [-1,1]){const h=add(cone(),m,e*hr*(k==='vhorns'?1.05:.66),hy+hr*(k==='vhorns'?.6:1.02),0,hr*.2,hr*(big?1.35:1),hr*.2);h.rotation.z=-e*(k==='vhorns'?1.0:.45)}
    if(k!=='horns')add(dome(),big?WH:DK,0,hy+hr*.22,0,hr*1.15,hr*1.05,hr*1.15);break}
  case'mohawk':for(let i=0;i<5;i++)add(cone(),GL,0,hy+hr*(1.12-Math.abs(i-2)*.1),(i-2)*hr*.4,hr*.14,hr*.7,hr*.2);break;
  case'crown':add(cyl(),GL,0,hy+hr*.95,0,hr*.72,hr*.22,hr*.72);for(let i=0;i<6;i++){const an=i*Math.PI/3;add(cone(),GL,Math.cos(an)*hr*.66,hy+hr*1.34,Math.sin(an)*hr*.66,hr*.13,hr*.6,hr*.13)}break;
  case'antenna':add(cyl(),DK,hr*.8,hy+hr*1.1,0,hr*.05,hr*.9,hr*.05);{const t=add(ball(),GL,hr*.8,hy+hr*1.6,0,hr*.14,hr*.14,hr*.14);anim(t,(o,n)=>o.scale.setScalar(hr*(.12+.06*Math.abs(Math.sin(n*4)))))}break;
  case'halo':{const h=add(ring(),GL,0,hy+hr*1.75,0,hr*.95,hr*.95,hr);h.rotation.x=Math.PI/2;anim(h,(o,n)=>{o.position.y=hy+hr*(1.75+Math.sin(n*2)*.15);o.rotation.z=n*1.5});break}
  case'pads':for(const e of [-1,1]){add(dome(),C,e*(tw/2+.13),top-.04,0,.2,.17,.22);add(box(),GL,e*(tw/2+.13),top-.05,0,.36,.035,.42)}break;
  case'pack':add(box(),C,0,ty+th*.05,back-f*.12,tw*.62,th*.7,.22);add(box(),GL,0,ty+th*.22,back-f*.235,tw*.34,.05,.02);break;
  case'katana':{const p=new THREE.Group();p.position.set(0,ty+th*.15,back-f*.09);p.rotation.z=.7;root.add(p);add(box(),DK,0,0,0,.06,th*1.35,.05,p);add(box(),GL,0,th*.72,0,.14,.04,.09,p);add(box(),lam(0x3a1010),0,th*.93,0,.05,th*.36,.045,p);break}
  case'cape':{const ge=G('cape',()=>{const c=new THREE.PlaneGeometry(1,1,1,4);c.translate(0,-.5,0);return c});const c=add(ge,C,0,top,back-f*.05,tw*.95,th*1.55,1);anim(c,(o,n)=>o.rotation.x=f*(.16+Math.sin(n*2.6)*.09));add(box(),GL,0,top,back-f*.05,tw*.98,.05,.04);break}
  case'wings':for(const e of [-1,1]){const p=new THREE.Group();p.position.set(e*.1,top-.15,back-f*.08);root.add(p);
     for(let i=0;i<4;i++){const q=add(box(),i%2?GL:C,e*(.22+i*.19),.2-i*.1,0,.16,.66-i*.08,.03,p);q.rotation.z=-e*(.75+i*.22)}
     const drv=add(box(),GL,e*.12,0,0,.22,.06,.05,p);anim(drv,(o,n)=>p.rotation.y=e*f*(.25+Math.sin(n*3.2)*.35))}break;
  case'tail':{let par=root;for(let i=0;i<5;i++){const p=new THREE.Group();p.position.set(0,i?0:ty-th*.45,i?-f*.17:back);par.add(p);add(box(),i<4?C:GL,0,0,-f*.09,.16-i*.025,.14-i*.022,.2,p);if(i<4){const m=add(cone(),GL,0,.1,-f*.09,.03,.1,.03,p);anim(m,(o,n)=>p.rotation.y=Math.sin(n*3-i*.8)*.28)}par=p}break}
  case'aura':{for(let i=0;i<(s.r==='L'?14:8);i++){const sp=add(ball(),basic(a.gl,.85),0,0,0,.028,.028,.028),ph=i*2.4,rad=tw*.75+(i%3)*.09;anim(sp,(o,n)=>{const t=(n*.35+i*.137)%1;o.position.set(Math.cos(n*1.3+ph)*rad,.15+t*(hy+hr*1.4),Math.sin(n*1.3+ph)*rad)})}
    const rg=add(ring(),basic(a.gl,.5),0,.09,0,tw*.9,tw*.9,.3);rg.rotation.x=Math.PI/2;anim(rg,(o,n)=>o.scale.set(tw*(.85+Math.sin(n*3)*.12),tw*(.85+Math.sin(n*3)*.12),.3));break}
 }
}
window.szkDress=szkDress;
/* اندازه‌ی مدل‌های مختلف بازی */
window.SZK_DIM={std:{hy:1.85,hr:.26,ty:1.1,tw:.8,th:1.05,td:.5,f:-1,hair:6},br:{hy:1.62,hr:.175,ty:1.1,tw:.52,th:.68,td:.3,f:1,hair:2},story:{hy:3.34,hr:.37,ty:2.2,tw:1.15,th:1.3,td:.72,f:1},fb:{hy:1.72,hr:.2,ty:1.15,tw:.62,th:.7,td:.34,f:1}};

/* ---------- امتیاز، آمار، باز شدن ---------- */
let ST={p:300,k:0,brk:0,brm:0,brw:0,day:0,last:''};
try{Object.assign(ST,JSON.parse(localStorage.getItem('sz_skm')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('sz_skm',JSON.stringify(ST))}catch(e){}};
const idxOf=()=>SKIN.map((s,i)=>i).slice(BASE);
const owns=i=>{const s=SKIN[i];if(!s)return false;if(!s.art)return !s.lg||cpOwns('s:'+i);return !!s.art.free||cpOwns('s:'+i)};
window.szkOwns=owns;
function toast(t,c){let e=document.getElementById('szkt');if(!e){e=document.createElement('div');e.id='szkt';document.body.appendChild(e)}e.textContent=t;e.style.borderColor=c||'#ffd24d';e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
function unlock(i){if(owns(i))return;UNL.push('s:'+i);cpSave();toast('🎉 اسکین تازه: '+SKIN[i].n,RAR[SKIN[i].r].col)}
function check(){for(const i of idxOf()){const q=SKIN[i].art.req;if(q&&!owns(i)&&ST[q[0]]>=q[1])unlock(i)}}
const PTS={k:8,brk:15,brm:60,brw:250,day:100};
window.szStat=function(k,n){n=n||1;if(!(k in PTS))return;ST[k]+=n;ST.p+=PTS[k]*n;save();check()};
{const day=new Date().toDateString();if(ST.last!==day){ST.last=day;ST.day++;ST.p+=PTS.day;save()}}

/* ---------- پیش‌نمایش سه‌بعدی ---------- */
function model(i){const s=SKIN[i]||SKIN[0],g=rmk('',0,i);for(const c of [...g.children])if(c.isSprite||c.name==='blob'||c.name==='szk')g.remove(c);
 g.children[3].visible=false; /* تفنگ */
 if(s.art)szkDress(g,i,SZK_DIM.std);return g}
let thumbR=null,thumbS=null,thumbC=null;const thumbs={};
function stage(sc){sc.add(new THREE.HemisphereLight(0xdfeaff,0x3a2c44,.95));const d=new THREE.DirectionalLight(0xfff0d8,.8);d.position.set(2,3,-4);sc.add(d);const r=new THREE.DirectionalLight(0x66aaff,.6);r.position.set(-3,2,3);sc.add(r)}
function thumb(i){if(thumbs[i])return thumbs[i];
 if(!thumbR){thumbR=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});thumbR.setSize(220,260);thumbS=new THREE.Scene();stage(thumbS);thumbC=new THREE.PerspectiveCamera(34,220/260,.1,30);thumbC.position.set(.9,1.75,-4.3);thumbC.lookAt(0,1.2,0)}
 const m=model(i);thumbS.add(m);thumbR.render(thumbS,thumbC);const u=thumbR.domElement.toDataURL('image/png');thumbS.remove(m);return thumbs[i]=u}

/* ---------- فروشگاه ---------- */
const css=document.createElement('style');css.textContent=`
#szkt{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:100002;background:#101522f2;border:2px solid #ffd24d;border-radius:14px;padding:10px 18px;color:#fff;font:800 15px Vazirmatn,system-ui;opacity:0;pointer-events:none;white-space:nowrap}
#szkt.on{animation:szkT 2.6s ease both}
@keyframes szkT{0%{opacity:0;transform:translateX(-50%) scale(.7)}10%,85%{opacity:1;transform:translateX(-50%) scale(1)}100%{opacity:0}}
#szks{position:fixed;inset:0;z-index:100000;direction:rtl;color:#fff;font-family:Vazirmatn,system-ui,sans-serif;background:radial-gradient(90% 70% at 30% 0%,#33508a,#111a33 55%,#070a14);display:flex;flex-direction:column;animation:szkIn .3s ease both}
@keyframes szkIn{from{opacity:0;transform:scale(1.04)}}
#szks header{display:flex;gap:8px;align-items:center;padding:8px 12px}
#szks header b{font-size:18px;flex:1}
#szks .pts{background:#ffd24d22;border:1px solid #ffd24d88;border-radius:20px;padding:4px 12px;font-weight:800;color:#ffe08a;white-space:nowrap}
#szks button{font:700 13px Vazirmatn,system-ui;color:#fff;background:#ffffff14;border:1px solid #ffffff38;border-radius:10px;padding:7px 11px;cursor:pointer;white-space:nowrap;transition:transform .15s,background .2s}
#szks button:active{transform:scale(.95)}
#szks button.on{background:#ffd24d;color:#111;border-color:#ffd24d}
#szks .row{display:flex;gap:6px;overflow-x:auto;padding:0 12px 7px;flex:none;scrollbar-width:none}
#szks main{flex:1;display:flex;gap:10px;min-height:0;padding:0 10px 10px}
#szks .grid{flex:1;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;align-content:start}
#szks .card{position:relative;border-radius:14px;border:2px solid var(--c);background:linear-gradient(170deg,#ffffff1c,#ffffff05 55%,color-mix(in srgb,var(--c) 35%,transparent));padding:4px;text-align:center;cursor:pointer;animation:szkC .35s ease both;transition:transform .15s,box-shadow .2s}
@keyframes szkC{from{opacity:0;transform:translateY(14px)}}
#szks .card:hover,#szks .card.sel{transform:translateY(-3px);box-shadow:0 6px 22px color-mix(in srgb,var(--c) 70%,transparent)}
#szks .card.L::after,#szks .card.E::after{content:'';position:absolute;inset:0;border-radius:12px;pointer-events:none;background:linear-gradient(115deg,transparent 40%,#ffffff40 50%,transparent 60%) 0 0/250% 100%;animation:szkS 2.8s linear infinite}
@keyframes szkS{from{background-position:120% 0}to{background-position:-120% 0}}
#szks .card img{width:100%;aspect-ratio:22/26;display:block}
#szks .card.lock img{filter:brightness(.5) saturate(.5)}
#szks .card small{display:block;font-size:11px;color:var(--c);font-weight:800}
#szks .card span{display:block;font-size:12px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#szks .card i{position:absolute;top:5px;left:7px;font-style:normal;font-size:15px}
#szks aside{width:min(280px,38vw);display:flex;flex-direction:column;gap:6px;background:#ffffff0d;border:1px solid #ffffff26;border-radius:16px;padding:8px;text-align:center;overflow-y:auto}
#szks aside canvas{width:100%;height:220px;flex:none;touch-action:none}
#szks .bar{height:8px;border-radius:6px;background:#ffffff22;overflow:hidden}#szks .bar div{height:100%;background:var(--c)}
@media (orientation:portrait){#szks main{flex-direction:column-reverse}#szks aside{width:auto;flex:none;max-height:46vh}#szks aside canvas{height:170px}}
@media (max-height:460px){#szks aside canvas{height:130px}#szks header{padding:5px 12px}#szks .row{padding-bottom:5px}#szks .row button{padding:4px 9px}}`;
document.head.appendChild(css);
let shop=null;
function h(t,c,x,p){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e}
function equip(i){setSkin('b'+i);toast('✅ پوشیدی: '+SKIN[i].n,'#7dffb0')}
const equipped=()=>P.skinId&&P.skinId[0]==='b'?+P.skinId.slice(1):-1;
function open(){if(shop)return;check();
 const o=h('div','',null,document.body);o.id='szks';shop=o;
 const hd=h('header','',null,o);h('b','','👕 فروشگاه اسکین (همه رایگان)',hd);const pts=h('span','pts','',hd),x=h('button','','✕',hd);
 const F={cat:'all',rar:'all',own:'all'};let sel=equipped()>=0?equipped():BASE;
 const rows=[['cat',[['all','همه'],...Object.entries(CAT),['old','⭐ کلاسیک']]],['rar',[['all','همه‌ی درجه‌ها'],...Object.entries(RAR).map(([k,v])=>[k,v.n])]],['own',[['all','همه'],['yes','✅ دارم'],['no','🔒 ندارم']]]];
 for(const [key,list] of rows){const r=h('div','row',null,o);for(const [val,label] of list){const b=h('button',F[key]===val?'on':'',label,r);b.onclick=()=>{F[key]=val;for(const c of r.children)c.classList.toggle('on',c===b);grid()}}}
 const main=h('main','',null,o),gr=h('div','grid',null,main),side=h('aside','',null,main);
 /* پیش‌نمایش زنده */
 const cv=h('canvas','',null,side),info=h('div','',null,side);
 let ren=null,sc,cam,man=null,raf=0,ang=.5,drag=null;
 try{ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});ren.setPixelRatio(Math.min(window.devicePixelRatio||1,2));sc=new THREE.Scene();stage(sc);cam=new THREE.PerspectiveCamera(36,1,.1,30);cam.position.set(0,1.8,-4.4);cam.lookAt(0,1.2,0);
  const pad=new THREE.Mesh(new THREE.CylinderGeometry(1,1.1,.12,40),new THREE.MeshLambertMaterial({color:0x2a3350,emissive:0x101830}));pad.position.y=-.06;sc.add(pad)}catch(e){cv.remove()}
 cv.onpointerdown=e=>{drag=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(drag!==null){ang+=(e.clientX-drag)*.015;drag=e.clientX}};cv.onpointerup=cv.onpointercancel=()=>drag=null;
 let last=0;const loop=t=>{raf=requestAnimationFrame(loop);if(!ren||t-last<30)return;last=t;const w=cv.clientWidth,ht=cv.clientHeight;if(!w||!ht)return;if(cv._w!==w||cv._h!==ht){cv._w=w;cv._h=ht;ren.setSize(w,ht,false);cam.aspect=w/ht;cam.updateProjectionMatrix()}if(drag===null)ang+=.012;if(man){man.rotation.y=ang;man.position.y=Math.sin(t/600)*.025}ren.render(sc,cam)};raf=requestAnimationFrame(loop);
 function detail(){const s=SKIN[sel],a=s.art,has=owns(sel),r=a?RAR[s.r]:{n:s.lg?'افسانه‌ای':'کلاسیک',col:s.lg?'#ffb020':'#9aa7b8'};
  pts.textContent='⭐ '+ST.p+' امتیاز';if(sc){if(man)sc.remove(man);man=model(sel);sc.add(man)}
  info.replaceChildren();info.style.setProperty('--c',r.col);h('div','',s.n,info).style.cssText='font-size:17px;font-weight:900';h('div','',r.n+(a?' · '+CAT[a.cat||s.cat]:''),info).style.cssText='color:'+r.col+';font-weight:800;font-size:12px;margin-bottom:6px';
  if(has){const on=equipped()===sel,b=h('button',on?'':'on',on?'✓ پوشیده‌ای':'پوشیدن',info);b.style.width='100%';b.onclick=()=>{equip(sel);detail();grid()};return}
  if(a&&a.req){const [k,n]=a.req,v=Math.min(n,ST[k]);h('div','','🎯 مأموریت: '+n+' '+STAT[k]+' ('+v+'/'+n+')',info).style.cssText='font-size:12px;margin:4px 0';const bar=h('div','bar',null,info);h('div','',null,bar).style.width=(v/n*100)+'%';h('div','','یا همین حالا با امتیاز:',info).style.cssText='font-size:11px;color:#9ab;margin:6px 0 3px'}
  if(a){const b=h('button','on','باز کردن با ⭐ '+a.cost,info);b.style.width='100%';if(ST.p<a.cost){b.classList.remove('on');b.textContent='⭐ '+a.cost+' لازمه ('+(a.cost-ST.p)+' کم داری)';b.disabled=true}b.onclick=()=>{if(ST.p<a.cost||owns(sel))return;ST.p-=a.cost;save();unlock(sel);equip(sel);detail();grid()}}
  else h('div','','از گردونه باز می‌شه',info).style.cssText='font-size:12px;color:#9ab'}
 function grid(){gr.replaceChildren();let n=0;
  /* تازه‌ها اول، کلاسیک‌ها آخر */
  [...SKIN.keys()].sort((p,q)=>(SKIN[q].art?1:0)-(SKIN[p].art?1:0)||p-q).forEach(i=>{const s=SKIN[i],a=s.art,cat=a?s.cat:'old',rar=a?s.r:(s.lg?'L':'C');if(F.cat!=='all'&&F.cat!==cat)return;if(F.rar!=='all'&&F.rar!==rar)return;const has=owns(i);if(F.own==='yes'&&!has||F.own==='no'&&has)return;
   const d=h('div','card '+rar+(has?'':' lock')+(i===sel?' sel':''),null,gr);d.style.setProperty('--c',RAR[rar].col);d.style.animationDelay=Math.min(n++,14)*.03+'s';d.dataset.i=i;
   const im=h('img','',null,d);im.alt=s.n;h('span','',s.n,d);h('small','',RAR[rar].n,d);h('i','',equipped()===i?'✅':has?'':'🔒',d);
   d.onclick=()=>{sel=i;for(const c of gr.children)c.classList.toggle('sel',c===d);detail()}});
  if(!n)h('div','','اسکینی با این فیلتر نیست',gr);queue()}
 /* تصویرها یکی‌یکی ساخته می‌شوند تا صفحه گیر نکند */
 let tq=0;function queue(){clearTimeout(tq);const step=()=>{if(!shop)return;const c=[...gr.querySelectorAll('.card')].find(c=>!c.firstChild.getAttribute('src'));if(!c)return;try{c.firstChild.src=thumb(+c.dataset.i)}catch(e){c.firstChild.src='data:,'}tq=setTimeout(step,0)};tq=setTimeout(step,30)}
 x.onclick=()=>{cancelAnimationFrame(raf);clearTimeout(tq);if(ren){ren.dispose();ren.forceContextLoss()}o.remove();shop=null;try{renderSk()}catch(e){}};
 grid();detail()}
window.szkOpen=open;

/* دکمه‌ها: لابی و منوی ⚙ */
{const m=document.getElementById('menu'),b=h('button','','👕 فروشگاه اسکین · Skins',m);b.id='szkbtn';b.type='button';b.style.cssText='order:8;width:min(560px,94vw);min-height:52px;margin:10px 0 0;font-size:16px;font-weight:800;border-radius:16px;border:1px solid #ffd24daa;background:linear-gradient(90deg,#4a2a7a,#2a3f7a);color:#fff;cursor:pointer';b.onclick=open;
 const g=h('button','gb','👕 فروشگاه اسکین');g.id='gm11';g.onclick=()=>{try{setGear(false)}catch(e){}if(started)try{document.exitPointerLock()}catch(e){}open()};const at=document.getElementById('gm3');at.parentNode.insertBefore(g,at)}

check();
/* اسکین ذخیره‌شده (اگر از اسکین‌های تازه است) دوباره پوشیده شود */
try{const v=localStorage.getItem('sz_skin2');if(v)setSkin(v)}catch(e){}
})();
