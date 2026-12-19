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
 show(`<h2>الدخول للمذاكرة</h2><label><input type=checkbox required> أنا طالب بالغ أو ولي أمر يستخدم حسابه الخاص لطالب قاصر.</label>
 <small>نستخدم الاسم والبريد الإلكتروني من Google لإعداد حساب المذاكرة عبر Supabase. نحتفظ ببيانات الحساب حتى طلب الحذف. العروض اختيارية. للتواصل <bdi></bdi></small>
 <button type=submit>متابعة باستخدام Google</button>`,startGoogle)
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
 <label><input type=checkbox name=agreed required> أوافق على حفظ بيانات الحساب لتقديم خدمات المذاكرة، وبصفتي ولي الأمر أوافق على استخدام الطالب القاصر للخدمة إن كان الحساب له.</label>
 <label><input type=checkbox name=offers> أرغب في تلقي عروض كتب DS Learning Studio بالبريد الإلكتروني (اختياري).</label>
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
 try{await load()}catch(e){show('<h2>تعذّر فتح الحساب أو الملف</h2><button type=submit>إعادة المحاولة</button>',openAccount);out.textContent=e.message}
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
;
const $=id=>document.getElementById(id), num=i=>i.toLocaleString('ar-EG'),modal=$('modal'),body=$('body')
let current=0,done={},round
try{done=JSON.parse(localStorage.dsStudy||'{}')}catch{}
function save(){try{localStorage.dsStudy=JSON.stringify(done)}catch{}}
function popup(label,html){$('label').textContent=label;body.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function info(i){popup(['عن المنصة','الخصوصية','تواصل معنا'][i],['سهل وبسيط من DS Learning Studio. مكتبة مجانية لمراجعة الدروس بالقراءة والأسئلة القصيرة. راجع كتاب المدرسة للتفاصيل والتدريبات المقررة.','تُحمّل أسئلة التقييمات تلقائيًا من خادم كتاب الوزارة، ويتصل المتصفح بيوتيوب عند تشغيل الفيديو. لا نطلب تسجيلًا أو اسمًا. تُحفظ علامات إتمام الدروس وأفضل نتيجة في هذا المتصفح فقط. قد تسجّل الاستضافة بيانات الاتصال الفنية. <br><button class="btn" onclick="done={};save();study();modal.close()">مسح تقدّمي</button>',contact?'للملاحظات على المحتوى، أرسل اسم الدرس ورقم الصفحة إلى <a class="teal" href="mailto:'+contact+'">'+contact+'</a>':'لإرسال ملاحظة، استخدم تعليقات قناة سهل وبسيط على يوتيوب مع ذكر اسم الدرس ورقم الصفحة.'][i])}
const initial=$('list')?.innerHTML
const filters=['stage','grade','subject']
if($("search")){filters.forEach((k,i)=>{let s=$(k);s.add(new Option(['كل المراحل','كل الصفوف','كل المواد'][i],''));new Set(books.map(b=>b[k])).forEach(v=>s.add(new Option(v,v)));s.onchange=render})
$('search').oninput=render}
function norm(t){return t.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[ً-ْ]/g,'').trim()}
function render(){
let term=norm($('search').value)
if(!term&&!filters.some(k=>$(k).value)){$('list').innerHTML=initial;return}
$('list').innerHTML=books.map((b,i)=>{
if(filters.some(k=>$(k).value&&$(k).value!==b[k]))return ''
let hits=b.lessons.map((l,n)=>norm(l.title+' '+l.pages.flat().join(' ')).includes(term)?n:-1).filter(n=>n>=0)
if(!hits.length&&!norm([b.title,b.subject,b.grade,b.term,b.stage].join(' ')).includes(term))return ''
return '<div class="book"><div class="cover"><img src="'+b.cover+'" alt="غلاف المذكرة"></div><div><div class="teal">'+b.subject+' • '+b.grade+'</div><h2>'+b.title+'</h2><p class="sub">'+b.term+'　•　PDF مجاني</p><button class="teal" onclick="selectBook('+i+')">تصفّح الدروس ←</button> '+(b.video?'<a class="btn soft" href="'+b.video+'">شاهد الفيديو</a>':'')+'</div><div class="links"><a download class="btn" href="'+b.color+'">ملونة ↓</a><a download class="btn soft" href="'+b.print+'">أبيض وأسود ↓</a></div></div>'+(term?hits.map(n=>'<button class="lesson" onclick="location.href=books['+i+'].lessons['+n+'].url||paths['+n+']">'+b.lessons[n].title+' ←</button>').join(''):'')
}).join('')||'<article>لم نجد نتيجة. جرّب اسم درس آخر أو <button class="teal" onclick="clearAll()">اعرض الكل</button></article>'
}
function clearAll(){filters.concat('search').forEach(k=>$(k).value='');render()}
function selectBook(i){location.href=i===2?'arabic.html#branches':i?'arabic.html':'history.html'}
function key(n){return books[current].color+'-'+n}
function study(){window.arProgress?.();
 const mark=$('mark')
 if(mark)mark.textContent=done[key(mark.dataset.id)]?'إلغاء علامة الإتمام':'أنهيت الدرس ✓'
 document.querySelectorAll('[data-lesson]').forEach(a=>{let n=+a.dataset.lesson;a.firstChild.textContent=done[key(n)]?'✓':num(n+1)})
 if($('status'))$('status').textContent='أتممت '+num(books[0].lessons.filter((_,i)=>done[key(i)]).length)+' من ١٢ درسًا'+(done[key('best')]!=null?' • أفضل نتيجة في الاختبار الشامل '+num(done[key('best')])+' من ١٢':'')
}
function toggle(i){done[key(i)]=!done[key(i)];save();study()}
function read(n){location.href=current===1?books[1].lessons[n].url:paths[n]}
function quiz(n,u=-1){dsAccess('history.json',data=>{data.forEach((q,i)=>books[0].lessons[i].quiz=q);historyTest(n,u)},{history:true,n,u})}
function historyTest(n,u){round={ids:n===undefined?books[0].lessons.map((_,i)=>i).filter(i=>u<0||books[0].lessons[i].unit===u):[n],i:0,errors:[],n,u};ask()}
function ask(){
let r=round,id=r.ids[r.i],len=r.ids.length
if(id===undefined){
let score=len-r.errors.length
if(r.n===undefined&&r.u<0){done[key('best')]=Math.max(score,done[key('best')]||0);save();study()}
popup('نتيجة الاختبار','<h2>'+num(score)+' من '+num(len)+'</h2><p>'+(score===len?'ممتاز، كل إجاباتك صحيحة!':'راجع الدروس التالية')+'</p>'+r.errors.map(n=>'<button class="lesson" onclick="read('+n+')">'+books[current].lessons[n].title+'</button>').join('')+'<button class="btn" onclick="quiz(round.n,round.u)">إعادة الاختبار</button>');return}
r.lock=false;let q=books[current].lessons[id].quiz,order=[1,2,3]
for(let i=2;i>0;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
popup('سؤال '+num(r.i+1)+' من '+num(len),'<progress value="'+(r.i+1)+'" max="'+len+'"></progress><h3>'+q[0]+'</h3>'+order.map(k=>'<button class="option" data-id="'+k+'" onclick="answer('+k+')">'+q[k]+'</button>').join('')+'<div id="result" aria-live="polite"></div>')
}
function answer(k){
let r=round;if(r.lock)return;r.lock=true
let id=r.ids[r.i++];if(k!==1)r.errors.push(id)
body.querySelectorAll('.option').forEach(a=>{a.disabled=true;if(+a.dataset.id===1)a.classList.add('ok');else if(+a.dataset.id===k)a.classList.add('bad')})
let q=books[current].lessons[id].quiz
$('result').innerHTML='<article><strong>'+(k===1?'إجابة صحيحة':'الإجابة الصحيحة هي '+q[1])+'</strong><p>'+q[4]+'</p></article><button class="btn" onclick="ask()">'+(r.i===r.ids.length?'عرض النتيجة':'السؤال التالي ←')+'</button>'
$('result').lastChild.focus()
}
study();window.addEventListener('pageshow',study)

;(()=>{
 const play=document.querySelector('[data-film]')
 if(!play)return
 function frame(box,url,title){
  const f=document.createElement('iframe')
  f.title=title
  f.allowFullscreen=true
  f.allow='autoplay; encrypted-media; picture-in-picture'
  f.referrerPolicy='strict-origin-when-cross-origin'
  f.src=url
  box.append(f)
 }
 play.onclick=()=>{
  const box=document.querySelector('#video')
  const old=box.querySelector('iframe')
  if(old)old.remove()
  else frame(box,'https://www.youtube-nocookie.com/embed/'+play.dataset.film+'?autoplay=1',play.textContent)
  play.dataset.caption ||= play.textContent
  play.textContent=old?play.dataset.caption:'إغلاق الفيديو'
 }
 const select=document.querySelector('#evaluations select')
 if(!select)return
 const link=document.querySelector('#bookLink'),show=document.querySelector('#showBook'),reader=document.querySelector('#reader')
 let opened=true
 function render(){
  const n=select.value
  document.querySelectorAll('.solutions').forEach(s=>s.hidden=s.id!=='p'+n)
  link.hash='page='+n+'&view=FitH'
  reader.replaceChildren()
  if(opened)frame(reader,link.href,'كتاب التقييمات صفحة '+n)
  show.textContent=opened?'إغلاق الكتاب':'عرض الأسئلة هنا'
 }
 select.onchange=()=>{opened=true;render()}
 show.onclick=()=>{opened=!opened;render()}
 render()
})()

;function progressLit(){
document.querySelectorAll('[data-lit]').forEach(el=>el.firstChild.textContent=done['lit'+el.dataset.lit]?'✓':num(+el.dataset.lit+1))
let btn=$('litDone');if(btn){let key='lit'+btn.dataset.n;btn.textContent=done[key]?'إلغاء علامة الإتمام':'أنهيت الدرس ✓';btn.onclick=()=>{done[key]=!done[key];save();progressLit()}}}
addEventListener('pageshow',progressLit);progressLit()
