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

/* ---------- جعبه‌ی لبه‌گرد برای قطعات تجهیزات ---------- */
function roundBox(g,w,h,d){const r=Math.min(w,h,d)*.32,a=g.attributes.position,nr=g.attributes.normal,v=new THREE.Vector3(),c=new THREE.Vector3(),cl=(x,l)=>Math.max(-l,Math.min(l,x)),sq=(x,half)=>{const t=x/half;return Math.sign(t)*Math.pow(Math.abs(t),.55)*half};
 for(let i=0;i<a.count;i++){v.set(sq(a.getX(i),w/2),sq(a.getY(i),h/2),sq(a.getZ(i),d/2));c.set(cl(v.x,w/2-r),cl(v.y,h/2-r),cl(v.z,d/2-r));const n=v.clone().sub(c).normalize();v.copy(c).addScaledVector(n,r);a.setXYZ(i,v.x,v.y,v.z);nr.setXYZ(i,n.x,n.y,n.z)}return g}
const unit={};
const ubox=(w,h,d)=>{const k=[w,h,d].map(v=>v.toFixed(3)).join(),s=HI?3:2;return unit[k]||(unit[k]=roundBox(new THREE.BoxGeometry(w,h,d,s,s,s),w,h,d))};

/* ---------- جنس هر اسکین ---------- */
const BODYKIND={camo:'cloth',vest:'cloth',medal:'cloth',circuit:'gloss',glitch:'gloss',mech:'metal',wrap:'cloth',suit:'leather',galaxy:'gloss',armor:'metal',fur:'leather',flame:'leather',ice:'gloss',scale:'scale',babr:'leather'};
function kindOf(s){if(!s)return'cloth';if(s.art)return BODYKIND[s.art.body]||'cloth';if(s.lg)return'metal';if(s.k)return'leather';if(s.al)return'cloth';return s.t==='plates'?'metal':s.t==='icy'?'leather':'cloth'}

/* مدل را HD می‌کند: متریال و لبه‌های گرد. قبلش نسخه‌ی اصلی نگه داشته می‌شود */
function restore(g){g.traverse(o=>{if(o.isMesh&&o.userData.szkBase){o.material=o.userData.szkBase;delete o.userData.szkBase}})}
function polish(g,idx){const s=SKIN[idx],body=kindOf(s);
 shape(g);
 if(!HI)return;
 g.traverse(o=>{if(!o.isMesh||o.name==='blob'||o.userData.szkGear)return;const m=o.material;if(!m||Array.isArray(m)||!m.isMeshLambertMaterial)return;
  const pa=o.geometry.parameters||{};let kind=body;
  if(o.userData.head){kind=(s&&s.al&&s.art)?(['knight','robot','visor','astro'].includes(s.art.head)?'metal':s.art.head==='dragon'?'scale':'cloth'):'skin';if(o.userData.hairB||(pa.thetaLength&&pa.thetaLength<2))kind='cloth'}
  else if(pa.depth>=.6&&pa.width<.2)kind='metal';/* تفنگ دست */
  o.userData.szkBase=m;o.material=pbr(m,kind)})}

/* ---------- بدن انسانی: همان مش‌های جعبه‌ای فرم می‌گیرند (UV، انیمیشن و محدوده‌ی تیر خوردن دست نمی‌خورد) ---------- */
const lerpP=(P,t)=>{for(let i=1;i<P.length;i++)if(t<=P[i][0]){const a=P[i-1],b=P[i],k=(t-a[0])/(b[0]-a[0]),s=k*k*(3-2*k);return a[1]+(b[1]-a[1])*s}return P[P.length-1][1]};
/* برش افقی گرد + پهنای متغیر در ارتفاع */
function sculpt(w,h,d,o){const sg=HI?o.seg||[10,14,8]:[6,8,5],g=new THREE.BoxGeometry(w,h,d,sg[0],sg[1],sg[2]),a=g.attributes.position,n=o.n||2.3;
 for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),u=x/(w/2),v=z/(d/2),m=Math.max(Math.abs(u),Math.abs(v)),len=Math.pow(Math.pow(Math.abs(u),n)+Math.pow(Math.abs(v),n),1/n),k=len>0?m/len:1,t=y/h+.5;
  a.setXYZ(i,x*k*lerpP(o.sx,t),y,z*k*lerpP(o.sz||o.sx,t)+(o.zo?lerpP(o.zo,t)*d:0))}
 return g}
function smooth(g){g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,m=new Map(),key=i=>Math.round(p.getX(i)*500)+','+Math.round(p.getY(i)*500)+','+Math.round(p.getZ(i)*500);
 for(let i=0;i<p.count;i++){const k=key(i);let v=m.get(k);if(!v)m.set(k,v=[0,0,0]);v[0]+=n.getX(i);v[1]+=n.getY(i);v[2]+=n.getZ(i)}
 for(let i=0;i<p.count;i++){const v=m.get(key(i)),l=Math.hypot(v[0],v[1],v[2])||1;n.setXYZ(i,v[0]/l,v[1]/l,v[2]/l)}return g}
/* چند هندسه در یکی؛ با رنگ رأس برای تجهیزات */
function merge(list){const P=[],N=[],U=[],C=[],col=new THREE.Color();for(const it of list){const g=it.g.index?it.g.toNonIndexed():it.g.clone();if(it.m)g.applyMatrix4(it.m);const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;col.setHex(it.c==null?0xffffff:it.c);
  for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));U.push(u?u.getX(i):0,u?u.getY(i):0);C.push(col.r,col.g,col.b)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return g}
const at=(x,y,z,rx,ry,rz)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),new THREE.Vector3(1,1,1));

