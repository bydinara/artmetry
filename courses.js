// Fields shared by every lesson. Text to the right of "|" is Uzbek.
// The section numbers below refer to OpenStax's electronic editions.
const books = [
 ['Prealgebra 2e','prealgebra-2e'],
 ['Algebra and Trigonometry 2e','algebra-and-trigonometry-2e'],
 ['Calculus Volume 1','calculus-volume-1'],
 ['Calculus Volume 2','calculus-volume-2'],
 ['Calculus Volume 3','calculus-volume-3']
]
const subjects={
 numbers:'Arithmetic|Arifmetika', alg:'Algebra|Algebra', trig:'Trigonometry|Trigonometriya', geom:'Geometry|Geometriya',
 seq:'Sequences|Ketma-ketliklar',calc:'Calculus|Matematik analiz', space:'Vectors & curves|Vektorlar va egri chiziqlar',
 mult:'Multivariable calculus|Ko‘p o‘zgaruvchili analiz', model:'Differential equations|Differensial tenglamalar'
}
const lessons=[]
let course='school'
// params = [label, min, max, default, step]. First parameter is the surface depth in standard plots.
// box = [xMin,xMax,yMin,yMax]. The graph module handles custom diagrams.
function lesson(id,group,name,ref,eq,A,B,box,fn,concept,example,activity,quiz,options,answer,why,depth=''){
 const [book,section]=ref.split(':')
 lessons.push({id,group,course,name,book:+book,section,eq,A,B,box,fn,concept,example,activity,quiz,options,answer,why,depth})
}
const pi=Math.PI
lesson('fraction','numbers','Fractions|Kasrlar','0:4.1','m × n/12 = mn/12',
 ['Parts n|Bo‘laklar n',0,12,4],['Copies m|Nusxalar m',1,4,2],[0,12,0,4],null,
 'A fraction compares a part with one whole. The denominator fixes the number of equal pieces. The numerator counts the selected pieces. Each row is one whole.|Kasr butunning bir qismini ifodalaydi. Maxraj butun nechta teng bo‘lakka bo‘linganini, surat esa nechta bo‘lak olinganini bildiradi. Har bir qator bitta butun.',
 'Four pieces out of twelve give 4/12 = 1/3. Two copies give 8/12 = 2/3 of one whole.|O‘n ikkidan to‘rtta bo‘lak 4/12 = 1/3 ga teng. Ikki nusxasi 8/12 = 2/3 bo‘ladi.',
 'Use three rows with four pieces each. Count how many wholes you have.|Uchta qatorning har birida to‘rttadan bo‘lakni belgilang. Nechta butun hosil bo‘ldi?',
 'Which fraction equals 9/12?|9/12 qaysi kasrga teng?', ['2/3','3/4','1/2'],1,'Divide both numbers by 3.|Surat va maxrajni 3 ga qisqartiring.',
 'Every block is one twelfth. The rows extend into the distance.|Har bir blok butunning o‘n ikkidan biri. Qatorlar chuqurlik bo‘ylab joylashgan.')
lesson('percent','numbers','Percentages|Foizlar','0:6.1','y = px / 100',
 ['Percent p|Foiz p',0,100,35,5],['Amount x|Miqdor x',0,200,120,5],[0,200,0,200],(x,p)=>x*p/100,
 'One percent is one part in a hundred. At a fixed percentage the part y is proportional to the original amount x, so the line passes through zero.|Bir foiz yuzdan bir qism. Foiz o‘zgarmasa, y qism dastlabki x miqdorga to‘g‘ri proporsional. Shuning uchun chiziq koordinatalar boshidan o‘tadi.',
 '35% of 120 is 0.35 × 120 = 42.|120 ning 35 foizi 0,35 × 120 = 42.',
 'Set p to 50. Double the amount and compare the highlighted values.|p ni 50 ga qo‘ying. Miqdorni ikki baravar oshirib, natijalarni taqqoslang.',
 'What is 15% of 80?|80 ning 15 foizi qancha?',['8','15','12'],2,'80 × 15/100 = 12.')
lesson('line','alg','Linear functions|Chiziqli funksiyalar','1:4.1','y = mx + b',
 ['Slope m|Qiyalik m',-3,3,1,.25],['Intercept b|Kesishish b',-4,4,1,.5],[-5,5,-6,6],(x,m,b)=>m*x+b,
 'The slope m tells how much y changes when x grows by one. The intercept b is the height at x = 0. Every pair of distinct points on a nonvertical line gives the same slope.|x bir birlikka ortganda y qancha o‘zgarishini m ko‘rsatadi. b esa x = 0 dagi balandlik. Vertikal bo‘lmagan to‘g‘ri chiziqning istalgan ikki turli nuqtasi bir xil qiyalikni beradi.',
 'For m = 2 and b = 1, the points (0, 1) and (2, 5) give (5 − 1)/(2 − 0) = 2.|m = 2 va b = 1 bo‘lsa, (0, 1) hamda (2, 5) nuqtalardan (5 − 1)/(2 − 0) = 2 hosil bo‘ladi.',
 'Change b without changing m. The line moves parallel to itself.|m ni saqlab, b ni o‘zgartiring. Chiziq o‘ziga parallel siljiydi.',
 'What is the slope of y = 3 − 2x?|y = 3 − 2x chizig‘ining qiyaligi qancha?',['−2','3','2'],0,'The coefficient of x is −2.|x ning koeffitsiyenti −2.')
lesson('system','alg','Systems of equations|Tenglamalar sistemasi','1:11.1','y = mx + b   ·   y = 2 − x',
 ['Slope m|Qiyalik m',-3,3,1,.5],['Intercept b|Kesishish b',-3,4,0,.5],[-6,6,-6,6],(x,m,b)=>m*x+b,
 'A solution satisfies both equations. Two nonparallel lines have one common point. Distinct parallel lines have none, and identical lines share every point.|Yechim ikkala tenglamani ham qanoatlantiradi. Parallel bo‘lmagan ikki chiziq bir nuqtada kesishadi. Turli parallel chiziqlar kesishmaydi, ustma-ust tushganlar esa cheksiz ko‘p umumiy nuqtaga ega.',
 'Set x = 2 − x to get 2x = 2. Thus y = x and y = 2 − x meet at (1, 1).|x = 2 − x dan 2x = 2 kelib chiqadi. Demak, y = x va y = 2 − x chiziqlar (1, 1) da kesishadi.',
 'Set m to −1. Change b until both lines coincide.|m ni −1 ga qo‘ying. Ikkala chiziq ustma-ust tushguncha b ni o‘zgartiring.',
 'How many solutions for m = −1 and b = 0?|m = −1 va b = 0 bo‘lsa, nechta yechim bor?',['1','0','∞'],1,'The slopes agree but the intercepts differ.|Qiyaliklari bir xil, lekin ordinata o‘qi bilan kesishish nuqtalari turlicha.')
