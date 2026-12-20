// Canvas coordinates are logical CSS pixels. High-resolution downloads reuse the same renderer.
const cos=Math.cos,sin=Math.sin,abs=Math.abs,sq=Math.sqrt, clamp=(x,l,h)=>Math.max(l,Math.min(h,x))
const fmt=x=>Number.isFinite(x)?(abs(x)>1e5?x.toExponential(2):String(+x.toFixed(3))).replace(/^-/, '−'):'—'
const seq=l=>l.group==='seq'||l.id==='series'
const trig=l=>l.group==='trig'
const fillRange=(n,a,b,fn)=>Array.from({length:n+1},(_,j)=>fn(a+(b-a)*j/n,j))
function theme(dark){
 return dark?{ink:'#fff1d5',muted:'#c6baa8',main:'#ffc378',alt:'#ffe9b4',third:'#f29567',paper:'#232326',line:'#e5c598',grid:'#dec59921',axis:'#dcccb589',dot:'#ffb17b'}:
 {ink:'#15224f',muted:'#4f6386',main:'#4954e4',alt:'#008fb8',third:'#8944d7',paper:'#f4f8ff',line:'#8d98cb',grid:'#5468b21d',axis:'#6078af96',dot:'#8b4bfa'}
}
function prepare(canvas,scale){
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 let d=scale||Math.min(2,window.devicePixelRatio||1)
 if(canvas.width!==Math.round(w*d))canvas.width=Math.round(w*d)
 if(canvas.height!==Math.round(h*d))canvas.height=Math.round(h*d)
 const g=canvas.getContext('2d')
 g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);g.clearRect(0,0,w,h)
 g.lineJoin='round';g.lineCap='round';return [g,w,h]
}
function stroke(g,points,color,width=1,dash=[],fill=null){
 if(points.length<2)return
 g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))
 if(fill){g.closePath();g.fillStyle=fill;g.fill()}
 if(width){g.strokeStyle=color;g.lineWidth=width;g.setLineDash(dash);g.stroke();g.setLineDash([])}
}
function textAt(g,s,x,y,c,align='center',size=11,bold=500){
 g.fillStyle=c;g.font=bold+' '+size+'px Open, Arial, sans-serif';g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y)
}
function dot(g,p,r,c,border,w=2){
 g.beginPath();g.arc(p[0],p[1],r,0,2*pi);g.fillStyle=c;g.fill()
 if(border){g.lineWidth=w;g.strokeStyle=border;g.stroke()}
}
function grad(g,x,y,x1,y1,...cols){
 let gr=g.createLinearGradient(x,y,x1,y1)
 cols.forEach((c,i)=>gr.addColorStop(i/(cols.length-1),c));return gr
}
function tickStep(r){
 const p=10**Math.floor(Math.log10(r))
 return [1,2,2.5,5,10].find(t=>t*p>=r)*p
}
function plane(id){return ['circle','ellipse','polar','helix','triangle','dot'].includes(id)}
function sampleText(l,a,b){
 const f=fmt
 switch(l.id){
  case 'fraction':return b+' × '+a+'/12 = '+(b*a)+'/12 ≈ '+f(b*a/12)
  case 'percent':return f(a)+'% × '+f(b)+' = '+f(a*b/100)
  case 'line':return 'm = '+f(a)+'   ·   f(0) = '+f(b)
  case 'system':{let x=(2-b)/(a+1);return a===-1?(b===2?'∞':'∅'):'(x, y) = ('+f(x)+', '+f(2-x)+')'}
  case 'quad':return a===0?'y = 0':'V = ('+f(b)+', 0)   ·   f(0) = '+f(a*b*b)
  case 'abs':return 'f('+f(b)+') = 0   ·   f(0) = '+f(a*abs(b))
  case 'root':return 'x ≥ '+f(b)+'   ·   f('+f(b+1)+') = '+f(a)
  case 'inverse':return 'x ≠ '+f(b)+'   ·   f('+f(b+1)+') = '+f(a)
  case 'exp':return 'f(0) = '+f(b)+'   ·   f(1) = '+f(a*b)
  case 'log':return 'f(1) = '+f(b)+'   ·   f('+f(a)+') = '+f(1+b)
  case 'tan':case 'sin':case 'cos':return 'T = '+(l.id==='tan'?'π':'2π')+'/'+b+' ≈ '+f((l.id==='tan'?pi:2*pi)/b)
  case 'triangle':return 'c = √('+a+'² + '+b+'²) ≈ '+f(Math.hypot(a,b))
  case 'circle':return 'C ≈ '+f(2*pi*a)+'   ·   S ≈ '+f(pi*a*a)
  case 'ellipse':return '2a = '+f(2*a)+'   ·   2b = '+f(2*b)
  case 'arith':case 'geo':return 'a₂ = '+f(l.fn(2,a,b))+'   ·   a₁₀ = '+f(l.fn(10,a,b))
  case 'limit':return 'f(a ± δ) = '+f(2*a-b)+', '+f(2*a+b)+'   →   '+f(2*a)
  case 'derivative':return 'f′('+f(b)+') = '+f(2*a*b)
  case 'integral':return 'S = '+f(a)+' × '+f(b)+'³ / 3 ≈ '+f(a*b**3/3)
  case 'volume':return 'r = '+f(a*b)+'   ·   V ≈ '+f(pi*a*a*b**3/3)
  case 'logistic':return 'P(0) = '+f(b/10)+'   ·   P(14) ≈ '+f(l.fn(14,a,b))
  case 'series':return 'S₁₀ ≈ '+f(l.fn(10,a,b))+'   ·   S∞ = '+f(a/(1-b))
  case 'polar':return 'k = '+b+'    ·    '+(b%2?b:2*b)+' '+tr('petals|gulbarg')
  case 'helix':return 'z(6π) = 3h = '+f(3*b)
  case 'dot':return 'u · v = 3 × '+f(b)+' × cos '+a+'° ≈ '+f(3*b*cos(a*pi/180))
  case 'partial':return '∂z/∂x = 2t + y = '+f(2*b+a)
  default:return 'z(0, '+f(a)+') = '+f(l.fn(0,a,b))
 }
}
function boxFor(l,a,b){
 let [u,v,s,t]=l.box
 if(seq(l)){
  let vals=fillRange(9,1,10,n=>l.fn(n,a,b))
  if(l.id==='series')vals.push(a/(1-b))
  s=Math.min(0,...vals); t=Math.max(0,...vals)
  let pad=Math.max((t-s)*.14,.2);t+=pad;s-=pad
 }
 return [u,v,s,t]
}
function graph2(g,w,h,l,a,b,c,opt={}){
 const id=l.id,mini=opt.mini, zoom=opt.zoom||1
 if(id==='fraction'){
  const dx=(w-32)/12,dy=Math.min((h-50)/b,66),y=(h-dy*b)/2
  for(let j=0;j<b;j++)for(let k=0;k<12;k++){
   g.fillStyle=k<a?grad(g,0,y,0,y+b*dy,c.main,c.third):c.line+'36'
   g.fillRect(16+k*dx,y+j*dy,dx-3,dy-4)
  }
  if(!mini)textAt(g,a+'/12',Math.max(25,16+(w-32)*a/24),y-15,c.ink,'center',13)
  return
 }
 let [u,v,s,t]=boxFor(l,a,b)
 const L=mini?1:w<440?32:41,T=mini?1:16,W=w-L-(mini?1:21),H=h-T-(mini?1:28)
 if(plane(id)){
  let k=Math.max((v-u)/W,(t-s)/H),x=(u+v)/2,y=(s+t)/2
  u=x-W*k/2;v=x+W*k/2;s=y-H*k/2;t=y+H*k/2
 }
 if(zoom!==1){const mx=(v+u)/2,my=(s+t)/2;u=mx+(u-mx)/zoom;v=mx+(v-mx)/zoom;s=my+(s-my)/zoom;t=my+(t-my)/zoom}
 const X=x=>L+(x-u)*W/(v-u),Y=y=>T+H-(y-s)*H/(t-s),P=(x,y)=>[X(x),Y(y)]
 const seg=(x,y,r,q,color=c.axis,weight=1,dash=[])=>stroke(g,[P(x,y),P(r,q)],color,weight,dash)
 const dx=seq(l)?(W<340?2:1):trig(l)?(W<420?pi:pi/2):tickStep((v-u)*49/W),dy=tickStep((t-s)*36/H)
 if(!mini){
  for(let j=Math.ceil(u/dx);j*dx<=v+.000001;j++){
   const x=j*dx;seg(x,s,x,t,c.grid)
   let k=Math.round(2*x/pi),m=abs(k)
   let label=trig(l)&&k?(k<0?'−':'')+(m===2?'π':m%2===0?m/2+'π':(m===1?'':m)+'π/2'):fmt(x)
   textAt(g,label,X(x),T+H+15,c.muted)
  }
  for(let j=Math.ceil(s/dy);j*dy<=t+.000001;j++){
   let y=j*dy;seg(u,y,v,y,c.grid)
   textAt(g,fmt(y),L-7,Y(y),c.muted,'right',10)
  }
 }
 g.save();g.beginPath();g.rect(L,T,W,H);g.clip()
 seg(0,s,0,t);seg(u,0,v,0)
 const main=grad(g,L,0,L+W,H,c.alt,c.main,c.third)
 const path=(f,x0=u,x1=v,color=main,weight=mini?1.8:2.8,fill=false)=>{
  let points=[]
  function draw(){
   if(points.length>1){
    if(fill)stroke(g,[...points,[points.at(-1)[0],Y(0)],[points[0][0],Y(0)]],null,0,[],grad(g,0,T,0,H,c.main+'52',c.main+'0d'))
    stroke(g,points,color,weight)
   }points=[]
  }
  let count=mini?135:Math.ceil(W*1.7)
  for(let i=0;i<=count;i++){
   const x=x0+(x1-x0)*i/count,y=f(x)
   if(!Number.isFinite(y)||y<s-2*(t-s)||y>t+2*(t-s)){draw();continue}
   const q=P(x,y)
   if(points.length&&abs(q[1]-points.at(-1)[1])>H*1.3)draw()
   points.push(q)
  }
  draw()
 }
 const spot=(x,y,col=c.main)=>{if(Number.isFinite(y))dot(g,P(x,y),mini?2:5,col,c.paper,mini?1:2)}
 if(plane(id)){
  if(id==='triangle'){
   stroke(g,[P(0,0),P(a,0),P(a,b)],main,2.7,[],c.main+'21')
   stroke(g,[P(a-.4,0),P(a-.4,.4),P(a,.4)],c.third,1.5)
   if(!mini){textAt(g,'a',X(a/2),Y(0)+12,c.ink);textAt(g,'b',X(a)+12,Y(b/2),c.ink);textAt(g,'c',X(a/2)-9,Y(b/2)-10,c.ink)}
  }else if(id==='dot'){
   const x=b*cos(a*pi/180),y=b*sin(a*pi/180)
   seg(0,0,3,0,c.main,3);seg(0,0,x,y,c.third,3);seg(x,0,x,y,c.alt,2,[4,4]);spot(x,y,c.third);spot(3,0);spot(x,0,c.alt)
   if(!mini){textAt(g,'u',X(3),Y(0)+14,c.main);textAt(g,'v',X(x),Y(y)-14,c.third)}
  }else{
   const r=id==='ellipse'?b:a,shift=id==='circle'?b:0
   const curve=fillRange(680,0,2*pi,theta=>{
    let R=id==='polar'?a*cos(b*theta):a
    return P(shift+R*cos(theta),(id==='polar'?R:r)*sin(theta))
   })
   stroke(g,curve,main,mini?1.7:2.6,[],c.main+'14')
   if(id!=='polar'){seg(shift,0,shift+a,0,c.alt,2,[4,4]);spot(shift,0);spot(shift+a,0,c.third)}
  }
 }else if(seq(l)){
  if(id==='series')seg(u,a/(1-b),v,a/(1-b),c.third,1.5,[5,4])
  for(let i=1;i<=10;i++){
   let y=l.fn(i,a,b);seg(i,0,i,y,c.main+'80',Math.max(3,W/38));spot(i,y)
  }
 }else{
  const f=x=>l.fn(x,a,b)
  if(id==='inverse')seg(b,s,b,t,c.third,1.5,[5,5])
  if(id==='tan')for(let j=-9;j<9;j++)seg((j+.5)*pi/b,s,(j+.5)*pi/b,t,c.third,1,[5,5])
  if(id==='logistic')seg(u,b,v,b,c.third,1.5,[5,5])
  if(['volume','integral'].includes(id))path(f,0,b,main,2,true)
  if(id!=='volume')path(f,u,v,main,mini?1.8:2.8,['sin','cos','quad','exp','logistic','percent','line','abs','root','bowl'].includes(id))
  if(id==='derivative'||id==='partial'){
   const slope=id==='partial'?2*b+a:2*a*b
   path(x=>f(b)+slope*(x-b),u,v,c.third,2.2);spot(b,f(b),c.third)
  }
  if(id==='system'){path(x=>2-x,u,v,c.third,2.2);if(a!==-1){let x=(2-b)/(1+a);spot(x,2-x)}}
  if(id==='limit'){spot(a-b,2*a-b);spot(a+b,2*a+b);dot(g,P(a,2*a),mini?3:6,c.paper,c.third,2)}
  let x={percent:b,line:0,quad:b,abs:b,root:b,exp:0,log:1,sin:pi/(2*b),cos:0,tan:pi/(4*b),integral:b,volume:b,logistic:Math.log(9)/a,bowl:0,saddle:0}[id]
  if(trig(l)&&!mini)opt.unitAngle=(opt.pointer==null?x:u+(clamp(opt.pointer,L,L+W)-L)/W*(v-u))*b
  if(x!=null){if(!mini)seg(x,0,x,f(x),c.main,1.3,[4,4]);spot(x,f(x))}
  if(opt.pointer!=null&&!mini){
   let x=u+(clamp(opt.pointer,L,L+W)-L)/W*(v-u),y=f(x)
   if(Number.isFinite(y)&&y>s&&y<t){
    seg(x,s,x,t,c.muted,1,[3,4]);spot(x,y,c.third)
    let str=fmt(x)+' , '+fmt(y),tw=g.measureText(str).width+28,xx=clamp(X(x),L+tw/2,L+W-tw/2),yy=clamp(Y(y)-25,T+16,T+H-16)
    g.fillStyle=c.paper;g.fillRect(xx-tw/2,yy-13,tw,26);textAt(g,str,xx,yy,c.ink,'center',12,700)
   }
  }
 }
 g.restore()
 if(!mini){
  textAt(g,seq(l)?'n':id==='logistic'?'t':'x',w-6,clamp(Y(0),T,T+H),c.muted,'right',12,700)
  textAt(g,l.group==='mult'?'z':seq(l)?(id==='series'?'S':'a'):id==='logistic'?'P':'y',clamp(X(0)+10,L,L+W),7,c.muted,'center',11,700)
 }
}
// Orthographic camera, normalized plot axes and depth-sorted surface tiles.
function graph3(g,w,h,l,a,b,c,opt={}){
 const mini=opt.mini,id=l.id,angle=opt.angle??-.56,elev=opt.elev??.48
 const sa=sin(angle),ca=cos(angle),se=sin(elev),ce=cos(elev),R=Math.min(w/3.55,h/3.16)*(opt.zoom||1)*(mini?1.17:1)
 function project([x,y,z]){
  const side=ca*x-sa*y,away=sa*x+ca*y
  return [w/2+side*R,h/2-R*(away*se+z*ce),away*ce-z*se]
 }
 const line=(pts,col=c.main,k=2,dash=[])=>stroke(g,pts.map(project),col,k,dash)
 const marker=(p,col=c.main)=>dot(g,project(p),mini?2:4,col,c.paper,1.5)
 function mesh(rows,cols,fn){
  let grid=fillRange(rows,0,1,u=>fillRange(cols,0,1,v=>{let p=fn(u,v);return p&&p.every(Number.isFinite)?project(p):null})),polys=[]
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
   let q=[grid[i][j],grid[i+1][j],grid[i+1][j+1],grid[i][j+1]]
   if(q.every(Boolean))polys.push([q,q.reduce((s,p)=>s+p[2],0)])
  }
  const bg=grad(g,0,h*.18,w,h*.73,c.alt+'69',c.main+'44',c.third+'90')
  const wire=grad(g,0,h,w,0,c.main+'b0',c.alt+'ab',c.third+'ae')
  for(let [q] of polys.sort((x,y)=>y[1]-x[1]))stroke(g,q,wire,mini?.47:.72,[],bg)
 }
 function label(p,str){if(!mini){let [x,y]=project(p);textAt(g,str,clamp(x,14,w-14),clamp(y,10,h-11),c.muted,'center',11,700)}}
 if(id==='fraction'){
  for(let j=b-1;j>=0;j--)for(let i=0;i<12;i++){
   let x=(i-6)*.205,y=(j-b/2)*.52,z=-.13
   const q=[[x,y,z],[x+.19,y,z],[x+.19,y+.45,z],[x,y+.45,z]],top=q.map(p=>[p[0],p[1],.12])
   let color=i<a?c.main:c.line
   for(let k of [0,1,2,3])stroke(g,[q[k],q[(k+1)%4],top[(k+1)%4],top[k]].map(project),color,.55,[],color+(i<a?'7a':'22'))
   stroke(g,top.map(project),c.paper,.9,[],color+(i<a?'cc':'60'))
  }
  return
 }
 if(id==='triangle'){
  let A=a/4,B=b/4
  const face=y=>[[-A/2,y,-B/2],[A/2,y,-B/2],[A/2,y,B/2],[-A/2,y,-B/2]]
  mesh(3,1,(u,v)=>{let j=Math.round(u*3);return face(v-.5)[j]})
  line(face(.5),c.alt);line(face(-.5),c.main,3)
  label([0,-.5,-B/2-.13],'a');label([A/2+.12,-.5,0],'b');label([-.12,-.5,.1],'c')
  return
 }
 if(id==='circle'||id==='ellipse'){
  const x0=id==='circle'?b/4:0,r=a/4,z=id==='circle'?r:b/4
  mesh(22,36,(i,j)=>[x0+r*cos(pi*i),z*sin(pi*i)*cos(2*pi*j),z*sin(pi*i)*sin(2*pi*j)])
  const trace=fillRange(144,0,2*pi,t=>[x0+r*cos(t),0,z*sin(t)])
  line(trace,c.paper+'db',5);line(trace,c.main,2.9)
  line([[x0,0,0],[x0+r,0,0]],c.third,2);marker([x0,0,0]);return
 }
 if(id==='volume'){
  const d=b/2,r=a*b/4
  mesh(14,36,(i,j)=>[d*(i-.5),r*i*cos(2*pi*j),r*i*sin(2*pi*j)])
  line([[-d/2,0,0],[d/2,0,0],[d/2,0,r],[-d/2,0,0]],c.main,2.5)
  label([d/2+.14,0,r/2],'r');label([0,0,-.12],'b');return
 }
 if(id==='dot'){
  let x=b*cos(a*pi/180)/3,r=b*sin(a*pi/180)/3
  line(fillRange(96,0,2*pi,t=>[x,r*cos(t),r*sin(t)]),c.alt,1.5,[3,3])
  line([[0,0,0],[1,0,0]],c.main,3);line([[0,0,0],[x,r,0]],c.third,3)
  line([[x,r,0],[x,0,0]],c.muted,1.8,[3,3]);marker([1,0,0]);marker([x,r,0],c.third);marker([x,0,0],c.alt)
  label([1.12,0,0],'u');label([x,r,.15],'v');return
 }
 if(id==='helix'||id==='polar'){
  let hel=id==='helix',height=hel?b*.72:1.36
  const path=fillRange(560,0,1,q=>{
   let t=q*(hel?6:2)*pi,r=hel?a/3:a*cos(b*t)/4
   return [r*cos(t),r*sin(t),height*(q-.5)]
  })
  line(path.map(([x,y])=>[x,y,-height/2]),c.muted,1,[4,4])
  line([[0,0,-1.2],[0,0,1.2]],c.axis,1);label([0,0,1.28],hel?'z':'θ')
  line(path,grad(g,0,h,0,0,c.third,c.main,c.alt),mini?2:3);marker(path.at(-1));return
 }
 let [u,v,s,t]=boxFor(l,a,b),[key,lo,hi]=seq(l)?l.B:l.A
 if(seq(l)){
  let values=fillRange(8,lo,hi,q=>l.fn(10,a,q))
  s=Math.min(s,...values);t=Math.max(t,...values)
 }
 const P=(x,y,q)=>[(2*(x-u)/(v-u)-1)*1.13,1.65*((q-lo)/(hi-lo)-.5),1.72*((y-s)/(t-s)-.5)]
 const f=(x,q)=>seq(l)?l.fn(x,a,q):l.fn(x,q,b)
 const valid=y=>Number.isFinite(y)&&y>=s-1e-6&&y<=t+1e-6
 for(let j=0;j<=6;j++){
  let x=u+(v-u)*j/6,q=lo+(hi-lo)*j/6
  line([P(x,s,lo),P(x,s,hi)],c.grid,1);line([P(u,s,q),P(v,s,q)],c.grid,1)
 }
 line([P(u,t,lo),P(u,s,lo),P(v,s,lo),P(v,s,hi)],c.axis,1.3)
 const sym=l.id==='logistic'?'r':tr(key).split(' ').pop()
 label([-1.14,-.825,.99],l.group==='mult'?'z':seq(l)?(id==='series'?'Sₙ':'aₙ'):id==='logistic'?'P':'y')
 label([1.46,-.91,-.77],seq(l)?'n':id==='logistic'?'t':'x');label([1.19,.91,-.92],sym)
 if(w>315){label(P(u,s,lo),trig(l)?(id==='tan'?'−π':'−2π'):fmt(u));label(P(v,s,lo),trig(l)?(id==='tan'?'π':'2π'):fmt(v))}
 if(seq(l)){
  function row(q,active){for(let n=1;n<=10;n++){
   let h=f(n,q),p=P(n,h,q);line([P(n,0,q),p],active?c.main:c.alt+'80',active?3.4:1.6)
   if(active)marker(p);else dot(g,project(p),2,c.alt)
  }}
  for(let i=6;i>=0;i--)row(lo+i*(hi-lo)/6,false)
  row(b,true);return
 }
 mesh(mini?10:21,mini?26:60,(i,j)=>{
  const q=lo+i*(hi-lo),x=u+(v-u)*j,y=f(x,q)
  if(!valid(y))return null
  if(id==='limit'&&abs(x-q)<.08)return null
  return P(x,y,q)
 })
 function drawTrace(fn,color,width,cut=x=>false){
  let buf=[]
  for(let j=0;j<=400;j++){
   let x=u+(v-u)*j/400,y=fn(x)
   if(valid(y)&&!cut(x))buf.push(P(x,y,a))
   else{line(buf,color,width);buf=[]}
  }
  line(buf,color,width)
 }
 const fx=x=>f(x,a)
 if(id==='system')drawTrace(x=>2-x,c.third,2.3)
 if(id==='integral')for(let x=0;x<=b+.0001;x+=b/24)line([P(x,0,a),P(x,fx(x),a)],c.main+'7a',1.8)
 if(id==='partial'||id==='derivative'){
  let m=id==='partial'?2*b+a:2*a*b
  drawTrace(x=>fx(b)+m*(x-b),c.third,2.5);marker(P(b,fx(b),a),c.third)
 }
 const cut=x=>id==='limit'&&abs(x-a)<.06
 if(!mini)drawTrace(fx,c.paper+'d5',5.7,cut)
 drawTrace(fx,c.main,mini?1.7:3.1,cut)
 if(id==='limit'){dot(g,project(P(a,2*a,a)),5,c.paper,c.third,2);for(let x of [a-b,a+b])marker(P(x,fx(x),a))}
 if(id==='percent')marker(P(b,fx(b),a),c.third)
}
function graph(canvas,l,a,b,dim,dark,opts={}){
 const size=prepare(canvas);if(!size)return
 const [g,w,h]=size,c=theme(dark)
 g.save()
 if(dim===3)graph3(g,w,h,l,a,b,c,opts)
 else graph2(g,w,h,l,a,b,c,opts)
 g.restore()
}