const TORSO={sx:[[0,.82],[.18,.74],[.55,.92],[.78,1],[.9,.95],[1,.5]],sz:[[0,.84],[.3,.74],[.66,1],[.86,.9],[1,.5]],n:2.5};
const ARM={sx:[[0,.62],[.22,.82],[.45,.74],[.68,1.06],[.88,1.14],[1,.62]],n:2,seg:[8,12,8]};
const LEG={sx:[[0,.74],[.14,.68],[.34,.92],[.52,.8],[.74,1.02],[1,1.08]],n:2,seg:[8,12,8]};
const HIPS={sx:[[0,.94],[.5,1],[1,.88]],n:2.6,seg:[10,4,8]};
/* دو پا از یک جعبه؛ هر پا نیمه‌ی خودش از تصویر شلوار را می‌گیرد */
function twoLegs(w,h,d){return merge([-1,1].map(e=>{const g=sculpt(w*.47,h,d*.86,LEG),p=g.attributes.position,u=g.attributes.uv,f=g.groups;
  for(const face of [4,5]){const gr=f[face],ids=new Set();for(let i=gr.start;i<gr.start+gr.count;i++)ids.add(g.index.getX(i));for(const i of ids)u.setX(i,(e<0?0:.5)+u.getX(i)*.5)}
  return{g,m:at(e*w*.26,0,0)}}))}
/* تفنگ دست: بدنه، لوله، قنداق، خشاب، دسته و دوربین؛ F جهت لوله */
function rifle(L,F){const k=L/.8,b=(w,h,d,x,y,z,rx)=>({g:new THREE.BoxGeometry(w,h,d*k),m:at(x,y,z*k*F,rx)}),c=(r,l,y,z)=>({g:new THREE.CylinderGeometry(r,r,l*k,10),m:at(0,y,z*k*F,Math.PI/2)});
 return merge([b(.085,.11,.34,0,0,0),b(.072,.085,.22,0,-.005,.27),b(.03,.02,.5,0,.066,.08),c(.02,.2,.008,.46),c(.03,.06,.008,.55),c(.012,.16,.055,.4),
  b(.06,.085,.14,0,-.012,-.23),b(.07,.14,.06,0,-.035,-.33),b(.05,.14,.06,0,-.11,-.1,.35*F),b(.055,.17,.085,0,-.13,.09,-.22*F),b(.055,.07,.085,0,-.23,.115,-.4*F),
  c(.034,.15,.115,-.02),b(.02,.04,.03,0,.085,-.02),b(.018,.045,.018,0,.085,.34)])}

/* ساعد به جلو خم و به سمت تفنگ کشیده می‌شود؛ e=سمت دست */
function bend(g,h,F,e){const p=g.attributes.position,dx=e<0?h*.55:-h*.22;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(y>=0)continue;const k=Math.min(1,-y/(h*.16)),an=1.6*k,c=Math.cos(an),sn=Math.sin(an);
  p.setXYZ(i,x+dx*Math.min(1,-y/(h*.5)),y*c-F*z*sn,z*c-F*y*sn)}g.computeBoundingSphere();return g}
const armed=o=>{const gn=o.parent&&o.parent.children.find(c=>c.isMesh&&shapeKind(c)==='gun'||c.isMesh&&c.geometry.userData.gun);return gn?(gn.position.z<0?-1:1):0};
const shaped=new Map();
function shapeKind(o){const p=o.geometry.parameters;if(o.geometry.type!=='BoxGeometry'||!p)return null;const w=p.width,h=p.height,d=p.depth,y=o.position.y;
 if(w<=.13&&h<=.16&&d>=.6)return'gun';
 if(w>=.5&&d>=.26&&d<=.6){if(h>=.6)return y<.6?'legs':'torso';if(h>=.25&&h<=.35)return'hips';return null}
 if(w<=.25&&d<=.26&&h>=.28&&h<=.8)return(y>=.8||w<.18)?'arm':'leg';
 if(w<=.3&&h<=.16&&d>=.3&&d<=.4)return'boot';return null}
function hitAsBox(o,orig){o.raycast=function(rc,list){const g=this.geometry;this.geometry=orig;THREE.Mesh.prototype.raycast.call(this,rc,list);this.geometry=g}}
function reshape(o){const kind=shapeKind(o);if(!kind)return;const orig=o.geometry,p=orig.parameters,hold=kind==='arm'?armed(o):0,e=o.position.x<0?-1:1,F=hold||(o.position.z<0?-1:1),key=kind+[p.width,p.height,p.depth,F,HI,hold,hold?e:0].join();
 if(kind==='gun'&&o.position.x>.3)o.position.x=.22;let g=shaped.get(key);
 if(!g){const w=p.width,h=p.height,d=p.depth;
  g=kind==='torso'?smooth(sculpt(w,h,d,TORSO)):kind==='arm'?smooth(sculpt(w,h,d,ARM)):kind==='leg'?smooth(sculpt(w,h,d,LEG)):kind==='legs'?smooth(twoLegs(w,h,d)):kind==='hips'?smooth(sculpt(w,h,d,HIPS)):
   kind==='boot'?smooth(sculpt(w,h,d,{sx:[[0,1],[.6,.96],[1,.72]],n:3,seg:[6,4,8]})):rifle(d,F);
  if(hold)bend(g,h,F,e);
  g.parameters=p;g.userData.szk=1;g.userData.hold=hold;g.userData.gun=kind==='gun';shaped.set(key,g)}
 o.geometry=g;hitAsBox(o,orig)}
function shape(root){for(const c of root.children)if(c.isMesh&&shapeKind(c)==='gun')reshape(c);const walk=o=>{if(o.name==='szk'||o.name==='szkg'||o.name==='mk')return;if(o.isMesh)reshape(o);for(const c of o.children)walk(c)};walk(root)}

