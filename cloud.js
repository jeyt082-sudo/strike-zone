/* حسابِ ابری (Supabase): ورود، ذخیره‌ی پیشرفت، بلاک و پنلِ ادمین. کلیدِ publishable عمومی است؛ امنیت روی سرور (RLS) است. */
(()=>{
const URL_='https://bfagvyjjaqlryjdmluxf.supabase.co',KEY='sb_publishable_WJVylzMrjr4GoNR7PZqMNQ_t5-PaGzp';
const GAME=location.origin+location.pathname;
const g=(k)=>{try{return localStorage.getItem(k)}catch(e){return null}},s=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
let sess=null;try{sess=JSON.parse(g('sz_sess')||'null')}catch(e){}
const uuid=()=>crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,c=>(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16));
let dev=g('sz_dev');if(!dev){dev=uuid();s('sz_dev',dev)}
const setSess=d=>{sess=d&&d.access_token?{a:d.access_token,r:d.refresh_token,x:Date.now()+(+d.expires_in||3600)*1000,e:(d.user&&d.user.email)||(sess&&sess.e)||''}:null;s('sz_sess',sess&&JSON.stringify(sess))};
async function raw(path,body,tok,method,prefer){const h={apikey:KEY,'Content-Type':'application/json'};if(tok)h.Authorization='Bearer '+tok;if(prefer)h.Prefer=prefer;
 const r=await fetch(URL_+path,{method:method||(body?'POST':'GET'),headers:h,body:body?JSON.stringify(body):undefined});
 const t=await r.text();let d=null;try{d=t?JSON.parse(t):null}catch(e){}
 if(!r.ok){const er=new Error((d&&(d.msg||d.message||d.error_description))||('HTTP '+r.status));er.status=r.status;throw er}return d}
async function token(){if(!sess)return null;if(Date.now()>sess.x-60000){try{setSess(await raw('/auth/v1/token?grant_type=refresh_token',{refresh_token:sess.r}))}catch(e){if(e.status===400||e.status===401||e.status===403)setSess(null);else return null}}return sess&&sess.a}
const api=async(path,body,method,prefer)=>raw(path,body,await token(),method,prefer);
/* برگشت از گوگل یا لینکِ ایمیل */
if(/[#&]access_token=/.test(location.hash)){const q=new URLSearchParams(location.hash.slice(1));setSess({access_token:q.get('access_token'),refresh_token:q.get('refresh_token'),expires_in:q.get('expires_in')});history.replaceState(null,'',location.pathname+location.search);
 api('/auth/v1/user').then(u=>{if(sess&&u){sess.e=u.email||'';s('sz_sess',JSON.stringify(sess));draw()}}).catch(()=>{})}

/* ---------- رابط ---------- */
const mk=(tag,css,txt,par)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e};
const BTN='display:block;width:100%;margin:6px 0;padding:10px;border:0;border-radius:10px;font-size:15px;font-weight:700;cursor:pointer;color:#fff;background:';
const INP='display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:10px;border-radius:8px;border:1px solid #567;background:#0b0e12;color:#fff;font-size:15px;direction:ltr';
const box=mk('div','display:none;position:fixed;inset:0;z-index:400;background:#000d;overflow:auto;padding:16px;direction:rtl',null,document.body);box.id='szacc';
const card=mk('div','max-width:380px;margin:0 auto;background:#121a26;border:1.5px solid #4aa3d8;border-radius:14px;padding:14px;color:#fff;font:14px system-ui;text-align:center',null,box);
for(const ev of ['pointerdown','touchstart','keydown','mousedown','click'])box.addEventListener(ev,e=>e.stopPropagation());
const ban=mk('div','display:none;position:fixed;inset:0;z-index:2000;background:#120405;color:#fff;align-items:center;justify-content:center;flex-direction:column;font:bold 22px system-ui;text-align:center;padding:20px',null,document.body);ban.id='szban';
mk('div',null,'⛔ دسترسیِ تو به Strike Zone بسته شده',ban);
const open=mk('button','display:block;margin:6px auto;font-size:15px;font-weight:700;padding:8px 22px;border:0;border-radius:8px;background:#2a6fd0;color:#fff;cursor:pointer','👤 حساب گوگل / ابری');open.id='szaccb';
{const at=document.getElementById('lob');at.parentNode.insertBefore(open,at)}
let admin=false,msg='';
const say=t=>{msg=t;const m=document.getElementById('szmsg');if(m)m.textContent=t};
const ERR=[[/not confirmed/i,'ایمیلِ این حساب هنوز تأیید نشده.'],[/invalid login/i,'ایمیل یا رمز اشتباهه. اگه حساب نداری «ساخت حساب» را بزن.'],[/already registered/i,'این حساب قبلاً ساخته شده؛ «ورود» را بزن.'],[/security purposes|rate limit/i,'چند دقیقه صبر کن و دوباره امتحان کن.']];
const fail=e=>{const m=ERR.find(x=>x[0].test(e.message));if(m)return say(m[1]);fail0(e)};
const fail0=e=>say(e instanceof TypeError?'به سرور وصل نشد (اینترنت یا فیلتر). VPN رو امتحان کن.':'خطا: '+e.message);
const btn=(txt,bg,fn,par)=>{const b=mk('button',BTN+bg,txt,par||card);b.onclick=async()=>{b.disabled=true;say('...');try{await fn()}catch(e){fail(e)}b.disabled=false};return b};
function setBan(b){s('sz_ban',b?'1':null);ban.style.display=b?'flex':'none';if(b){try{document.exitPointerLock()}catch(e){}}}
if(g('sz_ban'))setBan(true);
async function ping(){try{const r=await api('/rest/v1/rpc/sz_ping',{p_device:dev,p_name:g('sz_name')||'Player'});setBan(!!r.banned);if(admin!==!!r.admin){admin=!!r.admin;draw()}}catch(e){}}
const KEYS_=()=>{const o={};for(const k of KEYS){const v=g(k);if(v!=null)o[k]=v}return o};
async function save(){const u=await api('/auth/v1/user');await api('/rest/v1/sz_saves?on_conflict=user_id',{user_id:u.id,data:KEYS_(),updated_at:new Date().toISOString()},'POST','resolution=merge-duplicates');say('✓ روی حسابت ذخیره شد')}
async function load(){const r=await api('/rest/v1/sz_saves?select=data');if(!r||!r.length){say('هنوز چیزی روی این حساب ذخیره نشده');return}
 if(!confirm('پیشرفتِ این گوشی با نسخه‌ی ذخیره‌شده عوض شود؟'))return say('');for(const k of KEYS){const v=r[0].data[k];if(typeof v==='string')s(k,v)}location.reload()}
async function list(into){const r=await api('/rest/v1/rpc/sz_list',{});into.replaceChildren();mk('div','color:#9ab;margin:6px 0','آنلاین: '+r.filter(p=>p.online).length+' — همه: '+r.length,into);
 for(const p of r){const row=mk('div','display:flex;justify-content:space-between;align-items:center;gap:8px;background:#0b0e12;border-radius:8px;padding:6px 8px;margin:4px 0',null,into);
  mk('span','text-align:right;overflow:hidden',(p.banned?'⛔ ':p.online?'🟢 ':'⚪ ')+p.name+(p.google?' ✓':''),row);
  const b=mk('button','border:0;border-radius:8px;padding:6px 12px;font-weight:700;cursor:pointer;color:#fff;background:'+(p.banned?'#1f7a44':'#a83232'),p.banned?'رفع بلاک':'بلاک',row);
  b.onclick=async()=>{b.disabled=true;try{await api('/rest/v1/rpc/sz_ban',{p_id:p.id,p_ban:!p.banned});await list(into);say('✓')}catch(e){fail(e);b.disabled=false}}}say('')}
function draw(){card.replaceChildren();mk('div','font-size:18px;font-weight:800;margin-bottom:6px','👤 حساب',card);
 if(!sess){btn('ورود / ساخت حساب با گوگل','#c0392b',async()=>{const st=await raw('/auth/v1/settings');if(!st.external||!st.external.google){say('ورود با گوگل هنوز توی سرور روشن نشده. فعلاً با ایمیل وارد شو.');return}
    location.href=URL_+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(GAME)});
  mk('div','color:#9ab;margin:8px 0 2px','یا با ایمیل و رمزِ تازه (رمزِ ایمیلت را نزن)',card);
  const em=mk('input',INP,null,card);em.type='email';em.placeholder='email';const pw=mk('input',INP,null,card);pw.type='password';pw.placeholder='password (۸ حرف یا بیشتر)';
  const cred=()=>{const e=em.value.trim(),p=pw.value;if(!e.includes('@')||p.length<8)throw new Error('ایمیل و رمزِ حداقل ۸ حرفی لازم است');return{email:e,password:p}};
  btn('ورود','#2a6fd0',async()=>{setSess(await raw('/auth/v1/token?grant_type=password',cred()));await ping();draw();say('✓ وارد شدی')});
  btn('ساخت حساب','#1f7a44',async()=>{const c=cred(),d=await raw('/auth/v1/signup?redirect_to='+encodeURIComponent(GAME),c);if(d&&d.access_token){setSess(d);await ping();draw();say('✓ حساب ساخته شد')}else say('ایمیلِ تأیید را باز کن، بعد «ورود» را بزن')})}
 else{mk('div','color:#9fd;margin:4px 0;direction:ltr',sess.e||'✓',card);
  btn('☁️ ذخیره‌ی پیشرفت روی حساب','#2a6fd0',save);btn('⬇️ بازیابی پیشرفت از حساب','#6a4fc0',load);
  if(admin){const l=mk('div','max-height:45vh;overflow:auto',null,null);btn('🛡 پنل ادمین (آنلاین‌ها و بلاک)','#a87008',()=>list(l));card.appendChild(l)}
  btn('خروج از حساب','#555',async()=>{try{await api('/auth/v1/logout',{})}catch(e){}setSess(null);admin=false;draw();say('خارج شدی')})}
 const m=mk('div','min-height:20px;color:#ffd24d;margin:6px 0',msg,card);m.id='szmsg';
 const x=mk('button',BTN+'#333','بستن',card);x.onclick=()=>box.style.display='none'}
open.onclick=()=>{msg='';draw();box.style.display='block';ping()};
ping();setInterval(ping,30000);
})();
