from common import *

def make(v):
 p=Paper(2022,v);k=v+2
 p.mc('Negative exponent',f'{k+1}^(−2)-ын утгыг ол.',F(1,(k+1)**2),f'{k+1}^(−2)=1/{k+1}²=1/{(k+1)**2}.')
 data=[k+1,k,k+2,k+4,k,k+1,k+3,k,k+2]
 p.mc('Median',f'Есөн сурагчийн гүйцэтгэсэн даалгаврын тоо {data}. Медианыг ол.',k+1,'Эрэмбэлсний дараах тав дахь утга медиан.')
 p.mc('Function evaluation',f'f(x)={k}x−1 бол f({k}) хэд вэ?',k*k-1,f'x-ийн оронд {k}-г орлуул: {k}·{k}−1={k*k-1}.')
 p.mc('Union cardinality',f'A={{1,2,3,4,{k+5}}}, B={{3,{k+5},{k+7}}}. |A∪B|-г ол.',6,'Давхардсан элементүүдийг нэг удаа тоол.')
 p.mc('Matrix product dimensions',f'A=[{k},1] ба B=[[2,3],[−3,−8]]. AB үржвэрийн хэмжээс хэд вэ?','1×2','(1×2)(2×2) үржвэр 1×2 хэмжээтэй.', ['2×1','2×2','1×1','Үржүүлэх боломжгүй'])
 p.mc('Vector linear combination',f'a=(1,−{k}), b=({k},3). 2a+b-г ол.',(k+2,3-2*k),'Координат бүрийг үржүүлж нэм.',[(k+1,3-k),(2*k+1,6-k),(k+2,3+2*k),(-k-2,2*k-3)])
 A=[(-4, -1),(-2,2),(-1,0)];shift=(v+2,-v-1);B=[(a+shift[0],b+shift[1]) for a,b in A]
 p.mc('Translation vector',f'Гурвалжны оройнууд {A}, дүрсийн оройнууд харгалзан {B}. Параллель зөөлтийн векторыг ол.',shift,'Дүрсийн координатаас эх дүрсний координатыг хас.',[(shift[0],-shift[1]),(-shift[0],shift[1]),(-shift[0],-shift[1]),(shift[0]+1,shift[1])],figure={'kind':'coordinate_polygons','source':A,'image':B})
 p.mc('Sine chain derivative',f'y=sin({k}x) функцийн уламжлалыг ол.',f'{k}cos({k}x)',f'Гадаад sin-ийн уламжлал cos({k}x), дотоодынх {k}.',[f'cos({k}x)',f'−{k}sin({k}x)',f'{k}sin({k}x)',f'cos(x)/{k}'])
 p.mc('Fraction arithmetic',f'({k}/30) ÷ (7/6−7/8)-ын утгыг ол.',F(4*k,35),f'7/6−7/8=7/24. Ноогдвор {k}/30·24/7={val(F(4*k,35))}.')
 p.mc('Ratio substitution',f'a/{k}=b/{k+1}, a,b≠0. (3a−b)/(a+2b)-г ол.',F(2*k-1,3*k+2),f'a={k}t,b={k+1}t гэж орлуулж t-г хураа: ({3*k}−{k+1})/({k}+{2*k+2})={val(F(2*k-1,3*k+2))}.')
 p.mc('Radical product equation',f'({k}x+{3*k})√(x−{k})=0-г бод.',k,f'x≥{k} тул шугаман үржигдэхүүний x=−3 язгуур тохирохгүй. Язгуурт үржигдэхүүнээс x={k}.')
 p.mc('Median length',f'A(2,−2),B(3,−2),C({2*k-6},{2*k}) гурвалжны B оройн медианы уртыг ол.',S.sqrt((k-5)**2+(k+1)**2),f'AC-ийн дундаж ({k-2}; {k-1}). B-ээс координатын зөрөө ({mval(k-5)}; {k+1}), урт {simplest(S.sqrt((k-5)**2+(k+1)**2))}.',distinct_from(S.sqrt((k-5)**2+(k+1)**2),[S.sqrt((k-5)**2+(k-1)**2),S.sqrt((k-2)**2+(k+1)**2),abs(k-5)+abs(k+1),S.sqrt((k-5)**2+(k+3)**2),2*S.sqrt((k-5)**2+(k+1)**2)]))
 N=60+15*v;count=sum(n%3==0 or n%5==0 for n in range(1,N+1))
 p.mc('Union probability',f'1-ээс {N} хүртэлх натурал тооноос нэгийг сонгов. 3 эсвэл 5-д хуваагдах магадлалыг ол.',F(count,N),'3 ба 5-ын үржвэрүүдийг нэмж, 15-ын үржвэрийг нэг удаа хас.')
 p.mc('Cylinder square axial section',f'Цилиндрийн суурийн талбай {k*k}π. Тэнхлэг огтлол квадрат бол өндрийг ол.',2*k,f'Суурийн радиус {k}; квадрат огтлолын өндөр диаметртэй тэнцүү: {2*k}.')
 p.mc('Log tangent slope',f'f(x)=ln(x+2). x={k+1} дээрх шүргэгчийн налалтыг ол.',F(1,k+3),f'f′(x)=1/(x+2); x={k+1} үед 1/{k+3}.')
 p.mc('Sine rule',f'ABC гурвалжны ∠A=30°,∠C=105°, AC={2*k}. BC-г ол.',f'{k}√2','∠B=45°; BC=AC sin30°/sin45°.',[f'{2*k}√2',f'{k}√3',f'{k}',f'{k}√6'])
 z=S.simplify((k+S.I)/(2-S.I));re,im=S.re(z),S.im(z)
 p.mc('Complex quotient',f'({k}+i)/(2−i)-г a+bi хэлбэрт бич.',complex_text(re,im),f'Хүртвэр, хуваарийг 2+i хосмогоор үржүүлнэ: ({k}+i)(2+i)/5=({2*k-1}+{k+2}i)/5={complex_text(re,im)}.',[complex_text(re,-im),complex_text(-re,im),complex_text(2*k,1),complex_text(re,im+1)])
 p.mc('Discrete expectation',f'X нь {k},{k+1},{k+2} утгуудтай; магадлалууд 1/8,a,3/4. E(X)-г ол.',F(8*k+13,8),f'Магадлалын нийлбэрээс a=1/8. E=Σxp={k}/8+{k+1}/8+3·{k+2}/4={val(F(8*k+13,8))}.')
 p.mc('Dot product parameter',f'a=(3,−2,t), b=(t+1,4,2), a·b={5*k-5}. t-г ол.',k,f'3(t+1)−8+2t=5t−5={5*k-5}, t={k}.')
 p.mc('Antiderivative initial value',f'f′(x)=4x−{k}, f(0)=−3. f(x)-г ол.',f'2x²−{k}x−3','Гишүүн бүрийг интегралчилж, f(0)-оос тогтмолыг ол.',[f'4x²−{k}x−3',f'2x²+{k}x−3',f'2x²−{k}x+3',f'4x−{k}'])
 a=9*k*k;b=7*k*k
 p.mc('Radical simplification',f'a={a},b={b} үед ((a−b)/(a+b))√((a²+ab)/(a²−2ab+b²))-г ол.',F(3,4),'a>b>0 тул √((a−b)²)=a−b. Нийт √(a/(a+b))=3/4.')
 p.mc('Geometric middle term',f'Эерэг геометр прогрессийн b₃={2*k}, b₉={16*k}. b₆-г ол.',f'{4*k}√2',f'b₆²=b₃b₉={2*k}·{16*k}={32*k*k}; эерэг язгуур {4*k}√2.',[f'{8*k}',f'{2*k}√2',f'{8*k}√2',f'{4*k}'])
 # Translate the solvable log system to keep branch and domain checks.
 p.mc('Logarithmic system',f'log₂(x−{v})=log₂(y+2), 2y²−(x−{v})²=17 системийн шийдийг ол.',(v+9,7),f'u={shifted(v)}=y+2>0. 2y²−(y+2)²=17 →y=7 эсвэл −3; зөвхөн 7 домэйнд орно.',[(v-1,-3),(v+7,9),(v+9,-7),(v+2,0)])
 p.mc('Polynomial factorization',f'P(x)=x²+2x+c-ийн нэг язгуур −{k}. Үржигдэхүүнд задал.',f'(x+{k})(x−{k-2})',f'Язгууруудын нийлбэр −2 тул хоёр дахь нь {k-2}.',[f'(x−{k})(x+{k-2})',f'(x+{k})(x+{k-2})',f'(x−{k})(x−{k-2})',f'(x+{k})²'])
 # Shift source composition equation; the two roots remain simple.
 p.mc('Function composition equation',f'f(x)=x−{k}, g(x)=x²+3. g(f(x))={shifted(k-3)} тэгшитгэлийг бод.',f'{{{k}; {k+1}}}',f'u=x−{k} гэвэл u²+3=u+3, u²=u; u=0 эсвэл u=1, x={k} эсвэл x={k+1}.',[f'{{{k-1}; {k}}}',f'{{{k}; {k+2}}}',f'{{−{k}; {k+1}}}',f'{{{k+1}}}'])
 p.mc('Trig rational identity',f'tan α={k}. (cosα/(1+sinα)+(1+sinα)/cosα)²-г ол.',4*(1+k*k),'Хаалт дотор 2/cosα; квадрат нь 4sec²α=4(1+tan²α).')
 p.mc('Tangential right trapezoid',f'Радиус {2*k} тойргийг багтаасан тэгш өнцөгт трапецийн сууриудын зөрүү {3*k}. Периметрийг ол.',18*k,f'Өндөр {4*k}, налуу хажуу {5*k}. Багтсан тойрогтой тул сууриудын нийлбэр хажуу талуудын нийлбэр {9*k}.')
 p.mc('Exponential definite integral',f'∫[0→1](e^x−{k})/e^x dx-г ол.',f'{1-k}+{k}/e',f'Интегралын эх функц x+{k}e^(−x); 1+{k}/e−{k}={mval(1-k)}+{k}/e.',[f'{1+k}−{k}/e',f'1−{k}/e',f'{k}−1/e',f'{1-k}−{k}/e'])
 a=k;b=k-1
 p.mc('Transform triangle area',f'A({a}; {b}) цэгийг O төвтэй, −2 коэффициенттэй гомотетоор хувиргахад B, A цэгийг Oy тэнхлэгийн хувьд тэгш хэмтэй хувиргахад C цэг үүсэв. ABC гурвалжны талбайг ол.',3*a*b,f'A=({a}; {b}), B=({mval(-2*a)}; {mval(-2*b)}), C=({mval(-a)}; {b}). AC={2*a}, түүнд буусан өндөр {3*b}.')
 values1=[k,k+1,k+2,k+3,k+4];values2=[k-1,k+1,k+2,k+3,k+5];vals=values1+values2;mean=S.Rational(sum(vals),10);sd=S.sqrt(sum(S.Rational(t*t) for t in vals)/10-mean**2)
 p.mc('Combined standard deviation',f'Хоёр баг тус бүр 5 тоглогчтой. Эхний багийн Σx={sum(values1)},Σx²={sum(t*t for t in values1)}; нөгөөгийн Σy={sum(values2)},Σy²={sum(t*t for t in values2)}. Арван тоглогчийн стандарт хазайлтыг ол.',sd,f'Нийлбэр {sum(vals)}, квадратуудын нийлбэр {sum(t*t for t in vals)}. σ²={val(F(sum(t*t for t in vals),10))}−{val(F(sum(vals),10))}²={simplest(sd**2)}, σ={simplest(sd)}.',distinct_from(sd,[sd**2,S.sqrt(sum(S.Rational(t*t) for t in vals)/10),sd/2,2*sd,sd+1]))
 p.mc('Area between parabolas',f'y=−{squared(v-1)}+{k+3}, y={squared(v+1)}{constant(k-7)} параболуудын хоорондох талбайг ол.',S.Rational(64,3),f'u=x−{v} гэвэл дээд ба доод параболын ялгавар 8−2u²; огтлолцол u=±2. ∫(8−2u²)du [−2; 2] = 64/3.')
 p.mc('Exactly three integer solutions',f'a>0. (x−{v})²−(a−1)(x−{v})−a<0 яг гурван бүхэл шийдтэй байх a мужийг ол.','(2; 3]',f'u={shifted(v)}: (u+1)(u−a)<0 →−1<u<a. Бүхэл u=0,1,2 л байхын тулд 2<a≤3.', ['[2; 3)','[2; 3]','(3; 4]','(1; 2]'])
 p.mc('Circle tangent to line',f'Төв O(0,0), 2x+√5y−{2*k}√5=0 шулууныг шүргэх тойргийн тэгшитгэлийг ол.',f'x²+y²={F(20*k*k,9)}',f'Төвөөс шулуунд хүртэлх зай {simplest(S.Rational(2*k,3)*S.sqrt(5))} радиустай; x²+y²={val(F(20*k*k,9))}.',[f'x²+y²={20*k*k}',f'x²+y²={F(4*k*k,9)}',f'x²+y²={F(10*k*k,9)}',f'x²+y²={F(20*k*k,3)}'])
 red=k;white=k+1;N=red+white
 variance=F(2*white*red*(N-2),N*N*(N-1))
 p.mc('Hypergeometric variance',f'Уутанд {red} улаан,{white} цагаан бөмбөг байна. Буцаахгүйгээр хоёрыг сонгоход цагаан бөмбөгийн тоог X гэв. Var(X)-г ол.',variance,f'C({N},2)={math.comb(N,2)}; P(X=0)={val(F(math.comb(red,2),math.comb(N,2)))}, P(X=1)={val(F(red*white,math.comb(N,2)))}, P(X=2)={val(F(math.comb(white,2),math.comb(N,2)))}. E(X²)−E(X)²={val(variance)}.')
 r=k;s=k+1
 p.mc('Parallelogram vector intersection',f'OABC параллелограммын BC тал дээр BE:EC={r}:{s}. AC ба OE нь M дээр огтолно. OA=a,OC=c. OM-г илэрхийл.',f'({s}a+{r+s}c)/{r+2*s}',f'O эх, B=a+c. E=c+{s}a/{r+s}. OM=λE; AC дээрх коэффициентүүдийн нийлбэр 1: λ(1+{s}/{r+s})=1, λ={r+s}/{r+2*s}.',[f'({r}a+{r+s}c)/{2*r+s}',f'({s}a+{r}c)/{r+s}',f'({r+s}a+{s}c)/{r+2*s}',f'({s}a+{r+s}c)/{r+s}'])
 # CRT remainder with a shifted desired remainder; all degrees preserved.
 R=x*x+v*x+k
 a=S.expand(R).subs(x,-1);rem=S.rem(R,x*x-x+1)
 p.mc('Polynomial remainder reconstruction',f'P(x)-ийг x+1-д хуваахад {a}, x²−x+1-д хуваахад {val(rem)} үлдэнэ. Үржвэр (x+1)(x²−x+1)-д хуваах үлдэгдлийг ол.',S.expand(R),f'R=A(x²−x+1)+({val(rem)}) гэж тавь. R(−1)={a}-ээс A=1.',distinct_from(S.expand(R),[S.expand(rem),S.expand(x*x-v*x+k),S.expand(x*x+v*x-k),S.expand(2*x*x+v*x+k),S.expand(x*x+(v+1)*x+k)]))
 C=v+3;t=-v-1;center=v+2;K=center+3
 p.multi('2.1','Parametric quadratic vertex extrema and translation',f'f(x)=x²−2tx+t²−t+{C}. Параметрийг t гэе.',[(f't={t} үеийн орой',(t,C-t)),(f't={t} үед [{t-2}; {t+1}] дээрх (хамгийн бага; хамгийн их) утга',(C-t,C-t+4)),('Ox тэнхлэгийг шүргэх t',C),(f'Графикийг 3 нэгж зүүн, 1 нэгж дээш зөөхөд y=(x−{center})²−1 болох t',K)],f'f(x)=(x−t)²+{C}−t. Тэнхлэг шүргэхэд {C}−t=0, t={C}. Сүүлийн нөхцөлд шинэ оройн x=t−3={center} тул t={K}.')
 scale=v+1;L=9*scale
 p.multi('2.2','Box volume optimization',f'Тэгш өнцөгт хайрцгийн 12 ирмэгийн уртын нийлбэр {4*L}. Урт нь өргөнөөс хоёр дахин их. Өргөн x.', [('Урт+өргөн+өндөр',L),('Эзлэхүүний функц',f'{2*L}x²−6x³'),('x-ийн муж',*interval(0,S.Rational(L,3))),('Эзлэхүүн хамгийн их байх x',2*scale),('Хамгийн их эзлэхүүн',24*scale**3)],f'Өндөр {L}−3x. V=2x²({L}−3x)={2*L}x²−6x³. V′={4*L}x−18x²; x={2*scale}, V={24*scale**3}. Хилийн эзлэхүүн 0.')
 scale=v+1
 p.multi('2.3','Triangular pyramid dihedral angle',f'Пирамидын суурь {5*scale},{12*scale},{13*scale} талтай гурвалжин. Хажуу талс бүр суурьтай 60° өнцөг үүсгэнэ.', [('Суурийн талбай',30*scale**2),('Багтсан тойргийн радиус',2*scale),('Бүтэн гадаргуугийн талбай',90*scale**2),('Эзлэхүүн',f'{20*scale**3}√3')],f'Суурь тэгш өнцөгт, S={30*scale**2}; r=S/p={30*scale**2}/{15*scale}={2*scale} (p хагас периметр). Өндөр r·tan60°={2*scale}√3. Хажуу талбай S/cos60°=2S, нийт {90*scale**2}; эзлэхүүн Sh/3={20*scale**3}√3.')
 left=[1,2,4,5,4][v-1];step=v+1;prob=F(left,6);ps=[F(math.comb(3,j))*prob**j*(1-prob)**(3-j) for j in range(4)];j=max(range(4),key=lambda j:ps[j])
 p.multi('2.4','Biased random walk',f'Цэг O-оос эхэлнэ. Шударга шооны {left} буюу түүнээс бага нүд буувал зүүн {step} нэгж, бусад үед баруун {step} нэгж шилжинэ.', [('Нэг алхмын дараа зүүн талд байх магадлал',prob),('Хоёр алхмын дараа O-д ирэх магадлал',2*prob*(1-prob)),('Гурван алхмын дараах байрлалын тоо',4),('Хамгийн магадлалтай эцсийн координат',(3-2*j)*step),('Тэр байрлалын магадлал',ps[j])],f'Зүүн алхмын тоо J нь Bin(3; {val(prob)}), P(J=0..3)={", ".join(val(q) for q in ps)}. Байрлал (3−2J)·{step}; хамгийн магадлалтай нь J={j}, байрлал {mval((3-2*j)*step)}.')
 p.save()

if __name__=='__main__':
 for v in range(1,6):make(v)