/* ---------- تجهیزات نظامی: جلیقه، کلاهخود، دستکش، پوتین (هر بخش یک مش) ---------- */
const gearMats={};
function gearMat(){const k=HI?'h':'l';return gearMats[k]||(gearMats[k]=HI?new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:.22,envMap:ENV,envMapIntensity:.55,normalMap:normalMap('cloth',1.4)}):new THREE.MeshLambertMaterial({vertexColors:true}))}
const mix=(a,b,k)=>new THREE.Color(a).lerp(new THREE.Color(b),k).getHex();
const rb=(w,h,d,c,x,y,z,rx,ry,rz)=>({g:ubox(w,h,d),c,m:at(x,y,z,rx,ry,rz)});
function palette(s){const a=s.art,base=a?s.c:mix(s.b,0x4a4636,.55),gold=a?(s.r==='L'||s.r==='E'):!!s.lg;
 return{plate:mix(base,0x000000,.12),pouch:mix(base,0xffffff,.14),helm:mix(a?s.b:s.b,0x2c2f26,a?.15:.5),strap:0x26211b,dark:0x17181c,sole:0x08080a,trim:gold?(a?a.gl:0xffb020):0x9aa1ab}}
const gearCache=new Map();
function geo(key,fn){let g=gearCache.get(key);if(!g){g=merge(fn());gearCache.set(key,g)}return g}
function put(parent,g,x,y,z){const m=new THREE.Mesh(g,gearMat());m.name='szkg';m.position.set(x||0,y||0,z||0);m.raycast=()=>{};m.userData.szkGear=1;parent.add(m);return m}
/* تنه + سر؛ مختصات نسبت به مرکز تنه */
function torsoGear(w,h,d,F,pl,o){const L=[],fz=F*(d/2);
 L.push(rb(w*.52,h*.3,d*.2,pl.plate,0,h*.12,fz*.96),rb(w*.6,h*.4,d*.18,pl.plate,0,h*.15,-fz*.94),
  rb(w*.48,h*.022,d*.04,pl.trim,0,h*.265,fz*1.17),rb(w*.48,h*.022,d*.04,pl.trim,0,-h*.02,fz*1.17),rb(w*.1,w*.1,d*.05,pl.trim,-w*.13,h*.13,fz*1.17,0,0,Math.PI/4),rb(w*.3,h*.03,d*.04,pl.trim,0,h*.28,-fz*1.14));
 for(const e of [-1,1]){L.push(rb(w*.13,h*.16,d*.72,pl.strap,e*w*.23,h*.43,0),rb(w*.1,h*.26,d*.7,pl.plate,e*w*.37,h*.02,0),
   rb(w*.08,w*.06,d*.06,pl.trim,e*w*.23,h*.31,fz*1.08),rb(w*.16,h*.16,d*.2,pl.pouch,e*w*.4,-h*.34,fz*.5))}
 for(let i=-1;i<=1;i++)L.push(rb(w*.2,h*.19,d*.2,pl.pouch,i*w*.22,-h*.13,fz*1.02),rb(w*.21,h*.045,d*.22,pl.strap,i*w*.22,-h*.045,fz*1.02));
 L.push(rb(w*.82,h*.09,d*.92,pl.strap,0,-h*.34,0),rb(w*.16,h*.08,d*.08,pl.trim,0,-h*.34,fz*.93),
  rb(w*.16,h*.13,d*.14,pl.dark,w*.2,h*.22,fz*1.04),{g:new THREE.CylinderGeometry(w*.008,w*.008,h*.24,6),c:pl.dark,m:at(w*.25,h*.4,fz*1.04,0,0,-.2)});
 if(o.pack)L.push(rb(w*.6,h*.56,d*.42,pl.plate,0,h*.08,-fz*1.34),rb(w*.44,h*.22,d*.16,pl.pouch,0,-h*.04,-fz*1.78),rb(w*.62,h*.06,d*.44,pl.strap,0,h*.24,-fz*1.34));
 const hy=o.head,r=o.hr;
 if(hy!=null){L.push({g:new THREE.CylinderGeometry(r*.46,r*.56,r*.9,12),c:pl.dark,m:at(0,hy-r*1.05,0)});
  if(o.helmet){L.push({g:new THREE.SphereGeometry(r*1.22,20,10,0,Math.PI*2,0,Math.PI*.5),c:pl.helm,m:at(0,hy+r*.3,-F*r*.04)},
    {g:new THREE.CylinderGeometry(r*1.25,r*1.27,r*.14,20,1,true),c:pl.strap,m:at(0,hy+r*.34,-F*r*.04)},
    rb(r*.34,r*.3,r*.16,pl.dark,0,hy+r*1.02,F*r*1.1,-F*.45),rb(r*.5,r*.1,r*.1,pl.trim,0,hy+r*.62,F*r*1.19));
   for(const e of [-1,1])L.push(rb(r*.32,r*.62,r*.52,pl.dark,e*r*1.14,hy-r*.02,0),rb(r*.1,r*.9,r*.1,pl.strap,e*r*1.02,hy-r*.45,F*r*.3,F*.35));
   L.push(rb(r*.07,r*.07,r*.8,pl.dark,r*1.1,hy-r*.35,F*r*.45,F*.3),rb(r*.18,r*.14,r*.14,pl.dark,r*.66,hy-r*.55,F*r*.96))}}
 return L}
