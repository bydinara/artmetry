// Each model defines its formula, parameter ranges, learning prompt and geometry.
const {cos:C,sin:S,PI,exp,sqrt}=Math, TAU=2*PI
const models=[
 ['Rose curve','r = cos(kθ)',['Frequency k',2,13,7],['Layers',1,60,39],
 'The radius changes sign as you turn. Negative values plot a point on the opposite side of the origin. An odd integer k makes k petals. An even k makes 2k.',
 'Set Layers to 1. Compare k = 5 with k = 6. Count the petals before opening the answer.','Five petals become twelve. With odd k, the second half of the turn retraces the first.',
 (t,k,n,u,p)=>{let r=C(k*t)*(1-.42*u),a=t+u*(.25+.12*S(p));return [r*C(a),r*S(a)]}],
 ['Spirograph','x + iy = (1−r) exp(it) + d exp(−iqt)',['Loops',3,19,9],['Layers',1,48,29],
 'A point attached to a small circle rolls inside a larger one. Here r = 1 / loops, q = loops − 1, and d is the pen offset. Each layer uses a slightly different offset.',
 'Try 8 loops and then 9. How many outer tips can you count?','Each additional loop adds one tip.',
 (t,k,n,u,p)=>{let a=1-1/k,d=.38-.29*u,b=t+u*(.2+.1*S(p));return [(a*C(b)+d*C((k-1)*b+p))/1.25,(a*S(b)-d*S((k-1)*b+p))/1.25]}],
 ['Lissajous','x = sin(at + δ), y = sin(bt)',['Frequency a',1,12,3],['Frequency b',1,12,4],
 'Two oscillations move a point horizontally and vertically. The two frequencies determine the pattern. Each trail uses a nearby phase δ.',
 'Set both frequencies to 1. Why does the ellipse sometimes flatten?','When the phases match, x and y are equal, so the path is a diagonal line.',
 (t,a,b,u,p)=>[.78*S(a*t+p+.6*u),.78*S(b*t)]],
 ['Butterfly','r = exp(cos t) − 2cos(kt) + sin⁵(t/12)',['Wings',2,9,4],['Layers',1,28,16],
 'This variation of the butterfly curve combines a broad exponential envelope with quick ripples. The Wings control replaces 4 in the cosine term.',
 'Reduce the number of layers to 1. Which parameter changes the silhouette?','Wings changes the angular frequency. Layers adds more outlines.',
 (t,k,n,u,p)=>{let r=(exp(C(t))-2*C(k*t)+S(t/12)**5)/4.45*(1-.4*u),a=t+u*.2*S(p);return [r*S(a),-r*C(a)+.15]}],
 ['Sunflower','θ = nα,  r = √(n/N)',['Angle α (°)',130,145,137.5,.1],['Seeds N',60,1500,620,10],
 'Each seed turns by the same angle. Square-root spacing gives each new seed a roughly equal area. The golden angle is about 137.508°.',
 'Compare 135° and 137.5°. Which arrangement leaves wide gaps?','135° is three eighths of a turn. The pattern repeats after eight steps, leaving eight spokes.'],
 ['Wave field','y = A(x) sin(fx + φ) + c',['Frequency',1,10,3],['Strands',1,100,60],
 'Each line is a sine wave with a different phase. A smooth envelope pinches the ends of the bundle.',
 'Double the frequency. What happens to the distance between neighboring peaks?','The wavelength halves.',
 (t,k,n,u,p)=>[(t/PI-1)*.98,.6*S(k*t+u*4+p)*S(t/2)+.4*(u-.5)]],
 ['Torus knot','ρ = 2 + cos(qt),  z = sin(qt)',['Turns q',3,11,3,2],['Tube width',1,10,6],
 'The centerline wraps twice around the vertical axis and winds q times around the tube. The two winding numbers are coprime here.',
 'Drag the knot to look from above. What changes when q increases by two?','Two more radial waves appear, while the centerline still wraps twice.',
 (t,q,n,u)=>{let r=2+C(q*t)+n*.065*C(u);return [r*C(2*t)/3.6,r*S(2*t)/3.6,(S(q*t)+n*.065*S(u))/3.6]}],
 ['Möbius strip','ρ = 1 + u cos(kt/2), z = u sin(kt/2)',['Half twists k',1,7,1],['Width',1,10,7],
 'A strip with one half twist has a single continuous side. Here u measures distance across the ribbon. The control multiplies t/2 by the number of half twists.',
 'Compare one twist with two. Which strip has one continuous side?','Odd numbers of half twists give a one-sided strip. Even numbers give two sides.',
 (t,k,n,u)=>{let w=(u/PI-1)*n*.06,r=1+w*C(t*k/2);return [r*C(t)/1.55,r*S(t)/1.55,w*S(t*k/2)/1.55]}],
 ['Ripple disc','z = A cos(2πfr)',['Ripples f',1,8,3],['Height',1,10,5],
 'Height depends only on the distance r from the center. All points on a single circle sit at the same height.',
 'Drag to look along the edge. Change Height without changing Ripples. What stays constant?','The distance between crests stays constant.',
 (t,k,n,u)=>{let r=u/TAU;return [r*C(t),r*S(t),n*.04*C(k*u)]}]
]
const artworks=[
 ['Atirgul egri chizig‘i','Chastota k','Qatlamlar','Radius manfiy bo‘lganda nuqta qarama-qarshi nurga o‘tadi. Toq k uchun k ta, juft k uchun 2k ta gulbarg paydo bo‘ladi.','Qatlamni 1 ga tushiring. k = 5 va k = 6 da gulbarglarni sanang.','5 ta gulbarg o‘rniga 12 ta chiqadi. Toq k da aylanishning ikkinchi yarmida yo‘l takrorlanadi.'],
 ['Spirograf','Halqalar','Qatlamlar','Kichik aylana katta aylana ichida sirpanmasdan dumalaydi. Bu yerda r halqalar soniga teskari kattalik, q halqalar sonidan birga kam. d qalamning markazdan masofasidir.','8 va 9 ta halqani sinang. Nechta tashqi uchni ko‘rdingiz?','Har bir yangi halqa bitta uch qo‘shadi.'],
 ['Lissaju','Chastota a','Chastota b','Ikki tebranish nuqtani gorizontal va vertikal harakatlantiradi. Chastotalar nisbatiga qarab turli shakllar paydo bo‘ladi. Har chiziqning fazasi biroz farq qiladi.','Ikkala chastotani 1 ga qo‘ying. Nega ellips ba’zida tekislanadi?','Fazalar tenglashganda x va y ham teng bo‘lib, diagonal chiziq hosil bo‘ladi.'],
 ['Kapalak','Qanotlar k','Qatlamlar','Eksponensial shakl mayda tebranishlar bilan birlashadi. k qanotlarning burchak chastotasini boshqaradi.','Qatlamni 1 ga tushiring. Qaysi parametr tashqi shaklni o‘zgartiradi?','Qanotlar chastotani, qatlamlar esa chiziqlar sonini o‘zgartiradi.'],
 ['Kungaboqar','Burchak α (°)','Urug‘lar N','Har bir yangi urug‘ bir xil burchakka buriladi. Ildiz qonuni bo‘yicha joylashuv urug‘larga deyarli teng yuza beradi. Oltin burchak taxminan 137,508°.','135° va 137,5° ni solishtiring. Qaysi holatda katta bo‘shliqlar qoladi?','135° to‘liq aylanishning 3/8 qismi. Har 8 qadamda yo‘nalish takrorlanib, 8 ta nur chiqadi.'],
 ['To‘lqinlar','Chastota','Chiziqlar','Har bir chiziq fazasi farq qiladigan sinus to‘lqinidir. Amplituda chetlarga qarab kamayadi.','Chastotani ikki baravar oshiring. Qo‘shni cho‘qqilar orasidagi masofa nima bo‘ladi?','To‘lqin uzunligi yarmiga qisqaradi.'],
 ['Tor tuguni','O‘ramlar q','Nay qalinligi','Markaziy chiziq vertikal o‘qni ikki, tor nayini q marta aylanadi. Bu ikkita son o‘zaro tub.','Tugunni tepadan kuzating. q ikki birlikka oshsa nima o‘zgaradi?','Yana ikkita radial tebranish qo‘shiladi. Markaziy chiziq o‘q atrofida ikki marta aylanadi.'],
 ['Möbius tasmasi','Yarim burilishlar k','Eni','Yarim marta burilgan tasma bitta uzluksiz yuzaga ega. u tasma eni bo‘yicha masofani o‘lchaydi. Burilishlar soni t/2 ga ko‘paytiriladi.','Bir va ikki yarim burilishni solishtiring. Qaysi biri bir tomonli?','Toq sonli yarim burilishlar bir tomonli, juftlari ikki tomonli sirt beradi.'],
 ['To‘lqinli disk','To‘lqinlar f','Balandlik','Balandlik markazdan masofaga bog‘liq. Bir aylanadagi barcha nuqtalar bir xil balandlikka ega.','Yon tomondan qarang. To‘lqin sonini saqlab balandlikni o‘zgartiring. Nima bir xil qoladi?','Cho‘qqilar orasidagi masofa o‘zgarmaydi.']
]
const inks=[
 ['Iris','#2462ff','#854ce0','#de3d97'],['Glacier','#00a0bd','#3252d3','#416eff'],['Orchid','#5a37ce','#c849cc','#ec5a61'],
 ['Jade','#008869','#1ab3a1','#3d58ed'],['Amber','#db6d2d','#e69a21','#bd4955']
]
const nights=[
 ['Amber','#f99c51','#ffe6ab','#d67a48'],['Ice','#6d99fe','#abeeff','#9576fc'],['Orchid','#fab8d4','#db7dff','#ff717e'],
 ['Jade','#88e6ac','#53cedc','#9eb7ff'],['Pearl','#fefbde','#c9bdf9','#8c9ab8']
]
const defaultArt=i=>({i,a:models[i][2][3],b:models[i][3][3],rot:0,tilt:.78,dim:i<6?2:3,phase:.64,scale:1,width:1,speed:1,pal:0,glow:true,grid:false})
function drawArt(g,w,h,o,dark,mini=false){
 const {i,a,b,phase:p,dim}=o,mesh=i>=6,m=Math.min(w,h),unit=m*.43*o.scale
 const cols=(dark?nights:inks)[o.pal].slice(1)
 g.save();g.translate(w/2,h/2)
 let halo=g.createRadialGradient(0,0,0,0,0,m*.52)
 halo.addColorStop(0,cols[1]+(dark?'18':'12'));halo.addColorStop(1,cols[1]+'00')
 if(o.glow){g.fillStyle=halo;g.fillRect(-w/2,-h/2,w,h)}
 if(o.grid)for(let j=-20;j<=20;j++){
  let v=j*m/10
  stroke(g,[[v,-h],[v,h]],theme(dark).grid);stroke(g,[[-w,v],[w,v]],theme(dark).grid)
 }
 g.rotate(o.rot)
 const gradient=grad(g,-unit,-unit*.55,unit,unit*.55,...cols)
 g.strokeStyle=g.fillStyle=gradient
 g.lineWidth=(mini?Math.max(.47,m/300):Math.max(.85,m/560))*o.width
 let ct=C(o.tilt),st=S(o.tilt),cp=C(p*.35),sp=S(p*.35)
 function project(x,y,z){
  if(dim===2)return [x*unit,y*unit]
  const X=x*cp-y*sp,Y=x*sp+y*cp,k=unit/(1-(Y*st+z*ct)*.23)
  return [X*k,(Y*ct-z*st)*k]
 }
 if(i===4){
  g.rotate(p*.14)
  for(let j=0;j<b;j++){
   let r=sqrt(j/b),t=j*a*PI/180
   dot(g,project(r*C(t),r*S(t),.65*(1-r*r)),unit*.6*o.width/sqrt(b),gradient)
  }
 }else{
  const lines=mesh?(mini?23:40):i===2?24:b,fn=models[i][7]
  const steps=mesh?(mini?115:220):i===3?(mini?880:2100):mini?340:800
  function trace(j,cross){
   let u=j/Math.max(1,lines-1)
   g.beginPath()
   for(let k=0;k<=steps;k++){
    let t=k/steps*TAU
    let [x,y,z]=cross?fn(u*TAU,a,b,t,p):fn(i===3?t*12:t,a,b,mesh?u*TAU:u,p)
    if(!mesh)z=.25*S(3*t+p)+(u-.5)*.55
    const q=project(x,y,z)
    if(!k)g.moveTo(...q);else g.lineTo(...q)
   }
   g.stroke()
  }
  g.globalAlpha=mesh?.72:i===3?.42:lines<=4?.98:.72
  for(let j=0;j<lines;j++)trace(j,false)
  if(mesh){g.globalAlpha=.49;for(let j=0;j<lines;j++)trace(j,true)}
 }
 g.restore()
}
function artCanvas(el,o,dark,mini=false){
 const setup=prepare(el);if(setup)drawArt(...setup,o,dark,mini)
}