lesson('quad','alg','Quadratic functions|Kvadrat funksiyalar','1:5.1','y = a(x − h)²',
 ['Factor a|Koeffitsiyent a',-2,2,1,.25],['Shift h|Siljish h',-3,3,0,.5],[-5,5,-5,8],(x,a,h)=>a*(x-h)**2,
 'For nonzero a the graph is a parabola with vertex (h, 0). Positive a opens it upward and negative a downward. A larger absolute value gives a narrower parabola. At a = 0 it becomes a horizontal line.|a nol bo‘lmaganda grafik uchi (h, 0) nuqtada bo‘lgan parabola. Musbat a da shoxlar yuqoriga, manfiy a da pastga qaraydi. a ning moduli kattalashsa, parabola torayadi. a = 0 da gorizontal chiziq hosil bo‘ladi.',
 'With a = 2 and h = 1, x = 3 gives 2(3 − 1)² = 8.|a = 2 va h = 1 da x = 3 uchun 2(3 − 1)² = 8.',
 'Compare a = 1 with a = −1. Which point stays fixed?|a = 1 va a = −1 ni solishtiring. Qaysi nuqta o‘z joyida qoladi?',
 'Where is the vertex of y = (x + 2)²?|y = (x + 2)² parabolaning uchi qayerda?',['(2, 0)','(0, 2)','(−2, 0)'],2,'Write x + 2 as x − (−2).|x + 2 ni x − (−2) deb yozing.')
lesson('abs','alg','Absolute value|Modul','1:3.6','y = a·abs(x − h)',
 ['Scale a|Masshtab a',.5,2,1,.25],['Center h|Markaz h',-3,3,1,.5],[-6,6,-1,7],(x,a,h)=>a*Math.abs(x-h),
 'Absolute value measures distance from zero. The distance between x and h is never negative. To the left and right of h the slopes have opposite signs.|Modul nolgacha bo‘lgan masofani bildiradi. x bilan h orasidagi masofa manfiy bo‘lmaydi. h ning chap va o‘ng tomonlarida qiyalik ishoralari teskari.',
 'For h = 1, the numbers −2 and 4 are both three units from 1.|h = 1 da −2 va 4 sonlarining har ikkisi ham 1 dan uch birlik uzoqda.',
 'Move h and follow the corner of the V.|h ni siljiting va V shaklining uchini kuzating.',
 'What is abs(−5 − 2)?|abs(−5 − 2) nimaga teng?',['7','−7','3'],0,'The distance from −5 to 2 is 7.|−5 dan 2 gacha bo‘lgan masofa 7.')
lesson('root','alg','Square roots|Kvadrat ildiz','1:5.7','y = a√(x − h)',
 ['Scale a|Masshtab a',.5,3,1,.25],['Start h|Boshlanish h',-3,3,0,.5],[-4,9,-1,8],(x,a,h)=>a*Math.sqrt(x-h),
 'A real square root requires a nonnegative input. The graph begins at (h, 0) and only exists for x ≥ h. Equal steps in x produce smaller and smaller rises.|Haqiqiy kvadrat ildiz ostidagi son manfiy bo‘la olmaydi. Grafik (h, 0) dan boshlanadi va faqat x ≥ h da mavjud. x teng qadamlar bilan ortsa, y ning o‘sishi sekinlashadi.',
 'With h = 2 and a = 1, x = 6 gives √4 = 2.|h = 2 va a = 1 da x = 6 uchun √4 = 2.',
 'Try h = 3. Notice where the curve begins.|h = 3 ni sinang. Egri chiziq qayerdan boshlanishiga qarang.',
 'Smallest real input for √(x − 5)?|√(x − 5) uchun eng kichik x qancha?',['0','5','−5'],1,'x − 5 ≥ 0, so x ≥ 5.|x − 5 ≥ 0, demak x ≥ 5.')
lesson('inverse','alg','Reciprocal functions|Teskari proporsionallik','1:5.6','y = a/(x − h)',
 ['Factor a|Koeffitsiyent a',.5,5,2,.5],['Shift h|Siljish h',-2,2,0,.25],[-6,6,-6,6],(x,a,h)=>a/(x-h),
 'Division by zero is undefined. The branches approach the vertical line x = h and the horizontal line y = 0. These lines are asymptotes.|Nolga bo‘lish aniqlanmagan. Grafik shoxlari x = h vertikal chiziqqa va y = 0 gorizontal chiziqqa yaqinlashadi. Bu chiziqlar asimptotalar deyiladi.',
 'For y = 2/x, doubling x from 1 to 2 halves y from 2 to 1.|y = 2/x da x ni 1 dan 2 gacha oshirsak, y 2 dan 1 gacha kamayadi.',
 'Shift h to 1 and find the gap in the graph.|h ni 1 ga qo‘ying va grafikdagi uzilishni toping.',
 'Where is 3/(x + 1) undefined?|3/(x + 1) qayerda aniqlanmagan?',['1','0','−1'],2,'At −1 the denominator is zero.|−1 da maxraj nolga teng.')
lesson('exp','alg','Exponential functions|Ko‘rsatkichli funksiyalar','1:6.1','y = c · aˣ',
 ['Base a|Asos a',.5,3,2,.1],['Initial c|Dastlabki c',.5,3,1,.5],[-4,4,-1,10],(x,a,c)=>c*a**x,
 'Every unit step to the right multiplies the output by a. Growth occurs for a > 1, decay for 0 < a < 1. At a = 1 the height stays constant.|O‘ngga bir birlik yurilganda natija a ga ko‘payadi. a > 1 da o‘sish, 0 < a < 1 da kamayish yuz beradi. a = 1 bo‘lganda qiymat o‘zgarmaydi.',
 'If c = 3 and a = 2, the first values at x = 0, 1, 2 are 3, 6, 12.|c = 3 va a = 2 bo‘lsa, x = 0, 1, 2 da qiymatlar 3, 6, 12 bo‘ladi.',
 'Compare bases 2 and 0.5. Look at the reflection across the vertical axis.|2 va 0,5 asoslarni solishtiring. Vertikal o‘qqa nisbatan akslanishni kuzating.',
 'What is 2⁻³?|2⁻³ nimaga teng?',['1/8','−8','6'],0,'A negative exponent takes the reciprocal.|Manfiy daraja teskari qiymatni beradi.')
