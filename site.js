;(()=>{
'use strict'
const {books,news,tracks,art,videos,unions,clan}=window.DR9Archive
const mapped=new Map()
function asset(path){
 const embedded=window.embedded9?.[path]
 if(!embedded)return path
 if(!mapped.has(path)){
  const [header,data]=embedded.split(',')
  const raw=atob(data),file=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)file[i]=raw.charCodeAt(i)
  mapped.set(path,URL.createObjectURL(new Blob([file],{type:header.slice(5,-7)})))
 }
 return mapped.get(path)
}
const personal=books.some(b=>b.id===27)
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const main=$('#main')
const key='dr9.'+(personal?'local':'public')+'.'
const store=(name,value)=>{try {localStorage.setItem(key+name,JSON.stringify(value))}catch{}}
const get=(name,def)=>{try{return JSON.parse(localStorage.getItem(key+name))??def}catch{return def}}
const esc=value=>String(value??'').replace(/[<>"'&]/g,k=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[k]))
const norm=text=>String(text).toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim()
const book=id=>books.find(b=>b.id===+id)
const entry=id=>news.find(b=>b.id===+id)
const fmt=d=>new Date(d+'T12:00:00').toLocaleDateString('ru-RU',{year:'numeric',month:'long',day:'numeric'})
const shortDate=d=>d.split('-').reverse().join('.')
const arrow='<span aria-hidden="true"><svg viewBox="0 0 16 16" height="14" width="14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle"><path d="M3 13 13 3M4 3h9v9"/></svg></span>'
const icons={
 tg:'<path fill="currentColor" d="M21.8 3.4a1.2 1.2 0 0 0-1.6-.6L2.4 9.7c-1.3.5-1.3 1.2-.2 1.6l4.6 1.5 10.9-6.9c.5-.3.9-.1.5.3L9.4 14l-.3 4.7c.5 0 .7-.2 1-.5l2.2-2.1 4.7 3.5c1 .6 1.6.3 1.9-.9z"/>',
 vk:'<path fill="currentColor" d="M2 5h3.8c.3 3.9 1.9 7 3.9 7.6V5h3.6v4.6c2.4-.2 4.4-3 5.2-4.6H22a13 13 0 0 1-5.3 7c2.6.9 5 3.8 5.8 6.7h-3.8c-.9-2-2.8-4.6-5.4-4.9v4.9H12C5.4 18.7 2 13.7 2 5Z"/>',
 star:'<path d="M12 1Q13.4 10.8 22.8 12Q13.4 13.3 12 23Q10.6 13.3 1.2 12Q10.6 10.8 12 1Z" fill="currentColor" />',
 lens:'<circle cx="10.6" cy="10.6" r="7"/><path d="m16 16 5 5"/>',
 ribbon:'<path d="M6 3.5H18V21L12 17L6 21Z"/>',
 book:'<path d="M2 4c4-.7 6.8-.4 10 2 3.2-2.4 6-2.7 10-2v15a12 12 0 0 0-10 1.5A12 12 0 0 0 2 19ZM12 6v14"/>',
 ranks:'<path d="m3 16 9-5 9 5M3 10l9-5 9 5M8 19l4-2 4 2"/>'
}
const icon=k=>`<svg aria-hidden="true" class="icon ${k==='book'?'bookIcon':k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${['tg','vk','star'].includes(k)?0:1.75}" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`
const out=(url,html,cls='')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${html} ${arrow}</a>`
const tg='https://t.me/desrod9',vk='https://vk.ru/desrod9'
const networks=()=>`<div class="row socials">${out(tg,icon('tg')+'ТГК «Инфо»','social')+out(vk,icon('vk')+'ВКонтакте','social')}</div>`
const inboxes=()=>`<div class="row inbox">${out(tg+'?direct',icon('tg')+'ЛС канала «Инфо»','btn blueBtn')+out('https://vk.me/desrod9',icon('vk')+'ЛС сообщества ВК','btn blueBtn')}</div>`
const hot=(path,text)=>`<a class="btn mainBtn" href="#${path}">${text} <span>→</span></a>`
const page=(tag,name,desc)=>`<div class="pageTitle"><div class="kicker"><a href="#home">DR9</a> &nbsp; / &nbsp; ${tag}</div><h1>${name}</h1>${desc?`<p>${desc}</p>`:''}</div>`
const callout=()=>`<aside class="stripe"><div><div class="kicker">✦ &nbsp; @desrod9</div><h2>Новости и анонсы</h2><p>Время ближайшей сходки, новые квесты и события клана.</p></div>${networks()}</aside>`
const portrait='assets/desrod9-085-04.webp'
function greetKyu(){
 return `<button class="seeKyu" data-portrait aria-label="Рассмотреть рисунок «Кью на ладони»" title="Кью на ладони"><img src="${asset('assets/kyu.webp')}" alt="Кью с голубым бантом и повязкой с девяткой"></button>`
}
function openPortrait(){
 const prior=slides
 slides=[{src:portrait,title:'Кью на ладони · @wassup_there_m'}]
 $('#light').addEventListener('close',()=>{if(slides.length===1&&slides[0].src===portrait)slides=prior},{once:true})
 showSlide(0)
}
const pinnedPages=[
 ['78','Команда','Кто за что отвечает','ADM'],
 ['77','О проекте','Что мы играем в Pony Town','POST'],
 ['68','Открытие DR9','Как началась новая история','OPEN'],
 ['84','Знакомься, Кью','Летучая мышка Роделии','MASC']
]
function fieldGuide(){
 const jumpList=[
  ['read/0','Лор','Царапина и история Роделии'],
  ['read/9','Правила','Общение, приём и отыгрыш'],
  ['read/5','Сеттинг','Мания, Грешники и организации'],
  ['read/8','РП-бой','Ход поединка и расчёт урона'],
  ['read/7','Строй','Расстояние, движение и повороты'],
  ['read/6','Стенд униформы','Броня и форма всех ветвей'],
  ['info/week','Расписание','Дни и время встреч по Москве'],
  ['unions','Союзы','Перемирия и связь с секретарём'],
  ['art','Творчество','Рисунки, видео и снимки из игры']
 ]
 main.innerHTML=`<div class="wrap inside pinPage">
 <div class="guideIntro"><div>${page('Инфо &nbsp; / &nbsp; Закреп','Путеводитель','Здесь собрано всё из закрепа «Инфо». Начни с истории клана или сразу переходи к нужным правилам.')}</div>${greetKyu()}</div>
 <div class="pinGrid">${pinnedPages.map(([id,title,sub,tag])=>`<a href="#post/${id}"><div class="cluster"><span class="kicker">${tag}</span><b>→</b></div><strong>${title}</strong><span>${sub}</span></a>`).join('')}</div>
 <div class="jumpGrid">${jumpList.map(([path,title,sub],i)=>`<a href="#${path}"><b>0${i+1}</b><span><strong>${title}</strong>${sub}</span> →</a>`).join('')}</div>
 <div class="row pinEnd">${hot('books','Все статьи')}<a class="btn" href="#join">Как вступить</a>${out(tg+'/81','Закреп в «Инфо»','social')}</div>
 </div>`
}
function teamPage(){
 const crew=[
  ['Франциска','Владелица и глава','crew-1.webp',
   'Руководит проектом и отвечает за участников. Если вопрос между кланами требует её решения, Жанеля передаст его Франциске.',
   '<a class="more" href="#post/77">О проекте →</a>'],
  ['Шарлин','Глава и маскот клана','crew-2.webp',
   'Шарлин (@Akrate) рассказывает о Роделии, занимается рекламой и следит за тем, как участники общаются друг с другом.',
   '<a class="more" href="#read/9">Правила клана →</a>'],
  ['Веспера','Оформление DR9','crew-3.webp',
   'Спасибо Веспере за обложки статей, аватарку и иллюстрации для Роделии. Загляни в её канал, чтобы увидеть больше работ.',
   out('https://t.me/superxiixii2','Канал Весперы','more')],
  ['Жанеля','Секретарь клана','crew-4.webp',
   'К ней можно обратиться по вопросам союзов, совместных мероприятий и конфликтов между кланами. Вопросы об участниках решают главы.',
   '<a class="more" href="#unions/contact">Союзы и контакты →</a>']
 ]
 return `<div class="crewGrid">${crew.map(([name,role,img,desc,link])=>
  `<article class="crewCard"><div class="album">${photo('assets/'+img,name+' · '+role)}</div>
   <div class="crewText"><span class="kicker">${role}</span><h2>${name==='Шарлин'?'<button data-echo="91">Шарлин</button>':name}</h2><p>${desc}</p>${link}</div></article>`
 ).join('')}</div>
 <aside class="stripe crewContact"><div><h2>Хочешь вступить в DR9?</h2><p>Напиши в сообщения канала «Инфо» или сообщества ВКонтакте.</p></div>${inboxes()}</aside>`
}
function pinnedPost(id){
 const [,title,,tag]=pinnedPages.find(([n])=>n===id)
 const bodies={
  '78':teamPage,
  '77':()=>`<p>За стенами города снова вспышка Мании. Одни рискуют жизнью, чтобы остановить её, другие ищут способ подчинить. А твой персонаж сохранил разум после заражения. Теперь за ним пришли.</p>
   <p>В Destroyed Rodelia-9 мы играем за Грешников. Одни подписывают контракт с корпорацией, другие идут в преступный синдикат. Можно остаться гражданином. Свою историю каждый пишет сам, а на общих квестах эти истории пересекаются.</p>
   <div class="album">${photo(clan,'Иллюстрация к открытию DR9')}</div>
   <h2>Что нас собирает вместе</h2><p>Мы любим киберпанк, придумываем персонажей и разыгрываем встречи в Pony Town. Между сюжетными событиями тренируемся, рисуем и проводим игры.</p>
   <p class="hint">DR9 для игроков от 16 лет. В сюжетах встречаются жестокие сцены и преступления. Все события вымышлены и происходят в рамках ролевой игры.</p>
   <div class="refs"><a href="#read/5/40">Кто такие Грешники →</a><a href="#info/week">Когда встречаемся →</a><a href="#join">Вступить в DR9 →</a></div>`,
  '68':()=>`<div class="album">${photo('assets/desrod9-068-01.webp','Открытие DR9')}</div>
   <h2>14 июля 2026 года</h2><p>Четыре года назад мы начали играть вместе под именем CoR. В день открытия Destroyed Rodelia-9 мы пригласили игроков в новую историю.</p>
   <p>Страну охватила Мания. Она не различает героев и злодеев. Пока одни отдают жизни, сдерживая её, другие пробуют управлять хаосом. С какого решения начнётся история твоего персонажа?</p>
   <p>В день открытия мы пообещали новые события и тёплые встречи. Одной из таких историй стало расследование, в котором вместе с нами участвовали ещё два клана.</p>
   <div class="refs"><a href="#read/0">Читать историю мира →</a><a href="#post/103">Расследование на Хеллоуин →</a><a href="#join">Как присоединиться →</a></div>`,
  '84':()=>`<div class="kyuSpot">${greetKyu()}</div>
   <p>Узнаёшь повязку с девяткой и голубой бант? Это Кью, озорная летучая мышка и маскот нашего сообщества. Мания чуть-чуть задела и Кью.</p>
   <div class="album">${photo('assets/desrod9-084-01.webp','Первый образ Кью','Кью в день знакомства с кланом, 20 августа 2026 года.')}</div>
   <p>Когда мы представили Кью, в нашем Telegram было 50 подписчиков, а во ВКонтакте — 48. Тогда же рассказали о канале для творчества участников и анонсировали маленькую игрушку Кью для Pony Town.</p>
   <p>С тех пор Кью появляется в рисунках и символике DR9. В галерее можно посмотреть, каким его увидели разные авторы. Работы также собраны в альбомах ${out(vk,'сообщества ВК','inline')} и в ${out(artChannel,'канале «Творчество»','inline')}.</p>
   <div class="refs"><a href="#art/4">Рисунки с Кью →</a><a href="#games">Игры с Кью →</a><a href="#videos">Видео участников →</a></div>`
 }
 main.innerHTML=`<div class="wrap inside smallStory pinStory${id==='78'?' teamPage':''}"><a class="back" href="#guide">← &nbsp; Путеводитель</a>
 ${page('Инфо &nbsp; / &nbsp; '+tag,id==='78'?'Команда <em>DR9</em>':title)}
 ${bodies[id]()}<div class="row pinEnd"><a class="btn" href="#guide">Весь путеводитель</a>${out(tg+'/'+id,'Пост в «Инфо»','social')}</div></div>`
}

const flyer=()=>`<aside class="promo"><div><div class="kicker">Pony Town &nbsp; ✦ &nbsp; 16+</div><h2>Хочешь в DR9?</h2><p>Начни с правил Роделии, а затем напиши в сообщения сообщества или канала.</p>${hot('join','Как вступить')}</div>${greetKyu()}</aside>`
let timeout
function toast(text){
 const t=$('#toast');t.textContent=text;t.classList.add('visible')
 clearTimeout(timeout);timeout=setTimeout(()=>t.classList.remove('visible'),3600)
}
const spots={home:'Над городом',books:'Среди статей',info:'В хронике',ranks:'У карты рангов',join:'У звезды'}
let found=new Set(get('hunt',[]).filter(k=>Object.hasOwn(spots,k)))
function hideKyu(where){
 if(found.has(where))return ''
 return `<button class="secret s-${where}" data-catch="${where}" aria-label="Найден спрятавшийся Кью. Нажми, чтобы собрать">${kyu9.sprite()}</button>`
}
function showHunt(){
 const done=found.size===Object.keys(spots).length
 $('#huntBody').innerHTML=`<div class="kicker">DR9 &nbsp; / &nbsp; ${found.size} из 5</div><h2>${done?'Все Кью найдены!':'Где прячется Кью?'}</h2><p>${done?'Теперь у тебя целая стая.':'На сайте спрятались пять маленьких летучих мышек. Нажми на каждую, чтобы собрать всю стаю.'}</p><div class="catchRow">${Object.keys(spots).map(k=>`<div class="${found.has(k)?'got':''}">${kyu9.sprite()}</div>`).join('')}</div>
 ${done?'<button id="again" class="btn">Спрятать снова</button>':`<details><summary>Подсказки</summary>${Object.entries(spots).map(([k,s])=>`<a href="#${k}">${found.has(k)?'✓':'✧'} &nbsp; ${s}</a>`).join('')}</details>`}
 <a class="btn mainBtn" href="#games">Игры с Кью →</a>`
 $('#hunt').showModal()
 if(done)$('#again').onclick=()=>{found.clear();store('hunt',[]);$('#hunt').close();render(false);toast('Кью снова спрятались')}
}
const echoes=window.DR9Archive.echoes||[]
// The discoveries are unlisted public stories. They are never added to the library index.
function listenForEcho(){
 const button=$('[data-echo]')
 if(!button)return
 let strikes=0,timer
 button.onclick=()=>{
  clearTimeout(timer)
  button.dataset.pulses=++strikes
  timer=setTimeout(()=>{strikes=0;delete button.dataset.pulses},2400)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   button.animate([{color:'#94eeff',textShadow:'0 0 16px #b278ff'},{color:'inherit',textShadow:'none'}],{duration:620})
  if(strikes===3){
   strikes=0
   const item=echoes.find(x=>x.id===+button.dataset.echo)
   if(item)location.hash='echo/'+item.route
  }
 }
}
function routeDiagram(){
 const routes=[
  [['Эльмора',280],['«Корень»',42],['Винденбург',63]],
  [['Реймар',286],['«Прилив»',47],['Ловерхил',207]],
  [['Вальтерн',292],['«Кремень»',52],['Риверфэлл',219]]
 ]
 return `<nav class="whRoutes" aria-label="Маршруты Уэстры">
 <div class="kicker">Три пути в небо</div><p>Выбери остановку, чтобы перейти к её истории.</p>
 <div class="whPath"><span>На земле</span><span>Подъёмник</span><span>В небе</span></div>
 ${routes.map((r,j)=>`<div class="whPath" style="--way:${['#ff91d3','#85e6ff','#c6abff'][j]}">${r.map(([label,i])=>`<button data-way="${i}">${label}</button>`).join('')}</div>`).join('')}
 </nav>`
}
// A viewBox selects one illustration at a time from the 3×3 plates.
function panelSVG(src,tile,title){
 return `<svg role="img" aria-label="${esc(title)}" class="whView" viewBox="${tile%3*418+3} ${Math.floor(tile/3)*418+3} 412 412" overflow="hidden"><image href="${asset(src)}" x="0" y="0" width="1254" height="1254"/></svg>`
}
function whPanel(t,i){
 const n=slides.push({src:t.image,title:t.alt,tile:t.tile})-1
 const number=String(n-1).padStart(2,'0')
 return `<figure class="whScene" id="part${i}"><button data-photo="${n}" aria-label="Увеличить · ${esc(t.alt)}">
 ${panelSVG(t.image,t.tile,t.alt)}<span aria-hidden="true">+</span></button>
 <figcaption><small>WH &nbsp; / &nbsp; ${number}</small><b>${esc(t.alt)}</b></figcaption></figure>`
}
function showPanel(slide,normal){
 const large=$('#plateView')
 large?.remove()
 normal.hidden=slide.tile!==undefined
 if(!normal.hidden)return false
 normal.insertAdjacentHTML('afterend',`<button id="plateView" aria-label="Изменить масштаб">${panelSVG(slide.src,slide.tile,slide.title)}</button>`)
 const btn=$('#plateView')
 btn.onclick=()=>btn.classList.toggle('zoom')
 return true
}

const palettes=[
 ['Пандемониум','РОДЕЛИЯ-9','Ролевой клан 16+ в Pony Town. После Царапины мир изменила Мания. Одни теряют рассудок, другие учатся управлять ею. Их называют Грешниками.','Читать лор','Наш мир','0','#ff51b9'],
 ['Биотехнологии','WHESTRA','В Уэстре восстанавливают заражённые земли. Каждый сотрудник даёт Зелёную Клятву, сажает своё дерево и знакомится с дроном-садовником.','Об Уэстре','WHESTRA','WH','#81eaff'],
 ['Индустрия','VEXORA','За огнями ночной Роделии стоит Вексора. Её сотрудники поддерживают энергосети, создают новые технологии и защищают город на улицах и в Сети.','О Вексоре','VEXORA','VE','#c592ff'],
 ['Синдикат','C.O.R.A.','У Коры свои законы. Розовая, Белая и Красная ветви синдиката делят между собой тайны и власть над теневой стороной Роделии.','О Коре','C.O.R.A.','CO','#ff667a']
]
let sector=0
function switchScene(i){
 const el=$('.hero'),[tag,title,copy,more,,org,color]=palettes[i]
 sector=i;el.style.setProperty('--ac',color)
 $('#cityText').innerHTML=`<div class="kicker"><span class="live"></span> ${tag} &nbsp; / &nbsp; 2806</div><h1 data-title="${title}">${i===1?'<button data-echo="92">WHESTRA</button>':title}</h1><p>${copy}</p><div class="row ctas">${hot(i?'read/5/'+[0,115,84,147][i]:'read/0',more)}<a class="btn" href="${i?'#ranks/'+org:'#info'}">${i?'Ранги и условия':'О клане'}</a></div>`
 listenForEcho()
 $$('.sector button').forEach((btn,idx)=>btn.setAttribute('aria-pressed',String(idx===i)))
 const c=$('#city')
 city9(c,i)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)c.animate([{opacity:.42},{opacity:1}],{duration:480})
}
function titlebar(title,link,text){
 return `<div class="cluster sectionTitle"><h2>${title}</h2>${link?`<a class="more" href="#${link}">${text} &nbsp; →</a>`:''}</div>`
}
const featureItems=[
 ['read/0',0,'История мира','Лор'],
 ['read/5',5,'Мания и организации','Сеттинг'],
 ['ranks',12,'Карта повышений','Ранги'],
 ['read/9',9,'Условия и правила','Регламент']
]
function motif(k){
 const ring=(x,y,n,w,h,r,step)=>Array.from({length:n},(_,i)=>`<ellipse cx="${x}" cy="${y}" rx="${w+i*step}" ry="${h+i*step*.55}" transform="rotate(${r} ${x} ${y})" opacity="${1-i*.064}" />`).join('')
 const flare=(x,y,r)=>`<path transform="translate(${x},${y}) scale(${r})" stroke="none" fill="currentColor" d="M0 -1Q.07 -.1 .78 0Q.07 .1 0 1Q-.07 .1 -.78 0Q-.07 -.1 0 -1"/>`
 const art={
  rift:ring(94,74,8,66,15,-26,5)+flare(102,68,61)+flare(39,45,11)+flare(60,102,22),
  city:ring(95,72,9,47,45,-45,3.8)+ring(95,72,5,85,11,30,3.5)+flare(154,35,22)+flare(78,61,24),
  rank:[1,2,3,4,5].map(i=>`<path transform="translate(0 ${i*7})" d="m32 80 65-42 65 42"/>`).join('')+flare(97,48,38)+flare(44,23,11)+flare(144,39,9),
  rules:ring(112,82,8,51,30,54,4)+ring(77,70,6,40,22,54,4)+flare(97,76,45)+flare(134,22,9)+flare(46,111,12)
 }
 return `<svg class="motif" viewBox="0 0 190 150" fill="none" stroke="currentColor" stroke-width="1.1" aria-hidden="true">${art[k]||art.rift}</svg>`
}
function highlights(){
 return `<div class="features">${featureItems.map(([link,id,sub,title])=>
  `<a href="#${link}" class="feature">
   <div class="bookArt" aria-hidden="true">${volumeArt(book(id))}</div>
   <div class="featureText"><h3>${title}</h3><span>${sub}</span><b aria-hidden="true">→</b></div></a>`
 ).join('')}</div>`
}
function coverNews(items){
 return `<div class="dispatch">${items.map(n=>`<a href="#post/${n.id}">${n.images[0]?`<img loading="lazy" src="${asset(n.images[0])}" alt="">`:`<div class="noPhoto">${motif(n.id===75?'rules':'city')}</div>`}<div class="newsText"><span class="kicker">${shortDate(n.date)} ${n.id===103?' · Ивент':''}</span><h3>${esc(n.title)} &nbsp; →</h3></div></a>`).join('')}</div>`
}
let stopSky,stopOrbs
function home(){
 main.innerHTML=`<section class="hero">
  <canvas id="city" aria-hidden="true"></canvas>
  <div class="haloStars" aria-hidden="true">${icon('star').repeat(4)}</div>
  <div id="cityText"></div>
  <div class="sector" role="group" aria-label="Мир и организации">${palettes.map((r,i)=>`<button data-index="${i}">${r[4]}</button>`).join('')}</div>
  ${hideKyu('home')}
  <button class="introToggle" data-intro><span>▷</span> Заставка</button>
 </section>
 <div class="wrap homeBody">
   <div class="newsBar"><a class="btn" href="#guide">✦ &nbsp; Путеводитель DR9 &nbsp; →</a><span class="sep"></span><span class="lineTitle">Наши каналы</span>${networks()}</div>
   ${lastRead()}
   ${titlebar('С чего начать','books','Все статьи')}${highlights()}
   ${titlebar('Из «Инфо»','info','Вся хроника')}${coverNews([entry(100),entry(103),entry(85)])}
   ${titlebar('Жизнь клана','art','Всё творчество')}${studio()}
   <div class="miniBanner"><div><div class="kicker">✦ &nbsp; Мини-игры</div><h2>Ночные полёты с Кью</h2><p>Выбери один из четырёх маршрутов или собери созвездия из цветных сфер.</p>${hot('games','Играть')} <button class="plain" data-hunt>Где спрятался Кью?</button></div>${greetKyu()}</div>
   <div class="row joinFoot"><h2>Хочешь в клан?</h2>${hot('join','Как вступить')}</div>
 </div>`
 stopSky=weather9($('.hero'))
 switchScene(sector)
 $$('.sector button').forEach((b,i)=>b.onclick=()=>switchScene(i))
 document.fonts.ready.then(()=>{if($('#city'))city9($('#city'),sector)})
}
function info(focus){
 main.innerHTML=`<div class="wrap inside">
  ${page('Инфо','О клане','Destroyed Rodelia-9 — ролевой клан в Pony Town для игроков от 16 лет. Мы создаём персонажей, проходим квесты и вместе продолжаем историю Роделии.')}
  <div class="profileIntro">
   <section class="album profileShot">${photo('assets/rodelia-hd.png',"Открытие Роделии · 14 июля 2026 года · HD-версия")}<div class="artSelect"><button data-pic="hd" aria-pressed="true">HD</button><button data-pic="art" aria-pressed="false">Оригинал</button><small>HD · реставрация с ИИ</small></div></section>
   <div><div class="kicker">CoR &nbsp; → &nbsp; DR9</div><h2>Откуда мы</h2>
   <p>История клана началась 18 июня 2022 года под именем CoR. 14 июля 2026 года мы открыли новую главу под названием Destroyed Rodelia-9.</p>
   <p>В игре идёт 2806 год. За пределами стен города Мания меняет людей до неузнаваемости. Каждый из нас играет за Грешника, которому она даровала способности.</p>
   <p><b>Главы клана</b> — Шарлин и Франциска.</p><div class="row"><a class="pinShortcut" href="#post/78">Команда DR9 →</a><a class="pinShortcut" href="#guide">Путеводитель из «Инфо» →</a></div>${networks()}</div>
  </div>
  <div id="week">${titlebar('Неделя в DR9')}</div>
  <div class="row weekNote"><span>Время московское (UTC+3). Понедельник, среда и пятница — выходные. Изменения публикуем в «Инфо».</span>${out(tg+'/79','Расписание в ТГК','more')}</div>
  <div class="week">${[
   ['Вторник','19:00','РП-квест','Вместе пишем продолжение истории.',['9/44','Правила отыгрыша']],
   ['Четверг','20:00','Пиар-обход','Знакомим игроков Pony Town с кланом.',['3/19','Как проходит обход']],
   ['Суббота','19:00','РП-бой и строй','Отрабатываем броски и построения.',['8','РП-бой'],['7','Строй']],
   ['Воскресенье','19:00','Игровой обход','Встречаемся и играем всей компанией.',['4','Правила игр']]
  ].map(([d,t,n,desc,...refs])=>`<div><div class="cluster"><strong>${d}</strong><time>${t}</time></div><h3>${n}</h3><p>${desc}</p><div class="row">${refs.map(([id,text])=>`<a class="more" href="#read/${id}">${text} →</a>`).join('')}</div></div>`).join('')}</div>
  <div class="newsAnchor">${titlebar('Хроника клана')}${hideKyu('info')}</div>
  <p>Избранные события из ${out(tg,'канала «Инфо»','inline')} в хронологии публикаций. Свежие объявления — в канале и ${out(vk,'сообществе ВК','inline')}.</p>
  ${coverNews(news)}
  ${studio()}
  ${flyer()}
 </div>`

 const picture=$('.profileShot img'),shot=$('.profileShot [data-photo]')
 for(const btn of $$('.artSelect button'))btn.onclick=()=>{
  const hd=btn.dataset.pic==='hd'
  const img=hd?'assets/rodelia-hd.png':clan
  picture.src=asset(img)
  const title='Открытие Роделии · 14 июля 2026 года · '+(hd?'HD-версия':'Оригинал из «Инфо»')
  picture.alt=title;shot.setAttribute('aria-label','Увеличить · '+title)
  slides[+shot.dataset.photo]={src:img,title,caption:''}
  $('.artSelect small').textContent=hd?'HD · реставрация с ИИ':'Арт из «Инфо»'
  $$('.artSelect button').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)))
 }
 if(focus==='week'){
  const week=$('#week')
  week.scrollIntoView()
  $('.profileShot img').decode().then(()=>{if(week.isConnected)week.scrollIntoView()}).catch(()=>{})
 }
}
function join(){
 main.innerHTML=`<div class="wrap inside"><div class="joinTop">${page('Приём в клан','Вступить в <em>DR9</em>','Если тебе уже есть 16 и ты играешь в Pony Town, вот как к нам присоединиться.')}${motif('rift')}${hideKyu('join')}</div>
 <div class="steps">
  <section><div class="cluster"><b>01</b>${icon('book')}</div><h2>Правила Роделии</h2><p>Прочитай правила клана и узнай, как проходят сходки.</p><a class="btn" href="#read/9">Читать правила →</a></section>
  <section><div class="cluster"><b>02</b>${icon('tg')}</div><h2>Напиши нам</h2><p>Напиши в ЛС сообщества ВКонтакте или канала «Инфо» в Telegram. Хватит короткого «Привет! Хочу вступить в DR9».</p>${inboxes()}</section>
  <section><div class="cluster"><b>03</b>${kyu9.sprite()}</div><h2>Первые пять дней</h2><p>После приёма ты станешь гражданином Роделии. Начнётся испытательный срок. Мы поможем с формой и созданием персонажа.</p><a class="btn" href="#read/2">Протокол новичка →</a></section>
 </div>
 <div class="row joinFoot"><h2>✦ &nbsp;Да пребудет с тобой Мания.</h2><a href="#read/60" class="more">Подробнее о вступлении →</a></div>
 ${callout()}</div>`
}
function ranks(org,code){
 main.innerHTML=`<div class="wrap inside"><div class="rankTop">${page('W.O.R.M.','Ранги и повышения','Выбери организацию и нажми на звезду. Под картой появятся условия повышения, обязанности и анимация вручения ранга.')}${hideKyu('ranks')}</div><div id="tree"></div>
 <div class="row ctas"><a class="btn" href="#read/12">Справочник W.O.R.M. →</a><a class="btn" href="#read/3">Как заработать ЭК →</a><a class="btn" href="#read/8">Правила РП-боя →</a></div>${callout()}</div>`
 guestRanks.mount($('#tree'),org,code)
}
function games(mode){
 main.innerHTML=`<div class="wrap inside">${page('Аркада','Игры с Кью','Лети над Роделией или лопай цветные сферы. Твои рекорды сохраняются в этом браузере.')}
 <nav class="arcModes" aria-label="Выбрать игру"><a href="#games" ${mode!=='stars'?'aria-current="page"':''}>${kyu9.sprite()} Полёты Кью</a><a href="#games/stars" ${mode==='stars'?'aria-current="page"':''}><span class="starBadge" aria-hidden="true"><i></i><i></i><i></i></span> Звездопад</a></nav><div id="game"></div>
 <div class="row ctas"><button class="btn" data-hunt>Где прячется Кью?</button><a class="btn" href="#post/84">Знакомство с Кью →</a><a class="btn" href="#art/4">Кью глазами участников →</a></div>${callout()}</div>`
 if(mode==='stars')stopOrbs=orbs9($('#game'))
 else arcade9.mount($('#game'))
}


let query='',category='Все',marks=new Set(get('marks',[]).filter(n=>book(n)))
const plain=t=>t.text||t.caption||t.alt||t.rows?.flat().join(' ')||t.items?.map(i=>i.label).join(' ')||''
const content=b=>b.blocks.map(plain).join(' ')
const searchable=new Map(books.map(b=>[b.id,norm([b.title,b.lead,b.group,content(b)].join(' '))]))
const duration=b=>Math.max(1,Math.ceil(content(b).trim().split(/\s+/).length/175))+' мин'
function lastRead(){
 const where=get('place',null)
 if(!where||!book(where.id)||!Number.isInteger(where.at)||!book(where.id).blocks[where.at])return ''
 return `<a href="#read/${where.id}/${where.at}${Object.hasOwn(walks,where.trail)?'/'+where.trail:''}" class="resume">${icon('book')}<span>Продолжить чтение &nbsp;·&nbsp; <b>${esc(book(where.id).title)}</b></span> →</a>`
}
function volumeArt(b){
 if(b.art.startsWith('assets/'))return `<img src="${asset(b.art)}" loading="lazy" alt="${esc(b.title)} · обложка">`
 const label=({4:'ПРАВИЛА ИГР',60:'ВСТУПИТЬ В DR9',11:'ТВОРЧЕСТВО',12:'W.O.R.M.',10:'КЬЮ'})[b.id]||b.title.split(' · ')[0].toUpperCase()
 const orbits=Array.from({length:24},(_,j)=>`<path d="M-50 ${120+j*3} Q${105+j*3} ${-108+j*5}, ${228+j*2} ${72+j} T${575+j} ${86+j*4} T810 ${j*9}M-75 ${365+j*3} C15 180 254 ${560-j*8} ${425+j*4} ${282-j*3} S632 ${370-j*7} 735 70" />`).join('')
 const size=Math.min(62,510/Math.max(1,label.length))
 const len=Math.min(488,label.length*size*1.03)
 return `<svg class="typeCover" viewBox="0 0 640 410" role="img" aria-label="${esc(label)}">
 <g fill="none" stroke-width="1">
 <g stroke="#661fb8" opacity=".32">${orbits}</g>
 <g transform="translate(0 410) scale(1 -1)" stroke="#4f058e" opacity=".22">${orbits}</g>
 <g transform="rotate(57 335 190)" stroke="#741eb4" opacity=".12">${orbits}</g></g>
 <path d="M20 20H620V390H20Z" fill="none" stroke="#31134f"/>
 <g fill="#4a186d"><path d="M104 260l7 42 39 7-39 6-7 54-7-54-39-6 39-7z"/><path d="M80 50l4 15 13 3-13 3-4 15-3-15-13-3 13-3z" fill="#2044fc"/><path stroke="#b210bc" fill="none" stroke-width="3" d="M535 223l6 31 25 6-25 5-6 32-6-32-25-5 25-6z"/></g>
 <path fill="#9925a3" opacity=".38" d="M490 299h140v37H490z"/><path stroke="#3911ba" stroke-width="9" d="M583 181v198"/>
 <g text-anchor="middle" font-family="Unbounded, sans-serif" font-weight="800" font-size="${size}" letter-spacing="-2">
 <text x="320" y="226" textLength="${len}" lengthAdjust="spacingAndGlyphs" stroke="#cd16c5" stroke-width=".92" fill="none">${esc(label)}</text>
 <text x="320" y="214" textLength="${len}" lengthAdjust="spacingAndGlyphs" fill="#bc0bb6">${esc(label)}</text></g>
 <text x="143" y="337" font-family="monospace" font-size="16" letter-spacing="1.25" fill="#a821a9">destroyed rodelia-9</text></svg>`
}
function bookmark(b,small=false){
 return `<button data-mark="${b.id}" class="mark${small?' smallMark':''}" aria-pressed="${marks.has(b.id)}" aria-label="Закладка · ${esc(b.title)}" title="Добавить или убрать закладку">${icon('ribbon')}${small?'':marks.has(b.id)?'В закладках':'В закладки'}</button>`
}
// Short reading routes lead directly to the relevant paragraphs.
const walks={
 start:{title:'Первая сходка',color:'#ff91d8',steps:[
  [2,4,'Форма гражданина'],[2,8,'Ник и код SIPN'],[2,15,'Карта до места сбора'],[7,2,'Место в строю'],[2,25,'Как предупредить о пропуске']
 ],q:'У тебя внезапно поменялись планы. Как предупредить о пропуске?',choices:['Попросить друга написать за тебя','Самому сообщить ТОПам и оставить отчёт с ником, датой и причиной','Дождаться следующей сходки'],ok:1,why:'Напиши за себя в день встречи. Если всё-таки придёшь, удали сообщение о пропуске.',ref:4},
 world:{title:'Мир Роделии',color:'#b798ff',steps:[
  [0,5,'Что случилось с миром'],[5,8,'Откуда опасность'],[5,40,'За кого мы играем'],[5,173,'Как выбрать свой путь']
 ],q:'Чем Грешники отличаются от Поражённых?',choices:['Они сохранили собственную волю','Они не сталкивались с Манией','Они родились до Царапины'],ok:0,why:'Мания пробудилась в Грешниках иначе. Они сохранили волю, но всё ещё рискуют стать Поражёнными.',ref:2},
 battle:{title:'Первый РП-бой',color:'#83ddff',steps:[
  [8,3,'Характеристики'],[8,11,'Как начать бой'],[8,20,'Атака и защита'],[8,23,'Расчёт урона'],[8,29,'Условия зачёта'],[2,44,'Как подтвердить результат']
 ],q:'У тебя 80 HP. Сопернику выпало 47 атаки, а тебе 52 блока. Сколько HP останется?',choices:['75 HP','85 HP','80 HP'],ok:2,why:'Блок оказался выше атаки. Удар не нанёс урона, здоровье осталось прежним.',ref:3},
 rank:{title:'Повышение',color:'#ebb3ff',steps:[
  [12,22,'Статус гражданина'],[12,6,'SYNC, MUT и SIN-XP'],[3,124,'Как получить ЭК'],[12,12,'Смена ветви'],[12,32,'Требования к грейду F']
 ],q:'У гражданина уже 12% MUT. Выполнено ли условие по MUT для грейда F?',choices:['Нет, значение должно быть ровно 5%','Да, для F достаточно 5% и выше','Нет, 10% — верхний предел'],ok:1,why:'Для F нужно от 5% MUT. Остальные условия проверяются отдельно. На карте рангов можно посмотреть требования к следующей ступени.',ref:4}
}
const passed=new Set(get('walks',[]).filter(id=>Object.hasOwn(walks,id)))
const walkLink=(id,i)=>'#read/'+walks[id].steps[i].slice(0,2).join('/')+'/'+id
function guideStart(){
 return `<section class="guideStart">
 <div class="guideHead">${greetKyu()}<div class="wayTitle"><span>Маршруты Кью</span><small>Выбери тему, чтобы открыть нужные главы</small></div></div>
 <div class="guideWays">${Object.entries(walks).map(([id,w])=>`<button style="--spark:${w.color}" data-walk="${id}">${icon('star')}<span>${w.title}</span><b>${passed.has(id)?'✓':'→'}</b></button>`).join('')}</div>
 </section>`
}
function walkBar(id,b,at){
 if(!Object.hasOwn(walks,id))return ''
 const w=walks[id],i=w.steps.findIndex(([n,k])=>b.id===n&&k===+at)
 if(i<0)return ''
 const next=w.steps[i+1]
 return `<div class="walkBar" style="--spark:${w.color}"><button data-walk="${id}" data-step="${i}">${icon('star')}<span>${w.title}</span> <b>${i+1}/${w.steps.length}</b></button>
 ${next?`<a href="${walkLink(id,i+1)}" aria-label="Дальше · ${next[2]}"><span>${next[2]}</span> →</a>`:`<button data-quiz="${id}">Вопрос Кью ✧</button>`}</div>`
}
function openGuide(id,step=-1,quiz=false){
 const w=walks[id]
 if(!w)return
 const dialog=$('#path9')||document.body.appendChild(document.createElement('dialog'))
 dialog.id='path9';dialog.setAttribute('aria-labelledby','guideTitle')
 dialog.style.setProperty('--spark',w.color)
 dialog.innerHTML=`<button class="cross" aria-label="Закрыть">×</button>
 <div class="kicker">${kyu9.sprite()} ${quiz?'Вопрос Кью':'Маршрут Кью'}</div>
 <h2 id="guideTitle">${w.title}</h2>
 ${quiz?`<p>${w.q}</p>
 <div class="replies">${w.choices.map((choice,i)=>`<button data-choice="${i}">${choice}</button>`).join('')}</div><div role="status" id="advice"></div>
 <div class="row"><a class="more" href="${walkLink(id,w.ref)}">К правилу →</a>${id==='rank'?'<a class="more" href="#ranks">К карте рангов →</a>':''}<a class="more" href="#books">Все статьи</a></div>`
 :`<p>Начни с любой главы. Чтобы вернуться к шагам, нажми на название маршрута над статьёй.</p>
 <div class="waypoints">${w.steps.map(([n,k,title],i)=>`<a href="${walkLink(id,i)}" ${i===step?'aria-current="step"':''}><b>${i===step?'✦':'0'+(i+1)}</b><span>${title}<small>${book(n).title}</small></span> →</a>`).join('')}</div>
 <button data-quiz="${id}" class="more">${passed.has(id)?'✓ Пройти ещё раз':'Проверить себя'} &nbsp; →</button>`}`
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 dialog.querySelectorAll('[data-choice]').forEach((el,i)=>el.onclick=()=>{
  const ok=i===w.ok
  dialog.querySelectorAll('[data-choice]').forEach(btn=>btn.removeAttribute('data-result'))
  el.dataset.result=ok?'yes':'no'
  $('#advice').innerHTML=ok?`<strong>✦ Верно!</strong> ${w.why}`:'Попробуй ещё раз или загляни в правило.'
  if(ok){
   passed.add(id);store('walks',[...passed])
   dialog.querySelectorAll('[data-choice]').forEach(btn=>btn.disabled=true)
   const badge=$('.guideWays [data-walk="'+id+'"] b')
   if(badge)badge.textContent='✓'
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(let n=0;n<10;n++){
     const star=document.createElement('i');star.textContent='✦';star.className='prizeStar'
     el.append(star)
     const a=n*Math.PI/5
     star.animate([{opacity:1,transform:'scale(.3)'},{opacity:0,transform:`translate(${Math.cos(a)*87}px,${Math.sin(a)*66}px) rotate(90deg) scale(1.35)`}],{duration:790,easing:'ease-out'}).onfinish=()=>star.remove()
    }
   }
  }
 })
}
function initFinder(){
 const form=$('#findInside'),input=$('#needle'),status=$('#hitCount'),toggle=$('#searchPage')
 let hits=[],i=0
 function clear(){
  const nodes=new Set()
  for(const entry of hits){nodes.add(entry.parentNode);entry.replaceWith(entry.textContent)}
  nodes.forEach(p=>p?.normalize());hits=[];i=0
 }
 function move(step){
  if(!hits.length)return
  hits[i].classList.remove('currentHit')
  i=(i+step+hits.length)%hits.length
  hits[i].classList.add('currentHit')
  status.textContent=(i+1)+' / '+hits.length
  hits[i].scrollIntoView({block:'center'})
 }
 function find(){
  clear()
  const key=input.value.trim().toLowerCase().replace(/ё/g,'е')
  if(!key){status.textContent='';return}
  const walk=document.createTreeWalker($('.prose'),NodeFilter.SHOW_TEXT)
  const nodes=[]
  while(walk.nextNode())if(!walk.currentNode.parentElement.closest('button,input,svg,.d9calc'))nodes.push(walk.currentNode)
  for(const node of nodes){
   const value=node.nodeValue,cmp=value.toLowerCase().replace(/ё/g,'е')
   let start=0,pos=cmp.indexOf(key)
   if(pos<0)continue
   const frag=document.createDocumentFragment()
   while(pos>=0){
    const tag=document.createElement('mark')
    tag.textContent=value.slice(pos,pos+key.length);hits.push(tag)
    frag.append(value.slice(start,pos),tag)
    start=pos+key.length;pos=cmp.indexOf(key,start)
   }
   frag.append(value.slice(start));node.replaceWith(frag)
  }
  if(hits.length)move(0);else status.textContent='Нет'
 }
 const close=()=>{clear();form.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus({preventScroll:true})}
 toggle.onclick=()=>{
  if(!form.hidden)return close()
  if(innerWidth<900)$('.chapters details').open=false
  form.hidden=false;toggle.setAttribute('aria-expanded','true');input.focus({preventScroll:true});input.select();find()
 }
 form.onsubmit=e=>{e.preventDefault();move(1)}
 input.oninput=find
 form.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='Enter'&&e.shiftKey){e.preventDefault();move(-1)}}
 $('#hitPrev').onclick=()=>move(-1);$('#hitNext').onclick=()=>move(1);$('#hitEnd').onclick=close
}

function duelWidget(){
 return `<section class="d9calc" aria-label="Тренажёр расчёта урона">
  <div class="d9calcTop"><strong>Урон за один удар</strong><button type="button" data-d9reset>Вернуть пример</button></div>
  <div class="d9calcHint">Введи текущее здоровье и результаты двух бросков.</div>
  <div class="d9calcFields">
   <label>HP до удара<input type="number" inputmode="numeric" min="0" step="1" value="100" required></label>
   <label>Атака<input type="number" inputmode="numeric" min="0" step="1" value="86" required></label>
   <label>Блок<input type="number" inputmode="numeric" min="0" step="1" value="60" required></label>
  </div>
  <div class="d9calcResult" role="status" aria-atomic="true">
   <span data-d9math></span><strong data-d9hp></strong>
  </div>
  <div class="d9calcBar" aria-hidden="true"><i></i></div>
 </section>`
}
function bindDuel(){
 const root=document.querySelector('.d9calc')
 if(!root||root.dataset.bound)return
 root.dataset.bound='1'
 const fields=[...root.querySelectorAll('input')]
 const math=root.querySelector('[data-d9math]'),hp=root.querySelector('[data-d9hp]'),bar=root.querySelector('.d9calcBar i')
 function preview(){
  const numbers=fields.map(input=>{
   const n=input.valueAsNumber,ok=Number.isSafeInteger(n)&&n>=0&&input.validity.valid
   input.setAttribute('aria-invalid',String(!ok))
   return ok?n:null
  })
  if(numbers.includes(null)){
   math.textContent='Укажи в каждом поле целое число от нуля.'
   hp.textContent='';bar.style.width='0%';root.dataset.hit='empty'
   return
  }
  const [before,attack,block]=numbers
  const damage=Math.max(0,attack-block),left=Math.max(0,before-damage)
  math.textContent=damage?attack+' − '+block+' = '+damage+' урона':'Удар заблокирован. Урон 0'
  hp.textContent='Осталось '+left+' HP'
  bar.style.width=(before?100*left/before:0)+'%'
  root.dataset.hit=damage?'strike':'block'
 }
 root.addEventListener('input',preview)
 root.querySelector('[data-d9reset]').addEventListener('click',()=>{
  fields.forEach(input=>{input.value=input.defaultValue})
  preview()
 })
 preview()
}

function catalog(){
 main.innerHTML=`<div class="wrap inside">
 <div class="catTop">${page('Библиотека','Все статьи',personal?'Статьи, справки и инструкции по созданию образов. Копия для ТОПов.':'Ищи по слову, названию игры или коду ранга. Можно начать с маршрута Кью.')}${hideKyu('books')}${lastRead()}</div>
 <div class="find"><label>${icon('lens')}<input type="search" id="search" value="${esc(query)}" placeholder="Поиск по названию и тексту" aria-label="Искать по статьям"></label>
 <button data-filter="Закладки">${icon('ribbon')} Закладки <span>${marks.size}</span></button></div>
 ${guideStart()}
 <div class="filters">${['Все',...new Set(books.map(b=>b.group))].map(group=>`<button data-filter="${esc(group)}">${group}</button>`).join('')}</div>
 <div id="results" role="status"></div>
 <div class="shelf"></div>${callout()}</div>`
 for(const btn of $$('[data-filter]'))btn.onclick=()=>{category=btn.dataset.filter===category?'Все':btn.dataset.filter;listBooks()}
 $('#search').oninput=e=>{query=e.target.value;listBooks()}
 listBooks()
}
function listBooks(){
 const text=norm(query)
 $('.guideStart').hidden=!!text||category!=='Все'
 const items=books.filter(b=>(category==='Все'||b.group===category||category==='Закладки'&&marks.has(b.id))&&(!text||searchable.get(b.id).includes(text)))
 $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(category===x.dataset.filter)))
 $('.find button span').textContent=marks.size
 $('#results').textContent=`Показано ${items.length} из ${books.length}`
 $('.shelf').innerHTML=items.map(b=>{
   const at=text&&!norm(b.title).includes(text)?b.blocks.findIndex(t=>norm(plain(t)).includes(text)):-1
   let summary=esc(b.lead)
   if(at>=0){
    const t=b.blocks[at],s=plain(t).replace(/\s+/g,' ').trim(),idx=norm(s).indexOf(text),start=Math.max(0,idx-25),end=idx+text.length
    summary=(start?'…':'')+esc(s.slice(start,idx))+'<mark>'+esc(s.slice(idx,end))+'</mark>'+esc(s.slice(end,idx+115))+(s.length>idx+115?'…':'')
   }
   return `<article class="book"><a href="#read/${b.id}${at<0?'':'/'+at}"><div class="bookArt">${volumeArt(b)}</div><div class="bookText"><div class="kicker">${esc(b.group)} &nbsp; / &nbsp; ${duration(b)}</div><h2>${esc(b.title)}</h2><p>${summary}</p></div></a>${bookmark(b,true)}</article>`
 }).join('')||`<div class="noHits"><h2>${category==='Закладки'&&!marks.size?'Закладок пока нет':'Статей не нашлось'}</h2><p>${category==='Закладки'&&!marks.size?'Нажми на ленточку рядом с названием статьи, чтобы вернуться к ней позже.':'Попробуй другое слово или сбрось фильтры.'}</p><button id="resetQuery" class="btn">Показать все статьи</button></div>`
 if($('#resetQuery'))$('#resetQuery').onclick=()=>{query='';category='Все';catalog();$('#search').focus()}
}
let slides=[],slideIndex=0,reading=null,frame=0
function photo(src,title,caption='',i=''){
 const index=slides.push({src,title,caption})-1
 return `<figure ${i!==''?`id="part${i}"`:''}><button data-photo="${index}" aria-label="Увеличить · ${esc(title)}"><img alt="${esc(title)}" src="${asset(src)}" loading="lazy"><span>+</span></button>${caption?`<figcaption>${esc(caption)}</figcaption>`:''}</figure>`
}
function showSlide(n){
 slideIndex=(n+slides.length)%slides.length
 const slide=slides[slideIndex],image=$('#light img')
 image.classList.remove('zoom')
 if(!showPanel(slide,image)){image.src=asset(slide.src);image.alt=slide.title}
 $('.lightInner').scrollTo(0,0)
 $('#light .caption').textContent=`${slideIndex+1} / ${slides.length}    ·    ${slide.caption||slide.title}`
 $$('.nextShot,.prevShot').forEach(el=>el.hidden=slides.length<2)
 if(!$('#light').open)$('#light').showModal()
}
$('.prevShot').onclick=()=>showSlide(slideIndex-1)
$('.nextShot').onclick=()=>showSlide(slideIndex+1)
$('#light img').onclick=e=>e.target.classList.toggle('zoom')
let fromX
$('#light').ontouchstart=e=>{fromX=e.touches.length===1?e.touches[0].clientX:null}
$('#light').ontouchend=e=>{
 if(fromX==null||$('#light .zoom'))return
 const d=fromX-e.changedTouches[0].clientX
 if(Math.abs(d)>65)showSlide(slideIndex+Math.sign(d))
}
const artChannel='https://t.me/dr9archive'
const byId=id=>art.find(p=>p.id===id)
const creativeLinks=()=>`<div class="row archiveTabs ${location.hash==='#videos'?'isVideo':''}"><a href="#art" class="btn">Галерея</a><a href="#videos" class="btn">▷ &nbsp;Видео · ${videos.length}</a><a href="#read/11" class="btn">Как прислать работу</a>${out(artChannel,'ТГК «Творчество»','social')}</div>`
function studio(){
 const cards=[['art','Рисунки и встречи',byId(170).images[0]],['videos','Видео участников',byId(158).images[1]],['unions','Союзы клана',unions[0].image]]
 return `<div class="studio">${cards.map(([id,title,src])=>`<a href="#${id}"><img loading="lazy" src="${asset(src)}" alt=""><strong>${title} &nbsp; →</strong></a>`).join('')}</div>`
}
function relations(focus){
 const count=unions.filter(u=>!u.frozen).length
 const status=u=>u.frozen?'Заморожено':'Действует'
 const event=u=>{
  if(!u.poster)return ''
  const septa=u.title==='Septa'
  return `<details class="pactStory"><summary>Публикация и совместные события</summary>
   <div class="album">${photo(u.poster,'DR9 × '+u.title+' · Объявление о перемирии')}</div>
   <p>${esc(u.message)}</p>
   ${out(u.post,'Объявление в «Инфо»','more')}
   <p>${septa?'В ноябре гости из Роделии прошли под золотым куполом Септарума. Делегацию встретила Калестра Альбарроу-Сол’Астра, великое Солнце города.':'Летом участники DR9 присоединились к кемпингу BUC. Два дня на Альтернии закончились коллекцией самых разных рыб.'}</p>
   ${out(tg+'/'+(septa?108:97),septa?'В гостях у Септарума':'Кемпинг на Альтернии','more')}
   <a class="more" href="#post/103">Хеллоуин · Цепь кошмаров →</a>
  </details>`
 }
 main.innerHTML=`<div class="wrap inside relations">
 ${page('О клане','Союзы DR9','Когда и о чём мы договорились с другими кланами. Нажми на снимок, чтобы рассмотреть встречу в Pony Town.')}
 <div class="row archiveTabs pactTabs">
  <button class="btn" data-pacts="all" aria-pressed="true">Все · ${unions.length}</button>
  <button class="btn" data-pacts="open" aria-pressed="false">Действуют · ${count}</button>
  <button class="btn" data-pacts="ice" aria-pressed="false">Заморожены · ${unions.length-count}</button>
  <a class="social" href="#unions/contact">Связь с Жанелей →</a>
 </div>
 <div class="pacts">${unions.map(u=>`<article id="pact-${u.id}" class="pact" data-group="${u.frozen?'ice':'open'}">
  <div class="album">${photo(u.image,'DR9 × '+u.title+' · '+shortDate(u.date))}</div>
  <div class="pactText"><div class="cluster"><time class="kicker" datetime="${u.date}">${shortDate(u.date)}</time><strong class="status ${u.frozen?'frost':''}">${u.frozen?'❄':'✦'} &nbsp;${status(u)}</strong></div>
  <h2>DR9 × ${esc(u.title)}</h2><p class="fullName">${esc(u.name)}</p>
  ${u.frozen?'<p class="iceNote">Перемирие на паузе. Условия сохранены на дату заключения.</p>':''}
  <blockquote>${esc(u.text)}</blockquote>
  ${event(u)}
  <div class="row pactLinks">${out(u.source,'Комментарий в «Инфо»','inline')}${u.channel?out(u.channel,'Канал '+esc(u.title),'inline'):''}</div></div></article>`).join('')}</div>
  <aside id="pact-contact" class="stripe diplomacy"><div><div class="kicker">Секретарь DR9</div><h2>Жанеля</h2><p>Хочешь предложить союз или обсудить конфликт между кланами? Напиши Жанеле.</p></div><div class="row">${out('https://t.me/softcorebitch',icon('tg')+'Telegram','btn')}${out('https://vk.ru/pivoliza0_o',icon('vk')+'ВКонтакте','btn')}</div></aside>
  <details class="treaty"><summary>Как договориться о перемирии</summary><p>Расскажи о своём проекте и о том, что вы хотели бы провести вместе. Условия Жанеля обсудит с тобой в личных сообщениях. Особенно рады кланам с похожей тематикой.</p><p>DR9 придерживается мирного подхода и отклоняет предложения от конфликтных кланов. Если проект закроется, договор сохранится в замороженном виде.</p>${out(tg+'/80','Условия из «Инфо»','more')}</details>
  <p class="pactSource">Статусы собраны по ${out(tg+'/80','комментариям к посту о союзах','inline')}. Изменения появляются там первыми.</p></div>`
 const allSlides=slides
 $$('[data-pacts]').forEach(btn=>btn.onclick=()=>{
  const filter=btn.dataset.pacts
  $$('[data-pacts]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
  slides=[]
  $$('.pact').forEach(el=>{
   el.hidden=filter!=='all'&&el.dataset.group!==filter
   el.querySelectorAll('[data-photo]').forEach(pic=>{
    pic.dataset.slideId??=pic.dataset.photo
    if(!el.hidden)pic.dataset.photo=slides.push(allSlides[+pic.dataset.slideId])-1
   })
  })
 })
 const matched=unions.find(u=>String(u.id)===focus||String(u.comment)===focus||u.title.toLowerCase()===focus)
 if(matched||focus==='contact')$('#pact-'+(matched?.id||'contact')).scrollIntoView()
}

function arts(selection){
 const filters=['Все',...new Set(art.map(p=>p.group))]
 const current=filters[Number(selection)]||'Все'
 const items=art.filter(p=>current==='Все'||p.group===current)
 main.innerHTML=`<div class="wrap inside">
 ${page('Мастерская','Творчество','Рисунки, поделки и моменты из Pony Town собраны из нашего канала «Творчество». Нажми на работу, чтобы рассмотреть её и пролистать альбом.')}
 ${creativeLinks()}
 <div class="filters artFilters">${filters.map((g,i)=>`<a class="btn" aria-pressed="${g===current}" href="#art/${i}">${g}</a>`).join('')}</div>
 <div class="artGrid">${items.map(p=>{
  const first=slides.length
  p.images.forEach((src,i)=>slides.push({src,title:p.title,caption:[p.title,p.author,shortDate(p.date),p.images.length>1?(i+1)+' из '+p.images.length:''].filter(Boolean).join(' · ')}))
  return `<article><button data-photo="${first}" aria-label="Открыть · ${esc(p.title)}"><div class="artImg"><img loading="lazy" src="${asset(p.images[0])}" alt="${esc(p.title)}">${p.images.length>1?`<span>▧ &nbsp;${p.images.length}</span>`:''}</div><h3>${esc(p.title)}</h3></button><div class="cluster"><span>${esc(p.author)||shortDate(p.date)}</span>${out(p.source,'Пост','inline')}</div></article>`
 }).join('')}</div>
 <div class="row joinFoot"><p>Больше работ участников — в канале «Творчество».</p>${out(artChannel,'Смотреть в Telegram','btn')}</div></div>`
}
const mediaGlyph={
 play:'<path fill="currentColor" stroke="none" d="M6 3.8 21 12 6 20.2Z"/>',
 pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',
 off:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
 on:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 full:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>',
 shrink:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',
 phones:'<path d="M3 14v-2a9 9 0 0 1 18 0v2M3 14q0-2 2-2h3v9H5q-2 0-2-2Zm18 0q0-2-2-2h-3v9h3q2 0 2-2Z"/>',
 rewind:'<path d="M6 4v5h5M6 9a8 8 0 1 1-1 6"/><path d="M10 12v4m3-3v2a1.5 1.5 0 0 0 3 0v-2a1.5 1.5 0 0 0-3 0" stroke-width="1.25"/>',
 forward:'<path d="M18 4v5h-5m5 0a8 8 0 1 0 1 6"/><path d="M8 12v4m3-3v2a1.5 1.5 0 0 0 3 0v-2a1.5 1.5 0 0 0-3 0" stroke-width="1.25"/>',
 close:'<path d="M6 6l12 12M6 18 18 6"/>'
}
const glyph=s=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85" aria-hidden="true">${mediaGlyph[s]}</svg>`
const clock=t=>(t>=3600?Math.floor(t/3600)+':':'')+String(Math.floor(t/60)%60).padStart(t>=3600?2:1,'0')+':'+String(Math.floor(t%60)).padStart(2,'0')
function mediaLabel(el,action,label){
 el.innerHTML=glyph(action);el.title=label;el.setAttribute('aria-label',label)
}
function silenceOthers(current){
 for(const el of $$('main video,main audio,#audio'))if(el!==current&&!el.paused)el.pause()
 if(current!==reader?.media)reader?.pause()
}
let endCinema=null,reader=null
function cinema(){
 main.innerHTML=`<div class="wrap inside">
 ${page('Мастерская','Видео участников','Истории и анимации из канала «Творчество». Нажми на динамик, чтобы включить звук, или на уголки справа, чтобы открыть видео на весь экран.')}
 ${creativeLinks()}
 <div class="filmGrid">${videos.map((v,i)=>`<article class="film">
 <div class="clip" role="group" aria-label="${esc(v.title)}">
  <div class="frame"><button data-film="${i}" aria-label="Смотреть · ${esc(v.title)}"><img src="${asset(v.poster)}" loading="lazy" alt=""><i aria-hidden="true">▶</i><time>${clock(v.seconds)}</time></button></div>
  <div class="clipDeck">
   <input type="range" class="clipSeek" aria-label="Перемотка видео" min="0" max="${v.seconds}" step="0.05" value="0">
   <div class="clipRow">
    <button class="clipPlay"></button><span class="clipTime">${clock(0)} / ${clock(v.seconds)}</span>
    <button class="clipMute"></button><input type="range" class="clipGain" min="0" max="1" step="0.01" aria-label="Громкость видео">
    <button class="clipFull"></button>
   </div>
  </div>
 </div>
 <div class="filmDesc"><span class="kicker">${shortDate(v.date)}</span><h2>${esc(v.title)}</h2>${v.warning?`<p class="warn">${esc(v.warning)}</p>`:''}
 <div class="cluster"><span>${esc(v.author)||'DR9'}</span>${out(v.source,'Оригинал','inline')}</div></div></article>`).join('')}</div></div>`
 const life=new AbortController(),signal=life.signal
 const clips=$$('.clip')
 let muted=get('filmMute',true)!==false
 let volume=Math.min(1,Math.max(.01,Number(get('filmGain',.65))||.65))
 const applySound=()=>clips.forEach(box=>{
  const movie=box.querySelector('video'),gain=box.querySelector('.clipGain'),btn=box.querySelector('.clipMute')
  if(movie){
   movie.muted=muted
   if(movie.volume!==volume)try{movie.volume=volume}catch{}
   if(Math.abs(movie.volume-volume)>.01)gain.hidden=true
  }
  gain.value=muted?0:volume
  mediaLabel(btn,muted?'off':'on',muted?'Включить звук':'Выключить звук')
  btn.classList.toggle('audible',!muted)
 })
 function updateSound(m,g=volume){
  muted=m;volume=g||volume;store('filmMute',muted);store('filmGain',volume)
  applySound()
 }
 const nativeFull=()=>document.fullscreenElement||document.webkitFullscreenElement
 function updateFull(){
  for(const box of clips){
   const big=box===nativeFull()||box.classList.contains('expanded')
   mediaLabel(box.querySelector('.clipFull'),big?'shrink':'full',big?'Свернуть видео':'На весь экран')
  }
 }
 function closeLarge(box){
  if(nativeFull()===box)(document.exitFullscreen||document.webkitExitFullscreen)?.call(document)
  if(box.classList.contains('expanded')){
   box.classList.remove('expanded')
   box.querySelector('.clipFull').focus({preventScroll:true})
   updateFull()
  }
 }
 for(const evt of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(evt,updateFull,{signal})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.clip.expanded'))closeLarge($('.clip.expanded'))},{signal})
 endCinema=()=>{
  life.abort()
  const big=$('.clip.expanded')||nativeFull()
  if(big?.classList.contains('clip'))closeLarge(big)
  for(const m of $$('.clip video')){m.pause();m.removeAttribute('src');m.load()}
  endCinema=null
 }
 clips.forEach((box,i)=>{
  const find=s=>box.querySelector(s)
  const v=videos[i],poster=find('[data-film]'),play=find('.clipPlay'),mute=find('.clipMute'),gain=find('.clipGain'),big=find('.clipFull'),seek=find('.clipSeek'),time=find('.clipTime')
  let movie=null
  const draw=()=>{
   const t=movie?.currentTime||0,d=movie?.duration||v.seconds
   seek.max=d;seek.value=t;seek.style.setProperty('--played',(t/d*100)+'%')
   time.textContent=clock(t)+' / '+clock(d)
   seek.setAttribute('aria-valuetext',time.textContent)
  }
  const reflectMovie=()=>{
   const active=movie&&!movie.paused
   mediaLabel(play,active?'pause':'play',active?'Пауза':'Воспроизвести')
   box.classList.toggle('inPlay',active)
  }
  function load(){
   if(movie)return movie
   movie=document.createElement('video')
   movie.playsInline=true;movie.preload='metadata';movie.poster=asset(v.poster);movie.setAttribute('aria-label',v.title)
   poster.replaceWith(movie)
   applySound()
   movie.addEventListener('play',()=>{if(!movie.paused)silenceOthers(movie);reflectMovie()},{signal})
   for(const name of ['pause','ended'])movie.addEventListener(name,reflectMovie,{signal})
   for(const name of ['timeupdate','loadedmetadata','durationchange'])movie.addEventListener(name,draw,{signal})
   movie.addEventListener('volumechange',()=>{
    if(movie&&!movie.muted&&movie.volume===0)updateSound(true)
    else if(movie&&movie.muted!==muted)updateSound(movie.muted)
   },{signal})
   movie.addEventListener('click',toggle,{signal})
   movie.addEventListener('dblclick',expand,{signal})
   movie.addEventListener('error',()=>{
    if(!movie?.isConnected)return
    if(box.classList.contains('expanded')||nativeFull()===box)closeLarge(box)
    movie.replaceWith(poster);movie=null;draw();reflectMovie()
    toast('Не удалось открыть файл. Попробуй ещё раз или открой оригинал в канале «Творчество».')
   },{signal})
   movie.src=asset(v.src)
   return movie
  }
  function start(){
   load().play().catch(e=>{if(e.name==='NotAllowedError'&&!signal.aborted)toast('Нажми «Воспроизвести», чтобы продолжить.')})
  }
  function toggle(){if(!movie||movie.paused)start();else movie.pause()}
  function expand(){
   if(box===nativeFull()||box.classList.contains('expanded'))return closeLarge(box)
   if(!movie||movie.ended)start()
   const fallback=()=>{
    if(signal.aborted)return
    if(movie?.webkitEnterFullscreen&&movie.readyState>0){
     try{movie.webkitEnterFullscreen();return}catch{}
    }
    box.classList.add('expanded');updateFull();big.focus({preventScroll:true})
   }
   const request=box.requestFullscreen||box.webkitRequestFullscreen
   if(!request){fallback();return}
   try{Promise.resolve(request.call(box)).catch(fallback)}catch{fallback()}
  }
  poster.onclick=()=>{start();play.focus({preventScroll:true})}
  play.onclick=toggle;big.onclick=expand
  mute.onclick=()=>{updateSound(!muted);if(!movie&&!muted)start()}
  gain.oninput=()=>{const value=+gain.value;updateSound(value===0,value)}
  seek.oninput=()=>{const t=+seek.value;load().currentTime=t;draw()}
  box.onkeydown=e=>{
   if(e.target.matches('input')||e.ctrlKey||e.altKey||e.metaKey)return
   if(e.code==='KeyF')expand()
   else if(e.code==='KeyM')mute.click()
   else if(e.code==='Space'&&!e.target.matches('button'))toggle()
   else if(['ArrowRight','ArrowLeft'].includes(e.key))load().currentTime=Math.max(0,Math.min(+seek.max,+seek.value+(e.key==='ArrowRight'?5:-5)))
   else return
   e.preventDefault()
  }
  reflectMovie();draw()
 })
 applySound();updateFull()
}

function showPost(n){
 const [before,spoiler]=n.text.split('Внимание, дальше сюжетная развязка.')
 const event=n.id===103
 const refs=event?[['art/2','Кадры со встреч'],['unions','Наши союзники'],['read/5/8','Что такое Мания']]:n.id===85?[['art','Творчество'],['games','Играть с Кью'],['videos','Видео']]:[['read/6','Рассмотреть форму'],['read/1','Хранители Клятвы'],['ranks','Карта рангов']]
 main.innerHTML=`<div class="wrap inside smallStory"><a class="back" href="#info">← &nbsp; К хронике</a>${page('Инфо &nbsp; / &nbsp; '+fmt(n.date),event?'Пандемониум. Цепь кошмаров':esc(n.title))}
 ${event?'<div class="kicker halloween">Хеллоуин &nbsp; ✦ &nbsp; DR9 × BUC × Septa</div>':''}
 <p class="postBody">${esc(before.trim())}</p>
 <div class="album postShots ${event?'caseShots':''}">${n.images.map((src,i)=>photo(src,n.captions?.[i]||n.title,n.captions?.[i]||'')).join('')}</div>
 ${spoiler?`<details class="spoiler"><summary>Чем закончилось расследование? &nbsp; · &nbsp; Спойлер</summary><p>${esc(spoiler.trim())}</p></details>`:''}
 <div class="refs">${refs.map(([id,label])=>`<a href="#${id}">${label} →</a>`).join('')}</div>
 <div class="row ctas">${out(tg+'/'+n.id,'Пост в ТГК «Инфо»','social')}${out(vk,'Сообщество ВК','social')}</div>
 </div>`
}
const strip=s=>s.replace(/^[│|✧✦>\s◈]+/,'').replace(/[\s✧✦]+$/,'')
function tocText(t){
 if(t.includes('РАЗДЕЛ '))return t.split('\n').find(s=>s.includes('РАЗДЕЛ ')).replace(/РАЗДЕЛ (\w+) · /,'$1. ')
 return strip(t).replace(/^〖 *(.+?) *〗/,'$1 ').replace(/\s+/g,' ').trim()
}
// Article recordings have block offsets, so the player and the text share a table of contents.
function voicePanel(b,steps){
 if(!b.narration)return ''
 const n=b.narration
 const voices=n.male?`<div class="voices" role="group" aria-label="Голос озвучки">
   <button data-narrator="female" aria-pressed="false">Женский</button>
   <button data-narrator="male" aria-pressed="false">Мужской</button>
  </div>`:''
 return `<div class="voicePanel"><button id="listenStrip" aria-controls="voiceDock" aria-expanded="false">
  <span class="listenIcon">${glyph('phones')}</span><span class="listenWords"><b>Слушать статью</b><small></small></span>
  <span aria-hidden="true" class="listenWave">${[10,18,8,15,28,21,36,23,12,19,8,24,16,30,22,10,7,17,26,15,8,14,7].map((h,i)=>`<i style="height:${h}px;animation-delay:-${(i*.21)%1.3}s"></i>`).join('')}</span>
  <span class="listenToggle"></span></button>${voices}</div>
  <p class="readTap">Нажми на фразу в статье, чтобы слушать с этого места.</p>
  <section id="voiceDock" aria-label="Озвучка статьи" hidden>
   <div class="voiceTop"><select id="voiceChapter" aria-label="Слушать с главы"><option value="-1">Начало статьи</option>${steps.map(x=>`<option value="${x.i}">${esc(x.label)}</option>`).join('')}</select>
    <button id="voiceHere" aria-pressed="true" aria-controls="paper"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg><span>По тексту</span></button>
    <select id="voiceRate" aria-label="Скорость озвучки">${[.75,.85,.9,.95,1,1.05,1.1,1.25,1.5,1.75,2].map(r=>`<option value="${r}">${(''+r).replace('.',',')}×</option>`).join('')}</select>
    <button id="voiceClose" title="Закрыть плеер" aria-label="Закрыть плеер">${glyph('close')}</button>
   </div>
   <div class="voiceBottom"><div class="voiceKeys">
    <button id="voiceBack" title="На 10 секунд назад" aria-label="На 10 секунд назад">${glyph('rewind')}</button>
    <button id="voiceToggle"></button>
    <button id="voiceNext" title="На 10 секунд вперёд" aria-label="На 10 секунд вперёд">${glyph('forward')}</button>
   </div>
   <div class="voiceLine"><input id="voiceSeek" type="range" min="0" max="${n.duration}" value="0" step=".1" aria-label="Позиция в статье">
    <div><time id="voiceTime"></time><time id="voiceDuration"></time></div>
   </div>
   <button id="voiceFold" aria-expanded="true" aria-label="Свернуть плеер" title="Свернуть плеер"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m5 9 7 7 7-7"/></svg></button>
   <button id="voiceReturn" hidden>К диктору ↑</button>
   </div>
   <div class="voiceOptions">${voices}
    <div class="voiceVolume"><button id="voiceMute"></button>
    <input id="voiceGain" type="range" min="0" max="100" step="1" aria-label="Громкость озвучки">
    <output for="voiceGain" id="voiceLevel"></output></div>
   </div>
  </section>`
}
function setupReader(b,steps,at){
 const n=b.narration, memory='narration.'+b.id
 let narrator=n.male&&get('narrator','female')==='male'?'male':'female'
 const recording=who=>who==='male'&&n.male?n.male:n
 let {marks,duration,src}=recording(narrator)
 // Voices have independent pacing. Share the logical location, not the elapsed seconds.
 function position(track,time){
  const list=track.marks
  let i=0
  while(i+1<list.length&&list[i+1][1]<=time)i++
  const [block,start]=list[i],end=list[i+1]?.[1]??track.duration
  const point={block,fraction:Math.min(1,Math.max(0,(time-start)/(end-start)))}
  const cues=track.fragments?.[block]
  if(cues){
   let j=0
   while(j+1<cues.length&&cues[j+1][1]<=time-start)j++
   const from=start+cues[j][1],to=cues[j+1]?start+cues[j+1][1]:end
   point.offset=cues[j][0]
   point.within=Math.min(1,Math.max(0,(time-from)/(to-from)))
  }
  return point
 }
 function seconds({block,fraction,offset,within}){
  let i=marks.findIndex(([k])=>k>=block)
  if(i<0)i=marks.length-1
  const [key,start]=marks[i],end=marks[i+1]?.[1]??duration
  const cues=recording(narrator).fragments?.[block]
  if(cues&&Number.isFinite(within)){
   const j=cues.findIndex(([pos])=>pos===offset)
   if(j>=0){
    const from=start+cues[j][1],to=cues[j+1]?start+cues[j+1][1]:end
    return Math.min(duration-.05,from+within*(to-from))
   }
  }
  return Math.min(duration-.05,start+(block===key?fraction:0)*(end-start))
 }
 const dock=$('#voiceDock'),strip=$('#listenStrip'),quick=$('#listenQuick'),rate=$('#voiceRate'),chapter=$('#voiceChapter'),seek=$('#voiceSeek'),play=$('#voiceToggle')
 const media=new Audio(),life=new AbortController(),signal=life.signal
 const gain=$('#voiceGain'),mute=$('#voiceMute'),level=$('#voiceLevel')
 let volume=Math.min(100,Math.max(1,+get('narratorGain',80)||80)),muted=get('narratorMute',false)===true
 let audioContext=null,amp=null
 const previous=get(memory,null)
 const saved=previous&&Number.isFinite(previous.block)&&Number.isFinite(previous.fraction)
  ?previous:position(n.previous||n,+get('listened.'+b.id,0)||0)
 let last=seconds(saved),part=-1,glow=null,pending=null,active=false
 function controls(){
  for(const btn of $$('[data-narrator]'))btn.setAttribute('aria-pressed',String(btn.dataset.narrator===narrator))
  seek.max=duration
  $('#voiceDuration').textContent=clock(duration)
  strip.querySelector('small').textContent='Озвучка · '+clock(duration)
  rate.value=String(get('voiceRate.'+narrator,get('voiceRate',narrator==='male'?0.9:1)))
  if(!rate.value)rate.value='1'
  media.defaultPlaybackRate=media.playbackRate=+rate.value
 }
 function mix(){
  const value=muted?0:volume
  gain.value=value
  level.value=value+'%'
  gain.setAttribute('aria-valuetext',level.value)
  gain.style.setProperty('--pos',level.value)
  mediaLabel(mute,muted?'off':'on',muted?'Включить звук озвучки':'Выключить звук озвучки')
  media.muted=muted
  if(amp)amp.gain.setTargetAtTime(value/100,audioContext.currentTime,.015)
  else try{media.volume=volume/100}catch{}
 }
 function enableGain(){
  // iOS may expose a read-only element volume. Use a gain node after the first gesture.
  const NativeContext=window.AudioContext||window.webkitAudioContext
  if(!audioContext&&NativeContext&&Math.abs(media.volume-volume/100)>.001&&
     (location.protocol!=='file:'||window.embedded9)){
   try{
    audioContext=new NativeContext()
    amp=audioContext.createGain()
    audioContext.createMediaElementSource(media).connect(amp).connect(audioContext.destination)
    amp.gain.value=muted?0:volume/100
   }catch{audioContext?.close();audioContext=amp=null}
  }
  if(audioContext&&audioContext.state!=='running')audioContext.resume().catch(()=>{})
 }
 function changeVolume(value){
  muted=value===0
  if(!muted)volume=value
  store('narratorGain',volume);store('narratorMute',muted)
  mix()
  if(!media.paused)enableGain()
 }
 gain.oninput=()=>changeVolume(+gain.value)
 mute.onclick=()=>changeVolume(muted?volume:0)
 const save=()=>store(memory,position(recording(narrator),last))
 const stamp=i=>marks.find(([k])=>k>=i)?.[1]??marks[marks.length-1][1]
 function remember(force=true){
  if(media.readyState===0||pending!==null)return
  const old=last
  last=media.ended?0:media.currentTime
  if(force||Math.floor(last)!==Math.floor(old))save()
 }
 const here=$('#voiceHere'),backToVoice=$('#voiceReturn')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let following=true,phrase=null,focusRange=null,scrollUntil=0,finished=false
 function setFollow(on){
  following=on
  here.setAttribute('aria-pressed',String(on))
  here.title=on?'Отключить прокрутку за диктором':'Вернуться к тексту и следовать за диктором'
  here.setAttribute('aria-label',here.title)
  here.querySelector('span').textContent=on?'По тексту':'К диктору'
  backToVoice.hidden=on
 }
 function manual(e){
  if(dock.hidden||!following||dock.contains(e.target))return
  setFollow(false)
 }
 window.addEventListener('wheel',e=>{if(e.deltaY&&!e.ctrlKey)manual(e)},{passive:true,signal})
 window.addEventListener('touchmove',manual,{passive:true,signal})
 window.addEventListener('pointerdown',e=>{
  if(e.clientX>=document.documentElement.clientWidth||e.button===1)manual(e)
 },{signal})
 window.addEventListener('keydown',e=>{
  if(['PageUp','PageDown','Home','End','ArrowDown','ArrowUp',' '].includes(e.key)&&
    !e.target.closest('button,input,select,summary'))manual(e)
 },{signal})
 $('#searchPage').addEventListener('click',manual,{signal})
 $('.chapters summary').addEventListener('click',e=>{if(innerWidth<900)manual(e)},{signal})
 setFollow(true)
 // Highlight ranges keep the original text nodes intact for search and copying.
 function clearPhrase(){
  window.CSS?.highlights?.delete('dr9-voice')
  focusRange=null
 }
 function markPhrase(start,end){
  clearPhrase()
  if(!glow||!window.CSS?.highlights||!window.Highlight||glow.textContent!==b.blocks[part]?.text)return
  const tree=document.createTreeWalker(glow,NodeFilter.SHOW_TEXT)
  const range=new Range()
  let offset=0
  while(tree.nextNode()){
   const node=tree.currentNode
   if(start>=offset&&start<offset+node.length)range.setStart(node,start-offset)
   if(end<=offset+node.length){
    range.setEnd(node,end-offset)
    if(!range.collapsed){
     focusRange=range
     CSS.highlights.set('dr9-voice',new Highlight(range))
    }
    return
   }
   offset+=node.length
  }
 }
 function followText(fraction,force){
  if(!following||!glow||(!active&&!force)||document.hidden||$('dialog[open]'))return
  if(!force&&performance.now()<scrollUntil)return
  const tools=$('.readTools')
  const top=(getComputedStyle(tools).position!=='sticky'?$('.top').getBoundingClientRect().bottom:
    Math.max(tools.getBoundingClientRect().bottom,innerWidth<900?$('.chapters summary').getBoundingClientRect().bottom:0))+12
  const bottom=dock.getBoundingClientRect().top-15,space=bottom-top
  if(space<24)return
  const box=(focusRange||glow).getBoundingClientRect()
  // Follow even a paragraph taller than the free space on a landscape phone.
  const height=Math.min(box.height,space)
  const y=box.top+Math.max(0,box.height-height)*Math.min(1,Math.max(0,(fraction-.1)/.8))
  const offset=y-top
  const tall=box.height>space
  if(tall?Math.abs(offset)<Math.min(36,space*.24):offset>=-1&&y+height<=bottom+1)return
  const delta=offset-(space-height)*.28
  const smooth=!force&&!reduced.matches&&Math.abs(delta)<innerHeight
  scrollUntil=performance.now()+(smooth?550:0)
  window.scrollBy({top:delta,behavior:smooth?'smooth':'instant'})
 }
 function highlight(force=false){
  const el=dock.hidden||media.ended||finished?null:part<0?$('#paper h1'):$('#part'+part)
  if(el!==glow){
   glow?.classList.remove('voiced');glow?.removeAttribute('aria-current')
   glow=el;glow?.classList.add('voiced');glow?.setAttribute('aria-current','true')
   phrase=null;clearPhrase()
  }
  if(!glow)return
  const time=pending??(media.readyState?media.currentTime:last)
  const idx=marks.findIndex(([i])=>i===part)
  if(idx<0)return
  const start=marks[idx][1],elapsed=time-start
  const cues=recording(narrator).fragments?.[part]
  let j=0
  while(cues&&j+1<cues.length&&cues[j+1][1]<=elapsed+.005)j++
  if(cues&&(phrase!==cues[j]||force)){
   phrase=cues[j]
   markPhrase(phrase[0],cues[j+1]?.[0]??glow.textContent.length)
  }
  const from=cues?.[j]?.[1]??0,to=cues?.[j+1]?.[1]??((marks[idx+1]?.[1]??duration)-start)
  followText((elapsed-from)/Math.max(.01,to-from),force)
 }
 function resumeFollow(){
  if(!$('#findInside').hidden)$('#hitEnd').click()
  if(innerWidth<900)$('.chapters details').open=false
  setFollow(true);highlight(true)
 }
 here.onclick=()=>{if(following)setFollow(false);else resumeFollow()}
 backToVoice.onclick=resumeFollow
 function draw(){
  const time=pending??(media.readyState?media.currentTime:last)
  part=marks.findLast?.(([,t])=>t<=time+.02)?.[0]??marks.filter(([,t])=>t<=time+.02).pop()?.[0]??-1
  const head=steps.filter(s=>s.i<=part).pop()
  if(chapter.value!==String(head?.i??-1))chapter.value=String(head?.i??-1)
  seek.value=time;seek.style.setProperty('--pos',Math.min(100,time/duration*100)+'%')
  $('#voiceTime').textContent=clock(time)
  seek.setAttribute('aria-valuetext',clock(time)+' из '+clock(duration))
  highlight()
 }
 function reflectVoice(){
  active=!media.paused
  highlight()
  strip.classList.toggle('speaking',active)
  strip.querySelector('b').textContent=active?'Пауза':last>1?'Продолжить · '+clock(last):'Слушать статью'
  strip.querySelector('.listenToggle').innerHTML=glyph(active?'pause':'play')
  const description=active?'Приостановить озвучку':last>1?'Продолжить озвучку':'Слушать статью'
  mediaLabel(play,active?'pause':'play',description)
  mediaLabel(quick,active?'pause':'phones',description)
  for(const btn of [strip,quick])btn.setAttribute('aria-expanded',String(!dock.hidden))
 }
 function move(time){
  finished=false
  last=Math.max(0,Math.min(time,duration-.05))
  pending=last
  if(media.readyState){media.currentTime=pending;pending=null}
  save();draw()
  if(!dock.hidden&&following)highlight(true)
  if(media.paused)reflectVoice()
 }
 function open(time){
  if(finished){finished=false;setFollow(true)}
  if(!media.src||media.error){media.preload='auto';media.src=asset(src)}
  mix();enableGain()
  if(dock.hidden){
   setFollow($('#findInside').hidden)
   if(innerWidth<900)$('.chapters details').open=false
  }
  dock.hidden=false
  if(time!==undefined)move(time)
  else if(!media.readyState)move(last)
  media.defaultPlaybackRate=media.playbackRate=+rate.value
  media.play().catch(e=>{if(!signal.aborted&&e.name==='NotAllowedError')toast('Нажми на воспроизведение ещё раз.')})
  reflectVoice()
 }
 function changeVoice(next){
  if(next===narrator)return
  const playing=!media.paused
  remember()
  const point=position(recording(narrator),last)
  media.pause()
  narrator=next
  store('narrator',next)
  const nextTrack=recording(narrator)
  marks=nextTrack.marks;duration=nextTrack.duration;src=nextTrack.src
  last=seconds(point)
  pending=last
  controls()
  // Keep the audio node and speaker volume, and load only when requested.
  media.removeAttribute('src');media.load()
  if(playing)open(last)
  else if(!dock.hidden){media.preload='metadata';media.src=asset(src)}
  save();draw();reflectVoice()
 }
 for(const btn of $$('[data-narrator]'))btn.onclick=()=>changeVoice(btn.dataset.narrator)
 const toggle=time=>{if(media.paused)open(time);else media.pause()}
 strip.onclick=()=>toggle()
 quick.onclick=()=>toggle(dock.hidden&&(reading?.at>0||Number(at)>0)?stamp(reading?.at||Number(at)):undefined)
 play.onclick=()=>toggle()
 $('#voiceNext').onclick=()=>move(+seek.value+10)
 $('#voiceBack').onclick=()=>move(+seek.value-10)
 // Re-anchor the current sentence after rotation or a change in text size.
 let pendingResize
 function reposition(){
  if(!following||dock.hidden)return
  clearTimeout(pendingResize)
  pendingResize=setTimeout(()=>{if(!signal.aborted&&following&&!dock.hidden)highlight(true)},155)
 }
 window.addEventListener('resize',reposition,{signal})
 for(const sizeBtn of [$('#less'),$('#more')])sizeBtn.addEventListener('click',reposition,{signal})
 const fold=$('#voiceFold')
 fold.onclick=()=>{
  const mini=dock.classList.toggle('compact')
  fold.setAttribute('aria-expanded',String(!mini))
  fold.title=mini?'Развернуть плеер':'Свернуть плеер'
  fold.setAttribute('aria-label',fold.title)
  highlight(true)
 }
 $('#voiceClose').onclick=()=>{
  media.pause();remember();dock.hidden=true;reflectVoice();quick.focus({preventScroll:true})
 }
 seek.oninput=()=>move(+seek.value)
 rate.onchange=()=>{media.defaultPlaybackRate=media.playbackRate=+rate.value;store('voiceRate.'+narrator,+rate.value)}
 chapter.onchange=()=>{
  const pos=+chapter.value
  move(stamp(pos));resumeFollow()
 }
 media.onloadedmetadata=()=>{
  media.playbackRate=+rate.value
  if(pending!==null){media.currentTime=pending;pending=null}
  draw()
 }
 media.ontimeupdate=()=>{remember(false);draw()}
 media.onplay=()=>{if(!media.paused)silenceOthers(media);reflectVoice()}
 media.onpause=()=>{remember();reflectVoice()}
 media.onended=()=>{finished=true;last=0;save();media.currentTime=0;reflectVoice();draw()}
 media.onerror=()=>{dock.hidden=true;reflectVoice();toast('Запись недоступна. Проверь, загрузилась ли офлайн-копия сайта.')}
 // Keep text selectable and resolve taps inside search highlights.
 const paper=$('#paper'),playable=[]
 let down=null,tabStop=null
 function clickIndex(el,e){
  if(e.detail===0)return 0
  let node,offset
  if(document.caretPositionFromPoint){
   const pos=document.caretPositionFromPoint(e.clientX,e.clientY)
   if(pos){node=pos.offsetNode;offset=pos.offset}
  }else if(document.caretRangeFromPoint){
   const r=document.caretRangeFromPoint(e.clientX,e.clientY)
   if(r){node=r.startContainer;offset=r.startOffset}
  }
  if(!node||!el.contains(node))return 0
  const prefix=document.createRange()
  prefix.selectNodeContents(el);prefix.setEnd(node,offset)
  return prefix.toString().length
 }
 const makeTabStop=el=>{
  if(tabStop)tabStop.tabIndex=-1
  el.tabIndex=0;tabStop=el
 }
 for(const [id] of marks){
  let el=id<0?$('#paper h1'):$('#part'+id)
  if(!el)continue
  if(el.tagName==='FIGURE')el=el.querySelector('figcaption')
  if(!el||!el.textContent.trim())continue
  el.dataset.say=String(id);el.title='Слушать отсюда'
  el.tabIndex=-1;el.setAttribute('aria-keyshortcuts','Enter')
  playable.push(el)
 }
 if(playable.length)makeTabStop(playable[0])
 paper.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY,performance.now()]},{signal,passive:true})
 paper.addEventListener('pointercancel',()=>{down=null},{signal,passive:true})
 const fromText=(el,e)=>{
  const id=+el.dataset.say,cues=recording(narrator).fragments?.[id]
  let offset=0
  if(cues&&el.textContent===b.blocks[id]?.text){
   const index=clickIndex(el,e)
   for(const [letter,start] of cues)if(letter<=index)offset=start
  }
  makeTabStop(el)
  setFollow(true)
  open(stamp(id)+offset)
  resumeFollow()
 }
 paper.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!getSelection()?.isCollapsed)return
  if(e.target.closest('button,a,input,select,textarea,summary,label,.refs,.d9calc'))return
  const el=e.target.closest('[data-say]')
  if(!el)return
  if(e.detail>0&&(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>9||performance.now()-down[2]>560))return
  fromText(el,e)
 },{signal})
 paper.addEventListener('keydown',e=>{
  if(e.target.dataset.say===undefined||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
  if(e.key==='Enter'){e.preventDefault();if(!e.repeat)fromText(e.target,e);return}
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  const next=playable[playable.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)]
  if(next){e.preventDefault();setFollow(false);makeTabStop(next);next.focus();next.scrollIntoView({block:'center'})}
 },{signal})

 window.addEventListener('pagehide',remember,{signal})
 controls();mix();draw();reflectVoice()
 return {media,pause:()=>media.pause(),seekBlock:i=>{if(!dock.hidden){move(stamp(i));resumeFollow()}},destroy(){
  clearTimeout(pendingResize);remember();clearPhrase();life.abort();media.onpause=media.onplay=media.onended=media.ontimeupdate=media.onerror=media.onloadedmetadata=null
  media.pause();media.removeAttribute('src');media.load();audioContext?.close()
 }}
}


