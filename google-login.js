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
 show(`<h2>تسجيل الدخول</h2><p>سجّل دخولك مجانًا لتحميل المذكرات وحلّ الاختبارات.</p>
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
window.dsAccess=(file,cb,action)=>{
 pending=async()=>{const r=await request('/storage/v1/object/authenticated/ds-study/'+encodeURIComponent(file));await cb(file.endsWith('.json')?await r.json():await r.blob(),session.id)}
 pending.action=action
 openAccount()
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href]');if(!link)return
 const u=new URL(link.href),name=u.pathname.split('/').pop()
 if(!/^DS-[\w-]+\.pdf$/i.test(name))return
 e.preventDefault();e.stopImmediatePropagation()
 dsAccess(name,blob=>{const a=document.createElement('a'),src=URL.createObjectURL(blob);a.href=src+u.hash
 if(link.hasAttribute('download'))a.download=name
 else {a.target='_self'}
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(src),120000)},{pdf:name,hash:u.hash,download:link.hasAttribute('download')})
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
 }else if(a.est!==undefined&&typeof pick==='function'&&[0,1,2].includes(a.est))pick(a.est)
 else if(a.history&&typeof quiz==='function')quiz(a.n??undefined,a.u)
 else if(a.arabic)document.getElementById('loginAr')?.click()
 },{once:true})
}
finishGoogle();window.dsUser=()=>valid()?session.id:null
})()
