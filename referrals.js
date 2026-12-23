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
