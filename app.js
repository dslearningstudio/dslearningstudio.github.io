(()=>{
const url='https://ollmfnghobktgwxgiyuw.supabase.co', api='sb_publishable_WK2y7rNgmQrXIYA3oAxPVw_OrTXlpQc', contactEmail='sahlwebaseet.edu@gmail.com'
const cacheName='ds-notes-v1'
const hint=document.createElement('link');hint.rel='preconnect';hint.href=url;hint.crossOrigin='anonymous';document.head.append(hint)

async function readPdf(file,owner,loadFile){
 const id=location.origin+'/_ds-notes/'+encodeURIComponent(owner)+'/'+file
 let cache
 try{
 cache=await caches.open(cacheName)
 const stored=await cache.match(id)
 if(stored&&Number(stored.headers.get('ds-until'))>Date.now())return await stored.blob()
 }catch{}
 const r=await loadFile()

 if(!r.ok)throw Error('تعذّر تحميل المذكرة')
 const blob=await r.blob()
 if(await blob.slice(0,5).text()!=='%PDF-')throw Error('ملف غير صالح')
 if(cache)try{
 await cache.put(id,new Response(blob,{headers:{'Content-Type':'application/pdf','ds-until':String(Date.now()+1800000)}}))
 }catch{}
 return blob
}
async function cleanPdfs(){
 try{
 const cache=await caches.open(cacheName)
 for(const key of await cache.keys()){
 const found=await cache.match(key)
 if(found&&Number(found.headers.get('ds-until'))<=Date.now())await cache.delete(key)
 }
 }catch{}
}
cleanPdfs()


const call=body=>fetch(url+'/functions/v1/ds-guest',{method:'POST',headers:{apikey:api,'Content-Type':'application/json'},body:JSON.stringify(body)})
window.dsUser=()=>null
window.dsGuestId=()=>'local'
let pending=false
window.dsAccess=async(file,cb,a={})=>{
 if(pending)return
 pending=true
 const pdf=file.endsWith('.pdf'),msg=document.createElement('div')
 msg.setAttribute('role','status')
 msg.style='position:fixed;inset:auto 7% 16px;background:#123855;color:white;padding:12px;text-align:center;z-index:99999;border-radius:12px'
 msg.textContent='جارٍ الفتح…'
 if(!pdf)document.body.append(msg)
 try{
 const get=()=>call({file,a})
 let data
 if(pdf)data=await readPdf(file,'local',get)
 else{const r=await get();if(!r.ok)throw Error();data=await r.json()}
 msg.remove()
 await cb(data,'guest-local',a.resume||crypto.randomUUID())
 }catch{
 msg.remove()
 const note=document.querySelector('#status')
 if(pdf&&note){note.textContent='تعذّر فتح المذكرة. ';const b=document.createElement('button');b.textContent='إعادة المحاولة';b.onclick=()=>location.reload();note.append(b)}
 else{msg.textContent='تعذّر الفتح. حاول مرة أخرى.';document.body.append(msg);setTimeout(()=>msg.remove(),4500)}
 }finally{pending=false}
}
const bar=document.createElement('div');bar.dir='rtl'
 document.addEventListener('click',e=>{
 const link=e.target.closest('a[href]');if(!link)return
 const u=new URL(link.href),m=u.pathname.match(/\/DS-(Arabi|Nahw|History)-(?:Color|Print)\.pdf$/)
 if(!m)return
 e.preventDefault();e.stopImmediatePropagation()
 const target=new URL('reader.html',location.href)
 target.searchParams.set('book',m[1])
 target.searchParams.set('from',location.pathname+location.search+location.hash)
 const page=new URLSearchParams(u.hash.slice(1)).get('page')
 if(page&&/^\d+$/.test(page))target.searchParams.set('page',page)
 const tab=window.open(target.href,'_blank')
 if(!tab)location.assign(target.href)
},true)
function guestMode(){
 if(location.pathname.endsWith('/google-test.html')){location.replace('index.html');return}
 document.body.prepend(bar)
 const bottom=document.querySelector('footer')||document.body.appendChild(document.createElement('footer'))
 if(!bottom.querySelector(':scope > .ds-social'))bottom.insertAdjacentHTML('beforeend',"<section class=\"ds-social\" dir=\"rtl\" aria-label=\"تابعنا على مواقع التواصل\" style=\"display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;padding:14px 6px;margin:auto;width:100%;box-sizing:border-box\"><a href=\"https://www.youtube.com/@sahlwebaseet\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"display:inline-flex;align-items:center;justify-content:center;gap:7px;background:white;color:#103555;text-decoration:none;border:1px solid #cddfe3;border-radius:12px;min-height:44px;padding:7px 14px;font:700 15px/1.5 system-ui;box-sizing:border-box\"><svg aria-hidden=\"true\" width=\"23\" height=\"23\" viewBox=\"0 0 24 24\" fill=\"#c91825\"><rect x=\"1\" y=\"4\" width=\"22\" height=\"16\" rx=\"5\"/><path fill=\"white\" d=\"M10 8v8l7-4z\"/></svg>يوتيوب</a><a href=\"https://www.facebook.com/ds.learning.studio\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"display:inline-flex;align-items:center;justify-content:center;gap:7px;background:white;color:#103555;text-decoration:none;border:1px solid #cddfe3;border-radius:12px;min-height:44px;padding:7px 14px;font:700 15px/1.5 system-ui;box-sizing:border-box\"><svg aria-hidden=\"true\" width=\"23\" height=\"23\" viewBox=\"0 0 24 24\" fill=\"#1262c5\"><circle cx=\"12\" cy=\"12\" r=\"11\"/><path fill=\"white\" d=\"M10 23v-9H7v-3h3V9q0-5 5-5h2v3h-2q-1.5 0-1.5 2v2H17l-.6 3h-2.9v9z\"/></svg>فيسبوك</a></section>")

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
 </style><button id="launch" aria-haspopup="dialog"><svg width="24" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 5h8q4 0 5 6l1 6q-1 5-6-1H8q-5 6-6 1l1-6q1-6 5-6Z"/><path d="M6 11h4m-2-2v4m7-1h.2m2-2h.2"/></svg>ألعاب سريعة</button><dialog dir="rtl" aria-label="ألعاب وتدريبات سريعة"><header><b>سهل وبسيط　<em>✦</em>　ألعاب سريعة</b><button aria-label="إغلاق">×</button></header><main></main></dialog>`
 const $=q=>shadow.querySelector(q),dlg=$('dialog'),panel=$('main'),launch=$('#launch')
 bar.style.cssText='display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;background:#eff9f7;padding:6px 10px;font:700 14px system-ui;color:#00635e'
 const join=document.createElement('div')
 const ui=join.attachShadow({mode:'open'})
 ui.innerHTML=`<style>
 :host{font:15px/1.65 system-ui;color:#103251;direction:rtl}*{box-sizing:border-box}
 button,input{font:inherit;border-radius:12px;padding:9px 14px;min-height:42px}button{cursor:pointer;background:#007674;color:white;font-weight:700;border:0}
 button:hover{background:#005b5b}button:disabled{opacity:.6}
 #invite{background:white;color:#006967;border:1px solid #abd6d0;font-size:14px;padding:7px 12px}
 dialog{color:inherit;width:min(410px,94vw);border:0;border-radius:22px;padding:24px;text-align:right}
 dialog::backdrop{background:#082942aa}h2{font-size:22px;margin:14px 0 5px}p{margin:5px 0 16px}
 #close{background:#eef6f5;color:#103251;float:left;font-size:22px;padding:0;width:42px}
 small{display:block;font-size:13px;color:#456073;margin-top:12px}a{color:#006967}input{width:100%;border:1px solid #99bcbf;text-align:left;margin:6px 0 10px}
 form button{width:100%}output{display:block;margin-top:8px;color:#05655c;font-weight:700}
 @media(max-width:420px){#invite{font-size:13px;padding:6px 9px}}
 </style><button id="invite" aria-haspopup="dialog">اشترك في القائمة البريدية</button>
 <dialog dir="rtl" aria-labelledby="ds-title"><button id="close" aria-label="إغلاق">×</button>
 <b style="color:#007674">سهل وبسيط</b><h2 id="ds-title">جديد المذكرات على بريدك</h2>
 <p>كل المذكرات والاختبارات متاحة من غير اشتراك.</p>
 <form><label>البريد الإلكتروني<input type="email" maxlength="254" dir="ltr" autocomplete="email" placeholder="name@example.com" required></label>
 <button>اشترك</button><small>بالضغط على «اشترك» توافق على حفظ بريدك لتلقّي أخبار الكتب والمذكرات. لو سنّك أقل من ١٨ سنة، خلي وليّ أمرك يشترك ببريده.</small></form>
 <output role="status"></output>
 <small>لإلغاء الاشتراك، <a href="mailto:sahlwebaseet.edu@gmail.com?subject=Unsubscribe">راسلنا من البريد المشترك</a>.</small></dialog>`
 const sel=q=>ui.querySelector(q),dialog=sel('dialog'),form=sel('form'),send=sel('form button'),out=sel('output')
 sel('#invite').onclick=()=>dialog.showModal()
 sel('#close').onclick=()=>dialog.close()
 form.onsubmit=async e=>{
 e.preventDefault()
 if(send.disabled)return
 send.disabled=true;out.textContent='جارٍ حفظ الطلب…'
 try{
 const res=await call({action:'newsletter',consent:true,email:sel('input').value.trim()})
 if(!res.ok||(await res.json()).saved!==true)throw Error()
 window.dsMeasure?.('subscribe');form.reset();form.hidden=true;out.textContent='شكرًا! تم استلام طلب الاشتراك.'
 }catch{out.textContent='تعذّر حفظ الطلب. راجع البريد وحاول مرة أخرى.'}
 finally{send.disabled=false}
 }
 bar.append(join,root)
 let ticker,delay,version=0
 function stop(){dispose();dispose=()=>{};clearInterval(ticker);clearTimeout(delay);version++}
 function screen(html){stop();panel.innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
 function button(txt,fn,cls='',where=panel){const b=document.createElement('button');b.className=cls;b.textContent=txt;b.onclick=fn;where.append(b);return b}
 function shuffle(arr){const a=[...arr];for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 let dispose=()=>{},level=1,wrap=false
 title.push('الثعبان','قفزة فنك','صائد النجوم','برق الألوان')
 sub.push('اجمع التفاح وكبّر ثعبانك','اقفز فوق صخور الوادي','التقط النجوم وتجنّب النيازك','اضغط على الدائرة المضيئة')
 signs.push('🐍','🦊','⭐','⚡')
 const modes=['هادئ','متوسط','سريع']
 const style=document.createElement('style')
 style.textContent=`
 dialog{width:min(96vw,520px);max-height:96dvh}header{padding:7px 16px}main{padding:14px 18px}
 .shelf,.pick{display:grid;gap:9px;grid-template-columns:1fr 1fr}
 .shelf .tile{display:block;min-width:0;padding:12px;margin:0;line-height:1.4;transition:transform .16s}
 .shelf .tile:hover{transform:translateY(-2px)}.shelf i{width:38px;height:38px;border-radius:12px;font-size:23px;margin-bottom:5px;font-style:normal}
 .shelf small{font-size:13px;margin-top:4px}.shelf .tile:nth-child(1){background:#dcf5ef}.shelf .tile:nth-child(2){background:#fff1db}
 .pick{grid-template-columns:repeat(3,1fr);margin:12px 0}.pick button{padding:7px}
 .pick [aria-pressed=true]{background:#103555;color:white}.mode{display:flex;gap:7px;align-items:center;padding:7px 0}.mode input{width:21px;height:21px;accent-color:#007674}
 .pad{display:flex;justify-content:center;gap:8px;direction:ltr;margin:10px 0}.pad button{min-width:50px;font-size:22px;padding:7px;touch-action:manipulation}
 canvas{display:block;width:100%;max-height:48dvh;object-fit:contain;touch-action:none;cursor:pointer}
 .stage{background:#102d42;border-radius:16px;overflow:hidden;position:relative}
 .stage button{position:absolute;inset:0;margin:auto;width:max-content;height:48px;color:#103555;background:#ffcf69;padding:8px 24px;box-shadow:0 4px 16px #03182a4d}
 .stage [hidden]{display:none}.stage:has(button:not([hidden])) canvas{opacity:.64}
 .line{display:flex;align-items:center;justify-content:space-between;gap:5px;margin-bottom:8px}.line button{font-size:14px;padding:5px 12px}
 .line strong{color:#007674}.line b{font-size:16px}.hint{font-size:14px;line-height:1.5;margin:6px 0}
 .arcEnd{display:flex;justify-content:space-between;align-items:center;gap:5px}.arcEnd button{padding:6px;font-size:14px}
 @media(max-width:400px){main{padding:11px}.shelf .tile{padding:9px}.shelf small{font-size:12px}.line b{font-size:14px}.line strong{font-size:14px}}
 `
 shadow.append(style)
 function menu(){
 screen('<h2>فاصل بين الدروس</h2><div class="shelf"></div>')
 for(const i of [4,5,6,7,0,1,2,3]){
 const b=button('',()=>play(i),'tile',$('.shelf'))
 b.innerHTML='<i aria-hidden="true" style="background:'+['#ffe3a7','#b6eee0','#e2ddff','#ffd7c4','#fff','#fff','#dceaff','#ffecb0'][i]+'">'+signs[i]+'</i>'+title[i]+'<small>'+sub[i]+'</small>'
 }
 button('رجوع للمذاكرة',()=>dlg.close(),'muted')
 }
 const helpText=['اسحب أو استخدم الأسهم. كُل التفاح وتجنّب جسمك.','المس الشاشة أو اضغط مسافة للقفز. كل صخرة تتخطاها بنقطة.','اسحب السلة أو استخدم سهمي اليمين واليسار. عندك ٣ فرص و٤٥ ثانية.','المس الدائرة الذهبية أو اضغط رقمها قبل ما تختفي. معاك ٣٠ ثانية.']
 function options(i){
 screen('<h2>'+signs[i]+' '+title[i]+'</h2><p>'+sub[i]+'</p><div class="pick"></div>')
 const row=$('.pick')
 modes.forEach((m,j)=>{const b=button(m,()=>{level=j;[...row.children].forEach((x,k)=>x.setAttribute('aria-pressed',k===j))},'',row);b.setAttribute('aria-pressed',j===level)})
 if(i===4){
 const label=document.createElement('label');label.className='mode';label.innerHTML='<input type="checkbox"> المرور من الحواف للجانب الآخر'
 const chk=label.firstChild;chk.checked=wrap;chk.onchange=()=>wrap=chk.checked;panel.append(label)
 }
 const help=helpText[i-4]
 const note=document.createElement('p');note.textContent=help;panel.append(note)
 button('ابدأ اللعب',()=>arcade(i,help),'main');button('كل الألعاب',menu,'muted')
 }
 function arcade(i,help){
 screen('<div class="line"><b>'+title[i]+' · '+modes[level]+'</b><strong>٠ نقطة</strong><button id="pause">إيقاف</button></div><div class="stage"><canvas width="960" height="600"></canvas><button hidden>كمّل اللعب</button></div><div class="pad"></div><div class="arcEnd"><span></span><button>كل الألعاب</button></div><p class="hint">'+help+'</p>')
 const cv=$('canvas'),c=cv.getContext('2d'),pad=$('.pad'),resume=$('.stage button'),pause=$('#pause'),label=$('.arcEnd span'),score=$('.line strong')
 cv.setAttribute('aria-label',title[i]);c.scale(2,2)
 let points=0,elapsed=0,paused=false,ended=false,raf,last=performance.now(),delta=0,keys=new Set()
 const ctl=new AbortController(),on=(a,k,f)=>a.addEventListener(k,f,{signal:ctl.signal})
 dispose=()=>{ended=true;cancelAnimationFrame(raf);ctl.abort()}
 $('.arcEnd button').onclick=menu
 const rnd=(n)=>Math.floor(Math.random()*n)
 function rect(x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function poly(v,col){c.beginPath();v.forEach(([x,y],n)=>n?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()}
 function sky(a,b){const g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,a);g.addColorStop(1,b);rect(0,0,480,300,g)}
 function star(x,y,r){poly(Array.from({length:10},(_,j)=>[x+Math.sin(j*Math.PI/5)*r*(j%2?.46:1),y-Math.cos(j*Math.PI/5)*r*(j%2?.46:1)]),'#ffda64')}
 function done(){if(!ended)finish(i,points,'نقطة')}
 function toggle(){paused=!paused;keys.clear();last=performance.now();resume.hidden=!paused;pause.textContent=paused?'استئناف':'إيقاف';if(paused)resume.focus();else pause.blur()}
 pause.onclick=resume.onclick=toggle
 on(document,'visibilitychange',()=>{if(document.hidden&&!paused)toggle()})
 on(window,'blur',()=>{if(!paused)toggle()})
 function pos(e){const b=cv.getBoundingClientRect(),s=Math.min(b.width/480,b.height/300);return [(e.clientX-b.left-b.width/2)/s+240,(e.clientY-b.top-b.height/2)/s+150]}
 let update,paint,key=()=>{},down=()=>{},move=()=>{}
 on(cv,'pointerdown',e=>{if(!paused){cv.setPointerCapture(e.pointerId);down(...pos(e))}})
 on(cv,'pointermove',e=>{if(!paused&&cv.hasPointerCapture(e.pointerId))move(...pos(e))})
 on(window,'keydown',e=>{
 if(!dlg.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.code==='KeyP'){if(!e.repeat)toggle();return}
 if(paused)return
 if(e.code.startsWith('Arrow')||e.code==='Space'||/^Digit[1-9]$/.test(e.code)){e.preventDefault();keys.add(e.code);if(!e.repeat)key(e.code)}
 })
 on(window,'keyup',e=>keys.delete(e.code))
 function control(txt,k,name){const b=button(txt,()=>key(k),'',pad);b.setAttribute('aria-label',name)}
 if(i===4){
 const dirs={ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0]}
 let snake=[[9,7],[8,7],[7,7],[6,7]],apple=[15,7],dir=[1,0],q=[],wait=-.45,start
 key=k=>{const d=dirs[k],prev=q.at(-1)||dir;if(d&&q.length<2&&d[0]*prev[0]+d[1]*prev[1]===0)q.push(d)}
 Object.keys(dirs).forEach((k,j)=>control(['←','↑','↓','→'][j],k,['يسار','أعلى','أسفل','يمين'][j]))
 down=(x,y)=>start=[x,y]
 move=(x,y)=>{let dx=x-start[0],dy=y-start[1];if(Math.max(Math.abs(dx),Math.abs(dy))<15)return;key(Math.abs(dx)>Math.abs(dy)?dx>0?'ArrowRight':'ArrowLeft':dy>0?'ArrowDown':'ArrowUp');start=[x,y]}
 label.textContent=wrap?'الحواف مفتوحة':'احذر الحواف'
 const same=(a,b)=>a[0]===b[0]&&a[1]===b[1]
 update=dt=>{
 wait+=dt;const speed=Math.max(.072,[.235,.17,.119][level]-points*.003)
 if(wait<speed)return;wait-=speed
 dir=q.shift()||dir
 let h=[snake[0][0]+dir[0],snake[0][1]+dir[1]]
 if(wrap)h=[(h[0]+24)%24,(h[1]+15)%15]
 if(h[0]<0||h[0]>=24||h[1]<0||h[1]>=15)return done()
 const eat=same(h,apple)
 if(!eat)snake.pop()
 if(snake.some(p=>same(p,h)))return done()
 snake.unshift(h)
 if(eat){points++;if(snake.length===360)return done();do{apple=[rnd(24),rnd(15)]}while(snake.some(p=>same(p,apple)))}
 }
 paint=()=>{
 rect(0,0,480,300,'#10394a')
 for(let a=0;a<24;a++)for(let b=0;b<15;b++)if((a+b)%2)rect(a*20,b*20,20,20,'#143f50')
 snake.forEach(([x,y],j)=>{rect(x*20+1,y*20+1,18,18,j===0?'#c8fa72':j%2?'#50dbad':'#31c398',6)})
 const [x,y]=snake[0].map(n=>n*20+10)
 for(const j of [-1,1])disk(x+dir[0]*4+dir[1]*j*4,y+dir[1]*4+dir[0]*j*4,2.2,'#123248')
 const [a,b]=apple.map(n=>n*20+10);disk(a,b+1,8,'#ff706b');disk(a-3,b-2,2,'#ffdbaf');poly([[a,b-5],[a+2,b-10],[a+8,b-10],[a+6,b-6]],'#b2ef79')
 }
 }else if(i===5){
 let height=0,vy=0,dist=0,rocks=[{x:486,w:32,h:36}],buffer=0
 key=k=>{if(k==='Space'||k==='ArrowUp')buffer=.14}
 down=()=>key('Space');control('اقفز ↑','Space','اقفز');pad.firstChild.style.cssText='width:100%;background:#007674;color:white;font-size:18px'
 update=dt=>{
 const speed=Math.min(410,[205,263,324][level]+elapsed*3)
 dist+=speed*dt
 if(height===0&&buffer>0){vy=484;buffer=0}
 buffer-=dt;vy-=1290*dt;height=Math.max(0,height+vy*dt)
 for(const r of rocks){
 r.x-=dt*speed
 if(r.x<104&&r.x+r.w>73&&height<r.h-5)return done()
 if(!r.scored&&r.x+r.w<73){points++;r.scored=true}
 }
 if(rocks.at(-1).x<480-speed*(1.04+(.2-level*.08))-rnd(25))rocks.push({x:490,w:24+rnd(18),h:25+rnd(26)})
 if(rocks[0].x< -60)rocks.shift()
 label.textContent=Math.floor(dist/10)+' متر'
 }
 paint=()=>{
 sky('#64c6d9','#ffeca9');disk(382,66,35,'#fff6bc')
 for(let j=0;j<3;j++){
 const x=490-(j*173+dist*.08)%560,y=42+j*24
 rect(x,y,68,10,'#ffffff99',5);disk(x+34,y-3,12,'#ffffffaa')}
 for(let j=0;j<5;j++){let x=j*160-(dist*.13)%160-80;poly([[x-65,210],[x+50,87+j%2*23],[x+160,210]],'#bf9291');poly([[x+50,87+j%2*23],[x+43,210],[x+160,210]],'#a07881')}
 for(let j=0;j<5;j++){let x=j*190-(dist*.3)%190;disk(x,343,170,'#edaf65')}
 rect(0,235,480,65,'#b76546');rect(0,235,480,9,'#ffda86')
 for(let j=0;j<15;j++)rect(40*j-dist%40,257+j%3*11,18,4,'#dc8656',2)
 for(const {x,w,h} of rocks){poly([[x,235],[x+4,235-h*.7],[x+w*.55,235-h],[x+w-3,235-h*.66],[x+w,235]],'#51485b');poly([[x,235],[x+4,235-h*.7],[x+w*.55,235-h],[x+w*.39,235-h*.43]],'#817086')}
 c.save();c.translate(85,235-height)
 const stride=height?2:Math.sin(dist*.13)*5
 rect(-11+stride,-13,8,13,'#422d3b',4);rect(8-stride,-13,8,13,'#422d3b',4)
 poly([[-10,-10],[-34,-18],[-44,-36],[-18,-27],[-4,-19]],'#db552e');poly([[-44,-36],[-26,-30],[-35,-20]],'#fff1cc')
 rect(-16,-31,34,25,'#e7642b',11)
 poly([[-4,-31],[-8,-60],[10,-45],[24,-58],[25,-26]],'#ec6b2e')
 poly([[-4,-45],[3,-40],[-3,-54]],'#883944')
 rect(-5,-43,34,26,'#ff8a32',10);rect(8,-32,24,14,'#fff1cc',7);disk(31,-29,3,'#302338');disk(17,-35,3,'#302338');rect(-7,-22,21,5,'#007575',2)
 c.restore()
 }
 }else if(i===6){
 let x=240,items=[],lives=3,wait=0
 const stars=Array.from({length:48},()=>[rnd(480),rnd(230),1+rnd(2)])
 const place=a=>x=Math.max(39,Math.min(441,a))
 down=move=place
 key=k=>{if(k==='ArrowLeft')place(x-35);if(k==='ArrowRight')place(x+35)}
 control('←','ArrowLeft','يسار');control('→','ArrowRight','يمين')
 update=dt=>{
 if(elapsed>=45)return done()
 place(x+dt*340*(keys.has('ArrowRight')-keys.has('ArrowLeft')))
 wait-=dt
 if(wait<=0){items.push({x:26+rnd(428),y:-16,v:125+level*46+rnd(52),bad:elapsed>2&&rnd(4)===0});wait=[.8,.57,.44][level]}
 for(const a of items){a.y+=a.v*dt
 if(a.y>=239&&a.y<261&&Math.abs(a.x-x)<42){a.y=350;if(a.bad){if(--lives===0)return done()}else points++}}
 items=items.filter(a=>a.y<319)
 label.textContent='♥'.repeat(lives)+' · '+Math.ceil(45-elapsed)+' ثانية'
 }
 paint=()=>{
 sky('#141f4e','#654887');for(const [a,b,r] of stars)disk(a,b,r,'#edfbff80')
 disk(396,49,26,'#faefba');disk(385,40,23,'#222752')
 for(const a of items){if(a.bad){disk(a.x,a.y,14,'#fb816a');disk(a.x-4,a.y-4,5,'#a74350');disk(a.x+6,a.y+4,3,'#a74350')}else star(a.x,a.y,16)}
 poly([[x-39,253],[x+39,253],[x+29,286],[x-29,286]],'#20adac');rect(x-41,249,82,10,'#83f2db',5);star(x,272,11)
 }
 }else{
 let active=rnd(9),left=1.3
 const next=()=>{active=(active+1+rnd(8))%9;left=[1.42,1,.68][level]}
 function hit(n){if(n===active){points++;next()}else points=Math.max(0,points-1)}
 key=k=>{if(/^Digit[1-9]$/.test(k))hit(+k.slice(-1)-1)}
 down=(x,y)=>{for(let j=0;j<9;j++)if(Math.hypot(x-(100+j%3*140),y-(54+96*Math.floor(j/3)))<43)hit(j)}
 update=dt=>{if(elapsed>=30)return done();left-=dt;if(left<=0)next();label.textContent=Math.ceil(30-elapsed)+' ثانية'}
 paint=()=>{sky('#123755','#006c71');for(let j=0;j<9;j++){
 const x=100+j%3*140,y=54+Math.floor(j/3)*96
 if(active===j)disk(x,y,45,'#ffde6550')
 disk(x,y,38,active===j?'#ffda67':'#ffffff21')
 c.fillStyle=active===j?'#103555':'#c4eff1';c.textAlign='center';c.font='bold 30px Arial';c.fillText(j+1,x,y+10)
 }}
 }
 function frame(now){
 if(ended||!dlg.open)return
 if(!paused){
 delta+=Math.min(.08,Math.max(0,(now-last)/1000))
 while(delta>=1/120&&!ended){elapsed+=1/120;update(1/120);delta-=1/120}
 if(ended)return
 paint()
 const value=points+' نقطة'
 if(score.textContent!==value)score.textContent=value
 }
 last=now;raf=requestAnimationFrame(frame)
 }
 paint();raf=requestAnimationFrame(frame)
 }
 $('header button').onclick=()=>dlg.close();dlg.onclose=stop;launch.onclick=menu
 function finish(i,n,unit){
 const k='ds-best-2-'+i+(i>=4?'-'+level+(i===4&&wrap?'-wrap':''):'');let best=n
 try{const old=Number(localStorage.getItem(k));best=i===1?Math.min(n,old||n):Math.max(n,old);localStorage.setItem(k,best)}catch{}
 screen('<h2>'+title[i]+'</h2><div class="question">'+n+' '+unit+'</div><p>أفضل نتيجة على الجهاز · '+best+' '+unit+'</p>')
 button('جولة جديدة',()=>i>=4?arcade(i,helpText[i-4]):play(i),'main');if(i>=4)button('تغيير المستوى',()=>options(i))
 button('تحدّى صاحبك',async e=>{const b=e.currentTarget,u='https://dslearningstudio.github.io/?game='+i;try{if(navigator.share)await navigator.share({title:title[i],text:'جرّب لعبة '+title[i]+' على سهل وبسيط',url:u});else{await navigator.clipboard.writeText(u);b.textContent='تم نسخ رابط اللعبة'}}catch(err){if(err.name!=='AbortError')b.textContent=u}})
 button('كل الألعاب',menu,'muted');button('رجوع للمذاكرة',()=>dlg.close(),'muted')
 }
 function play(i){
 if(i>=4)return options(i)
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
 if(game&&/^[0-7]$/.test(game))play(+game)
 if(location.pathname.endsWith('est-math.html')){
 const observer=new MutationObserver(()=>{root.hidden=!!document.getElementById('clock');if(root.hidden&&dlg.open)dlg.close()})
 observer.observe(document.body,{childList:true,subtree:true});root.hidden=!!document.getElementById('clock')
 }
}

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',guestMode,{once:true});else guestMode()

})()
;
const $=id=>document.getElementById(id), num=i=>i.toLocaleString('ar-EG'),modal=$('modal'),body=$('body')
let current=0,done={},round
try{done=JSON.parse(localStorage.dsStudy||'{}')}catch{}
function save(){try{localStorage.dsStudy=JSON.stringify(done)}catch{}}
function popup(label,html){$('label').textContent=label;body.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function info(i){popup(['عن المنصة','الخصوصية','تواصل معنا'][i],['سهل وبسيط من DS Learning Studio. مكتبة مجانية لمراجعة الدروس بالقراءة والأسئلة القصيرة. راجع كتاب المدرسة للتفاصيل والتدريبات المقررة.','تُحمّل أسئلة التقييمات تلقائيًا من خادم كتاب الوزارة، ويتصل المتصفح بيوتيوب عند تشغيل الفيديو. تُحفظ نتائجك وآخر صفحة ونسخة مؤقتة من المذكرة على جهازك. الاشتراك في أخبار المذكرات اختياري، ونحفظ البريد ووقت الاشتراك في Supabase. لإلغاء الاشتراك راسلنا على sahlwebaseet.edu@gmail.com. قد تسجّل الاستضافة بيانات الاتصال الفنية. <br><button class="btn" onclick="done={};save();study();modal.close()">مسح تقدّمي</button>',"<div dir=\"rtl\" style=\"text-align:center;padding:12px 4px;line-height:1.8\"><p>عندك سؤال أو ملاحظة؟ لو بتسأل عن مذكرة، اكتب اسم الدرس ورقم الصفحة.</p><a href=\"mailto:sahlwebaseet.edu@gmail.com\" style=\"display:inline-block;background:#007675;color:white;border-radius:12px;padding:10px 18px;font:bold 16px system-ui;text-decoration:none\">إرسال رسالة إلى سهل وبسيط</a><div dir=\"ltr\" style=\"margin-top:10px;overflow-wrap:anywhere;user-select:all;font:16px Arial\">sahlwebaseet.edu@gmail.com</div><section class=\"ds-social\" dir=\"rtl\" aria-label=\"تابعنا على مواقع التواصل\" style=\"display:flex;justify-content:center;align-items:center;gap:10px;flex-wrap:wrap;padding:14px 6px;margin:auto;width:100%;box-sizing:border-box\"><a href=\"https://www.youtube.com/@sahlwebaseet\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"display:inline-flex;align-items:center;justify-content:center;gap:7px;background:white;color:#103555;text-decoration:none;border:1px solid #cddfe3;border-radius:12px;min-height:44px;padding:7px 14px;font:700 15px/1.5 system-ui;box-sizing:border-box\"><svg aria-hidden=\"true\" width=\"23\" height=\"23\" viewBox=\"0 0 24 24\" fill=\"#c91825\"><rect x=\"1\" y=\"4\" width=\"22\" height=\"16\" rx=\"5\"/><path fill=\"white\" d=\"M10 8v8l7-4z\"/></svg>يوتيوب</a><a href=\"https://www.facebook.com/ds.learning.studio\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"display:inline-flex;align-items:center;justify-content:center;gap:7px;background:white;color:#103555;text-decoration:none;border:1px solid #cddfe3;border-radius:12px;min-height:44px;padding:7px 14px;font:700 15px/1.5 system-ui;box-sizing:border-box\"><svg aria-hidden=\"true\" width=\"23\" height=\"23\" viewBox=\"0 0 24 24\" fill=\"#1262c5\"><circle cx=\"12\" cy=\"12\" r=\"11\"/><path fill=\"white\" d=\"M10 23v-9H7v-3h3V9q0-5 5-5h2v3h-2q-1.5 0-1.5 2v2H17l-.6 3h-2.9v9z\"/></svg>فيسبوك</a></section></div>"][i])}
const design=document.createElement('style')
design.textContent=`
.book.ds-card{display:grid;grid-template-columns:140px minmax(0,1fr) 184px;gap:24px;align-items:center;padding:22px;margin:16px 0}
.ds-card .cover{box-sizing:border-box;width:100%;height:166px;padding:10px;display:grid;place-items:center}
.ds-card .cover img{display:block;width:100%;height:146px;object-fit:contain}
.ds-card>div:nth-child(2){min-width:0;text-align:right;line-height:1.75}
.ds-card h2{font-size:23px;line-height:1.5;margin:4px 0}
.ds-card .sub{font-size:14px;margin:0 0 6px}
.ds-card .links{display:block;width:100%;margin:0;grid-column:auto}
.ds-card .links a.btn{box-sizing:border-box;display:flex;width:100%;align-items:center;justify-content:center;min-height:52px;padding:10px 8px;white-space:nowrap;font-size:16px}
.ds-card .links a.btn:focus-visible{outline:3px solid #edae3c;outline-offset:3px}
.ds-card .links a.btn[aria-busy=true]{cursor:progress;gap:8px}
.ds-card .links a.btn[aria-busy=true]::before{content:"";display:block;width:15px;height:15px;border-radius:50%;border:2px solid #ffffff66;border-top-color:white;animation:ds-spin .75s linear infinite}
@keyframes ds-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.ds-card .links a.btn[aria-busy=true]::before{animation:none}}
@media(max-width:820px){
.book.ds-card{grid-template-columns:clamp(68px,22vw,108px) minmax(0,1fr);padding:14px;gap:12px}
.ds-card .cover{height:auto;aspect-ratio:3/4;padding:5px}
.ds-card .cover img{height:auto;max-height:140px;aspect-ratio:1/1.414}
.ds-card .links{grid-column:1/-1}
.ds-card>div:nth-child(2){min-height:155px}
.ds-card h2{font-size:18px}
.ds-card .sub,.ds-card .teal{font-size:13px;white-space:normal}
.ds-card a.teal{display:block;white-space:normal}
.ds-card .teal+span{display:none}
}`
document.head.append(design)
function layoutBooks(){
 const series=document.querySelector('#library>h2')
 if(series)series.textContent='خطة الإنقاذ السريع'
 const names={Arabi:'مراجعة اللغة العربية',Nahw:'مراجعة النحو',History:'مراجعة التاريخ'}
 for(const card of document.querySelectorAll('.book:not(.ds-card)')){
 const link=card.querySelector('.links a[href*="-Color.pdf"]')
 const code=link?.pathname.match(/DS-(Arabi|Nahw|History)-Color\.pdf$/)?.[1]
 if(!code)continue
 card.classList.add('ds-card')
 const title=card.querySelector('h2')
 if(title)title.textContent=names[code]
 card.querySelectorAll('.links a[href*="-Print.pdf"]').forEach(x=>x.remove())
 link.removeAttribute('download');link.textContent='عرض المذكرة PDF'
 link.setAttribute('aria-label','عرض المذكرة PDF — '+names[code])
 }
}
layoutBooks()
const library=document.getElementById('list')
if(library)new MutationObserver(layoutBooks).observe(library,{childList:true})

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
function historyTest(n,u){window.dsMeasure?.("start","history-quiz.html");round={ids:n===undefined?books[0].lessons.map((_,i)=>i).filter(i=>u<0||books[0].lessons[i].unit===u):[n],i:0,errors:[],n,u};ask()}
function ask(){
let r=round,id=r.ids[r.i],len=r.ids.length
if(id===undefined){
let score=len-r.errors.length
if(r.n===undefined&&r.u<0){done[key('best')]=Math.max(score,done[key('best')]||0);save();study()}
window.dsMeasure?.('complete','history-quiz.html');popup('نتيجة الاختبار' ,'<h2>'+num(score)+' من '+num(len)+'</h2><p>'+(score===len?'ممتاز، كل إجاباتك صحيحة!':'راجع الدروس التالية')+'</p>'+r.errors.map(n=>'<button class="lesson" onclick="read('+n+')">'+books[current].lessons[n].title+'</button>').join('')+'<button class="btn" onclick="quiz(round.n,round.u)">إعادة الاختبار</button>');return}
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

;(()=>{if(document.getElementById('ds-tutor-load')||location.pathname.includes('google-test'))return;const s=document.createElement('script');s.id='ds-tutor-load';s.src='/tutor.js?v=1';document.head.append(s)})();