lesson('log','alg','Logarithms|Logarifmlar','1:6.3','y = logₐ(x) + b',
 ['Base a|Asos a',1.2,5,2,.2],['Shift b|Siljish b',-3,3,0,.5],[-1,10,-5,6],(x,a,b)=>Math.log(x)/Math.log(a)+b,
 'A logarithm answers an exponent question. If aʸ = x, then logₐ(x) = y. The real input must be positive. Here we use bases above one.|Logarifm daraja ko‘rsatkichini topadi. Agar aʸ = x bo‘lsa, logₐ(x) = y. Haqiqiy logarifm argumenti musbat bo‘lishi kerak. Bu yerda birdan katta asoslarni olamiz.',
 '2³ = 8, so log₂(8) = 3.|2³ = 8, shuning uchun log₂(8) = 3.',
 'Keep b at zero. Change a and watch the point (1, 0).|b ni nolda qoldiring. a ni o‘zgartirib (1, 0) nuqtani kuzating.',
 'What is log₃(9)?|log₃(9) nimaga teng?',['3','2','9'],1,'3² = 9.')
const amplitude=['Amplitude A|Amplituda A',.5,3,2,.25],freq=['Frequency k|Chastota k',1,5,1]
lesson('sin','trig','Sine waves|Sinus grafigi','1:8.1','y = A sin(kx)',amplitude,freq,[-2*pi,2*pi,-3.4,3.4],(x,a,k)=>a*Math.sin(k*x),
 'On the unit circle, sine is the vertical coordinate of a rotating point. A sets the peak height and k controls the number of cycles in 2π radians. The period is 2π/k.|Birlik aylanada sinus aylanayotgan nuqtaning vertikal koordinatasidir. A cho‘qqi balandligini, k esa 2π radiandagi tebranishlar sonini belgilaydi. Davr 2π/k ga teng.',
 'For y = 2 sin x, the first peak to the right is (π/2, 2). At π the curve returns to zero.|y = 2 sin x uchun o‘ngdagi birinchi cho‘qqi (π/2, 2). π da chiziq yana nolga tushadi.',
 'Change k from 1 to 2 while keeping A fixed. Count cycles between 0 and 2π.|A ni saqlab, k ni 1 dan 2 ga oshiring. 0 va 2π orasidagi tebranishlarni sanang.',
 'What is the period of 3 sin(2x)?|3 sin(2x) ning davri qancha?',['3π','2π','π'],2,'2π/2 = π. Amplitude does not affect the period.|2π/2 = π. Amplituda davrni o‘zgartirmaydi.')
lesson('cos','trig','Cosine waves|Kosinus grafigi','1:8.1','y = A cos(kx)',amplitude,freq,[-2*pi,2*pi,-3.4,3.4],(x,a,k)=>a*Math.cos(k*x),
 'Cosine gives the horizontal coordinate on the unit circle. It is even, meaning that cos(−x) = cos x. The two halves mirror each other across the y-axis.|Kosinus birlik aylanadagi gorizontal koordinatani beradi. U juft funksiya, ya’ni cos(−x) = cos x. Grafik y o‘qiga nisbatan simmetrik.',
 'At x = 0, cos 0 = 1, so 2 cos(3x) starts at height 2.|x = 0 da cos 0 = 1, shuning uchun 2 cos(3x) ning qiymati 2 bo‘ladi.',
 'Set k = 1. Compare the heights at π and −π.|k = 1 da π va −π dagi balandliklarni solishtiring.',
 'What is cos π?|cos π nimaga teng?',['−1','0','1'],0,'At a half turn the unit point is (−1, 0).|Yarim aylanishda nuqta (−1, 0) da bo‘ladi.')
lesson('tan','trig','Tangent waves|Tangens grafigi','1:8.2','y = a tan(kx)',
 ['Scale a|Masshtab a',.5,2,1,.25],['Frequency k|Chastota k',1,3,1],[-pi,pi,-5,5],(x,a,k)=>a*Math.tan(k*x),
 'Tangent is sine divided by cosine. Where cosine is zero the ratio is undefined. Each branch repeats after π/k radians.|Tangens sinusning kosinusga nisbatidir. Kosinus nol bo‘lganda nisbat aniqlanmagan. Har bir shox π/k radiandan keyin takrorlanadi.',
 'tan(π/4) = 1 because sin(π/4) and cos(π/4) are equal.|tan(π/4) = 1, chunki sin(π/4) va cos(π/4) teng.',
 'Try k = 2 and find the first vertical asymptote to the right of zero.|k = 2 da noldan o‘ngdagi birinchi vertikal asimptotani toping.',
 'Where is tan x undefined?|tan x qayerda aniqlanmagan?',['0','π/2','π'],1,'cos(π/2) = 0.')
lesson('triangle','geom','Pythagorean theorem|Pifagor teoremasi','0:9.3','c = √(a² + b²)',
 ['Leg a|Katet a',1,8,4],['Leg b|Katet b',1,8,3],[-1,9,-1,9],null,
 'In a right triangle, the square of the longest side equals the sum of the squares of the two legs. The longest side is opposite the right angle.|To‘g‘ri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlari yig‘indisiga teng. Gipotenuza to‘g‘ri burchak qarshisida yotadi.',
 'For legs 3 and 4, c² = 9 + 16 = 25, so c = 5.|Katetlar 3 va 4 bo‘lsa, c² = 9 + 16 = 25, demak c = 5.',
 'Set both legs to 5. Compare the hypotenuse with a leg.|Ikkala katetni 5 ga o‘rnating. Gipotenuzani katet bilan taqqoslang.',
 'If the legs are 6 and 8, what is c?|Katetlar 6 va 8. Gipotenuza qancha?',['14','12','10'],2,'√(36 + 64) = 10.',
 'Stack identical right triangles to form a prism. The hypotenuse on the front face is still c.|Bir xil uchburchaklarni ketma-ket qo‘yib prizma hosil qilamiz. Old yuzdagi gipotenuza c bo‘lib qoladi.')
lesson('circle','geom','Circles|Aylana','0:9.5','(x − h)² + y² = r²',
 ['Radius r|Radius r',1,4,3,.25],['Center h|Markaz h',-2,2,0,.25],[-6,6,-5,5],null,
 'All points on a circle are the same distance r from its center (h, 0). The distance formula gives the equation. The circumference is 2πr.|Aylananing har bir nuqtasi (h, 0) markazdan r masofada yotadi. Tenglama masofa formulasidan kelib chiqadi. Aylana uzunligi 2πr.',
 'With center (0, 0) and r = 3, (0, 3) lies on the circle since 0² + 3² = 9.|Markaz (0, 0) va r = 3 bo‘lsa, (0, 3) aylanada yotadi, chunki 0² + 3² = 9.',
 'Move h. Check which measurement stays constant.|h ni o‘zgartiring. Qaysi o‘lchov o‘zgarmasligini tekshiring.',
 'Area inside a circle with r = 4?|r = 4 bo‘lgan doiraning yuzi?',['16π','8π','4π'],0,'Area is πr².|Doira yuzi πr².',
 'Spin the circle about its horizontal diameter. The sphere has the same radius.|Aylanani gorizontal diametri atrofida aylantiring. Hosil bo‘lgan sferaning radiusi o‘zgarmaydi.')
