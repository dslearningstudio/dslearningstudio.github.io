(()=>{
 if(navigator.globalPrivacyControl||navigator.doNotTrack==='1'||top!==window||window.dsMeasure)return;
 const page=location.pathname.split('/').pop()||'index.html',host='https://ds-ai-tutor.sahlwebaseet-edu.workers.dev';
 const sourceMap={'chatgpt.com':'ChatGPT','chat.openai.com':'ChatGPT','perplexity.ai':'Perplexity','gemini.google.com':'Gemini','copilot.microsoft.com':'Copilot','bing.com':'Bing','google.com':'Google','google.com.eg':'Google','youtube.com':'YouTube','youtu.be':'YouTube','facebook.com':'Facebook','instagram.com':'Instagram','t.co':'X','t.me':'Telegram','whatsapp.com':'WhatsApp','claude.ai':'Claude'};
 let ref='';try{ref=new URL(document.referrer).hostname}catch{}
 const from=(new URLSearchParams(location.search).get('utm_source')||'').toLowerCase();
 const source=sourceMap[from]||sourceMap[Object.keys(sourceMap).find(k=>ref===k||ref.endsWith('.'+k))];
 const send=(event,key=page)=>{fetch(host+'/metric',{method:'POST',body:JSON.stringify([event,key]),credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})};
 window.dsMeasure=send;
 let fresh=true;
 try{
 const now=Date.now(),key='ds-activity-v1';
 fresh=now-Number(sessionStorage.getItem(key)||0)>1800000;
 sessionStorage.setItem(key,String(now));
 }catch{fresh=ref!==location.hostname}
 const entry=ref!==location.hostname&&(!!ref||!!source);
 send('view');
 if(fresh||entry)send('visit',source||(ref&&ref!==location.hostname?'Other':'Direct'));
 document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a)return;
 const n=new URL(a.href).pathname.split('/').pop();
 if(/^DS-.*\.pdf$/i.test(n))send('pdf',n.replace('-Print.pdf','-Color.pdf'));
 },true);
})();
;(()=>{
 function update(a){
 const u=new URL(a.href,location.href)
 if(u.origin!==location.origin)return
 const match=u.pathname.match(/\/DS-(Science|Social|Math)-(?:Grade6|Prep3)-T1-Workbook-Color\.pdf$/)
 if(match){
 const dest=new URL('reader.html',location.href)
 dest.searchParams.set('book',match[1])
 dest.searchParams.set('from',location.pathname+location.search+location.hash)
 const page=new URLSearchParams(u.hash.slice(1)).get('page')
 if(page&&/^\d+$/.test(page))dest.searchParams.set('page',page)
 a.dataset.memoFile=u.pathname.split('/').pop()
 a.href=dest.href;a.target='_blank';a.rel='noopener';a.removeAttribute('download')
 }
 if(!match&&!/(?:reader\.html|\.pdf)$/i.test(u.pathname))return
 const label=a.querySelector('.open')||a
 for(const node of label.childNodes)if(node.nodeType===3&&node.data.includes('عرض المذكرة'))
 node.data=node.data.replace(/عرض المذكرة(?: PDF)?/,'عرض وتحميل المذكرة PDF')
 const aria=a.getAttribute('aria-label')
 if(aria?.includes('عرض المذكرة'))a.setAttribute('aria-label',aria.replace('عرض المذكرة','عرض وتحميل المذكرة'))
 }
 const scan=root=>root.querySelectorAll('a[href]').forEach(update)
 scan(document)
 new MutationObserver(rows=>{for(const row of rows)for(const node of row.addedNodes){
 if(node.nodeType===1){if(node.matches('a[href]'))update(node);scan(node)}
 else if(node.nodeType===3&&node.parentElement?.matches('a[href]'))update(node.parentElement)
 }}).observe(document.body,{subtree:true,childList:true})
 document.addEventListener('click',e=>{
 const file=e.target.closest('a[data-memo-file]')?.dataset.memoFile
 if(file)window.dsMeasure?.('pdf',file)
 },true)
})()