function readingTools(b,at,id){
 return `<div class="readTools"><a class="back" href="#books">← &nbsp; Статьи</a><div class="row">${b.narration?'<button id="listenQuick" aria-controls="voiceDock"></button>':''}<button id="searchPage" aria-label="Найти в статье" title="Найти в статье" aria-controls="findInside" aria-expanded="false">${icon('lens')}</button>${b.route?'':bookmark(b)}<button id="less" aria-label="Уменьшить шрифт">А−</button><button id="more" aria-label="Увеличить шрифт">А+</button></div>
 <form hidden id="findInside" role="search"><input type="search" placeholder="В статье" aria-label="Текст в статье" id="needle" autocomplete="off"><span id="hitCount" role="status"></span>
 <button type="button" aria-label="Предыдущее совпадение" id="hitPrev">↑</button><button type="button" aria-label="Следующее совпадение" id="hitNext">↓</button><button type="button" aria-label="Закрыть поиск" id="hitEnd">×</button></form>
 ${walkBar(id,b,at)}</div>`
}
function article(b,at,id){
 let text='',cards='',steps=[]
 const extra=b.route||b.blocks[0].image===b.art?'':b.art.startsWith('assets/')?`<div class="frontCover album">${photo(b.art,b.title+' · обложка')}</div>`:`<div class="frontCover">${volumeArt(b)}</div>`
 const groups=b.blocks.filter(t=>t.tag==='h2').length
 function endGallery(){if(cards){text+=`<div class="album">${cards}</div>`;cards=''}}
 b.blocks.forEach((t,i)=>{
  if(i===3&&b.illustration)text+='<div class="album">'+photo(b.illustration,'Хранители Клятвы · Дроны-садовники')+'</div>'
  if(t.tile!==undefined){endGallery();text+=whPanel(t,i);return}
  if(t.image){
   cards+=photo(t.image,t.alt,t.caption,i)
   if(b.id===92&&i===6){endGallery();text+=routeDiagram()}
   return
  }
  endGallery()
  const heading=['h2','h3'].includes(t.tag),tid=`id="part${i}"`
  if(heading&&!/[А-ЯA-Zа-яЁё0-9]/.test(t.text))return
  if(/^[━─⌁╍┅╌╭╮╰╯✧\s]+$/.test(t.text))return
  if(t.tag==='links'){
   text+=`<div class="refs" ${tid}>${t.items.map(r=>`<a href="${esc(r.href)}">${esc(r.label)} →</a>`).join('')}</div>`;return
  }
  if(t.tag==='table'){
   text+=`<div class="values" ${tid}><table><thead><tr>${t.columns.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(row=>`<tr>${row.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;return
  }
  if(t.tag==='threshold'){
   text+=`<div class="threshold" ${tid}>${t.text.split(/ [|+] /).map(q=>`<span>${esc(q)}</span>`).join('')}</div>`;return
  }
  if(b.id===12){
   const rank=t.text.match(/^(Грейд|Ранг) ([A-Z]{1,2}1?(?:-[SWPNR])?) «/)
   if(rank){
    const code=rank[2],cut=t.text.indexOf('. ')
    const link=org=>`<a href="#ranks/${org}/${code}">${({WH:'Уэстра',VE:'Вексора',CO:'Кора'})[org]} · ${code} →</a>`
    text+=`<div class="gradeText" ${tid}><h3>${esc(cut>0?t.text.slice(0,cut):t.text)}</h3>
     ${cut>0?`<p>${esc(t.text.slice(cut+2))}</p>`:''}
     <div class="refs"><span>На карте</span>${rank[1]==='Грейд'?link('WH')+link('VE'):link('CO')}</div></div>`
    return
   }
  }
  if(t.text.startsWith('╰┅ Сокращение')){
   text+=`<p class="orgRef" ${tid}>${esc(t.text.replace(/^╰┅ /gm,''))}</p>`
   return
  }

  const label=heading?tocText(t.text):''
  if(heading&&label&&(t.tag==='h2'||groups<6||b.id===8||b.id===92)&&label.length<=160)steps.push({label,i})
  let tag=t.tag==='ul'?'p':t.tag
  const content=esc(heading&&t.text.includes('РАЗДЕЛ ')?label:heading?strip(t.text):t.text)
  text+=`<${tag} ${tid}>${content}</${tag}>`
  if(b.id===8&&i===25)text+=duelWidget()
 })
 endGallery()
 let hint=b.id===3?'В старых скриншотах встречается отметка 14+. Сейчас в DR9 принимают с 16 лет.':b.id===2?'Эта памятка пригодится после вступления. Ссылки на внутренние беседы выдаёт команда DR9.':''
 const nextBook=books[(books.indexOf(b)+1)%books.length]
 main.innerHTML=`<div class="readMeter"></div><div class="wrap inside reading">${readingTools(b,at,id)}
 <div class="spread">
  <aside class="chapters"><details ${innerWidth>=900?'open':''}><summary>Оглавление <span></span></summary>
   <div><button data-scroll="-1">Начало статьи</button>${steps.map(x=>`<button data-scroll="${x.i}">${esc(x.label)}</button>`).join('')}</div></details>
   <a class="more" href="#ranks">Карта рангов →</a>
  </aside>
  <article class="story${b.route?' lostStory':''}" id="paper">
   <div class="kicker">${esc(b.group)} &nbsp; / &nbsp; ${duration(b)} чтения</div><h1>${esc(b.title)}</h1>
   ${voicePanel(b,steps)}
   ${b.id===91?`<div class="tideCover"><img src="${asset(b.art)}" alt="Шарлин среди синих цветов"></div>`:extra}
   ${hint?`<p class="hint">${hint}</p>`:''}

   <section class="prose">${text}</section>
   ${b.narration?.male?`<p class="voiceCredit">Озвучено для DR9 с помощью ${out('https://github.com/snakers4/silero-models','Silero TTS v5_6_ru','inline')}. Голоса Baya и Eugene, модель Silero Team · ${out('https://creativecommons.org/licenses/by-nc-sa/4.0/','CC BY-NC-SA 4.0','inline')}.</p>`:''}
   ${[60,9,2].includes(b.id)?`<div class="writeUs"><h3>Написать о вступлении</h3>${inboxes()}</div>`:''}
   ${b.route?`<footer class="storyCredit">${out(b.source,'Текст · '+esc(b.author),'inline')}<p>${b.id===92?'Иллюстрации для сайта DR9 созданы с помощью ИИ по мотивам оригинальных работ. Герб и карта взяты из статьи.':'Иллюстрации из оригинальной публикации.'}</p><a class="more" href="#books">Вернуться к статьям →</a></footer>`:`<div class="readNext"><div class="kicker">Дальше</div><a href="#read/${nextBook.id}">${esc(nextBook.title)} →</a></div>`}
   ${networks()}
  </article>
 </div></div>`
 initFinder()
 if(b.id===8)bindDuel()
 let size=Number(get('font',18))
 function font(d){
  size=Math.max(15,Math.min(26,size+d));store('font',size)
  $('#paper').style.setProperty('--reading',size+'px')
  $('#more').disabled=size===26;$('#less').disabled=size===15
 }
 font(0);$('#less').onclick=()=>font(-1);$('#more').onclick=()=>font(1)
 reading={id:b.id,steps,at:-1,unlisted:!!b.route}
 $$('[data-way]').forEach(btn=>btn.onclick=()=>{
  const i=+btn.dataset.way
  reader?.seekBlock(i)
  jump(i)
 })
 if(b.narration)reader=setupReader(b,steps,at)
 $$('.chapters button').forEach(btn=>btn.onclick=()=>{
  if(innerWidth<900)$('.chapters details').open=false
  if(!$('#findInside').hidden)$('#hitEnd').click()
  const i=+btn.dataset.scroll
  reader?.seekBlock(i)
  if($('.walkBar')){const same=walks[id].steps.findIndex(([n,k])=>b.id===n&&i===k);location.hash=same>=0?walkLink(id,same):'#read/'+b.id+(i>=0?'/'+i:'');jump(i);return}
  try{history.replaceState(null,'',(b.route?'#echo/'+b.route:'#read/'+b.id)+(i>=0?'/'+i:''))}catch{}
  jump(i)
 })
 if(at!==undefined&&b.blocks[+at])jump(+at)
}
function jump(at){
 if(at<0){window.scrollTo(0,0);return}
 const target=$('#part'+at)
 if(!target)return
 const token=location.hash
 let touched=false
 const stop=()=>{touched=true}
 const events=['keydown','pointerdown','wheel','touchstart']
 for(const k of events)window.addEventListener(k,stop,{once:true})
 const align=()=>{if(!touched&&token===location.hash&&target.isConnected)target.scrollIntoView({block:'start'})}
 align()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)target.animate([{backgroundColor:'#ae67ff42'},{backgroundColor:'transparent'}],{duration:1300})
 const waiting=$$('.story img').filter(img=>img.compareDocumentPosition(target)&Node.DOCUMENT_POSITION_FOLLOWING)
 for(const img of waiting)img.loading='eager'
 Promise.allSettled([document.fonts.ready,...waiting.map(img=>img.decode())]).then(()=>requestAnimationFrame(()=>{
  align();for(const k of events)window.removeEventListener(k,stop)
 }))
}
function progress(){
 frame=0;if(!reading)return
 const article=$('#paper'),prose=$('.prose'),top=article.getBoundingClientRect().top
 $('.readMeter').style.width=Math.min(100,Math.max(0,(innerHeight-top)/Math.max(1,article.offsetHeight)*100))+'%'
 const edge=$('.chapters summary').getBoundingClientRect().bottom
 const ceiling=getComputedStyle($('.readTools')).position!=='sticky'?$('.top').getBoundingClientRect().bottom+36:
  innerWidth<900?edge+34:$('.readTools').getBoundingClientRect().bottom+36
 const blocks=prose.querySelectorAll('[id^=part]')
 let l=0,r=blocks.length-1,at=0
 while(l<=r){
  const n=(l+r)>>1
  if(blocks[n].getBoundingClientRect().top<=ceiling){at=+blocks[n].id.slice(4);l=n+1}else r=n-1
 }
 if(at===reading.at)return
 reading.at=at
 if(at>0&&!reading.unlisted){
  const trail=$('.walkBar [data-walk]')?.dataset.walk
  const selected=walks[trail]?.steps.find(([n,k])=>n===reading.id&&k===+location.hash.split('/')[2])
  store('place',selected?{id:reading.id,at:selected[1],trail}:{id:reading.id,at})
 }
 const section=reading.steps.filter(x=>x.i<=at).pop()
 const step=section?.i??-1
 $('.chapters summary span').textContent=section?' · '+section.label:''
 for(const link of $$('.chapters button'))link.classList.toggle('selected',+link.dataset.scroll===step)
 const pane=$('.chapters'),active=$('.chapters .selected')
 if(active&&innerWidth>=900&&pane.querySelector('details').open){
  const pos=active.offsetTop-pane.scrollTop
  if(pos<0||pos+active.offsetHeight>pane.clientHeight)pane.scrollTop=active.offsetTop-pane.clientHeight/3
 }
}
addEventListener('scroll',()=>{if(reading&&!frame)frame=requestAnimationFrame(progress)},{passive:true})


