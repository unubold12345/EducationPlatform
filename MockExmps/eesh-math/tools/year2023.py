from common import *

def make(v):
 p=Paper(2023,v);k=v+2
 a=k+3;b=k+2
 p.mc('Square root mixed number',f'√({F(a*a,b*b)}) утгыг ол.',F(a,b),'Хүртвэр,хуваарь төгс квадрат; эерэг язгуурыг ав.')
 p.mc('Distance to axis',f'M({k+1},{k}) цэгээс Ox тэнхлэг хүртэлх зайг ол.',k,'Ox хүртэлх зай нь y координатын модуль.')
 p.mc('Opposite vector',f'a=({k},−{k+1}) векторын эсрэг векторыг ол.',(-k,k+1),'Хоёр координатын тэмдгийг өөрчил.',[(k,k+1),(-k,-k-1),(k+1,-k),(k,-k-1)])
 p.mc('Subset',f'A={{1,2,3,4,5,{k+5}}}. Аль нь A-ийн дэд олонлог вэ?',f'{{2,4,{k+5}}}','Бүх элемент нь A-д орно.',[f'{{2,{k+6}}}',f'{{0,1}}',f'{{3,6}}',f'{{1,{k+7}}}'])
 p.mc('Complex square',f'({k}+i)²-г ол.',f'{k*k-1}+{2*k}i',f'({k}+i)²={k*k}+{2*k}i+i²={k*k-1}+{2*k}i.',[f'{k*k+1}+{2*k}i',f'{k*k-1}−{2*k}i',f'{k*k}+i',f'{k*k-1}+{k}i'])
 p.mc('Probability normalization',f'X-ийн 1,2,3 утгуудын магадлал 1/{k+1}, 1/{2*(k+1)}, a. a-г ол.',1-F(3,2*(k+1)),'Гурван магадлалын нийлбэр 1.')
 p.mc('Increasing linear function',f'y={k}x−1 функцийн өсөх мужийг ол.','R',f'Налалт {k}>0 учир бүх бодит мужид өснө.', ['(0;+∞)','(−∞;0)','[1;+∞)','Өсөхгүй'])
 theta=50+2*v
 p.mc('Angle in semicircle',f'AB нь тойргийн диаметр, C тойрог дээр оршино. ∠BAC={theta}°. ∠ABC-г ол.',90-theta,'Диаметрт тулсан ∠ACB=90°; үлдсэн өнцөг 90°−θ.')
 data=[10+k,2+k,4+k,6+k,1+k,12+k,14+k,8+k,16+k]
 p.mc('Upper quartile',f'{data} өгөгдлийн Q₃-ыг ол. Медианыг хоёр хагаст оруулахгүй.',13+k,f'Дээд дөрөв {10+k},{12+k},{14+k},{16+k}; төвийн хоёрын дундаж {13+k}.')
 p.mc('Log inequality domain',f'log₂(x−{k})<3-г бод.',f'({k};{k+8})',f'x−{k}>0 ба x−{k}<2³=8; x<{k+8}.',[f'(−∞;{k+8})',f'[{k};{k+8}]',f'({k};{k+8}]',f'({k+8};+∞)'])
 a=180+v;b=165+v
 p.mc('Arithmetic sums difference',f'({a}+{a+1}+…+{a+15})−({b}+{b+1}+…+{b+15})-г ол.',240,'Хоёр нийлбэрийн харгалзах 16 гишүүн тус бүр 15-аар зөрнө.')
 ang=15+180*v
 p.mc('Multiple angle values',f'α={ang}° бол tan3α+sin2α-г ол.',F(3,2),f'3α={3*ang}°, tan{3*ang}°=tan45°=1; 2α={2*ang}°, sin{2*ang}°=sin30°=1/2.')
 p.mc('Point reflection about point',f'A(−1,−1)-ийг M({k},b) төвтэй тольдоход B(a,3) болов. a-г ол.',2*k+1,f'M нь AB-ийн дундаж. a=2·{k}−(−1)={2*k+1}.')
 p.mc('Rational simplification evaluation',f'x={k+7},y=1 үед {k}(x−y)/(x²+4xy−5y²)-г ол.',F(k,k+12),f'Хуваарь (x−y)(x+5y); хураагаад {k}/(x+5)={val(F(k,k+12))}.')
 p.mc('Second derivative exponential',f'y=e^(−{k}x). y″-ийг ол.',f'{k*k}e^(−{k}x)',f'Хоёр удаа дотоод уламжлал −{k}-аар үржүүлнэ: (−{k})²={k*k}.',[f'−{k*k}e^(−{k}x)',f'{k}e^(−{k}x)',f'e^(−{k}x)',f'{k*k}e^({k}x)'])
 # Equivalent event complexity with varying divisor.
 divisor=[3,4,5,6,2][v-1];favorable=sum(n%2==0 or divisor%n==0 for n in range(1,7))
 p.mc('Union of die events',f'Шударга шоо хаяхад тэгш тоо эсвэл {divisor}-ын хуваагч буух магадлалыг ол.',F(favorable,6),'1,…,6 дотор хоёр нөхцөлийн ядаж нэгийг хангах үр дүнг давхардуулахгүй тоол.')
 p.mc('Vector norm parameter',f'a=(x,−{k},{2*k}), |a|={5*k}. x-ийн бүх утгыг ол.',f'{{−{2*k}√5;{2*k}√5}}',f'x²+{k*k}+{4*k*k}={25*k*k} →x²={20*k*k}, x=±{2*k}√5.',[f'{{−{k}√5;{k}√5}}',f'{{{2*k}√5}}',f'{{−{5*k};{5*k}}}',f'{{−{4*k};{4*k}}}'])
 p.mc('Conjugate quadratic roots',f'Бодит коэффициенттой x²+bx+c=0-ийн нэг язгуур 1+{k}i. c-г ол.',1+k*k,f'Нөгөө язгуур 1−{k}i; c=(1+{k}i)(1−{k}i)={1+k*k}.')
 p.mc('Match power and logarithm values',f'I: {k}^(−2); II: {k}^(3x)={k*k} үед x; III: log₄8. Харгалзах утгуудыг дарааллаар сонго.',f'({F(1,k*k)};2/3;3/2)',f'I={k}^(−2)=1/{k*k}. II: {k}^(3x)={k}² →3x=2. III: 2³=(2²)^(3/2).',[f'({F(1,k*k)};3/2;2/3)',f'({k*k};2/3;3/2)',f'({F(1,k*k)};1/3;3/2)',f'({F(1,k*k)};2/3;2)'])
 p.mc('Singular matrix',f'A=[[x,2],[{k*(k+1)//2},x+1]]. Урвуугүй байх x-үүдийг ол.',f'{{{k};−{k+1}}}',f'det=x(x+1)−{k*(k+1)}=0 →(x−{k})(x+{k+1})=0.',[f'{{−{k};{k+1}}}',f'{{{k}}}',f'{{−{k+1}}}',f'{{{k};{k+1}}}'])
 p.mc('Cosine rule',f'AB={6*k},AC={5*k},BC={7*k} гурвалжны cos∠A-г ол.',F(1,5),'cosA=(AB²+AC²−BC²)/(2AB·AC)=(36+25−49)/60=1/5.')
 p.mc('Line through two points',f'A(−2,{k}),B(1,{k+2}) цэгүүдийг дайрсан шулууныг ол.',f'2x−3y+{3*k+4}=0',f'Налалт 2/3; y−{k}=(2/3)(x+2).',[f'3x−2y+{2*k+4}=0',f'2x+3y−{3*k+4}=0',f'2x−3y−{3*k+4}=0',f'2x−3y+{3*k-4}=0'])
 p.mc('Rotation identification',f'({k},1),(1,{k+1}) төгсгөлтэй хэрчмийг [[0,−1],[1,0]] матрицаар хувиргана. Хувиргалтын нэрийг сонго.','O төвтэй цагийн зүүний эсрэг 90° эргэлт','(x,y)→(−y,x) нь эсрэг 90° эргэлт.', ['O төвтэй цагийн зүүний дагуу 90° эргэлт','Ox тэнхлэгийн тэгш хэм','Oy тэнхлэгийн тэгш хэм','y=x шулууны тэгш хэм'])
 p.mc('Cone of revolution volume',f'C дээрээ тэгш өнцөгтэй ABC гурвалжны AB={13*k},BC={12*k}. AC катетийг тойруулан эргүүлэв. Эзлэхүүнийг ол.',f'{240*k**3}π',f'AC={5*k} өндөр, BC={12*k} радиус. V=π·{(12*k)**2}·{5*k}/3={240*k**3}π.',[f'{720*k**3}π',f'{60*k**3}π',f'{300*k**3}π',f'{120*k**3}π'])
 p.mc('Chain rule integral',f'∫{3*k}({k}x+1)² dx-г ол.',f'({k}x+1)³+C',f'u={k}x+1, du={k}dx; 3∫u²du=u³=({k}x+1)³.',[f'3({k}x+1)³+C',f'({k}x+1)³/{k}+C',f'({k}x+1)²+C',f'({k}x+1)⁴+C'])
 data=[4+k,6+k,15+k,11+k,24+k];mean=F(sum(data),5);var=sum((F(a)-mean)**2 for a in data)/5
 p.mc('Population variance',f'{data} өгөгдлийн дисперсийг (нийт олонлогийн томьёогоор) ол.',var,'Дундажийг олж квадрат хазайлтуудын дунджийг авна. Тогтмол шилжилт дисперсийг өөрчлөхгүй.')
 names=[('Анужин','Саруул'),('Дөлгөөн','Тэнүүн'),('Марал','Номин'),('Оргил','Тэмүүлэн'),('Сувд','Халиун')][v-1]
 p.mc('Arrangements with position restrictions',f'{names[0]},{names[1]} нар гурван найзтайгаа нэг эгнээнд жагсана. Нэрлэсэн хоёрын аль нь ч захад байхгүй боломж хэд вэ?',36,'Хоёр хүнд доторх 3 байрнаас дараалалтай 3·2 сонголт. Үлдсэн 3 хүн 3! янзаар байрлана.')
 p.mc('Definite sine integral',f'∫[0→π/2]({k}−sin x)dx-г ол.',f'{k}π/2−1',f'Эх функц {k}x+cosx; π/2-д {k}π/2, 0-д 1. Зөрүү {k}π/2−1.',[f'{k}π/2+1',f'{k}π−1',f'{k}π/2',f'{k}/2−1'])
 delta=F(1,k+2);ans=delta*(3-delta*delta)/2
 p.mc('Cubic sine cosine difference',f'sinα−cosα=1/{k+2}. sin³α−cos³α-г ол.',ans,f'sinα−cosα={val(delta)}; квадрат өргөж sinα·cosα={val((1-delta**2)/2)}. sin³α−cos³α=(sinα−cosα)(1+sinα·cosα)={val(delta)}·{val(1+(1-delta**2)/2)}={val(ans)}.')
 # Translate the official absolute inequality, preserving two boundary points.
 p.mc('Absolute comparison inequality',f'|2(x−{v})+3|>|4−(x−{v})| тэнцэтгэл бишийг бод.',f'(−∞;{v-7}) ∪ ({F(3*v+1,3)};+∞)',f'u={shifted(v)} гэвэл квадратуудын ялгавар (3u−1)(u+7)>0, u<−7 эсвэл u>1/3; x<{mval(v-7)} эсвэл x>{val(F(3*v+1,3))}.',[f'({v-7};{F(3*v+1,3)})',f'(−∞;{v-7}] ∪ [{F(3*v+1,3)};+∞)',f'(−∞;{v-1}) ∪ ({v+7};+∞)','R'])
 # Shift all class boundaries while keeping the same simultaneous equations.
 p.mc('Grouped frequencies with mean',f'Клубт 19 хүүхэд бий. Насны [8+{v};10+{v}),[10+{v};12+{v}),[12+{v};14+{v}),[14+{v};16+{v}) завсрын давтамж 8,a,b,1. Ангийн төвөөр тооцсон дундаж {11+v}. a-г ол.',4,f'a+b=10. Ангийн төвүүд {9+v},{11+v},{13+v},{15+v}: 8·{9+v}+{11+v}a+{13+v}b+{15+v}=19·{11+v}. a+b=10-г ашиглавал 11a+13b=122, иймд b=6,a=4.')
 p.mc('Tangent through exterior point',f'y=x² параболыг шүргэх, A({k},0)-ийг дайрах эерэг налалттай шулууныг ол.',f'y={4*k}x−{4*k*k}',f'x=t дээрх шүргэгч y=2tx−t². A({k}; 0)-г орлуулахад t({2*k}−t)=0; эерэг налалт t={2*k}, шүргэгч y={4*k}x−{4*k*k}.',[f'y={2*k}x−{k*k}',f'y=−{4*k}x−{4*k*k}',f'y={4*k}x+{4*k*k}',f'y={k}x−{k*k}'])
 p.mc('Right triangle altitude projection',f'C дээр тэгш өнцөгтэй ABC гурвалжинд CD⊥AB, D нь AB дотор. AD={5*k},BC={6*k}. AC-г ол.',f'{3*k}√5',f'DB=t бол BC²=t(t+{5*k}): {36*k*k}=t(t+{5*k}); t={4*k}. AC²=AD·AB={5*k}·{9*k}={45*k*k}, AC={3*k}√5.',[f'{3*k}√3',f'{5*k}',f'{6*k}',f'{k}√41'])
 # Use shifted variable u to preserve same coefficient system.
 p.mc('Polynomial divisibility equal remainders',f'u=x−{v}. P(x)=u³+au²−bu+2. u−1-д үлдэгдэлгүй, u+2 ба u−2-д хуваахад ижил үлдэгдэлтэй. (a,b)-г ол.',(1,4),'P(1)=0→a−b=−3. P(2)=P(−2)→16−4b=0→b=4,a=1.',[(4,1),(-1,4),(1,-4),(3,6)])
 fac=lambda c:'x' if c==0 else f'({shifted(c)})';r1=v-2;r2=v+1;b=-3*(r1+r2);c=-6*r1*r2;maximum=18+v
 p.mc('Cubic extrema values',f'f(x)=2x³+bx²−cx+d нь x={r1},x={r2} дээр экстремумтай. Максимум нь {maximum}. Минимумыг ол.',maximum-27,f'f′=6{fac(r1)}{fac(r2)}. Максимум x={mval(r1)}-д, минимум x={r2}-т; ∫[{mval(r1)}→{r2}]f′dx=−27, минимум {maximum}−27={mval(maximum-27)}.')
 trace=k
 p.mc('Matrix polynomial identity',f'A=[[{k+1},b],[c,−1]], detA=1. A³=pA+qI бол (p,q)-г ол.',(trace*trace-1,-trace),f'tr A={k}, detA=1 тул A²−{k}A+I=0. A³={k*k-1}A−{k}I.',[(trace,-1),(trace*trace+1,-trace),(trace*trace-1,trace),(trace*trace,1)])
 p.multi('2.1','Quadratic parameters in three independent cases','f(x)=x²−px+q функцийн тохиолдол бүрийг тусад нь авч үз.',[(f'Орой ({k}; −1) байх (p; q)',(2*k,k*k-1)),(f'1-р дэд асуултын функцийн [{k-2}; {k+1}] дахь хамгийн их утга',3),(f'f(−{v})=f({v+2}), минимум {4+v} байх (p; q)',(2,5+v)),(f'p>0, f(1)={1+k*k}, орой y=2x дээр байх (p; q)',(2*k,k*k+2*k))],f'Оройн x=p/2, y=q−p²/4. Тэнцүү утгатай хоёр цэгийн дундаж нь оройн x. Сүүлийн нөхцөл q−p²/4=p ба 1−p+q={1+k*k}-г хамтад нь бод.')
 scale=v+1
 p.multi('2.2','Parallelogram similar triangles and circumcircle',f'ABCD параллелограммын DC-ийн дундаж K; AC ба KB нь L дээр огтлолцоно. 2–4 дэд асуултад S(AKL)={6*scale}. 5-р дэд асуултад тусдаа нөхцөл LB={4*scale},∠KAL=30°-г хэрэглэнэ.', [('LC/LA харьцаа (LK/LB-тэй тэнцүү)',F(1,2)),('S(KLC)',3*scale),('S(ADC)',18*scale),('S(ABCD)',36*scale),('AKL-ийн тойргийн радиус',2*scale)],'KC=AB/2 тул ижил төст гурвалжны харьцаа 1/2. AL:LC=2:1; суурь нэг шулуун дээрх талбайн харьцааг хэрэглэ. LK=LB/2, R=LK/(2sin30°).')
 colors=[('цэнхэр','ногоон'),('шар','хар'),('ягаан','саарал'),('улбар','хөх'),('бор','цагаан')][v-1]
 p.multi('2.3','Stopping time without replacement',f'Саванд 2 {colors[0]},3 {colors[1]} жетон бий. Нэг нэгээр нь буцаахгүй авч, эхнийхээс өөр өнгө анх гармагц зогсоно. Авсан тоог T гэв.', [('T-ийн боломжит (хамгийн бага; хамгийн их) утга',(2,4)),('P(T=2)',F(3,5)),('P(T=4)',F(1,10)),('E(T)',F(5,2))],'P(T=2)=2·(2/5)(3/4)=3/5. T=4 байхын тулд эхний гурав бүгд олон өнгийн жетон: (3/5)(2/4)(1/3)=1/10. P(T=3)=3/10. Дундаж 2·.6+3·.3+4·.1=2.5.')
 a=6+v
 p.multi('2.4','Parabola line bounded area parameter',f'y={a}x−x² ба y=tx, 0<t<{a}, хоёр муруйн хоорондох талбайг S(t) гэе.', [('Парабол ба Ox хоорондох талбай',F(a**3,6)),('Тэгээс өөр огтлолцлын x',f'{a}−t',{'accept':[f'x={a}−t',f'−t+{a}']}),('S(t)',f'({a}−t)³/6'),('S(t)=32/3 байх t',a-4),('S(t) нь парабол ба Ox-ийн хоорондох талбайн 1/8 байх t',F(a,2))],f'Ялгавар x({a}−t−x); 0-ээс {a}−t хүртэл интеграл ({a}−t)³/6. S(t)=32/3 үед ({a}−t)³=64, t={a-4}; S(t)={val(F(a**3,48))} үед {a}−t={val(F(a,2))}, t={val(F(a,2))}.')
 p.save()

if __name__=='__main__':
 for v in range(1,6):make(v)
