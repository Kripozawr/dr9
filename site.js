;(()=>{
'use strict'
const {books,news,tracks}=window.DR9Archive
const asset=path=>window.embedded9?.[path]||path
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
const icon=k=>`<svg aria-hidden="true" class="icon ${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${['tg','vk','star'].includes(k)?0:1.75}" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`
const out=(url,html,cls='')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${html} ${arrow}</a>`
const tg='https://t.me/desrod9',vk='https://vk.ru/desrod9'
const networks=()=>`<div class="row socials">${out(tg,icon('tg')+'ТГК «Инфо»','social')+out(vk,icon('vk')+'ВКонтакте','social')}</div>`
const inboxes=()=>`<div class="row inbox">${out(tg+'?direct',icon('tg')+'ЛС канала «Инфо»','btn blueBtn')+out('https://vk.me/desrod9',icon('vk')+'ЛС сообщества ВК','btn blueBtn')}</div>`
const hot=(path,text)=>`<a class="btn mainBtn" href="#${path}">${text} <span>→</span></a>`
const page=(tag,name,desc)=>`<div class="pageTitle"><div class="kicker"><a href="#home">DR9</a> &nbsp; / &nbsp; ${tag}</div><h1>${name}</h1>${desc?`<p>${desc}</p>`:''}</div>`
const callout=()=>`<aside class="stripe"><div><div class="kicker">✦ &nbsp; @desrod9</div><h2>Новости и анонсы</h2><p>Время ближайшей сходки, новые квесты и события клана.</p></div>${networks()}</aside>`
const flyer=()=>`<aside class="promo"><div><div class="kicker">Pony Town &nbsp; ✦ &nbsp; 16+</div><h2>Хочешь в DR9?</h2><p>Начни с правил Роделии, а затем напиши в сообщения сообщества или канала.</p>${hot('join','Как вступить')}</div><img loading="lazy" src="${asset('assets/kyu.webp')}" alt="Кью, маскот DR9"></aside>`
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
 $('#cityText').innerHTML=`<div class="kicker"><span class="live"></span> ${tag} &nbsp; / &nbsp; 2806</div><h1 data-title="${title}">${title}</h1><p>${copy}</p><div class="row ctas">${hot(i?'read/5/'+[0,115,84,147][i]:'read/0',more)}<a class="btn" href="${i?'#ranks/'+org:'#info'}">${i?'Ранги и условия':'О клане'}</a></div>`
 $$('.sector button').forEach((btn,idx)=>btn.setAttribute('aria-pressed',String(idx===i)))
 const c=$('#city')
 city9(c,i)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)c.animate([{opacity:.42},{opacity:1}],{duration:480})
}
function titlebar(title,link,text){
 return `<div class="cluster sectionTitle"><h2>${title}</h2>${link?`<a class="more" href="#${link}">${text} &nbsp; →</a>`:''}</div>`
}
const featureItems=[
 ['read/0','История мира','Лор','rift'],
 ['read/5','Мания и организации','Сеттинг','city'],
 ['ranks','Карта повышений','Ранги','rank'],
 ['read/9','Условия и правила','Регламент','rules']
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
 return `<div class="features">${featureItems.map(([link,sub,title,art],i)=>`<a href="#${link}" class="feature f-${art}">${motif(art)}<div class="cluster"><span class="kicker">0${i+1} &nbsp; /</span>${arrow}</div><div><h3>${title}</h3><span>${sub}</span></div></a>`).join('')}</div>`
}
function coverNews(items){
 return `<div class="dispatch">${items.map(n=>`<a href="#post/${n.id}">${n.images[0]?`<img loading="lazy" src="${asset(n.images[0])}" alt="">`:`<div class="noPhoto">${motif(n.id===75?'rules':'city')}</div>`}<div class="newsText"><span class="kicker">${shortDate(n.date)} ${n.id===103?' · Спойлер':''}</span><h3>${esc(n.title)} &nbsp; →</h3></div></a>`).join('')}</div>`
}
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
   <div class="newsBar"><span class="kicker">✦ &nbsp; DR9 &nbsp; / &nbsp; ИНФО</span><span class="sep"></span><span class="lineTitle">Наши каналы</span>${networks()}</div>
   ${lastRead()}
   ${titlebar('С чего начать','books','Все статьи')}${highlights()}
   ${titlebar('Из «Инфо»','info','Вся хроника')}${coverNews([entry(100),entry(98),entry(85)])}
   <div class="miniBanner"><div><div class="kicker">✦ &nbsp; Мини-игры</div><h2>Ночные полёты с Кью</h2><p>Четыре маршрута над Роделией. Попробуй пройти их без столкновений.</p>${hot('games','Играть')} <button class="plain" data-hunt>Где спрятался Кью?</button></div><img src="${asset('assets/kyu.webp')}" loading="lazy" alt="Кью на ладони"></div>
   <div class="row joinFoot"><h2>Хочешь в клан?</h2>${hot('join','Как вступить')}</div>
 </div>`
 switchScene(sector)
 $$('.sector button').forEach((b,i)=>b.onclick=()=>switchScene(i))
 document.fonts.ready.then(()=>{if($('#city'))city9($('#city'),sector)})
}
function info(){
 main.innerHTML=`<div class="wrap inside">
  ${page('Инфо','О клане','Destroyed Rodelia-9 — ролевой клан в Pony Town для игроков от 16 лет. Мы создаём персонажей, проходим квесты и вместе продолжаем историю Роделии.')}
  <div class="profileIntro">
   <img src="${asset('assets/desrod9-072-01.webp')}" alt="Общий снимок участников у фонтана в Pony Town">
   <div><div class="kicker">CoR &nbsp; → &nbsp; DR9</div><h2>Откуда мы</h2>
   <p>История клана началась 18 июня 2022 года под именем CoR. 14 июля 2026 года мы открыли новую главу под названием Destroyed Rodelia-9.</p>
   <p>В игре идёт 2806 год. За пределами стен города Мания меняет людей до неузнаваемости. Каждый из нас играет за Грешника, которому она даровала способности.</p>
   <p><b>Главы клана</b> — Шарлин и Франциска.</p>${networks()}</div>
  </div>
  ${titlebar('Неделя в DR9')}
  <div class="row weekNote"><span>Обычное расписание по Москве (UTC+3). Изменения публикуем в «Инфо».</span>${out(tg+'/79','Расписание в ТГК','more')}</div>
  <div class="week">${[['Вторник','19:00','РП-квест','Вместе пишем продолжение истории.'],['Четверг','20:00','Пиар-обход','Знакомим игроков Pony Town с кланом.'],['Суббота','19:00','РП-бой и строй','Отрабатываем броски и построения.'],['Воскресенье','19:00','Игровой обход','Встречаемся и играем всей компанией.']].map(([d,t,n,desc])=>`<div><div class="cluster"><strong>${d}</strong><time>${t}</time></div><h3>${n}</h3><p>${desc}</p></div>`).join('')}</div>
  <div class="newsAnchor">${titlebar('Хроника клана')}${hideKyu('info')}</div>
  <p>Избранные события из ${out(tg,'канала «Инфо»','inline')} в хронологии публикаций. Свежие объявления — в канале и ${out(vk,'сообществе ВК','inline')}.</p>
  ${coverNews(news)}
  <aside class="stripe diplomacy"><div><div class="kicker">Союзы и конфликты</div><h2>Жанель</h2><p>Секретарь DR9. Обращайся только по вопросам между кланами.</p></div><div class="row">${out('https://t.me/softcorebitch','Telegram','btn')}${out('https://vk.ru/pivoliza0_o','ВКонтакте','btn')}</div></aside>
  ${flyer()}
 </div>`
}
function join(){
 main.innerHTML=`<div class="wrap inside"><div class="joinTop">${page('Приём в клан','Вступить в <em>DR9</em>','Если тебе уже есть 16 и ты играешь в Pony Town, вот как к нам присоединиться.')}${motif('rift')}${hideKyu('join')}</div>
 <div class="steps">
  <section><div class="cluster"><b>01</b>${icon('book')}</div><h2>Правила Роделии</h2><p>Прочитай правила клана и узнай, как проходят сходки.</p><a class="btn" href="#read/9">Читать правила →</a></section>
  <section><div class="cluster"><b>02</b>${icon('tg')}</div><h2>Напиши нам</h2><p>Напиши в ЛС сообщества ВКонтакте или канала «Инфо» в Telegram. Хватит короткого «Привет! Хочу вступить в DR9».</p>${inboxes()}</section>
  <section><div class="cluster"><b>03</b>${kyu9.sprite()}</div><h2>Первые пять дней</h2><p>После приёма ты станешь гражданином Роделии. Начнётся испытательный срок. Мы поможем с формой и созданием персонажа.</p><a class="btn" href="#read/2">Первые шаги →</a></section>
 </div>
 <div class="row joinFoot"><h2>✦ &nbsp;Да пребудет с тобой Мания.</h2><a href="#read/60" class="more">Подробнее о вступлении →</a></div>
 ${callout()}</div>`
}
function ranks(org,code){
 main.innerHTML=`<div class="wrap inside"><div class="rankTop">${page('W.O.R.M.','Ранги и повышения','Выбери организацию и нажми на звезду. Под картой появятся условия повышения, обязанности и анимация вручения ранга.')}${hideKyu('ranks')}</div><div id="tree"></div>
 <div class="row ctas"><a class="btn" href="#read/12">Справочник W.O.R.M. →</a><a class="btn" href="#read/3">Как заработать ЭК →</a><a class="btn" href="#read/8">Правила РП-боя →</a></div>${callout()}</div>`
 guestRanks.mount($('#tree'),org,code)
}
function games(){
 main.innerHTML=`<div class="wrap inside">${page('Аркада','Игры с Кью','Выбери маршрут. За каждое пройденное препятствие получишь очко. Рекорды сохраняются в этом браузере.')}<div id="game"></div>
 <div class="row ctas"><button class="btn" data-hunt>Где прячется Кью?</button><a class="btn" href="#post/84">Знакомство с Кью →</a><a class="btn" href="#post/85">Рисунки участников →</a></div>${callout()}</div>`
 arcade9.mount($('#game'))
}


let query='',category='Все',marks=new Set(get('marks',[]).filter(n=>book(n)))
const content=b=>b.blocks.map(t=>t.text||t.caption||t.alt||'').join(' ')
const searchable=new Map(books.map(b=>[b.id,norm([b.title,b.lead,b.group,content(b)].join(' '))]))
const duration=b=>Math.max(1,Math.ceil(content(b).trim().split(/\s+/).length/175))+' мин'
function lastRead(){
 const where=get('place',null)
 if(!where||!book(where.id)||!where.at)return ''
 return `<a href="#read/${where.id}/${where.at}" class="resume">${icon('book')}<span>Продолжить чтение &nbsp;·&nbsp; <b>${esc(book(where.id).title)}</b></span> →</a>`
}
function volumeArt(b){
 const picture=b.art.startsWith('assets/')?b.art:({1:'assets/02-guardians-01.webp',2:'assets/03-start-01.webp',6:'assets/desrod9-100-01.webp',4:'assets/desrod9-072-01.webp',11:'assets/desrod9-085-01.webp',10:'assets/kyu.webp'})[b.id]
 const badge={0:'ЛОР',5:'МИР',60:'16+',9:'DR9',8:'РП',7:'СТРОЙ',12:'W.O.R.M.',3:'ЭК'}
 if(picture)return `<img src="${asset(picture)}" loading="lazy" alt="">`
 return `<div class="paper paper${b.id%4}">${motif(['rift','city','rank','rules'][b.id%4])}<strong>${badge[b.id]||'✦'}</strong></div>`
}
function bookmark(b,small=false){
 return `<button data-mark="${b.id}" class="mark${small?' smallMark':''}" aria-pressed="${marks.has(b.id)}" aria-label="Закладка · ${esc(b.title)}" title="Добавить или убрать закладку">${icon('ribbon')}${small?'':marks.has(b.id)?'В закладках':'В закладки'}</button>`
}
function catalog(){
 main.innerHTML=`<div class="wrap inside">
 <div class="catTop">${page('Библиотека','Все статьи',personal?'Статьи, справки и инструкции по созданию образов. Копия для ТОПов.':'Лор и правила Роделии, устройство корпораций и игры на сходках. Статьи и иллюстрации открываются без интернета.')}${hideKyu('books')}</div>
 <div class="find"><label>${icon('lens')}<input type="search" id="search" value="${esc(query)}" placeholder="Поиск по названию и тексту" aria-label="Искать по статьям"></label>
 <button data-filter="Закладки">${icon('ribbon')} Закладки <span>${marks.size}</span></button></div>
 <div class="filters">${['Все',...new Set(books.map(b=>b.group))].map(group=>`<button data-filter="${esc(group)}">${group}</button>`).join('')}</div>
 <div id="results" role="status"></div>
 <div class="shelf"></div>${callout()}</div>`
 for(const btn of $$('[data-filter]'))btn.onclick=()=>{category=btn.dataset.filter===category?'Все':btn.dataset.filter;listBooks()}
 $('#search').oninput=e=>{query=e.target.value;listBooks()}
 listBooks()
}
function listBooks(){
 const text=norm(query)
 const items=books.filter(b=>(category==='Все'||b.group===category||category==='Закладки'&&marks.has(b.id))&&(!text||searchable.get(b.id).includes(text)))
 $$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(category===x.dataset.filter)))
 $('.find button span').textContent=marks.size
 $('#results').textContent=`Показано ${items.length} из ${books.length}`
 $('.shelf').innerHTML=items.map(b=>{
   const at=text&&!norm(b.title).includes(text)?b.blocks.findIndex(t=>norm(t.text||t.caption||t.alt).includes(text)):-1
   let summary=esc(b.lead)
   if(at>=0){
    const t=b.blocks[at],s=(t.text||t.caption||t.alt||'').replace(/\s+/g,' ').trim(),idx=norm(s).indexOf(text),start=Math.max(0,idx-25),end=idx+text.length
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
 image.src=asset(slide.src);image.alt=slide.title;image.classList.remove('zoom')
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
 if(fromX==null||$('#light img').classList.contains('zoom'))return
 const d=fromX-e.changedTouches[0].clientX
 if(Math.abs(d)>65)showSlide(slideIndex+Math.sign(d))
}
function showPost(n){
 const [before,spoiler]=n.text.split('Внимание, дальше сюжетная развязка.')
 main.innerHTML=`<div class="wrap inside smallStory"><a class="back" href="#info">← &nbsp; К хронике</a>${page('Инфо &nbsp; / &nbsp; '+fmt(n.date),esc(n.title))}
 <p class="postBody">${esc(before.trim())}</p>
 ${spoiler?`<details class="spoiler"><summary>Показать развязку · спойлер</summary><p>${esc(spoiler.trim())}</p></details>`:''}
 <div class="album">${n.images.map((src,i)=>photo(src,n.title+' · '+(i+1))).join('')}</div>
 <div class="row ctas">${out(tg+'/'+n.id,'Пост в ТГК «Инфо»','btn')}${out(vk,'Сообщество ВК','btn')}${hot([84,85].includes(n.id)?'games':'info',[84,85].includes(n.id)?'Играть с Кью':'Все события')}</div>
 </div>`
}
const strip=s=>s.replace(/^[│|✧✦>\s◈]+/,'').replace(/[\s✧✦]+$/,'')
function tocText(t){
 if(t.includes('РАЗДЕЛ '))return t.split('\n').find(s=>s.includes('РАЗДЕЛ ')).replace(/РАЗДЕЛ (\w+) · /,'$1. ')
 return strip(t).replace(/^〖 *(.+?) *〗/,'$1 ').replace(/\s+/g,' ').trim()
}
function readingTools(b){
 return `<div class="readTools"><a class="back" href="#books">← &nbsp; Статьи</a><div class="row">${bookmark(b)}<button id="less" aria-label="Уменьшить шрифт">А−</button><button id="more" aria-label="Увеличить шрифт">А+</button></div></div>`
}
function article(b,at){
 let text='',cards='',steps=[]
 const groups=b.blocks.filter(t=>t.tag==='h2').length
 function endGallery(){if(cards){text+=`<div class="album">${cards}</div>`;cards=''}}
 b.blocks.forEach((t,i)=>{
  if(t.image){cards+=photo(t.image,t.alt,t.caption,i);return}
  endGallery()
  const heading=['h2','h3'].includes(t.tag),tid=`id="part${i}"`
  if(heading&&!/[А-ЯA-Zа-яЁё0-9]/.test(t.text))return
  if(/^[━─⌁╍┅╌╭╮╰╯✧\s]+$/.test(t.text))return
  if(b.id===2){
   const references={'ЛОР':0,'СЕТТИНГ МИРА':5,'ПРАВИЛА':9,'СТРОЙ':7,'РП-БОЙ':8,'СТЕНД БРОНИ':6,'ИГРОВЫЕ ПРОТОКОЛЫ':4,'СПОСОБЫ ЗАРАБОТКА ЭК':3}
   const names=Array.from(t.text.matchAll(/〖\s*([^〗]+?)\s*〗/g),m=>m[1]).filter(x=>Object.hasOwn(references,x))
   if(names.length){
    text+=`<div class="refs" ${tid}>${names.map(k=>`<a href="#read/${references[k]}">${esc(book(references[k]).title)} →</a>`).join('')}</div>`
    return
   }
   if(t.text.includes('WORM: РАНГИ ГРЕШНИКОВ')){
    text+=`<div class="refs" ${tid}><a href="#ranks">Ранги Грешников →</a></div>`
    return
   }
  }
  if(t.tag==='p'&&[3,4,8].includes(b.id)){
   const combatTitle=b.id===8&&/^[❶❷❸❹❺] /.test(t.text)?t.text.slice(2).split(' — ')[0]:null
   const dest=b.blocks.findIndex((y,j)=>j>i&&['h2','h3'].includes(y.tag)&&(y.text===t.text||(combatTitle&&strip(y.text)===combatTitle)))
   if(dest>=0){
    text+=`<a class="jump" ${tid} href="#read/${b.id}/${dest}">${esc(t.text)} →</a>`
    return
   }
  }
  if(b.id===12){
   const rank=t.text.match(/(?:Грейд|Ранг) ([A-Z]{1,2}1?(?:-[SWPNR])?) «/)
   if(rank){
    const code=rank[1],isCorp=rank[0].startsWith('Грейд')
    const name=rank[0].split(' «')[0]
    const cut=t.text.indexOf('. ')
    const summary=cut>0?t.text.slice(0,cut+1):t.text
    if(t.text.startsWith('❶'))steps.push({label:name+' · '+t.text.split('«')[1].split('»')[0],i})
    const link=org=>`<a href="#ranks/${org}/${code}">${({WH:'Уэстра',VE:'Вексора',CO:'Кора'})[org]} · ${code} →</a>`
    text+=`<div class="gradeText" ${tid}><h3>${esc(summary)}</h3>
     ${cut>0?`<p>${esc(t.text.slice(cut+2))}</p>`:''}
     <div class="refs"><span>Условия и вручение</span>${isCorp?link('WH')+link('VE'):link('CO')}</div></div>`
    return
   }
  }
  if(t.text.startsWith('╰┅ Сокращение')){
   text+=`<p class="orgRef" ${tid}>${esc(t.text.replace(/^╰┅ /gm,''))}</p>`
   return
  }
  if(b.id===2&&t.text.includes('ВСПОМОГАТЕЛЬНЫЕ ВСЕ ССЫЛКИ'))t={...t,text:'Полезные статьи'}

  const label=heading?tocText(t.text):''
  if(heading&&label&&(t.tag==='h2'||groups<6)&&label.length<=160)steps.push({label,i})
  let tag=t.tag==='ul'?'p':t.tag
  const content=esc(heading&&t.text.includes('РАЗДЕЛ ')?label:heading?strip(t.text):t.text)
  text+=`<${tag} ${tid}>${content}</${tag}>`
 })
 endGallery()
 let hint=b.id===3?'В старых скриншотах встречается отметка 14+. Сейчас в DR9 принимают с 16 лет.':b.id===2?'Эта памятка пригодится после вступления. Ссылки на внутренние беседы выдаёт команда DR9.':''
 const nextBook=books[(books.indexOf(b)+1)%books.length]
 main.innerHTML=`<div class="readMeter"></div><div class="wrap inside reading">${readingTools(b)}
 <div class="spread">
  <aside class="chapters"><details ${innerWidth>=900?'open':''}><summary>Оглавление</summary>
   <div><button data-scroll="-1">Начало статьи</button>${steps.map(x=>`<button data-scroll="${x.i}">${esc(x.label)}</button>`).join('')}</div></details>
   <a class="more" href="#ranks">Карта рангов →</a>
  </aside>
  <article class="story" id="paper">
   <div class="kicker">${esc(b.group)} &nbsp; / &nbsp; ${duration(b)} чтения</div><h1>${esc(b.title)}</h1>
   ${hint?`<p class="hint">${hint}</p>`:''}
   ${b.id===12?'<a class="btn" href="#ranks">Посмотреть условия на карте рангов →</a>':''}
   <section class="prose">${text}</section>
   ${[60,9,2].includes(b.id)?`<div class="writeUs"><h3>Написать о вступлении</h3>${inboxes()}</div>`:''}
   <div class="readNext"><div class="kicker">Дальше</div><a href="#read/${nextBook.id}">${esc(nextBook.title)} →</a></div>
   ${networks()}
  </article>
 </div></div>`
 let size=Number(get('font',18))
 function font(d){
  size=Math.max(15,Math.min(26,size+d));store('font',size)
  $('#paper').style.setProperty('--reading',size+'px')
  $('#more').disabled=size===26;$('#less').disabled=size===15
 }
 font(0);$('#less').onclick=()=>font(-1);$('#more').onclick=()=>font(1)
 reading={id:b.id,steps,at:-1}
 $$('.chapters button').forEach(btn=>btn.onclick=()=>{
  if(innerWidth<900)$('.chapters details').open=false
  const i=+btn.dataset.scroll
  try{history.replaceState(null,'','#read/'+b.id+(i>=0?'/'+i:''))}catch{}
  jump(i)
 })
 if(at!==undefined&&b.blocks[+at])jump(+at)
}
function jump(at){
 const target=at<0?$('#paper'):$('#part'+at)
 if(!target)return
 const token=location.hash
 let touched=false
 const stop=()=>{touched=true}
 const events=['keydown','pointerdown','wheel','touchstart']
 for(const k of events)window.addEventListener(k,stop,{once:true})
 const align=()=>{if(!touched&&token===location.hash&&target.isConnected)target.scrollIntoView({block:'start'})}
 align()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)target.animate([{backgroundColor:'#ae67ff42'},{backgroundColor:'transparent'}],{duration:1300})
 const waiting=$$('.prose img').filter(img=>img.compareDocumentPosition(target)&Node.DOCUMENT_POSITION_FOLLOWING)
 for(const img of waiting)img.loading='eager'
 Promise.allSettled([document.fonts.ready,...waiting.map(img=>img.decode())]).then(()=>requestAnimationFrame(()=>{
  align();for(const k of events)window.removeEventListener(k,stop)
 }))
}
function progress(){
 frame=0;if(!reading)return
 const article=$('#paper'),prose=$('.prose'),top=article.getBoundingClientRect().top
 $('.readMeter').style.width=Math.min(100,Math.max(0,(innerHeight-top)/Math.max(1,article.offsetHeight)*100))+'%'
 const blocks=prose.querySelectorAll('[id^=part]')
 let l=0,r=blocks.length-1,at=0
 while(l<=r){
  const n=(l+r)>>1
  if(blocks[n].getBoundingClientRect().top<=200){at=+blocks[n].id.slice(4);l=n+1}else r=n-1
 }
 if(at===reading.at)return
 reading.at=at
 if(at>0)store('place',{id:reading.id,at})
 const step=reading.steps.filter(x=>x.i<=at).pop()?.i??-1
 for(const link of $$('.chapters button'))link.classList.toggle('selected',+link.dataset.scroll===step)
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
audio.onplay=audio.onpause=reflect;reflect()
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
 pop(false);guestRanks.destroy();arcade9.destroy()
 for(const d of $$('dialog[open]'))d.close()
 slides=[];reading=null
 const [id,a,b]=location.hash.slice(1).split('/')
 const path=({read:'books',post:'info'})[id]||id||'home'
 $$('.top a').forEach(el=>{if(el.hash==='#'+path)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')})
 if(reset)window.scrollTo(0,0)
 if(id==='read'&&book(a))article(book(a),b)
 else if(id==='books')catalog()
 else if(id==='post'&&entry(a))showPost(entry(a))
 else if(id==='info')info()
 else if(id==='ranks')ranks(a,b)
 else if(id==='games')games()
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
 const anchor=target.closest('a')
 if(anchor?.hash&&anchor.getAttribute('href').startsWith('#')){
  if($('#hunt').open)$('#hunt').close()
  if(location.hash===anchor.hash){e.preventDefault();if(anchor.matches('.jump'))jump(+anchor.hash.split('/').pop());else scrollTo(0,0)}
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
 if(e.key==='Escape')pop(false)
 if($('#light').open&&['ArrowRight','ArrowLeft'].includes(e.key))showSlide(slideIndex+(e.key==='ArrowRight'?1:-1))
})
addEventListener('hashchange',()=>render())
if(personal)$('.top').insertAdjacentHTML('beforebegin','<div id="privateLabel">Личная копия для ТОПов &nbsp; · &nbsp; Не публикуй эту папку в открытом доступе</div>')
if('scrollRestoration'in history)history.scrollRestoration='manual'
render()
if(location.protocol==='file:'||window.embedded9)$('#cacheState').textContent='Локальная версия'
else if(!personal&&'serviceWorker'in navigator&&window.isSecureContext&&(location.hostname.endsWith('.github.io')||location.hostname==='localhost')){
 const label=$('#cacheState')
 label.textContent='Сохраняем для чтения без сети…'
 const fallback=()=>{label.textContent='Для чтения без сети скачай ZIP проекта'}
 navigator.serviceWorker.register('./offline.js').then(reg=>{
  if(reg.installing)reg.installing.addEventListener('statechange',e=>{if(e.target.state==='redundant'&&!reg.active)fallback()})
  return navigator.serviceWorker.ready
 }).then(()=>{label.textContent='Доступно без сети'}).catch(fallback)
}
})()
