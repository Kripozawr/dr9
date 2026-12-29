// Original DR9 skyline and title waves, for the standalone edition.
;(()=>{
'use strict'
const $=id=>document.getElementById(id)
const canvas=$('sky'),cx=canvas.getContext('2d'),portal=$('intro')
let anim=0,last=0,stopped=matchMedia('(prefers-reduced-motion: reduce)').matches
function wave(t){
 const w=canvas.width,h=canvas.height;cx.fillStyle='#05030d';cx.fillRect(0,0,w,h);
 for(let [x,y,c] of [[.06,.22,'#360356'],[.93,.75,'#38086d'],[.44,.55,'#1c0353']]){
 let g=cx.createRadialGradient(w*x,h*y,0,w*x,h*y,w*.57);g.addColorStop(0,c);g.addColorStop(1,'#0e001100');cx.fillStyle=g;cx.fillRect(0,0,w,h)}
 cx.globalCompositeOperation='lighter';
 for(let j=0;j<3;j++){
  const g=cx.createLinearGradient(0,0,w,h*.48);g.addColorStop(0,['#f713c83b','#1240e062','#6412ef11'][j]);g.addColorStop(.33,'#6422fe38');g.addColorStop(.6,'#410edb18');g.addColorStop(.84,['#fd079841','#8120ff6b','#1f2cfa35'][j]);g.addColorStop(1,'#761bea3a');cx.strokeStyle=g;
  for(let l=0;l<62;l++){
   let f=l/62;cx.beginPath();cx.lineWidth=.6+1.25*Math.pow(Math.sin(l*.22),8);
   for(let i=0;i<=155;i++){
    let u=i/155,y=.47+.12*j+Math.sin(u*6.6-2.2+f*.42+t*.38+j*.73)*.21+Math.cos(u*11+t*.27+f*1.1)*.067+(f-.5)*(.26+.23*Math.cos(t*.33+u*7+j*3));
    cx.lineTo(w*u,h*y)
   }cx.stroke()
  }
 }
 for(let i=1;i<205;i++){
 let x=w*((Math.sin(i*15.3)+1)/2),y=h*((i*.61803)%1);cx.fillStyle=i%4?'#a485fa61':'#fe4cda80';cx.fillRect(x,y,1.3,1.3);
 if(i%34===0){cx.fillStyle=i%3?'#a72fe6':'#4037ff';let r=11+4*Math.sin(i+t);cx.beginPath();for(let k=0;k<8;k++){let a=k*Math.PI/4,d=k%2?r*.17:r;cx.lineTo(x+d*Math.cos(a),y+1.4*d*Math.sin(a))}cx.fill()}
 }cx.globalCompositeOperation='source-over'
}
function size(){canvas.width=Math.min(1700,innerWidth*1.35);canvas.height=Math.round(canvas.width/innerWidth*innerHeight);wave(last/1000)}

document.querySelector('.introLogo').innerHTML='<svg viewBox="0 0 320 260" role="img" aria-label="DR9"><defs><linearGradient id="cir"><stop stop-color="#8501a6"/><stop offset="1" stop-color="#3c47ff"/></linearGradient></defs>\n<circle cx="151" cy="127" r="115" fill="none" stroke="url(#cir)" stroke-width="1.5"/>\n<g fill="#ff009e" font-size="66" font-family="Unbounded" font-weight="800" transform="translate(79 0) scale(1.16 1)"><text y="73">D</text><text y="151">R</text><text y="227">9</text></g>\n<path d="M206 88 213 135 261 130 217 150 238 189 206 158 171 189 192 150 152 130 199 135Z" fill="none" stroke="#2850ff" stroke-width="5"/><path d="M151 130 188 150 151 254Z" fill="#4400ff" opacity=".54"/>\n<path d="M49 195l3 13 11 2-11 2-3 15-3-15-11-2 11-2Z" fill="#ff009e"/><path d="M262 8l3 22 17 2-17 4-3 20-3-20-17-4 17-2Z" fill="#6257ff"/></svg>'
function loop(t){if(!portal.open||stopped)return;if(t-last>48){wave(t/1000);last=t}anim=requestAnimationFrame(loop)}
window.intro9=()=>{portal.classList.remove('closing');portal.showModal();size();$('enter').focus();cancelAnimationFrame(anim);loop(performance.now())}
addEventListener('resize',()=>{if(portal.open)size()})
portal.onclose=()=>cancelAnimationFrame(anim)
$('enter').onclick=()=>{
 if(stopped)return portal.close()
 portal.classList.add('closing')
 setTimeout(()=>portal.close(),480)
}
const routes9=[['','','','','','#ff56c4','#8629ff','#370b6f'],['','','','','','#85eeff','#0871f4','#13246b'],['','','','','','#c687ff','#741adb','#310952'],['','','','','','#ff616b','#cd104e','#600527']]
window.city9=(city,route=0)=>{
 const ctx=city.getContext('2d')
function drawCity(){
 const [,,,,,sun,purple,dusk]=routes9[route],w=1560,h=480,z=ctx;
 city.width=w*1.5;city.height=h*1.5;z.scale(1.5,1.5);
 let seed=38127+route*9;
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function rect(x,y,a,b,color){z.fillStyle=color;z.fillRect(x,y,a,b)}
 function line(x,y,r,s,color,l=1){z.beginPath();z.moveTo(x,y);z.lineTo(r,s);z.lineWidth=l;z.strokeStyle=color;z.stroke()}
 function grad(x,y,r,colors){let g=z.createRadialGradient(x,y,0,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 function star(x,y,r,c){z.fillStyle=c;z.beginPath();for(let i=0;i<8;i++){let a=Math.PI*i/4,t=i%2?r*.17:r;z.lineTo(x+t*Math.cos(a),y+t*1.34*Math.sin(a))}z.fill()}
 const moonX=1125,moonY=207;
 rect(0,0,w,h,'#070414');rect(0,0,w,h,grad(1115,350,706,[sun,purple,dusk,'#0c061b']));
 for(let j=0;j<620;j++){let x=rand()*w,y=rand()*330,r=rand();rect(x,y,r*1.8,r*1.8,'#ebe2ff88');if(j%93===0)star(x,y,2+rand()*6,'#efdcff')}
 for(let j=0;j<13;j++){let x=550+980*rand(),y=140*rand();line(x,y,x-155,y+86,'#db97ff50',.7)}
 rect(0,0,w,h,grad(moonX,moonY,303,[sun,sun+'8e',sun+'00']));
 z.save();z.beginPath();z.arc(moonX,moonY,141,0,Math.PI*2);z.clip();let g=z.createLinearGradient(0,65,0,345);g.addColorStop(0,'#ffe6f4');g.addColorStop(.31,sun);g.addColorStop(1,purple);rect(945,55,360,340,g);
 for(let i=0;i<41;i++)rect(970,140+i*5.7,310,i*.093,dusk+'9f');z.restore();
 for(let j=0;j<9;j++){z.beginPath();z.ellipse(moonX,moonY,250+j*14,71+j*5,-.4,0,Math.PI*2);z.strokeStyle=j===1?'#ffffffb5':'#e5adff47';z.lineWidth=j===4?2:.65;z.stroke()}
 star(1354,91,15,'#ffffff');star(880,259,10,sun);
 for(let i=0;i<40;i++){let x=rand()*w,y=rand()*170+160;rect(x,y,rand()*218,rand()*4,'#e1cfff19')}
 const colors=['#461156','#230d4b','#140832','#0a051e','#050312'];
 function tower(x,y,b,layer,feature){
 let c=colors[layer],edge=x<1100?x+b-3:x;
 rect(x,y,b,h-y,c);rect(x,y,b,2,sun+'87');rect(edge,y,2,h-y,sun+'99');rect(x+b*.67,y,b*.28,h-y,'#03020bb3');
 let top=rand()*b*.56+4;
 rect(x+b*.15,y-top,b*.55,top,c);rect(x+b*.4,y-top*1.5,b*.21,top,c);rect(x+b*.15,y-top,b*.55,2,purple);
 if(rand()>.36){let a=x+b*.5,l=y-top*1.5-16-rand()*45;rect(a,l,1.7,y-l,c);rect(a-1,l,3,3,sun);rect(a-13,l-13,26,26,grad(a,l,13,[sun+'bf',sun+'00']))}
 for(let r=y+8;r<h;r+=5+layer){
  if(rand()>.93)rect(x+1,r,b-2,1.3,purple+'80');
  for(let col=x+4;col<x+b-4;col+=4.2+layer*.4){
   let k=rand();if(k<.63)continue;
   rect(col,r,2.1,rand()*2.9,k<.92?purple+'b0':k<.99?sun:'#b4eaff')
  }
 }
 if(feature){
  rect(x+b*.1,y-22,2.5,h-y,sun);rect(x+b*.18,y+28,2.5,h-y,purple);
  rect(x+b*.47,y+35,b*.44,99,'#120721');rect(x+b*.47,y+35,b*.44,99,purple+'55');
  z.save();z.shadowBlur=14;z.shadowColor=sun;z.fillStyle=sun;z.font='800 20px Unbounded,Arial';['D','R','9'].forEach((a,i)=>z.fillText(a,x+b*.57,y+61+i*29));z.restore()
 }
 }
 for(let layer=0;layer<5;layer++){
  let x=280;
  while(x<w){let b=8+rand()*(26+layer*11),y=254+layer*44+rand()*55-Math.abs(x-1080)*.20-rand()*80;
   tower(x,y,b,layer,false);x+=b+rand()*7}
  if(layer===1){tower(794,143,43,layer,false);tower(1213,182,32,layer,false)}
  if(layer===2){tower(1342,116,79,layer,true);tower(833,198,62,layer,true);tower(968,239,41,layer,false)}
  if(layer<3)rect(0,0,w,h,grad(1090,379+layer*30,419,[sun+'ab',purple+'23',dusk+'00']));
 }
 for(let i=0;i<5;i++){
  z.beginPath();z.moveTo(947,492+i*7);z.bezierCurveTo(1000,378,1390,413,1590,246+i*17);z.strokeStyle=['#070220',sun,'#050315',purple,'#080612'][i];z.lineWidth=[12,3,15,2,27][i];z.stroke()
 }
 for(let j=0;j<14000;j++)rect(rand()*w,rand()*h,rand()*2,.9,'#edc0ff21');
 const fade=z.createLinearGradient(0,0,1020,0);['#090516','#0e071efc','#100724ed','#0c07188f','#08051700'].forEach((c,i)=>fade.addColorStop(i/4,c));rect(0,0,w,h,fade)
}

drawCity()
}
})()

// Animated weather lives in the city scene only.
;(()=>{
const choices={
 snow:['Снег','M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l3-1-1-3M20 14l-3 1 1 3M4 14l3 1-1 3M20 10l-3-1 1-3'],
 rain:['Дождь','M4 14a4 4 0 0 1 1-8 6 6 0 0 1 11.6 1A4 4 0 0 1 19 14H4ZM8 17l-2 4M13 17l-2 4M18 17l-2 4'],
 leaves:['Листопад','M4 16C-1 5 15 6 20 2c1 10-1 20-13 17M3 22 15 10M10 15l4 .4M10 15V11'],
 stars:['Звездопад','M15 2c1 6 2 7 7 8-5 1-6 2-7 8-1-6-2-7-7-8 5-1 6-2 7-8ZM2 17l4-4M5 22l6-6'],
 clear:['Без эффектов','M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0']
}
const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+choices[k][1]+'"/></svg>'
window.weather9=root=>{
 const life=new AbortController(),{signal}=life,reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let kind=reduce.matches?'clear':'snow',w=1,h=1,frame=0,last=0,live=true,parts=[],tick=0
 try{let old=localStorage.getItem('dr9.sky');if(Object.hasOwn(choices,old))kind=old}catch{}
 root.insertAdjacentHTML('beforeend','<canvas class="weatherSky" aria-hidden="true"></canvas><div class="weatherMenu"><button class="weatherChoice" aria-label="Погода над Роделией" aria-controls="weatherOptions" aria-expanded="false"></button><div id="weatherOptions" role="group" aria-label="Погода над Роделией" hidden>'+Object.keys(choices).map(k=>'<button data-weather="'+k+'" aria-pressed="false">'+icon(k)+choices[k][0]+'</button>').join('')+'</div></div>')
 const menu=root.querySelector('.weatherMenu'),toggle=menu.querySelector('button'),list=menu.lastChild,canvas=root.querySelector('.weatherSky'),ctx=canvas.getContext('2d')
 function close(){list.hidden=true;toggle.setAttribute('aria-expanded','false')}
 toggle.onclick=()=>{list.hidden=!list.hidden;toggle.setAttribute('aria-expanded',String(!list.hidden))}
 document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target))close()},{signal})
 menu.addEventListener('focusout',e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget))close()},{signal})
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!list.hidden){close();toggle.focus()}},{signal})
 function size(){
  w=canvas.clientWidth;h=canvas.clientHeight
  const dpr=Math.min(2,window.devicePixelRatio||1)
  canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)
  const density={clear:0,rain:117,snow:200,stars:20,leaves:27}[kind]
  parts=Array.from({length:Math.round(density*Math.max(.35,w*h/650000))},(_,i)=>({x:Math.random()*w,y:Math.random()*h,z:Math.random()**2,a:Math.random()*6.28,hue:i%4}))
  paint(0)
 }
 function paint(dt){
  const c=ctx
  c.clearRect(0,0,w,h);tick+=dt
  for(const p of parts){
   const z=p.z,s=Math.sin(tick*1.35+p.a),v=.35+.95*z
   let dx=0,dy=0
   c.save();c.translate(p.x,p.y);c.globalAlpha=.43+.53*z
   if(kind==='snow'){
    dx=13*s+v*9;dy=20+z*48
    c.fillStyle=p.hue===1?'#e1ddff':'#fff'
    if(z>.86){
     const r=2.8+z*2
     c.rotate(p.a+tick*.38);c.strokeStyle='#fff6ff';c.lineWidth=1.1;c.lineCap='round'
     for(let j=0;j<6;j++){
      c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(r,0);c.moveTo(r*.48,0);c.lineTo(r*.76,-1.15);c.moveTo(r*.48,0);c.lineTo(r*.76,1.15);c.stroke()
     }
    }else{c.beginPath();c.arc(0,0,.7+z*1.8,0,Math.PI*2);c.fill()}
   }else if(kind==='leaves'){
    dx=30+40*s;dy=27+z*49
    c.rotate(p.a+tick*.85+s);c.scale(4+z*6,(5+z*6)*(.25+.75*Math.abs(s)))
    c.fillStyle=['#ff926b','#ffc37c','#ea5f86','#e57a49'][p.hue]
    c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-.22,-1.3,1,0);c.quadraticCurveTo(.1,1,-1,0);c.fill()
    c.strokeStyle='#71204d';c.lineWidth=.09;c.beginPath();c.moveTo(-1.3,0);c.lineTo(.64,0);c.stroke()
   }else if(kind==='rain'){
    dy=450+z*280;dx=-dy*.2
    c.strokeStyle='#b8d5ff';c.lineWidth=.7+z;c.globalAlpha*=.58;c.beginPath();c.moveTo(0,0);c.lineTo(3*v,-15*v);c.stroke()
   }else{
    dx=-150*v;dy=95*v;c.globalAlpha*=.6+.4*s
    c.rotate(-.56);const g=c.createLinearGradient(0,0,70*v,0);g.addColorStop(0,'#ffd7fa');g.addColorStop(1,'#e965ff00');c.fillStyle=g;c.fillRect(0,-.8,70*v,1.6)
    c.fillStyle='#ffedfd';c.beginPath();c.moveTo(-5,0);c.lineTo(-1,-1);c.lineTo(0,-6);c.lineTo(1,-1);c.lineTo(5,0);c.lineTo(1,1);c.lineTo(0,6);c.lineTo(-1,1);c.fill()
   }
   c.restore()
   p.x+=dt*dx;p.y+=dt*dy
   if(p.y>h+35){p.y=-12;p.x=Math.random()*w}
   if(p.x< -70)p.x=w+20
   if(p.x>w+24)p.x=-14
  }
 }
 function schedule(){
  cancelAnimationFrame(frame)
  if(!live||document.hidden||signal.aborted||kind==='clear')return
  frame=requestAnimationFrame(loop)
 }
 function loop(t){if(t-last>=30){paint(Math.min(.06,(t-last)/1000));last=t}schedule()}
 function set(){
  toggle.innerHTML=icon(kind)+'<b>'+choices[kind][0]+'</b><svg width="13" height="10" viewBox="0 0 12 9" fill="none" aria-hidden="true"><path d="M1 2l5 5 5-5" stroke="currentColor" stroke-width="1.5"/></svg>'
  toggle.setAttribute('aria-label','Погода над Роделией · '+choices[kind][0])
  for(const b of list.children)b.setAttribute('aria-pressed',String(b.dataset.weather===kind))
  size();schedule()
 }
 for(const b of list.children)b.onclick=()=>{kind=b.dataset.weather;try{localStorage.setItem('dr9.sky',kind)}catch{}close();toggle.focus({preventScroll:true});set()}
 const bounds=new ResizeObserver(size),view=new IntersectionObserver(([it])=>{live=it.isIntersecting;schedule()})
 bounds.observe(canvas);view.observe(root);document.addEventListener('visibilitychange',schedule,{signal});set()
 return ()=>{life.abort();bounds.disconnect();view.disconnect();cancelAnimationFrame(frame)}
}
})()
