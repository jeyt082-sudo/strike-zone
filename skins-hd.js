/* ============================================================
   گرافیک HD اسکین‌ها: متریال PBR، برجستگی سطح، تجهیزات و فینیش سلاح
   روی گوشی ضعیف خودکار سبک می‌شود (بدون نقشه‌ی برجستگی، متریال ساده).
   ============================================================ */
(function(){
'use strict';
let HI=(()=>{try{const f=localStorage.getItem('sz_gfx');if(f)return f==='hd'}catch(e){}return (navigator.deviceMemory||8)>4&&(navigator.hardwareConcurrency||8)>4})();
const rng=seed=>{let a=seed>>>0;return()=>{a=(a*1664525+1013904223)>>>0;return a/4294967296}};
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h||w;return[c,c.getContext('2d')]};
const ctex=(c,rep)=>{const t=new THREE.CanvasTexture(c);t.anisotropy=HI?8:2;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};

/* بازتاب محیط: یک تصویر ۳۶۰ درجه‌ی کوچک؛ three برای هر رندرر خودش تبدیلش می‌کند */
const ENV=(()=>{const [c,x]=cvs(256,128),g=x.createLinearGradient(0,0,0,128);[[0,'#5d8fd6'],[.42,'#dfeaff'],[.52,'#8d8474'],[1,'#2b2620']].forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.fillRect(0,0,256,128);
 for(const [px,py,r,col] of [[40,26,20,'#fff8e8'],[170,34,14,'#cfe0ff'],[228,58,10,'#ffd9a0']]){const q=x.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(px-r,py-r,r*2,r*2)}
 const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;return t})();

/* ---------- نقشه‌های برجستگی (نرمال) ---------- */
function heightCanvas(kind){const n=256,[c,x]=cvs(n),R=rng(kind.length*977+kind.charCodeAt(0));x.fillStyle='#808080';x.fillRect(0,0,n,n);
 const speck=(cnt,s,a)=>{for(let i=0;i<cnt;i++){x.fillStyle=R()<.5?'rgba(255,255,255,'+a+')':'rgba(0,0,0,'+a+')';x.fillRect(R()*n,R()*n,s,s)}};
 if(kind==='cloth'){for(let i=0;i<n;i+=4){x.fillStyle='rgba(255,255,255,.22)';x.fillRect(i,0,2,n);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,i,n,2)}speck(2500,2,.2);
  /* چین‌خوردگی */for(let i=0;i<14;i++){x.strokeStyle=R()<.5?'rgba(255,255,255,.14)':'rgba(0,0,0,.18)';x.lineWidth=5+R()*8;x.beginPath();const px=R()*n,py=R()*n;x.moveTo(px,py);x.quadraticCurveTo(px+(R()-.5)*90,py+(R()-.5)*30,px+(R()-.5)*120,py+(R()-.5)*40);x.stroke()}}
 else if(kind==='leather'){for(let i=0;i<1400;i++){const px=R()*n,py=R()*n,r=2+R()*4;x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;x.beginPath();x.arc(px,py,r,0,6.3);x.stroke()}speck(2000,1,.3)}
 else if(kind==='metal'){for(let i=0;i<500;i++){x.fillStyle=R()<.5?'rgba(255,255,255,.09)':'rgba(0,0,0,.09)';x.fillRect(R()*n,R()*n,20+R()*80,1)}
  x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=3;for(const y of [42,150,212]){x.beginPath();x.moveTo(0,y);x.lineTo(n,y);x.stroke()}x.beginPath();x.moveTo(128,42);x.lineTo(128,150);x.stroke();
  for(const [px,py] of [[14,28],[242,28],[14,166],[242,166],[114,96],[142,96]]){x.fillStyle='#d0d0d0';x.beginPath();x.arc(px,py,4,0,6.3);x.fill()}
  for(let i=0;i<40;i++){x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=.7;const px=R()*n,py=R()*n;x.beginPath();x.moveTo(px,py);x.lineTo(px+(R()-.5)*30,py+(R()-.5)*14);x.stroke()}}
 else if(kind==='scale'){for(let r=0;r<18;r++)for(let i=0;i<17;i++){const px=i*16+(r%2)*8,py=r*15,q=x.createRadialGradient(px,py-2,1,px,py,10);q.addColorStop(0,'#d8d8d8');q.addColorStop(1,'#505050');x.fillStyle=q;x.beginPath();x.arc(px,py,9,0,Math.PI);x.fill()}}
 else if(kind==='skin'){speck(3500,2,.1)}
 return c}