lesson('ellipse','geom','Ellipses|Ellips','1:12.1','x²/a² + y²/b² = 1',
 ['Horizontal a|Gorizontal a',1,5,4,.5],['Vertical b|Vertikal b',1,5,2,.5],[-6,6,-6,6],null,
 'An ellipse has two focal points. The sum of the distances to them is constant. Here a and b are the horizontal and vertical half-widths.|Ellips nuqtasidan ikki fokusgacha bo‘lgan masofalar yig‘indisi o‘zgarmas. Bu yerda a va b gorizontal va vertikal yarim o‘qlardir.',
 'For a = 4 and b = 2, the full width is 8 and the height is 4.|a = 4, b = 2 da to‘liq eni 8, balandligi 4.',
 'Make both controls equal. Which familiar shape appears?|Ikkala qiymatni tenglang. Qaysi tanish shakl hosil bo‘ldi?',
 'Vertical intercepts when b = 3?|b = 3 da y o‘qi bilan kesishish qiymatlari?',['±9','±3','±6'],1,'Set x to zero. Then y² = b².|x ni nolga tenglasak, y² = b².',
 'Rotating around the horizontal axis creates an ellipsoid. The highlighted slice is the original ellipse.|Gorizontal o‘q atrofida aylantirsak, ellipsoid hosil bo‘ladi. Ajratilgan kesim dastlabki ellipsdir.')
const series3='Depth shows the second control at different values. The bright row uses your setting.|Chuqurlik ikkinchi parametrning turli qiymatlarini ifodalaydi. Yorqin qator siz tanlagan qiymatga mos.'
lesson('arith','seq','Arithmetic sequences|Arifmetik progressiya','1:13.2','aₙ = a₁ + (n − 1)d',
 ['First term a₁|Birinchi had a₁',-5,5,1],['Difference d|Ayirma d',-3,3,2,.5],[0,11,-6,21],(n,a,d)=>a+(n-1)*d,
 'Each term is obtained by adding the same number d. Only positive integer positions are plotted. There are n − 1 steps from the first term to the nth.|Har keyingi hadga o‘tishda bir xil d soni qo‘shiladi. Faqat musbat butun tartib raqamlari belgilanadi. Birinchi haddan n-hadgacha n − 1 qadam bor.',
 'Starting at 1 with d = 2 gives 1, 3, 5, 7. The tenth term is 19.|1 dan d = 2 bilan boshlasak, 1, 3, 5, 7 hosil bo‘ladi. O‘ninchi had 19.',
 'Set a negative difference. Find the first term below zero.|Manfiy ayirma tanlab, birinchi manfiy hadni toping.',
 'a₁ = 2, d = 3. Find a₅.|a₁ = 2, d = 3. a₅ ni toping.',['12','17','14'],2,'2 + 4 × 3 = 14.',series3)
lesson('geo','seq','Geometric sequences|Geometrik progressiya','1:13.3','aₙ = a₁ qⁿ⁻¹',
 ['First term a₁|Birinchi had a₁',1,5,2],['Ratio q|Maxraj q',.5,1.5,1.2,.1],[0,11,0,15],(n,a,q)=>a*q**(n-1),
 'The ratio of consecutive nonzero terms is fixed. Repeating multiplication produces exponential growth or decay.|Ketma-ket kelgan noldan farqli hadlar nisbati o‘zgarmas. Takroriy ko‘paytirish eksponensial o‘sish yoki kamayish beradi.',
 'With a₁ = 4 and q = 0.5, the sequence starts 4, 2, 1, 0.5.|a₁ = 4 va q = 0,5 bo‘lganda dastlabki hadlar 4, 2, 1, 0,5.',
 'Explore values on both sides of q = 1. Watch the vertical scale.|q = 1 ning ikki tomonidagi qiymatlarni tekshiring. Vertikal masshtabga qarang.',
 'What follows 2, 6, 18?|2, 6, 18 dan keyingi had?',['54','30','36'],0,'Multiply by 3 again.|Yana 3 ga ko‘paytiring.',series3)

course='higher'
lesson('limit','calc','Limits & removable gaps|Limit va yo‘qotiladigan uzilish','2:2.2','f(x) = (x² − a²)/(x − a)',
 ['Gap a|Uzilish a',-2,2,1,.5],['Distance δ|Masofa δ',.01,1,.5,.01],[-4,4,-6,6],(x,a)=>x===a?NaN:x+a,
 'A limit describes nearby values, even if the function is undefined at the point itself. Factoring the numerator gives x + a for x ≠ a. The open circle marks a missing value.|Limit funksiyaning nuqta yaqinidagi holatini bildiradi. Funksiya nuqtaning o‘zida aniqlanmagan bo‘lishi ham mumkin. Suratni ko‘paytuvchilarga ajratsak, x ≠ a da x + a qoladi. Bo‘sh doira uzilishni bildiradi.',
 'At a = 1, inputs 0.99 and 1.01 give 1.99 and 2.01. Both sides approach 2.|a = 1 da 0,99 va 1,01 argumentlar uchun 1,99 va 2,01 chiqadi. Ikkala tomon ham 2 ga intiladi.',
 'Reduce δ. Watch both points close in on the missing point.|δ ni kamaytirib, ikkala nuqtaning uzilishga yaqinlashishini kuzating.',
 'Limit as x approaches a = 2?|a = 2 nuqtada limit qiymati qancha?',['2','4','0'],1,'x + a → 2a = 4.')
lesson('derivative','calc','Derivatives & tangents|Hosila va urinma','2:3.1','f(x) = ax²,   f′(t) = 2at',
 ['Curvature factor a|Koeffitsiyent a',.25,1.5,1,.25],['Contact t|Urinish t',-2,2,1,.1],[-3.5,3.5,-2,8],(x,a)=>a*x*x,
 'The derivative is the limiting slope of secant lines as two points merge. At t, the tangent line is y = f(t) + f′(t)(x − t). It approximates the curve near contact.|Ikki nuqta yaqinlashganda kesuvchi qiyaligining limiti hosiladir. t nuqtada urinma y = f(t) + f′(t)(x − t) bilan beriladi. U yaqin atrofda egri chiziqni taqribiy ifodalaydi.',
 'For f(x) = x² at t = 1 the slope is 2. The tangent is y = 2x − 1.|f(x) = x² va t = 1 bo‘lsa, qiyalik 2. Urinma y = 2x − 1.',
 'Slide t through zero. The tangent changes from falling to rising.|t ni nol orqali o‘tkazing. Urinma avval pasayadi, so‘ng ko‘tariladi.',
 'Derivative of x² at x = −2?|x² ning x = −2 dagi hosilasi?',['4','−2','−4'],2,'2x = 2(−2) = −4.')