/* دستکش و بازوبند؛ مختصات نسبت به مرکز دست */
function armGear(w,h,d,F,pl,e,o){const L=[rb(w*.98,w*.95,d*1.06,pl.dark,0,-h/2+w*.3,0),rb(w*1.02,w*.26,d*1.08,pl.strap,0,-h/2+w*.82,0),rb(w*.7,w*.3,d*.2,pl.plate,0,-h/2+w*.34,F*d*.56),
  rb(w*.24,w*.55,d*.34,pl.dark,-e*w*.46,-h/2+w*.26,F*d*.2),rb(w*1.06,w*.72,d*1.1,pl.plate,0,h*.3,0)];
 if(o.team!=null)L.push(rb(w*1.12,w*.34,d*1.16,o.team,0,h*.12,0));return L}
function bootGear(w,h,d,F,pl,x){const by=-h/2;return[rb(w*.98,w*.72,d*.98,pl.dark,x,by+w*.45,0),rb(w*.96,w*.42,d*.66,pl.dark,x,by+w*.24,F*d*.52),rb(w*1.06,w*.15,d*1.42,pl.sole,x,by+w*.075,F*d*.18),
 rb(w*1.01,w*.1,d*1.02,pl.strap,x,by+w*.8,0),rb(w*.72,w*.74,d*.22,pl.plate,x,by+h*.5,F*d*.45),rb(w*.3,w*.1,d*.06,pl.trim,x,by+h*.5,F*d*.58)]}
const HEADACC=['helmet','cap','hood','straw','bubble','crown','mohawk','horns','vhorns','whitehorns','halo'];
function ungear(g){const dead=[];g.traverse(o=>{if(o.name==='szkg')dead.push(o)});for(const o of dead)o.parent&&o.parent.remove(o)}
/* g: گروه شخصیت؛ opt {f,hy,hr,limbs,team} */
function gear(g,idx,opt){ungear(g);const s=SKIN[idx];if(!s)return;const a=s.art,pl=palette(s),F=opt.f,masked=a?!!s.al:!!(s.al||s.k),acc=a?a.acc:[];
 const helmet=!masked&&!acc.some(k=>HEADACC.includes(k)),pack=!s.al&&!acc.some(k=>['pack','cape','wings','katana','tail'].includes(k)),vest=!s.al||!!a;
 for(const o of [...g.children]){const k=o.isMesh&&o.geometry.userData.szk&&shapeKind2(o);if(!k)continue;const p=o.geometry.parameters,w=p.width,h=p.height,d=p.depth,key=[w,h,d,F,idx,opt.team,HI].join('|');
  if(k==='torso'&&vest)put(o,geo('t'+key+helmet+pack,()=>torsoGear(w,h,d,F,pl,{pack,helmet,head:opt.hy-o.position.y,hr:opt.hr})));
  else if(opt.limbs&&vest){const e=o.position.x<0?-1:1;
   if(k==='arm'){const hold=o.geometry.userData.hold,ak='a'+e+key+(hold||0);let ag=gearCache.get(ak);if(!ag){ag=merge(armGear(w,h,d,hold||F,pl,e,opt));if(hold)bend(ag,h,hold,e);gearCache.set(ak,ag)}put(o,ag)}
   else if(k==='leg')put(o,geo('b'+key,()=>bootGear(w,h,d,F,pl,0)));
   else if(k==='legs')put(o,geo('L'+key,()=>[].concat(...[-1,1].map(e=>bootGear(w*.47,h,d*.86,F,pl,e*w*.26)))))}}}
function shapeKind2(o){const p=o.geometry.parameters;if(!p)return null;const w=p.width,h=p.height,d=p.depth,y=o.position.y;
 if(w>=.5&&d>=.26&&h>=.6)return y<.6?'legs':'torso';if(w<=.25&&d<=.26&&h>=.28&&h<=.8)return(y>=.8||w<.18)?'arm':'leg';return null}
const BODY={std:{f:-1,hy:1.85,hr:.245},br:{f:1,hy:1.62,hr:.18}};
/* مدل بازی داستانی (دست و پای متحرک) */
window.szkHero=(g,idx)=>{const s=SKIN[idx]||SKIN[0],pl=palette(s),t=g.children[0],w=1.15,h=1.3,d=.72,a=s.art;
 t.geometry=shaped.get('hero')||(shaped.set('hero',smooth(sculpt(1,1,1,TORSO))),shaped.get('hero'));
 if(idx>0){const tm=new THREE.MeshLambertMaterial({map:patTex(s)});t.material=HI?pbr(tm,kindOf(s)):tm}
 const acc=a?a.acc:[];put(g,merge(torsoGear(w,h,d,1,pl,{pack:!s.al&&!acc.length,helmet:!s.al&&!s.k&&!acc.some(k=>HEADACC.includes(k)),head:3.34-2.2,hr:.34})),0,2.2,0);
 g.arms.forEach((m,i)=>put(m,merge(armGear(.34,1.2,.34,1,pl,i?1:-1,{})),0,-.6,0));
 g.legs.forEach(m=>put(m,merge(bootGear(.46,1.55,.46,1,pl,0)),0,-.775,0))};
/* سربازهای بتل‌رویال و بازیکن‌های فوتبال */
window.szkShape=(g,sq)=>{shape(g);if(sq!=null)gear(g,sq===0?5:4,Object.assign({limbs:false},BODY.br))};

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
window.szkDress=function(g,idx,d){const B=d&&(d.hy===SZK_DIM.std.hy?BODY.std:d.hy===SZK_DIM.br.hy?BODY.br:null);restore(g);oDress(g,idx,d);if(B){shape(g);gear(g,idx,Object.assign({limbs:true},B))}
 /* متریال‌های بدن بعد از این تابع هم عوض می‌شوند؛ پس HD کردن در پایان همین نوبت */
 if(!B||g===body)return;/* بدنِ بازیکن اصلی را setSkin بعد از رنگ‌آمیزی HD می‌کند */
 polish(g,idx);queueMicrotask(()=>{restore(g);polish(g,idx)})};