const normals={};
function normalMap(kind,strength){const k=kind+strength;if(normals[k])return normals[k];const src=heightCanvas(kind),n=src.width,d=src.getContext('2d').getImageData(0,0,n,n).data,[c,x]=cvs(n),out=x.createImageData(n,n),o=out.data;
 const h=(i,j)=>d[(((j+n)%n)*n+((i+n)%n))*4]/255;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const dx=(h(i-1,j)-h(i+1,j))*strength,dy=(h(i,j+1)-h(i,j-1))*strength,l=Math.hypot(dx,dy,1),p=(j*n+i)*4;o[p]=(dx/l*.5+.5)*255;o[p+1]=(dy/l*.5+.5)*255;o[p+2]=(1/l*.5+.5)*255;o[p+3]=255}
 x.putImageData(out,0,0);return normals[k]=ctex(c)}

/* ---------- جنس‌ها ---------- */
const MAT={cloth:{r:.82,m:.04,n:'cloth',s:1.6,e:.35},leather:{r:.55,m:.12,n:'leather',s:1.4,e:.5},rubber:{r:.9,m:.02,n:'leather',s:.8,e:.2},
 metal:{r:.34,m:.72,n:'metal',s:2.2,e:1.1},gloss:{r:.22,m:.45,n:'metal',s:1.2,e:1.1},scale:{r:.45,m:.35,n:'scale',s:2.4,e:.8},skin:{r:.68,m:0,n:'skin',s:.6,e:.25},gold:{r:.22,m:.95,n:'metal',s:1,e:1.3}};
const applyKind=(m,kind)=>{const k=MAT[kind];m.roughness=k.r;m.metalness=k.m;m.envMap=ENV;m.envMapIntensity=k.e;const nm=normalMap(k.n,k.s);m.normalMap=nm;m.normalScale.set(.8,.8)};
const pbrCache=new Map(),pulse=new Set();
/* متریال ساده‌ی بازی ← متریال PBR با همان تصویر و رنگ */
function pbr(src,kind){const k=(src.map?src.map.uuid:'-')+'|'+src.color.getHex()+'|'+(src.emissive?src.emissive.getHex():0)+'|'+(src.emissiveMap?src.emissiveMap.uuid:'-')+'|'+kind+'|'+src.side;let m=pbrCache.get(k);if(m)return m;
 m=new THREE.MeshStandardMaterial({color:src.color.clone(),map:src.map||null,side:src.side,transparent:src.transparent,opacity:src.opacity});
 if(src.emissive)m.emissive.copy(src.emissive);if(src.emissiveMap){m.emissiveMap=src.emissiveMap;pulse.add(m)}
 applyKind(m,kind);if(!src.map&&!src.emissiveMap&&src.emissive&&src.emissive.getHex())m.emissiveIntensity=src.emissiveIntensity;m.userData.szk=1;pbrCache.set(k,m);return m}
setInterval(()=>{const v=.6+.45*Math.sin(performance.now()/300);for(const m of pulse)m.emissiveIntensity=v},60);

/* ---------- لبه‌های گرد برای بدن جعبه‌ای (UV دست نمی‌خورد) ---------- */
const rounded=new Map();
function roundBox(geo){const p=geo.parameters;if(!p||geo.type!=='BoxGeometry'||geo.userData.szk)return geo;const k=p.width+','+p.height+','+p.depth;let g=rounded.get(k);if(g)return g;
 const w=p.width,h=p.height,d=p.depth,r=Math.min(w,h,d)*.3,s=HI?6:3;g=new THREE.BoxGeometry(w,h,d,s,s,s);
 const a=g.attributes.position,nr=g.attributes.normal,v=new THREE.Vector3(),c=new THREE.Vector3(),cl=(x,l)=>Math.max(-l,Math.min(l,x));
 /* رأس‌های داخلی به سمت لبه فشرده می‌شوند تا گردی نرم شود */
 const sq=(x,half)=>{const t=x/half;return Math.sign(t)*Math.pow(Math.abs(t),.55)*half};
 for(let i=0;i<a.count;i++){v.set(sq(a.getX(i),w/2),sq(a.getY(i),h/2),sq(a.getZ(i),d/2));c.set(cl(v.x,w/2-r),cl(v.y,h/2-r),cl(v.z,d/2-r));const n=v.clone().sub(c).normalize();v.copy(c).addScaledVector(n,r);a.setXYZ(i,v.x,v.y,v.z);nr.setXYZ(i,n.x,n.y,n.z)}
 g.userData.szk=1;rounded.set(k,g);return g}

