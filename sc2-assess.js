'use strict';
document.querySelectorAll('.scbook').forEach(box=>{
 const find=s=>box.querySelector(s),sel=find('select'),q=find('img'),panel=find('.scans'),button=name=>find('[data-act="'+name+'"]');
 const answers=button('answers'),zoom=button('zoom');
 function reveal(open){
  box.classList.toggle('compare',open);
  panel.hidden=!open;
  answers.textContent=open?'إخفاء الحل':'إظهار الحل المقترح';
  answers.setAttribute('aria-expanded',String(open));
  if(!open){panel.replaceChildren();return}
  const ids=sel.selectedOptions[0].dataset.key.split(',');
  const title=document.createElement('strong'),view=document.createElement('div');
  title.textContent='الحل المقترح · ص '+ids.join(' و ');
  view.className='scview';view.dir='ltr';view.tabIndex=0;
  for(const n of ids){
   const img=new Image();img.alt='الإجابة المقترحة ص '+n;
   img.src='sc2-key-'+n.padStart(2,'0')+'.webp';view.append(img)
  }
  panel.replaceChildren(title,view);
 }
 function show(){
  reveal(false);
  q.src='sc2-ass-'+sel.value.padStart(2,'0')+'.webp';
  q.alt='أسئلة الوزارة ص '+sel.value;
  q.parentElement.scrollTo(0,0);
  button('prev').disabled=sel.selectedIndex===0;
  button('next').disabled=sel.selectedIndex===sel.length-1;
 }
 sel.onchange=show;
 button('prev').onclick=()=>{sel.selectedIndex--;show()};
 button('next').onclick=()=>{sel.selectedIndex++;show()};
 answers.onclick=()=>reveal(panel.hidden);
 zoom.onclick=()=>{const on=box.classList.toggle('magnify');zoom.textContent=on?'تصغير':'تكبير';zoom.setAttribute('aria-pressed',String(on))};
 show();
});
