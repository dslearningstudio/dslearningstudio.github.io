const app=document.querySelector('#app'),books=['Basics','Essentials','Advanced'],names=Object.values(catalog[0]).flat().concat(['Unit 1 Review & Assessment','Unit 2 Review & Assessment']),levels=['Easy','Medium','Hard','Models & Reasoning','Graph Practice'],abc='ABCD',counts=sets.map(ch=>ch.flat().length);const key='dsFree-v3'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const button=(s,fn,cls='',attr='')=>'<button class="'+cls+'" onclick="'+fn+'" '+attr+'>'+s+'</button>'
let run=null,id=null,book=0
try{run=JSON.parse(localStorage.getItem(key))}catch{}
function save(){try{if(run)localStorage.setItem(key,JSON.stringify(run));else localStorage.removeItem(key)}catch{}}
function render(s,top=true){app.innerHTML=s;if(top)scrollTo(0,0)}
function number(c){return c>=11?'UNIT '+(c-10)+' / MIXED ASSESSMENT':c<5?'UNIT 1 / CHAPTER '+(c+1):'UNIT 2 / CHAPTER '+(c-4)}
function home(k=0,open=false){
 if(k===1){location.href='est2.html';return}
 if(k===2){location.href='est-levels.html';return}
 book=k
 let content='<small>AMERICAN DIPLOMA   /   PRACTICE LIBRARY</small><h1>EST I Math</h1><p dir="rtl" style="text-align:right">دي أسئلة إضافية بأرقام مختلفة عن الكتاب. اختر الوحدة والدرس. الوقت بيبدأ لما تضغط «ابدأ الحل».</p>'
 content+='<div class="choose">'+books.map((s,i)=>button(s,'home('+i+')',i===k?'active':'')).join('')+'</div>'
 if(k===0)content+='<a lang="en" dir="ltr" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:12px 0;padding:13px 22px;background:#006e69;color:#fff;border-radius:12px;font:700 16px/1.45 Arial,sans-serif;text-decoration:none" href="https://dslearningstudio.etsy.com/listing/4648381555">Buy EST Math Basics on Etsy ↗</a><p class="unitnote">11 chapters · 2 mixed assessments · 756 questions</p>'
 content+=Object.entries(catalog[k]).map(([u,ls],i)=>'<details '+((open===true?i===0:open===i+1)?'open':'')+'><summary>'+esc(u)+'</summary>'+ls.map((s,j)=>{
 const ok=k===0&&i<2,c=(i===0?0:5)+j
 return button('<span>'+u.split(' ')[1]+'.'+(j+1)+'</span>'+esc(s)+'<span>'+(ok?(c>=3?'🔒 Member':'Free · '+counts[c]+' Q →'):'قريبًا')+'</span>',ok?'pick('+c+')':'','lesson',ok?'':'disabled')
 }).join('')+(k===0?button('<span>★</span>Unit Review &amp; Assessment<span>🔒 Member</span>','pick('+(11+i)+')','lesson review'):'')+'</details>').join('')
 content+='<div class="shop"><small>DS LEARNING STUDIO</small><h2>EST I Math Prep Series</h2>'+[0,3].map(offset=>'<section class="edition"><h3 dir="rtl">'+(offset?'نسخة أمازون الورقية':'نسخة الطباعة المنزلية')+'</h3><small>'+(offset?'Amazon · Paperback':'Printable PDF')+'</small><div class="shelf">'+books.map((title,j)=>'<button class="mock" onclick="zoomCover('+(offset+j)+')"><span class="book3"><img alt="EST I Math '+title+'" src="est'+(offset+j)+'.jpg"></span>'+title+'</button>').join('')+'</div>'+(offset?'':'<p dir="rtl">الكتب الثلاثة متاحة للشراء كملفات PDF قابلة للطباعة.</p>')+'</section>').join('')+'<dialog id="zoom"><button onclick="this.parentNode.close()">إغلاق ×</button><img alt="Book cover"></dialog></div>'
 render(content)
}
function list(c,l){return l===-1?sets[c].flat():sets[c][l]}
function label(c,i){if(c>=11)return "Mixed";return c===2&&i===3?levels[4]:levels[i]}
function pick(c,l=0){if(c>=3){enter('/est-math.html?lesson='+c);return}
 const unit=c<5||c===11?1:2
 let n=list(c,l).length
 render(button('← All units','home(0,'+unit+')')+'<div class="panel"><small>EXTRA PRACTICE    /    '+number(c)+'</small><h2>'+esc(names[c])+'</h2><div class="actions">'+(c>=11?'<strong>Mixed assessment · 20 questions</strong>':[...sets[c].map((_,i)=>i),-1].map(i=>button(i===-1?'Full chapter':label(c,i),'pick('+c+','+i+')',i===l?'active':'')).join(''))+'</div><hr><h2>'+n+' questions · '+n*1.5+' minutes</h2><p>Extra practice • 90 seconds per question on average. You can skip, flag and revisit questions until you submit.</p><p dir="rtl">الوقت مستمر حتى لو أغلقت الصفحة. عند انتهاء الوقت تُصحَّح إجاباتك تلقائيًا. الأسئلة المتروكة بدون درجات.</p>'+button('ابدأ الحل  ·  Start test','begin('+c+','+l+')','start')+'</div>')
}
function begin(c,l){
 const attempt='local'
 let n=list(c,l).length
 run={c,l,attempt,i:0,a:Array(n).fill(null),flags:Array(n).fill(false),deadline:Date.now()+90000*n}
 window.dsMeasure?.('start');save();draw();watch()
}
function watch(){clearInterval(id);tick();if(run&&!run.finished)id=setInterval(tick,300)}
function tick(){
 if(!run||run.finished)return
 const s=Math.ceil((run.deadline-Date.now())/1000)
 if(s<=0)return finish(true)
 const el=document.getElementById('clock')
 if(el){el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');el.className='clock'+(s<=60?' late':'')}
}
function go(i){run.i=i;save();draw()}
function choose(j){if(!run||run.finished)return;if(Date.now()>=run.deadline)return finish(true);run.a[run.i]=j;save();draw(false)}
function mark(){run.flags[run.i]=!run.flags[run.i];save();draw(false)}
function fig(q){return q[4]?'<img class="graph" alt="Data or graph for this question" src="'+q[4]+'">':''}
function draw(top=true){
 let {c,l,i,a,flags}=run,qs=list(c,l),q=qs[i],n=qs.length,done=a.filter(x=>x!==null).length
 let s='<div class="row"><small>'+number(c)+'   /   '+label(c,sets[c].findIndex(t=>t.includes(q)))+'</small><span id="clock" class="clock"></span></div><div class="bar"><div style="width:'+done/n*100+'%"></div></div><div class="row"><span>'+done+' of '+n+' answered</span>'+button('Submit test','confirmEnd()','start')+'</div>'
 s+='<div class="panel"><div class="row"><small>QUESTION '+(i+1)+' / '+n+'</small>'+button(flags[i]?'★ Flagged':'☆ Flag','mark()',flags[i]?'flag':'')+'</div><h2>'+esc(q[0])+'</h2>'+fig(q)+q[1].map((x,j)=>button('<b>'+abc[j]+'</b>'+esc(x),'choose('+j+')','opt','aria-pressed="'+(a[i]===j)+'"')).join('')+'<div class="row">'+button('← Back','go('+(i-1)+')','',i?'':'disabled')+button('Clear','choose(null)')+(i===n-1?button('Submit','confirmEnd()','start'):button('Next →','go('+(i+1)+')','start'))+'</div></div><small>QUESTION MAP · Teal = answered · Gold underline = flagged</small><div class="map">'+a.map((x,j)=>button(j+1,'go('+j+')',(x!==null?'active ':'')+(j===i?'here ':'')+(flags[j]?'flag':''))).join('')+'</div><dialog id="confirm"><h2>Submit your answers?</h2><p>'+ (n-done)+' unanswered · '+flags.filter(Boolean).length+' flagged</p>'+button('Keep working','this.closest(&quot;dialog&quot;).close()')+' '+button('Submit now','finish(false)','start')+'</dialog>'
 render(s,top);tick()
}
function confirmEnd(){document.getElementById('confirm').showModal()}
function finish(timeout){
 if(!run||run.finished)return;window.dsMeasure?.('complete');clearInterval(id);run.finished=true;run.timeout=timeout;save();result()
}
function leave(retry){let {c,l}=run;run=null;save();if(retry)pick(c,l);else home(0,c<5||c===11?1:2)}
function result(){
 const {a,c,l,timeout}=run,qs=list(c,l),score=qs.filter((q,i)=>q[2]===a[i]).length
 let s='<div class="panel"><small>'+(timeout?'TIME IS UP':'TEST SUBMITTED')+'</small><h2>'+esc(names[c])+'</h2><h1>'+score+' / '+qs.length+' · '+Math.round(100*score/qs.length)+'%</h1><p>Skipped: '+a.filter(x=>x===null).length+'</p><div class="actions">'+button('Try again','leave(true)','start')+button('All lessons','leave(false)')+'</div></div><h2>Review answers</h2>'
 qs.forEach((q,i)=>{
 let good=a[i]===q[2]
 s+='<details><summary class="'+(good?'good':'bad')+'">'+(i+1)+'. '+(good?'Correct':a[i]===null?'Skipped':'Incorrect')+' · Web practice #'+q[3]+'</summary><div style="padding:18px">'+esc(q[0])+fig(q)+'<br>Your answer: '+(a[i]===null?'—':abc[a[i]]+' · '+esc(q[1][a[i]]))+'<br><strong class="good">Correct: '+abc[q[2]]+' · '+esc(q[1][q[2]])+'</strong>'+(q[5]?'<p>'+esc(q[5])+'</p>':'')+'</div></details>'
 })
 render(s)
}
const lesson=new URLSearchParams(location.search).get('lesson')
const chosen=['basics','essentials','advanced'].indexOf(new URLSearchParams(location.search).get('book'))
if(/^(?:[0-9]|1[0-2])$/.test(lesson)&&(!run||run.finished))pick(+lesson)
else if(chosen===1)location.replace('est2.html');else if(run&&sets[run.c]&&(run.l===-1||sets[run.c][run.l])&&run.a.length===list(run.c,run.l).length){
 if(run.finished){if(chosen>=0)home(chosen,true);else result()}else{draw();watch()}
}else home(Math.max(chosen,0),chosen>=0)
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})

function zoomCover(i){const d=document.getElementById('zoom');d.querySelector('img').src='est'+i+'.jpg';d.showModal()}