lesson('integral','calc','Definite integrals|Aniq integral','2:5.2','∫₀ᵇ ax² dx = ab³/3',
 ['Factor a|Koeffitsiyent a',.25,1.5,1,.25],['Upper bound b|Yuqori chegara b',.25,3,2,.25],[-.5,3.5,-1,14],(x,a)=>a*x*x,
 'The integral accumulates signed area. Here the curve is nonnegative, so the shaded region gives its ordinary area. An antiderivative of ax² is ax³/3.|Integral ishorali yuzalarni jamlaydi. Bu funksiya manfiy bo‘lmagani uchun bo‘yalgan soha oddiy yuzani beradi. ax² ning boshlang‘ich funksiyalaridan biri ax³/3.',
 'From 0 to 2 the area under x² is 8/3, about 2.667.|0 dan 2 gacha x² grafigi ostidagi yuza 8/3, taxminan 2,667.',
 'Change b from 1 to 2. Why does the area grow eightfold?|b ni 1 dan 2 ga oshiring. Nima uchun yuza 8 baravar ortadi?',
 '∫₀³ x² dx = ?',['9','6','27'],0,'3³/3 − 0 = 9.')
lesson('volume','calc','Solids of revolution|Aylanma jismlar','2:6.2','r(x) = ax,   V = πa²b³/3',
 ['Slope a|Qiyalik a',.25,1.25,.75,.25],['Length b|Uzunlik b',1,4,3,.25],[-.5,5,-1,5.5],(x,a,b)=>x>=0&&x<=b?a*x:NaN,
 'Rotating the triangle under y = ax from 0 to b around the x-axis creates a cone. A cross section perpendicular to x is a disk with area π(ax)². Integrating those areas gives the volume.|0 dan b gacha y = ax ostidagi uchburchakni x o‘qi atrofida aylantirsak konus hosil bo‘ladi. x ga perpendikulyar kesim yuzi π(ax)². Yuzalarni integrallab hajmni topamiz.',
 'For a = 1 and b = 3 the base radius is 3. Volume = 9π.|a = 1, b = 3 da asos radiusi 3, hajm 9π.',
 'Switch to 3D. Double a to see how the radius affects volume.|3D ga o‘ting. Radiusning hajmga ta’sirini ko‘rish uchun a ni ikki baravar oshiring.',
 'At fixed length, doubling the radius multiplies volume by…|Uzunlik o‘zgarmasa, radius 2 baravar oshganda hajm necha baravar ortadi?',['2','4','8'],1,'The radius is squared in the disk area.|Kesim yuzida radius kvadratga ko‘tariladi.',
 'Each ring has radius ax. The straight edge of the original triangle traces the cone.|Har bir halqa radiusi ax ga teng. Dastlabki uchburchakning qiya tomoni konus sirtini hosil qiladi.')
lesson('logistic','model','Logistic growth|Logistik o‘sish','3:4.4','P(t) = K / (1 + 9e⁻ʳᵗ)',
 ['Rate r|Tezlik r',.2,1.5,.8,.1],['Capacity K|Sig‘im K',20,100,80,5],[0,14,0,110],(x,r,K)=>K/(1+9*Math.exp(-r*x)),
 'The model P′ = rP(1 − P/K) slows growth as the quantity P nears capacity K. This family starts at K/10. Growth is fastest halfway to capacity.|P′ = rP(1 − P/K) modelida P kattalik K chegaraga yaqinlashganda o‘sish sekinlashadi. Boshlang‘ich qiymat K/10. O‘sish tezligi K/2 da eng katta.',
 'K = 80 gives P(0) = 8. The curve rises fastest at P = 40.|K = 80 bo‘lsa, P(0) = 8. P = 40 da grafik eng tik ko‘tariladi.',
 'Change r at fixed K. Compare the time taken to reach half capacity.|K ni o‘zgartirmay r ni almashtiring. Yarim sig‘imga erishish vaqtini solishtiring.',
 'Long-term limit when K = 60 and r > 0?|K = 60 va r > 0 bo‘lsa, uzoq muddatdagi limit?',['6','30','60'],2,'The exponential term tends to zero.|Eksponensial had nolga intiladi.')
lesson('series','calc','Geometric series|Geometrik qator','3:5.2','Sₙ = a(1 − qⁿ)/(1 − q)',
 ['First term a|Birinchi had a',1,3,1],['Ratio q|Maxraj q',-.8,.8,.5,.1],[0,11,0,4],(n,a,q)=>a*(1-q**n)/(1-q),
 'A partial sum adds the first n terms. If the absolute value of q is less than one, qⁿ tends to zero and the sums converge to a/(1 − q).|Qismiy yig‘indi dastlabki n ta hadning yig‘indisi. q ning moduli birdan kichik bo‘lsa, qⁿ nolga, yig‘indi esa a/(1 − q) ga intiladi.',
 '1 + 1/2 + 1/4 + … approaches 2. The first three terms sum to 1.75.|1 + 1/2 + 1/4 + … qator 2 ga intiladi. Dastlabki uchta had yig‘indisi 1,75.',
 'Compare q = 0.5 and q = −0.5. Which sums alternate around the limit?|q = 0,5 va q = −0,5 ni taqqoslang. Qaysi yig‘indilar limitning ikki tomoniga navbatma-navbat o‘tadi?',
 'Infinite sum for a = 2 and q = 0.5?|a = 2, q = 0,5 da cheksiz yig‘indi?',['4','3','2'],0,'2/(1 − 0.5) = 4.',series3)
lesson('polar','space','Polar coordinates|Qutb koordinatalari','3:7.3','r = a cos(kθ)',
 ['Radius factor a|Radius koeffitsiyenti a',1,4,3,.5],['Frequency k|Chastota k',1,9,5],[-5,5,-5,5],null,
 'Choose an angle θ and a signed distance r. Convert to Cartesian coordinates with x = r cos θ, y = r sin θ. A negative radius points the opposite way.|θ burchak va ishorali r masofani tanlang. Dekart koordinatalari x = r cos θ, y = r sin θ. Manfiy radius teskari yo‘nalishga ishora qiladi.',
 'At θ = 0, the point is (a, 0). For k = 5 the curve forms five petals.|θ = 0 da nuqta (a, 0). k = 5 da beshta gulbarg hosil bo‘ladi.',
 'Compare k = 5 and k = 6. Find the same pattern in Math Art.|k = 5 va k = 6 ni solishtiring. Shu shaklni Math Art bo‘limida ham toping.',
 'How many petals when k = 4?|k = 4 bo‘lsa, nechta gulbarg chiqadi?',['4','8','16'],1,'Even k gives 2k petals. Odd k gives k.|Juft k uchun 2k, toq k uchun k ta gulbarg hosil bo‘ladi.',
 'Height represents the angle θ from 0 to 2π. Looking straight down recovers the polar curve.|Balandlik θ burchakning 0 dan 2π gacha o‘zgarishini tasvirlaydi. Tepadan qaraganda qutb grafigi chiqadi.')
