const AR=Object.fromEntries(`Present|وضع العرض
Ask the shelf|اسأل الرف
1,000 books, two ways of searching them. Type a query and watch the matches step forward.|ألف كتاب وطريقتين للبحث. اكتب سؤالك وشوف الكتب المناسبة وهي بتطلع قدّام.
Load the data, then search.|حمّل البيانات وبعدين ابحث.
Search results|نتايج البحث
Workflow|خطوات الشغل
Data|البيانات
Ranking|الترتيب
Evaluation|التقييم
IR lab|معمل البحث
Try it|جرّب
Conclusions|الخلاصة
Theme|المظهر
Getting semantic search ready…|بنجهّز البحث بالمعنى…
Semantic search ready. Type any query.|البحث بالمعنى جاهز. اكتب أي سؤال.
The model did not load. Refresh the page.|الموديل محمّلش. اعمل refresh للصفحة.
Type a query and watch the shelf light up.|اكتب سؤال وشوف الرف وهو بينوّر.
Run a search to see the real posting lists.|ابحث عشان تشوف قوايم الكتب الحقيقية.
Finding books by words and by meaning|بندوّر على الكتب بالكلمة وبالمعنى
Our Information Retrieval project: a search engine over books.toscrape.com, comparing TF-IDF with semantic search.|مشروعنا في استرجاع المعلومات: محرك بحث على كتب books.toscrape.com، وبنقارن فيه بين TF-IDF والبحث بالمعنى.
books extracted|كتاب جمعناهم
listing pages crawled|صفحة لفّينا عليها
numbers per embedding|رقم بيمثّلوا كل نص
mean nDCG@10, semantic|متوسط nDCG@10 للبحث بالمعنى
From a web page to a ranked list|من صفحة ويب لحد قايمة مترتبة
Watch a query being preprocessed|شوف السؤال بيتجهّز إزاي
Crawl|الزحف
Extract|الاستخراج
Preprocess|التجهيز
Index|الفهرسة
Query|السؤال
Rank|الترتيب
Semantic|بالمعنى
Hybrid|هجين
Follow the “next” link through the catalogue, pausing 1 s between pages. 50 pages give 1,000 book URLs.|بنمشي ورا زرار “next” صفحة صفحة، وبنستنى ثانية بين كل صفحة. من 50 صفحة طلعنا بـ1000 لينك كتاب.
Visit each book page and take title, description, category, price, rating and URL.|بندخل صفحة كل كتاب وناخد العنوان والوصف والتصنيف والسعر والتقييم واللينك.
Join title, description and category. Lowercase, strip punctuation, tokenize, drop stopwords, stem.|بنجمّع العنوان والوصف والتصنيف، ونصغّر الحروف، ونشيل الترقيم والكلمات اللي ملهاش لازمة، ونرجّع كل كلمة لأصلها.
Map each term to the books containing it, with its frequency. Store IDF per term.|لكل كلمة بنسجّل هي في أنهي كتب وكام مرة، وبنحسب لها IDF.
Process the query exactly like the books, then collect books sharing at least one term.|بنجهّز السؤال بنفس طريقة الكتب، وبعدين نجيب أي كتاب فيه كلمة منه على الأقل.
Build TF-IDF vectors and sort candidates by cosine similarity.|بنعمل متجهات TF-IDF ونرتّب الكتب حسب cosine similarity.
Embed the original text, not stems. Normalized vectors make a dot product equal cosine similarity.|بنحوّل النص الأصلي (مش جذور الكلمات) لأرقام، ولأنها normalized فالـ dot product هو نفسه cosine similarity.
What we collected|جمعنا إيه
Largest categories|أكبر التصنيفات
“Default” and “Add a comment” are placeholders, so we blank them before indexing.|“Default” و“Add a comment” مش تصنيفات بجد، فبنشيلهم قبل الفهرسة.
Books per star rating|الكتب حسب عدد النجوم
998 books have a description; 2 do not. There are no duplicate URLs.|998 كتاب ليهم وصف وكتابين لأ، ومفيش ولا لينك متكرر.
Matches stemmed words. A rare word counts for more than a common one.|بيطابق جذور الكلمات، والكلمة النادرة وزنها أكبر من المنتشرة.
all-MiniLM-L6-v2 turns each book and query into 384 numbers, so a book can match without sharing a word.|موديل all-MiniLM-L6-v2 بيحوّل كل كتاب وكل سؤال لـ384 رقم، فممكن كتاب يطلع من غير ولا كلمة مشتركة.
One query, two rankings: “magic”|سؤال واحد وترتيبين: “magic”
Scores printed by our notebook. Compare the order, not the sizes: the two scores are on different scales.|دي الأرقام اللي طلعت في النوتبوك. قارن الترتيب مش حجم الرقم، لأن كل طريقة ليها مقياس.
TF-IDF (58 candidates)|TF-IDF (58 كتاب مرشّح)
Semantic (all 1,000 scored)|بالمعنى (الألف كتاب كلهم اتقيّموا)
Semantic search wins on average|البحث بالمعنى كسب في المتوسط
Average of 5 queries|متوسط 5 أسئلة
Query by query|كل سؤال لوحده
Rewards relevant books placed near the top.|بيكافئ إن الكتب المناسبة تبقى فوق.
Share of the 10 results that are relevant.|نسبة المناسب من الـ10 نتايج.
Share of all relevant books that were found.|لقينا قد إيه من كل الكتب المناسبة.
Balance of precision and recall.|توازن بين precision و recall.
Precision averaged at each relevant hit.|متوسط الدقة عند كل نتيجة مناسبة.
How early the first relevant book appears.|أول كتاب مناسب بيظهر بدري قد إيه.
Watch retrieval happen|شوف الاسترجاع وهو بيحصل
The journey of a query|رحلة السؤال
Play the journey|شغّل الرحلة
Tokens|الكلمات
Inverted index|الفهرس المعكوس
Candidates|المرشّحين
Top 10|أحسن 10
Press play to follow the query.|دوس تشغيل وتابع السؤال.
Each square is one book. Positions are only illustrative until the data is loaded.|كل مربع كتاب. أماكنهم للتوضيح بس لحد ما تحمّل البيانات.
Inside the inverted index|جوه الفهرس المعكوس
Load the data and run a search to see the real posting lists.|حمّل البيانات وابحث عشان تشوف قوايم الكتب الحقيقية.
Cosine similarity as an angle|التشابه على شكل زاوية
A smaller angle means a closer match.|كل ما الزاوية تصغر، التشابه يبقى أكبر.
Ranking the results|ترتيب النتايج
Rank by score|رتّب حسب الدرجة
Try our search engine|جرّب محرك البحث بتاعنا
Load the project data.|حمّل بيانات المشروع.
Choose|اختار
, plus|، ومعاه
to enable semantic and hybrid search.|عشان تشغّل البحث بالمعنى والهجين.
No data loaded yet.|لسه مفيش بيانات.
TF-IDF weight in hybrid|وزن TF-IDF في الهجين
Search|ابحث
View book|افتح الكتاب
No matching books. Try other words.|ملقيناش حاجة. جرّب كلمات تانية.
Load extracted_books.csv above first.|حمّل extracted_books.csv من فوق الأول.
Choose extracted_books.csv too.|اختار extracted_books.csv كمان.
Downloading the MiniLM model (first time only, needs internet)…|بننزّل موديل MiniLM (أول مرة بس ومحتاج نت)…
What we learned|اتعلمنا إيه
Meaning helps|المعنى بيفرق
Semantic search leads all six averaged metrics, most clearly on “love story” and “world war”.|البحث بالمعنى متقدّم في المقاييس الستة، وباين أكتر في “love story” و“world war”.
Words still matter|الكلمة لسه مهمة
On “space adventure”, TF-IDF reaches P@10 0.7 against 0.4.|في “space adventure”، الـTF-IDF جاب P@10 = 0.7 قصاد 0.4.
Limits|حدود الشغل
Only 5 queries, with relevance judged by us from displayed titles and descriptions. Unjudged books count as irrelevant.|5 أسئلة بس، وإحنا اللي حكمنا على النتايج من العنوان والوصف. وأي كتاب محكمناش عليه اتحسب مش مناسب.
Next steps|الخطوات الجاية
Judge more queries, evaluate the hybrid method, and try BM25.|نقيّم أسئلة أكتر، ونقيّم الهجين، ونجرّب BM25.`.split('\n').map(l=>l.split('|')));
const RX=[[/^(magic|love story|cooking recipes|world war|space adventure), (TF-IDF|Semantic)$/,(m,q,k)=>`${q}، ${k=='Semantic'?'بالمعنى':k}`],
[/^(\d+) books scored in (\d+) ms\. Query tokens:/,'$1 كتاب اتقيّموا في $2 مللي ثانية. كلمات السؤال:'],
[/^(\d+) books indexed, (\d+) unique terms\./,'فهرسنا $1 كتاب و$2 كلمة مختلفة.'],[/Semantic search ready\./,'البحث بالمعنى جاهز.'],[/Add doc_embeddings\.npy for semantic search\./,'ضيف doc_embeddings.npy للبحث بالمعنى.'],
[/^Notebook check, “magic”: (\d+) candidates, top score ([\d.]+)\./,'مراجعة مع النوتبوك لكلمة “magic”: $1 مرشّح وأعلى درجة $2.'],[/Matches the notebook/,'مطابق للنوتبوك'],[/Differs from the notebook/,'مختلف عن النوتبوك'],
[/^Search failed: (.*)\. Semantic.*$/,'البحث فشل: $1. البحث بالمعنى محتاج نت، لكن TF-IDF لأ.'],[/^Could not load:/,'التحميل فشل:'],[/, score$/,'، الدرجة']];
let ar=false;
function tr(root){const w=document.createTreeWalker(root,4);let n=root.nodeType==3?root:w.nextNode();for(;n;n=w.nextNode()){
if(n.parentElement?.closest('script,style,pre,#lg,.res h3,.cover,mark'))continue;n._en??=n.nodeValue;const k=n._en.trim();let v=n._en;
if(ar&&k){if(Object.hasOwn(AR,k))v=v.replace(k,()=>AR[k]);else for(const[r,s]of RX)v=v.replace(r,s)}if(n.nodeValue!==v)n.nodeValue=v}}
new MutationObserver(a=>a.forEach(m=>m.addedNodes.forEach(tr))).observe(document.body,{childList:true,subtree:true});
$('#lg').onclick=()=>{ar=!ar;R.lang=ar?'ar-EG':'en';R.dir=ar?'rtl':'ltr';$('#lg').textContent=ar?'English':'عربي';tr(document.body);
$('#q').placeholder=ar?'جرّب magic أو love story ودوس Enter (البيانات بالإنجليزي)':'Try magic, love story or world war, then press Enter';say()};

