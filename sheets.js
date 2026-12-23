(()=>{
const box=document.querySelector('.sheetbox');
if(!box)return;
const slides=JSON.parse(box.querySelector('script').textContent),photo=box.querySelector('img'),view=box.querySelector('.sheetview'),[zoom,prev,next]=box.querySelectorAll('button'),out=box.querySelector('output');
let current=0;
function size(on){view.classList.toggle('large',on);zoom.textContent=on?'تصغير':'تكبير';zoom.setAttribute('aria-pressed',String(on));view.scrollTo(on&&box.dataset.rtl==='true'?view.scrollWidth:0,0)}
function show(i){
 if(i<0||i>=slides.length)return;
 current=i;
 const [n,src]=slides[i];
 photo.src='data:image/webp;base64,'+src;
 photo.alt=box.dataset.title+' · صفحة '+n;
 prev.disabled=!i;next.disabled=i===slides.length-1;
 out.textContent=(i+1)+' من '+slides.length+' · ص '+n;
 box.querySelector('.strip b').textContent='مراجعة المذكرة · ص '+n;
 size(false);
}
zoom.onclick=photo.onclick=()=>size(!view.classList.contains('large'));
prev.onclick=()=>show(current-1);next.onclick=()=>show(current+1);
show(0);
})();
