
// Professional mathematical typesetting (MathJax / TeX).
const formulaTeX={
'm × n/12 = mn/12':String.raw`m\times\frac{n}{12}=\frac{mn}{12}`,
'y = px / 100':String.raw`y=\frac{px}{100}`,
'y = mx + b':String.raw`y=mx+b`,
'y = mx + b   ·   y = 2 − x':String.raw`\begin{aligned}y&=mx+b\\y&=2-x\end{aligned}`,
'y = a(x − h)²':String.raw`y=a(x-h)^2`,
'y = a·abs(x − h)':String.raw`y=a\left|x-h\right|`,
'y = a√(x − h)':String.raw`y=a\sqrt{x-h}`,
'y = a/(x − h)':String.raw`y=\frac{a}{x-h}`,
'y = c · aˣ':String.raw`y=ca^x`,
'y = logₐ(x) + b':String.raw`y=\log_a(x)+b`,
'y = A sin(kx)':String.raw`y=A\sin(kx)`,
'y = A cos(kx)':String.raw`y=A\cos(kx)`,
'y = a tan(kx)':String.raw`y=a\tan(kx)`,
'c = √(a² + b²)':String.raw`c=\sqrt{a^2+b^2}`,
'(x − h)² + y² = r²':String.raw`(x-h)^2+y^2=r^2`,
'x²/a² + y²/b² = 1':String.raw`\frac{x^2}{a^2}+\frac{y^2}{b^2}=1`,
'aₙ = a₁ + (n − 1)d':String.raw`a_n=a_1+(n-1)d`,
'aₙ = a₁ qⁿ⁻¹':String.raw`a_n=a_1q^{n-1}`,
'f(x) = (x² − a²)/(x − a)':String.raw`f(x)=\frac{x^2-a^2}{x-a}`,
'f(x) = ax²,   f′(t) = 2at':String.raw`f(x)=ax^2,\qquad f^{\prime}(t)=2at`,
'∫₀ᵇ ax² dx = ab³/3':String.raw`\int_0^b ax^2\,dx=\frac{ab^3}{3}`,
'r(x) = ax,   V = πa²b³/3':String.raw`r(x)=ax,\qquad V=\frac{\pi a^2b^3}{3}`,
'P(t) = K / (1 + 9e⁻ʳᵗ)':String.raw`P(t)=\frac{K}{1+9e^{-rt}}`,
'Sₙ = a(1 − qⁿ)/(1 − q)':String.raw`S_n=\frac{a(1-q^n)}{1-q}`,
'r = a cos(kθ)':String.raw`r=a\cos(k\theta)`,
'(x, y, z) = (r cos t, r sin t, ht/(2π))':String.raw`(x,y,z)=\left(r\cos t,r\sin t,\frac{ht}{2\pi}\right)`,
'u · v = |u| |v| cos θ':String.raw`\mathbf{u}\cdot\mathbf{v}=\left|\mathbf{u}\right|\left|\mathbf{v}\right|\cos\theta`,
'z = a(x² + y²)':String.raw`z=a(x^2+y^2)`,
'z = a(x² − y²)':String.raw`z=a(x^2-y^2)`,
'z = x² + xy,   ∂z/∂x = 2x + y':String.raw`z=x^2+xy,\qquad\frac{\partial z}{\partial x}=2x+y`,
'r = cos(kθ)':String.raw`r=\cos(k\theta)`,
'x + iy = (1−r) exp(it) + d exp(−iqt)':String.raw`x+iy=(1-r)e^{it}+de^{-iqt}`,
'x = sin(at + δ), y = sin(bt)':String.raw`x=\sin(at+\delta),\qquad y=\sin(bt)`,
'r = exp(cos t) − 2cos(kt) + sin⁵(t/12)':String.raw`r=e^{\cos t}-2\cos(kt)+\sin^5\left(\frac{t}{12}\right)`,
'θ = nα,  r = √(n/N)':String.raw`\theta=n\alpha,\qquad r=\sqrt{\frac{n}{N}}`,
'y = A(x) sin(fx + φ) + c':String.raw`y=A(x)\sin(fx+\phi)+c`,
'ρ = 2 + cos(qt),  z = sin(qt)':String.raw`\rho=2+\cos(qt),\qquad z=\sin(qt)`,
'ρ = 1 + u cos(kt/2), z = u sin(kt/2)':String.raw`\rho=1+u\cos\left(\frac{kt}{2}\right),\quad z=u\sin\left(\frac{kt}{2}\right)`,
'z = A cos(2πfr)':String.raw`z=A\cos(2\pi fr)`
};
function math(s){const raw=String(s??'');const tex=formulaTeX[raw];return tex?'\\('+tex+'\\)':raw}
function typesetMath(root=document){if(window.MathJax?.typesetPromise){window.MathJax.typesetClear?.([root]);window.MathJax.typesetPromise([root]).catch(()=>{});}}

