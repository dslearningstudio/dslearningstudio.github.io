from pathlib import Path
import json,html,os
from resources import resources
os.chdir(Path(__file__).parent)
base='https://dslearningstudio.github.io/'
b=json.loads(Path('content.js').read_text().split('books = ')[1])[0]
ls=b['lessons'];units=b['units']
slugs='egyptian-state ancient-egypt medieval-egypt modern-egypt occupation-policies national-resistance july-revolution national-identity french-italian-rule british-spanish-rule egypt-global-role liberation-movements'.split()
urls=['history-'+x+'.html' for x in slugs]
notes=['أركان الدولة والسلطات الثلاث والسيادة وعلاقة النيل بنشأة الحكومة المركزية','مقاومة الهكسوس والغزو الفارسي وانتقال مصر من حكم البطالمة إلى الرومان','العواصم الإسلامية وتعريب الدواوين والتغيرات الاقتصادية من الفتح إلى المماليك','الحملة الفرنسية ومشروع محمد علي والديون في عهد إسماعيل وأسباب التدخل الأوروبي','سياسات نابليون وأدوات الرقابة المالية وأساليب الاحتلال البريطاني في مصر','الحركة الوطنية من احتجاج ١٧٩٥ إلى ثورة عرابي وثورة ١٩١٩ ودستور ١٩٢٣','مقدمات ثورة يوليو ودور الضباط الأحرار والإصلاح الزراعي والجلاء وتأميم القناة','أدوات التبعية الاقتصادية ودور الإعلام والأسرة في حماية الوعي ومواجهة التضليل','المقاومة في الجزائر وليبيا وسوريا وتونس والمغرب وأدوار القيادات الوطنية','النفوذ البريطاني في المشرق العربي ومقاومة الخطابي في الريف المغربي','الدوائر الثلاث وعدم الانحياز وأهمية قناة السويس والقوة الناعمة المصرية','مساندة مصر للجزائر واليمن والعراق ومناهضة الفصل العنصري في جنوب إفريقيا']
ar=lambda n:str(n).translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
E=html.escape
data=json.loads(Path('layout.json').read_text())
allpages=[]
def page(file,title,desc,main,kind='WebPage'):
 url=base+file;name='سهل وبسيط'
 schema={'@context':'https://schema.org','@type':kind,'name':title if file else name,'url':url,'inLanguage':'ar-EG','description':desc,'publisher':{'@type':'Organization','name':'DS Learning Studio','logo':base+'logo.jpg'}}
 if not file:schema['alternateName']='سهل وبسيط | DS Learning Studio'
 if kind=='LearningResource':schema['educationalLevel']='الصف الثاني الثانوي'
 meta=f'''<!doctype html><html lang="ar-EG" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{E(title)} | {name}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{url}"><link rel="icon" href="logo.jpg"><link rel="stylesheet" href="site.css"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{base}cover.png"><meta property="og:site_name" content="{name}"><meta property="og:type" content="website"><script type="application/ld+json">{json.dumps(schema,ensure_ascii=False)}</script></head><body>'''
 crumbs='' if not file else '<div class="crumb"><a href="./">الرئيسية</a>　/　<a href="history.html">التاريخ الوطني</a>　/　تانية ثانوي</div>'
 Path(file or 'index.html').write_text(meta+data['header']+'<main>'+crumbs+main+'</main>'+data['end']+'</body></html>',encoding='utf8')
 allpages.append(url)
downloads=f'''<div class="book"><div class="cover"><img src="cover.png" alt="غلاف مراجعة التاريخ للصف الثاني الثانوي"></div><div><div class="teal">تاريخ • تانية ثانوي بكالوريا</div><h2>خطة الإنقاذ السريع</h2><p class="sub">الترم الأول　•　١٣٨ صفحة　•　PDF مجاني</p><a class="teal" href="history-review.html">خطة الأسبوع وتفاصيل المذكرة ←</a></div><div class="links"><a download class="btn" href="{b['color']}">تحميل ملونة ↓</a><a download class="btn soft" href="{b['print']}">أبيض وأسود ↓</a></div></div>'''
if b['video']:downloads+='<a class="btn" href="'+E(b['video'])+'">شاهد فيديو المراجعة</a>'
def links(u):
 return ''.join(f'<a href="{urls[i]}" class="lesson" data-lesson="{i}"><span>{ar(i+1)}</span>{E(l["title"])}<b>←</b></a>' for i,l in enumerate(ls) if l['unit']==u)
def unit(u):
 return f'<details open><summary>الوحدة {ar(u+1)}　•　{units[u]}</summary>{links(u)}<a class="lesson teal" href="history-quiz-{u+1}.html">فيديو المراجعة والتدريب الشهري واختبار الوحدة {ar(u+1)} ←</a></details>'
