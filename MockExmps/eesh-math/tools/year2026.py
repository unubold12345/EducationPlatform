from common import *

def make(v):
 p=Paper(2026,v);k=v+2
 p.mc('Radical exponent simplification',f'(y^(1/{2*k}))²/y, y>0, илэрхийллийг нэг зэрэгт бич.',f'y^({F(1,k)-1})',f'Илтгэгч 2·(1/{2*k})=1/{k}; −1-ийг нэмбэл {mval(F(1,k)-1)}.',[f'y^({F(1,2*k)-1})',f'y^({-F(1,k)})',f'y^({1+F(1,k)})',f'y^({F(1,k)})'])
 n=[6,7,8,10,11][v-1]
 p.mc('Compare irrational values',f'√{n}−1,−√{n}+1,−√{n}−1,1/√{n},1^(√{n}+1) тоонуудаас хамгийн ихийг сонго.',f'√{n}−1',f'{n}>4 тул √{n}−1>1; бусад утгууд ≤1.',[f'−√{n}+1',f'−√{n}−1',f'1/√{n}',f'1^(√{n}+1)'])
 p.mc('Power antiderivative',f'∫{k+2}x^{k+1} dx-г ол.',f'x^{k+2}+C','Зэргийг нэгээр нэмээд шинэ илтгэгчид хуваана.',[f'{k+2}x^{k+2}+C',f'x^{k+1}+C',f'{(k+1)*(k+2)}x^{k}+C',f'x^{k+2}/{k+2}+C'])
 p.mc('Absolute equation roots sum',f'|3t−{k}|={k+2} тэгшитгэлийн шийдүүдийн нийлбэрийг ол.',F(2*k,3),f'3t−{k}=±{k+2} гэж хоёр тэгшитгэл гарна: t={mval(F(2*k+2,3))} ба t={mval(F(-2,3))}. Нийлбэр {mval(F(2*k,3))}.')
 p.mc('Vector equality parameter',f'A({k+2},x,4),B({k+5},1,y),a=(3,{2*k+7},9). AB=a байх x-г ол.',-2*k-6,f'AB=(3; 1−x; y−4)=a тул 1−x={2*k+7}, x={mval(-2*k-6)}.')
 p.mc('Round robin count',f'Шатрын тэмцээнд {k+6} тоглогч оролцож,хос бүр нэг удаа тоглов. Тоглолтын тоог ол.',math.comb(k+6,2),f'Тоглогчдын эрэмбэгүй хосын тоо C({k+6},2)={math.comb(k+6,2)}.')
 theta=min(42,20+5*v)
 p.mc('Tangent chord angle to central angle',f'O төвтэй тойргийн A дээрх шүргэгч PA. PO хэрчим B дээр тойргийг огтолно. ∠PAB={theta}°. Бага ∠AOB-г ол.',2*theta,f'Шүргэгч-хөвчийн өнцөг нь тухайн бага нумын төв өнцгийн хагас тул ∠AOB=2·{theta}°={2*theta}°.')
 p.mc('Boxplot interquartile range',f'Хайрцган диаграммын min={k},Q₁={k+2},медиан={k+5},Q₃={k+9},max={k+14}. Квартил хоорондын далайцыг ол.',7,f'Q₃−Q₁={k+9}−{k+2}=7.',figure={'kind':'boxplot','minimum':k,'lowerQuartile':k+2,'median':k+5,'upperQuartile':k+9,'maximum':k+14})
 angle=[15,75,165,195,255][v-1];answer=S.simplify(S.sin(S.pi*angle/180))
 p.mc('Angle addition sine',f'sin({angle}°)-ын яг утгыг ол.',answer,'15°=45°−30°,75°=45°+30°; бусад өнцгийг эдгээрт шилжүүлж тэмдгийг харгалз.',[a for a in [S.simplify((S.sqrt(6)+S.sqrt(2))/4),S.simplify((S.sqrt(6)-S.sqrt(2))/4),S.simplify(-(S.sqrt(6)+S.sqrt(2))/4),S.simplify(-(S.sqrt(6)-S.sqrt(2))/4),S.sqrt(3)/2] if a!=answer])
 a=k+1
 p.mc('Cubic quartic rational cancellation',f'(({a*a}m³+{a}m²n+mn²)/({a*a}m²+n²)) ÷ (({a**3}m³−n³)/({a**4}m⁴−n⁴))-г хялбарчил. Илэрхийлэл тодорхойлогдох m, n-ийн утгуудыг авч үз.',f'{a}m²+mn',f't={a}m гэвэл кубын ялгавар (t−n)(t²+tn+n²), дөрөвдүгээр зэргийн ялгавар (t−n)(t+n)(t²+n²) болно. Хураавал m(t+n)=m({a}m+n)={a}m²+mn.',[f'{a}m²−mn',f'{a}m+n',f'm/({a}m+n)',f'{a*a}m²+mn'])
 scale=v+1
 p.mc('Complex quotient modulus',f'|({3*scale}−{5*scale}i)/(4+i)|-ийг ол.',f'{scale}√2',f'Ноогдворын модуль нь модулиудын ноогдвор: {scale}√34/√17={scale}√2.',[f'{scale}√17',f'{scale}√34',f'{2*scale}',f'{scale}/√2'])
 gap=F(17*(k+1),10)
 p.mc('Catch up mixed fraction speeds',f'Эхний аялагч 13/3 км/ц,араас нь нөгөө нь 23/4 км/ц хурдтай явна. Анхны зай {gap} км. Хэдэн цагийн дараа гүйцэх вэ?',F(6*(k+1),5),f'Харьцангуй хурд 23/4−13/3=17/12. Цаг={gap}÷(17/12)={mval(F(6*(k+1),5))}.')
 p.mc('Logarithmic arithmetic difference',f'Арифметик прогрессийн a₁=log₃{k+2},a₇=log₃{81*(k+2)}. Ялгаврыг ол.',F(2,3),f'a₇−a₁=log₃{81*(k+2)}−log₃{k+2}=log₃81=4 нь ялгаврын 6 дахин тул ялгавар=4/6=2/3.')
 weights=[k,k+8,k+3];N=sum(weights);mean=F(5*weights[0]+15*weights[1]+25*weights[2],2*N)
 p.mc('Grouped mean',f'Хүлээлгийн минутын [0;5),[5;10),[10;15) завсрын үйлчлүүлэгчдийн тоо {weights}. Ангийн төвөөр дундаж хугацааг ол.',mean,'Ангийн төвүүд 2.5,7.5,12.5. Давтамжаар жигнэсэн нийлбэрийг нийт тоонд хуваа.')
 p.mc('Parametric derivative',f'x=3t²−{4*k}t,y=t³−{k}t². dx/dt≠0 үед dy/dx-г ол.','t/2',f'dy/dt=t(3t−{2*k}), dx/dt=2(3t−{2*k}); ноогдвор t/2.', ['2t','t²/2','1/(2t)','t/3'])
 p.mc('Circle center from equidistance',f'O({8+v},b) төвтэй тойрог A({3+v},2),B({1+v},6) цэгүүдийг дайрна. b-г ол.',7,'OA²=OB²: 25+(b−2)²=49+(b−6)² →8b=56.')
 end=3*(k+2)**2
 p.mc('Antiderivative difference at roots',f'f′(x)=1/√(3x),f(3)=0. f({end})-г ол.',2*k+2,f'Эх функц (2/3)√(3x)+C. Утгын зөрөө (2/3)[{3*(k+2)}−3]={2*k+2}.')
 length=F(19*k,5)
 p.mc('Three segment ratios',f'{length} м туузыг I:II=4:5,II:III=1:2 харьцаатай хуваав. Хамгийн урт хэсгийг ол.',2*k,f'Нэгдсэн харьцаа 4:5:10, нийт 19. Урт хэсэг нь {length} м-ийн 10/19={2*k} м.')
 p.mc('Separable differential equation',f'dy/dx={2*k}x/y-ийн ерөнхий шийдийг ол.',f'y²={2*k}x²+C',f'y dy={2*k}x dx; интегралдаад 2-оор үржүүл: y²={2*k}x²+C.',[f'y²={k}x²+C',f'y²=−{2*k}x²+C',f'y={2*k}x²+C',f'y²={2*k}x+C'])
 p.mc('Expectation unknown probabilities',f'X нь {k},{k+1},{k+2} утгыг a,b,3/10 магадлалаар авна. E(X)={F(5*k+6,5)}. a-г ол.',F(1,10),f'a+b=0.7. Дундаж {k}+b+0.6={F(5*k+6,5)} тул b=0.6, a=0.1.')
 p.mc('Cosine transformation statements',f'y−{k}=cos2x. (1) π үетэй; (2)0≤y≤2; (3)O төвийн хувьд тэгш хэмтэй; (4)cos2x графикийг (0,{k})-ээр зөөсөн. Үнэн дүгнэлтүүдийг сонго.','1,4',f'Үе π, утгын муж [{k-1}; {k+1}], Oy-ийн хувьд тэгш хэмтэй; босоо шилжилт {k}.', ['1,2','2,3','1,3,4','1,2,4'])
 p.mc('Polynomial quotient coefficient sum',f'P(x)=12x⁸+x⁷+2x⁶+{k+5}x. P(x)=(x+1)Q(x)+c бол Q-ийн коэффициентүүдийн нийлбэрийг ол.',k+6,f'c=P(−1)={8-k}. Q(1)=[P(1)−c]/2=[{20+k}−{8-k}]/2={k+6}.')
 first=[S.Matrix([[0,1],[-1,0]]),S.Matrix([[0,-1],[1,0]]),S.Matrix([[0,1],[-1,0]]),S.Matrix([[0,-1],[1,0]]),S.Matrix([[0,1],[-1,0]])][v-1]
 second=[S.Matrix([[0,-1],[-1,0]]),S.Matrix([[0,-1],[-1,0]]),S.Matrix([[0,1],[1,0]]),S.Matrix([[0,1],[1,0]]),S.diag(1,-1)][v-1]
 rotname='цагийн зүүний дагуу' if v in [1,3,5] else 'цагийн зүүний эсрэг';mirror=['y=−x','y=−x','y=x','y=x','Ox'][v-1];M=second*first;ans=str(M.tolist());candidates=[S.diag(1,-1),S.diag(-1,1),S.eye(2),-S.eye(2),S.Matrix([[0,1],[1,0]]),S.Matrix([[0,-1],[-1,0]])]
 p.mc('Rotation then reflection matrix',f'O төвтэй {rotname}90° эргүүлээд {mirror}-ийн хувьд тольдоно. Нийлмэл матрицыг ол.',ans,'Баганан векторын хувьд хоёр дахь матриц эхний матрицын зүүнээс үржигдэнэ.',[str(a.tolist()) for a in candidates if a!=M][:4])
 p.mc('Interval containment parameter',f'n>0. A:|x−{k}|≤n, B:({shifted(k-8)})({shifted(k+4)})≤0. A⊂B байхаар n-ийн мужийг ол. Энд ⊂ нь дэд олонлог гэсэн утгатай.','(0;4]',f'B=[{mval(k-8)}; {k+4}], A=[{k}−n; {k}+n]. {k}−n≥{mval(k-8)} ба {k}+n≤{k+4} тул n≤8 ба n≤4, иймд 0<n≤4.', ['(0;4)','[4;8]','(0;8]','[4;+∞)'])
 aa,bb,cc=[(4,3,5),(12,5,13),(15,8,17),(24,7,25),(21,20,29)][v-1]
 p.mc('Half angle inverse sine',f'tan((1/2)arcsin({aa}/{cc}))-г ол.',F(aa,cc+bb),f'θ=arcsin({aa}/{cc}) хурц; cosθ={bb}/{cc}. tan(θ/2)=sinθ/(1+cosθ)={aa}/({cc}+{bb})={F(aa,cc+bb)}.')
 p.mc('Log tangent slope',f'f(x)=ln(2x−1). x={k+2} дээрх шүргэгчийн налалтыг ол.',F(2,2*k+3),f'f′(x)=2/(2x−1); x={k+2} үед 2/{2*k+3}.')
 scale=v+1
 p.mc('Mixture percentage point decrease',f'{72*scale} кг зэс-төмрийн хайлшид {18*scale} кг төмөр нэмэхэд зэсийн хувь 12.5 хувийн нэгжээр буурав. Анхны зэсийн массыг ол.',45*scale,f'Зэс c хадгалагдана. c/{72*scale}−c/{90*scale}=1/8 буюу c/{360*scale}=1/8; c={45*scale} кг.')
 p.mc('Discrete variance',f'X-ийн утгууд {v},{v+1},{v+2}, магадлалууд2/7,4/7,1/7. Var(X)-г ол.',F(20,49),f'Y=X−{v} гэвэл дисперс хадгалагдана. E(Y)=6/7, E(Y²)=8/7; Var=8/7−(6/7)²=20/49.')
 n=5*(v+2);j=2*(v+2)
 p.mc('Constant term binomial',f'(x²−1/x³)^{n} задаргааны сул гишүүнийг ол.',f'C({n},{j})',f'j-р гишүүний x зэрэг {2*n}−5j; тэгтэй тэнцүүлбэл j={j}. j тэгш тул тэмдэг эерэг.',[f'−C({n},{j})',f'C({n},{j-1})',f'C({n},{j+1})',f'C({n},2)'])
 R=k+1
 p.mc('Line tangent to circle parameter',f'y−x−t=0,x²+y²={R*R} систем яг нэг бодит шийдтэй байх t-ийн бүх утгыг ол.',f'{{−{R}√2;{R}√2}}',f'Төвөөс шулуунд зай |t|/√2 нь радиус {R}-тэй тэнцүү: |t|={R}√2.',[f'{{−{R};{R}}}',f'{{−{2*R};{2*R}}}',f'{{{R}√2}}',f'{{0}}'])
 w=k+2;h=k+4
 p.mc('Plane equation through pyramid face',f'M(0,0,0),N({w},0,0),P({w},{h},0),Q(0,{h},0) суурьтай пирамидын S({w-1},2,4). NPS хавтгай ax+by+cz−{4*w}=0. a+b+c-г ол.',5,f'N-ийг орлуулбал {w}a={4*w}, a=4; P-ийг орлуулбал b=0. S-ээс 4·{w-1}+4c={4*w}, c=1.')
 p.mc('Exponential productivity maximum',f'E(t)=(12+t e^(−2t/{k+7}))/2,0≤t≤24. Хамгийн их бүтээмжтэй агшныг ол.',F(k+7,2),f'E′=e^(−2t/{k+7})(1−2t/{k+7})/2; t={F(k+7,2)} дээр тэмдэг +→− солигдоно.')
 trace=k+2
 p.mc('Matrix inverse relation',f'A=[[x,−3],[−2,y]], A−3A⁻¹={trace}I. x²+y²-г ол.',trace*trace-6,f'Диагональ бус гишүүдээс detA=−3 буюу xy=3; диагоналиас x+y={trace}. Тэгвэл x²+y²={trace}²−2·3={trace*trace-6}.')
 initial=100*(k+8);time=6+v
 p.mc('Exponential decay initial value',f'Туршилтын бодисын хэмжээ V′=−0.4V,V(0)={initial} мг. {time} цагийн дараах хэмжээг яг утгаар ол.',f'{initial}e^({-F(2*time,5)})',f'V(t)={initial}e^(−0.4t); t={time} үед 0.4·{time}={F(2*time,5)} тул {initial}e^(−{F(2*time,5)}).',[f'{initial}e^({F(2*time,5)})',f'{initial}e^({-F(time,5)})',f'{initial}e^({-F(4*time,5)})',f'{initial-time}'])
 scale=v+1
 p.mc('Circle tangent in right trapezoid area',f'AB∥DC,AD⊥AB тэгш өнцөгт трапецад AB:DC=7:5,дундаж шугам {30*scale},AD={18*scale}. Тойрог AB-г M,AD-г N дээр шүргэж,C-г дайрна; DC-ийн нөгөө огтлол L. M,N нь талууд дээр оршино. AMLD талбайг ол.',126*scale*scale,f'AB={35*scale}, DC={25*scale}. Төв (r; r), C=({25*scale}; {18*scale}) нөхцөлөөс r={13*scale} эсвэл {73*scale}; M тал дээр тул {13*scale}. L=({scale}; {18*scale}). S=({13*scale}+{scale})·{18*scale}/2={126*scale*scale}.')
 t=k+2;ratio=F(t-4,2*t-3);A=2-ratio;cos=S.Rational(ratio.numerator,ratio.denominator)/S.sqrt(S.Rational(A.numerator,A.denominator))
 p.mc('Vector orthogonality angle',f'a+2b ⟂ a−b, 2a−b ⟂ a+{t}b. a,b нь тэгээс ялгаатай. cos∠(a,b)-г ол.',S.simplify(cos),f'U=|a|², V=|b|², W=a·b. U+W−2V=0, 2U+{2*t-1}W−{t}V=0. Эндээс W/V={ratio}, U/V={A}; cos=W/√(UV)={mval(S.simplify(cos))}.',wrong=[S.simplify(-cos),S.simplify(2*cos),S.simplify(cos/2),S.simplify(1-cos)])
 h=v
 p.multi('2.1','Rational inverse range fixed points',f'u=x−{h},f(x)={h}+(3u−4)/(u−2).', [('Тодорхойлогдох мужаас хасагдах x',h+2),(f'f({h+3})',h+5),(f'f⁻¹({h+5})',h+3),('Урвуу функц',simplest(h+(2*(x-h)-4)/(x-h-3))),('Утгын мужаас хасагдах y',h+3),('f ба f⁻¹ графикийн огтлолцлын x',Values((h+1,h+4)))],f'u=x−{h}, v=y−{h}=(3u−4)/(u−2). Урвуу u=(2v−4)/(v−3). Тогтмол цэгүүд u²−5u+4=0→u=1 ба 4, x={h+1} ба {h+4}.')
 scale=v+1
 p.multi('2.2','Cube plane section and angle',f'ABCDA₁B₁C₁D₁ кубийн B₁C₁-ийн дундаж N;CC₁ дээр C₁M=2MC. MN={5*scale}.', [('Кубийн ирмэг',6*scale),('AMN хавтгайгаар кубийг огтлоход үүсэх олон өнцөгтийн оройн тоо',5),('AN',9*scale),('AM²',76*scale*scale),('cos∠NAM','11√19/57')],f'Ирмэг a гэвэл MN²=(a/2)²+(2a/3)²=25a²/36, MN={5*scale} тул a={6*scale}. A=(0; 0; 0), N=({6*scale}; {3*scale}; {6*scale}), M=({6*scale}; {6*scale}; {2*scale}); AN={9*scale}, AM²={76*scale*scale}, скаляр үржвэр {66*scale*scale}. Хавтгай −5x+4y+3z=0 кубийг таван оройд огтолно.')
 a=v+4;alpha=3*a;lo=alpha-8;hi=alpha-5
 p.multi('2.3','Parabola line area function',f'y={alpha}x−3x² ба y=tx, t<{alpha}. Хоорондох талбай S(t).', [('Тэгээс өөр огтлолын x',f'{a}−t/3'),('S(t)',f'({alpha}−t)³/54'),('Парабол ба Ox хоорондох талбай',F(a**3,2)),(f'y={lo}x ба y={hi}x шулуунууд болон параболоор хүрээлэгдсэн (хоёр шулууны хоорондох) дүрсийн талбай',F(43,6))],f'Ялгавар x({alpha}−t−3x). Интеграл ({alpha}−t)³/54. Сүүлчийн хэсэг S({lo})−S({hi})=(8³−5³)/54=43/6.')
 q=F(30+5*v,100);d1=F(v+1,100);d2=F(v+2,100);total=q*d1+(1-q)*d2
 p.multi('2.4','Total probability Bayes production',f'Бүтээгдэхүүний {30+5*v}%-ийг I,үлдсэнийг II цех үйлдвэрлэнэ. Гологдлын магадлалууд харгалзан {d1},{d2}. Бүтээгдэхүүн бүр ижил сонголттой.', [('II цехийн бүтээгдэхүүн байх магадлал',1-q),('Гологдол байх магадлал',total),('Гологдол бүтээгдэхүүн II цехийнх байх магадлал',(1-q)*d2/total)],f'Нийт магадлал ({q})·({d1})+({1-q})·({d2})={total}. Байесын хүртвэр ({1-q})·({d2}); нийт гологдлын магадлалд хуваа: {(1-q)*d2/total}.')
 p.save()

if __name__=='__main__':
 for v in range(1,6):make(v)
