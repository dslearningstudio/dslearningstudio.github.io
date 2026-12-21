(()=>{
const url='https://ollmfnghobktgwxgiyuw.supabase.co', api='sb_publishable_WK2y7rNgmQrXIYA3oAxPVw_OrTXlpQc', contactEmail='sahlwebaseet.edu@gmail.com'
const storageKey='ds-google-v1'
let session=JSON.parse(sessionStorage.getItem(storageKey)||'null'), pending, profile
const box=document.createElement('dialog'), bar=document.createElement('div')
box.id='ds-login';box.dir=bar.dir='rtl'
bar.style='text-align:center;background:#e7f6f4;padding:5px'
bar.innerHTML='<button style="font:bold 16px system-ui;color:#065d60;border:none;background:transparent;cursor:pointer;padding:6px"></button>'
document.body.prepend(bar)
document.body.append(box)
box.innerHTML=`<style>
#ds-login{box-sizing:border-box;width:min(94vw,450px);max-width:94vw;max-height:91vh;max-height:91dvh;margin:auto;border:0;border-radius:20px;padding:clamp(15px,4vw,25px);background:#fff;color:#0c3255;font:16px/1.65 system-ui,Arial,sans-serif;text-align:right;overflow:auto;overscroll-behavior:contain;box-shadow:0 15px 66px #08284740}
#ds-login::backdrop{background:#072843b8}
#ds-login *{box-sizing:border-box;min-width:0;letter-spacing:normal}
#ds-login .ds-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:12px;border-bottom:1px solid #def0ed}
#ds-login .ds-head b{direction:ltr;font-size:16px;display:flex;align-items:center;gap:8px}
#ds-login .ds-head img{width:39px;height:39px;object-fit:contain}
#ds-login button,#ds-login select,#ds-login input:not([type=checkbox]){display:block;flex:none;width:100%;font:inherit;line-height:1.45;padding:10px;border-radius:11px;border:1px solid #aec8ce;margin:5px 0;background:#fff;color:#103251}
#ds-login button{cursor:pointer;font-weight:700;text-align:center}
#ds-login .ds-head button{margin:0;width:38px;height:38px;line-height:1;font-size:23px;padding:0;background:#f1f7f7;border:none}
#ds-login h2{font:700 clamp(21px,5vw,25px)/1.5 system-ui;margin:12px 0 5px;color:#103251}
#ds-login p{margin:0 0 14px;font:inherit;color:#36576b}
#ds-login form{margin:0;display:block}
#ds-login label{display:block;margin:12px 0;font-weight:600}
#ds-login label.ds-check{display:flex;align-items:flex-start;gap:10px;padding:11px;background:#f0f8f7;border-radius:12px;cursor:pointer;font-weight:500;line-height:1.65}
#ds-login label.ds-check input[type=checkbox]{appearance:auto;flex:0 0 20px;min-width:20px;width:20px;max-width:20px;height:20px;margin:4px 0 0;padding:0;accent-color:#007674;cursor:pointer}
#ds-login small{display:block;color:#446477;font:14px/1.7 system-ui;margin:12px 0}
#ds-login bdi{direction:ltr;overflow-wrap:anywhere;color:#006963}
#ds-login button[type=submit]{background:#007674;color:white;border:0;min-height:48px;margin:14px 0 0}
#ds-login button:disabled{opacity:.8;cursor:wait}
#ds-login output:not(:empty){display:block;color:#006963;text-align:center;padding-top:8px;font-size:15px}
#ds-login output[data-error=yes]{color:#a12625}
#ds-login :focus-visible{outline:3px solid #dca439;outline-offset:2px}
</style><div class="ds-head"><b dir="ltr"><img src="logo.jpg" alt="">DS Learning Studio</b><button type="button" aria-label="إغلاق">×</button></div><form></form><output role="status" aria-live="polite"></output>`
const form=box.querySelector('form'), out=box.querySelector('output')
function reset(){session=profile=null;sessionStorage.removeItem(storageKey)}
function valid(){if(session&&Date.now()>session.until)reset();return !!session}
function label(){bar.firstChild.textContent=valid()?'حسابي · تفضيلات العروض':'تسجيل الدخول مجانًا'}
label()
bar.firstChild.onclick=()=>{pending=null;openAccount()}
box.querySelector('button').onclick=()=>box.close()
box.onclose=()=>{pending=null;form.replaceChildren();out.textContent=''}
async function request(path,data,method=data?'POST':'GET'){
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)||!api.startsWith('sb_publishable_')||!contactEmail.includes('@'))throw Error('التسجيل قيد التجهيز. لم يتم إرسال بياناتك.')
 const r=await fetch(url+path,{method,headers:{apikey:api,...(session?{Authorization:'Bearer '+session.token}:{}),...(data?{'Content-Type':'application/json'}:{})},body:data?JSON.stringify(data):undefined,cache:'no-store'})
 if(!r.ok){
 if(r.status===401){reset();label();throw Error('انتهت الجلسة. أغلق النافذة وسجّل من جديد.')}
 throw Error(r.status===429?'انتظر قليلًا قبل إعادة المحاولة.':path.endsWith('/verify')?'راجع الرمز أو اطلب رمزًا جديدًا.':'تعذّر إتمام الطلب. تأكد من الاتصال والإعدادات.')
 }
 return r
}
function show(html,submit){
 out.textContent='';out.dataset.error='no';form.innerHTML=html;box.scrollTop=0;box.setAttribute('aria-label',form.querySelector('h2')?.textContent||'حساب المذاكرة')
 if(!box.open)box.showModal()
 form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector('[type=submit]');btn.disabled=true;out.dataset.error='no';out.textContent=submit===startGoogle?'جارٍ فتح Google…':'جارٍ الحفظ…'
 try{await submit(new FormData(form))}catch(err){out.dataset.error='yes';out.textContent=err.message}finally{btn.disabled=false}}
}
const backKey='ds-g-return',verifyKey='ds-pkce',callback='/google-test.html'
function encode(bytes){return btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')}
async function startGoogle(){
 const verifier=encode(crypto.getRandomValues(new Uint8Array(48)))
 const challenge=encode(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))))
 sessionStorage.setItem(verifyKey,verifier)
 sessionStorage.removeItem('ds-return')
 if(pending&&pending.action)sessionStorage.setItem('ds-resume',JSON.stringify(pending.action))
 else sessionStorage.removeItem('ds-resume')
 sessionStorage.setItem(backKey,location.pathname+location.search+location.hash)
 const next=new URL(url+'/auth/v1/authorize')
 next.search=new URLSearchParams({provider:'google',redirect_to:location.origin+callback,code_challenge:challenge,code_challenge_method:'s256',prompt:'select_account'})
 location.assign(next.href)
}
function login(){
 show(`<h2>تسجيل الدخول</h2><p>سجّل بحساب Google للوصول لكل المذكرات والاختبارات.</p>
 <label class="ds-check"><input type=checkbox required><span>أنا طالب بالغ أو وليّ أمر أسجّل بحسابي لطالب قاصر.</span></label>
 <button type=submit>المتابعة باستخدام Google</button>
 <small>نستخدم اسمك وبريدك من Google لإنشاء حسابك على Supabase. الاشتراك في العروض اختياري. نحتفظ ببياناتك حتى تطلب حذف الحساب عبر <bdi></bdi></small>`,startGoogle)
 form.querySelector('bdi').textContent=contactEmail
}
async function finishGoogle(){
 const params=new URLSearchParams(location.search)
 if(location.pathname!==callback||!(params.has('code')||params.has('error')||location.hash.includes('error=')))return
 history.replaceState(null,'',callback)
 const verifier=sessionStorage.getItem(verifyKey),back=sessionStorage.getItem(backKey)
 sessionStorage.removeItem(verifyKey);sessionStorage.removeItem(backKey)
 try{
 if(!verifier||!params.get('code'))throw Error()
 const a=await (await request('/auth/v1/token?grant_type=pkce',{auth_code:params.get('code'),code_verifier:verifier})).json()
 if(!a.user?.email||!a.access_token)throw Error()
 session={token:a.access_token,id:a.user.id,email:a.user.email,first:(a.user.user_metadata?.full_name||'').split(' ')[0],until:Date.now()+(a.expires_in-10)*1000}
 sessionStorage.setItem(storageKey,JSON.stringify(session));label()
 const dest=new URL(back||callback,location.origin)
 if(dest.origin===location.origin&&dest.pathname!==callback&&/^\/[a-zA-Z0-9-]*([.]html)?$/.test(dest.pathname))sessionStorage.setItem('ds-return',dest.href)
 await openAccount()
 }catch{show('<h2>لم يكتمل تسجيل الدخول</h2>حاول مرة أخرى في نفس التبويب. إذا استمرت المشكلة تواصل مع سهل وبسيط.<button type=submit>المحاولة مجددًا</button>',login)}
}
async function load(){
 profile=(await (await request('/rest/v1/ds_members?select=*')).json())[0]
 if(profile&&(pending||(location.pathname===callback&&sessionStorage.getItem("ds-return"))))return proceed()
 show(`<h2>بيانات الحساب</h2><bdi></bdi>
 <label>الاسم الأول لصاحب الحساب<input name=first_name required minlength=2 maxlength=45 pattern=".*\\S.*\\S.*"></label>
 <label>النظام الدراسي للطالب<select required name=curriculum><option value="">اختر النظام</option><option value=National>ناشيونال · National</option><option value=American>أمريكان · American</option></select></label>
 <label>صاحب البريد<select required name=adult_role><option value="">اختر</option><option value=guardian>ولي أمر الطالب</option><option value=adult>طالب بالغ</option></select></label>
 <label class="ds-check"><input type=checkbox name=agreed required><span>أوافق على حفظ بيانات حسابي للمذاكرة، وعلى استخدام الطالب القاصر للخدمة إذا كنت وليّ أمره.</span></label>
 <label class="ds-check"><input type=checkbox name=offers><span>أرغب في تلقي عروض الكتب بالبريد الإلكتروني (اختياري).</span></label>
 <small>يمكنك إلغاء العروض بإزالة العلامة والحفظ. لطلب حذف الحساب <bdi id=delmail></bdi></small>
 <button type=submit>حفظ ومتابعة</button><button type=button>تسجيل الخروج</button>`,async f=>{
 const row={first_name:f.get('first_name').trim(),curriculum:f.get('curriculum'),adult_role:f.get('adult_role'),agreed:true,offers:f.has('offers')}
 await request('/rest/v1/ds_members'+(profile?'?user_id=eq.'+session.id:''),row,profile?'PATCH':'POST')
 profile=row;await proceed()
 })
 form.querySelector('bdi').textContent=session.email;form.querySelector('#delmail').textContent=contactEmail
 if(!profile)form.elements.first_name.value=session.first||"";if(profile){for(const k of ['first_name','curriculum','adult_role'])form.elements[k].value=profile[k];form.elements.agreed.checked=true;form.elements.offers.checked=profile.offers}
 form.querySelector('[type=button]').onclick=async()=>{try{await request('/auth/v1/logout?scope=local',{})}finally{reset();sessionStorage.removeItem('ds-return');location.reload()}}
}
async function proceed(){
 const run=pending;pending=null
 if(run)await run()
 if(box.open)box.close()
 if(location.pathname===callback){
 const dest=sessionStorage.getItem('ds-return');sessionStorage.removeItem('ds-return')
 if(dest&&new URL(dest).origin===location.origin){location.replace(dest);return}
 document.getElementById('result').textContent='تم حفظ الحساب. يمكنك العودة إلى الدروس.'
 }
}
async function openAccount(){
 if(!valid()){label();return login()}
 try{await load()}catch(e){show('<h2>تعذّر فتح الحساب أو الملف</h2><button type=submit>إعادة المحاولة</button>',openAccount);out.dataset.error='yes';out.textContent=e.message}
}
let busy=false
function cookie(name){return document.cookie.split('; ').find(s=>s.startsWith(name+'='))?.slice(name.length+1)||''}
function store(name,val){document.cookie=name+'='+val+'; Path=/; Max-Age=15552000; Secure; SameSite=Lax'}
function visitor(){
 let v=cookie('dsGuest')
 if(!v){v=crypto.randomUUID();store('dsGuest',v);store('dsRead','');store('dsTests','0')}
 if(cookie('dsGuest')!==v)throw Error()
 return v
}
window.dsGuestId=()=>cookie('dsGuest')
async function trial(file,cb,a){
 if(busy)return
 busy=true
 const pdf=file.endsWith('.pdf')
 const msg=document.createElement('div')
 msg.setAttribute('role','status');msg.textContent='جارٍ الفتح…';msg.style='position:fixed;inset:auto 10% 12px;background:#123855;color:white;padding:12px;text-align:center;z-index:99999;border-radius:12px'
 document.body.append(msg)
 const gate=()=>{login();form.querySelector('h2').textContent='كمّل مذاكرتك مجانًا';form.querySelector('p').textContent=pdf?'فتحت مذكرتين. سجّل بجوجل لفتح المذكرة الثالثة وباقي المذكرات.':'بدأت اختبارين. سجّل بجوجل علشان تكمّل اختباراتك مجانًا.'}
 try{
 const v=visitor(),read=cookie('dsRead').split(',').filter(Boolean),count=+cookie('dsTests')||0
 if(pdf?read.length>=2&&!read.includes(file):count>=2&&!a.resume)return gate()
 const attempt=a.resume||crypto.randomUUID()
 const r=await fetch(url+'/functions/v1/ds-guest',{method:'POST',headers:{apikey:api,'Content-Type':'application/json'},body:JSON.stringify({file,v,a,attempt})})
 if(r.status===409)return gate()
 if(!r.ok)throw Error()
 const data=pdf?await r.blob():await r.json()
 if(pdf){if(!read.includes(file))store('dsRead',[...read,file].join(','))}
 else if(!a.resume)store('dsTests',String(count+1))
 pending=null
 await cb(data,'guest-'+v,attempt)
 }catch{
 show('<h2>تعذّر الفتح</h2><p>تأكّد من الاتصال والسماح بملفات تعريف الارتباط، ثم حاول مرة أخرى.</p><button type="submit">دخول بحساب Google</button>',()=>{box.close();login()})
 }finally{msg.remove();busy=false}
}