catalog='<section id="study"><div class="head"><h2>دروس التاريخ الوطني</h2><a href="history-quiz.html" class="btn">الاختبار الشامل</a></div><p>داخل كل درس فيديو الشرح وأسئلة كتاب الوزارة مع إجابات مقترحة. <a class="teal" href="https://www.youtube.com/playlist?list=PLUyc5d41RmQ8">كل الفيديوهات ↗</a></p><p id="status" class="sub"></p>'+''.join(unit(u) for u in range(3))+'</section>'
page('','مذكرات واختبارات مجانية للبكالوريا المصرية','راجع تاريخ تانية ثانوي بكالوريا للترم الأول مع سهل وبسيط من DS Learning Studio. اقرأ ١٢ درسًا مجانًا وحمّل المذكرة واختبر نفسك مع تفسير الإجابات.',data['hero']+data['library']+downloads+'</div></section>'+catalog,'WebSite')
page('history.html','تاريخ تانية ثانوي بكالوريا الترم الأول | شرح ومراجعة','فهرس دروس التاريخ الوطني للصف الثاني الثانوي من بناء الدولة المصرية إلى حركات التحرر. اختر درسًا أو اختبارًا لكل وحدة مع تصحيح فوري.','<h1>تاريخ تانية ثانوي بكالوريا</h1><p>الفصل الدراسي الأول • افتح الدرس، وراجع البطاقات ثم أجب عن الأسئلة قبل كشف الحل. علامة ✓ تبيّن الدروس التي أكملتها على جهازك.</p><a class="btn" href="history-review.html">خطة المراجعة والتحميل</a>'+catalog,'CollectionPage')
days=['بناء الدولة المصرية ومقاومة الاحتلال القديم','مصر في العصرين الوسيط والحديث','سياسات الاحتلال ومراجعة تواريخ الوحدة الأولى','صمود المصريين وثورة يوليو','الهوية الوطنية ومقاومة الاحتلال الفرنسي والإيطالي','مقاومة الاحتلال البريطاني والإسباني ومرتكزات الدور المصري','دعم حركات التحرر ثم الاختبار الشامل']
plan=''.join(f'<a class="lesson" href="{urls[k]}"><span>{ar(i+1)}</span>{days[i]}<b>←</b></a>' for i,k in enumerate([0,2,4,5,7,9,11]))
page('history-review.html','تحميل مراجعة تاريخ تانية ثانوي بكالوريا PDF | الترم الأول','تحميل مذكرة خطة الإنقاذ السريع في التاريخ الوطني مجانًا، نسخة ملونة ونسخة للطباعة بالأبيض والأسود مع جدول مذاكرة ٧ أيام.','<h1>مراجعة التاريخ في ٧ أيام</h1>'+downloads+resources(15)+'<article><h2>جدول الأسبوع</h2><p>اضغط على اليوم لفتح أول درس فيه. راجع الأحداث بالترتيب ودوّن السبب والنتيجة لكل حدث.</p>'+plan+'</article><a href="history-quiz.html" class="btn">ابدأ الاختبار الشامل</a>','LearningResource')
for i,l in enumerate(ls):
 t=l['title'];u=l['unit']
 body=f'<div class="teal">الوحدة {ar(u+1)}　•　الدرس {ar(i%4+1)}</div><h1>{t}</h1><p>راجع {notes[i]}.</p><div class="row"><a class="btn soft" href="#evaluations">تقييمات الوزارة وحلولها</a><a href="#questions" class="btn">اختبر نفسك</a><a class="btn soft" href="history-review.html">تحميل المذكرة</a></div>'
 video,assessment=resources(i+u).split('<section class="media" id="evaluations">')
 body+=video
 for j,(h,*cards) in enumerate(l['pages']):
  body+=f'<section class="block"><h2>{E(h)}</h2>'
  for c in cards:
   a,v=map(E,c.split('~',1))
   body+=f'<details><summary>{a}</summary><p>{v}</p></details>' if '؟' in a or 'اختبر' in h else f'<h3>{a}</h3><p>{v}</p>'
  body+='</section>'
 body+='<section class="media" id="evaluations">'+assessment
 body+=f'<section id="questions"><h2>اختبر نفسك</h2><p>{l["quiz"][0]}</p><div class="row"><button class="btn" onclick="quiz({i})">اعرض الاختيارات</button><button id="mark" class="btn soft" onclick="toggle({i})" data-id="{i}">أنهيت الدرس ✓</button></div></section>'
 body+='<div class="head">'+(f'<a href="{urls[i-1]}">→ الدرس السابق</a>' if i else '<a href="history.html">الفهرس</a>')+f'<a class="teal" href="history-quiz-{u+1}.html">اختبار الوحدة</a>'+(f'<a href="{urls[i+1]}">الدرس التالي ←</a>' if i<11 else '<a href="history-quiz.html">الاختبار الشامل</a>')+'</div>'
 page(urls[i],t+' | تاريخ تانية ثانوي','شرح ومراجعة '+notes[i]+' مع فيديو وتقييمات الوزارة وإجابات مقترحة لطلاب البكالوريا المصرية، الترم الأول.',body,'LearningResource')
for u in [-1,0,1,2]:
 title='اختبار '+('التاريخ الشامل' if u<0 else 'الوحدة '+ar(u+1)+' • '+units[u])
 topics='الوحدات الثلاث' if u<0 else units[u]
 items=[i for i,l in enumerate(ls) if u<0 or l['unit']==u]
 desc='اختبر نفسك في '+topics+' ضمن مراجعة تاريخ تانية ثانوي بكالوريا، مع تصحيح فوري وتفسير لكل إجابة وروابط للدروس التي تحتاج إلى مراجعة.'
 body=f'<h1>{title}</h1><p>{desc}</p><button class="btn" onclick="quiz(undefined,{u})">ابدأ الآن • {ar(len(items))} سؤالًا</button><article><h2>راجع قبل الحل</h2>'+''.join(f'<a class="lesson" href="{urls[i]}">{ls[i]["title"]} ←</a>' for i in items)+'</article>'
 body=body.replace('<article>',resources(15 if u<0 else 5*u+4)+'<article>')
 page('history-quiz'+('' if u<0 else '-'+str(u+1))+'.html',title+' | تاريخ تانية ثانوي',desc,body,'Quiz')
Path('robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n')
Path('sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+x+'</loc></url>\n' for x in allpages)+'</urlset>')
Path('paths.js').write_text('const paths='+json.dumps(urls))