/* ---------- جنس هر اسکین ---------- */
const BODYKIND={camo:'cloth',vest:'cloth',medal:'cloth',circuit:'gloss',glitch:'gloss',mech:'metal',wrap:'cloth',suit:'leather',galaxy:'gloss',armor:'metal',fur:'leather',flame:'leather',ice:'gloss',scale:'scale',babr:'leather'};
function kindOf(s){if(!s)return'cloth';if(s.art)return BODYKIND[s.art.body]||'cloth';if(s.lg)return'metal';if(s.k)return'leather';if(s.al)return'cloth';return s.t==='plates'?'metal':s.t==='icy'?'leather':'cloth'}

/* مدل را HD می‌کند: متریال و لبه‌های گرد. قبلش نسخه‌ی اصلی نگه داشته می‌شود */
function restore(g){g.traverse(o=>{if(o.isMesh&&o.userData.szkBase){o.material=o.userData.szkBase;delete o.userData.szkBase}})}
function polish(g,idx){const s=SKIN[idx],body=kindOf(s),ch=g.children;
 for(const o of ch){if(!o.isMesh||o.name==='blob')continue;const pa=o.geometry.parameters||{};
  if(o.geometry.type==='BoxGeometry'&&!o.geometry.userData.szk&&pa.depth<pa.width*3&&pa.height>.3)o.geometry=roundBox(o.geometry)}
 if(!HI)return;
 g.traverse(o=>{if(!o.isMesh||o.name==='blob'||o.userData.szkGear)return;const m=o.material;if(!m||Array.isArray(m)||!m.isMeshLambertMaterial)return;
  const pa=o.geometry.parameters||{};let kind=body;
  if(o.userData.head){kind=(s&&s.al&&s.art)?(['knight','robot','visor','astro'].includes(s.art.head)?'metal':s.art.head==='dragon'?'scale':'cloth'):'skin';if(o.userData.hairB||(pa.thetaLength&&pa.thetaLength<2))kind='cloth'}
  else if(pa.depth>=.6&&pa.width<.2)kind='metal';/* تفنگ دست */
  o.userData.szkBase=m;o.material=pbr(m,kind)})}

/* ---------- تجهیزات سه‌بعدی: دستکش، پوتین، کمربند، جلیقه، زانوبند ---------- */
/* ax,hy0: دست‌ها؛ aw: پهنای بازو؛ lx: فاصله‌ی پاها؛ by: کف پا؛ wy: کمر */
const GEAR={std:{ax:.52,hand:.79,aw:.22,ad:.22,lx:.18,lw:.32,ld:.4,by:0,wy:.68,knee:.36,tw:.8,td:.5,ty:1.1,th:1.1,f:-1},
 br:{ax:.34,hand:.84,aw:.15,ad:.17,lx:.13,lw:.2,ld:.24,by:.03,wy:.74,knee:.34,tw:.52,td:.3,ty:1.1,th:.68,f:1}};
const flat={};
function gmatl(col,kind,glow){const k=col+kind+(glow?1:0);if(flat[k])return flat[k];let m;
 if(HI){m=new THREE.MeshStandardMaterial({color:col});applyKind(m,kind)}else m=new THREE.MeshLambertMaterial({color:col});
 if(glow){m.emissive.set(col);m.emissiveIntensity=.7}return flat[k]=m}
