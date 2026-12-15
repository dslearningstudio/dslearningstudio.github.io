from pathlib import Path
from html import escape
ids='jQs4qkwpxsw I6ENtPpNMA4 JbeILPYpryk BH_uXhJc7is Z35kJObWHhk f8CqyDNoHeU aeJzY8LrktA OOapd6Ra6hQ WHHoIyw6jbQ gY91iYkM40w qLCr7MnXYQA YuM4plhroi4 snLYNNmT4g0 6U63lnx3ic8 -VC5EfcXLtE vFd0q8xBpws'.split()
pdf='https://egyptianbaccalaureate.blob.core.windows.net/egyptianbaccalaureate/EB-Assessments/EgyptianHistory-Ar-EB-Assessments-1.pdf'
ranges=[(4,12),(13,18),(19,24),(25,29),(30,34),(35,44),(45,49),(50,54),(54,58),(58,60),(61,70),(71,75),(76,80),(80,84),(85,87)]
def resources(k):
 vid=ids[k]
 monthly=k%5==4
 label='المراجعة النهائية' if k==15 else 'مراجعة الوحدة' if monthly else 'شرح الدرس'
 out=f'''<section id="video" class="media"><div class="row"><button class="btn" data-film="{vid}">▶ فيديو {label}</button><a class="teal" href="https://www.youtube.com/watch?v={vid}" target="_blank" rel="noopener">فتح في يوتيوب ↗</a></div></section>'''
 if k==15:return out
 start,end=ranges[k]
 pages={p:'' for p in range(start,end+1)}
 for ln in Path('answers.txt').read_text().splitlines():
  if not ln.strip():continue
  number,rest=ln.split(' ',1)
  p=int(number)
  if p not in pages:continue
  heading,*answers=escape(rest).split('|')
  if p==54 and (k==7)!=("تابع" in heading):continue
  if p==58 and monthly!=('الشهري' in heading):continue
  if p==80 and (k==12)!=('تابع' in heading):continue
  pages[p]+=f'<h3>{heading}</h3>'
  for answer in answers:
   num,_,body=answer.strip().partition(' ')
   assert body,answer
   for prefix in ['الاختيار الأول ','الاختيار الثاني ']:
    if body.startswith(prefix):num+=' • '+prefix;body=body[len(prefix):]
   pages[p]+=f'<details><summary>إجابة {num}</summary><p>{body}</p></details>'
 title='التدريب الشهري' if monthly else 'تقييمات الدرس'
 options=''.join(f'<option value="{p}">صفحة {p}</option>' for p in pages)
 out+=f'''<section class="media" id="evaluations"><div class="teal">كتاب تقييمات الوزارة • الترم الأول</div><h2>{title}</h2>
 <p>اختَر الصفحة وحاول الحل قبل فتح الإجابات. لو الكتاب ما ظهرش، افتحه في نافذة جديدة وانتقل لرقم الصفحة المختارة.</p>
 <div class="row"><select aria-label="صفحة الكتاب">{options}</select><button class="btn" id="showBook">عرض الأسئلة هنا</button><a class="teal" id="bookLink" href="{pdf}#page={start}" target="_blank" rel="noopener">فتح كتاب الوزارة ↗</a></div>
 <div id="reader"></div><p>إجابات مقترحة من DS Learning Studio للمراجعة. لم تصدر عن الوزارة.</p>'''
 for p,s in pages.items():
  assert s,p
  out+=f'<div class="solutions" id="p{p}"><h2>إجابات صفحة {p}</h2>{s}</div>'
 return out+'</section>'
