(()=>{
const url='https://ollmfnghobktgwxgiyuw.supabase.co', api='sb_publishable_WK2y7rNgmQrXIYA3oAxPVw_OrTXlpQc', contactEmail='sahlwebaseet.edu@gmail.com'
const storageKey='ds-login-v1'
let session=JSON.parse(sessionStorage.getItem(storageKey)||'null'), pending, profile
const box=document.createElement('dialog'), bar=document.createElement('div')
box.id='ds-login';box.dir=bar.dir='rtl'
bar.style='text-align:center;background:#e7f6f4;padding:5px'
bar.innerHTML='<button style="font:bold 16px system-ui;color:#065d60;border:none;background:transparent;cursor:pointer;padding:6px"></button>'
document.body.prepend(bar)
document.body.append(box)
box.innerHTML=`<style>
#ds-login{box-sizing:border-box;width:min(94vw,430px);max-height:92dvh;margin:auto;border:none;padding:24px;border-radius:20px;background:white;color:#0d3052;font:16px/1.65 system-ui;text-align:right;overflow:auto}
#ds-login::backdrop{background:#04203acc}
#ds-login :is(input:not([type=checkbox]),select,button){display:block;box-sizing:border-box;width:100%;font:inherit;padding:10px;border-radius:10px;border:1px solid #a2b9c4;margin:6px 0;background:white;color:#123}
#ds-login button{cursor:pointer;font-weight:bold}#ds-login button[type=submit]{background:#007674;color:white}
#ds-login label{display:block;margin:10px 0}#ds-login input[type=checkbox]{width:18px;height:18px;vertical-align:middle}
#ds-login small{display:block;color:#346173}#ds-login h2{margin:8px 0;font-size:23px}#ds-login output{color:#993319}
</style><button type="button" style="float:left;width:auto;padding:2px 12px" aria-label="إغلاق">×</button><b dir="ltr">DS Learning Studio</b><form></form><output role="alert"></output>`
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
 out.textContent='';form.innerHTML=html
 if(!box.open)box.showModal()
 form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector('[type=submit]');btn.disabled=true;out.textContent='جارٍ التنفيذ…'
 try{await submit(new FormData(form))}catch(err){out.textContent=err.message}finally{btn.disabled=false}}
}
function login(){
 show(`<h2>ادخل للمذاكرة</h2>لتحميل المذكرات أو حل الاختبارات، هنرسل رمز دخول على البريد الإلكتروني.
 <label>البريد الإلكتروني<input type=email dir=ltr name=email autocomplete=email required></label>
 <label><input type=checkbox required> أنا طالب بالغ أو ولي أمر أسجّل ببريدي لطالب قاصر.</label>
 <small>يستخدم DS Learning Studio خدمة Supabase لحفظ البريد والاسم الأول والنظام الدراسي وتفضيلات العروض حتى حذف الحساب. لطلب الحذف أو الاستفسار <bdi id=dscontact></bdi></small>
 <button type=submit>إرسال رمز الدخول</button>`,async f=>{
 const email=f.get('email').trim()
 await request('/auth/v1/otp',{email,create_user:true})
 show('<h2>تأكيد البريد</h2><bdi></bdi><label>رمز الدخول<input dir=ltr autocomplete=one-time-code inputmode=numeric name=code required pattern="[0-9]{6,10}"></label><button type=submit>تأكيد</button><button type=button>تغيير البريد أو إعادة الإرسال</button>',async d=>{
 const a=await (await request('/auth/v1/verify',{email,token:d.get('code'),type:'email'})).json()
 session={token:a.access_token,id:a.user.id,email:a.user.email,until:Date.now()+(a.expires_in-10)*1000}
 sessionStorage.setItem(storageKey,JSON.stringify(session));label();await load()
 })
 form.querySelector('bdi').textContent=email;form.querySelector('[type=button]').onclick=login
 })
 form.querySelector('bdi').textContent=contactEmail
}
async function load(){
 profile=(await (await request('/rest/v1/ds_members?select=*')).json())[0]
 if(profile&&pending)return proceed()
 show(`<h2>بيانات الحساب</h2><bdi></bdi>
 <label>الاسم الأول لصاحب الحساب<input name=first_name required minlength=2 maxlength=45 pattern=".*\\S.*\\S.*"></label>
 <label>النظام الدراسي للطالب<select required name=curriculum><option value="">اختر النظام</option><option value=National>ناشيونال · National</option><option value=American>أمريكان · American</option></select></label>
 <label>صاحب البريد<select required name=adult_role><option value="">اختر</option><option value=guardian>ولي أمر الطالب</option><option value=adult>طالب بالغ</option></select></label>
 <label><input type=checkbox name=agreed required> أوافق على حفظ بيانات الحساب لتقديم خدمات المذاكرة، وبصفتي ولي الأمر أوافق على استخدام الطالب القاصر للخدمة إن كان الحساب له.</label>
 <label><input type=checkbox name=offers> أرغب في تلقي عروض كتب DS Learning Studio بالبريد الإلكتروني (اختياري).</label>
 <small>يمكنك إلغاء العروض بإزالة العلامة والحفظ. لطلب حذف الحساب <bdi id=delmail></bdi></small>
 <button type=submit>حفظ ومتابعة</button><button type=button>تسجيل الخروج</button>`,async f=>{
 const row={first_name:f.get('first_name').trim(),curriculum:f.get('curriculum'),adult_role:f.get('adult_role'),agreed:true,offers:f.has('offers')}
 await request('/rest/v1/ds_members'+(profile?'?user_id=eq.'+session.id:''),row,profile?'PATCH':'POST')
 profile=row;await proceed()
 })
 form.querySelector('bdi').textContent=session.email;form.querySelector('#delmail').textContent=contactEmail
 if(profile){for(const k of ['first_name','curriculum','adult_role'])form.elements[k].value=profile[k];form.elements.agreed.checked=true;form.elements.offers.checked=profile.offers}
 form.querySelector('[type=button]').onclick=async()=>{try{await request('/auth/v1/logout?scope=local',{})}finally{reset();location.reload()}}
}
async function proceed(){
 const run=pending;pending=null
 if(run)await run()
 if(box.open)box.close()
}
async function openAccount(){
 if(!valid()){label();return login()}
 try{await load()}catch(e){show('<h2>تعذّر فتح الحساب أو الملف</h2><button type=submit>إعادة المحاولة</button>',openAccount);out.textContent=e.message}
}
window.dsAccess=(file,cb)=>{
 pending=async()=>{const r=await request('/storage/v1/object/authenticated/ds-study/'+encodeURIComponent(file));await cb(file.endsWith('.json')?await r.json():await r.blob(),session.id)}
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
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(src),120000)})
},true)
window.dsUser=()=>valid()?session.id:null
})()