const unit={};
const ubox=(w,h,d)=>{const k=[w,h,d].map(v=>v.toFixed(3)).join();return unit[k]||(unit[k]=roundBox(new THREE.BoxGeometry(w,h,d)))};
function gear(g,idx,d){for(let i=g.children.length-1;i>=0;i--)if(g.children[i].name==='szkg')g.remove(g.children[i]);
 const G=d&&(d.hy===SZK_DIM.std.hy?GEAR.std:d.hy===SZK_DIM.br.hy?GEAR.br:null),s=SKIN[idx];if(!G||!s)return;
 const root=new THREE.Group();root.name='szkg';g.add(root);
 const a=s.art,gl=a?a.gl:(s.lg?0xffb000:(s.c||0x8a93a0)),fancy=a?(s.r==='L'||s.r==='E'):!!s.lg;
 const main=a?s.b:(s.b||0x223344),sec=a?s.c:(s.c||0x1a1c20),kind=kindOf(s),metal=kind==='metal'||kind==='scale';
 const dark=gmatl(0x17181c,'leather'),sole=gmatl(0x0b0b0c,'rubber'),strap=gmatl(0x2a241c,'cloth'),plate=gmatl(sec,metal?'metal':'cloth'),
  trim=fancy?gmatl(gl,'gold',!!a):gmatl(0x6c737d,'metal'),buckle=gmatl(fancy?0xffc94a:0x9aa1ab,'gold'),mm=gmatl(main,kind);
 const add=(w,h,dp,m,x,y,z)=>{const o=new THREE.Mesh(ubox(w,h,dp),m);o.position.set(x,y,z);o.raycast=()=>{};o.userData.szkGear=1;root.add(o);return o};
 const F=G.f,u=G.tw;
 for(const e of [-1,1]){
  /* دستکش */add(G.aw*1.18,G.aw*.85,G.ad*1.2,metal?plate:dark,e*G.ax,G.hand,-.0);add(G.aw*1.26,G.aw*.22,G.ad*1.28,trim,e*G.ax,G.hand+G.aw*.5,0);
  /* پوتین + کف */add(G.lw*1.1,G.lw*.62,G.ld*1.16,dark,e*G.lx,G.by+G.lw*.36,F*G.ld*.07);add(G.lw*1.16,G.lw*.16,G.ld*1.26,sole,e*G.lx,G.by+G.lw*.08,F*G.ld*.09);
  add(G.lw*1.14,G.lw*.09,G.ld*1.2,strap,e*G.lx,G.by+G.lw*.62,F*G.ld*.07);
  /* زانوبند */add(G.lw*.72,G.lw*.62,G.ld*.2,plate,e*G.lx,G.knee,F*G.ld*.54);add(G.lw*.4,G.lw*.09,G.ld*.06,trim,e*G.lx,G.knee,F*G.ld*.67)}
 /* کمربند و سگک */add(u*.9,u*.085,G.td*.88,strap,0,G.wy,0);add(u*.16,u*.11,u*.05,buckle,0,G.wy,F*G.td*.47);
 for(const e of [-1,1])add(u*.14,u*.15,u*.09,mm,e*u*.29,G.wy-u*.02,F*G.td*.48);
 /* جلیقه‌ی تاکتیکی / سینه‌بند */
 const military=a?(a.cat==='mil'||s.cat==='mil'||['mech','armor','babr','scale'].includes(a.body)):!s.al;
 if(military){const cy=G.ty+G.th*.02,z=F*(G.td/2+u*.012);
  for(const e of [-1,1]){add(u*.1,G.th*.5,u*.05,strap,e*u*.26,G.ty+G.th*.22,z);add(u*.06,u*.05,u*.03,buckle,e*u*.26,G.ty+G.th*.2,z+F*u*.035)}
  if(metal||fancy){add(u*.56,G.th*.3,u*.07,plate,0,G.ty+G.th*.13,z);add(u*.4,u*.035,u*.02,trim,0,G.ty+G.th*.24,z+F*u*.045)}
  else for(let i=-1;i<=1;i++){add(u*.17,G.th*.2,u*.09,plate,i*u*.2,cy-G.th*.16,z);add(u*.18,G.th*.055,u*.1,mm,i*u*.2,cy-G.th*.08,z)}}
 if(fancy){for(const e of [-1,1])add(u*.025,G.th*.62,u*.02,trim,e*u*.39,G.ty,F*(G.td/2+u*.008))}}