window.dsAccess=(file,cb,action={})=>{
 pending=async()=>{const r=await request('/storage/v1/object/authenticated/ds-study/'+encodeURIComponent(file));await cb(file.endsWith('.json')?await r.json():await r.blob(),session.id)}
 pending.action=action
 if(!valid())return trial(file,cb,action)
 openAccount()
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href]');if(!link)return
 const u=new URL(link.href),name=u.pathname.split('/').pop().replace('-Print.pdf','-Color.pdf')
 if(!/^DS-[\w-]+\.pdf$/i.test(name))return
 e.preventDefault();e.stopImmediatePropagation()
 dsAccess(name,blob=>{const a=document.createElement('a'),src=URL.createObjectURL(blob);a.href=src+u.hash
 a.target='_self'
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(src),120000)},{pdf:name,hash:u.hash,download:false})
},true)
if(location.pathname!==callback&&valid()){
 const saved=sessionStorage.getItem('ds-resume')
 sessionStorage.removeItem('ds-resume')
 if(saved)window.addEventListener('DOMContentLoaded',()=>{
 const a=JSON.parse(saved)
 if(a.pdf){
 const l=document.createElement('a')
 if(!/^DS-[a-zA-Z0-9-]+[.]pdf$/.test(a.pdf))return
 l.href=a.pdf;l.hash=a.hash||'';if(a.download)l.download=a.pdf
 l.textContent=a.download?'اضغط لتنزيل المذكرة':'افتح صفحة المذكرة'
 l.style='display:block;color:#005757;font:bold 18px system-ui;padding:10px'
 bar.append(l);l.onclick=()=>setTimeout(()=>l.remove(),1500)
 }else if(a.est!==undefined&&typeof pick==='function'&&[0,1,2].includes(a.est))pick(a.est,a.level??0)
 else if(a.history&&typeof quiz==='function')quiz(a.n??undefined,a.u)
 else if(a.arabic)document.getElementById('loginAr')?.click()
 },{once:true})
}
function guestMode(){
 const footer=document.querySelector('footer')
 if(footer&&!footer.textContent.includes('تواصل معنا')){
 const details=document.createElement('details')
 details.dir='rtl'
 details.style='margin:12px auto;max-width:420px;text-align:center;font:16px system-ui'
 details.innerHTML="<summary style=\"cursor:pointer;font-weight:bold;padding:8px\">تواصل معنا</summary><div dir=\"rtl\" style=\"text-align:center;padding:12px 4px;line-height:1.8\"><p>عندك سؤال أو ملاحظة؟ لو بتسأل عن مذكرة، اكتب اسم الدرس ورقم الصفحة.</p><a href=\"mailto:sahlwebaseet.edu@gmail.com\" style=\"display:inline-block;background:#007675;color:white;border-radius:12px;padding:10px 18px;font:bold 16px system-ui;text-decoration:none\">إرسال رسالة إلى سهل وبسيط</a><div dir=\"ltr\" style=\"margin-top:10px;overflow-wrap:anywhere;user-select:all;font:16px Arial\">sahlwebaseet.edu@gmail.com</div></div>"
 footer.append(details)
 }
 
 if(location.pathname.endsWith('/google-test.html'))return

 const title=['سباق الحساب','ذاكرة الأشكال','صيّاد الأخطاء','رتّب التاريخ']
 const sub=['اجمع أكبر عدد من النقاط في ٤٥ ثانية','اكشف الأزواج الستة بأقل عدد من المحاولات','اختَر الإملاء الصحيح في خمس جولات','اختَر الأحداث من الأقدم إلى الأحدث']
 const signs=['×÷','◈','ض','⌛']
 const root=document.createElement('div')
 document.body.append(root)
 const shadow=root.attachShadow({mode:'open'})
 shadow.innerHTML=`<style>:host([hidden]){display:none!important}
 *{box-sizing:border-box}button,a{font:700 16px/1.5 system-ui;cursor:pointer;text-decoration:none;border:0;background:#e6f5f1;color:#075954;border-radius:13px;padding:12px;min-height:44px;text-align:center}button:focus-visible,a:focus-visible{outline:3px solid #e79426}button:hover{filter:brightness(.95)}button:disabled{opacity:1;cursor:default}
 #launch{background:#0c3555;color:white;position:fixed;left:0;top:44%;z-index:40;border-radius:0 15px 15px 0;box-shadow:0 5px 18px #092e4c22;display:flex;align-items:center;gap:9px;padding:12px 10px;writing-mode:vertical-rl;font-size:15px}
 #launch svg{color:#ffce68}dialog{color:#103555;background:white;margin:auto;border:0;padding:0;width:min(94vw,470px);max-height:92vh;max-height:92dvh;border-radius:22px;box-shadow:0 20px 80px #00223540;font:16px/1.65 system-ui;overscroll-behavior:contain}dialog::backdrop{background:#061f39ac}
 header{background:#103555;color:white;padding:15px 20px;display:flex;align-items:center;justify-content:space-between}header button{background:#ffffff17;color:white;min-width:42px;font-size:22px;padding:0}main{padding:20px}h2{margin:0 0 10px;font-size:23px;line-height:1.5}p{margin:6px 0 12px;color:#395870}small{font-size:14px;font-weight:500;display:block}b em{color:#ffcf73;font-style:normal}button.tile{display:flex;width:100%;align-items:center;gap:14px;margin:10px 0;text-align:right;background:#f1f7f9;color:#103555}.tile i{display:grid;place-items:center;font:700 24px system-ui;width:50px;height:50px;border-radius:16px;flex-shrink:0}
 .grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:14px 0}.memory{grid-template-columns:repeat(4,1fr);direction:ltr}.memory button{font-size:26px;background:#0e4267;color:white;padding:10px 2px}.memory button:disabled{background:#ffe4ad;color:#123}.stats{display:flex;justify-content:space-between;font-weight:700;color:#007474}.main{display:block;background:#007674;color:white;width:100%;margin:10px 0}.question{text-align:center;font-size:23px;margin:17px 0;font-weight:700}.muted{display:block;background:none;color:#365574;width:100%;font-size:14px}.answers button{width:100%;margin-bottom:7px}.correct{background:#b8f1da!important;color:#064731!important}.wrong{background:#ffe0cf!important;color:#7c300e!important}
 @media(max-width:1260px){#launch{position:static;writing-mode:horizontal-tb;min-height:40px;font-size:14px;border-radius:12px;padding:7px 12px} :host{display:inline-flex}}@media(max-width:380px){main{padding:13px}.tile i{width:39px;height:40px}}@media print{#launch,dialog{display:none}}
 </style><button id="launch" aria-haspopup="dialog"><svg width="24" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 5h8q4 0 5 6l1 6q-1 5-6-1H8q-5 6-6 1l1-6q1-6 5-6Z"/><path d="M6 11h4m-2-2v4m7-1h.2m2-2h.2"/></svg>ألعاب سريعة</button><dialog dir="rtl" aria-label="ألعاب وتدريبات سريعة"><header><b>سهل وبسيط　<em>✦</em>　تحدّي اليوم</b><button aria-label="إغلاق">×</button></header><main></main></dialog>`
 const $=q=>shadow.querySelector(q),dlg=$('dialog'),panel=$('main'),launch=$('#launch')
 bar.style.cssText='display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;background:#eff9f7;padding:6px 10px;font:700 14px system-ui;color:#00635e'
 bar.firstChild.style.fontSize='14px'
 bar.append(root)
 if(!valid()){
  bar.firstChild.hidden=true
  bar.firstChild.style.display='none'
  if(matchMedia('(min-width:1261px)').matches&&bar.children.length===2)bar.style.padding='0'
  const account=document.createElement('button')
  account.textContent='دخول الأعضاء';account.style='border:0;background:none;color:#43606b;font:14px system-ui;cursor:pointer;padding:8px'
  const foot=document.querySelector('footer')||document.body
  if(!document.getElementById('demo'))foot.append(account);account.onclick=()=>{pending=null;openAccount()}
 }
 let ticker,delay,version=0
 function stop(){clearInterval(ticker);clearTimeout(delay);version++}
 function screen(html){stop();panel.innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
 function button(txt,fn,cls='',where=panel){const b=document.createElement('button');b.className=cls;b.textContent=txt;b.onclick=fn;where.append(b);return b}
 function shuffle(arr){const a=[...arr];for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 function menu(){
 screen('<h2>فاصل بين الدروس</h2><p>اختَر لعبة قصيرة. أفضل نتيجة بتتحفظ على الجهاز ده.</p>')
 title.forEach((name,i)=>{const b=button('',()=>play(i),'tile');b.innerHTML='<i style="background:'+['#ffe3a7','#b6eee0','#e2ddff','#ffd7c4'][i]+'">'+signs[i]+'</i><span>'+name+'<small>'+sub[i]+'</small></span>'})
 button('رجوع للمذاكرة',()=>dlg.close(),'muted')
 }
 $('header button').onclick=()=>dlg.close();dlg.onclose=stop;launch.onclick=menu
 function finish(i,n,unit){
 const k='ds-best-2-'+i;let best=n
 try{const old=Number(localStorage.getItem(k));best=i===1?Math.min(n,old||n):Math.max(n,old);localStorage.setItem(k,best)}catch{}
 screen('<h2>'+title[i]+'</h2><div class="question">'+n+' '+unit+'</div><p>أفضل نتيجة على الجهاز · '+best+' '+unit+'</p>')
 button('جولة جديدة',()=>play(i),'main')
 button('تحدّى صاحبك',async e=>{const b=e.currentTarget,u='https://dslearningstudio.github.io/?game='+i;try{if(navigator.share)await navigator.share({title:title[i],text:'جرّب لعبة '+title[i]+' على سهل وبسيط',url:u});else{await navigator.clipboard.writeText(u);b.textContent='تم نسخ رابط اللعبة'}}catch(err){if(err.name!=='AbortError')b.textContent=u}})
 button('كل الألعاب',menu,'muted');button('رجوع للمذاكرة',()=>dlg.close(),'muted')
 }
 function play(i){
 if(i===2){
 const words=[['استقبال','إستقبال'],['مسؤولية','مسؤلية'],['أصدقاء','اصدقاء'],['السماء','السمأ'],['هؤلاء','هاؤلاء'],['لكن','لاكن'],['الذي','اللذي'],['هذا','هاذا'],['مكتبة','مكتبت'],['شؤون','شؤن'],['إنجاز','انجاز'],['استخدام','إستخدام'],['مدرسة','مدرسه'],['قراءة','قرائة'],['أولئك','أولائك']];return quiz5(shuffle(words).slice(0,5).map(w=>['أيّ الكلمتين كُتبت بشكل صحيح؟',w,0,'الصواب «'+w[0]+'»']),n=>finish(i,n,'من ٥'))
 }
 screen('<h2>'+title[i]+'</h2><p>'+sub[i]+'</p><div class="stats"><span id="score"></span><span id="time"></span></div><div class="question" dir="ltr"></div><div class="grid"></div><div id="note" role="status"></div>')
 const score=$('#score'),time=$('#time'),grid=$('.grid'),note=$('#note'),q=$('.question')
 let points=0,lock=false
 button('كل الألعاب',menu,'muted')
 if(i===0){
 const end=Date.now()+45000
 function tick(){const left=Math.ceil((end-Date.now())/1000);if(left<=0){finish(i,points,'نقطة');return false}time.textContent=left+' ثانية';return true}
 function next(){
 if(!tick())return
 const rand=n=>1+Math.floor(Math.random()*n),a=rand(16)+3,b=rand(11)+1,op=rand(4)-1,ans=[a+b,a-b,a*b,a][op]
 score.textContent='النقاط '+points;q.textContent=(op===3?a*b:a)+' '+['+','−','×','÷'][op]+' '+b+' = ?'
 grid.replaceChildren();lock=false
 shuffle([ans,ans+rand(4),ans-rand(4),ans+rand(5)+4]).forEach(v=>button(v,()=>{if(lock||!tick())return;lock=true;if(v===ans)points++;note.textContent=v===ans?'صح ✓':'الإجابة '+ans;delay=setTimeout(next,480)},'',grid))
 }
 next();ticker=setInterval(tick,200)
 }else if(i===1){
 grid.classList.add('memory');q.remove();let first,tries=0
 score.textContent='المحاولات 0'
 shuffle(['◆','★','●','☀','♣','▲','◆','★','●','☀','♣','▲']).forEach((v,j)=>{
 const b=button('؟',()=>{if(lock||b.disabled)return;b.disabled=true;b.textContent=v;b.setAttribute('aria-label',v)
 if(!first){first=b;return}
 score.textContent='المحاولات '+(++tries)
 if(first.textContent===v){first=null;time.textContent=++points+' / 6';if(points===6)delay=setTimeout(()=>finish(i,tries,'محاولات'),400)}
 else{lock=true;delay=setTimeout(()=>{for(const x of [first,b]){x.disabled=false;x.textContent='؟';x.setAttribute('aria-label',x.dataset.name)}first=null;lock=false},720)}
 },'',grid);b.dataset.name='بطاقة '+(j+1);b.setAttribute('aria-label',b.dataset.name)})
 }else{
 q.remove();const events=shuffle([['دخول الحملة الفرنسية مصر',1798],['تولّي محمد علي الحكم',1805],['افتتاح قناة السويس',1869],['الاحتلال البريطاني لمصر',1882],['ثورة ١٩١٩',1919],['قيام ثورة يوليو',1952],['تأميم قناة السويس',1956],['حرب أكتوبر',1973],['استرداد طابا',1989]]).slice(0,5)
 const ordered=[...events].sort((a,b)=>a[1]-b[1]);let index=0,miss=false
 events.forEach(e=>{const b=button(e[0],()=>{if(lock)return;if(e!==ordered[index]){miss=true;note.textContent='فيه حدث أقدم. جرّب تاني.';return}
 b.disabled=true;b.className='correct';b.textContent=e.join(' · ');if(!miss)points++;miss=false;score.textContent='إجابات من أول مرة '+points;note.textContent=e.join(' · ');if(++index===5){lock=true;delay=setTimeout(()=>finish(i,points,'من ٥'),1300)}},'',grid)})
 }
 }
 function quiz5(items,done,full){
 let n=0,total=0
 function next(){
 const [prompt,opts,correct,why]=items[n]
 screen('<div class="stats">سؤال '+(n+1)+' من '+items.length+' · مراجعة عامة بدون تسجيل</div><h2 dir="auto"></h2><div class="answers"></div><p role="status"></p>')
 $('h2').textContent=prompt
 const list=$('.answers');shuffle(opts.map((_,j)=>j)).forEach(j=>{
 const b=button(opts[j],()=>{for(const x of list.children){x.disabled=true;if(+x.dataset.n===correct)x.className='correct'}
 if(j===correct)total++;else b.className='wrong'
 $('p').textContent=(j===correct?'صح ✓ ':'الإجابة الصحيحة · '+opts[correct]+' — ')+(why||'')
 button(n+1===items.length?'شوف النتيجة':'السؤال التالي',()=>++n===items.length?done(total):next(),'main',list)
 },'',list);b.dir='auto';b.dataset.n=j})
 if(full)button('الدخول للاختبار الكامل',full,'muted')
 }
 next()
 }
 for(const a of document.querySelectorAll('a[href]')){
 if(/DS-(History|Arabi|Nahw)-Print\.pdf$/.test(a.pathname)){a.remove();continue}
 if(a.hasAttribute('download')&&/DS-(History|Arabi|Nahw)-Color\.pdf$/.test(a.pathname)){a.removeAttribute('download');a.textContent='عرض المذكرة PDF'}
 }
 const game=new URLSearchParams(location.search).get('game')
 if(game&&/^[0-3]$/.test(game))play(+game)
 if(location.pathname.endsWith('est-math.html')){
 const observer=new MutationObserver(()=>root.hidden=!!document.getElementById('clock'))
 observer.observe(document.body,{childList:true,subtree:true});root.hidden=!!document.getElementById('clock')
 }
}

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',guestMode,{once:true});else guestMode()
finishGoogle();window.dsUser=()=>valid()?session.id:null
})()
