/* Кью. Hand-placed square pixels, transparent canvas. Two joints per wing. */
;(()=>{
'use strict';
const colors={o:'#240934',d:'#371040',v:'#532054',m:'#711953',r:'#95105b',u:'#82508e',s:'#9763ac',p:'#8651a0',l:'#a463ab',k:'#431845',g:'#522e68',b:'#67a0e9',c:'#8bbeff',i:'#80b9f1',w:'#bdceff',h:'#6d91c6',a:'#b20c65',j:'#774784',t:'#421744',z:'#22102e'};
const body=[
'..o.......o.....',
'..ou.....ouo....',
'.ouuu...ouuso...',
'.ouuuu.oussoo...',
'.oauuooosuuoo...',
'.oraodddsuoo....',
'.bbbaoggguud....',
'bbcbmdooooud....',
'bibgggibwguo....',
'agggggbbcguob...',
'ssssssgggggob...',
'ssmmsugggggb....',
'jsssssggggub....',
'.oooooggggb.....',
'..vhhobibbgtaa..',
'..gubbccibguvao.',
'..gubbbbhhguamg.',
'..ghbuuhbuujjgg.',
'..ghbujhbjujjgg.',
'..gubujhbjujgg..',
'...gbujhbujjgg..',
'....uujhbujgg...',
'.....ujhujgg....',
'......ggggg.....',
'.......zzz......'
];
function paint(ctx){
 const px=(x,y,n,col)=>{ctx.fillStyle=colors[col];ctx.fillRect(x,y,n,1)};
 for(let y=0;y<body.length;y++)for(let x=0;x<body[y].length;x++){
  const k=body[y][x];if(k!=='.')px(10+x,y,1,k);
 }
 // Outer edges, cheek, gemstone, cowl and ribbon.
 for(const [x,y,t]of [[11,2,'ou'],[12,1,'ou'],[20,1,'ouo'],[19,2,'ouso'],[12,5,'mao'],[11,6,'bbba'],[10,7,'bccba'],[10,8,'bbbbb'],[16,7,'doooud'],[16,8,'icod'],[16,9,'bbgu'],[10,10,'asssss'],[12,11,'mm'],[11,13,'ooooo'],[13,14,'hbgbbbbh'],[15,15,'bbccbbb'],[14,16,'bbbbbb'],[14,17,'hbjjhb'],[14,18,'hbjjhb'],[14,19,'hbjjhb'],[14,20,'gbjjhb'],[18,21,'hb'],[18,22,'b'],[22,15,'ara'],[21,16,'ar'],[21,17,'a']]){
  for(let i=0;i<t.length;i++)px(x+i,y,1,t[i])
 }
}
function wing(ctx,side,f){
 // Primary flight feathers lift before the outer tips. Membrane stays anchored at the shoulders.
 const ax=side===1?22:14, span=side===1?18:14;
 for(let j=span-1;j>=0;j--){
  const q=(j+.5)/span;
  const x=ax+(side===1?j:-1-j);
  const a=side===1?[10,10,9,9,8,6,6,5,5,4,4,3,2,2,2,2,2,2]:[10,10,8,7,6,5,4,3,3,2,2,2,2,2];
  const b=side===1?[21,21,21,21,20,20,19,17,17,14,13,13,11,9,9,6,5,3]:[21,20,19,18,16,15,12,11,10,9,7,6,4,3];
  const lift=Math.round(f*(q*q*13+2*q)-Math.sin(q*Math.PI)*Math.sin(f*Math.PI)*2);
  const top=a[j]+lift,end=Math.max(top+1,b[j]+Math.round(lift*.91)-Math.round(f*1.1*(1-q)));
  let shade=side===1?'u':'s';
  for(let y=top;y<=end;y++){
   let c=y===top||y===end?'o':y<top+(q>.85?2:4)?shade:y<=top+4?'v':y<end-1?'m':'v';
   if(q<.37&&y===top+1)c='j';
   if(q>.95)c='o';
   if(q>.35&&q<.74&&y>top+1&&y<top+4)c='s';
   if(q<.19&&y>top+3)c='g';
   ctx.fillStyle=colors[c];ctx.fillRect(x,y,1,1);
  }
 }
}
function frame(f){
 const canvas=document.createElement('canvas');canvas.width=40;canvas.height=25;
 const ctx=canvas.getContext('2d');wing(ctx,-1,f);wing(ctx,1,f);paint(ctx);
 return canvas;
}
const frames=Array.from({length:9},(_,i)=>frame(i/8));
function draw(c,x,y,width,phase=0){
 const f=Math.round(4-4*Math.cos(phase)),h=width*.625;
 c.save();c.imageSmoothingEnabled=false;c.drawImage(frames[f],Math.round(x-width/2),Math.round(y-h/2),Math.round(width),Math.round(h));c.restore()
}
const svgFrame=frames.map(canvas=>{const d=canvas.getContext('2d').getImageData(0,0,40,25).data,paths={};for(let k=0;k<1000;k++)if(d[4*k+3]){
 const col='#'+[d[4*k],d[4*k+1],d[4*k+2]].map(n=>n.toString(16).padStart(2,'0')).join('');paths[col]=(paths[col]||'')+'M'+k%40+' '+Math.floor(k/40)+'h1v1h-1z'
}return Object.entries(paths).map(([color,d])=>'<path fill="'+color+'" d="'+d+'"/>').join('')});
function sprite(){
 return '<svg viewBox="0 0 40 25" shape-rendering="crispEdges" aria-hidden="true" class="kyuPixel">'+[0,4,8].map(i=>'<g>'+svgFrame[i]+'</g>').join('')+'</svg>'
}
window.kyu9={draw,sprite,ready:Promise.resolve(),frames}
})();