/* ---------- جزئیات روی تصویر لباس‌ها ---------- */
function detail(c,kind,seed,accent){if(c.__szk)return;c.__szk=1;const x=c.getContext('2d'),n=c.width,R=rng(seed);x.save();x.setTransform(n/256,0,0,n/256,0,0);x.shadowBlur=0;x.globalAlpha=1;
 /* دانه‌ی ریز */for(let i=0;i<3200;i++){x.fillStyle=R()<.5?'rgba(255,255,255,.055)':'rgba(0,0,0,.09)';x.fillRect(R()*256,R()*256,1,1)}
 const stitch=(pts)=>{x.setLineDash([4,3]);x.lineWidth=1;x.strokeStyle='rgba(0,0,0,.5)';x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.strokeStyle='rgba(255,255,255,.22)';x.translate(0,1.4);x.stroke();x.translate(0,-1.4);x.setLineDash([])};
 if(kind==='cloth'||kind==='leather'){stitch([[10,14],[246,14]]);stitch([[10,238],[246,238]]);stitch([[34,16],[30,236]]);stitch([[222,16],[226,236]]);stitch([[128,18],[128,190]])}
 if(kind==='metal'||kind==='scale'||kind==='gloss'){x.lineWidth=.8;for(let i=0;i<36;i++){const px=R()*256,py=R()*256;x.strokeStyle='rgba(255,255,255,'+(.12+R()*.22)+')';x.beginPath();x.moveTo(px,py);x.lineTo(px+4+R()*16,py-2-R()*5);x.stroke()}
  const g=x.createLinearGradient(0,0,256,200);g.addColorStop(.22,'rgba(255,255,255,0)');g.addColorStop(.34,'rgba(255,255,255,.14)');g.addColorStop(.46,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,256)}
 /* سایه‌ی لبه‌ها برای حجم */for(const [x0,x1] of [[0,30],[256,226]]){const g=x.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'rgba(0,0,0,.34)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(Math.min(x0,x1),0,30,256)}
 x.restore()}
const oP=patTex,oL=pantsTex;
patTex=s=>{const t=oP(s);if(t&&t.image&&t.image.getContext&&!t.image.__szk){detail(t.image,kindOf(s),(s.n||'').length*31+7);t.anisotropy=HI?8:2;t.needsUpdate=true}return t};
pantsTex=s=>{const t=oL(s);if(t&&t.image&&t.image.getContext&&!t.image.__szk){detail(t.image,kindOf(s)==='metal'?'metal':'cloth',(s.n||'').length*13+3);t.anisotropy=HI?8:2;t.needsUpdate=true}return t};

/* ---------- اتصال به بازی ---------- */
const oDress=szkDress;
window.szkDress=function(g,idx,d){restore(g);oDress(g,idx,d);gear(g,idx,d);
 /* متریال‌های بدن بعد از این تابع هم عوض می‌شوند؛ پس HD کردن در پایان همین نوبت */
 if(g===body)return;/* بدنِ بازیکن اصلی را setSkin بعد از رنگ‌آمیزی HD می‌کند */
 polish(g,idx);queueMicrotask(()=>{restore(g);polish(g,idx)})};
window.szkPolish=(g,idx)=>{restore(g);polish(g,idx)};
const idxNow=()=>P.skinId&&P.skinId[0]==='b'?+P.skinId.slice(1):-1;
const oSet=setSkin;
setSkin=function(id){restore(body);oSet(id);restore(body);if(P.skinId&&P.skinId[0]==='b')polish(body,idxNow())};
const oBot=botSkin;
botSkin=function(g){restore(g);oBot(g);const map=g.children[0].material.map,i=map?SKIN.findIndex(s=>_pc[s.n]===map):-1;polish(g,i<0?0:i)};

/* ---------- سلاح و چاقو ---------- */
/* فینیش خاکستری تا رنگ انتخابی تفنگ رویش بنشیند */
const finishes={};
function finish(style){if(finishes[style])return finishes[style];const [c,x]=cvs(512),R=rng(style.length*401+5);x.fillStyle='#d9d9d9';x.fillRect(0,0,512,512);
 for(let i=0;i<2600;i++){x.fillStyle=R()<.5?'rgba(255,255,255,.16)':'rgba(0,0,0,.1)';x.fillRect(R()*512,R()*512,10+R()*60,1)}
 const L=(w,col,pts)=>{x.lineWidth=w;x.strokeStyle=col;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()};
 if(style==='camo'){for(const col of ['rgba(0,0,0,.42)','rgba(255,255,255,.35)','rgba(0,0,0,.25)'])for(let i=0;i<26;i++){x.fillStyle=col;let px=R()*512,py=R()*512;x.beginPath();x.moveTo(px,py);for(let k=0;k<6;k++)x.quadraticCurveTo(px+(R()-.5)*170,py+(R()-.5)*110,px+(R()-.5)*120,py+(R()-.5)*80);x.fill()}}
 else if(style==='engrave'){for(let i=0;i<44;i++){const px=R()*512,py=R()*512,r=16+R()*34,dir=R()<.5?1:-1;for(const [o,col] of [[0,'rgba(0,0,0,.55)'],[2,'rgba(255,255,255,.8)']]){x.strokeStyle=col;x.lineWidth=2.4;x.beginPath();for(let a=0;a<11;a+=.25){const q=r*(1-a/12),xx=px+Math.cos(a*dir)*q+o,yy=py+Math.sin(a*dir)*q+o;a?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke()}
   L(2,'rgba(0,0,0,.4)',[[px+r,py],[px+r+30,py-14],[px+r+52,py+4]])}for(const y of [30,482]){L(8,'rgba(0,0,0,.45)',[[0,y],[512,y]]);L(3,'#fff',[[0,y+7],[512,y+7]])}}
 else if(style==='tech'){for(let i=0;i<60;i++){let px=Math.round(R()*16)*32,py=Math.round(R()*16)*32;const pts=[[px,py]];for(let k=0;k<3;k++){if(k%2)px+=(R()-.5)*200;else py+=(R()-.5)*200;pts.push([px,py])}L(4,'rgba(0,0,0,.5)',pts);x.fillStyle='#fff';x.beginPath();x.arc(px,py,6,0,6.3);x.fill()}}
 else if(style==='lava'){x.fillStyle='rgba(0,0,0,.45)';x.fillRect(0,0,512,512);for(let i=0;i<46;i++){let px=R()*512,py=R()*512;const pts=[[px,py]];for(let k=0;k<5;k++){px+=(R()-.5)*70;py+=(R()-.5)*70;pts.push([px,py])}L(7,'rgba(255,255,255,.35)',pts);L(2.4,'#ffffff',pts)}}
 else{for(let i=0;i<9;i++)L(2,'rgba(0,0,0,.35)',[[0,i*58+20],[512,i*58+20]]);for(let i=0;i<18;i++){x.fillStyle='rgba(0,0,0,.35)';x.fillRect(40+i*26,230,12,52);x.fillStyle='rgba(255,255,255,.5)';x.fillRect(52+i*26,230,3,52)}}
 /* پیچ‌ها، شیار و خراش لبه */for(const p of [[40,40],[472,40],[40,472],[472,472],[256,120],[256,392]]){const q=x.createRadialGradient(p[0]-4,p[1]-4,1,p[0],p[1],14);q.addColorStop(0,'#fff');q.addColorStop(1,'#444');x.fillStyle=q;x.beginPath();x.arc(p[0],p[1],13,0,6.3);x.fill();L(3,'#222',[[p[0]-7,p[1]],[p[0]+7,p[1]]])}
 x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=6;x.strokeRect(3,3,506,506);for(let i=0;i<70;i++){const px=R()*512,py=R()*512;L(1,'rgba(255,255,255,.7)',[[px,py],[px+(R()-.5)*40,py+(R()-.5)*14]])}
 return finishes[style]=ctex(c,true)}
const STYLE={rifle:'camo',smg:'tech',shotgun:'engrave',sniper:'camo',pistol:'tactical',aurora:'tech',lava:'lava',nova:'tech',mythic:'engrave'};
function weaponMat(col,style,r,m){const t=new THREE.MeshStandardMaterial({color:col,map:finish(style),roughness:r,metalness:m,envMap:ENV,envMapIntensity:1.5,emissive:new THREE.Color(col).multiplyScalar(.12)});t.normalMap=normalMap('metal',1.4);t.normalScale.set(.5,.5);return t}
const gmDone={};
gmat=function(k){if(gmDone[k])return gmDone[k];const t={dk:[0x3c3f45,.38,.75],mt:[0x6d747e,.3,.85],wd:[0x8a5a30,.5,.1],gd:[0xffd24d,.2,.95],cy:[0x35e6ff,.2,.5,1],ol:[0x4d6444,.5,.45],au:[0x39ffb0,.25,.6,1],lv:[0xff7a1a,.35,.4,1],pk:[0xc27aff,.25,.6,1],bk:[0x26232f,.3,.8]}[k]||[0x555555,.4,.6];
 const m=new THREE.MeshStandardMaterial({color:t[0],roughness:t[1],metalness:t[2],envMap:ENV,envMapIntensity:1.3,map:finish(k==='wd'?'tactical':k==='gd'?'engrave':'tactical')});
 if(t[3])m.emissive.set(t[0]);return gmDone[k]=GMAT[k]=m};
for(const k in GMAT)delete GMAT[k];
/* قطعات ریز مشترک: ریل، ماشه، دستگیره، پین‌ها */
function extras(id){const S=GSPEC[id]||GSPEC.rifle,b=S.body,[w,h,len,cx,cy,cz]=b,top=cy+h/2,bot=cy-h/2,back=cz+len/2;
 const add=(ge,m,x,y,z,rx)=>{const o=new THREE.Mesh(ge,gmat(m));o.position.set(x,y,z);if(rx)o.rotation.x=rx;VX.add(o);return o};
 const bx=(a,c,d)=>ubox(a,c,d);
 add(bx(w*.42,.014,len*.82),'dk',cx,top+.007,cz);for(let i=0;i<9;i++)add(new THREE.BoxGeometry(w*.55,.012,len*.035),'mt',cx,top+.019,cz-len*.36+i*len*.09);
 add(bx(w*.6,.13,.055),'bk',cx,bot-.06,back-.075,.32);
 {const t=add(new THREE.TorusGeometry(.035,.007,6,14,Math.PI),'dk',cx,bot-.006,back-.17);t.rotation.y=Math.PI/2;t.rotation.x=Math.PI}
 add(new THREE.BoxGeometry(.01,.035,.012),'mt',cx,bot-.022,back-.17,.25);
 for(const e of [-1,1]){for(const z of [cz-len*.28,cz+len*.22]){const p=add(new THREE.CylinderGeometry(.013,.013,.008,10),'mt',cx+e*(w/2+.003),cy,z);p.rotation.z=Math.PI/2}
  add(new THREE.BoxGeometry(.004,h*.16,len*.62),S===GSPEC.mythic?'gd':'mt',cx+e*(w/2+.002),cy-h*.2,cz)}
 add(new THREE.BoxGeometry(.014,.038,.018),'bk',cx,top+.042,cz-len*.42);add(new THREE.BoxGeometry(.05,.03,.02),'bk',cx,top+.038,back-.06)}
const oShape=gunShape;
let gunM=null,magM=null,handM=null;
function skinGun(id){const style=STYLE[id]||'tactical',old=[vgun.material,vmag.material,pg.material];
 const c1=vgun.material.color.getHex(),c2=vmag.material.color.getHex(),c3=pg.material.color.getHex();
 vgun.material=weaponMat(c1,style,.34,.62);vmag.material=weaponMat(c2,'tactical',.4,.7);pg.material=weaponMat(c3,style,.36,.6);old.forEach(m=>m.dispose())}
gunShape=function(id){oShape(id);skinGun(GSPEC[id]?id:'rifle');extras(id)};
/* تغییر رنگ تفنگ روی همین متریال‌ها می‌نشیند؛ درخشش هم هم‌رنگ می‌شود */
setInterval(()=>{for(const m of [vgun.material,vmag.material,pg.material])if(m.emissive)m.emissive.copy(m.color).multiplyScalar(.12)},400);
gunShape(curW());
window.szkGunMat=(m)=>weaponMat(m.color.getHex(),'engrave',.22,.85);

/* چاقوی میتیک: تیغه‌ی طلاییِ حکاکی‌شده */
knifeSkin=function(g){const q=new THREE.Group();const M=(col,r,m,map,em)=>{const t=new THREE.MeshStandardMaterial({color:col,roughness:r,metalness:m,envMap:ENV,envMapIntensity:1.6,map:map||null});t.emissive.set(col);t.emissiveIntensity=em||.18;return t};
 const gold=M(0xffc42e,.2,.9,finish('engrave'),.3),edge=M(0xfff6d8,.08,1,null,.35),ruby=M(0xff2a4d,.1,.5,null,.6),grip=M(0x3a0e18,.6,.2,finish('tech'),.1);
 const add=(geo,mat,x,y,z,rx)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(rx)m.rotation.x=rx;q.add(m);return m};
 const sh=new THREE.Shape();[[0,-.04],[.3,-.045],[.46,.012],[.36,.05],[.3,.038],[.26,.052],[.22,.04],[.18,.054],[0,.046]].forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));
 const bl=new THREE.ExtrudeGeometry(sh,{depth:.008,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:2});bl.translate(0,0,-.004);bl.rotateY(Math.PI/2);
 {const uv=bl.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2.2,uv.getY(i)*8)}
 add(bl,[gold,edge],0,0,-.02);add(new THREE.BoxGeometry(.024,.01,.26),ruby,0,.004,-.18);
 add(ubox(.075,.15,.036),gold,0,0,-.008);add(new THREE.OctahedronGeometry(.022),ruby,0,0,-.008).scale.set(2,1,1);
 add(new THREE.CylinderGeometry(.027,.03,.16,14),grip,0,0,.09,Math.PI/2);for(let i=0;i<4;i++)add(new THREE.TorusGeometry(.031,.004,6,18),gold,0,0,.04+i*.035);
 add(new THREE.SphereGeometry(.036,14,12),ruby,0,0,.182);add(new THREE.TorusGeometry(.036,.006,6,18),gold,0,0,.182);
 q.name='mk';g.add(q);return q};