lesson('helix','space','Helices & projections|Spiral va proyeksiya','4:3.1','(x, y, z) = (r cos t, r sin t, ht/(2π))',
 ['Radius r|Radius r',.5,3,2,.25],['Pitch h|Qadam h',.5,3,1.5,.25],[-4,4,-4,4],null,
 'A space curve uses one parameter to set three coordinates. In a circular helix the projection onto the xy-plane is a circle. After one turn, height increases by h.|Fazoviy egri chiziqning uch koordinatasi bitta parametr bilan beriladi. Vint chizig‘ining xy tekislikdagi proyeksiyasi aylana. Har bir to‘liq aylanishda balandlik h ga ortadi.',
 'At t = 2π we return to (r, 0) in the plane but reach z = h.|t = 2π da tekislikda (r, 0) ga qaytamiz, lekin z = h bo‘ladi.',
 'Change h in 2D and 3D. Notice which view hides the change.|h ni 2D va 3D da o‘zgartiring. Qaysi ko‘rinishda o‘zgarish sezilmaydi?',
 'Height after 3 turns with h = 2?|h = 2 da 3 aylanishdan so‘ng balandlik qancha?',['2','3','6'],2,'3h = 6.',
 'Three turns rise above a dotted circular projection.|Uch o‘ram nuqtali aylana proyeksiyasi ustidan ko‘tariladi.')
lesson('dot','space','Dot product|Skalyar ko‘paytma','4:2.3','u · v = |u| |v| cos θ',
 ['Angle θ (°)|Burchak θ (°)',0,180,60,5],['Length v|v uzunligi',1,4,3,.5],[-5,5,-1,5],null,
 'The dot product measures how much one vector points along another. Here u has length 3. The signed projection of v onto u is its length times cos θ.|Skalyar ko‘paytma bir vektorning ikkinchisi bo‘ylab yo‘nalishini o‘lchaydi. Bu yerda u uzunligi 3. v ning u dagi ishorali proyeksiyasi uning uzunligini cos θ ga ko‘paytirib topiladi.',
 'For lengths 3 and 2 at 60°, the product is 3 × 2 × 0.5 = 3.|Uzunliklar 3 va 2, burchak 60° bo‘lsa, ko‘paytma 3 × 2 × 0,5 = 3.',
 'Increase θ past 90° and watch the sign of the projection.|θ ni 90° dan oshiring va proyeksiya ishorasini kuzating.',
 'When are two nonzero vectors perpendicular?|Noldan farqli ikki vektor qachon perpendikulyar?',['u · v = 0','u · v = 1','u = v'],0,'cos 90° = 0.',
 'Rotate v about u. Every point on the ring has the same projection onto u.|v ni u atrofida aylantiring. Halqadagi barcha nuqtalarning u dagi proyeksiyasi bir xil.')
const slice=['Slice y|Kesim y',-2,2,1,.1],curv=['Factor a|Koeffitsiyent a',.25,1,.5,.25]
const sheet='The bright line is the same x-section as in 2D. Move the y slider to choose another slice.|Yorqin chiziq 2D dagi x bo‘yicha kesimdir. Boshqa kesim uchun y ni siljiting.'
lesson('bowl','mult','Paraboloid sections|Paraboloid kesimlari','4:2.6','z = a(x² + y²)',slice,curv,[-2.5,2.5,-1,10.5],(x,y,a)=>a*(x*x+y*y),
 'The graph of two variables is a surface. Holding y fixed produces a parabola in x. Horizontal slices at positive z are circles.|Ikki o‘zgaruvchili funksiya grafigi sirtdir. y ni o‘zgarmas qilsak, x bo‘yicha parabola chiqadi. Musbat z dagi gorizontal kesimlar aylanadir.',
 'At a = 0.5 and y = 1, z = 0.5x² + 0.5. The lowest point on this slice has height 0.5.|a = 0,5 va y = 1 da z = 0,5x² + 0,5. Kesimning eng past nuqtasi balandligi 0,5.',
 'Compare slices y = 1 and y = −1. What stays the same?|y = 1 va y = −1 kesimlarni solishtiring. Nima o‘zgarmaydi?',
 'Minimum value of z for positive a?|Musbat a da z ning minimumi qancha?',['−1','0','1'],1,'Both squares vanish at the origin.|Koordinatalar boshida ikkala kvadrat nolga teng.',sheet)
lesson('saddle','mult','Saddle surfaces|Egarsimon sirtlar','4:4.7','z = a(x² − y²)',slice,curv,[-2.5,2.5,-5,7],(x,y,a)=>a*(x*x-y*y),
 'At a saddle point, the surface rises in some directions and falls in others. Here both first partial derivatives vanish at the origin, which is neither a local maximum nor a minimum.|Egar nuqtada sirt ayrim yo‘nalishlarda o‘sadi, boshqalarida kamayadi. Bu misolda koordinatalar boshida ikkala birinchi xususiy hosila nolga teng. Bu nuqtada maksimum ham, minimum ham yo‘q.',
 'At a = 1, z(1, 0) = 1 but z(0, 1) = −1.|a = 1 da z(1, 0) = 1, lekin z(0, 1) = −1.',
 'In 3D, turn the saddle to compare the two central sections.|3D da sirtni aylantirib ikki markaziy kesimni solishtiring.',
 'Where is z zero?|Qayerda z nolga teng?',['x = 0 only|Faqat x = 0','y = 0 only|Faqat y = 0','y = ±x'],2,'x² = y² exactly when y = ±x.|x² = y² faqat y = ±x bo‘lganda bajariladi.',sheet)
lesson('partial','mult','Partial derivatives|Xususiy hosilalar','4:4.3','z = x² + xy,   ∂z/∂x = 2x + y',
 slice,['Contact t|Urinish t',-1.5,1.5,.5,.1],[-2,2,-3,8],(x,y)=>x*x+x*y,
 'To differentiate with respect to x, freeze y. The slope of the resulting section at x = t is 2t + y. The tangent belongs to that slice.|x bo‘yicha hosila olish uchun y ni o‘zgarmas deb qaraymiz. Kesimning x = t nuqtadagi qiyaligi 2t + y. Urinma shu kesimga tegishli.',
 'At (1, 2), the x-direction slope is 2 × 1 + 2 = 4.|(1, 2) nuqtada x bo‘yicha qiyalik 2 × 1 + 2 = 4.',
 'Set t to 0. Change y and watch the tangent rotate.|t ni 0 ga qo‘ying. y ni almashtirib, urinma burilishini kuzating.',
 'At t = 1 and y = −2, what is the slope?|t = 1 va y = −2 da qiyalik qancha?',['0','2','−2'],0,'2(1) + (−2) = 0.',sheet)

