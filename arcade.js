/* DR9 / Four offline flight routes and a rank ceremony. */
;(() => {
'use strict'
const $ = (root,sel) => root.querySelector(sel)
const TAU=Math.PI*2, clamp=(a,b,c)=>Math.max(b,Math.min(c,a))
const lowMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const sprite=()=>window.kyu9.sprite()
// Each stretch has five numbered gates. Spawning depends on the gate, not viewport width.
const sectors={
 jump:[
 ['Вход в парк','Нажми у розовой стрелки, чтобы перепрыгнуть шипы. Лови звёзды над ними.'],
 ['Розарий','Зажми прыжок над широкой клумбой. Отпусти, чтобы быстрее опуститься.'],
 ['Фонари','Под высоким шипом лети без прыжка. Над низким ищи звезду.'],
 ['Живые изгороди','У высоких кристаллов две стрелки. Прыгни у розовой и повтори прыжок в воздухе у голубой.'],
 ['Полночь','Две стрелки — двойной прыжок. Отпускай прыжок перед висячим шипом.']
 ],
 fly:[
 ['Первый просвет','Каждое нажатие даёт взмах. Лети сквозь разломы и лови звёзды в центре.'],
 ['Плавучие скалы','Скалы движутся. Следи за звездой в просвете, чтобы выбрать высоту.'],
 ['Ветер','Стрелки показывают ветер. В потоке вверх взмахивай реже, в нисходящем чаще.'],
 ['Развилка','У красного шипа два пути. За звёздой — через узкий, в обход — через широкий.'],
 ['По ту сторону','Следи за ветром. Перед развилкой реши, стоит ли лететь за звездой.']
 ],
 orbit:[
 ['Тень луны','Красный крестик сулит столкновение. Нажми, чтобы развернуться. Голубое кольцо означает безопасный путь.'],
 ['Два полюса','На кольце две опасные зоны. Выбирай ближайшую звезду.'],
 ['Дрейф','Звезда и шипы скользят по кругу. Подлетай к звезде с той стороны, куда она движется.'],
 ['Лунная дорожка','У двойной волны два удара. После первого смотри, куда сместится звезда.'],
 ['Парад звёзд','Кольцо на орбите показывает, где Кью встретит удар без разворота. Целься в звезду.']
 ],
 shift:[
 ['Первые нити','Нажми, чтобы сменить нить. Лови звёзды и уклоняйся от шипов.'],
 ['Парные узлы','Шипы встречаются парами. Перелетай на соседнюю нить сразу после первой звезды.'],
 ['Рябь','Нити идут волнами. Кью повторяет их движение. Нажимай только для смены нити.'],
 ['Переплетение','Если звезда между нитями, смени нить, когда голубая метка поравняется с Кью.'],
 ['Клубок','Следи за сериями из трёх звёзд. На голубой метке начинай перелёт через середину.']
 ]
}
const challenge={
 jump:'Двойной прыжок с начала игры. Розовая стрелка — взлёт, голубая — ещё один прыжок.',
 fly:'Скалы ближе и проходы уже. На развилке выбери, брать звезду или лететь в обход.',
 orbit:'Поймай момент для разворота, чтобы кольцо стало голубым. На двойной волне будет два удара подряд.',
 shift:'Чаще встречаются пары и тройки. У звезды между нитями нажми, когда метка дойдёт до Кью.'
}
const specialTips={
 jump:'Прыгни у розовой стрелки. Над широкой клумбой удерживай кнопку до конца ряда шипов. У высокого кристалла отпусти кнопку и нажми ещё раз у голубой стрелки. После приземления двойной прыжок снова доступен.',
 fly:'Один взмах поднимает Кью, затем он сам снижается. Следи за направлением ветра и движением скал. На развилке красный шип делит проход надвое. За обход по голубым искрам тоже дают очко, но серия звёзд прервётся.',
 orbit:'Кольцо показывает, где окажется Кью на исходе времени. Голубой контур означает безопасную посадку, красный крестик предупреждает об ударе. Звезда отмечает середину безопасной дуги. Если видишь «1 / 2», сразу после удара начнётся короткий отсчёт до второго.',
 shift:'Выбирай нить с белой звездой. Если на обеих нитях по шипу, Кью должен быть в полёте. Нажми, когда голубая метка подлетит к Кью. В этот момент смена нити станет медленнее.'
}
const goals={
 jump:['Зажги фонари в парке','Укрась аллею звёздами','Зажги весь сад'],
 fly:['Собери свет для Кью','Освети путь через разлом','Зажги звёздную тропу'],
 orbit:['Верни луне её звёзды','Собери лунный венец','Зажги созвездие Кью'],
 shift:['Сплети звёздную нить','Укрась крылья Кью','Сплети хвост кометы']
}
const sectorOf=score=>Math.min(4,Math.floor(score/5))
const printNumber=n=>String(n).padStart(2,'0')
const round=(c,x,y,w,h,r,fill)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()}
const disc=(c,x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill()}
const line=(c,x,y,X,Y,w,color)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function star(c,x,y,r,col){
 c.fillStyle=col;c.beginPath()
 for(let i=0;i<8;i++){const a=i*TAU/8,t=i%2?r*.25:r;c.lineTo(x+Math.cos(a)*t,y+Math.sin(a)*t*1.35)}
 c.fill()
}
function glow(c,x,y,r,col){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
function seeded(seed){
 return ()=>{seed=seed*16807%2147483647;return seed/2147483647}
}
const el=(p,t,cls,v)=>{const a=document.createElement(t);a.className=cls;a.textContent=v;p.append(a);return a}
// Store only the best score and star count per route. Local files and private tabs can disable storage.
const routes={jump:'Сад Мании',fly:'Разлом',orbit:'Затмение',shift:'Две нити'}
const icons={
 jump:'M12 22V15M12 15Q4 14 3 6L8 9L12 2L16 9L21 6Q20 14 12 15ZM12 21L5 17M12 21L19 17',
 fly:'M3 2L6 10L10 6L11 2M21 22L18 14L14 18L13 22M3 18Q10 10 20 7M15 5L21 7L18 12',
 orbit:'M12 4A8 8 0 1 1 11.99 4M5 11Q-5 24 13 14Q27 5 19 6M4 2V8M1 5H7',
 shift:'M2 7Q6 1 12 7T22 7M2 17Q6 11 12 17T22 17M16 2V6M14 4H18'
}
const symbol=d=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55" aria-hidden="true"><path d="'+d+'"/></svg>'
const starBest={},best9={}
const key=id=>'dr9.kyu.v1.'+id
let durable=true
function readBest(id){
 starBest[id]??=0;best9[id]??=0
 try{
  const total=Number(localStorage.getItem(key(id)+'.stars'))
  if(Number.isSafeInteger(total)&&total>=0)starBest[id]=Math.max(total,starBest[id])
  const n=Number(localStorage.getItem(key(id)))
  if(Number.isSafeInteger(n)&&n>=0)best9[id]=Math.max(n,best9[id])
 }catch{durable=false}
}
function saveBest(id,n){
 if(n<=best9[id])return
 readBest(id)
 if(n<=best9[id])return
 best9[id]=n
 try{localStorage.setItem(key(id),String(n))}catch{durable=false}
}
let quit=null,exitScene=null
function destroy(){quit?.();quit=null;exitScene?.();exitScene=null}
function mount(container){
 destroy()
 let expert=false
 const profile=(id=kind)=>expert?id+'.expert':id
 const pressure=n=>clamp((n-20)/35,0,1)
 for(const id of Object.keys(routes)){readBest(id);readBest(id+'.expert')}
 container.innerHTML=`
 <section class="a9">
  <div class="a9difficulty">
   <div role="group" aria-label="Сложность игры">
    <button type="button" class="a9btn" data-difficulty="normal" aria-pressed="true">Обычный</button>
    <button type="button" class="a9btn" data-difficulty="expert" aria-pressed="false">Эксперт</button>
   </div>
   <span data-rule aria-live="polite"></span>
  </div>
  <div class="a9hero">
   <div class="a9choices" role="group" aria-label="Маршруты Кью"></div>
  </div>
  <div class="a9panel a9game">
    <div class="a9hud">
     <div class="a9route">
      <span class="a9label" data-sector></span><strong data-street></strong>
     </div>
     <div class="a9quest">
      <span data-goal></span><strong>✦ <span data-stars></span></strong>
     </div>
     <div class="a9metric"><span class="a9label">Счёт</span><strong data-score>0</strong></div>
     <div class="a9metric best"><span class="a9label">Рекорд</span><strong data-best>0</strong></div>
     <div class="a9combo" title="Звёзды подряд">
      <span data-streak role="img">✦ × 0</span>
     </div>
     <div class="a9actions">
      <button class="a9btn" data-pause type="button" aria-label="Пауза" title="Пауза"><span>Пауза</span></button>
      <button class="a9btn" data-wide type="button" aria-label="Развернуть игру" aria-pressed="false" title="Развернуть игру">
       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg>
      </button>
     </div>
    </div>
    <div class="a9progress" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <div class="a9screen" tabindex="0" role="button" aria-label="Игровое поле. Нажми для взлёта.">
     <canvas aria-hidden="true"></canvas>
     <div class="a9overlay" hidden aria-live="polite"><b></b><span></span><em></em></div>
    </div>
    <div class="a9bar"><p class="a9tip" aria-live="polite"></p><button class="a9btn a9hot" type="button" data-play>Играть</button></div>
   </div>
   <p class="a9notice" role="status"></p>
   <details class="a9panel a9guide"><summary>Как играть <span data-level></span></summary>
    <p class="a9desc" data-how></p>
    <p class="a9desc" data-expert></p>
    <div data-map></div>
    <p class="a9desc">Пройденное препятствие или удар волны дают одно очко. Каждые пять очков открывают уровень. После 20 очков темп растёт до 55, а дальше можно лететь без конца.</p>
    <p class="a9desc">Собирай звёзды подряд, чтобы продлить серию. Если пропустишь звезду, серия прервётся. При столкновении полёт закончится.</p>
    <p class="a9desc">У каждой игры есть своя цель. Собери нужное число звёзд за один полёт. В следующем полёте тебя ждёт новая цель. <span data-history></span></p>
    <p class="a9desc">Коснись поля или нажми пробел либо ↑. Клавиша P ставит полёт на паузу и возобновляет его. Для смены режима во время полёта сначала нажми паузу.</p>
    <p class="a9desc" data-local></p>
   </details>
 </section>`
 const root=$(container,'.a9'),q=sel=>$(root,sel),field=q('.a9screen'),canvas=q('canvas'),c=canvas.getContext('2d')
 const pauseBtn=q('[data-pause]'),playBtn=q('[data-play]'),info=q('.a9notice')
 const overlay=q('.a9overlay')
 const H=370,ground=H-41,rest=ground-36,wide=q('[data-wide]'),progress=q('.a9progress')
 const radius=14
 let airJump=false,phase=0,flap=0,flair='',flash=0,finishNote='',startBest=0,sector=-1,gate=0,pace=0
 const isWide=()=>root.classList.contains('a9wide')
 let w=700,x=105,y,v,kind='jump',fly=false,raf=0,mode='idle',was=0,clock=0,score=0,obstacles=[],distance=0,holding=false,dust=[],layers=[],sky
 let buffered=0,alive=true,nextGap=0,endedAt=0,livePage=true
 const listener=new AbortController(),on=(a,t,fn)=>a.addEventListener(t,fn,{signal:listener.signal})
 const valid=()=>alive&&root.isConnected
 const reduced=lowMotion()
 const items={}
 for(const [id,name] of Object.entries(routes)){
  const b=el(q('.a9choices'),'button','a9btn','');b.type='button';b.dataset.g=id
  b.innerHTML=symbol(icons[id])
  el(b,'span','',name)
  const result=el(b,'b','a9pb','')
  items[id]={b,result,name}
 }
 const goalBadge=q('[data-stars]'),goalName=q('[data-goal]'),goalDots=q('[data-streak]')
 let stars=0,streak=0,runGoal=3,completed=false,bestStreak=0,spark=0
 function newGoal(){
  stars=streak=bestStreak=spark=0;completed=false
  const best=starBest[profile()]||0
  runGoal=best<3?3:best<7?7:best<12?12:best+1
  goalName.textContent=runGoal>12?'Побей свой рекорд звёзд':goals[kind][[3,7,12].indexOf(runGoal)]
  q('[data-history]').textContent=best?'Рекорд звёзд за полёт — '+best+' ✦.':'Первая цель — три звезды.'
  refreshGoal()
 }
 function refreshGoal(){
  goalBadge.textContent=stars+(completed?' ✓':' / '+runGoal)
  goalDots.setAttribute('aria-label','Звёзд подряд — '+streak)
  root.classList.toggle('has-prize',completed)
  goalDots.textContent='✦ × '+streak
 }
 function point(perfect,px,py){
  score++;saveBest(profile(),score)
  if(perfect){
   stars++;streak++;bestStreak=Math.max(streak,bestStreak);spark=.72
   if(stars>starBest[profile()]){
    starBest[profile()]=stars
    try{localStorage.setItem(key(profile())+'.stars',String(stars))}catch{durable=false}
   }
   if(!reduced){
    for(let i=0;i<14;i++){
     const a=TAU*i/14,u=42+Math.random()*106
     dust.push({x:px,y:py,vx:Math.cos(a)*u,vy:Math.sin(a)*u,life:.56,col:i%2?'#ff3bac':'#fff4ff'})
    }
   }
   if(streak>1){announce('Идеально  ✦ × '+streak);flash=.7}
   else{announce('Звезда  +1');flash=.5}
   if(stars===runGoal){
    completed=true
    goalName.textContent='Цель выполнена'
    announce('Цель выполнена!');flash=1.5
   }
  }else if(streak){streak=0}
  refreshGoal();records();route()
 }
 function records(){
  let open=0
  for(const [id,{b,result,name}] of Object.entries(items)){
   const n=best9[profile(id)]
   result.textContent=n||''
   b.title=name+' · Рекорд '+n
   b.setAttribute('aria-label',b.title)
   open+=sectorOf(n)+1
  }
  q('[data-level]').textContent='Открыто '+open+' / 20'
  q('[data-local]').textContent=durable?'Рекорды сохраняются отдельно для каждого маршрута и режима в этом браузере.':'Браузер запретил сохранение. Рекорды останутся до обновления страницы.'
 }
 function announce(text){flair=text;flash=1.15}
 function route(){
  const index=sectorOf(score),newZone=index!==sector
  sector=index
  const [name,tip]=sectors[kind][sector]
  if(newZone){
   q('[data-sector]').textContent=(expert?'★ ':'')+'Ур. '+printNumber(sector+1)
   q('[data-street]').textContent=name
   q('.a9tip').textContent=expert&&index===0?challenge[kind]:tip
   root.querySelectorAll('.a9step').forEach((el,i)=>el.classList.toggle('current',i===sector))
   if(mode==='run'&&score&&!(stars===runGoal&&flash>1.3)){announce('Уровень '+(sector+1)+' · '+name);flash=1.1}
  }
  ;[...progress.children].forEach((el,i)=>el.classList.toggle('done',i<score%5||sector===4))
  q('[data-score]').textContent=String(score)
  q('[data-best]').textContent=String(best9[profile()])
 }
 function pauseHint(){
  if(kind==='orbit'){
   const safe=impact(theta+direction*ring.omega*roundTime-ring.angle)>=ring.half+.06
   return safe?'Кью на безопасной траектории. До удара можно не менять направление.':'Сейчас Кью летит к шипу. Нажми на поле в полёте для разворота.'
  }
  if(kind==='shift'){
   const next=tracks.find(t=>!t.passed)
   if(next?.middle)return 'Следующая звезда между нитями. Нажми у голубой метки.'
   return next?.side===1?'Следующая звезда на верхней нити.':'Следующая звезда на нижней нити.'
  }
  const o=obstacles.find(o=>!o.passed)
  if(fly){
   if(o?.fork)return 'Облети центральный шип. Путь за звездой чуть уже, путь по голубым искрам чуть шире.'
   if(o?.flow)return o.flow<0?'Дальше ветер вверх. Взмахивай реже.':'Ветер тянет вниз. Взмахивай чаще.'
   if(o?.type==='lock')return 'Следующий проход то шире, то уже. Держись ближе к центру.'
   return 'Кью снижается сам. Каждый взмах возвращает его наверх.'
  }
  if(o?.type==='high')return 'Шип висит в воздухе. Пройди под ним без прыжка.'
  if(o?.type==='crown')return 'Впереди высокий кристалл. Прыгни у розовой стрелки и повтори прыжок у голубой.'
  if(o?.type==='bridge')return 'Впереди длинный ряд шипов. Удерживай кнопку прыжка, чтобы пролететь над ними.'
  return 'Дождись розовой стрелки под Кью и нажми для прыжка.'
 }
 function update(){
  const running=mode==='run',paused=mode==='pause',done=mode==='over'
  overlay.hidden=!paused&&!done
  q('.a9overlay b').textContent=paused?'Пауза':score>startBest?'Новый рекорд!':'Полёт завершён'
  q('.a9overlay span').textContent=paused?'Нажми для продолжения':'Счёт '+score+'   /   ✦ '+stars+'   /   Серия '+bestStreak
  q('.a9overlay em').textContent=paused?pauseHint():finishNote
  for(const btn of root.querySelectorAll('[data-difficulty]')){
   btn.disabled=running
   btn.setAttribute('aria-pressed',String((btn.dataset.difficulty==='expert')===expert))
  }
  q('[data-rule]').textContent=paused?'Смена режима начнёт новый полёт':expert?'Сложные препятствия с первого уровня':'Рекорды режимов считаются отдельно'
  pauseBtn.disabled=!running&&!paused
  root.dataset.phase=mode
  const pauseLabel=paused?'Продолжить':'Пауза'
  pauseBtn.title=pauseLabel
  pauseBtn.setAttribute('aria-label',pauseLabel)
  pauseBtn.innerHTML=symbol(paused?'M6 4L20 12L6 20Z':'M8 5V19M16 5V19')+'<span>'+pauseLabel+'</span>'
  playBtn.textContent=paused?'Продолжить':running?({fly:'Взмах',jump:'Прыжок',orbit:'Разворот',shift:'Смена'})[kind]:done?'Ещё раз':'Играть'
  playBtn.dataset.icon=paused||mode==='idle'?'play':done?'retry':'move'
  field.setAttribute('aria-label','Игровое поле. '+playBtn.textContent)
  route()
 }
 // Build each night scene once. The contours and stars are separate from the
 // physics, so a change of window size never changes the time to the next beat.
 function plate(width=w){
  const sheet=document.createElement('canvas')
  sheet.width=width;sheet.height=H
  return sheet.getContext('2d')
 }
 function poly(ctx,fill,...coords){
  ctx.fillStyle=fill;ctx.beginPath()
  for(let i=0;i<coords.length;i+=2)ctx.lineTo(coords[i],coords[i+1])
  ctx.closePath();ctx.fill()
 }
 function stitch(ctx,px,py,scale,data,palette){
  ctx.save();ctx.translate(Math.round(px),Math.round(py));ctx.scale(scale,scale)
  data.forEach((s,j)=>{
   for(let i=0;i<s.length;i++){
    const ink=palette[s[i]]
    if(ink){ctx.fillStyle=ink;ctx.fillRect(i,j,1,1)}
   }
  })
  ctx.restore()
 }
 // Ink-like, tapered interference bands. Different bend profiles for the four routes.
 function ripple(ctx,pass){
  const orbit=kind==='orbit',shift=kind==='shift',jump=kind==='jump'
  ctx.save();ctx.scale(w/1040,1)
  if(pass===1){ctx.translate(1040,370);ctx.scale(-1,-1)}
  const steps=48
  for(let i=0;i<steps;i++){
   const k=i/(steps-1),a=Math.pow((Math.sin(k*27+.5)+1)*.5,2)
   ctx.beginPath()
   for(let t=-14;t<1060;t+=4){
    const u=t/1040
    const base=jump?165-115*u:orbit?38+144*u:shift?12+30*u:180-145*u
    let x1=t,y1=base
    if(shift){
     y1+=Math.sin(u*11+2*k)*32+Math.cos(u*6+k*2)*18+60*k
    }else{
     const sw=orbit?2.54:jump?1.38:2.05
     x1=t+Math.sin(k*2.7+u*17)*sw*34+Math.sin(u*10+k*1.7)*sw*30
     y1+=Math.sin(k*2.74+u*13)*sw*38+Math.sin(u*16+k)*sw*23+(k-.22)*95
    }
    ctx.lineTo(x1,y1)
   }
   ctx.lineWidth=i%8===0?2.2:.88
   ctx.globalAlpha=(.16+.43*a)*Math.pow(Math.sin(Math.PI*k),.7)*(pass?.58:1)
   ctx.strokeStyle=i%8===0?'#7521e6':i%4?'#5c0ba1':'#a421ec';ctx.stroke()
  }
  ctx.restore()
 }
 function lamp(ctx,x,h){
  const y=ground-h
  ctx.fillStyle='#0a0417';ctx.fillRect(x-4,y+12,8,h)
  ctx.fillStyle='#522470';ctx.fillRect(x-3,y+12,1,h)
  glow(ctx,x,y,53,'#bf41f289')
  stitch(ctx,x-13,y-26,2,[
   '......4......','......3......','.....111.....','....12121....',
   '...1212121...','..121222121..','.12122222121.','1222222222221',
   '.11111111111.','..133333331..','..123454321..','..123454321..',
   '..123454321..','...1345431...','...1234321...','...1111111...',
   '....12221....','.....131.....','....12221....'
  ],{1:'#100822',2:'#542078',3:'#ae47bd',4:'#ffa2eb',5:'#ffdcff'})
  star(ctx,x,y-27,3.8,'#ce9afb')
  for(let k=0;k<4;k++){
   ctx.fillStyle=k%2?'#10071f':'#33124e';ctx.fillRect(x-7-2*k,ground-6*(4-k),14+4*k,6)
  }
 }
 function grove(){
  const f=plate(576)
  for(let i=0;i<576;i+=12){
   const t=Math.sin(i/50)+Math.sin(i/17),top=ground-55+t*5
   f.fillStyle='#190931';f.fillRect(i,top,3,ground-top)
   poly(f,'#351351',i+1,top-12,i+5,top-4,i+1,top,i-2,top-4)
  }
  for(const a of [28,44,47]){
   f.fillStyle='#200d36';f.fillRect(0,ground-a,576,2)
  }
  lamp(f,48,148);lamp(f,336,148)
  for(let i=0;i<576;i+=6){
   f.fillStyle='#190630'
   f.fillRect(i,ground-14+Math.sin(i*.7)*5,6,24)
   f.fillStyle='#34135b';f.fillRect(i,ground-14+Math.sin(i*.7)*5,4,3)
  }
  return f.canvas
 }
 function stage(){
  const f=plate(),rand=seeded(({jump:67,fly:95,shift:143,orbit:49})[kind]),jump=kind==='jump'
  f.fillStyle='#050309';f.fillRect(0,0,w,H)
  ripple(f,0);ripple(f,1)
  if(jump){
   // Silhouettes of Pandemonium, far across the water.
   for(let a=-10;a<w;){
    const d=10+Math.floor(rand()*20),h=Math.floor(26+rand()*65+Math.cos(a/44)*19),top=ground-40-h
    f.fillStyle='#120921';f.fillRect(a,top,d,ground-top)
    if(rand()>.6){f.fillRect(a+2,top-6,d*.6,7);f.fillRect(a+6,top-26,1,22)}
    f.fillStyle='#49265a'
    for(let b=top+4;b<ground-65;b+=7)for(let k=a+3;k<a+d-2;k+=5)if(rand()>.85)f.fillRect(k,b,2,3)
    a+=d
   }
  }
  for(let i=0;i<w*.37;i++){
   const px=Math.floor(rand()*w),py=Math.floor(rand()*H)
   if(i%27===0)star(f,px,py,rand()*5+2,i%2?'#ab52e5':'#e4beff')
   else{f.fillStyle=i%4?'#e7c7ff60':'#9764cd';f.fillRect(px,py,i%7?1:2,i%7?1:2)}
  }
  if(jump||fly){
   const cx=w*(jump?.71:.37),cy=jump?86:135,r=clamp(w*.053,27,54)
   f.save();f.translate(cx,cy);f.rotate(-.27)
   for(let i=0;i<8;i++){
    f.beginPath();f.ellipse(0,0,r*(2.54+i*.12),r*(.43+.075*i),0,0,TAU)
    f.strokeStyle=jump?'#9944da6b':'#6d38be67';f.lineWidth=1;f.stroke()
   }
   f.restore()
   star(f,cx-r*1.8,cy+r*.35,r*.26,'#6727ba')
   star(f,cx+r*.62,cy-r*.2,r*.91,jump?'#9924bd':'#6119a2')
   star(f,cx+r*.62,cy-r*.2,r*.48,'#150525')
   star(f,cx-r*.55,cy+r*.31,r*.29,'#c661df')
  }
  // Restrained print grain and pixel glints are baked in, never animated noise.
  for(let i=0;i<w*32;i++){
   f.fillStyle=i%2?'#d190ff09':'#0501123d'
   f.fillRect(Math.floor(rand()*w),Math.floor(rand()*H),2,1)
  }
  sky=f.canvas
  layers=jump?[grove()]:[]
 }
 function background(){
  c.drawImage(sky,0,0)
  for(let j=0;j<w/70;j++){
   const a=j*1.27+clock*1.7
   const px=(j*183+36-(distance*.066+clock*1.65)%w+w)%w,py=22+(j*73)%323
   star(c,px,py,Math.pow(.5+.5*Math.cos(a),3)*4+.8,j%4?'#dcbfff':'#eb4ac0')
  }
  if(layers.length){
   const f=layers[0],off=(distance*.45+clock*2.6)%f.width
   for(let i=-off;i<w;i+=f.width){
    c.drawImage(f,i,0)
    if(stars)for(let k=0;k<2;k++){
     const px=i+48+k*288,py=ground-148
     glow(c,px,py,36+spark*25,completed?'#ff0676e6':'#ff0996a8')
     star(c,px,py,3.8+spark*4,'#ffe9fe')
     if(stars>1)for(let t=0;t<Math.min(stars,5);t++){
      const a=clock+t*TAU/5
      star(c,px+Math.cos(a)*21,py+Math.sin(a)*8,1.9,'#ffd7fa')
     }
    }
   }
  }
 }
 function measure(){
  const box=field.getBoundingClientRect();if(!box.width||!box.height)return
  const dpr=Math.min(2,window.devicePixelRatio||1)
  canvas.width=Math.round(box.width*dpr);canvas.height=Math.round(box.height*dpr)
  let newW=Math.round(H*box.width/box.height),newX=clamp(newW*.22,73,170)
  for(let o of obstacles)o.x+=newX-x
  for(let p of dust)p.x+=newX-x
  w=newW;x=newX;c.setTransform(canvas.width/w,0,0,canvas.height/H,0,0)
  stage();if(mode==='idle'){reset();route()}paint()
 }
 const special=()=>kind==='orbit'||kind==='shift'
 let theta,direction,roundTime,wave,ring,rail,target,change,origin,tracks,trails,crossTime
 function spawnWave(echo=false){
  const n=score,lev=sectorOf(n),rush=pressure(n),pattern=n%5
  const pair=!echo&&n>=(expert?2:15)&&n%5===2
  const duration=(echo?1.06:[2.15,1.9,1.7,1.52,1.4][lev])*(expert?.84:1)*(1-rush*.14)
  const omega=[1.09,1.26,1.46,1.66,1.92][lev]*(expert?1.22:1)*(1+rush*.18)*(echo?1.22:1)
  const drift=lev>=2||expert?(n%2?1:-1)*(.42+lev*.06+rush*.18):0
  const count=echo?2:lev===0?(expert?2:1):lev===1?2:lev===2?1:lev===3?2:(n%3===0?3:2)
  // Vary the safe line relative to the trajectory. The intended reversal always
  // falls between 22% and 74% of the countdown, including a short second pulse.
  const bias=pattern===2||n%7===4?Math.PI/count:Math.sin(n*2.7)*.21
  let angle=theta+omega*duration*direction+bias
  if(n>=5||expert){
   const f=.48+.255*Math.sin(n*1.89+.4)
   const coast=n%7===4||n%6===1
   angle=theta+omega*duration*direction*(coast?1:1-2*f)-Math.PI/count
  }
  const half=(count===1?(lev===0?.81:1.04):count===2?.665:.48)+(expert?.085:0)+rush*.064
  ring={duration,omega,drift,count,angle,half,pair,echo}
  roundTime=duration
 }
 function spawnTrack(t){
  const n=wave++,level=sectorOf(n)
  let side=[1,-1,1,1,-1,-1,1,-1,-1,1,1,-1,1,-1,1,1,-1,-1,1,-1,-1,1,1,-1,1,-1,1][n%27]
  const middle=n>=(expert?3:15)&&n%6===3
  const flip=!middle&&level>=3&&(n%3===0||n%5===1)
  if((expert||level===4)&&n%6<3)side=n%6===1?-1:1
  tracks.push({n,t,side,flip,middle,passed:false})
 }
 function resetSpecial(){
  trails=[];direction=1;theta=Math.PI*.7;rail=target=origin=1;change=1;crossTime=.206
  wave=0;tracks=[]
  spawnWave();spawnTrack(1.7)
  for(let i=0;i<4;i++)addTrack()
 }
 function addTrack(){
  const pre=tracks.at(-1),lev=sectorOf(pre.n)
  const burst=(expert||lev===4)&&pre.n%6<2
  const base=burst?.54:lev>=1&&pre.n%5===1?.71-lev*.044:[1.32,1.19,1.05,.95,.84][lev]
  const gap=pre.middle||pre.n%6===2?Math.max(.79,base*(expert?.79:1)):Math.max(.416,base*(expert?.82:1)*(1-.18*pressure(pre.n)))
  spawnTrack(pre.t+gap)
 }
 function specialAction(){
  flap=.33
  if(kind==='orbit')direction*=-1
  else {
   const next=tracks.find(t=>!t.passed)
   crossTime=next?.middle&&next.t<.55?.41:.206
   origin=rail;target*=-1;change=0
  }
 }
 function waveAngle(){return ring.angle-ring.drift*roundTime}
 function impact(offset){
  const d=offset*ring.count
  return Math.abs(Math.atan2(Math.sin(d),Math.cos(d))/ring.count)
 }
 function specialPhysics(dt){
  if(kind==='orbit'){
   theta+=ring.omega*direction*Math.min(dt,roundTime);roundTime-=dt
   if(roundTime<=0){
    const dist=impact(theta-ring.angle),r=Math.min(123,w*.34)
    if(dist<ring.half+.06)return finish('К концу отсчёта окажись на светлой дуге, подальше от шипов.')
    point(dist>Math.PI/ring.count-(expert?.245:.33),w/2+Math.cos(theta)*r,H/2+Math.sin(theta)*r)
    spawnWave(ring.pair)
   }
  }else{
   change=Math.min(1,change+dt/crossTime)
   rail=origin+(target-origin)*change*change*(3-2*change)
   for(const t of tracks){
    t.t-=dt
    if(!t.passed&&t.t<=0){
     const collided=t.middle?Math.abs(rail)>.79:t.side*rail>-.08
     if(collided)return finish(t.middle?'Нажми у голубой метки, чтобы пройти между двумя шипами.':'Перелети на нить со звездой чуть раньше.')
     t.passed=true;point(t.middle?Math.abs(rail)<.52:rail*t.side<-.87,x,lane(rail,x))
    }
   }
   if(tracks[0].t<-.78){tracks.shift();addTrack()}
  }
 }
 function arc(cx,cy,r,a,b,width,color){
  c.beginPath();c.arc(cx,cy,r,a,b);c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 function gem(cx,cy,size=1){
  const u=Math.sin(clock*4+cx*.01)
  glow(c,cx,cy,34*size,'#bb5bff8c')
  c.save();c.translate(cx,cy);c.scale(size,size)
  c.beginPath();c.moveTo(0,-21-u*2);c.lineTo(15,0);c.lineTo(0,21+u*2);c.lineTo(-15,0);c.closePath()
  c.lineWidth=1;c.strokeStyle='#ffb8f685';c.stroke()
  stitch(c,-13,-17,2,[
   '......4......','......4......','......4......','.....141.....','.....342.....','.....343.....',
   '....13431....','...1344431...','4444444444444','...1344431...','....13431....',
   '.....343.....','.....242.....','.....141.....','......4......','......4......','......4......'
  ],{1:'#b055f3',2:'#9139d2',3:'#eab7ff',4:'#fff8ff'})
  star(c,12,-13-u*3,2,'white');c.restore()
 }
 function thorn(cx,cy,size=1){
  c.save();c.translate(cx,cy);c.scale(size,size)
  glow(c,0,0,39,'#fa008855')
  stitch(c,-21,-21,2,[
   '..........4..........','..........4..........','.........242.........','.........343.........',
   '....4....343....4....','.....4..23432..4.....','......433343334......',
   '......323222323......','.....23321112332.....','..23343211111234332..','444444421111124444444',
   '..23343211111234332..','.....23321112332.....','......323222323......','......433343334......',
   '.....4..23432..4.....','....4....343....4....','.........343.........','.........242.........',
   '..........4..........','..........4..........'
  ],{1:'#190016',2:'#6f014c',3:'#db0075',4:'#ff49a9'})
  c.restore()
 }
 function pilot(px,py,mirror,tilt,span){
  const ratio=span/94
  glow(c,px,py,ratio*58,'#b576efa4')
  c.save();c.translate(px,py);c.rotate(tilt);c.scale(mirror?-1:1,1)
  c.shadowBlur=1.6*canvas.width/w;c.shadowColor='#fedaff';window.kyu9.draw(c,0,0,span,phase);c.restore()
  if(spark>0&&!reduced){
   const f=spark/.72
   for(let j=0;j<7;j++){
    const a=TAU*j/7+phase*.025,l=35+42*(1-f)
    star(c,px+l*Math.cos(a),py+l*Math.sin(a),4.5*f,j%2?'#ff68c0':'#ffd9f6')
   }
  }
 }
 function orbitView(){
  const cx=w/2,cy=H/2,r=Math.min(123,w*.34),f=roundTime/ring.duration,a=waveAngle()
  const at=(ang,len=r)=>[cx+Math.cos(ang)*len,cy+Math.sin(ang)*len]
  const atStar=Math.PI/ring.count
  c.save();c.translate(cx,cy);c.rotate(-.27)
  for(let j=0;j<14;j++){
   c.beginPath();c.ellipse(0,0,170+j*11,39+j*4,0,0,TAU)
   c.strokeStyle=j%3?'#8c32da4d':'#bb55eb5a';c.lineWidth=1;c.stroke()
  }
  c.restore()
  disc(c,cx,cy,r-4,'#080311ad')
  arc(cx,cy,r,0,TAU,2,'#d7bcff')
  arc(cx,cy,r-8,0,TAU,1,'#9555c0')
  for(let i=0;i<60;i++)line(c,...at(i*TAU/60,r-20),...at(i*TAU/60,r-(i%5?16:12)),1,'#af63df88')
  for(let i=0;i<ring.count;i++){
   const ang=a+TAU*i/ring.count,p=ang-ring.half,q=ang+ring.half
   arc(cx,cy,r,p,q,13,'#730052')
   arc(cx,cy,r,p,q,3,'#ff1591')
   arc(cx,cy,r+f*72,p,q,1.8,'#ff65b6c4')
   for(let j=-1;j<=1;j++)thorn(...at(ang+j*ring.half),j?.65:.85)
   gem(...at(ang+atStar),1.1)
  }
  // Show the projected landing point; the marker follows reversals instantly.
  const future=theta+direction*ring.omega*roundTime
  const safe=impact(future-ring.angle)>=ring.half+.06
  const [fx,fy]=at(future)
  arc(fx,fy,12,0,TAU,2.4,safe?'#82ebff':'#ff699f')
  if(!safe){line(c,fx-4,fy-4,fx+4,fy+4,2,'#ffbaba');line(c,fx-4,fy+4,fx+4,fy-4,2,'#ffbaba')}
  disc(c,cx,cy,58,'#170724')
  disc(c,cx,cy,55,'#08040f')
  arc(cx,cy,55,-Math.PI/2,TAU*f-Math.PI/2,3,f<.28?'#ff3d9d':'#db92ff')
  if(ring.echo||ring.pair){
   c.fillStyle='#9eeaff';c.font='bold 14px monospace';c.textAlign='center'
   c.fillText(ring.pair?'1 / 2':'2 / 2',cx,cy-21)
  }else star(c,cx,cy-27,5,'#ff5db4')
  for(let i=0;i<Math.min(12,stars);i++){
   const a=TAU*i/12-Math.PI/2
   star(c,cx+Math.cos(a)*55,cy+Math.sin(a)*55,4,'#fff0ff')
  }
  c.fillStyle='#ffe9ff';c.font='800 24px Unbounded,Arial';c.textAlign='center';c.textBaseline='middle'
  c.fillText(roundTime.toFixed(1),cx,cy+3)
  c.fillStyle='#bf84cd';c.font='bold 10px monospace';c.fillText('СЕК',cx,cy+27)
  ribbon(p=>at(p.a))
  const [x0,y0]=at(theta)
  const mirror=direction*Math.sin(theta)>0
  pilot(x0,y0,!mirror,Math.cos(theta)*direction*.17,mode==='idle'?105:82)
 }
 const lane=(side,px)=>185+side*76+(score>=10?Math.sin((px-x)/103+clock*2.4)*22:0)
 function ribbon(getPosition){
  if(reduced||!trails.length)return
  if(streak>0){
   c.beginPath()
   for(let i=0;i<trails.length;i++)c.lineTo(...getPosition(trails[i]))
   c.lineWidth=streak>2?4:2;c.strokeStyle=streak>=3?'#ff58b2a1':'#de7eff78';c.stroke()
  }
  for(const p of trails)star(c,...getPosition(p),Math.max(0,4-(clock-p.time)*12),'#ffeaff')
 }
 function railsView(){
  const travel=clamp((w-x)/1.92,145,320)
  for(const s of [-1,1]){
   const col=s<0?'#b879ff':'#fe81e6'
   for(let i=0;i<5;i++){
    c.beginPath()
    for(let px=0;px<=w+14;px+=10)c.lineTo(px,lane(s,px)+s*i*(1.9+Math.sin(.016*px+i*.5+clock*1.52)*1.32))
    c.strokeStyle=i?col+'51':col;c.lineWidth=i?1:1.75;c.stroke()
   }
   for(let i=0;i<w+50;i+=48){
    const px=i-(distance*.75)%48
    c.fillStyle=col;c.fillRect(px-1.5,lane(s,px)-1.5,3,3)
   }
  }
  for(const t of tracks){
   const px=x+t.t*travel
   if(px>w+40||px<-44||t.passed)continue
   if(t.middle){
    const mark=px-.205*travel
    line(c,px,lane(-1,px),px,lane(1,px),1.25,'#57d6ff99')
    for(const s of [-1,1]){
     thorn(px,lane(s,px),1.17)
     const my=lane(s,mark)
     for(const z of [-1,1])line(c,mark+z*9,my-10*s,mark,my-2*s,3,'#87efff')
     glow(c,mark,my,19,Math.abs(t.t-.205)<.11?'#b4ffffcc':'#6addff75')
    }
    const mid=lane(0,px)
    arc(px,mid,24,0,TAU,1.8,'#94ecff')
    gem(px,mid,1.1)
    continue
   }
   const dy=t.flip?clamp((t.t-.5)/.43,0,1):0,side=t.side*Math.cos(dy*Math.PI)
   if(t.flip&&dy>0)line(c,px,lane(side,px),px,lane(t.side,px),1,'#ff7cb566')
   if(t.flip&&dy>.6)thorn(px,lane(t.side,px),.55)
   thorn(px,lane(side,px),1.28)
   gem(px,lane(-t.side,px),1.13)
  }
  ribbon(p=>{
   const px=x-(clock-p.time)*travel
   return [px,lane(p.r,px)]
  })
  pilot(x,lane(rail,x),true,(target-rail)*.18,mode==='idle'?108:93)
 }
 function spire(px,py,d,h,sign,lock){
  if(h<4)return
  c.save();c.translate(px,py);c.scale(1,sign)
  const m=d/2,tip=Math.min(h*.7,50),k=lock?'#ff0079':'#ab1b80'
  c.fillStyle='#150421';c.fillRect(0,tip,d,h-tip)
  poly(c,'#19092b',0,tip,m,0,d,tip)
  poly(c,'#490745',0,tip,m,0,m-3,h,0,h)
  poly(c,'#7f1166',0,tip,m,0,m-5,tip*.71)
  poly(c,k,m,0,d,tip,m+5,tip*.73)
  poly(c,'#330e55',m+5,tip*.73,d,tip,d,h)
  line(c,0,tip,m,0,2,'#ff4aaf')
  line(c,m,0,d,tip,1.6,'#ed019e')
  line(c,m,0,m-4,tip*.71,2,'#ffadd5')
  line(c,d,tip,d,h,1,'#bb369e')
  for(let i=tip+6;i<h;i+=14){
   c.fillStyle='#d837948e';c.fillRect(2,i,4,3)
   c.fillStyle='#8727c359';c.fillRect(d-10,i,7,3)
  }
  star(c,m,0,4.8,'#ff6fb7');c.restore()
 }
 function jewelY(o){
  if(fly)return o.center+(o.fork?o.fork*54:0)
  if(o.type==='crown')return rest-151
  if(o.type==='high')return rest
  return rest-(o.type==='bridge'?80:o.type==='lift'?87+(o.height-53)*.48:85)
 }
 function marker(o,second=false){
  const wait=second?.34:o.type==='crown'?.74:o.type==='bridge'?.56:.41
  const px=o.x+o.width*.5-pace*wait,hot=Math.abs(px-x)<pace*.105
  if(hot)glow(c,px,ground,48,'#ff3dacc9')
  line(c,px-23,ground,px+23,ground,4,hot?'#fff':second?'#78dcff':'#ff158e')
  for(let j=0;j<2;j++){
   const py=ground+10+j*8,ink=hot?'#fff':second?'#78dcff':'#ff60b8'
   line(c,px-8,py+6,px,py,3,ink);line(c,px+8,py+6,px,py,3,ink)
  }
 }
 function way(){
  const idle=mode==='idle'
  if(!fly){
   c.fillStyle='#080410';c.fillRect(0,ground,w,H-ground)
   line(c,0,ground,w,ground,2,'#8e35b1')
   for(let i=-distance%44;i<w;i+=44){
    c.fillStyle='#37144b';c.fillRect(i+2,ground+6,38,2);c.fillRect(i,ground+9,1,16)
    c.fillStyle='#220c33';c.fillRect(i+19,ground+27,15,2)
   }
  }else{
   const edge=Math.min(y,H-y),col=edge<64?'#ff008c':'#8c426e99'
   for(let j=-distance%36;j<w;j+=36){line(c,j,2,j+22,2,1.5,col);line(c,j,H-2,j+22,H-2,1.5,col)}
  }
  for(const o of obstacles){
   if(o.x>w+157||o.x+o.width<-20)continue
   const mid=o.x+o.width/2
   if(fly){
    for(let side of [-1,1]){
     const py=o.center+side*o.gap*.5
     spire(o.x,py,o.width,side<0?py:H-py,side,o.type==='lock')
    }
    if(o.fork){
     const my=o.center+o.fork*8
     thorn(mid,my,1.04)
     for(let i=0;i<3;i++)star(c,mid-6+i*7,o.center-o.fork*54,2.8,'#9bdefb')
    }
    if(o.flow){
     for(let i=0;i<6;i++){
      const px=o.x-101,py=50+i*50+(clock*50)%50*o.flow
      for(const sign of [-1,1])line(c,px+sign*7,py,px,py+7*o.flow,2,'#a169e3')
     }
    }
   }else{
    if(!o.passed&&o.type!=='high')marker(o)
    if(o.type==='crown'&&!o.passed){
     marker(o,true);glow(c,mid,ground-o.height,42,'#57e5ffbd')
    }
    if(o.drone){
     if(o.type==='high')line(c,mid,0,mid,o.center-15,1,'#922461')
     thorn(mid,o.center,1.23)
    }else{
     const n=o.type==='crown'?1:Math.max(1,Math.floor(o.width/32))
     for(let j=0;j<n;j++){
      const d=o.width/n
      spire(o.x+j*d,ground-o.height,d,o.height,1,false)
      spire(o.x+j*d-3,ground-o.height*.5,d*.45,o.height*.5,1,false)
      if(o.type==='crown'){
       const tip=ground-o.height
       line(c,mid,tip,mid-d*.5,tip+50,2,'#91e6ff')
       line(c,mid,tip,mid+d*.5,tip+50,2,'#91e6ff')
       star(c,mid,tip,7,'#b5eeff')
      }
     }
    }
   }
   if(!o.passed)gem(mid,jewelY(o))
  }
  ribbon(p=>[x-(clock-p.time)*pace,p.y])
  const py=y-(idle&&!fly?25:0)+(idle&&!reduced?Math.sin(clock*2.7)*3:0)
  pilot(x,py,true,clamp(v/(fly?1050:1400),-.2,.22),idle?Math.min(126,x*1.62):96)
 }
 function paint(){
  if(!sky)return
  c.save();background()
  if(kind==='shift')railsView()
  else if(kind==='orbit')orbitView()
  else way()
  for(let p of dust)star(c,p.x,p.y,p.life*8,p.col)
  if(flash>0&&mode==='run'){
   c.font='800 13px Unbounded,Arial';c.textAlign='center';c.textBaseline='middle'
   c.globalAlpha=clamp(flash*5,0,1)
   const mw=Math.min(c.measureText(flair).width+36,w-18)
   round(c,w*.5-mw/2,8,mw,32,16,'#090111ef')
   c.fillStyle='#ffafea';c.fillText(flair,w*.5,25,mw-26)
  }
  c.restore()
 }
 function tune(o){
  // Motion stays continuous for the whole approach; no sudden pop on stage changes.
  const beat=Math.sin(clock*1.95+o.n*1.37)
  if(fly){
   o.center=o.base+(o.type==='sway'?beat*(expert?29:24):0)
   o.gap=o.open+(o.type==='lock'?Math.sin(clock*2.65+o.n)*24:0)
  }else if(o.drone)o.center=ground-(o.type==='high'?118:51)+beat*4
  else if(o.type==='lift')o.height=53+beat*15
 }
 function obstacle(at){
  const n=gate++,tier=sectorOf(n),slot=n%5,rush=pressure(n)
  const o={x:at,n,passed:false}
  if(fly){
   o.width=48
   o.type=tier===0?'gate':tier===1?'sway':tier===2?'wind':tier===3?'lock':['wind','sway','lock','wind','sway','lock'][n%6]
   o.flow=o.type==='wind'?((n%4===0||n%4===1)?1:-1):0
   o.open=[196,179,174,168,152][tier]+(o.type==='lock'?10:0)
   o.base=n===0?H*.5:(H*.5+Math.sin(n*1.48)*(38+tier*4))
   o.open-=rush*15+(expert?22:0)
   if(n>=(expert?3:15)&&n%5===3){
    o.type='fork';o.open=214;o.base=H*.5+Math.sin(n*1.75)*14;o.flow=0;o.fork=n%2?1:-1
   }else if(expert&&n%5===2&&tier<2)o.type='sway'
   nextGap=[223,232,248,247,233][tier]+12*Math.sin(n*3.77)-rush*18
   if(o.fork||n%5===2)nextGap+=25
  }else{
   o.type=tier===0?'roof':tier===1?['bridge','roof','bridge','roof','bridge'][slot]:tier===2?['high','low','high','roof','low'][slot]:tier===3?['lift','roof','lift','high','lift'][slot]:['low','bridge','high','lift','roof','high','bridge','lift','low','roof','bridge'][n%11]
   if(n>=(expert?2:15)&&n%5===2)o.type='crown'
   o.drone=o.type==='high'||o.type==='low'
   o.width=o.type==='bridge'?Math.round(speed(n)*.51):o.drone?44:34+(n*13)%22
   o.height=o.type==='bridge'?64:n===0?40:42+((n*19)%23)
   if(o.type==='crown'){o.height=135;o.width=52}
   const doubleSoon=n+1>=(expert?2:15)&&(n+1)%5===2
   const gap=o.type==='bridge'?1.61:o.type==='crown'?1.63:1.55-tier*.071+.07*Math.sin(n*3.6)-rush*.12-(expert?.16:0)
   // Reserve enough time to land, even with a double jump followed by another obstacle.
   nextGap=speed(n)*Math.max(doubleSoon?(o.type==='bridge'?1.78:1.47):1.015,gap)
  }
  tune(o);obstacles.push(o)
 }
 function speed(n=score){
  const base=fly?136+Math.min(22,n)*2.65+pressure(n)*29:195+Math.min(22,n)*3.5+pressure(n)*36
  return base*(expert?(fly?1.17:1.12):1)
 }
 function reset(){
  airJump=false;y=fly?H*.5:rest;v=0;distance=0;clock=.35;score=0;obstacles=[];dust=[];holding=false;buffered=0
  phase=0;flap=0;flash=0;finishNote='';sector=-1;gate=0;pace=speed()
  trails=[];newGoal()
  if(special())resetSpecial()
  else{
   obstacle(Math.min(w*(fly?.55:.49),x+(fly?246:310)))
   if(mode==='idle')while(obstacles.at(-1).x+nextGap<w-40)obstacle(obstacles.at(-1).x+nextGap)
  }
 }
 function select(game){
  kind=game;fly=kind==='fly';mode='idle';root.dataset.game=kind
  for(const b of root.querySelectorAll('[data-g]'))b.setAttribute('aria-pressed',String(b.dataset.g===kind))
  records()
  root.dataset.difficulty=expert?'expert':'normal'
  q('[data-how]').textContent=specialTips[kind]
  q('[data-expert]').textContent='Эксперт. '+challenge[kind]
  const map=q('[data-map]');map.replaceChildren()
  sectors[kind].forEach(([name,tip],i)=>{
   const item=el(map,'div','a9step','')
   el(item,'b','',printNumber(i+1)+' · '+name)
   el(item,'span','a9label',i===4?'20+':i*5+'–'+(i*5+4))
   el(item,'p','a9desc',tip)
  })
  info.textContent='';reset();stage();update();paint();schedule()
 }
 function attempt(){
  if(!valid())return
  if(mode==='over'&&performance.now()-endedAt<310)return
  if(mode==='pause'){mode='run';was=0;update();schedule();return}
  if(mode==='idle'||mode==='over'){
   if(!isWide()){
    // On compact screens the first press may land above the fold.
    const box=q('.a9game').getBoundingClientRect()
    const inset=document.querySelector('header.top')?.offsetHeight||0
    if(box.top<inset||box.bottom>innerHeight){
     const y=Math.max(inset+3,Math.floor((innerHeight+inset-box.height)*.5))
     window.scrollBy({top:box.top-y,behavior:'instant'})
    }
   }
   mode='run';reset()
   // Wide and narrow screens get the same time to land after the initial jump.
   if(!special())obstacles[0].x=x+(fly?246:310)
   startBest=best9[profile()];was=0;info.textContent='';update();schedule()
   if(special())return
  }
  if(special())return specialAction()
  holding=true
  if(fly){v=-205;flap=.29}
  else if(y>=rest-.1){v=-430;flap=.29;airJump=true}
  else if(airJump&&y<rest-21){
   airJump=false;v=-365;flap=.38
   if(!reduced)for(let i=0;i<8;i++)dust.push({x,y:y+18,vx:(i-3.5)*24,vy:70+Math.random()*55,life:.5,col:'#97eaff'})
  }else buffered=.135
 }
 function pause(){
  if(mode!=='run')return
  holding=false;mode='pause';update()
 }
 function finish(note){
  finishNote=note;mode='over';endedAt=performance.now();holding=false;update()
  if(stars)q('[data-history]').textContent='Рекорд звёзд за полёт — '+starBest[profile()]+' ✦.'
  if(completed)info.textContent='✦ Цель выполнена. Следующий полёт откроет новую цель.'
 }
 function hit(o){
  // Test the body of the bat, leaving the wingtips free to skim a crystal.
  if(o.fork){
   const dx=x-(o.x+o.width/2),dy=y-o.center-o.fork*8
   if(dx*dx/784+dy*dy/676<1)return true
  }
  if(o.drone){
   const dx=x-(o.x+o.width/2),dy=y-o.center
   return dx*dx/1156+dy*dy/676<1
  }
  const dx=Math.abs(x-o.x-o.width*.5)
  if(dx>=o.width*.5+radius)return false
  const side=Math.max(0,dx-radius*.55)
  const tip=fly?50:Math.min(o.height*.7,50)
  const bias=tip*clamp(side/(o.width*.5),0,1)
  if(fly)return Math.abs(y-o.center)>o.gap*.5+bias-radius
  return y>ground-o.height+(o.type==='bridge'?0:bias)-radius
 }
 function physics(dt){
  clock+=dt;phase+=dt*((!fly&&holding&&v>=0&&y<rest?5:8)+flap*44);flap=Math.max(0,flap-dt)
  pace=speed();distance+=dt*pace
  flash=Math.max(0,flash-dt);spark=Math.max(0,spark-dt)
  if(!reduced){
   const rec=trails.at(-1)
   if(!rec||clock-rec.time>.022)trails.push({time:clock,a:theta,r:rail,y})
   if(trails.length>16)trails.shift()
   dust=dust.filter(p=>{p.life-=dt;p.x+=dt*p.vx;p.y+=dt*p.vy;return p.life>0})
  }
  if(special())return specialPhysics(dt)
  const wind=fly&&obstacles.find(o=>o.flow&&x>=o.x-152&&x<=o.x-50)
  v+=(fly?684+(wind?wind.flow*184:0):1010)*dt
  if(!fly&&holding&&v>76)v=76
  y+=v*dt
  if(!fly&&y>=rest){
   y=rest;airJump=buffered>0;v=airJump?-430:0
   if(buffered>0){flap=.29;buffered=0}
  }
  buffered=Math.max(0,buffered-dt)
  if(fly&&(y<radius||y>H-radius)){
   return finish(y<radius?'Слишком высоко. Дай Кью немного опуститься.':'Ещё один взмах поможет удержать высоту.')
  }
  for(const o of obstacles){
   o.x-=pace*dt;tune(o)
   if(hit(o)){
    return finish(o.fork?'Выбери проход над шипом или под ним. Обе стороны безопасны.':o.type==='crown'?'Дважды нажми для прыжка. Сначала у розовой стрелки, потом у голубой.':fly?'Лети к белой звезде в центре просвета.':o.type==='high'?'Под висячим шипом можно пролететь без прыжка.':o.type==='bridge'?'Удерживай прыжок до конца клумбы.':'Прыгни, когда Кью поравняется с розовой стрелкой внизу.')

   }
   if(!o.passed&&o.x+o.width*.5<=x){
    o.passed=true
    point(Math.abs(y-jewelY(o))<(fly?24:18),x,jewelY(o))
   }
  }
  let last=obstacles.at(-1)
  while(last.x+nextGap<w+154){
   obstacle(last.x+nextGap);last=obstacles.at(-1)
  }
  if(obstacles[0].x+obstacles[0].width<-85)obstacles.shift()
 }
 function schedule(){
  if(!raf&&alive&&livePage&&(mode==='run'||mode==='idle'&&!reduced))raf=requestAnimationFrame(loop)
 }
 function loop(t){
  raf=0
  if(!valid())return
  const dt=was?Math.min(.045,(t-was)*.001):0;was=t;
  if(mode==='idle'){clock+=dt;phase+=dt*5.5}
  if(mode==='run'){
   let n=Math.ceil(dt*120);for(let i=0;i<n&&mode==='run';i++)physics(dt/n)
  }
  paint();schedule()
 }
 function press(e){
  if(e.button!==0||!e.isPrimary)return
  field.focus({preventScroll:true})
  e.preventDefault();e.currentTarget.setPointerCapture?.(e.pointerId);attempt()
 }
 for(let a of [field,playBtn]){
  on(a,'pointerdown',press);on(a,'pointerup',()=>holding=false);on(a,'pointercancel',()=>holding=false)
  on(a,'click',e=>{if(e.detail===0){attempt();holding=false}})
 }
 function expand(){
  const open=!isWide()
  root.classList.toggle('a9wide',open);wide.setAttribute('aria-pressed',String(open))
  wide.title=open?'Свернуть игру':'Развернуть игру';wide.setAttribute('aria-label',wide.title)
  q('[data-wide] path').setAttribute('d',open?'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5':'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6')
  field.focus({preventScroll:true});measure()
 }
 on(wide,'click',expand)
 on(root,'keydown',e=>{
  if(e.key==='Escape'&&isWide()){pause();expand();return}
  if(e.code==='KeyP'||e.key==='Escape'){if(mode==='run')pause();else if(mode==='pause'&&e.code==='KeyP')attempt();return}
  if(e.code!=='Space'&&e.key!=='ArrowUp'&&!(e.key==='Enter'&&e.target===field))return
  if(e.target!==field&&e.target!==playBtn)return
  e.preventDefault();if(!e.repeat)attempt()
 })
 on(root,'keyup',e=>{if(e.code==='Space'||e.key==='ArrowUp'||e.key==='Enter')holding=false})
 on(window,'storage',e=>{
  const id=Object.keys(routes).map(id=>profile(id)).find(id=>e.key===key(id)||e.key===key(id)+'.stars')
  if(id){readBest(id);records();if(mode==='idle')newGoal();route()}
 })
 on(document,'visibilitychange',()=>{if(document.hidden)pause()})
 on(window,'blur',pause)
 on(pauseBtn,'click',()=>{if(mode==='run')pause();else if(mode==='pause'){attempt();field.focus({preventScroll:true})}})
 for(const b of root.querySelectorAll('[data-difficulty]'))on(b,'click',()=>{
  const next=b.dataset.difficulty==='expert'
  if(mode==='run'||next===expert)return
  expert=next;select(kind);field.focus({preventScroll:true})
 })
 for(let b of root.querySelectorAll('[data-g]'))on(b,'click',()=>{
  if(kind!==b.dataset.g)select(b.dataset.g)
  field.focus({preventScroll:true})
 })
 const resize=new ResizeObserver(()=>{if(valid())measure()});resize.observe(field)
 const observer=new IntersectionObserver(entries=>{livePage=entries[0].isIntersecting;if(!livePage)pause();else schedule()})
 observer.observe(field)
 measure();select(kind)
 window.kyu9.ready?.then(()=>{if(valid())paint()})
 quit=()=>{root.classList.remove('a9wide');alive=false;cancelAnimationFrame(raf);listener.abort();resize.disconnect();observer.disconnect()}
}
function promotion(code,rank){
 const group=({WHESTRA:'WH',VEXORA:'VE','C.O.R.A.':'CO',CORA:'CO'})[code]||code
 const config={
  WH:['WHESTRA','#72dbff'],
  VE:['VEXORA','#a275ff'],
  CO:['C.O.R.A.','#ff2148']
 }[group]
 if(!config||!rank||rank==='C-U')return
 exitScene?.()
 const [corporation,accent]=config,ve=group==='VE',co=group==='CO'
 const welcome='Добро пожаловать в '+corporation+'!'
 const title='Новый ранг · '+rank,black='#030303',white='#ffffff'
 const dialog=document.createElement('dialog')
 dialog.className='a9scene'
 dialog.style.setProperty('--acc',accent)
 dialog.setAttribute('aria-label',welcome+' '+title)
 dialog.innerHTML='<div class="a9bar"><svg class="a9sign" viewBox="0 0 56 56" fill="none" aria-hidden="true"><ellipse cx="28" cy="28" rx="29" ry="12" transform="rotate(-32 28 28)" stroke="currentColor"/><path fill="currentColor" d="M28 0 Q30 26 49 28 Q30 30 28 56 Q26 30 7 28 Q26 26 28 0"/><path fill="#fff" d="M11 3L13 9L18 10L13 11L11 17L10 11L4 10L10 9Z"/></svg><div class="a9heading"><div class="a9label"></div><div class="a9name" role="heading" aria-level="2"></div></div><button class="a9btn" data-exit type="button" aria-label="Закрыть">×</button></div><div class="a9sceneCanvas"><canvas width="1840" height="920" aria-hidden="true"></canvas></div><div class="a9timeline"><div></div></div><p class="a9desc" aria-live="polite"></p><div class="a9bar"><button class="a9btn" data-end type="button">Пропустить</button><button class="a9btn a9hot" type="button" data-action>Пауза</button></div>'
 document.body.append(dialog)
 const q=sel=>$(dialog,sel),c=q('canvas').getContext('2d')
 c.scale(2,2);c.lineCap='round';c.lineJoin='round'
 q('.a9label').textContent=corporation+'   /   Повышение'
 q('.a9name').textContent=title
 const duration=5.1
 let poster=lowMotion(),paused=poster,tick=paused?duration:0,last=0,frame=0,prevCaption=''
 function smooth(a,b){
  const u=clamp((tick-a)/(b-a),0,1);return u*u*u*(10-15*u+6*u*u)
 }
 const shade=(ink,alpha)=>ink+Math.round(clamp(alpha,0,1)*255).toString(16).padStart(2,'0')
 const light=x=>shade(white,x),ink=x=>shade(black,x),hue=x=>shade(accent,x)
 const paths=new Map()
 function shape(d,fill,stroke,width=1){
  let p=paths.get(d)
  if(!p){p=new Path2D(d);paths.set(d,p)}
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
 }
 function grad(x,y,X,Y,...colors){
  const v=c.createLinearGradient(x,y,X,Y)
  colors.forEach((value,i)=>v.addColorStop(i/(colors.length-1),value));return v
 }
 function orbit(x,y,rx,ry,angle,color,width=1,start=0,end=TAU){
  c.beginPath();c.ellipse(x,y,rx,ry,angle,start,end)
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 function nova(x,y,r,color=white,angle=0){
  if(r<=.01)return
  c.save();c.translate(x,y);c.rotate(angle);c.scale(r,r)
  shape('M0 -1.35 Q.06 -.06 1 0 Q.06 .06 0 1.35 Q-.06 .06 -1 0 Q-.06 -.06 0 -1.35Z',color)
  c.restore()
 }
 function shaft(x,y,w,alpha){
  line(c,x-w,y,x+w,y,1,grad(x-w,y,x+w,y,hue(0),hue(alpha),light(alpha),hue(alpha),hue(0)))
  glow(c,x,y,43,hue(.36*alpha))
 }
 function dust(alpha=1){
  const rand=seeded(2752)
  c.save();c.globalAlpha*=alpha
  for(let n=0;n<56;n++){
   const x=34+rand()*852+Math.sin(tick*.5+n)*8,y=(rand()*450+920-tick*(2+rand()*5))%460
   const size=.68+.25*Math.cos(tick*2+rand()*TAU)
   if(n%4===0)nova(x,y,(2+rand()*7)*size,n%8?white:accent)
   else disc(c,x,y,size,light(.72))
  }
  c.restore()
 }
 function emblem(scale){
  c.save();c.scale(scale,scale)
  for(const s of [-1,1]){
   c.save();c.scale(s,1)
   const f=grad(5,77,64,-74,white,accent,accent,white)
   if(ve){
    shape('M0 81 L104 -66 L69 -58 L0 36Z',f)
    shape('M0 80 L7 49 L91 -57Z',ink(.54))
    shape('M11 5 L58 -77 L42 -18Z',f)
    shape('M42 54 L99 -36 L86 12Z',accent)
   }else if(co){
    shape('M0 86 L74 19 L92 -76 L54 -7 L44 -18 L0 59Z',f)
    shape('M0 86 L54 -7 L74 19Z',ink(.48))
    shape('M0 35 L34 -23 L49 -86 L9 -21 L0 18Z',f)
    shape('M74 40 L107 -31 L97 11Z',accent)
   }else{
    shape('M0 62 Q38 65 93 -14 Q56 -7 33 12Z',f)
    shape('M0 62 L89 -10 Q50 3 33 12Z',ink(.4))
    shape('M17 18 Q75 -12 92 -73 Q28 -55 17 18Z',f)
    shape('M17 18 Q75 -12 92 -73Z',ink(.50))
    shape('M0 80 L54 51 L33 76Z',accent)
   }
   c.restore()
  }
  nova(0,ve?-42:co?-55:-35,ve?27:co?18:35)
  c.restore()
 }
 function print(s,y,size,color=white,font='Unbounded,Arial',max=530){
  c.fillStyle=color;c.textAlign='center';c.font='800 '+size+'px '+font;c.fillText(s,460,y,max)
 }
 const designation=window.guestRanks?.lookup?.(group,rank)
 const job=designation?.name||designation?.title||'Новый грейд'
 function jobTitle(){
  if(job.length<30){print(job,365,31);return}
  // Keep long position names legible on a phone. Prefer a balanced two-line title.
  let split=0,balance=Infinity
  for(let i=1;i<job.length;i++)if(job[i]===' '&&Math.abs(job.length-2*i)<balance){
   split=i;balance=Math.abs(job.length-2*i)
  }
  if(!split){print(job,365,26);return}
  print(job.slice(0,split),345,26);print(job.slice(split+1),377,26)
 }
 const stamp=[group,rank].join('').split('').reduce((s,k)=>(s*37+k.charCodeAt(0))%168071,731)
 function award(){
  const t=tick
  const bloom=smooth(.14,1.36)
  const open=smooth(.67,1.81)
  const y=181
  glow(c,460,y,275,hue(.31));dust(.65)
  c.save();c.translate(460,y)
  const rand=seeded(stamp),radius=103
  // Fine, tapered star trails fan out with the crest, then settle into orbit.
  for(let s of [-1,1]){
   c.save();c.scale(s,1)
   for(let j=0;j<20;j++){
    c.save();c.rotate((j-10)*.128+Math.sin(j*.98+t*.49)*.043)
    const extent=radius+bloom*(76+rand()*248)
    const g=grad(66,0,extent,0,ink(0),j%4===0?light(.35):hue(.43),hue(0))
    line(c,61,0,extent,0,j%8===0?2:1,g)
    if(j%3===0)nova(extent*.85,0,open*(2+rand()*5.4),j%2?white:accent)
    c.restore()
   }
   c.restore()
  }
  for(const s of [-1,1]){
   let a=s*(.22+.1*Math.sin(t*.68)),r=126+bloom*184
   const u=s*.52+t*.29
   const x=r*Math.cos(u),y=73*Math.sin(u)
   orbit(0,0,r,73,a,grad(-r,0,r,0,hue(.29),light(.82),hue(.15),accent,hue(.4)),1,-.5,-.5+bloom*TAU)
   orbit(0,0,r+25,70,a,hue(.22),.7,1,1+bloom*TAU)
   nova(s*(x*Math.cos(a)-y*Math.sin(a)),s*(x*Math.sin(a)+y*Math.cos(a)),7)
  }
  c.scale(.55+.45*bloom,.55+.45*bloom)
  for(let k=0;k<4;k++){
   const a=TAU*k/4
   orbit(0,0,radius+17,radius+17,0,hue(.67),1,a+.12,a+.12+bloom*1.33)
   c.save();c.rotate(a)
   nova(radius+17,0,11)
   if(k%2===0){
    shape('M134 -8 L245 0 L134 8 L146 0Z',grad(132,0,245,0,white,accent,hue(0)))
    line(c,160,0,249,0,1,white);nova(250,0,5,accent)
   }
   c.restore()
  }
  disc(c,0,0,radius,black)
  disc(c,0,0,radius,grad(0,-radius,0,radius,hue(.52),ink(.9),black,ink(.9),hue(.71)))
  orbit(0,0,radius,radius,0,grad(0,-radius,0,radius,white,hue(.22),white),1.6)
  orbit(0,0,radius-6,radius-6,0,hue(.63),.65)
  c.globalAlpha=open
  c.save();c.translate(0,-61);emblem(.24);c.restore()
  c.translate(0,9+14*(1-open))
  c.font='800 61px Unbounded,Arial';c.fillStyle=white;c.textAlign='center'
  c.fillText(rank,0,23,168)
  // The constellation beneath the grade depends on the organisation and rank.
  for(let j=-4;j<=4;j++)nova(j*12,56-j*j*.62,j===0?9:rand()*3+1.5,j%2?accent:white)
  c.restore()
  c.save();c.globalAlpha=open
  jobTitle()
  print('D R 9',412,24,accent,'monospace')
  const greeting=smooth(1.34,2.38)
  c.globalAlpha=greeting
  print(welcome,42+7*(1-greeting),26,accent)
  c.restore()
  const z=Math.sin(bloom*Math.PI)
  c.fillStyle=ink(1-bloom);c.fillRect(0,0,920,460)
  if(z>.01){shaft(460,y,371*z,z);nova(460,y,35*z)}
 }
 function render(){
  c.fillStyle=black;c.fillRect(0,0,920,460)
  award()
  q('.a9timeline div').style.transform='scaleX('+tick/duration+')'
  const caption=['Ранг '+rank,designation?job:''].filter(Boolean).join('  ·  ')
  if(caption!==prevCaption){q('.a9desc').textContent=caption;prevCaption=caption}
 }
 function label(){
  q('[data-action]').textContent=poster?'Смотреть':tick>=duration?'Ещё раз':paused?(tick>0?'Продолжить':'Смотреть'):'Пауза'
  q('[data-end]').textContent=tick>=duration?'Закрыть':'Пропустить'
  q('[data-action]').dataset.icon=poster?'play':tick>=duration?'replay':paused?'play':'pause'
 }
 function animate(now){
  if(paused||!dialog.open)return
  tick=Math.min(duration,tick+(last?Math.max(0,now-last)/1000:0));last=now
  render()
  if(tick<duration)frame=requestAnimationFrame(animate)
  else{paused=true;label()}
 }
 function hideScene(){
  if(!document.hidden||paused)return
  cancelAnimationFrame(frame);paused=true;label()
 }
 function close(){
  document.removeEventListener('visibilitychange',hideScene)
  cancelAnimationFrame(frame)
  if(dialog.open)dialog.close()
  dialog.remove()
  if(exitScene===close)exitScene=null
 }
 exitScene=close
 q('[data-exit]').onclick=close
 q('[data-end]').onclick=()=>{
  if(tick>=duration){close();return}
  cancelAnimationFrame(frame);tick=duration;paused=true;label();render()
 }
 q('[data-action]').onclick=()=>{
  if(tick>=duration){tick=0;poster=false}
  last=0;paused=!paused;label()
  if(paused)cancelAnimationFrame(frame)
  else frame=requestAnimationFrame(animate)
 }
 document.addEventListener('visibilitychange',hideScene)
 dialog.addEventListener('close',close,{once:true})
 dialog.showModal();label();render()
 if(document.fonts)document.fonts.ready.then(()=>{if(dialog.open&&paused)render()})
 if(!paused)frame=requestAnimationFrame(animate)
}
window.arcade9={mount,promotion,destroy,sprite}
})()

// «Звездопад» • a hexagonal board of constellations. No timers in the puzzle.
;(()=>{
'use strict'
const TAU=Math.PI*2,W=396,H=542,R=18,S=R*Math.sqrt(3),launch=487,limit=434
const colors=[
 ['#ffe7fa','#fd46ac','#7f105e','♥','роза'],
 ['#e8ffff','#26c6f4','#1b469e','◆','лёд'],
 ['#fff8db','#ffa849','#ad3427','✦','солнце'],
 ['#f8f2ff','#ad69ff','#5421a2','☾','луна'],
 ['#f1ffea','#49db97','#046961','♣','клевер'],
 ['#fff','#e184ff','#6f339a','✧','призма'],
 ['#fffcfa','#ff7859','#930e4d','✹','комета']
]
const stages=['Млечный сад','Лунная арка','Сердце Кью','Два крыла','Неоновые соты','Осколки льда','Розовая ночь','Сады Уэстры','Кольцо Пандемониума']
const storage='dr9.stars.1.'
const num=k=>{try{return Math.max(0,+localStorage.getItem(storage+k)||0)}catch{return 0}}
const put=(k,v)=>{try{localStorage.setItem(storage+k,String(v))}catch{}}
function circle(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=fill;c.fill()}
function gem(i){
 const el=document.createElement('canvas');el.width=el.height=114
 const c=el.getContext('2d');c.scale(3,3);c.translate(19,19)
 const [hi,mid,dark,mark]=colors[i]
 let g=c.createRadialGradient(-6,-9,.5,1,1,18)
 g.addColorStop(0,hi);g.addColorStop(.38,mid);g.addColorStop(.76,dark);g.addColorStop(.91,mid);g.addColorStop(1,dark)
 if(i===5){g=c.createLinearGradient(-14,-10,12,10);['#ff72c7','#9970ef','#36d6ff','#82fbb4','#ffe57d'].forEach((col,j)=>g.addColorStop(j*.25,col))}
 circle(c,0,0,17.4,g)
 c.lineWidth=.85;c.strokeStyle=hi+'ab';c.stroke()
 c.beginPath();c.ellipse(-6.3,-10.4,5.3,1.9,-.51,0,TAU);c.fillStyle='#fffc';c.fill()
 circle(c,2,-13,1.15,'#fffa')
 c.beginPath();c.arc(0,0,14.4,.4,1.85);c.strokeStyle=hi+'8f';c.stroke()
 c.font='bold '+(i>4?21:15)+'px Arial';c.textAlign='center';c.textBaseline='middle'
 c.shadowColor=dark;c.shadowBlur=6;c.fillStyle='#fff';c.fillText(mark,0,2)
 return el
}
const sprites=colors.map((_,i)=>gem(i))
const glyphs={pause:'M8 5v14m8-14v14',play:'M6 4l13 8-13 8Z',wide:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',swap:'M3 8h17l-5-5M21 16H4l5 5',restart:'M3 11a9 9 0 1 1 2 7M3 4v7h7',close:'M4 4l16 16M20 4 4 20'}
const svg=id=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glyphs[id]+'"/></svg>'
const icon=(id,label)=>'<button data-op="'+id+'" aria-label="'+label+'" title="'+label+'">'+svg(id)+'</button>'
window.orbs9=host=>{
 const stop=new AbortController(),on=(el,t,cb)=>el.addEventListener(t,cb,{signal:stop.signal})
 const q=s=>host.querySelector(s),op=k=>q('[data-op="'+k+'"]')
 host.innerHTML=`<section class="starsGame">
 <div class="starTable"><div class="orbHUD">
 <div><small>Уровень</small><strong data-stage></strong></div><div><small>Счёт</small><strong data-pts>0</strong></div>
 <div><small>Рекорд</small><strong data-pb>0</strong></div>
 ${icon('pause','Пауза')}${icon('wide','Развернуть игру')}</div>
 <div class="orbBoard"><canvas width="792" height="1084" tabindex="0" aria-label="Звездопад. Стрелками выбери угол, пробелом стреляй, клавишей X меняй цвет."></canvas>
 <div class="orbCard" hidden><div>${kyu9.sprite()}<strong></strong><p></p><button class="btn mainBtn" data-continue>Продолжить</button></div></div>
 </div>
 <div class="orbBar"><button data-op="swap">${svg('swap')} Сменить</button><button data-fire>Выстрел</button>${icon('restart','Начать уровень заново')}</div>
 <div class="orbStatus" role="status"></div>
 </div>
 <div class="starManual"><div class="kicker">Кью &nbsp; / &nbsp; <span data-number></span></div><h2 data-name></h2>
 <p>Собери рядом <b>три сферы одного цвета</b>. Они лопнут, а всё, что потеряет связь с потолком, упадёт. Успей очистить небо, пока сферы не коснулись красной линии.</p>
 <div class="orbLife"><span>Осталось промахов</span><strong data-chances></strong></div>
 <div class="orbMeter"><i></i></div><small data-reward></small>
 <div class="orbBonus"><img src="${sprites[5].toDataURL()}" alt=""><div><b>Призма</b><p>После 12 снятых сфер принимает цвет самой большой соседней группы.</p></div></div>
 <div class="orbBonus"><img src="${sprites[6].toDataURL()}" alt=""><div><b>Комета</b><p>За три удачных выстрела подряд. Взрывает сферы в радиусе двух рядов.</p></div></div>
 <details><summary>Управление и подсказки</summary><p>Наведи курсор или веди пальцем и отпусти. Для отмены опусти палец к Кью. От стен можно отскакивать. Кнопка «Сменить» меняет местами текущую и следующую сферы.</p><p>С клавиатуры — стрелки, пробел, X для смены и P для паузы. Промахи приближают новый ряд. На сложных уровнях добавляются цвета. Прогресс сохраняется после победы.</p></details>
 <div class="stageSelect" role="group" aria-label="Выбрать уровень"></div>
 </div></section>`
 const root=q('.starsGame'),canvas=q('canvas'),c=canvas.getContext('2d'),card=q('.orbCard'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 c.scale(2,2)
 let board,level=Math.min(stages.length-1,num('stage')),unlocked=Math.min(stages.length-1,num('open')),best=num('best')
 let parity=0,score=0,shots=0,charge=0,chain=0,maxMiss=5,left=5,next,ammo,queue=[],angle=0,ball=null,state='aim',drag=null,items=[],now=0,last=0,raf=0,visible=true,prevAim=0
 const point=(row,col)=>({x:R*(1+2*col+((row+parity)&1)),y:R+row*S,row,col})
 const key=(r,k)=>r*12+k
 const at=(r,k)=>board.get(key(r,k))
 const valid=(r,k)=>r>=0&&k>=0&&k<11-((r+parity)&1)
 const place=(r,k,color)=>{const a={...point(r,k),color};board.set(key(r,k),a);return a}
 function near(a){
  const adj=[],n=((a.row+parity)&1)-1
  for(const [r,k] of [[0,1],[0,-1],[-1,n],[-1,n+1],[1,n],[1,n+1]]){
   const row=a.row+r,col=a.col+k
   if(valid(row,col))adj.push(point(row,col))
  }
  return adj
 }
 const adj=a=>near(a).map(p=>at(p.row,p.col)).filter(Boolean)
 function flood(seed,match){
  const visited=new Set(seed)
  for(const a of visited)for(const b of adj(a))if(!visited.has(b)&&match(b))visited.add(b)
  return visited
 }
 const matching=a=>flood([a],b=>b.color===a.color)
 const attached=()=>flood([...board.values()].filter(a=>!a.row),()=>true)
 const activeColors=()=>Array.from(new Set([...board.values()].map(a=>a.color)))
 const roll=()=>{const colors=activeColors();return colors[Math.floor(Math.random()*colors.length)]??0}
 const fresh=a=>a>4||activeColors().includes(a)?a:roll()
 function line(r){
  const count=3+(level>=2?1:0)+(level>=5?1:0)
  for(let k=0;valid(r,k);k++){
   const x=point(r,k).x/W
   const gap=level%3===0?(r>1&&Math.abs(x-.5)<(r-1)*.067):
    level%3===1?(r>=3&&Math.abs(x-.5)>.49-.062*(r-2)):
    (r>1&&Math.abs(x-.5)>.27&&Math.abs(x-.5)<.38)
   if(gap||r>3&&Math.random()<.14)continue
   const neighbor=at(r,k-1)
   let col=Math.floor(Math.random()*count)
   if(neighbor&&Math.random()<.31)col=neighbor.color
   place(r,k,col)
  }
 }
 function advance(){
  const old=board;board=new Map();parity^=1
  for(const o of old.values())place(o.row+1,o.col,o.color)
  line(0)
 }
 function tell(t){q('.orbStatus').textContent=t}
 function status(){
  for(const [sel,val] of [['[data-stage]',level+1],['[data-number]',(level+1)+' из '+stages.length],['[data-pts]',score],['[data-name]',stages[level]],['[data-pb]',best],['[data-chances]',left+' / '+maxMiss],['[data-reward]','До призмы · '+(12-charge)+' сфер']])q(sel).textContent=val
  q('.orbMeter i').style.width=100*charge/12+'%'
  const pause=state==='pause'
  const title=pause?'Продолжить':'Пауза'
  op('pause').innerHTML=svg(pause?'play':'pause')
  op('pause').title=title;op('pause').setAttribute('aria-label',title)
  op('pause').disabled=!['aim','pause'].includes(state)
  q('[data-fire]').disabled=op('swap').disabled=state!=='aim'||!!ball
  op('swap').title='Сейчас — '+colors[ammo][3]+', дальше — '+colors[next][3]
  for(const b of q('.stageSelect').children){
   b.disabled=+b.value>unlocked
   b.setAttribute('aria-pressed',String(+b.value===level))
  }
  card.hidden=state==='aim'
  if(!card.hidden){
   const won=state==='win',done=level===stages.length-1
   q('.orbCard strong').textContent=pause?'Пауза':won?(done?'Все созвездия собраны!':'Небо чисто!'):'Сферы у черты'
   q('.orbCard p').textContent=pause?'Присмотрись к цветам по краям. Туда можно попасть от стены.':'Счёт '+score+' · Выстрелов '+shots
   q('[data-continue]').textContent=pause?'Продолжить':won?(done?'Первый уровень':'Следующий уровень'):'Ещё раз'
  }
 }
 function begin(n){
  level=n;put('stage',level);board=new Map();parity=0;ball=null;drag=null;queue=[];items=[]
  maxMiss=level<3?6:level<6?5:4;left=maxMiss;score=shots=charge=chain=0
  for(let r=0;r<5+Math.floor(level/2);r++)line(r)
  const keep=attached();for(const [k,a] of board)if(!keep.has(a))board.delete(k)
  state='aim';ammo=roll();next=roll();angle=0
  tell('Прицелься и отпусти. Подсветка показывает место попадания.')
  status();paint();schedule()
 }
 function togglePause(){
  if(!['pause','aim'].includes(state))return
  state=state==='aim'?'pause':'aim';drag=null;status();paint();schedule()
 }
 function swap(){
  if(ball||state!=='aim')return
  ;[ammo,next]=[next,ammo];tell('На старте — '+colors[ammo][3]+'.');status();paint()
 }
 function path(){
  // Compute one continuous ray. Preview and actual flight use these same intersections.
  let x=W/2,y=launch,dx=Math.sin(angle),dy=-Math.cos(angle),distance=0
  const lines=[]
  for(let bounce=0;bounce<9;bounce++){
   const edge=Math.abs(dx)<1e-8?Infinity:((dx>0?W-R:R)-x)/dx
   let length=(R-y)/dy,hit=null
   for(const a of board.values()){
    const hx=a.x-x,hy=a.y-y,along=hx*dx+hy*dy
    if(along<=0)continue
    const inside=(2*R-.7)**2-(hx*dy-hy*dx)**2
    if(inside<0)continue
    const d=Math.max(0,along-Math.sqrt(inside))
    if(d<length){hit=a;length=d}
   }
   const end=length<=edge
   length=Math.min(edge,length)
   lines.push({x,y,dx,dy,length,start:distance})
   x+=dx*length;y+=dy*length;distance+=length
   if(!end){dx=-dx;continue}
   const spaces=(hit?near(hit):Array.from({length:11-parity},(_,j)=>point(0,j))).filter(p=>!at(p.row,p.col))
   const dist=p=>(x-p.x)**2+(y-p.y)**2
   spaces.sort((a,b)=>dist(a)-dist(b))
   return {lines,space:spaces[0],distance}
  }
 }
 function shoot(){
  if(state!=='aim'||ball)return
  const trace=path()
  if(!trace?.space){tell('Выбери другой угол.');return}
  ball={...trace,pos:0,color:ammo};shots++;status();schedule()
 }
 function spark(a,drop){
  if(reduce)return
  if(drop)items.push({...a,speed:45,life:.65,drop})
  else for(let j=0;j<6;j++){
   const t=TAU*j/6
   items.push({...a,dx:Math.cos(t)*68,dy:Math.sin(t)*68,life:.38})
  }
 }
 function land(){
  const {row,col}=ball.space
  const p=place(row,col,ammo);ball=null
  if(ammo===5){
   const pick=adj(p).sort((a,b)=>matching(b).size-matching(a).size)[0]
   p.color=pick?.color??activeColors().find(x=>x<5)??0
  }
  let gone=ammo===6?[...board.values()].filter(o=>Math.hypot(o.x-p.x,o.y-p.y)<=4*R+1):[...matching(p)]
  if(gone.length<3&&ammo!==6)gone=[]
  gone.forEach(a=>{board.delete(key(a.row,a.col));spark(a,false)})
  const kept=attached(),drop=board.size-kept.size
  for(const [k,a] of board)if(!kept.has(a)){spark(a,true);board.delete(k)}
  const total=gone.length+drop
  if(total){
   chain++
   const add=(gone.length*10+drop*20)*Math.min(chain,5)
   score+=add
   if(score>best){best=score;put('best',best)}
   let msg='+'+add+' очков'+(drop?' · Упало '+drop:'')+(chain>1?' · Серия ×'+Math.min(chain,5):'')
   if(chain%3===0){queue.push(6);msg+=' · Комета!'}
   charge+=total
   while(charge>=12){queue.push(5);charge-=12;msg+=' · Призма!'}
   tell(msg)
  }else{
   chain=0;left--
   if(!left){advance();left=maxMiss;tell('Новый ряд! Ищи опору, которая держит целую группу.')}
   else tell('Промахов до нового ряда · '+left+'')
  }
  if(board.size===0){
   state='win';unlocked=Math.max(unlocked,Math.min(stages.length-1,level+1));put('open',unlocked);put('stage',Math.min(stages.length-1,level+1))
  }else if([...board.values()].some(a=>a.y+R>=limit))state='lost'
  if(queue.length){ammo=queue.shift();next=fresh(next)}
  else{ammo=fresh(next);next=roll()}
  status()
 }
 function stone(i,x,y,r=R){c.drawImage(sprites[i],x-r*1.056,y-r*1.056,r*2.112,r*2.112)}
 function drawPath(trace,focus){
  if(!trace)return
  for(const line of trace.lines){
   for(let d=(12-line.start%12)%12;d<line.length;d+=12){
    const alpha=.46+.36*Math.cos((d+line.start)*.04-now*4)
    c.globalAlpha=focus?.95:Math.max(.4,alpha)
    circle(c,line.x+d*line.dx,line.y+d*line.dy,focus?2.45:1.75,colors[ammo][0])
   }
  }
  c.globalAlpha=1
  const dest=trace.space
  if(dest){
   circle(c,dest.x,dest.y,16,colors[ammo][1]+'55')
   c.strokeStyle=colors[ammo][0];c.lineWidth=1.5;c.setLineDash([3,3]);c.stroke();c.setLineDash([])
  }
 }
 function paint(){
  c.clearRect(0,0,W,H)
  c.save();c.lineWidth=.65
  for(let j=0;j<12;j++){
   c.strokeStyle='#b469ff30';c.beginPath();c.moveTo(-2,421-j*4);c.bezierCurveTo(120,390-j*6,190,320-j*6,W+4,381-j*11);c.stroke()
  }
  for(let i=0;i<80;i++){
   const x=i*i*113%W,y=(19+i*53)%450
   c.globalAlpha=.35+.26*Math.sin(i+now)
   circle(c,x,y,i%6?.8:1.55,'#fcedff')
   if(i%13===0){c.fillStyle='#f9c4ff';c.fillRect(x-.65,y-4,1.3,8);c.fillRect(x-3,y-.65,6,1.3)}
  }
  c.restore()
  c.fillStyle='#110b20d9';c.fillRect(0,limit,W,H-limit)
  c.beginPath();c.moveTo(0,limit);c.lineTo(W,limit);c.strokeStyle='#ff4d9977';c.lineWidth=1.8;c.setLineDash([7,5]);c.stroke();c.setLineDash([])
  for(const a of board.values())stone(a.color,a.x,a.y)
  for(const p of items){
   c.globalAlpha=Math.min(1,p.life*4)
   if(p.drop)stone(p.color,p.x,p.y,Math.min(R,5+28*p.life))
   else circle(c,p.x,p.y,Math.max(1,p.life*7),colors[p.color][1])
  }
  c.globalAlpha=1
  if(ball){
   const a=ball.lines.find(l=>l.start+l.length>=ball.pos)||ball.lines.at(-1),d=ball.pos-a.start
   stone(ammo,a.x+d*a.dx,a.y+d*a.dy)
  }else if(state==='aim')drawPath(path(),drag!==null)
  window.kyu9.draw(c,65,486+Math.sin(now*3)*3,96,now*6)
  c.save();c.translate(W/2,launch);c.rotate(angle)
  c.strokeStyle=colors[ammo][1];c.lineWidth=3;c.beginPath();c.arc(0,0,27,-1,Math.PI+1);c.stroke()
  c.fillStyle=colors[ammo][0];c.beginPath();c.moveTo(0,-36);c.lineTo(-6,-26);c.lineTo(6,-26);c.fill()
  c.restore()
  if(!ball)stone(ammo,W/2,launch,22)
  stone(next,329,484,17)
  c.fillStyle='#dccdea';c.textAlign='center';c.font='bold 12px Arial';c.fillText('ДАЛЬШЕ',329,518)
  c.fillStyle='#ffb6df';c.fillText(chain?'СЕРИЯ ×'+Math.min(5,chain):'КЬЮ',65,528)
 }
 function tick(t){
  raf=0;if(!visible||document.hidden||state!=='aim')return
  const dt=Math.max(.001,Math.min(.045,(t-last)/1000))
  if(t-last>=(ball||drag!==null?13:32)){
   if(!reduce)now+=dt
   last=t
   if(ball){ball.pos+=dt*1370;if(ball.pos>=ball.distance)land()}
   items=items.filter(p=>{
    p.life-=dt
    if(p.drop){p.speed+=1050*dt;p.y+=p.speed*dt}
    else{p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=170*dt}
    return p.life>0
   })
   paint()
  }
  schedule()
 }
 function schedule(){
  if(!raf&&visible&&!document.hidden&&state==='aim'&&(!reduce||ball||drag!==null)&&!stop.signal.aborted)raf=requestAnimationFrame(tick)
 }
 function aim(e){
  const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height
  if(y>limit+12)return {ok:false,swap:x>W*.69&&x<W}
  angle=Math.max(-1.22,Math.min(1.22,Math.atan2(x-W/2,launch-y)))
  paint();return {ok:true}
 }
 on(canvas,'pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||ball||state!=='aim')return
  const p=aim(e)
  if(p.swap){swap();return}
  if(!p.ok)return
  drag=e.pointerId;canvas.setPointerCapture(drag);canvas.focus({preventScroll:true});schedule()
 })
 on(canvas,'pointermove',e=>{if((e.pointerType==='mouse'&&drag===null||drag===e.pointerId)&&!ball&&state==='aim')aim(e)})
 on(canvas,'pointerup',e=>{if(drag!==e.pointerId)return;drag=null;if(aim(e).ok)shoot()})
 on(canvas,'pointercancel',()=>drag=null)
 function expand(){
  const wide=root.classList.toggle('starWide'),name=wide?'Свернуть игру':'Развернуть игру'
  op('wide').innerHTML=svg(wide?'close':'wide');op('wide').setAttribute('aria-label',name);op('wide').title=name
  canvas.focus({preventScroll:true})
 }
 on(root,'keydown',e=>{
  if(e.code==='Escape'&&root.classList.contains('starWide')){expand();return}
  if(e.code==='KeyP'){e.preventDefault();togglePause();return}
  if(e.target!==canvas||state!=='aim'||ball)return
  if(e.code==='KeyX')swap()
  else if(['Space','Enter'].includes(e.code))shoot()
  else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   angle=Math.min(1.22,Math.max(-1.22,angle+(e.shiftKey?.013:.044)*(e.key==='ArrowLeft'?-1:1)));paint()
  }else return
  e.preventDefault()
 })
 op('wide').onclick=expand;op('pause').onclick=togglePause;op('swap').onclick=swap
 op('restart').onclick=()=>begin(level);q('[data-fire]').onclick=shoot
 q('[data-continue]').onclick=()=>{if(state==='pause')togglePause();else begin(state==='win'?(level+1)%stages.length:level)}
 for(let i=0;i<stages.length;i++){
  const b=document.createElement('button');b.value=i;b.textContent=i+1;b.title=stages[i];b.onclick=()=>{if(level!==i)begin(i)}
  q('.stageSelect').append(b)
 }
 const watch=new IntersectionObserver(([it])=>{visible=it.isIntersecting;schedule()})
 watch.observe(canvas);on(document,'visibilitychange',schedule)
 begin(Math.min(unlocked,level))
 return ()=>{stop.abort();watch.disconnect();cancelAnimationFrame(raf)}
}
})()