window.szkPolish=(g,idx)=>{restore(g);polish(g,idx)};
const idxNow=()=>P.skinId&&P.skinId[0]==='b'?+P.skinId.slice(1):-1;
const oSet=setSkin;
setSkin=function(id){restore(body);oSet(id);restore(body);if(P.skinId&&P.skinId[0]==='b')polish(body,idxNow())};
const oBot=botSkin;
botSkin=function(g){restore(g);oBot(g);const map=g.children[0].material.map,i=map?SKIN.findIndex(s=>_pc[s.n]===map):-1;const k=i<0?0:i;polish(g,k);const u=g.userData;gear(g,k,Object.assign({limbs:HI,team:u&&u.team!=null?(u.team?0x2f8bff:0xff3b30):null},BODY.std))};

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
gunShape=function(id){oShape(id);skinGun(GSPEC[id]?id:'rifle');extras(id);reshape(pg)};
/* تغییر رنگ تفنگ روی همین متریال‌ها می‌نشیند؛ درخشش هم هم‌رنگ می‌شود */
setInterval(()=>{for(const m of [vgun.material,vmag.material,pg.material])if(m.emissive)m.emissive.copy(m.color).multiplyScalar(.12)},400);
gunShape(curW());
/* ---------- 🔱 سیمرغ: گان متیک اختصاصی Strike Zone (رایگان) ---------- */
WP.simorgh={nm:'🪶 سیمرغ (میتیک رایگان)',d:42,hd:110,r:.07,mag:45,res:225,rc:.005,sp:.003,n:1};
ADSZ.simorgh=.45;
GSPEC.simorgh={col:0x0f5a6e,body:[.1,.13,.58,.28,-.26,-.6],mag:[.065,.21,.1,.28,-.42,-.56,.25],parts:[],tp:{L:1,parts:[]}};
STYLE.simorgh='engrave';
let fmats=null;
const glowers=[];
function simMats(){if(fmats)return fmats;const m=(col,em,r,mt)=>{const q=new THREE.MeshStandardMaterial({color:col,roughness:r,metalness:mt,envMap:ENV,envMapIntensity:.7,map:finish('engrave')});q.emissive.set(col);q.emissiveIntensity=em;return q};
 fmats={gold:m(0xffc23d,.22,.2,.95),teal:m(0x12e6d2,.55,.25,.6),rose:m(0xff3d8b,.45,.3,.5),deep:m(0x123a5c,.15,.35,.8),gem:m(0x8ffff2,.95,.1,.3)};glowers.push(fmats.teal,fmats.rose,fmats.gem);return fmats}
setInterval(()=>{const t=performance.now()/320;glowers.forEach((m,i)=>m.emissiveIntensity=.55+.35*Math.sin(t+i*2.1))},70);
/* پر: شکل دو‌بعدی در صفحه‌ی کناری؛ x+ یعنی رو به جلو */
function feather(len,wid,mat){const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(-len*.35,wid*1.1,-len,wid*.35);sh.lineTo(-len*.72,wid*.12);sh.lineTo(-len*.86,-wid*.18);sh.lineTo(-len*.52,-wid*.12);sh.lineTo(-len*.6,-wid*.42);sh.quadraticCurveTo(-len*.25,-wid*.55,0,0);
 const g=new THREE.ExtrudeGeometry(sh,{depth:.006,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,bevelSegments:1});g.translate(0,0,-.003);g.rotateY(Math.PI/2);return new THREE.Mesh(g,mat)}
/* مدل کامل سیمرغ؛ k مقیاس، (ox,oy,oz) مرکز بدنه */
function simorghParts(parent,ox,oy,oz,k){const M=simMats(),add=(ge,mat,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(ge,mat);o.position.set(ox+x*k,oy+y*k,oz+z*k);o.scale.setScalar(k);o.rotation.set(rx||0,ry||0,rz||0);parent.add(o);return o};
 const fe=(len,wid,mat,x,y,z,tilt,side)=>{const o=feather(len,wid,mat);o.position.set(ox+x*k,oy+y*k,oz+z*k);o.scale.setScalar(k);o.rotation.set(tilt,side||0,0);parent.add(o)};
 /* بال‌ها */for(const e of [-1,1]){const x=e*.062;fe(.34,.085,M.teal,x,.03,-.12,.42,e*.1);fe(.3,.07,M.rose,x*1.12,.005,-.03,.22,e*.14);fe(.26,.06,M.gold,x*1.22,-.02,.05,.04,e*.18);fe(.2,.045,M.deep,x*.95,.055,-.26,.3,e*.06);
  /* رگه‌ی نور و سنگ */add(new THREE.BoxGeometry(.006,.012,.4),M.teal,x*.88,-.028,-.02);add(new THREE.OctahedronGeometry(.038),M.gem,x*.9,.004,.02).scale.set(.45*k,1*k,1.5*k)}
 /* دمِ قنداق */[[.62,M.teal],[.34,M.gold],[.04,M.rose],[-.28,M.gold]].forEach((q,i)=>fe(.27-i*.02,.062,q[1],0,.01-i*.022,.27,q[0]-Math.PI+.0,Math.PI));
 /* لوله و حلقه‌ها */add(new THREE.CylinderGeometry(.022,.028,.46,14),M.deep,0,.012,-.52,Math.PI/2);for(const e of [-1,1])add(new THREE.CylinderGeometry(.007,.007,.44,8),M.gold,e*.034,.012,-.5,Math.PI/2);
 for(const [z,r,mt] of [[-.38,.052,M.rose],[-.5,.045,M.teal],[-.62,.039,M.gold]])add(new THREE.TorusGeometry(r,.0065,8,24),mt,0,.012,z);
 /* سرِ مرغ روی دهانه */add(new THREE.SphereGeometry(.052,18,14),M.gold,0,.018,-.77).scale.set(.8*k,.95*k,1.25*k);
 add(new THREE.ConeGeometry(.027,.12,10),M.gold,0,.026,-.88,-Math.PI/2);add(new THREE.ConeGeometry(.018,.075,10),M.deep,0,-.008,-.855,-Math.PI/2+.22);
 for(const e of [-1,1])add(new THREE.SphereGeometry(.011,10,8),M.gem,e*.038,.036,-.8);
 fe(.17,.036,M.rose,0,.062,-.76,.55);fe(.14,.03,M.teal,0,.058,-.73,.32);fe(.11,.025,M.gold,0,.05,-.7,.1);
 /* خشاب */add(new THREE.BoxGeometry(.07,.016,.11),M.teal,0,-.2,.04,.25);add(new THREE.BoxGeometry(.072,.014,.105),M.gold,0,-.13,.035,.25)}