// The lesson's circle uses the same angle as the point on the 2D curve.
function drawUnit(){
 const c=$('unit'),setup=prepare(c)
 if(!setup)return
 const [g,w,h]=setup,p=theme(dark),l=homeLesson()
 let t=v.unitAngle??(l.id==='cos'?0:l.id==='sin'?pi/2:pi/4)
 let x=cos(t),y=sin(t),r=Math.min(w,h)*.405
 const pt=(a,b)=>[w/2+r*a,h/2-r*b]
 const line=(a,b,c,d,color,weight=1,dash=[])=>stroke(g,[pt(a,b),pt(c,d)],color,weight,dash)
 g.save()
 line(-1.15,0,1.15,0,p.axis);line(0,-1.15,0,1.15,p.axis)
 g.lineWidth=1.5;g.beginPath();g.arc(w/2,h/2,r,0,2*pi);g.strokeStyle=p.axis;g.stroke()
 line(0,y,x,y,p.main,1.3,[3,3]);line(x,0,x,y,p.muted,1,[3,3])
 line(0,0,x,y,p.third,1.7);line(0,0,x,0,p.alt,3.2);line(0,0,0,y,p.main,3.2)
 dot(g,pt(x,y),4.5,p.third,p.paper,1.3);dot(g,pt(0,0),2,p.ink)
 g.restore()
 const value=l.id==='sin'?y:l.id==='cos'?x:abs(x)<1e-8?NaN:y/x
 $('uvalues').innerHTML='<span>θ = kx ≈ '+fmt(t*180/pi)+'°</span><span class="trigX">cos θ ≈ '+fmt(x)+'</span><span class="trigY">sin θ ≈ '+fmt(y)+'</span><b>y '+(Number.isFinite(value)?'≈ '+fmt(v.a*value):tr('undefined|aniqlanmagan'))+'</b>'
}