// Direct chapter sections in the online books.
const sectionSlugs={
  "0:4.1": "4-1-visualize-fractions",
  "0:6.1": "6-1-understand-percent",
  "1:4.1": "4-1-linear-functions",
  "1:11.1": "11-1-systems-of-linear-equations-two-variables",
  "1:5.1": "5-1-quadratic-functions",
  "1:3.6": "3-6-absolute-value-functions",
  "1:5.7": "5-7-inverses-and-radical-functions",
  "1:5.6": "5-6-rational-functions",
  "1:6.1": "6-1-exponential-functions",
  "1:6.3": "6-3-logarithmic-functions",
  "1:8.1": "8-1-graphs-of-the-sine-and-cosine-functions",
  "1:8.2": "8-2-graphs-of-the-other-trigonometric-functions",
  "0:9.3": "9-3-use-properties-of-angles-triangles-and-the-pythagorean-theorem",
  "0:9.5": "9-5-solve-geometry-applications-circles-and-irregular-figures",
  "1:12.1": "12-1-the-ellipse",
  "1:13.2": "13-2-arithmetic-sequences",
  "1:13.3": "13-3-geometric-sequences",
  "2:2.2": "2-2-the-limit-of-a-function",
  "2:3.1": "3-1-defining-the-derivative",
  "2:5.2": "5-2-the-definite-integral",
  "2:6.2": "6-2-determining-volumes-by-slicing",
  "3:4.4": "4-4-the-logistic-equation",
  "3:5.2": "5-2-infinite-series",
  "3:7.3": "7-3-polar-coordinates",
  "4:3.1": "3-1-vector-valued-functions-and-space-curves",
  "4:2.3": "2-3-the-dot-product",
  "4:2.6": "2-6-quadric-surfaces",
  "4:4.7": "4-7-maxima-minima-problems",
  "4:4.3": "4-3-partial-derivatives"
}