'use strict'
const $=id=>document.getElementById(id)
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+paths[k]+'</svg>'
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('artmetry2.'+key))??fallback}catch{return fallback}}
const write=(k,v)=>{try{localStorage.setItem('artmetry2.'+k,JSON.stringify(v))}catch{}}
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let lang=read('lang','en'),dark=read('dark',false),done=read('done',[]),saved=read('saved',[]),historyList=read('recent',[])
const tr=s=>{const p=s.split('|');return lang==='uz'&&p.length>1?p.slice(1).join('|'):p[0]}
const nameArt=i=>lang==='uz'?artworks[i][0]:models[i][0]
const artLabel=(i,index)=>lang==='uz'?artworks[i][index]:models[i][index+1][0]
const findLesson=id=>lessons.find(l=>l.id===id)
const channels=['school','higher','art'],titles=['School Math|Maktab matematikasi','Higher Math|Oliy matematika','Math Art|Math Art'],symbols=['BookOpen','GraduationCap','Shapes']
const counts=channels.map((k,i)=>i===2?models.length:lessons.filter(l=>l.course===k).length)
const courseName=k=>tr(titles[channels.indexOf(k)])
const courseSub=k=>k==='art'?counts[2]+' '+tr('artworks|ta namuna'):counts[channels.indexOf(k)]+' '+tr('lessons|ta dars')
const groupName=l=>tr(subjects[l.group])
const allItems=()=>[...lessons.map(l=>[l.id,tr(l.name),groupName(l),l.name+' '+subjects[l.group]+' '+l.eq]),...models.map((m,i)=>['art-'+i,nameArt(i),'Math Art',m[0]+' '+artworks[i][0]])]
const button=(k,key,title,cls='icon')=>'<button type="button" data-action="'+key+'" class="'+cls+'" title="'+tr(title)+'" aria-label="'+tr(title)+'">'+icon(k)+'</button>'
const link=(id,t)=>'<a class="link" href="#'+id+'">'+tr(t)+icon('ArrowRight')+'</a>'
const act=(id,t,k,cls='btn')=>'<button type="button" class="'+cls+'" data-action="'+id+'">'+(k?icon(k):'')+tr(t)+'</button>'
const boxIcon=k=>'<div class="key">'+icon(k)+'</div>'
const section=(k,t,x='')=>'<div class="sectionhead"><div class="row">'+boxIcon(k)+'<h2>'+tr(t)+'</h2></div>'+x+'</div>'
const tab=(key,val,content,title='')=>'<button data-action="'+key+'" aria-pressed="'+!!val+'" class="'+(val?'active':'')+'" '+(title?'title="'+tr(title)+'" aria-label="'+tr(title)+'"':'')+'>'+content+'</button>'
const tabs=dim=>'<div class="tabs">'+[2,3].map(i=>tab('view:'+i,dim===i,i+'D')).join('')+'</div>'
const forms=['sin','quad','line','cos','abs','exp','log','saddle','derivative','integral','helix']
let route='',filter='',art=defaultArt(0),v={},artIndex=0,playing=false,drag=null,toastId,returnHash='',pendingDNA=null
const homeLesson=()=>findLesson(v.id)
const choose=(l,dim=2)=>({id:l.id,a:l.A[3],b:l.B[3],dim,angle:-.56,elev:.48,zoom:1,pointer:null})
function notify(s){$('toast').textContent=tr(s);clearTimeout(toastId);toastId=setTimeout(()=>$('toast').textContent='',2700)}
function isArt(){return route.startsWith('art-')}
function tracked(k){return saved.includes(k)}
function navitem(id,k,label,active=false,count){
 return '<a href="#'+id+'" class="navlink '+(active?'active':'')+'">'+icon(k)+tr(label)+(count==null?'':'<span>'+count+'</span>')+'</a>'
}
function logo(){
 return '<svg viewBox="-25 -25 50 50">'+Array.from({length:7},(_,j)=>'<ellipse rx="9" ry="22" transform="rotate('+j*180/7+')"/>').join('')+'</svg>'
}
function nav(){
 const course=findLesson(route)?.course||(isArt()?'art':route)
 $('side').innerHTML='<div class="row split"><a href="#home" class="brand">'+logo()+'Artmetry</a>'+button('X','menu','Close|Yopish','mobile')+'</div>'+
 navitem('home','House','Dashboard|Bosh sahifa',route==='home')+
 '<div class="eyebrow">'+tr('Explore|Bo‘limlar')+'</div>'+
 channels.map((t,i)=>navitem(t,symbols[i],titles[i],course===t)).join('')+
 '<div class="eyebrow">'+tr('My space|Shaxsiy bo‘lim')+'</div>'+
 navitem('saved','Bookmark','Saved|Saqlangan',route==='saved',saved.length)+
 navitem('progress','ChartNoAxesCombined','Progress|Natijalar',route==='progress')+
 navitem('books','Library','Textbooks|Darsliklar',route==='books')+
 '<div class="spacer"></div><a class="sidecard" href="#'+(historyList[0]||'quad')+'">'+icon('Orbit')+
 '<b>'+tr(historyList.length?'Continue learning|Davom eting':'Try an experiment|Tajriba qiling')+'</b><p>'+tr(findLesson(historyList[0]||'quad').name)+'</p><div class="row">'+tr('Open lesson|Darsga o‘tish')+icon('ArrowUpRight')+'</div></a>'+
 '<button class="navlink" data-action="help">'+icon('CircleHelp')+tr('How to use|Qo‘llanma')+'</button>'
}
function header(){
 document.documentElement.classList.toggle('dark',dark);document.documentElement.lang=lang
 nav()
 $('header').innerHTML=button('Menu','menu','Menu|Menyu','mobile icon')+
 '<div class="find">'+icon('Search')+'<input type="search" aria-label="'+tr('Search topics|Mavzularni qidirish')+'" autocomplete="off" id="search" placeholder="'+tr(innerWidth<650?'Search…|Qidirish…':'Search topics, formulas, art…|Mavzu, formula va shakllarni izlang…')+'"><kbd>/</kbd><div id="results" hidden></div></div>'+
 '<div class="row toptools"><div class="switch">'+tab('lang:en',lang==='en','EN','English')+tab('lang:uz',lang==='uz','UZ','O‘zbekcha')+'</div><div class="switch">'+tab('light',!dark,icon('Sun'),'Light mode|Yorug‘ rejim')+tab('dark',dark,icon('Moon'),'Dark mode|Qorong‘i rejim')+'</div></div>'
 $('foot').innerHTML='<b>Artmetry</b><a href="#books">'+tr('Textbooks & credits|Darsliklar va manbalar')+' ↗</a>'
 $('search').oninput=search
 $('search').onkeydown=e=>{if(e.key==='Enter')$('results').querySelector('a')?.click()}
}
function search(){
 const norm=s=>s.toLowerCase().replace(/[’‘'ʻʼ\s]/g,'').replaceAll('²','2').replaceAll('³','3').replaceAll('^','').replaceAll('−','-')
 const q=norm($('search').value),el=$('results')
 const found=allItems().filter(x=>norm(x.join(' ')).includes(q))
 el.hidden=!q
 el.innerHTML=found.map(([id,title,sub])=>'<a class="menuitem" href="#'+id+'">'+icon(id.startsWith('art-')?'Shapes':'SquareFunction')+title+'<small>'+sub+'</small></a>').join('')||'<p class="menuitem">'+tr('No matches. Try “sin”.|Topilmadi. “sin” ni sinang.')+'</p>'
}
function intro(name,desc='',actions='',back=''){
 return (back?'<a class="back" href="#'+back+'">'+icon('ArrowLeft')+courseName(back)+'</a>':'')+
 '<div class="row split intro"><div><h1>'+name+'</h1>'+(desc?'<p>'+desc+'</p>':'')+'</div><div class="row tools wrap">'+actions+'</div></div>'
}
function range(id,label,data,n){
 const [,lo,hi,,step=1]=data
 return '<label><span class="row split"><span>'+label+'</span><output id="out-'+id+'">'+fmt(n)+'</output></span><input aria-label="'+label+'" data-control="'+id+'" type="range" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+n+'" style="--pct:'+((n-lo)/(hi-lo)*100)+'%"></label>'
}
function sliders(l){return range('a',tr(l.A[0]),l.A,v.a)+range('b',tr(l.B[0]),l.B,v.b)}
function stats(){
 let sch=lessons.filter(l=>l.course==='school'&&done.includes(l.id)).length,hi=done.length-sch,n=lessons.length
 let style='--fill:conic-gradient(var(--a) '+sch/n*360+'deg,var(--c) 0 '+done.length/n*360+'deg,var(--line) 0)'
 return '<div class="stats row"><div class="donut" style="'+style+'"><b>'+Math.round(100*done.length/n)+'%</b></div><div class="legend">'+
 [[tr(titles[0]),sch,'a'],[tr(titles[1]),hi,'c'],[tr('Remaining|Qolgan'),n-done.length,'muted']].map(([key,x,col])=>'<div class="row"><i style="background:var(--'+col+')"></i>'+key+'<b style="margin-left:auto">'+x+'</b></div>').join('')+'</div></div>'
}
function recent(id){
 const l=findLesson(id)
 return '<a class="recent" href="#'+id+'">'+boxIcon(done.includes(id)?'CircleCheck':trig(l)?'Waves':l.course==='school'?'ChartSpline':'Sigma')+
 '<div><b>'+tr(l.name)+'</b><small>'+groupName(l)+'</small></div>'+icon('ChevronRight')+'</a>'
}
function home(){
 const l=homeLesson()
 return intro(tr('Explore mathematics|Matematikani o‘rganing'),tr('Choose a topic, change a parameter and see what follows.|Mavzuni tanlang, parametrni o‘zgartiring va natijani kuzating.'),
 '<span class="tag">'+icon('BookOpenCheck')+done.length+' / '+lessons.length+' '+tr('lessons complete|dars tugallandi')+'</span>')+
 '<div class="tracks">'+channels.map((k,i)=>'<a class="panel track" href="#'+k+'"><canvas data-track="'+i+'"></canvas>'+boxIcon(symbols[i])+'<div><h2>'+tr(titles[i])+'</h2><div class="meta">'+courseSub(k)+' &nbsp; ↗</div></div></a>').join('')+'</div>'+
 '<div class="dashboard"><section class="panel">'+section('ChartSpline','Graph explorer|Grafik laboratoriyasi',tabs(v.dim))+
 '<div class="row split wrap" style="margin-top:8px"><div class="formula">'+math(l.eq)+'</div><select id="pick" aria-label="'+tr('Graph type|Grafik turi')+'">'+forms.map(id=>'<option '+(id===l.id?'selected ':'')+'value="'+id+'">'+tr(findLesson(id).name)+'</option>').join('')+'</select></div>'+
 '<div class="showcase">'+plotCanvas(l)+'</div><div class="homecontrols">'+sliders(l)+'<a class="btn primary" href="#'+l.id+'">'+tr('Open lesson|Darsga o‘tish')+icon('ArrowUpRight')+'</a></div></section>'+
 '<section class="panel bannerart">'+section('Aperture','Art spotlight|Matematik san’at','<div class="row gap">'+button('ChevronLeft','prevArt','Previous|Oldingi')+button('ChevronRight','nextArt','Next|Keyingi')+'</div>')+
 '<div class="showcase"><canvas id="spot"></canvas></div><div class="row split wrap"><div><h2>'+nameArt(artIndex)+'</h2><p class="formula" style="font-size:16px;margin-top:3px">'+math(models[artIndex][1])+'</p></div>'+
 '<a class="btn" href="#art-'+artIndex+'">'+icon('SlidersHorizontal')+tr('Remix|Sozlash')+'</a></div></section></div>'+
 '<div class="bottomGrid"><section class="panel">'+section('BookOpen',historyList.length?'Recently opened|Oxirgi darslar':'Start here|Boshlang',link('school','All topics|Mavzular'))+
 (historyList.length?historyList.slice(0,3):['line','triangle','derivative']).map(recent).join('')+'</section><section class="panel">'+section('ChartPie','Learning progress|O‘zlashtirish',link('progress','Details|Batafsil'))+stats()+
 '<p class="muted">'+tr('Answer the check question to finish a lesson.|Darsni yakunlash uchun nazorat savoliga to‘g‘ri javob bering.')+'</p></section></div>'
}
function card(id){
 const l=findLesson(id),i=+id.split('-')[1]
 return '<a class="panel topic" href="#'+id+'"><div class="row split"><span class="eyebrow">'+(l?groupName(l):i>=6?'3D · Math Art':'2D · Math Art')+'</span>'+
 '<span class="badge">'+(done.includes(id)?icon('CircleCheck'):tracked(id)?icon('Bookmark'):icon('ArrowUpRight'))+'</span></div><div class="thumb"><canvas data-type="'+id+'"></canvas></div><h2>'+(l?tr(l.name):nameArt(i))+'</h2><p class="formula">'+math(l?l.eq:models[i][1])+'</p></a>'
}
function catalog(){
 const artPage=route==='art'
 let pool=lessons.filter(l=>l.course===route),ids=artPage?models.map((_,i)=>'art-'+i):pool.filter(l=>!filter||filter===l.group).map(l=>l.id)
 let items=['',...new Set(pool.map(l=>l.group))]
 return intro(courseName(route),tr(artPage?'Choose a pattern to remix, rotate and export.|Shakl tanlang, o‘zgartiring, aylantiring va saqlang.':'Open a lesson to compare 2D and 3D, then test your understanding.|2D va 3D ko‘rinishlarni solishtiring, so‘ng bilimingizni sinang.'),
 artPage?act('dna','Art DNA','Dna')+act('surprise','Surprise me|Tasodifiy','Shuffle','btn primary'):'')+
 (artPage?'':'<div class="row wrap gap">'+items.map(k=>act('filter:'+k,(k?tr(subjects[k]):tr('All topics|Hamma mavzular'))+' · '+pool.filter(l=>!k||k===l.group).length,null,'tag '+(k===filter?'active':''))).join('')+'</div>')+
 '<div class="cards">'+ids.map(card).join('')+'</div>'
}
function plotCanvas(l){
 return '<canvas tabindex="0" id="plot" class="'+(v.dim===3?'move':'')+'" aria-label="'+tr(l.name)+' '+v.dim+'D"></canvas>'
}
function controls(withPlay=false){
 return '<div class="float">'+(withPlay?button(playing?'Pause':'Play','play',playing?'Pause|Pauza':'Play|Harakat'):'')+
 (v.id==='fraction'&&v.dim===2&&!withPlay?'':button('Minus','minus','Zoom out|Kichraytirish')+button('Plus','plus','Zoom in|Kattalashtirish'))+button('Expand','expand','Expand or restore|Kengaytirish yoki qaytarish')+'</div>'
}
function saveBtn(){return button(tracked(route)?'BookMarked':'Bookmark','save',tracked(route)?'Remove from saved|Saqlanganlardan olib tashlash':'Save to bookmarks|Saqlash')}
function source(l){
 return '<a class="link" target="_blank" rel="noopener noreferrer" href="'+bookURL(l.book,l.section)+'">'+books[l.book][0]+' · §'+l.section+icon('ExternalLink')+'</a>'
}
function axisHelp(l){
 if(v.dim===2)return tr(l.fn&&!seq(l)?'Move over the curve to inspect coordinates.|Koordinatalarni ko‘rish uchun grafik ustida harakatlaning.':'Change a control to redraw the diagram.|Chizmani yangilash uchun parametrni o‘zgartiring.')
 return tr('Drag to rotate. |Aylantirish uchun suring. ')+(l.depth?tr(l.depth):tr('Depth varies the first control. The highlighted curve is your 2D graph at the selected value.|Chuqurlik birinchi parametrga bog‘liq. Ajratilgan chiziq tanlangan qiymatdagi 2D grafikdir.'))
}
function formulaNote(l){
 const [eq,why]=rules[l.id]
 return '<details class="rule" open><summary>'+tr('Key formula and meaning|Muhim formula va uning ma’nosi')+'</summary><p class="formula">'+math(eq)+'</p><p>'+esc(tr(why))+'</p></details>'
}
function unitWidget(l){
 if(!trig(l)||v.dim!==2)return ''
 return '<div class="unit"><canvas aria-label="'+tr('Unit circle|Birlik aylana')+'" id="unit"></canvas><div class="numbers"><b>'+tr('Unit circle|Birlik aylana')+'</b><div id="uvalues"></div></div></div>'
}
function lessonPage(){
 const l=findLesson(route),pool=lessons.filter(q=>q.course===l.course),j=pool.indexOf(l)
 let next=pool[j+1]
 return intro(tr(l.name),groupName(l)+' · '+tr('Lesson|Dars')+' '+(j+1)+' / '+pool.length,
 saveBtn()+act('export','Save PNG|PNG saqlash','Download'),l.course)+
 '<div class="lesson"><section class="panel">'+section('ChartSpline','Interactive graph|Interaktiv grafik',tabs(v.dim))+
 '<div class="plot">'+plotCanvas(l)+controls()+'</div><p class="muted">'+axisHelp(l)+'</p>'+unitWidget(l)+'</section>'+
 '<aside class="panel tune">'+section('SlidersHorizontal','Parameters|Parametrlar',button('RotateCcw','reset','Reset|Tiklash'))+
 '<div class="formula">'+math(l.eq)+'</div><div class="reading" id="readout">'+sampleText(l,v.a,v.b)+'</div>'+sliders(l)+
 '<div class="note"><b>'+tr('Try it|Sinab ko‘ring')+'</b><p>'+tr(l.activity)+'</p></div>'+(['polar','helix','sin','cos'].includes(route)?link(route==='polar'?'art-0':route==='helix'?'art-6':'art-2','Related artwork|Bog‘liq san’at namunasi'):'')+
 '</aside></div><div class="lessonText"><section class="panel explain">'+section('BookOpen','Core idea|Asosiy tushuncha')+
 '<p>'+esc(tr(l.concept))+'</p>'+formulaNote(l)+'<h3>'+tr('Worked example|Yechilgan misol')+'</h3><p>'+esc(tr(l.example))+'</p><div class="note">'+tr('Read more in OpenStax|OpenStax darsligida o‘qish')+'<br>'+source(l)+'</div></section>'+
 '<section class="panel quiz">'+section('Lightbulb','Quick check|Bilimingizni sinang','<span class="badge" id="complete">'+(done.includes(route)?icon('CircleCheck')+tr('Complete|Bajarildi'):'')+'</span>')+
 '<p>'+esc(tr(l.quiz))+'</p>'+l.options.map((s,k)=>'<button class="answer" data-action="answer:'+k+'"><span>'+'ABC'[k]+'</span>'+tr(s)+'</button>').join('')+'<p id="feedback" role="status"></p>'+
 link(next?.id||l.course,next?'Next lesson|Keyingi dars':'All lessons|Barcha darslar')+'</section></div>'
}
function artPage(){
 const {i,a,b}=art,m=models[i],uz=artworks[i],colors=dark?nights:inks
 return intro(nameArt(i),tr('Mathematical art studio|Matematik san’at studiyasi'),saveBtn()+act('dna','Art DNA','Dna')+act('export','Export PNG|PNG saqlash','Download','btn primary'),'art')+
 '<div class="lesson"><div class="panel">'+section('Aperture','Art studio|Ijod studiyasi',tabs(art.dim))+
 '<div class="plot art"><canvas class="move" tabindex="0" aria-label="'+nameArt(i)+'" id="plot"></canvas>'+controls(true)+'</div>'+
 '<p class="muted">'+tr('Drag to rotate. Use + or − to zoom.|Aylantirish uchun suring. + va − bilan masshtabni o‘zgartiring.')+' '+(art.dim===3&&i<6?tr('Depth is an artistic extension of the flat pattern.|Chuqurlik yassi naqshga badiiy effekt sifatida qo‘shilgan.'):art.dim===2&&i>=6?tr('Top projection of the 3D model.|3D modelning tepadan proyeksiyasi.'):'')+'</p></div>'+
 '<aside class="panel tune">'+section('SlidersHorizontal','Customize|Sozlash',button('RotateCcw','reset','Reset|Tiklash'))+
 range('a',artLabel(i,1),m[2],a)+range('b',artLabel(i,2),m[3],b)+
 range('width',tr(i===4?'Seed size|Urug‘ o‘lchami':'Line weight|Chiziq qalinligi'),['',.4,2,1,.1],art.width)+
 range('speed',tr('Motion speed|Harakat tezligi'),['',.1,2,1,.1],art.speed)+
 '<div class="row split"><b>'+tr('Color palette|Ranglar')+'</b><small>'+colors[art.pal][0]+'</small></div><div class="colors">'+colors.map(([n,...cs],j)=>'<button class="'+(art.pal===j?'active':'')+'" aria-label="'+n+'" title="'+n+'" style="background:linear-gradient(120deg,'+cs+')" data-action="pal:'+j+'"></button>').join('')+
 '</div><div class="row checks">'+['grid','glow'].map((k,j)=>'<label><input type="checkbox" data-check="'+k+'" '+(art[k]?'checked':'')+'>'+tr(j?'Glow|Yog‘du':'Grid|To‘r')+'</label>').join('')+'</div>'+act('surprise','Surprise me|Tasodifiy','Shuffle')+
 '</aside></div><div class="lessonText"><section class="panel explain">'+section('Sigma','The math behind it|Matematik asosi')+'<p class="formula">'+math(m[1])+'</p><p>'+(lang==='uz'?uz[3]:m[4])+'</p></section>'+
 '<section class="panel explain">'+section('Lightbulb','Try it|Sinab ko‘ring')+'<p>'+(lang==='uz'?uz[4]:m[5])+'</p><details><summary>'+tr('Show explanation|Izohni ochish')+'</summary>'+(lang==='uz'?uz[5]:m[6])+'</details>'+link('art-'+((i+1)%models.length),'Next artwork|Keyingi namuna')+'</section></div>'
}
function bookURL(i,sec){
 return 'https://openstax.org/books/'+books[i][1]+'/pages/'+(sectionSlugs[i+':'+sec]||sec.split('.')[0]+'-key-concepts')
}
function extraPage(){
 if(route==='books')return intro(tr('Digital textbooks|Elektron darsliklar'),tr('The lessons and examples are written for Artmetry. These links open the corresponding sections of the OpenStax textbooks online.|Darslar va misollar Artmetry uchun yozilgan. Havolalar OpenStax kitoblarining tegishli bo‘limlarini internetda ochadi.'))+
 books.map(([title],i)=>{
  let sections=[...new Set(lessons.filter(l=>l.book===i).map(l=>l.section))].sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))
  return '<section class="panel library">'+section('BookOpen',title)+'<div style="margin-top:10px">'+sections.map(sec=>'<a class="link" target="_blank" rel="noopener noreferrer" href="'+bookURL(i,sec)+'">§'+sec+' · '+lessons.filter(l=>l.book===i&&l.section===sec).map(l=>tr(l.name)).join(', ')+icon('ExternalLink')+'</a>').join('')+'</div></section>'
 }).join('')+'<p class="muted">OpenStax · Rice University &nbsp; / &nbsp; Lucide icons · Open Sans</p>'
 if(route==='saved')return intro(tr('Saved topics|Saqlangan mavzular'),tr('Bookmarks on this device|Ushbu qurilmada saqlanganlar'))+(saved.length?'<div class="cards">'+saved.map(card).join('')+'</div>':'<div class="panel">'+section('Bookmark','Use the bookmark in a lesson or studio.|Dars yoki studiyadagi xatcho‘pni bosing.')+'<br>'+link('school','Explore topics|Mavzularni ko‘rish')+'</div>')
 return intro(tr('Your progress|Natijalar'),tr('Each correct check question completes one lesson. Progress is stored in this browser.|Har bir to‘g‘ri javob bitta darsni yakunlaydi. Natijalar shu brauzerda saqlanadi.'))+
 '<section class="panel">'+stats()+'</section><div class="lessonText" style="margin-top:16px">'+channels.slice(0,2).map((key,i)=>{
  let pool=lessons.filter(l=>l.course===key)
  return '<section class="panel">'+section(symbols[i],titles[i],'<b>'+pool.filter(l=>done.includes(l.id)).length+' / '+pool.length+'</b>')+pool.map(l=>recent(l.id)).join('')+'</section>'
 }).join('')+'</div>'
}
function render(){
 drag=null
 header()
 $('main').innerHTML=route==='home'?home():channels.includes(route)?catalog():isArt()?artPage():findLesson(route)?lessonPage():extraPage();typesetMath($('main'))
 document.title=($('main').querySelector('h1')?.textContent||'Math')+' · Artmetry'
 if($('pick'))$('pick').onchange=e=>{v=choose(findLesson(e.target.value),v.dim);render()}
 bindCanvas()
 drawAll()
}
function loadRoute(){
 const id=location.hash.slice(1)
 route=channels.includes(id)||['progress','books','saved'].includes(id)||findLesson(id)||/^art-[0-8]$/.test(id)?id:'home'
 filter='';playing=false
 document.body.classList.remove('menu')
 if(isArt()){
  art=pendingDNA||defaultArt(+route.slice(4));playing=!pendingDNA&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  pendingDNA=null
 }else if(route==='home')v=choose(findLesson('sin'))
 else if(findLesson(route)){
  if(v.id!==route||returnHash!=='home')v=choose(findLesson(route))
  historyList=[route,...historyList.filter(k=>k!==route)].slice(0,6);write('recent',historyList)
 }
 returnHash=route
 render();window.scrollTo(0,0)
}
function drawAll(){
 if($('plot'))drawPlot()
 if($('spot'))artCanvas($('spot'),defaultArt(artIndex),dark)
 document.querySelectorAll('[data-track]').forEach(c=>{
  let i=+c.dataset.track,s=prepare(c);if(!s)return
  const [g,w,h]=s,p=theme(dark)
  if(i===0){
   g.save();g.translate(w*.48,h*.52);g.rotate(-.26)
   let m=Math.min(w,h),mix=grad(g,-m*.4,0,m*.4,0,p.main,p.alt,p.third)
   for(let j=0;j<34;j++){
    g.globalAlpha=.45+j*.012
    let q=fillRange(120,-1,1,t=>[m*.49*t,m*(.22+j*.002)*sin(t*4.3+j*.046)])
    stroke(g,q,mix,.84)
   }
   g.globalAlpha=1
   for(let t of [-.76,.22,.79])dot(g,[m*.49*t,m*.255*sin(t*4.3+.78)],3.7,p.main,p.paper,1.1)
   g.restore()
  }else if(i===1)graph3(g,w,h,findLesson('saddle'),0,1,p,{mini:true,angle:-.68,zoom:.86})
  else drawArt(g,w,h,{...defaultArt(1),a:11,b:44,scale:1.07,phase:.7,pal:dark?0:2},dark,true)
 })
 document.querySelectorAll('[data-type]').forEach(c=>{
  const id=c.dataset.type,l=findLesson(id)
  if(l)graph(c,l,l.A[3],l.B[3],l.group==='mult'||['volume','helix'].includes(id)?3:2,dark,{mini:true})
  else artCanvas(c,defaultArt(+id.slice(4)),dark,true)
 })
}
function drawPlot(){
 const c=$('plot');if(!c)return
 if(isArt())artCanvas(c,art,dark)
 else{graph(c,homeLesson(),v.a,v.b,v.dim,dark,v);if($('unit'))drawUnit()}
}
function bindCanvas(){
 const c=$('plot');if(!c)return
 const spin=isArt()||v.dim===3
 function rotate(x,y){
  if(isArt()){
   art.rot+=x*.012
   if(art.dim===3)art.tilt+=y*.012
  }else{
   v.angle+=x*.012;v.elev=clamp(v.elev+y*.012,-1.5,1.5)
  }
  drawPlot()
 }
 c.onpointerdown=e=>{if(spin){drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)}else{v.pointer=e.offsetX;drawPlot()}}
 c.onpointermove=e=>{
  if(drag){rotate(e.clientX-drag[0],e.clientY-drag[1]);drag=[e.clientX,e.clientY]}
  else if(!spin){v.pointer=e.offsetX;drawPlot()}
 }
 c.onpointerleave=()=>{if(!spin){v.pointer=null;drawPlot()}}
 c.onlostpointercapture=()=>drag=null
 c.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault()
  if(spin)rotate(e.key==='ArrowLeft'?-8:e.key==='ArrowRight'?8:0,e.key==='ArrowUp'?-8:e.key==='ArrowDown'?8:0)
  else{v.pointer=clamp((v.pointer??c.clientWidth/2)+(e.key==='ArrowLeft'?-6:6),0,c.clientWidth);drawPlot()}
 }
}
function openModal(title,body){
 const m=$('modal')
 m.innerHTML='<div class="row split"><h2>'+tr(title)+'</h2>'+button('X','close','Close|Yopish')+'</div>'+body;typesetMath(m)
 m.showModal()
}
function dna(){
 openModal('Art DNA','<p>'+tr('Copy this code to keep the artwork and its settings, or paste a code and restore it.|Naqshni sozlamalari bilan saqlash uchun kodni nusxalang. Saqlangan kodni qo‘yib qayta ochishingiz ham mumkin.')+'</p><textarea aria-label="Art DNA" id="code"></textarea><div class="row">'+act('copy','Copy|Nusxa olish','Copy')+act('restore','Restore|Tiklash','RotateCcw','btn primary')+'</div><p id="status" role="status"></p>')
 if(isArt())$('code').value='AM2-'+btoa(JSON.stringify({...art,dark}))
}
function switchArt(o){
 pendingDNA=o
 if(route!=='art-'+o.i)location.hash='art-'+o.i
 else loadRoute()
}
function restore(){
 try{
  let raw=$('code').value.trim();if(!raw.startsWith('AM2-'))throw Error()
  let x=JSON.parse(atob(raw.slice(4)))
  if(!Number.isInteger(x.i)||!models[x.i])throw Error()
  let o=defaultArt(x.i),m=models[x.i]
  for(let [k,val] of Object.entries(o)){
   if(typeof x[k]!==typeof val||typeof val==='number'&&(!Number.isFinite(x[k])||abs(x[k])>1e7))throw Error()
   o[k]=x[k]
  }
  for(let [k,lo,hi,step] of [['a',m[2][1],m[2][2],m[2][4]||1],['b',m[3][1],m[3][2],m[3][4]||1],['dim',2,3,1],['pal',0,4,1],['speed',.1,2,.1],['scale',.5,2.5,0],['width',.4,2,.1]]){
   if(o[k]<lo||o[k]>hi||step&&abs((o[k]-lo)/step-Math.round((o[k]-lo)/step))>1e-5)throw Error()
  }
  if(typeof x.dark==='boolean'){dark=x.dark;write('dark',dark)}
  $('modal').close();switchArt(o)
 }catch{$('status').textContent=tr('Check the code and try again.|Kodni tekshiring va qayta kiriting.')}
}
function download(){
 let el=document.createElement('canvas'),g=el.getContext('2d'),w=1200,h=isArt()?1200:800
 el.width=w*2;el.height=h*2;g.scale(2,2);let c=theme(dark)
 g.fillStyle=c.paper;g.fillRect(0,0,w,h)
 if(isArt())drawArt(g,w,h,art,dark)
 else{
  let l=homeLesson()
  textAt(g,tr(l.name)+'  ·  '+v.dim+'D',42,42,c.ink,'left',24,700)
  textAt(g,l.eq,42,85,c.main,'left',21,600)
  textAt(g,tr(l.A[0])+' = '+fmt(v.a)+'     '+tr(l.B[0])+' = '+fmt(v.b),w-42,83,c.muted,'right',18)
  g.save();g.translate(45,127);(v.dim===2?graph2:graph3)(g,w-90,h-220,l,v.a,v.b,c,{...v,pointer:null});g.restore()
  textAt(g,sampleText(l,v.a,v.b),42,h-40,c.ink,'left',19,600);textAt(g,'Artmetry',w-42,h-40,c.main,'right',19,700)
 }
 el.toBlob(blob=>{
  if(!blob)return notify('Export failed|Saqlab bo‘lmadi')
  const anchor=document.createElement('a');anchor.download='Artmetry-'+route+'.png';anchor.href=URL.createObjectURL(blob)
  document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(anchor.href),30000)
 })
}
function answer(k){
 const l=homeLesson(),ok=k===l.answer
 document.querySelectorAll('.answer').forEach((e,i)=>{e.classList.remove('correct','incorrect');if(k===i)e.classList.add(ok?'correct':'incorrect')})
 $('feedback').textContent=ok?tr('Correct! |To‘g‘ri! ')+tr(l.why):tr('Try again. Look at the worked example.|Qayta urinib ko‘ring. Yechilgan misolga qarang.')
 if(ok){
  if(!done.includes(route))done.push(route)
  write('done',done);$('complete').innerHTML=icon('CircleCheck')+tr('Complete|Bajarildi')
 }
}
async function action(input,btn){
 const [k,arg]=input.split(':'),o=isArt()?art:v
 switch(k){
 case 'menu':document.body.classList.toggle('menu');return
 case 'lang':lang=arg;write('lang',lang);break
 case 'dark':case 'light':dark=k==='dark';write('dark',dark);break
 case 'close':$('modal').close();return
 case 'help':openModal('Using Artmetry|Artmetry qo‘llanmasi','<div class="summary">'+[
  'Enter School Math or Higher Math and choose a topic. Move the sliders, then compare 2D with 3D.|Maktab yoki oliy matematika bo‘limidan dars tanlang. Parametrlarni surib 2D va 3D ni solishtiring.',
  'Drag a 3D graph or use the arrow keys. Select the expand icon to fill the screen. Press Esc to return.|3D grafikni suring yoki klaviatura strelkalaridan foydalaning. Kengaytirish tugmasi bilan grafikni to‘liq ekranda oching. Esc bilan qayting.',
  'Answer a check question to record progress locally. Saved topics and results stay in this browser when storage is enabled.|Testga to‘g‘ri javob bering. Brauzer xotirasi yoqilgan bo‘lsa, saqlangan mavzular va natijalar shu qurilmada qoladi.',
  'Explore Math Art, save a PNG or share settings with Art DNA. Press / to search.|Math Art bo‘limida naqsh tuzing, PNG yuklang yoki Art DNA orqali sozlamalarni ulashing. Qidiruv uchun / tugmasini bosing.'
 ].map(s=>'<p>'+tr(s)+'</p>').join('')+'</div>');return
 case 'save':saved=tracked(route)?saved.filter(id=>id!==route):[route,...saved];write('saved',saved);nav();btn.outerHTML=saveBtn();notify(tracked(route)?'Saved|Saqlandi':'Removed|Olib tashlandi');return
 case 'filter':filter=arg;break
 case 'view':o.dim=+arg;v.pointer=null;break
 case 'answer':answer(+arg);return
 case 'prevArt':case 'nextArt':artIndex=(artIndex+(k==='prevArt'?8:1))%9;break
 case 'reset':if(isArt())art=defaultArt(art.i);else v=choose(homeLesson(),v.dim);break
 case 'pal':art.pal=+arg;break
 case 'play':playing=!playing;btn.innerHTML=icon(playing?'Pause':'Play');btn.title=tr(playing?'Pause|Pauza':'Play|Harakat');btn.setAttribute('aria-label',btn.title);return
 case 'minus':case 'plus':{let z=isArt()?'scale':'zoom';o[z]=clamp(o[z]+(k==='minus'?-.15:.15),.5,2.5);drawPlot();return}
 case 'expand':btn.closest('.plot').classList.toggle('full');requestAnimationFrame(drawPlot);return
 case 'export':download();return
 case 'dna':dna();return
 case 'copy':try{await navigator.clipboard.writeText($('code').value);$('status').textContent=tr('Copied.|Nusxalandi.')}catch{$('code').select();$('status').textContent=tr('Copy the selected text.|Belgilangan matnni nusxalang.')}return
 case 'restore':restore();return
 case 'surprise':{
  let n=Math.floor(Math.random()*models.length),o=defaultArt(n)
  for(let [j,key] of ['a','b'].entries()){
   let [,lo,hi,,st=1]=models[n][j+2];o[key]=+(lo+st*Math.floor(Math.random()*(1+Math.floor((hi-lo)/st)))).toFixed(2)
  }
  o.pal=Math.floor(Math.random()*5);o.phase=Math.random()*6;switchArt(o);return
 }
 }
 render()
}
document.addEventListener('click',e=>{
 let btn=e.target.closest('[data-action]'),a=e.target.closest('a')
 if(!e.target.closest('.find')||a){$('results').hidden=true;$('search').value=''}
 if(document.body.classList.contains('menu')&&(a||!e.target.closest('#side')&&btn?.dataset.action!=='menu'||btn?.dataset.action==='help'))document.body.classList.remove('menu')
 if(btn)action(btn.dataset.action,btn)
})
document.addEventListener('input',e=>{
 let el=e.target,key=el.dataset.control,o=isArt()?art:v
 if(el.dataset.check){art[el.dataset.check]=el.checked;drawPlot();return}
 if(!key)return
 o[key]=+el.value
 el.style.setProperty('--pct',(el.value-el.min)/(el.max-el.min)*100+'%')
 $('out-'+key).textContent=fmt(o[key])
 if($('readout'))$('readout').textContent=sampleText(homeLesson(),v.a,v.b)
 drawPlot()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  document.body.classList.remove('menu');$('results').hidden=true;$('search').blur()
  document.querySelector('.plot.full')?.classList.remove('full');requestAnimationFrame(drawPlot)
 }
 if(e.key==='/'&&!$('modal').open&&e.target.tagName!=='INPUT'){e.preventDefault();$('search').focus()}
})
window.addEventListener('hashchange',loadRoute)
let resizeId
window.addEventListener('resize',()=>{clearTimeout(resizeId);resizeId=setTimeout(drawAll,80)})
let lastTime=0
function animate(time){
 if(time-lastTime>35){
  if(isArt()&&playing&&!$('modal').open&&!document.hidden){art.phase+=Math.min(time-lastTime,70)*art.speed*.0008;drawPlot()}
  lastTime=time
 }
 requestAnimationFrame(animate)
}
loadRoute()
document.fonts?.ready.then(drawAll)
requestAnimationFrame(animate)