const COL=['#23466E','#1F5C47','#8E2F1F','#6E4A1E','#5A2440'],cv=$('#map'),map=cv.getContext('2d');let stage=-1,timer,cur={q:'magic',t:['magic'],c:null,top:null,n:58,total:1000};
function paint(){}
const TXT=[['The query is “Q”.','السؤال هو “Q”.'],['After preprocessing: T','بعد التجهيز: T'],['Look up each token in the index.','بندوّر على كل كلمة في الفهرس.'],['N books contain at least one token.','N كتاب فيهم كلمة منهم على الأقل.'],['Cosine similarity picks the best 10.','الـcosine similarity بيختار أحسن 10.']];
function say(){if(stage>=0)$('#say').textContent=TXT[stage][ar?1:0].replace('Q',()=>cur.q).replace('T',()=>cur.t.join(', ')).replace('N',cur.n)}
function showStage(i){stage=i;[...$('#fl').children].forEach((d,j)=>d.classList.toggle('on',j==i));say();paint()}
function play(){clearInterval(timer);let i=0;showStage(0);timer=setInterval(()=>{showStage(++i);if(i==4)clearInterval(timer)},1400)}
$('#play').onclick=play;paint();
/* the shelf: one spine per book; candidates lift, the top 10 lift furthest */
const lift=[];let hit=new Set,first=new Set,over=-1;
function peek(){const top=best(last).map(x=>x[0]);hit=new Set(mode=='TF-IDF'?cur.c:top);first=new Set(top);const i=top[0];$('#peek').textContent=i==null?'No matching books. Try other words.':'“'+books[i].Title+'”'}
const slug=window.URLS||[],name=i=>books[i]?.Title||(slug[i]||'').replace(/_\d+$/,'').replace(/-/g,' ').replace(/^./,c=>c.toUpperCase()),link=i=>books[i]?.URL||(slug[i]?'https://books.toscrape.com/catalogue/'+slug[i]+'/index.html':'');
const LEATHER=['#8E2F1F','#1F5C47','#23466E','#8a5a22','#5A2440','#c9b07a','#3f5a2a'];
(function shelf(t){const vb=cv.getBoundingClientRect();if(vb.bottom<0||vb.top>innerHeight)return requestAnimationFrame(shelf);map.clearRect(0,0,1000,300);const n=books.length||slug.length||1000,per=Math.ceil(n/4);
for(let i=0;i<n;i++){const goal=first.has(i)?20:hit.has(i)?10:0;lift[i]=(lift[i]||0)+(goal-(lift[i]||0))*(calm?1:.08);
const x=i%per*1000/per,base=(i/per|0)*74+66,ht=36+(i*37%17),wd=1000/per-.6,enter=calm?1:Math.min(1,Math.max(0,(t-2400-i%per*5)/500)),wave=calm||hit.size?0:Math.max(0,Math.sin(t/500-i%per/14))**8*7,y=base-ht-lift[i]-wave-(i==over?9:0)-(1-enter)*90;
map.globalAlpha=enter*(hit.size&&!hit.has(i)?.3:1);map.shadowColor='#FFD36B';map.shadowBlur=first.has(i)?14:0;map.fillStyle=first.has(i)?'#FFD36B':LEATHER[i*5%7];map.fillRect(x,y,first.has(i)?wd+3:wd,ht);map.shadowBlur=0;map.fillStyle='#F5D98Baa';map.fillRect(x,y+6,wd,2);map.fillRect(x,y+ht-9,wd,2)}
map.globalAlpha=1;for(let k=0;k<4;k++){map.fillStyle='#8a5a2b';map.fillRect(0,k*74+66,1000,6);map.fillStyle='#4a2a12';map.fillRect(0,k*74+72,1000,2)}requestAnimationFrame(shelf)})(0);
const at=e=>{const b=cv.getBoundingClientRect(),n=books.length||slug.length,per=Math.ceil(n/4),i=((e.clientY-b.y)/b.height*300/74|0)*per+((e.clientX-b.x)/b.width*per|0);return i<n?i:-1};
cv.onpointermove=e=>{over=at(e);if(over>=0)$('#peek').textContent=name(over)};cv.onpointerleave=()=>over=-1;
cv.onclick=e=>{const u=link(at(e));if(/^https?:/.test(u))open(u,'_blank','noopener')};
if(!calm)for(let i=0;i<14;i++){const p=document.createElement('i');p.className='pg';p.style.cssText=`left:${i*7.3}%;animation-duration:${11+i*5%9}s;animation-delay:-${i*3%11}s`;$('.hero').prepend(p)}
new MutationObserver(()=>calm||$('#sp').parentElement.parentElement.animate([{transform:'perspective(1200px) rotateY(-55deg)',opacity:.2},{transform:'none',opacity:1}],{duration:600,easing:'ease-out'})).observe($('#sp'),{childList:true});
/* presentation mode: arrow keys move one screen at a time */
const slides=[...document.querySelectorAll('header,.stats,section,.ban')];
$('#dk').onclick=()=>{const on=document.body.classList.toggle('deck');on?R.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen()};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)document.body.classList.remove('deck')});
addEventListener('keydown',e=>{if(!document.body.classList.contains('deck'))return;if(e.key=='Escape')return $('#dk').click();if(e.target.tagName=='INPUT')return;
const d=['PageDown','ArrowDown',ar?'ArrowLeft':'ArrowRight'].includes(e.key)?1:['PageUp','ArrowUp',ar?'ArrowRight':'ArrowLeft'].includes(e.key)?-1:0;if(!d)return;e.preventDefault();
const R_=slides.map(s=>s.getBoundingClientRect()),step=innerHeight*.8,c=R_.find(r=>r.top<=5&&r.bottom>5);
let to=d>0?R_.map(r=>r.top).find(v=>v>5):R_.map(r=>r.top).filter(v=>v<-5).pop();
if(c&&d>0&&c.bottom>innerHeight+5)to=Math.min(step,c.bottom-innerHeight);else if(c&&d<0&&c.top<-5&&-c.top<step*1.5)to=c.top;else if(d<0&&to!=null&&-to>step*1.5)to=-step;
if(to!=null)scrollBy({top:to,behavior:'smooth'})});
new MutationObserver(()=>{const q=$('#out').dataset.q||'',t=tokens(q);if(!books.length)return;
if(!$('#out').children.length){hit=new Set;first=new Set;$('#post').innerHTML='';$('#peek').textContent='No matching books. Try other words.';return}const s=tfidf(q);
/* the lab always traces the TF-IDF path */
cur={q,t,c:[...s.keys()],top:best(s).map(x=>x[0]),n:s.size,total:books.length};$('#lq').textContent=q;peek();play();
$('#hint').hidden=true;$('#post').innerHTML=[...new Set(t)].map((w,j)=>{const p=[...(index.get(w)||[])];return`<p><b class="chip">${esc(w)}</b> df ${p.length}${p.length?', idf '+idf.get(w).toFixed(3):''} → ${p.slice(0,24).map(([i,f],k)=>`<span class="chip" style="animation-delay:${k*.05}s;border-color:${COL[j%5]}" title="${esc(books[i].Title)}">#${esc(books[i].Book_ID)} ×${f}</span>`).join('')}${p.length>24?' …':''}</p>`}).join('')}).observe($('#out'),{childList:true});
$('#go').onclick=searchAndShow;document.querySelectorAll('.ex').forEach(b=>b.onclick=()=>{$('#q').value=b.textContent;searchAndShow()});

const top5=[['A Gathering of Shadows',.2087],['Golden',.18],['The Name of the Wind',.1714],['Soul Reader',.1712],['Red: Red Riding Hood',.1493],['Myriad',.1469],['Big Magic',.1463],['Suzie Snowflake',.1459],['Midnight Riot',.1299],['Demigods & Magicians',.116]];
const angle=n=>{const[t,s]=top5.find(x=>x[0]==n),d=Math.acos(s)*180/Math.PI;$('#dv').style.transform=`rotate(${-d}deg)`;$('#ang').textContent=`cos θ = ${s}, θ = ${d.toFixed(1)}°`};
const names=[0,4,9].map(i=>top5[i][0]);tabs($('#cb'),names,names[0],angle);angle(names[0]);
const abc=top5.map(x=>x[0]).sort();$('#race').innerHTML=top5.map(([n,s],i)=>`<div class="bar" style="top:${abc.indexOf(n)*34}px"><span dir="ltr">${esc(n)}</span><div><i style="width:${s/.2087*100}%;background:${COL[i%5]}"></i></div><b>${s}</b></div>`).join('');
let sorted=false;$('#rk').onclick=()=>{sorted=!sorted;[...$('#race').children].forEach((e,i)=>e.style.top=(sorted?i:abc.indexOf(top5[i][0]))*34+'px')};
new IntersectionObserver((a,o)=>{if(a[0].isIntersecting){play();$('#rk').click();o.disconnect()}},{threshold:.4}).observe($('#fl'));
