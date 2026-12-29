/* Кью. Сетка оригинала DR9 №106, одна клетка на пиксель. */
;(()=>{
'use strict'
const W=40,H=25,TAU=Math.PI*2
const ink={
 k:'#2e0456',d:'#200339',b:'#0e021a',p:'#764388',l:'#9061b1',q:'#4b2a61',
 j:'#6d1762',t:'#5d165c',h:'#420267',r:'#b60b60',m:'#a70b73',o:'#613574',
 a:'#6286e6',c:'#6998ea',u:'#70b4eb',w:'#cdc2d2'
}
// Уши, повязка, открытый глаз, мордочка и бант остаются на своей сетке.
const body=[
 '...k.......k....',
 '...kk......kk...',
 '..kppk....kllk..',
 '..kpppk..klllkk.',
 '..krpph.klljjkk.',
 '..kmrhkkklljjdd.',
 '.kaahpppppljdd..',
 '.acucmpdbppdd...',
 '.aucaqquwdpk....',
 '.haaqqqcappkk...',
 'hrlllllppqqdu...',
 'klljjllppqqdc...',
 '.dlllllqqqqcq...',
 '..dddddqqqqcq...',
 '...qcuoccouqq...',
 '...qqccuucpprqr.',
 '...qqpccccppmmq.',
 '...qqcuppucmpqq.',
 '...tqcuppucpppq.',
 '...tqcuppucpppqq',
 '...ddpcppucpppqq',
 '.....dpppucppqqd',
 '......dppcppqqd.',
 '.......dqqqqqd..',
 '.......dddddd...'
]
// В каждой строке два крыла, от наружного края к плечу.
// Первое число задаёт верхнюю строку позы. Дальнее крыло уходит за щёку.
const poses=[
 [2,`
kkkkkkk kkkkkkkk
.kllllkk .kpppppkkk
..klllllk ..kpppllllk
...kplllkk ...kppllllkkkk
...kjjjtll ....kkttttllllk
...kjjtjll .....kjjttllllk
....kkjjlp .....kjjjjttppk
.....kjjlp .....kjjjjjtppkk
.....kjjp ......kkjjjtppppkk
.....kjth .......kjjttppppkk
......kkjt .......kjjppttttpp
.......kjtt .......kjtppttjtpp
.......kjttt ........kkpptjjjtt
.......ktjjt .........kpptjjj
........kkjt .........kttjjjj
.........kjt .........ktjjjjt
..........kk ..........ddjjjt
...........k ...........djjt
............ ............ddd`],
 [4,`
kkkkkkkk kkkkkkkkk
.kllllllkk .kppppplllkk
..kplllllp ..kpppllllllkk
..kkttplll ...ktttttlllllk
...kjjjjpl ...kjjjjtttlllpkk
...kjjjjpl ....kjjjjjttpplppk
....kjjjtp ....kjjjjjttpppppk
....kkjjtp .....kkjjjttpppppp
......kjjt .......kjjppttttpp
......kjjtt .......kjtppttjtpp
......kjjjtt .......kjtpptjjjtt
.......ktjjt ........kkpptjjj
........kkjt .........kttjjjj
.........kjt .........ktjjjjt
..........kk ..........ddjjjt
...........k ...........djjt
............ ............ddd`],
 [6,`
..kkkkkkkk ....kkkkkkkk
kklllllllp kkkkppppllllkkk
.kpllllllp .kppppllllllllpkk
..kttttplp ..kttttttlllllppkk
..kjjjjtpp ..kjjjjjttttpppppk
...kjjjttt ...kjjjjjtttpppppp
...kkjjjtt ...kkjjjjjttpppppp
.....kjjjtt .....kkjjtppptttpp
.....ktjjttt .......kjtppptjjtt
.....ktjjjtt .......kjtppptjj
......kkjjjt .......kjtppptjj
........kkjt ........kkttjjjt
..........kk ..........djjjjt
...........k ...........djjt
............ ............ddd`],
 [8,`
.......kkk ........kkkkkkk
...kkkkllp ....kkkkplllllpkk
kkkplllllp .kkkppplllllllppkk
.kpllllppt kppppllllllppppppk
..kptttjjt .kppttttttpppppppp
..kjjjjjjtt ..kjjjjjjjppptttpp
..kkjjjjjttt ..kkjjjjtppptjjjtt
....kkjjjjtt ....kkjjtppptjjj
......kjjjtt ......kjtppptjjj
......kjjjjt ......kjtppptjjt
.......kkttt .......kktttjjjt
.........kkk .........ddjjjt
............ ...........dddd`],
 [9,`
........kk .........kkkkkkk
.....kkkll ......kkkllllllpkk
...kkllllp ....kkppllllllpppk
kkkplllppt .kkkpppllllppppppp
.kpllpptjtt kppplllpttttppptpp
..kpttjjjjtt .kppttttjjjppptjtt
..kjjjjjjjtt ..kjjjjjjtppptjj
...kkjjjjjtt ...kkjjjjtppptjt
.....kjjjjtt .....kjjjtppptjt
......kjjjtt ......kkjttpptjt
.......kkjtk ........dkttjjt
.........kk ...........dddd`],
 [10,`
.........k ..........kkkkkk
......kkk ........kklllllpkk
....kkllpp .....kkkpllllllppp
..kklllpptt ...kkpppllllpppppp
.kpllllptttt .kkppplllpppttttpp
kpppllptjjtt kppplllpptttjjjt
.kppttjjjjjt .kpppptttjjptjjt
..kkjjjjjjjt ..kkttjjjjpptjjt
....kkjjjjtt ....kkjjjtppjjtt
......kjjjtt ......kjjtppjjt
......kkjjtd ......kjtppjjtd
........kkk ........kkttdd
............ ..........dd`],
 [11,`
........kk ..........kkkkkk
......kkll ........kkplllllpk
....kkllppp ......kkplllllpppp
...kllllpptt ....kkplllllpppppt
..kllllpptjt ..kkpllllpppttjt
.kplllpptjjt .kpppllppttttpjt
.kpppptjjjjt kppppptttjjjtpjt
kppptjjjjjtt .kppttjjjjjtpptt
.kkjjjjjjjtt ..kkjjjjjjttppt
...kkjjjjjd ....kkjjjjttptd
.....ktjkk .......kjjtptd
.....kkk .......kkttdd`],
 [11,`
.........k ............kkk
.......kkk ..........kkllpkkk
......kllpp .........kllllpppp
....kklplppt .......kkplllppppp
...kllllpptt .....kkplllppptt
...klllpptjt ....kplllppptjjt
..kpllptjjjt ...kplllpptjjpjt
..kplptjjttt ...kpllpttjjtpjt
.kppptjjjttk ..kpppptjjjtppt
.kppptjjjkk ..kppptjjjttppt
.kpptjjttk ..kppttjjjttdd
..kk...kkk ..kpttjjttdd
............ ..kk..kjjd
............ .......dd`],
 [12,`
........kk .............kkk
.......kkll ...........kkllppk
......kllllp .........kklllpptt
.....kllllpp ........kllllppp
....klllpptt .......klllpptjt
....kllpptjt ......klllpptjjt
...kllpptjtt .....klllpptjtjt
...kplptjjtk .....kllpptjjtd
...kppptjjd ....kplppttjjtd
...kppptjd ....kpppptjjtd
...kpptjd ....kppptjjjtd
...kpptd ....kppptjtd
...kk..d ....kk..kdd`],
 [10,`
.........k .............kkk
........kk ...........kkpppkk
......kkpp ..........kllllppp
.....klllpp .........kllllpppp
.....kllpptt ........klllpptttt
....kllpptjt .......kllpptjjj
....kllptjjt ......kllpptjjpt
...kplptjjtt .....kplpptjjppt
...kppptjtkk .....kppttjjpttd
..kppptjjd ....kpptjjjpttd
..kpptjtd ....kpptjjptdd
..kptjtd ....kptjttdd
..kk..d ....kk.jdd`],
 [8,`
........kk ...........kkk
......kkll .........kkpppkk
.....kllpp ........kpllllpkk
....kplllp .......kpllllppppk
...kplllpp .....kkplllppppptt
...kpllpptt ....kplllpppttttpp
..kpllpptjtt ...kplllpptttjtjtt
..kplptjjjtt ...kpllpptjjttpj
..kppptjjjtt ...kpplptjjjtppj
..kptjjjjjtt ...kppttjjjttppj
..ktjjjtjtkk ...kttjjjjjtpttd
..kkttkkk ....kjjjjjttttd
....kk ....kkttkkttdd
.......... ......kk..dd`],
 [7,`
.......kkk .........kkkk
.....kklll .......kklllpkk
....kpppll ......kpppllllpkk
...kpppllp .....kppplllppppkk
..kpppllp ....kppplllppptppk
..kpptjjtp ...kppptttttppttpp
..ktjjjjttp ...ktjjjjjtpppttpp
..kkjjjjtttt ...kkjjjjttppptjtt
....kjjjjjtt .....kkjjttppptj
.....kjjjjtt .......kjttppptt
......kjjjtt ........kjttjjtt
.......kkttk .........ddjjjtt
.........kk ...........djjt
............ ............dd`],
 [5,`
......kkk .......kkk
.....klllk ......kpppkk
....kplllp .....kppllllk
...kpppllp ....kpppllllpkk
...kpppllp ....kppplllllppkk
..kttpllpp ...kppptlllpplppkk
..kttjllp ...kppttttpppttppk
...kjjjtpp ....kttjjttpptttpp
...kkjjjjtt ....kkjjjttpppttpp
.....kjjjjtt ......kkjttppptjtt
......kjjjtt ........kjtpptjj
.......kjjjt .........kttjjjj
........kjjt .........ktjjjjt
.........kkk ..........ddjjjt
...........k ...........djjt
............ ............ddd`],
 [3,`
....kkk ......kk
...klllk .....kppkk
..kpllllk ....kpppllk
..kpllllpp ...kpppllllk
..kttlllpp ...ktttpllllk
..kjjtllpp ...kjjtttplllk
...kjjjlpp ....kjjjttlllpkk
...kjjjlp ....kjjjjtplllppkk
....kjjtp .....kjjjttppppppk
....kkjjtt .....kkjjtppptttpp
......kjjtt .......kjtppptjtpp
......ktjjtt .......kjtppptjjtt
.......kjtjt ........kkpptjjj
........kkjt .........kttjjjj
.........kjt .........ktjjjjt
..........kk ..........ddjjjt
...........k ...........djjt
............ ............ddd`],
 [0,`
..kkkk ...kkkk
...kllk ....kppkk
...klllk ....kppllk
...kllllk ....kpplllk
...kplllk ....kttplllk
...kjtpllk ....kjjtplllk
...kjjtlll ....kjjttllllk
...kjjjtpl ....kjjjttlllpkk
....kkjjlp .....kjjjttlllpkk
.....kjjlp .....kjjjjttppppkk
.....kjjp ......kkjjjtppppkk
.....kjth .......kjjttppppkk
......kkjt .......kjjppttttpp
.......kjtt .......kjtppttjtpp
.......kjttt ........kkpptjjjtt
.......ktjjt .........kpptjjj
........kkjt .........kttjjjj
.........kjt .........ktjjjjt
..........kk ..........ddjjjt
...........k ...........djjt
............ ............ddd`]
]
function pose([top,rows],blink){
 const el=document.createElement('canvas')
 el.width=W;el.height=H
 const ctx=el.getContext('2d')
 function stripe(s,y,x,step=1){
  for(const key of s){
   if(key!=='.'){
    ctx.fillStyle=ink[key]
    ctx.fillRect(x,y,1,1)
   }
   x+=step
  }
 }
 rows.trim().split('\n').forEach((line,i)=>{
  const [left,right]=line.split(' ')
  stripe(left,top+i,0)
  stripe(right,top+i,W-1,-1)
 })
 body.forEach((s,y)=>stripe(s,y,9))
 if(blink){
  stripe('ppp',7,16);stripe('ddb',8,16);stripe('pp',9,16)
 }
 return el
}
const frames=poses.map(p=>pose(p,false)),shut=poses.map(p=>pose(p,true))
function draw(c,x,y,width,phase=0){
 const idx=(Math.round(phase*frames.length/TAU)%frames.length+frames.length)%frames.length
 const pilot=(phase%(TAU*7)>TAU*7-.75?shut:frames)[idx]
 const t=c.getTransform(),flip=t.a*t.d-t.b*t.c<0
 const u=t.a*x+t.c*y+t.e,v=t.b*x+t.d*y+t.f
 const w=Math.max(1,Math.round(width*Math.hypot(t.a,t.b))),h=Math.max(1,Math.round(w*H/W))
 c.save()
 c.imageSmoothingEnabled=false
 c.setTransform(flip?-1:1,0,0,1,Math.round(u),Math.round(v))
 c.drawImage(pilot,-Math.round(w/2),-Math.round(h/2),w,h)
 c.restore()
}
let still,animated
function sprite(){
 const paused=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(paused?still:animated)return paused?still:animated
 const strip=document.createElement('canvas')
 strip.width=W;strip.height=H*(paused?1:frames.length)
 const ctx=strip.getContext('2d')
 if(paused)ctx.drawImage(frames[0],0,0)
 else frames.forEach((f,i)=>ctx.drawImage(f,0,i*H))
 const steps=paused?'':'<animate attributeName="y" values="'+frames.map((_,i)=>-i*H).join(';')+'" dur=".87s" repeatCount="indefinite" calcMode="discrete"/>'
 const svg='<svg viewBox="0 0 40 25" preserveAspectRatio="xMidYMid meet" data-wings="'+frames.length+'" overflow="hidden" style="overflow:hidden" aria-hidden="true" class="kyuPixel"><svg width="40" height="25" style="width:40px;height:25px;overflow:hidden"><image x="0" y="0" width="40" height="'+strip.height+'" image-rendering="pixelated" style="image-rendering:pixelated" href="'+strip.toDataURL()+'">'+steps+'</image></svg></svg>'
 if(paused)still=svg;else animated=svg
 return svg
}
window.kyu9={draw,sprite,ready:Promise.resolve(),frames}
})()