window.szkSimorgh=simorghParts;
const oShape2=gunShape;
gunShape=function(id){oShape2(id);if(id!=='simorgh')return;simorghParts(VX,.28,-.26,-.6,1);simorghParts(PX,0,.02,.05,.72);
 let c='';try{c=GCV}catch(e){}if(!c){vgun.material.color.setHex(0x0f5a6e);pg.material.color.setHex(0x0f5a6e)}};
/* شفق: «شیرِ سنگی» — سرِ شیرِ تخت‌جمشیدی روی دهانه، بدنه‌ی پهنِ زره‌دار */
let amats=null;
function auMats(){if(amats)return amats;const m=(col,em,r,mt,ei)=>{const q=new THREE.MeshStandardMaterial({color:col,roughness:r,metalness:mt,envMap:ENV,envMapIntensity:ei||.6,flatShading:true});q.emissive.set(col);q.emissiveIntensity=em;return q};
 amats={stone:m(0xb9a583,.08,.72,.1,.35),dark:m(0x6f5f46,.05,.8,.1,.3),lapis:m(0x17358f,.2,.35,.55,.9),bronze:m(0xa8702c,.12,.3,.9,.8),eye:m(0x2ff5e0,1,.2,.2)};return amats}
function auroraParts(parent,ox,oy,oz,k){const M=auMats();
 const add=(ge,mat,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(ge,mat);o.position.set(ox+x*k,oy+y*k,oz+z*k);o.scale.setScalar(k);o.rotation.set(rx||0,ry||0,rz||0);parent.add(o);return o};
 const plate=(pts,depth,mat,x)=>{const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));const g=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:1});g.translate(0,0,-depth/2);g.rotateY(Math.PI/2);return add(g,mat,x||0,0,0)};
 const box=(w,h,d,mat,x,y,z,rx)=>add(new THREE.BoxGeometry(w,h,d),mat,x,y,z,rx);
 /* بدنه */plate([[-.3,-.06],[-.3,.075],[.34,.075],[.42,.045],[.42,-.07],[.1,-.08],[-.12,-.065]],.13,M.stone);
 /* کنگره‌ها مثلِ پلکانِ تخت‌جمشید */for(let i=0;i<5;i++){const z=.22-i*.115;box(.07,.03,.08,M.stone,0,.095,z);box(.07,.026,.045,M.dark,0,.121,z)}
 for(const e of [-1,1]){const x=e*.074;box(.012,.075,.58,M.lapis,x,0,-.05);box(.018,.012,.62,M.bronze,x,.047,-.05);box(.018,.012,.62,M.bronze,x,-.047,-.05);
  /* گلِ دوازده‌پر */for(let n=0;n<4;n++){const z=.17-n*.145;add(new THREE.CylinderGeometry(.012,.012,.012,12),M.eye,x+e*.012,0,z,0,0,Math.PI/2);for(let j=0;j<12;j++){const a=j*Math.PI/6;add(new THREE.SphereGeometry(.008,6,5),M.bronze,x+e*.008,Math.sin(a)*.025,z+Math.cos(a)*.025)}}}
 /* لوله */add(new THREE.CylinderGeometry(.045,.05,.16,10),M.dark,0,.005,-.48,Math.PI/2);for(const z of [-.43,-.53])add(new THREE.TorusGeometry(.052,.012,8,18),M.bronze,0,.005,z);
 /* یال و سر در یک گروهِ بزرگ‌تر */const n0=parent.children.length;
 /* یال */for(const [z,r,y] of [[-.57,.088,.008],[-.615,.098,.012]])for(let j=0;j<14;j++){const a=j*Math.PI/7+(z<-.6?.22:0);add(new THREE.TorusGeometry(.022,.01,6,10,Math.PI*1.5),j%2?M.stone:M.dark,Math.cos(a)*r,y+Math.sin(a)*r,z,0,0,a)}
 /* سرِ شیر */add(new THREE.DodecahedronGeometry(.085),M.stone,0,.015,-.665).scale.set(1*k,1*k,1.05*k);
 box(.11,.028,.075,M.stone,0,.074,-.715,.22);box(.038,.04,.11,M.stone,0,.042,-.765,.12);box(.052,.026,.03,M.dark,0,.038,-.822);
 box(.096,.036,.1,M.stone,0,.008,-.765);box(.074,.024,.11,M.dark,0,-.07,-.745,-.22);
 box(.05,.012,.08,M.lapis,0,-.038,-.755,-.1);
 for(const e of [-1,1]){add(new THREE.SphereGeometry(.015,10,8),M.eye,e*.045,.05,-.74);box(.044,.014,.028,M.dark,e*.044,.07,-.742,.2);
  add(new THREE.ConeGeometry(.029,.055,4),M.stone,e*.062,.105,-.645,-.25,0,-e*.35);
  add(new THREE.ConeGeometry(.01,.042,6),M.bronze,e*.03,-.026,-.805,Math.PI);add(new THREE.ConeGeometry(.008,.03,6),M.bronze,e*.027,-.048,-.79)}
 {const g=new THREE.Group(),P0=new THREE.Vector3(ox,oy+.008*k,oz-.56*k),q=1.38;g.position.copy(P0);g.scale.setScalar(q);for(const o of parent.children.slice(n0)){o.position.sub(P0);g.add(o)}parent.add(g)}
 /* قنداقِ پنجه‌ای */plate([[-.29,.07],[-.5,.06],[-.64,-.02],[-.65,-.15],[-.55,-.16],[-.52,-.08],[-.44,-.03],[-.29,-.04]],.085,M.stone);
 for(const e of [-1,1]){plate([[-.33,.042],[-.5,.035],[-.6,-.035],[-.58,-.05],[-.48,.008],[-.33,.014]],.008,M.lapis,e*.052);for(let j=0;j<3;j++)add(new THREE.ConeGeometry(.012,.045,6),M.bronze,e*(.028-j*.002)*(j?1:.2),-.185,.555+j*.028,Math.PI)}
 /* خشاب و دسته */plate([[.02,-.07],[.14,-.07],[.19,-.23],[.08,-.25]],.075,M.dark);for(const [y,z] of [[-.12,-.092],[-.19,-.115]])box(.092,.016,.115,M.bronze,0,y,z,.28);
 plate([[-.15,-.06],[-.07,-.065],[-.13,-.2],[-.21,-.19]],.055,M.dark)}