for(const g of [vk,bk]){const q=g.getObjectByName('mk');if(q)g.remove(q)}
{const bm=new THREE.MeshStandardMaterial({color:0xd7dde6,roughness:.18,metalness:.95,envMap:ENV,envMapIntensity:1.5,map:finish('tactical')}),hm=new THREE.MeshStandardMaterial({color:0x4a2d1a,roughness:.6,metalness:.15,envMap:ENV,map:finish('tech')});
 for(const g of [vk,bk]){g.children[0].material=bm;g.children[1].material=hm}}
knifeApply();
window.SZK_HD=HI;
/* دکمه‌ی ⚙: انتخاب دستی */
{const b=document.createElement('button');b.className='gb';b.id='gm12';b.textContent=HI?'✨ گرافیک اسکین: HD':'✨ گرافیک اسکین: سبک';
 b.onclick=()=>{try{localStorage.setItem('sz_gfx',HI?'low':'hd')}catch(e){}location.reload()};const at=document.getElementById('gm3');at.parentNode.insertBefore(b,at)}
/* اگر بازی فهمید گوشی کند است (کلاس lite) و خود کاربر چیزی انتخاب نکرده، متریال‌ها سبک می‌شوند */
new MutationObserver((l,ob)=>{if(!document.body.classList.contains('lite'))return;ob.disconnect();try{if(localStorage.getItem('sz_gfx'))return}catch(e){}
 HI=false;window.SZK_HD=false;document.getElementById('gm12').textContent='✨ گرافیک اسکین: سبک';
 try{restore(scene);setSkin(P.skinId)}catch(e){}}).observe(document.body,{attributes:true,attributeFilter:['class']});
/* مدل‌هایی که قبل از این فایل ساخته شده‌اند */
try{[...enemies,...allies].forEach(botSkin)}catch(e){}
try{setSkin(P.skinId)}catch(e){}
})();