// The player works from disk. Playback always starts with an explicit tap.
const audio=$('#audio'),trackBar=$('#playlist')
let song=0
audio.volume=+$('#volume').value
trackBar.innerHTML=tracks.map((t,i)=>`<button data-track="${i}">0${i+1} &nbsp; ${esc(t.title)}</button>`).join('')
function reflect(){
 $('#player').classList.toggle('playing',!audio.paused)
 $('#play').textContent=audio.paused?'▶':'Ⅱ'
 $('#play').setAttribute('aria-label',audio.paused?'Воспроизвести':'Пауза')
 $$('[data-track]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===song)))
}
function listen(to){
 const index=(to+tracks.length)%tracks.length
 if(!audio.getAttribute('src')||index!==song){audio.src=asset(tracks[index].src);song=index}
 audio.play().catch(e=>{if(e.name!=='AbortError')toast('Не удалось включить трек. Проверь файлы в папке assets.')});reflect()
}
audio.onended=()=>listen(song+1)
audio.onplay=()=>{if(!audio.paused)silenceOthers(audio);reflect()};audio.onpause=reflect;reflect()
$('#volume').oninput=e=>audio.volume=+e.target.value
$('#prev').onclick=()=>listen(song-1);$('#next').onclick=()=>listen(song+1)
$('#play').onclick=()=>audio.paused?listen(song):audio.pause()
$$('[data-track]').forEach((el,i)=>el.onclick=()=>i===song&&!audio.paused?audio.pause():listen(i))
function pop(open,player=false){
 $('#nav').classList.toggle('show',open&&!player)
 $('#hamburger').setAttribute('aria-expanded',String(open&&!player))
 $('#music').hidden=!(open&&player)
 $('#player').setAttribute('aria-expanded',String(open&&player))
}
$('#hamburger').onclick=()=>pop(!$('#nav').classList.contains('show'))
$('#player').onclick=()=>pop($('#music').hidden,true)
$('#mutePanel').onclick=()=>pop(false)
function render(reset=true){
 stopSky?.();stopSky=null;stopOrbs?.();stopOrbs=null
 pop(false);guestRanks.destroy();arcade9.destroy();endCinema?.();reader?.destroy();reader=null
 for(const d of $$('dialog[open]'))d.close()
 slides=[];reading=null
 let [id,a,b,walk]=location.hash.slice(1).split('/')
 if(id==='post'&&['71','75'].includes(a))id='unions'
 const isPin=id==='post'&&pinnedPages.some(([n])=>n===a)
 if(id==='post'&&a==='98')a='103'
 if(id==='post'&&!isPin&&!entry(a))id='info'
 const path=isPin?'guide':({echo:'books',read:'books',post:'info',videos:'art'})[id]||id||'home'
 $$('.top a').forEach(el=>{if(el.hash==='#'+path)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')})
 if(reset)window.scrollTo(0,0)
 const hiddenStory=id==='echo'&&echoes.find(x=>x.route===a)
 if(hiddenStory)article(hiddenStory,b)
 else if(id==='read'&&book(a))article(book(a),b,walk)
 else if(id==='books')catalog()
 else if(id==='post'&&entry(a))showPost(entry(a))
 else if(isPin){pinnedPost(a);listenForEcho()}
 else if(id==='guide')fieldGuide()
 else if(id==='info')info(a)
 else if(id==='unions')relations(a?.toLowerCase())
 else if(id==='art')arts(a)
 else if(id==='videos')cinema()
 else if(id==='ranks')ranks(a,b)
 else if(id==='games')games(a)
 else if(id==='join')join()
 else home()
 if(personal)$('#privateLabel').hidden=false
 document.title=($('main h1')?.textContent||'Роделия-9')+' · DR9'
 if(reset)main.focus({preventScroll:true})
 if(reading)progress()
}
document.addEventListener('click',e=>{
 const target=e.target
 if(target.closest('.skip')){e.preventDefault();main.focus();return}
 if(!target.closest('#music,#player,#hamburger'))pop(false)
 if(target.closest('.cross'))target.closest('dialog').close()
 if(target.closest('[data-intro]'))window.intro9()
 if(target.closest('[data-hunt]'))showHunt()
 if(target.closest('[data-portrait]'))openPortrait()
 const trail=target.closest('[data-walk]')
 if(trail)openGuide(trail.dataset.walk,Number(trail.dataset.step??-1))
 const quiz=target.closest('[data-quiz]')
 if(quiz)openGuide(quiz.dataset.quiz,-1,true)
 const toc=$('.chapters details')
 if(toc?.open&&innerWidth<900&&!target.closest('.chapters'))toc.open=false
 const anchor=target.closest('a')
 if(anchor?.hash&&anchor.getAttribute('href').startsWith('#')){
  if($('#path9')?.open)$('#path9').close()
  if($('#hunt').open)$('#hunt').close()
  if(location.hash===anchor.hash){e.preventDefault();if(/^#read\/\d+\/\d+/.test(anchor.hash))jump(+anchor.hash.split('/')[2]);else scrollTo(0,0)}
 }
 const mask=target.closest('[data-catch]')
 if(mask){
  found.add(mask.dataset.catch);store('hunt',[...found]);mask.remove()
  if(found.size===5)showHunt()
  else toast('Ты нашёл Кью!  ✦  '+found.size+' из 5')
 }
 const btn=target.closest('[data-mark]')
 if(btn){
  const n=+btn.dataset.mark
  if(marks.has(n))marks.delete(n);else marks.add(n)
  store('marks',[...marks])
  if($('.shelf'))listBooks()
  else btn.outerHTML=bookmark(book(n))
  toast(marks.has(n)?'Статья добавлена в закладки':'Закладка убрана')
 }
 const img=target.closest('[data-photo]')
 if(img)showSlide(+img.dataset.photo)
})
addEventListener('keydown',e=>{
 if(e.key==='Escape'){pop(false);if(innerWidth<900&&$('.chapters details'))$('.chapters details').open=false}
 if($('#light').open&&['ArrowRight','ArrowLeft'].includes(e.key))showSlide(slideIndex+(e.key==='ArrowRight'?1:-1))
})
addEventListener('hashchange',()=>render())
if(personal)$('.top').insertAdjacentHTML('beforebegin','<div id="privateLabel">Личная копия для ТОПов &nbsp; · &nbsp; Не публикуй эту папку в открытом доступе</div>')
if('scrollRestoration'in history)history.scrollRestoration='manual'
render()
if(location.protocol==='file:'||window.embedded9)$('#cacheState').textContent='Локальная версия'
else if(!personal&&'serviceWorker'in navigator&&window.isSecureContext&&(location.hostname.endsWith('.github.io')||location.hostname==='localhost')){
 const label=$('#cacheState'),sw=navigator.serviceWorker
 let updating=false,started=false
 function action(text,callback){
  const btn=document.createElement('button');btn.className='plain';btn.textContent=text;btn.onclick=callback
  return btn
 }
 function retry(){
  if(!updating)label.replaceChildren('Статьи доступны без сети. ',action('Дозагрузить медиа',sync))
 }
 function sync(){
  if(!sw.controller||updating)return
  label.textContent='Проверяем офлайн-копию…'
  sw.controller.postMessage('DR9_SYNC')
 }
 function notice(){
  if(updating)return
  updating=true
  const reload=()=>location.reload()
  label.replaceChildren('Доступна новая версия · ',action('Обновить сайт',reload))
  const banner=document.createElement('aside')
  banner.id='editionReady';banner.setAttribute('role','status')
  const later=action('Позже',()=>banner.remove())
  banner.append('Есть обновление DR9',action('Обновить сайт',reload),later)
  document.body.append(banner)
 }
 sw.addEventListener('message',e=>{
  if(updating||e.source!==sw.controller)return
  if(e.data?.dr9==='saved')label.textContent='Доступно без сети'
  if(e.data?.dr9==='saving')label.textContent='Статьи доступны без сети · Сохраняем медиа…'
  if(e.data?.dr9==='partial')retry()
 })
 started=!!sw.controller
 sw.addEventListener('controllerchange',()=>{
  if(started)notice()
  else{started=true;sync()}
 })
 label.textContent='Проверяем обновления…'
 sw.register('./offline.js',{updateViaCache:'none'}).then(reg=>{
  if(sw.controller)sync()
  else if(reg.installing)reg.installing.addEventListener('statechange',e=>{
   if(e.target.state==='redundant'&&!reg.active)label.textContent='Для чтения без сети скачай ZIP проекта'
  })
  let last=Date.now()
  const check=()=>{
   if(!navigator.onLine||document.hidden||updating)return
   if(Date.now()-last>60000){last=Date.now();reg.update().catch(()=>{})}
   sync()
  }
  addEventListener('online',check);addEventListener('pageshow',e=>{if(e.persisted)check()})
  document.addEventListener('visibilitychange',check)
 }).catch(()=>{if(!updating)label.textContent='Для чтения без сети скачай ZIP проекта'})
}
})()