GSPEC.aurora.col=0xb9a583;GSPEC.aurora.parts=[];GSPEC.aurora.tp.parts=[];GSPEC.aurora.mag=null;
const oShapeA=gunShape;
gunShape=function(id){oShapeA(id);if(id!=='aurora')return;auroraParts(VX,.28,-.26,-.6,1);auroraParts(PX,0,.02,.05,.72);
 let c='';try{c=GCV}catch(e){}if(!c){vgun.material.color.setHex(0xb9a583);pg.material.color.setHex(0xb9a583)}};

/* شکلِ جدا برای میتیک‌هایی که شبیهِ گانِ عادی بودند */
{const M=(col,em,r,mt)=>{const q=new THREE.MeshStandardMaterial({color:col,roughness:r,metalness:mt,envMap:ENV,envMapIntensity:.6,flatShading:true});q.emissive.set(col);q.emissiveIntensity=em;return q};
 let T=null;const mats=()=>T||(T={rock:M(0x2b211e,.08,.85,.1),magma:M(0xff5a14,.85,.4,.1),gold:M(0xd9a12a,.18,.25,.95),sea:M(0x0d6b73,.25,.3,.7),pearl:M(0xbffcff,.9,.2,.2),white:M(0xdfe6f5,.1,.25,.7),space:M(0x2a1760,.25,.35,.6),star:M(0xff4fd8,.9,.3,.2),comet:M(0x8fd8ff,1,.15,.2)});
 const maker=build=>function(parent,ox,oy,oz,k){const m=mats(),add=(ge,mat,x,y,z,rx,ry,rz)=>{const o=new THREE.Mesh(ge,mat);o.position.set(ox+x*k,oy+y*k,oz+z*k);o.scale.setScalar(k);o.rotation.set(rx||0,ry||0,rz||0);parent.add(o);return o};
  build(m,add,(w,h,d,mat,x,y,z,rx)=>add(new THREE.BoxGeometry(w,h,d),mat,x,y,z,rx),(a,b,l,n,mat,x,y,z,rx)=>add(new THREE.CylinderGeometry(a,b,l,n),mat,x,y,z,rx==null?Math.PI/2:rx),k)};
 const LOOK={
 /* آتشفشان: کوره‌ی سنگیِ کوتاه با سه لوله و طبلِ گدازه */
 lava:maker((m,add,box,cyl,k)=>{for(const [x,y,z,r] of [[0,.02,.08,.11],[0,.04,-.1,.095],[0,0,-.24,.085],[0,.03,.22,.075]])add(new THREE.IcosahedronGeometry(r,0),m.rock,x,y,z,z*7,z*3).scale.set(.85*k,.8*k,1.1*k);
  for(let i=0;i<3;i++){const a=i*2.09+1.57,x=Math.cos(a)*.045,y=Math.sin(a)*.045;cyl(.032,.04,.34,8,m.rock,x,y,-.42);add(new THREE.TorusGeometry(.034,.01,6,10),m.magma,x,y,-.6)}
  add(new THREE.TorusGeometry(.095,.016,6,8),m.magma,0,.005,-.28);for(const e of [-1,1])for(const [z,rz] of [[.14,.5],[.01,-.6],[-.12,.4]])box(.008,.016,.13,m.magma,e*.084,.01,z,rz);
  cyl(.11,.11,.1,10,m.rock,0,-.15,-.02,0);add(new THREE.TorusGeometry(.112,.012,6,16),m.magma,0,-.15,-.02,Math.PI/2);
  for(let i=0;i<4;i++)add(new THREE.ConeGeometry(.03,.09,5),m.rock,0,.12,.18-i*.11,-.5);box(.07,.09,.2,m.rock,0,-.02,.36);box(.08,.17,.05,m.rock,0,-.05,.48);box(.05,.14,.06,m.rock,0,-.13,.2,-.3)}),
 /* نواختر: دو ریلِ سفید، حلقه‌های مداری و گویِ دنباله‌دار */
 nova:maker((m,add,box,cyl,k)=>{add(new THREE.SphereGeometry(.1,16,12),m.space,0,0,.08).scale.set(.75*k,.9*k,2*k);
  for(const e of [-1,1]){box(.03,.022,.85,m.white,0,e*.045,-.5);box(.034,.008,.8,m.star,0,e*.062,-.5);add(new THREE.ConeGeometry(.026,.14,4),m.white,0,e*.045,-.99,-Math.PI/2)}
  [[-.24,.1],[-.48,.085],[-.72,.07]].forEach(([z,r],i)=>{add(new THREE.TorusGeometry(r,.008,8,28),i%2?m.comet:m.star,0,0,z,0,.35-i*.35);add(new THREE.SphereGeometry(.014,8,6),m.comet,r,0,z)});
  add(new THREE.SphereGeometry(.038,14,10),m.comet,0,0,-1);add(new THREE.TorusGeometry(.07,.012,8,24),m.white,0,.135,.02,0,Math.PI/2);add(new THREE.SphereGeometry(.028,10,8),m.star,0,.135,.02);
  box(.03,.05,.28,m.white,0,.02,.38);box(.03,.18,.04,m.white,0,-.03,.52);box(.035,.03,.22,m.space,0,-.1,.4,-.25);box(.05,.14,.06,m.space,0,-.13,.17,-.3)}),
 /* میتیک: نیزه‌ی سه‌شاخِ دریایی */
 mythic:maker((m,add,box,cyl,k)=>{cyl(.075,.09,.46,6,m.sea,0,0,.08);for(const z of [-.15,.08,.31])add(new THREE.TorusGeometry(.086,.014,6,6),m.gold,0,0,z);
  cyl(.024,.024,.44,8,m.gold,0,0,-.37);add(new THREE.OctahedronGeometry(.06),m.pearl,0,0,-.6);
  box(.24,.035,.05,m.gold,0,0,-.62);for(const x of [-.105,0,.105]){const L=x?.24:.36;cyl(.014,.018,L,6,m.gold,x,0,-.63-L/2);add(new THREE.ConeGeometry(.036,.11,4),m.pearl,x,0,-.68-L,-Math.PI/2)}
  for(const e of [-1,1])for(let i=0;i<3;i++)add(new THREE.ConeGeometry(.028,.15,3),m.sea,e*.09,.035,.18-i*.13,Math.PI/2+.5,0,-e*.5);
  box(.05,.06,.24,m.sea,0,-.01,.4);add(new THREE.TorusGeometry(.08,.022,8,18,Math.PI),m.gold,0,-.02,.54,0,Math.PI/2,-Math.PI/2);cyl(.035,.045,.17,6,m.gold,0,-.16,.03,.25);box(.05,.14,.055,m.sea,0,-.13,.2,-.3)})};
 window.szkMythic=LOOK.mythic;
 for(const id in LOOK){GSPEC[id].parts=[];GSPEC[id].tp.parts=[];GSPEC[id].mag=null;GSPEC[id].body=[.06,.07,.4,.28,-.26,-.62]}
 const oS=gunShape;gunShape=function(id){oS(id);const f=LOOK[id];if(!f)return;f(VX,.28,-.26,-.62,1);f(PX,0,.02,.05,.72);
  let c='';try{c=GCV}catch(e){}if(!c){const h=id==='lava'?0x2b211e:id==='nova'?0x2a1760:0x0d6b73;vgun.material.color.setHex(h);pg.material.color.setHex(h)}}}

