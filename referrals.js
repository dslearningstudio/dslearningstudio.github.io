(()=>{
 if(navigator.globalPrivacyControl||navigator.doNotTrack==='1'||window.top!==window)return;
 const from=(new URLSearchParams(location.search).get('utm_source')||'').toLowerCase();
 const ref=document.referrer?new URL(document.referrer).hostname:'';
 if(ref===location.hostname)return;
 const sources={'chatgpt.com':'ChatGPT','chat.openai.com':'ChatGPT','perplexity.ai':'Perplexity','gemini.google.com':'Gemini','copilot.microsoft.com':'Copilot','bing.com':'Bing','google.com':'Google','google.com.eg':'Google','youtube.com':'YouTube','youtu.be':'YouTube','facebook.com':'Facebook'};
 const src=sources[Object.keys(sources).find(k=>from===k||ref===k||ref.endsWith('.'+k))];
 if(!src)return;
 const page=location.pathname.split('/').pop()||'index.html';
 fetch('https://ds-ai-tutor.sahlwebaseet-edu.workers.dev/referral',{method:'POST',body:JSON.stringify([src,page]),credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{});
})();
