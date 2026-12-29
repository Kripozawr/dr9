/* DR9 / Four offline flight routes and a rank ceremony. */
;(() => {
'use strict'
const $ = (root,sel) => root.querySelector(sel)
const TAU=Math.PI*2, clamp=(a,b,c)=>Math.max(b,Math.min(c,a))
const lowMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const sprite=()=>window.kyu9.sprite()
// Each stretch has five numbered gates. Spawning depends on the gate, not viewport width.
const sectors={
 orbit:[
 ['Кольцо света','Касание меняет направление. Когда таймер в центре дойдёт до нуля, останься на голубой дуге.'],
 ['Двойная волна','На кольце сразу две красные дуги. Решай, где развернуться, пока волна далеко.'],
 ['Дрейф','Красная дуга скользит. Оставляй запас до её края.'],
 ['Два полюса','Выбирай ближайший просвет между движущимися дугами.'],
 ['Затмение','Две или три дуги. Следи за обратным отсчётом в центре.']
 ],
 shift:[
 ['Потоки света','Нажми, чтобы сменить дорожку. Лети через бирюзовые кольца, избегай красных мин.'],
 ['Тесный строй','Мины встречаются парами. Следи за следующей меткой.'],
 ['Прилив','Дорожки идут волной. Взмах переносит Кью между ними.'],
 ['Перехват','Мины меняют дорожку. Стрелка показывает, где окажется мина, кольцо — безопасный путь.'],
 ['Шторм','Смотри на два кольца вперёд и перелетай между ними заранее.']
 ],
 jump:[
 ['Малиновый проспект','Прыгай касанием или пробелом. Лови момент, когда загорается метка на крыше.'],
 ['Мосты VEXORA','Широкие крыши отмечены двойной стрелкой. Удерживай прыжок над ними.'],
 ['Дозор C.O.R.A.','Розового дрона перепрыгни. Под красным пройди низом, без прыжка.'],
 ['Лифты Роделии','Платформы движутся вверх и вниз. Перелетай их с запасом высоты.'],
 ['Смена караула','Мосты, патрули и лифты чередуются. Отпускай прыжок, чтобы быстрее снизиться.']
 ],
 fly:[
 ['Лунный коридор','Касание или пробел — один взмах. Держи Кью в просветах между башнями.'],
 ['Орбитальные ворота','Просветы движутся вверх и вниз. Следи за голубыми огнями по краям.'],
 ['Воздушные реки','Ветер меняет скорость падения. В синем потоке взмахивай реже, в розовом — чаще.'],
 ['Створки шлюза','Ворота с золотым краем сжимаются. Держись ближе к середине просвета.'],
 ['Верхний город','Ветер, подвижные ворота и шлюзы сменяют друг друга. Смотри на следующий проход.']
 ]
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
// Save one number per route. Local files and private tabs can disable storage.
const routes={jump:'По крышам',fly:'Между башнями',orbit:'На орбите',shift:'Два потока'}
const best9={jump:0,fly:0,orbit:0,shift:0}
const key=id=>'dr9.kyu.v1.'+id
let durable=true
function readBest(id){
 try{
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
 for(const id of Object.keys(routes))readBest(id)
 container.innerHTML=`
 <section class="a9">
  <div class="a9hero">
   <div class="a9choices" role="group" aria-label="Маршруты Кью"></div>
  </div>
  <div class="a9body">
   <div class="a9main"><div class="a9panel a9game">
    <div class="a9hud">
     <div class="a9metric"><span class="a9label">Счёт</span><strong data-score>0</strong></div>
     <div class="a9metric"><span class="a9label">Рекорд</span><strong data-best>—</strong></div>
     <div class="a9actions">
      <button class="a9btn" data-pause type="button">Пауза</button>
      <button class="a9btn" data-wide type="button" aria-label="Развернуть игру" aria-pressed="false" title="Развернуть игру">
       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg>
      </button>
     </div>
    </div>
    <div class="a9route">
     <div><span class="a9label" data-sector></span><strong data-street></strong></div>
     <span data-shield>◇ Щит</span>
    </div>
    <div class="a9progress" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <div class="a9screen" tabindex="0" role="button" aria-label="Игровое поле. Нажми для взлёта.">
     <canvas aria-hidden="true"></canvas>
     <div class="a9overlay" hidden aria-live="polite"><b></b><span></span><em></em></div>
    </div>
    <div class="a9bar"><p class="a9tip" aria-live="polite"></p><button class="a9btn a9hot" type="button" data-play>Играть</button></div>
   </div>
   <p class="a9notice" role="status"></p>
   <details class="a9panel a9guide"><summary>Уровни и подсказки</summary><div data-map></div>
    <p class="a9desc">Каждые пять препятствий открывают новый уровень. На пятом уровне можно лететь до любого рекорда.</p>
    <p class="a9desc">Золотой ромб даёт щит на одно столкновение. У Кью может быть только один щит.</p>
    <p class="a9desc">Для управления касайся игрового поля или нажимай пробел. Клавиша P ставит полёт на паузу.</p>
   </details>
   </div>
   <aside class="a9board a9panel">
    <div class="a9label">DR9 &nbsp; / &nbsp; Кью</div>
    <h2 class="a9title">Твои рекорды</h2><div data-rows></div>
    <div class="a9foot"><div class="a9label" data-level></div><p class="a9desc"></p></div>
   </aside>
  </div>
 </section>`
 const root=$(container,'.a9'),q=sel=>$(root,sel),field=q('.a9screen'),canvas=q('canvas'),c=canvas.getContext('2d')
 const board=q('[data-rows]'),pauseBtn=q('[data-pause]'),playBtn=q('[data-play]'),info=q('.a9notice')
 const overlay=q('.a9overlay')
 const H=370,ground=H-41,rest=ground-36,wide=q('[data-wide]'),progress=q('.a9progress')
 const radius=14
 let phase=0,flap=0,shield=false,blink=0,flair='',flash=0,finishNote='',startBest=0,sector=-1,gate=0,pace=0
 const isWide=()=>root.classList.contains('a9wide')
 let w=700,x=105,y,v,kind='jump',fly=false,raf=0,mode='idle',was=0,clock=0,score=0,obstacles=[],distance=0,holding=false,dust=[],layers=[],sky
 let buffered=0,alive=true,nextGap=0,endedAt=0,livePage=true
 const listener=new AbortController(),on=(a,t,fn)=>a.addEventListener(t,fn,{signal:listener.signal})
 const valid=()=>alive&&root.isConnected
 const reduced=lowMotion()
 const items={}
 for(const [i,[id,name]] of Object.entries(routes).entries()){
  const b=el(q('.a9choices'),'button','a9btn','');b.type='button';b.dataset.g=id
  el(b,'b','',printNumber(i+1));el(b,'span','',name)
  const item=el(board,'div','a9item','')
  el(item,'i','',printNumber(i+1));el(item,'span','',name)
  const result=el(item,'b','','')
  const progress=el(item,'div','a9road','')
  for(let j=0;j<5;j++)el(progress,'i','','')
  items[id]={item,result,progress}
 }
 function records(){
  let open=0
  for(const [id,{item,result,progress}] of Object.entries(items)){
   item.classList.toggle('chosen',id===kind)
   result.textContent=String(best9[id])
   const count=sectorOf(best9[id])+1
   open+=count
   progress.setAttribute('aria-label','Открыто уровней '+count+' из 5')
   progress.setAttribute('role','img')
   ;[...progress.children].forEach((el,i)=>el.classList.toggle('active',i<count))
  }
  q('[data-level]').textContent='Уровни · '+open+' / 20'
  q('.a9foot .a9desc').textContent=durable?'Рекорды сохраняются в этом браузере.':'Браузер запретил сохранение. Рекорды останутся до обновления страницы.'
 }
 function showShield(){
  const badge=q('[data-shield]')
  badge.classList.toggle('charged',shield)
  badge.textContent=shield?'◆ Щит':'◇ Щит'
  badge.title=shield?'Защищает от одного столкновения':'Поймай золотой ромб для защиты'
 }
 function announce(text){flair=text;flash=1.15}
 function route(){
  const index=sectorOf(score),newZone=index!==sector
  sector=index
  const [name,tip]=sectors[kind][sector]
  if(newZone){
   q('[data-sector]').textContent='Ур. '+printNumber(sector+1)
   q('[data-street]').textContent=name
   q('.a9tip').textContent=tip
   root.querySelectorAll('.a9step').forEach((el,i)=>el.classList.toggle('current',i===sector))
   if(mode==='run'&&score){announce('УРОВЕНЬ '+printNumber(sector+1));flash=.54}
  }
  ;[...progress.children].forEach((el,i)=>el.classList.toggle('done',i<score%5||sector===4))
  q('[data-score]').textContent=String(score)
  q('[data-best]').textContent=String(best9[kind])
 }
 function update(){
  const running=mode==='run',paused=mode==='pause',done=mode==='over'
  overlay.hidden=!paused&&!done
  q('.a9overlay b').textContent=paused?'Пауза':score>startBest?'Новый рекорд!':'Полёт завершён'
  q('.a9overlay span').textContent=paused?'Нажми для продолжения':'Счёт '+score+'   /   Рекорд '+best9[kind]
  q('.a9overlay em').textContent=paused?sectors[kind][sector][1]:finishNote
  pauseBtn.disabled=!running&&!paused
  pauseBtn.textContent=paused?'Продолжить':'Пауза'
  playBtn.textContent=paused?'Продолжить':running?({fly:'Взмах',jump:'Прыжок',orbit:'Разворот',shift:'Смена'})[kind]:done?'Ещё раз':'Играть'
  field.setAttribute('aria-label','Игровое поле. '+playBtn.textContent)
  route();showShield()
 }
 function stage(){
  const moonX=w*.57,moonY=118,rand=seeded(951)
  sky=document.createElement('canvas');sky.width=w;sky.height=H
  const p=sky.getContext('2d'),g=p.createLinearGradient(0,0,0,H)
  for(const [i,col] of (fly?['#080833','#251879','#407dba','#e487cf']:['#100825','#441456','#af337b','#ff967e']).entries())g.addColorStop(i/3,col)
  p.fillStyle=g;p.fillRect(0,0,w,H)
  const acc=fly?'#83eaff':'#ff73cd'
  glow(p,moonX,moonY,206,acc+'96')
  for(let i=0;i<145;i++){
   let x=rand()*w,y=rand()*245
   if(i%18===0)star(p,x,y,2+rand()*2,'#d7eaff')
   else{p.fillStyle='#eddbffbc';p.fillRect(x,y,1.5,1.5)}
  }
  p.save();p.beginPath();p.arc(moonX,moonY,68,0,TAU);p.clip()
  const sg=p.createLinearGradient(0,moonY-70,0,moonY+70)
  sg.addColorStop(0,fly?'#dafeff':'#ffe6c4');sg.addColorStop(.5,acc);sg.addColorStop(1,fly?'#915fea':'#ed3ba5')
  p.fillStyle=sg;p.fillRect(moonX-70,moonY-70,140,140)
  for(let i=0;i<17;i++){p.fillStyle='#26145c88';p.fillRect(moonX-70,moonY-22+i*5.7,140,i*.18)}
  p.restore()
  if(fly)disc(p,moonX+21,moonY-16,56,'#30186cf5')
  for(let i=0;i<3;i++){p.beginPath();p.ellipse(moonX,moonY,120+i*10,26+i*4,-.37,0,TAU);p.strokeStyle=i>0?acc+'90':'#fff4f4bb';p.lineWidth=.85;p.stroke()}
  star(p,moonX+110,moonY-44,7,'#fff')
  for(let i=0;i<52;i++){p.fillStyle='#ffd2f51a';p.fillRect(rand()*w,100+rand()*120,25+rand()*115,1+rand()*4)}
  layers=[]
  for(let k=0;k<3;k++){
   let layer=document.createElement('canvas');layer.width=Math.max(w,650);layer.height=H;const z=layer.getContext('2d')
   const shade=(fly?['#24165b88','#20144ccd','#0c0b27']:['#46155280','#290f47ca','#120c29'])[k]
   for(let i=0;i<layer.width;){
    const t=Math.floor(182+rand()*85+k*38),size=10+Math.floor(rand()*45)
    z.fillStyle=shade;z.fillRect(i,t,size,H-t);z.fillRect(i+4,t-8,size*.5,8)
    if(rand()>.55){let h=t-rand()*50-12;z.fillRect(i+7,h,1.6,t-h);z.fillStyle=acc;z.fillRect(i+6,h-2,3.8,3)}
    z.fillStyle='#09032466';z.fillRect(i+size*.7,t,size*.3,H-t)
    z.fillStyle=acc+'66';z.fillRect(i,t,size,1)
    for(let b=t+6;b<H;b+=6)for(let a=i+4;a<i+size-3;a+=6)if(rand()>.64){z.fillStyle=rand()>.8?'#ffd4fd94':acc+'6b';z.fillRect(a,b,3,2)}
    i+=size+1
   }
   layers.push(layer)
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
  stage();if(mode==='idle')reset();paint()
 }
 function pillar(a,b,width,h,flip=false,accent){
  c.save();c.translate(a,b);if(flip)c.scale(1,-1)
  const acc=accent||(fly?'#80efff':'#ff75c7')
  c.fillStyle='#0a081d';c.fillRect(0,0,width,h)
  c.fillStyle=fly?'#292064':'#5c195d';c.fillRect(width*.7,0,width*.3,h)
  c.fillStyle=acc;c.fillRect(0,0,2,h);c.fillRect(width-2,0,2,h)
  for(let y=19;y<h-5;y+=10){
    c.fillStyle='#c083ec66';c.fillRect(6,y,width*.5,4)
    if(fly){c.fillStyle='#b8f5ffc4';c.fillRect(width*.79,y,4,4)}
  }
  round(c,-3,0,width+6,12,2,acc);c.fillStyle='#180b32';c.fillRect(0,3,width,6)
  for(let i=3;i<width-3;i+=8){line(c,i,9,i+4,3,2,acc)}
  glow(c,width*.5,0,34,acc+'4f');c.restore()
 }
 function signal(px,py,text,col){
  c.save()
  const size=clamp(w/48,14,18)
  c.font='bold '+size+'px Arial,sans-serif'
  const span=c.measureText(text).width+22
  px=clamp(px,span/2+5,w-span/2-5)
  round(c,px-span/2,py-14,span,28,5,'#0c061eea')
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(text,px,py+1);c.restore()
 }
 function chevron(px,py,color,sign=1){
  line(c,px-6,py+3*sign,px,py-3*sign,2.4,color)
  line(c,px+6,py+3*sign,px,py-3*sign,2.4,color)
 }
 function drone(o){
  const high=o.type==='high',col=high?'#ff697d':'#fa78e0',mid=o.x+o.width/2
  c.save();c.translate(mid,o.center)
  glow(c,0,0,52,col+'5c')
  for(const s of [-1,1]){
   line(c,0,1,25*s,-5,6,'#1b092b')
   line(c,23*s,-6,23*s,-13,4,'#291140')
   const dx=9+Math.cos(clock*31)*4
   line(c,23*s-dx,-12,23*s+dx,-12,2,col)
   line(c,23*s-dx,-10,23*s+dx,-10,1,'#ffe7ff')
   line(c,20*s,6,14*s,13,3,'#21152f')
  }
  round(c,-18,-13,36,23,9,'#0e0619');round(c,-15,-10,30,15,6,col)
  round(c,-14,-8,28,12,5,'#2d1441')
  for(const i of [-7,7])disc(c,i,-2,3.2,col)
  if(high){
   for(const i of [-1,1]){chevron(0,21+i*4,col,-1)}
   line(c,-7,11,7,11,1.3,'#ffb4c6')
  }else for(const i of [-1,1])chevron(0,-29+i*4,col)
  c.restore()
 }
 function station(o){
  if(o.drone){drone(o);return}
  if(fly){
   const top=o.center-o.gap/2,bot=o.center+o.gap/2,col=o.type==='lock'?'#ffca7b':'#91efff'
   pillar(o.x,top,o.width,top,true,col);pillar(o.x,bot,o.width,H-bot,false,col)
   if(o.type==='sway'||o.type==='lock'){
    for(const s of [-1,1]){
     const dir=o.type==='lock'?s:1
     const yy=s>0?bot+25:top-25
     chevron(o.x+o.width/2,yy,col,dir)
     chevron(o.x+o.width/2,yy+8*dir,col,dir)
    }
   }
   if(!o.passed&&!o.prize){
    line(c,o.x,o.center,o.x+o.width,o.center,1,'#f8efff99')
    disc(c,o.x+o.width/2,o.center,3,'#e2ffff')
   }
   if(o.flow){
    const from=o.x-152,up=o.flow===-1,col=up?'#71f7ff':'#ff89dd'
    c.fillStyle=col+'23';c.fillRect(from,0,102,H)
    for(let i=0;i<5;i++){
     let px=from+i*18+15,offset=(clock*74*o.flow+100*i)%92
     for(let j=offset-92;j<H;j+=92){
      line(c,px,j,px,j-29*o.flow,1.8,col+'94')
      chevron(px,j,col+'c8',-o.flow)
     }
    }
   }
  }else{
   const lift=o.type==='lift',bridge=o.type==='bridge'
   pillar(o.x,ground-o.height,o.width,o.height,false,lift?'#77f8fe':bridge?'#ffaeee':'')
   if(lift)for(const d of [-1,1])chevron(o.x+o.width*.5,ground-o.height*.35+d*5,'#a1f8ff',-d)
   if(bridge){
    c.save();c.translate(o.x+o.width*.5,ground-o.height*.42);c.rotate(Math.PI/2)
    for(const d of [-6,6])chevron(0,d,'#ffb8ec')
    c.restore()
   }
  }
 }
 function shieldDrop(o){
  const px=o.x+o.width/2,py=fly?o.center:rest-74
  glow(c,px,py,33,'#ffdf67b8')
  c.save();c.translate(px,py);c.rotate(Math.PI/4);c.lineWidth=2;c.strokeStyle='#ffde81'
  round(c,-11,-11,22,22,4,'#380d30');c.stroke();c.restore()
  star(c,px,py,7,'#ffe396')
 }

 // Two extra routes share scoring and pause controls. Their world coordinates are
 // time-to-contact and angle, so rotating a phone never moves a collision.
 const special=()=>kind==='orbit'||kind==='shift'
 let theta,direction,roundTime,wave,ring,rail,target,change,origin,tracks,trails,flare,specialSky
 function spawnWave(){
  const lev=sectorOf(score),n=score,pattern=n%5
  const duration=[2.15,1.98,1.8,1.62,1.45][lev],omega=[1.09,1.26,1.45,1.66,1.9][lev]
  const drift=lev>=2?(n%2?1:-1)*(.46+lev*.06):0
  const count=lev===0?1:lev===1?2:lev===2?1:lev===3?2:(n%3===0?3:2)
  // Place the next wave relative to the current trajectory. Even at max speed,
  // a correctly timed reversal can reach the centre of any nearest opening.
  const bias=pattern===2||n%7===4?Math.PI/count:Math.sin(n*2.7)*.21
  ring={duration,omega,drift,count,angle:theta+omega*duration*direction+bias,half:count===1?(lev===0?.81:1.04):count===2?.665:.48}
  roundTime=duration
 }
 function spawnTrack(t){
  const n=wave++,level=sectorOf(n)
  const side=[1,-1,1,1,-1,-1,1,-1,-1,1,1,-1,1,-1,1,1,-1,-1,1,-1,-1,1,1,-1,1,-1,1][n%27]
  const flip=level>=3&&(n%3===0||n%5===1)
  tracks.push({n,t,side,flip,passed:false,charge:n%5===4})
 }
 function resetSpecial(){
  trails=[];direction=1;theta=Math.PI*.7;rail=target=origin=1;change=1
  wave=0;tracks=[];flare=0
  spawnWave();spawnTrack(1.7)
  for(let i=0;i<4;i++)addTrack()
 }
 function addTrack(){
  const pre=tracks.at(-1),lev=sectorOf(pre.n)
  const gap=lev>=1&&pre.n%5===1?.71-lev*.044:[1.32,1.22,1.1,1.0,.875][lev]
  spawnTrack(pre.t+gap)
 }
 function specialAction(){
  flap=.33
  if(kind==='orbit')direction*=-1
  else {origin=rail;target*=-1;change=0}
 }
 function pointSpecial(prize){
  if(prize&&!shield){shield=true;showShield();announce('Щит получен')}
  score++;saveBest(kind,score);records()
  route();flare=.38
 }
 function waveAngle(){return ring.angle-ring.drift*roundTime}
 function impact(offset){
  const d=offset*ring.count
  return Math.abs(Math.atan2(Math.sin(d),Math.cos(d))/ring.count)
 }
 function specialPhysics(dt){
  flare=Math.max(0,flare-dt)
  if(kind==='orbit'){
   theta+=ring.omega*direction*dt;roundTime-=dt
   if(roundTime<=0){
    const dist=impact(theta-ring.angle)
    if(dist<ring.half+.066&&!absorb())return finish('При встрече с волной Кью должен быть в голубом секторе.')
    pointSpecial(score%5===4&&dist>Math.PI/ring.count-.33);spawnWave()
   }
  }else{
   change=Math.min(1,change+dt/.206)
   rail=origin+(target-origin)*change*change*(3-2*change)
   for(const t of tracks){
    t.t-=dt
    if(!t.passed&&t.t<=0){
     if(t.side*rail>-.08&&!absorb())return finish('Переходи на дорожку с бирюзовой меткой чуть раньше.')
     t.passed=true;pointSpecial(t.charge&&rail*t.side<-.87)
    }
   }
   if(tracks[0].t<-.78){tracks.shift();addTrack()}
  }
  if(!reduced){
   const rec=trails.at(-1)
   if(!rec||clock-rec.time>.022)trails.push({time:clock,a:theta,r:rail})
   if(trails.length>16)trails.shift()
  }
 }
 function cacheSpace(){
  specialSky=document.createElement('canvas');specialSky.width=w;specialSky.height=H
  const f=specialSky.getContext('2d'),rand=seeded(962),orbit=kind==='orbit'
  const grad=f.createLinearGradient(0,0,w,H)
  for(const [i,t] of (orbit?['#06071c','#2c0f55','#07091d']:['#041e2a','#13133a','#05162a']).entries())grad.addColorStop(i*.5,t)
  f.fillStyle=grad;f.fillRect(0,0,w,H)
  for(let i=0;i<35;i++){
   const px=rand()*w,py=185+Math.sin(px/150)*70+rand()*120-60
   glow(f,px,py,rand()*115+32,orbit?(i%2?'#f55a9024':'#4b79ef48'):(i%2?'#4ef5db27':'#2f87ba2d'))
  }
  for(let i=0;i<w*.57;i++){
   const px=rand()*w,py=rand()*H
   if(i%28===0)star(f,px,py,rand()*2+1.6,'#ffe9ffca')
   else disc(f,px,py,rand()+.32,'#d7eaff99')
  }
  if(!orbit){
   for(const sign of [-1,1])for(let i=0;i<3;i++){
    f.beginPath();f.moveTo(0,185+sign*190)
    for(let x=0;x<w+45;x+=22)f.lineTo(x,185+sign*(110+15*i+rand()*35+14*Math.sin(x/69+i)))
    f.lineTo(w,185+sign*190);f.fillStyle=['#20688677','#123959','#06122c'][i];f.fill()
   }
  }
 }
 function arc(cx,cy,r,a,b,width,color){
  c.beginPath();c.arc(cx,cy,r,a,b);c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 function gem(cx,cy,size){
  glow(c,cx,cy,32,'#ffb11dad')
  c.save();c.translate(cx,cy);c.rotate(Math.PI/4);round(c,-size,-size,size*2,size*2,3,'#ffcf50');c.restore()
  star(c,cx,cy,size*.86,'#fffada')
 }
 function pilot(px,py,mirror,tilt,span){
  glow(c,px,py,49,'#ffb8ffbd')
  c.save();c.translate(px,py);c.rotate(tilt);c.scale(mirror?-1:1,1)
  c.shadowBlur=4;c.shadowColor='#fedaff';window.kyu9.draw(c,0,0,span,phase);c.restore()
  if(shield||blink>0)arc(px,py,31,0,TAU,2,'#ffdc7f')
 }
 function orbitView(){
  const cx=w/2,cy=H/2,r=Math.min(123,w*.34),f=roundTime/ring.duration,a=waveAngle()
  const at=(ang,len=r)=>[cx+Math.cos(ang)*len,cy+Math.sin(ang)*len]
  for(let i=0;i<5;i++){
   const rr=r+27+i*22
   arc(cx,cy,rr,0,TAU,1,'#c7c7ff30')
   for(let j=0;j<3;j++)arc(cx,cy,rr,clock*.14+i+j*2,clock*.14+i+.38+j*2,2,'#afb4f75c')
  }
  const core=38+2*Math.cos(clock*1.6)
  glow(c,cx,cy,r,'#edd5ff7f');glow(c,cx,cy,core*2,'#ffab55cc')
  disc(c,cx,cy,core+3,'#ffd3a3');disc(c,cx,cy,core,'#0e061c')
  for(let i=0;i<3;i++){
   c.beginPath();c.ellipse(cx,cy,core*1.68-i*3,11+i*3,-.31,0,TAU)
   c.strokeStyle=['#ff8b67','#ffdeac','#f385ff'][i];c.lineWidth=1.5;c.stroke()
  }
  disc(c,cx,cy,core*.95,'#0e061c')
  arc(cx,cy,core*.76,-Math.PI/2,TAU*f-Math.PI/2,2.6,'#ffd399')
  c.fillStyle='#ffedde';c.font='bold 17px monospace';c.textAlign='center';c.fillText(roundTime.toFixed(1),cx,cy+6)
  const outer=r*f*.56+r
  arc(cx,cy,r,0,TAU,6,'#5cf5ff')
  arc(cx,cy,r,0,TAU,2,'#daffff')
  for(let j=0;j<ring.count;j++){
   const mid=a+j*TAU/ring.count,start=mid-ring.half,end=mid+ring.half
   c.beginPath();c.arc(cx,cy,outer,start,end);c.arc(cx,cy,r,end,start,true);c.closePath();c.fillStyle='#fa17474f';c.fill()
   arc(cx,cy,r,start,end,13,'#41082e');arc(cx,cy,r,start,end,7,'#ed315f')
   arc(cx,cy,outer,start,end,4,'#ff6e7c')
   for(const edge of [start,end]){
    line(c,...at(edge),...at(edge,outer),1.5,'#ff6587');disc(c,...at(edge),4,'#ffdbd7')
   }
   for(let k=start+.065;k<end;k+=.153)line(c,...at(k,r-5),...at(k+.045,r+5),1.65,'#ffd6dc')
   if(score%5===4&&!shield)gem(...at(mid+Math.PI/ring.count),8)
  }
  trails.forEach((v,i)=>disc(c,...at(v.a),1+i*.36,'#ffe1f687'))
  const arrow=theta+direction*.52
  c.save();c.translate(...at(arrow));c.rotate(arrow+(direction===1?Math.PI:0))
  chevron(0,0,'#fff9d6');chevron(0,8,'#fff9d6');c.restore()
  pilot(...at(theta),-Math.sin(theta)*direction>0,.26*direction*Math.cos(theta),mode==='idle'?102:83)
 }
 function railsView(){
  const x0=clamp(w*.19,66,167),travel=clamp((w-x0)/2.1,132,260)
  const lane=(side,px)=>185+side*76+(score>=10?Math.sin((px-x0)/103+clock*2.4)*22:0)
  for(const s of [-1,1]){
   const col=s<0?'#99fbdf':'#8fc1ff'
   c.beginPath()
   for(let px=0;px<=w+14;px+=12)c.lineTo(px,lane(s,px))
   c.strokeStyle=col+'25';c.lineWidth=24;c.stroke()
   c.strokeStyle=col;c.lineWidth=1.2;c.stroke()
   for(let px=-(clock*travel)%54;px<w;px+=54)disc(c,px,lane(s,px),2.5,col)
  }
  for(const t of tracks){
   const px=x0+t.t*travel
   if(px<-48||px>w+50)continue
   const swap=t.flip?clamp((t.t-.52)/.36,0,1):0
   const py=lane(t.side*Math.cos(swap*Math.PI),px),safeY=lane(-t.side,px)
   if(!t.passed){
    if(t.charge&&!shield)gem(px,safeY,10)
    else{arc(px,safeY,17,0,TAU,2,'#73ffe9');star(c,px,safeY,7,'#bffff0')}
    if(swap>0){
     const y2=lane(t.side,px)
     line(c,px,py,px,y2,3,'#ff446996')
     chevron(px,y2,'#ffbfbb',-t.side)
    }
   }
   glow(c,px,py,50,'#f91c528c')
   c.save();c.translate(px,py);c.rotate(Math.sin(clock*1.3)*.35)
   for(let i=0;i<8;i++){
    c.rotate(TAU/8)
    line(c,0,-13,0,-29,5,'#be2352');line(c,0,-15,0,-29,1.5,'#ffb4a1')
   }
   disc(c,0,0,18,'#ff6384');disc(c,0,0,15,'#2c0a23')
   line(c,-6,-6,6,6,3.8,'#ff889a');line(c,-6,6,6,-6,3.8,'#ff889a');c.restore()
  }
  trails.forEach((t,i)=>disc(c,x0-(clock-t.time)*travel,lane(t.r,x0),1+i*.4,'#b0effb8a'))
  pilot(x0,lane(rail,x0),true,(target-rail)*.25,mode==='idle'?119:100)
 }
 function paintSpecial(){
  if(!specialSky||specialSky.width!==w)cacheSpace()
  c.drawImage(specialSky,0,0)
  c.save();c.lineCap='round'
  if(kind==='orbit')orbitView();else railsView()
  if(flare>0){
   const px=kind==='orbit'?w/2:w*.25
   for(let i=0;i<6;i++)star(c,px+Math.cos(i*TAU/6)*(1-flare)*70,H/2+Math.sin(i*TAU/6)*(1-flare)*70,flare*12,'#fff5b4')
  }
  if(flash>0&&mode==='run')signal(w/2,25,flair,'#ffeca9')
  c.restore()
 }

 function paint(){
  if(special())return paintSpecial()
  if(!sky)return
  const idle=mode==='idle'
  c.drawImage(sky,0,0)
  for(let i=0;i<3;i++){
   let layer=layers[i],off=distance*[.08,.16,.34][i]%layer.width
   c.drawImage(layer,-off,0);c.drawImage(layer,layer.width-off,0)
  }
  if(sector>0){
   c.fillStyle=['','#652efa16','#a81a6a18','#00145935','#45128b26'][sector]
   c.fillRect(0,0,w,H)
   for(let i=0;i<sector*4;i++){
    const dx=w-(distance*.2+i*173)%w,dy=12+((i*97)%185)
    line(c,dx,dy,dx+18,dy-5,1.1,'#ffebff52')
   }
  }
  if(!fly){
   c.fillStyle='#130b27';c.fillRect(0,ground,w,H-ground)
   c.fillStyle='#f596f7';c.fillRect(0,ground,w,3)
   c.fillStyle='#691574';c.fillRect(0,ground+7,w,4)
   for(let i=-distance%64;i<w;i+=64){
    c.fillStyle='#240f32';c.fillRect(i,ground+15,55,18);c.fillStyle='#603080';c.fillRect(i+10,ground+18,24,3)
   }
   // The marks move with the obstacles. They show where to jump, not the hitbox.
   for(const o of obstacles)if(!o.passed&&o.type!=='high'){
    const px=o.x-pace*.32,hot=px-x<pace*.22&&px-x>-pace*.15
    if(hot)glow(c,px,ground,45,'#ff44b6bc')
    line(c,px-25,ground+1,px+25,ground+1,5,hot?'#fffa8a':'#fe71bf')
    chevron(px,ground+20,hot?'#fffcad':'#ff85ca')
    chevron(px,ground+27,hot?'#fffcad':'#ff85ca')
   }
  }else{
   const edge=Math.min(y,H-y),col=edge<64?'#ff868b':'#77dde899'
   for(let j=-distance%22;j<w;j+=22){line(c,j,2,j+12,2,3,col);line(c,j,H-2,j+12,H-2,3,col)}
  }
  for(const o of obstacles){
   if(o.x>w+157||o.x+o.width<-20)continue
   station(o);if(o.prize&&!o.passed&&!shield)shieldDrop(o)
  }
  const py=y-(idle&&!fly?18:0)+(idle&&!reduced?Math.sin(clock*2.7)*3:0)
  for(let p of dust)star(c,p.x,p.y,p.life*6.2,p.col)
  const span=idle?Math.min(140,x*1.72):110
  glow(c,x,py,idle?85:63,fly?'#a1eeffae':'#ffb4fcb5')
  if(!fly){
   c.beginPath();c.ellipse(x,ground-1,15+(y-180)*.09,3,0,0,TAU);c.fillStyle='#380535c0';c.fill()
  }
  c.save();c.translate(x,py);c.rotate(fly?clamp(v/1000,-.2,.27):clamp(v/1600,-.18,.19));c.scale(-1,1)
  c.shadowColor=fly?'#a1edff':'#ffbcf2';c.shadowBlur=4*canvas.width/w
  window.kyu9.draw(c,0,0,span,phase);c.restore()
  if(shield||blink>0){
   c.save();c.lineWidth=2;c.strokeStyle=shield?'#ffe899':'#ffdba2a8'
   disc(c,x,py,shield?34:49-blink*24,'#ffea8014');c.stroke();c.restore()
  }
  if(mode==='run'){
   const next=obstacles.find(o=>!o.passed)
   if(flash>0)signal(w/2,25,flair,'#ffeca9')
   else if(next&&next.x-x<pace*.9&&next.x>x-20){
    const hint=next.flow?(next.flow<0?'Поток вверх':'Поток вниз'):({high:'Пройди под дроном',low:'Перепрыгни дрона',lift:'Подъёмник',bridge:'Удерживай прыжок',lock:'Створки шлюза',sway:'Подвижные ворота'})[next.type]
    if(hint)signal(w/2,25,hint,next.type==='high'?'#ff98a7':'#fbddff')
    else if(next.prize&&!shield)signal(w/2,25,'Ромб даёт щит','#ffe29b')
   }
  }
 }
 function tune(o){
  // Motion stays continuous for the whole approach; no sudden pop on stage changes.
  const beat=Math.sin(clock*1.95+o.n*1.37)
  if(fly){
   o.center=o.base+(o.type==='sway'?beat*24:0)
   o.gap=o.open+(o.type==='lock'?Math.sin(clock*2.65+o.n)*24:0)
  }else if(o.drone)o.center=ground-(o.type==='high'?118:51)+beat*4
  else if(o.type==='lift')o.height=53+beat*15
 }
 function obstacle(at){
  const n=gate++,tier=sectorOf(n),slot=n%5
  const o={x:at,n,passed:false,prize:slot===4,protected:false}
  if(fly){
   o.width=48
   o.type=tier===0?'gate':tier===1?'sway':tier===2?'wind':tier===3?'lock':['wind','sway','lock','wind','sway','lock'][n%6]
   o.flow=o.type==='wind'?((n%4===0||n%4===1)?1:-1):0
   o.open=[196,179,174,168,152][tier]+(o.type==='lock'?10:0)
   o.base=n===0?H*.5:(H*.5+Math.sin(n*1.48)*(38+tier*4))
   nextGap=[223,234,254,259,245][tier]+12*Math.sin(n*3.77)
  }else{
   o.type=tier===0?'roof':tier===1?['bridge','roof','bridge','roof','bridge'][slot]:tier===2?['high','low','high','roof','low'][slot]:tier===3?['lift','roof','lift','high','lift'][slot]:['low','bridge','high','lift','roof','high','bridge','lift','low','roof','bridge'][n%11]
   o.drone=o.type==='high'||o.type==='low'
   o.width=o.type==='bridge'?Math.round(pace*.51):o.drone?44:34+(n*13)%22
   o.height=o.type==='bridge'?64:n===0?40:42+((n*19)%23)
   nextGap=pace*(o.type==='bridge'?1.68:1.55-tier*.071+.07*Math.sin(n*3.6))
   if(o.type==='high')o.prize=false
  }
  tune(o);obstacles.push(o)
 }
 function speed(){return fly?Math.min(201,136+score*2.3):Math.min(293,195+score*3.42)}
 function reset(){
  y=fly?H*.5:rest;v=0;distance=0;clock=.35;score=0;obstacles=[];dust=[];holding=false;buffered=0
  phase=0;flap=0;shield=false;blink=0;flash=0;finishNote='';sector=-1;gate=0;pace=speed()
  if(special())resetSpecial();else obstacle(Math.min(w*.8,x+(fly?324:395)))
 }
 function select(game){
  kind=game;specialSky=null;fly=kind==='fly';mode='idle';root.dataset.game=kind
  for(const b of root.querySelectorAll('[data-g]'))b.setAttribute('aria-pressed',String(b.dataset.g===kind))
  records()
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
   reset()
   // Wide and narrow screens get the same time to land after the initial jump.
   if(!special()&&!fly)obstacles[0].x=Math.max(obstacles[0].x,x+310)
   startBest=best9[kind];mode='run';was=0;info.textContent='';update();schedule()
   if(special())return
  }
  if(special())return specialAction()
  holding=true
  if(fly){v=-205;flap=.29}
  else if(y>=rest-.1){v=-430;flap=.29}
  else buffered=.135
 }
 function pause(){
  if(mode!=='run')return
  holding=false;mode='pause';update()
 }
 function finish(note){
  finishNote=note;mode='over';endedAt=performance.now();holding=false;update()
  if(!score)info.textContent='За каждое пройденное препятствие Кью получает одно очко.'
 }
 function burst(color){
  if(reduced)return
  for(let i=0;i<8;i++)dust.push({x:x-10-i*7,y:y+Math.random()*42-21,life:.8,col:color})
 }
 function absorb(){
  if(!shield)return false
  shield=false;showShield();blink=.55;announce('Щит спас Кью');if(!special()){burst('#ffdc72')}return true
 }
 function hit(o){
  // Circular body, not the wing sprite. Rounded corners forgive glancing passes.
  if(o.drone){
   const dx=x-(o.x+o.width/2),dy=y-o.center
   return dx*dx/1156+dy*dy/676<1
  }
  const dx=Math.max(0,o.x-x,x-o.x-o.width)
  if(dx>=radius)return false
  const dy=fly?Math.max(0,o.gap/2-Math.abs(y-o.center)):Math.max(0,ground-o.height-y)
  return dx*dx+dy*dy<radius*radius
 }
 function physics(dt){
  clock+=dt;phase+=dt*((fly?8:holding&&v>=0&&y<rest?4.8:8)+flap*44);flap=Math.max(0,flap-dt)
  pace=speed();distance+=dt*pace
  blink=Math.max(0,blink-dt);flash=Math.max(0,flash-dt)
  if(special())return specialPhysics(dt)
  const wind=fly&&obstacles.find(o=>o.flow&&x>=o.x-152&&x<=o.x-50)
  v+=(fly?684+(wind?wind.flow*184:0):1010)*dt
  if(!fly&&holding&&v>76)v=76
  y+=v*dt
  if(!fly&&y>=rest){
   y=rest;v=buffered>0?-430:0
   if(buffered>0){flap=.29;buffered=0}
  }
  buffered=Math.max(0,buffered-dt)
  if(fly&&(y<radius||y>H-radius)){
   if(!absorb())return finish(y<radius?'Слишком высоко. Дай Кью немного опуститься.':'Ещё один взмах поможет удержать высоту.')
   y=clamp(y,radius+4,H-radius-4);v=y>H*.5?-210:55
  }
  for(let o of obstacles){
   o.x-=pace*dt;tune(o)
   if(o.prize&&!o.passed&&!shield&&Math.hypot(x-o.x-o.width/2,y-(fly?o.center:rest-74))<26){
    shield=true;o.prize=false;showShield();announce('Щит получен');burst('#ffe184')
   }
   if(!o.passed&&!o.protected&&hit(o)){
    if(!absorb())return finish(fly?'Держись в центре светлого прохода.':o.type==='high'?'Пройди под красным дроном без прыжка.':o.type==='bridge'?'Удерживай прыжок до конца моста.':'Прыгай, когда нижняя метка окажется под Кью.')
    o.protected=true
   }
   if(!o.passed&&o.x+o.width<x-radius){
    score++;o.passed=true;saveBest(kind,score);records()
    route();burst('#fff2ff')
   }
  }
  let last=obstacles.at(-1)
  while(last.x+nextGap<w+154){
   obstacle(last.x+nextGap);last=obstacles.at(-1)
  }
  if(obstacles[0].x+obstacles[0].width<-85)obstacles.shift()
  if(Math.random()<dt*17&&!reduced)dust.push({x:x-19,y:y+Math.random()*10-5,life:.4,col:shield?'#ffdf83':'#ffeaff'})
  dust=dust.filter(p=>{p.life-=dt;p.x-=dt*pace*.82;return p.life>0})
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
  const id=Object.keys(routes).find(id=>e.key===key(id))
  if(id){readBest(id);records();route()}
 })
 on(document,'visibilitychange',()=>{if(document.hidden)pause()})
 on(window,'blur',pause)
 on(pauseBtn,'click',()=>{if(mode==='run')pause();else if(mode==='pause'){attempt();field.focus({preventScroll:true})}})
 for(let b of root.querySelectorAll('[data-g]'))on(b,'click',()=>{if(kind!==b.dataset.g)select(b.dataset.g)})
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