/* رنگِ سیاه: کلِ قطعه‌های همه‌ی گان‌ها */
const BLACK='#0b0b0d';let kmats=null;
function blackOn(){try{return GCV.toLowerCase()===BLACK}catch(e){return false}}
function szkBlack(root){if(!kmats){const m=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:.6,envMap:ENV,envMapIntensity:.85,map:finish('tactical')});kmats=[m(0x141519,.36),m(0x3a3d45,.26)]}
 const on=blackOn();root.traverse(o=>{if(!o.isMesh||o===vgun||o===vmag||o===pg)return;const u=o.userData;
  if(on){if(!u.base){u.base=o.material;const a=Array.isArray(o.material)?o.material[0]:o.material,h=a.color?a.color.getHSL({}).l:0;o.material=kmats[h>.42?1:0]}}
  else if(u.base){o.material=u.base;delete u.base}})}
window.szkBlack=szkBlack;
const oShapeK=gunShape;
gunShape=function(id){oShapeK(id);for(const r of [vgun,vmag,VX,pg])szkBlack(r)};
const oColor=gunColor;
gunColor=function(h){oColor(h);try{gunShape(curW())}catch(e){}};
try{gunShape(curW())}catch(e){}
try{if(localStorage.getItem('sz_w')==='simorgh')setW('simorgh')}catch(e){}

/* افکتِ شلیکِ شفق: برقِ دهانه و ردِ گلوله‌ی فیروزه‌ای */
{const fm=new THREE.MeshBasicMaterial({color:0x2ff5e0,transparent:true,opacity:.85,depthWrite:false,depthTest:false,toneMapped:false}),
 flash=new THREE.Group();[[.08,.08,.26],[.3,.03,.03],[.03,.3,.03]].forEach(q=>{const o=new THREE.Mesh(new THREE.OctahedronGeometry(1),fm);o.scale.set(q[0],q[1],q[2]);o.raycast=()=>{};o.renderOrder=20;flash.add(o)});
 flash.position.set(.28,-.24,-1.66);flash.visible=false;vgun.parent.add(flash);let ft=0;
 const oShoot=shoot;shoot=function(){const n=tracers.length;oShoot();if(curW()!=='aurora')return;
  for(const t of tracers.slice(n))t[0].material.color.setHex(0x2ff5e0);
  flash.rotation.z=Math.random()*3;flash.visible=true;clearTimeout(ft);ft=setTimeout(()=>flash.visible=false,60)}}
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