// Formula reference cards. The expression is kept separate from the translated explanation.
const rules={
 fraction:['a/b = (a × k)/(b × k),  b ≠ 0, k ≠ 0','Cutting each slice into k smaller pieces changes both counts by the same factor. The share of the whole stays fixed.|Har bir bo‘lakni yana k ta teng qismga ajratsak, surat ham, maxraj ham k marta ortadi. Butunning olingan ulushi o‘zgarmaydi.'],
 percent:['p = 100y/x,   x ≠ 0','To recover the percentage, divide the part y by the whole x and multiply by 100. On the plot, the ratio y/x is the slope.|Foizni topish uchun y qismni x butunga bo‘lib, 100 ga ko‘paytiring. Grafikda y/x nisbati chiziqning qiyaligidir.'],
 line:['m = (y₂ − y₁)/(x₂ − x₁)','For two different x values, divide the vertical change by the horizontal change. If m is negative, the graph falls as x increases.|Turli x qiymatlarida vertikal o‘zgarishni gorizontal o‘zgarishga bo‘ling. m manfiy bo‘lsa, x ortishi bilan grafik pasayadi.'],
 system:['(m + 1)x = 2 − b','Equate the two expressions for y. For m ≠ −1, divide by m + 1 to find the unique intersection. For m = −1, b = 2 gives coincident lines. Otherwise the lines are parallel and distinct.|y uchun ikkita ifodani tenglashtiring. m ≠ −1 da yagona kesishish nuqtasini topish uchun m + 1 ga bo‘ling. m = −1 da b = 2 bo‘lsa chiziqlar ustma-ust tushadi, aks holda ular parallel va turlicha.'],
 quad:['y = a(x − h)² + k,   a ≠ 0','The vertex is (h, k) and the axis of symmetry is x = h. This plot sets k = 0. A larger absolute value of a gives a narrower parabola.|Parabolaning uchi (h, k), simmetriya o‘qi x = h. Bu grafikda k = 0. a ning moduli oshsa, parabola torayadi.'],
 abs:['|x − h| = max(x − h, h − x)','To the left of h the slope is −a. To the right it is a. The two line segments meet at a sharp corner.|h dan chapda qiyalik −a, o‘ngda esa a. Ikki nur kesishgan joyda o‘tkir burilish hosil bo‘ladi.'],
 root:['y² = a²(x − h),   y ≥ 0','Squaring recovers a sideways parabola. Only the upper half belongs to this square-root function because a is positive.|Kvadratga oshirish yon tomonga ochilgan parabola tenglamasini beradi. a musbatligi uchun ildiz funksiyasiga faqat yuqori yarmi tegishli.'],
 inverse:['(x − h)y = a','Measure horizontal distance from the asymptote x = h. On each side, doubling that distance halves the magnitude of y.|Gorizontal masofani x = h asimptotadan o‘lchang. Har bir tomonda masofa ikki baravar ortsa, y ning moduli ikki baravar kamayadi.'],
 exp:['f(x + t) = aᵗ f(x)','Compare any two intervals of equal length t. Their output ratios are identical even when their differences are far apart.|Uzunligi bir xil t bo‘lgan ikki oraliqni solishtiring. Qiymatlar ayirmasi har xil bo‘lsa ham, oxirgi qiymatning boshlang‘ich qiymatga nisbati bir xil.'],
 log:['logₐ(xy) = logₐ(x) + logₐ(y)','Both inputs must be positive and the positive base must differ from 1. For this graph, multiplying x by the base moves y up by exactly one unit.|Ikkala argument musbat, asos ham musbat va 1 dan farqli bo‘lsin. Bu grafikda x ni asosga ko‘paytirish y ni bir birlik yuqoriga siljitadi.'],
 sin:['sin² θ + cos² θ = 1,   θ = kx','One full turn is 2π radians or 360°. Multiply the vertical coordinate by A. At θ = 0, π/2, π, 3π/2 and 2π the graph heights are 0, A, 0, −A and 0.|Bir to‘liq aylanish 2π radian yoki 360°. Vertikal koordinatani A ga ko‘paytiring. θ = 0, π/2, π, 3π/2 va 2π da balandliklar mos ravishda 0, A, 0, −A va 0 bo‘ladi.'],
 cos:['cos θ = sin(θ + π/2),   θ = kx','A quarter turn converts the cosine reading into a sine reading. At the four quarter-turn positions the cosine heights are A, 0, −A and 0.|Sinus argumentiga chorak aylanish qo‘shilsa, kosinus hosil bo‘ladi. Har chorak aylanishda kosinus grafigi balandligi A, 0, −A va 0 bo‘ladi.'],
 tan:['tan θ = sin θ / cos θ,   θ = kx','As the horizontal coordinate approaches zero, the slope of the radius grows without bound in magnitude. The dashed lines are at x = (π/2 + nπ)/k for integer n.|Gorizontal koordinata nolga yaqinlashganda radius qiyaligining moduli cheksiz o‘sadi. Punktir chiziqlar x = (π/2 + nπ)/k da joylashgan, bu yerda n butun son.'],
 triangle:['a² + b² = c²,   S = ab/2','A rectangle with sides a and b splits along its diagonal into two equal right triangles. Each has half the rectangle’s area.|Tomonlari a va b bo‘lgan to‘g‘ri to‘rtburchak diagonali uni teng ikkita to‘g‘ri burchakli uchburchakka ajratadi. Har birining yuzi to‘rtburchak yuzining yarmi.'],
 circle:['C = 2πr,   S = πr²','Move the center without changing the radius. Neither circumference nor area changes. Doubling the radius doubles C and multiplies S by four.|Radiusni o‘zgartirmasdan markazni siljiting. Aylana uzunligi va doira yuzi saqlanadi. Radius ikki marta oshsa, uzunlik ikki, yuza to‘rt marta ortadi.'],
 ellipse:['x = a cos t,   y = b sin t','A full turn of t draws the ellipse once. Substitute these coordinates into the equation to obtain cos² t + sin² t = 1.|t to‘liq aylanganda ellips bir marta chiziladi. Koordinatalarni tenglamaga qo‘ysak, cos² t + sin² t = 1 hosil bo‘ladi.'],
 arith:['Sₙ = n(a₁ + aₙ)/2','Pair the first and last terms, then the second and next-to-last. Every pair has the same sum, so the average is halfway between the endpoints.|Birinchi va oxirgi, so‘ng ikkinchi va oxiridan ikkinchi hadlarni juftlang. Har juftning yig‘indisi teng. O‘rtacha qiymat ikki chekka hadning o‘rtasida.'],
 geo:['Sₙ = a₁(1 − qⁿ)/(1 − q),   q ≠ 1','Multiplying the sum by q and subtracting it from the original sum cancels the middle terms. When q = 1 all terms equal a₁, so Sₙ = na₁.|Yig‘indini q ga ko‘paytirib, natijani dastlabki yig‘indidan ayirsak, o‘rta hadlar qisqaradi. q = 1 da barcha hadlar a₁ ga teng va Sₙ = na₁.'],
 limit:['lim (x → a) (x² − a²)/(x − a) = 2a','A two-sided limit exists when the left and right limits agree. Defining f(a) = 2a fills this gap and makes the function continuous.|Chap va o‘ng limitlar bir xil bo‘lsa, ikki tomonlama limit mavjud. f(a) = 2a deb belgilash uzilishni yo‘qotadi va funksiyani uzluksiz qiladi.'],
 derivative:['f′(t) = lim (h → 0) [f(t + h) − f(t)]/h','For ax², expansion gives a(2th + h²)/h = 2at + ah when h ≠ 0. As h tends to zero the last term disappears.|ax² uchun qavslarni ochsak, h ≠ 0 da a(2th + h²)/h = 2at + ah. h nolga intilganda oxirgi had ham nolga intiladi.'],
 integral:['∫₀ᵇ f(x) dx = F(b) − F(0),   F′ = f','For continuous f, evaluate its antiderivative at the upper and lower bounds and subtract. Here the upper bound is cubed, explaining the eightfold increase when b doubles.|Uzluksiz f uchun boshlang‘ich funksiyaning yuqori chegaradagi qiymatidan quyi chegaradagi qiymatini ayiring. Bu misolda b kubga oshirilgani uchun b ikki baravar ortganda yuza sakkiz baravar ortadi.'],
 volume:['V = π ∫₀ᵇ r(x)² dx','Think of stacking thin disks. Multiplying each disk area by its thickness gives a small volume. As the thickness tends to zero the sum approaches V.|Yupqa disklarni ketma-ket joylashtiring. Har bir disk yuzini qalinligiga ko‘paytirish kichik hajmni beradi. Qalinlik nolga intilganda yig‘indi V ga intiladi.'],
 logistic:['P(t) = K/2   ⇔   t = ln(9)/r','At half capacity the growth rate is rK/4. Changing K changes this speed, while changing r also changes when the steepest point occurs.|Yarim sig‘imda o‘sish tezligi rK/4. K bu tezlikni, r esa tezlik bilan birga eng tik nuqta qachon kelishini ham o‘zgartiradi.'],
 series:['S∞ − Sₙ = aqⁿ/(1 − q),   |q| < 1','The remainder is multiplied by q at each step. A negative ratio alternates the sign of the error, so the bars cross the limiting level repeatedly.|Har qadamda qoldiq q ga ko‘payadi. Manfiy maxraj xato ishorasini navbatma-navbat o‘zgartiradi. Ustunlar limitdan goh yuqorida, goh pastda joylashadi.'],
 polar:['x² + y² = r²,   (−r, θ) ≡ (r, θ + π)','The same point has several polar representations. For odd k, a half turn also flips the radius sign, so the second half retraces the same petals.|Bitta nuqtaning bir nechta qutb ifodasi bor. Toq k da yarim aylanish radius ishorasini ham almashtiradi, shu sabab ikkinchi yarim aylanish avvalgi gulbarglarni takrorlaydi.'],
 helix:['L = √((2πr)² + h²)','Unroll one turn of the cylinder. The helix segment becomes the diagonal of a rectangle with width 2πr and height h. L is its length.|Silindrning bir o‘ramini tekislikka yoying. Vint chizig‘i kengligi 2πr va balandligi h bo‘lgan to‘rtburchakning diagonali bo‘ladi. L shu diagonal uzunligi.'],
 dot:['u · v = u₁v₁ + u₂v₂ + u₃v₃','Here u points along the first coordinate axis and has length 3. Only the first component of v contributes, which explains why moving around the ring preserves the result.|Bu misolda u birinchi o‘q bo‘ylab yo‘nalgan va uzunligi 3. Natija faqat v ning birinchi koordinatasiga bog‘liq. Shu sababli halqa bo‘ylab siljish natijani o‘zgartirmaydi.'],
 bowl:['z = c  ⇒  x² + y² = c/a,   c ≥ 0','At positive height c, a level curve is a circle of radius √(c/a). To double its radius, raise c by a factor of four.|Musbat c balandlikdagi sath chizig‘i radiusi √(c/a) bo‘lgan aylana. Radiusni ikki marta oshirish uchun c ni to‘rt marta oshirish kerak.'],
 saddle:['z(x, 0) = ax²,   z(0, y) = −ay²','Compare the two vertical cuts through the origin. The upward and downward parabolas explain why the stationary point is a saddle.|Koordinatalar boshidan o‘tuvchi ikkita vertikal kesimni solishtiring. Yuqoriga va pastga ochilgan parabolalar bu statsionar nuqta nega egar ekanini ko‘rsatadi.'],
 partial:['∂z/∂x = 2x + y,   ∂z/∂y = x','Now hold x fixed instead. The section is a straight line of slope x. The two partial derivatives describe slopes in two perpendicular directions.|Endi x ni o‘zgarmas deb qarang. Kesim qiyaligi x bo‘lgan to‘g‘ri chiziqdir. Ikki xususiy hosila o‘zaro perpendikulyar yo‘nalishlardagi qiyaliklarni bildiradi.']
}
