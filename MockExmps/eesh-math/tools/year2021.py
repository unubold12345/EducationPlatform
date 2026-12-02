from common import *
from itertools import combinations

def make(v):
    p=Paper(2021,v);k=v+2
    p.mc('Rounding',f'{k+4}.7 тоог бүхлээр тоймло.',k+5,'Аравны орны 7≥5 тул дээш тоймлоно.')
    n=51300+100*k
    p.mc('Scientific notation',f'{n} тоог стандарт хэлбэрт бич.',f'{n/10000}×10^4',f'Стандарт хэлбэрийн үржигдэхүүн 1≤{n/10000}<10.',[f'{n/1000}×10^3',f'{n/100}×10^2',f'{n/100000}×10^5',f'{n/10000}×10^3'])
    p.mc('Repeating decimal',f'0.{v}({k}) үет бутархайг энгийн бутархай болго.',F(9*v+k,90),'Үегүй эхний цифрийн 9 дахин дээр үет цифрийг нэмж 90-д хуваана.')
    p.mc('Complement probability',f'P(A)={F(k,10)}. Эсрэг үзэгдлийн магадлалыг ол.',1-F(k,10),'P(Aᶜ)=1−P(A).')
    p.mc('Radical notation',f'{k}^(2/3)-ыг язгуур хэлбэрээр бич.',f'∛{k*k}',f'{k}^(2/3)=∛({k}²)=∛{k*k}.',[f'√{k}',f'∛{k}',f'√{k*k*k}',f'∛{k*k*k}'])
    p.mc('Linear function parameter',f'f(x)={k}x+a график M(−1,{k+1}) цэгийг дайрна. a-г ол.',2*k+1,f'{k+1}=−{k}+a тул a={2*k+1}.')
    p.mc('Point distance',f'M(−{k}, {k}√2)-ээс координатын эх хүртэлх зайг ол.',f'{k}√3',f'Зай=√({k*k}+{2*k*k})=√{3*k*k}={k}√3.',[f'{k}√2',f'{2*k}',f'{k}√5',f'{3*k}'])
    p.mc('Matrix dimensions',f'A нь 2×2, B нь 2×1 хэмжээтэй. Аль үйлдэл тодорхойлогдох вэ?','A·B','A-ийн баганын тоо B-ийн мөрийн тоотой 2=2 тэнцэнэ.',['B−A','B·A','A+B','B²'])
    p.mc('Quadrant cosine',f'sin α={k}/{k+1}, 90°<α<180°. cos α-г ол.',simplest(-S.sqrt(2*k+1)/(k+1)),f'cos²α=1−sin²α=1−{k*k}/{(k+1)**2}={val(S.Rational(2*k+1,(k+1)**2))}; II мөчид cos сөрөг тул cos α={simplest(-S.sqrt(2*k+1)/(k+1))}.',[simplest(S.sqrt(2*k+1)/(k+1)),f'−{k}/{k+1}',f'−1/{k+1}',simplest(S.sqrt(k*k+(k+1)**2)/(k+1))],points=1)
    p.mc('Derivative at point',f'f(x)={2*k}/√x. f′(4)-ийг ол.',F(-k,8),f'f′(x)=−{k}x^(−3/2); 4^(3/2)=8 тул f′(4)=−{val(F(k,8))}.',points=1)
    small=[F(110+3*v,100),F(135+v,100)]
    p.mc('Irrational comparison',f'2, {small[0]}, {small[1]}, π/2 тоонуудаас √2-оос бага бүх тоог сонго.',f'{small[0]}; {small[1]}','Эерэг тоонуудыг квадратлан 2-той харьцуул. π/2>1.5>√2.', [f'{small[0]}; π/2',str(small[1]),'π/2',f'{small[1]}; 2'])
    data=[40+k,42+k,44+k,57+k,59+k,69+k,69+k,73+k,99+k]
    p.mc('Interquartile range',f'Оноонууд {data}. Медианыг хоёр хагаст оруулахгүйгээр квартил хоорондын далайцыг ол.',28,f'Q1=({42+k}+{44+k})/2={43+k}; Q3=({69+k}+{73+k})/2={71+k}; далайц {71+k}−{43+k}=28.')
    p.mc('Absolute radicals',f'{k}<a<{k+3} үед √((a−{k})²)+√(a²−{2*(k+3)}a+{(k+3)**2})-г хялбарчил.',3,f'Эхний модуль a−{k}, хоёр дахь {k+3}−a; нийлбэр 3.')
    M=S.Matrix([[-k,-1],[k+1,1]]);inv=M.inv()
    p.mc('Inverse matrix',f'M=[[-{k},−1],[{k+1},1]] матрицын урвууг ол.',f'[[1,1],[−{k+1},−{k}]]','det M=1; диагоналын гишүүдийг сольж бусдын тэмдгийг өөрчил.',[f'[[1,−1],[{k+1},−{k}]]',f'[[−{k},1],[−{k+1},1]]',f'[[{k},1],[−{k+1},−1]]',f'[[−1,−1],[{k+1},{k}]]'])
    p.mc('Exponential linear system',f'x−y=−{k}, 2^(x+{k})=4^y системээс x+y-г ол.',-k,f'Ижил суурьт шилжүүлбэл x+{k}=2y; эхний тэгшитгэлээс x=y−{k}. y=0,x=−{k}.')
    p.mc('Quadratic range',f'y=(x−{k})²−1, {k-1}≤x≤{k+2}. Утгын мужийг ол.','[−1; 3]',f'Орой x={k} мужид орно; төгсгөлүүдийн утга 0,3.', ['[0; 3]','[−1; 0]','[−1; +∞)','[2; 3]'])
    poly=2*x**3+x**2+k*x-3
    p.mc('Remainder theorem',f'2x³+x²+{k}x−3-ыг x+1-д хуваахад үлдэгдэл хэд вэ?',-k-4,f'Үлдэгдэл P(−1)=−2+1−{k}−3=−{k+4}.')
    p.mc('Set cardinality',f'|A|={k+5}, |A∩B|={k}, |A∪B|={2*k+8}. |B|-г ол.',2*k+3,'|B|=|A∪B|−|A|+|A∩B|.')
    p.mc('Stars and bars',f'x+y+z={k+5} тэгшитгэл эерэг бүхэл тоон хэдэн шийдтэй вэ?',math.comb(k+4,2),'Эерэг шийдийн тоо C(N−1,2).')
    p.mc('Cone net angle',f'Конусын байгуулагч {3*k}, радиус {2*k}. Дэлгээсний секторын төв өнцгийг ол.','240°',f'Суурийн тойргийн урт 2π·{2*k} тул θ=360·{2*k}/{3*k}=240°.', ['120°','180°','270°','540°'])
    poly=S.expand((x+1)*(x-k)*(x-k-2));ans=poly
    p.mc('Polynomial roots',f'−1, {k}, {k+2} язгууруудтай нэгж ахлах коэффициенттой куб олон гишүүнтийг ол.',ans,f'(x+1)(x−{k})(x−{k+2})-г үржүүл.',[S.expand((x-1)*(x-k)*(x-k-2)),S.expand((x+1)*(x+k)*(x+k+2)),S.expand((x+1)*(x+k)*(x-k-2)),S.expand((x+1)*(x-k)*(x+k+2))])
    # Translate official piecewise-linear equation.
    p.mc('Sum of absolute values',f'|2(x−{k})+1|+|x−{k}−3|=5 тэгшитгэлийн шийдүүдийг ол.',f'{{{k-1}; {k+1}}}',f'u=x−{k}. u<−1/2 үед 2−3u=5→u=−1; −1/2≤u<3 үед u+4=5→u=1.',[f'{{{k-1}; {F(3*k+7,3)}}}',f'{{{k+1}}}',f'{{{k-1}}}',f'{{{k+1}; {F(3*k+7,3)}}}'])
    p.mc('Differential equation initial value',f'dy/dx=2x−{k}, муруй P(−1,2)-ийг дайрна. y-г ол.',f'x²−{k}x{signed(1-k)}',f'y=x²−{k}x+C; 2=1+{k}+C тул C=−{k-1}.',[f'x²+{k}x{signed(1-k)}',f'2x²−{k}x{signed(1-k)}',f'x²−{k}x{signed(k+1)}',f'x²−{k}x{signed(-k-1)}'])
    p.mc('Normal line',f'f(x)=x²−{2*k}x+{k*k-1}. x={k-1} дээрх нормалын тэгшитгэлийг ол.',f'y=(x−{k-1})/2','Шүргэгчийн налалт −2, нормалынх 1/2; цэг дээр y=0.',[f'y=2(x−{k-1})',f'y=−(x−{k-1})/2',f'y=(x+{k-1})/2',f'y=−2(x−{k-1})'])
    p.mc('Vector internal division',f'AC:CB={k}:1, OA=a, OB=b. OC-г a,b-ээр илэрхийл.',f'(a+{k}b)/{k+1}',f'C=A+{k}(B−A)/{k+1}.',[f'({k}a+b)/{k+1}',f'(a−{k}b)/{k+1}',f'(b−{k}a)/{k+1}',f'(a+b)/{k+1}'])
    n=10+k
    p.mc('Mean and translated sum',f'n өгөгдлийн дундаж {10+F(k,2)}, Σ(x−10)={F(n*k,2)}. n-г ол.',n,'Σ(x−10)=n(дундаж−10).')
    # Same cancellation structure after translating x.
    u=x-k;expr=(2/(u-2)+(u*u-6*u)/(u*u-4))/( (2*u-4)/(u*u-u-6))
    ans=f'(x−{k+3})/2'
    xs=S.Symbol('x');half=lambda c:'x/2' if c==0 else f'({shifted(c)})/2';u=xs-k
    p.mc('Rational expression cancellation',f'(2/(x−{k+2})+({val(S.expand(u**2-6*u))})/({val(S.expand(u**2-4))})) ÷ (({val(S.expand(2*u-4))})/({val(S.expand(u**2-u-6))}))-г хялбарчил. Илэрхийлэл тодорхойлогдох x-үүдийг авч үз.',ans,f'u=x−{k} гэвэл илэрхийлэл (2/(u−2)+(u²−6u)/(u²−4)) ÷ ((2u−4)/(u²−u−6)) болно. Эхний хаалт (u−2)/(u+2), хуваагч 2(u−2)/((u−3)(u+2)) тул хариу (u−3)/2={ans}.',[half(k-3),half(k+2),half(k-2),half(k)],points=3)
    mass=20*k;add=5*k;percent=10+v
    p.mc('Mixture percentage points',f'{mass} кг хайлшид {add} кг төмөр нэмэхэд зэсийн эзлэх хувь {percent} хувийн нэгжээр буурав. Анх хэдэн кг зэс байсан бэ?',F(percent*mass*(mass+add),100*add),f'Зэс c гэвэл c/{mass}−c/{mass+add}={percent}/100; c={percent}·{mass}·{mass+add}/(100·{add})={val(F(percent*mass*(mass+add),100*add))}.',points=3)
    A=[(k,1),(k+3,1),(k+3,3)];B=[(-y,x) for x,y in A]
    p.mc('Coordinate transformation matrix',f'Гурвалжны оройнууд {A}, дүрсийн оройнууд харгалзан {B}. Хувиргалтын матрицыг ол.','[[0,−1],[1,0]]','Харгалзах цэгүүд (x,y)→(−y,x) дүрэмтэй.', ['[[1,0],[0,1]]','[[0,1],[1,0]]','[[−1,0],[0,1]]','[[0,1],[−1,0]]'],figure={'kind':'coordinate_polygons','source':A,'image':B})
    a=3*(k+3)+2;N=k+4
    p.mc('Maximum arithmetic sum',f'Арифметик прогрессийн a₁={a}, d=−3. Эхний n гишүүний нийлбэрийн хамгийн их утгыг ол.',N*(2*a-3*(N-1))//2,f'Эерэг гишүүдийг нэмэхэд нийлбэр өсөж, сөрөг гишүүнээс эхлэн буурна. Сүүлийн эерэг гишүүний индекс n={k+4}.')
    # b-a=(3,4,3+2p), c=(p-1,2,q); proportionality factor 2.
    p.mc('Parallel vectors parameters',f'a=({k},p,−2p), b=({k+3},p+4,3), c=(p−1,2,q). b−a нь c-тэй параллель бол (p,q)-г ол.',(F(5,2),4),'Хоёр дахь координатаас b−a=2c. 3=2(p−1)→p=5/2; 3+2p=2q→q=4.',[(1,F(-8,5)),(F(5,2),16),(7,F(-17,2)),(4,11)])
    p.mc('Absolute value integral',f'∫[{k-1}→{k+2}] |x−{k}| dx-г ол.',F(5,2),f'Тэмдэг солигдох x={k} дээр салга: 1²/2+2²/2=5/2.')
    p.mc('Right triangle circumradius perimeter',f'Тэгш өнцөгт гурвалжныг багтаасан тойргийн радиус {k}, периметр {2*k}+{k}√6. Талбайг ол.',F(k*k,2),f'Гипотенуз {2*k}, катетуудын нийлбэр {k}√6. Катетуудыг a,b гэвэл 2ab=(a+b)²−(a²+b²)={6*k*k}−{4*k*k}={2*k*k}; S=ab/2={val(F(k*k,2))}.')
    p.mc('Cube volume cut',f'Нэгж кубын оройг A(0,0,0),B(1,0,0),C(1,1,0),D(0,1,0) гэж, дээд оройнуудыг ₁ гэж тэмдэглэ. A₁N:NB₁=D₁M:MC₁=1:{k}. NMBC хавтгайгаар тасалсан B B₁ N C C₁ M призм ба үлдсэн биетийн эзлэхүүний харьцааг ол.',f'{k}:{k+2}',f'Урд огтлолын B B₁ N гурвалжны талбай {val(F(k,2*(k+1)))}, нийт огтлол 1. Харьцаа {k}:{k+2}.',[f'1:{k}',f'1:{2*k+1}',f'{k+1}:{k+2}',f'{k}:{k+1}'])
    # Reflect a translated point in a translated 3:1 line.
    P=S.Matrix([k+2,1]);a=3;b=-1;c=k-2;d=(a*P[0]+b*P[1]+c)/10;out=P-2*d*S.Matrix([a,b])
    mn=lambda t:val(t).replace('-','−');par=lambda t:f'({mn(t)})' if ('/' in mn(t) or '−' in mn(t)) else mn(t)
    p.mc('Reflection in oblique line',f'({k+2},1) цэгийг y=3x+{k-2} шулууны хувьд тэгш хэмээр хувирга. Дүрс цэгийг ол.',tuple(out),f'3x−y+{k-2}=0. d=(3·{k+2}−1+{k-2})/10={val(d)}; дүрс=({k+2}−6·{par(d)}, 1+2·{par(d)})=({mn(out[0])}; {mn(out[1])}).',[tuple(out+S.Matrix(t)) for t in [(1,0),(0,1),(-1,0),(0,-1)]])
    p.mc('Positive quadratic for all real x',f'x²−2ax+a+{k*(k+1)}>0 бүх бодит x-д биелэх a мужийг ол.',f'(−{k}; {k+1})',f'Хамгийн бага утга a+{k*(k+1)}−a²>0 ⇔ (a+{k})(a−{k+1})<0.',[f'[−{k}; {k+1}]',f'(−∞; −{k}) ∪ ({k+1}; +∞)',f'(−{k+1}; {k})','R'])
    p.multi('2.1','Cyclic quadrilateral radius and area',f'Тойрогт багтсан PQRS дөрвөн өнцөгтийн PQ={3*k}, QR={8*k}, RS={5*k}, ∠PQR=60°. Радиус ба талбайг ол.', [('PR',7*k),('Тойргийн радиус',simplest(7*k*S.sqrt(3)/3)),('PS',3*k),('Талбай',simplest(S.Rational(39*k*k,4)*S.sqrt(3)))],f'PR²={3*k}²+{8*k}²−{3*k}·{8*k}={49*k*k}, PR={7*k}. Радиус=PR/(2sin60°)={simplest(7*k*S.sqrt(3)/3)}. ∠PSR=120°; PS={3*k}. Талбай={simplest(S.Rational(39*k*k,4)*S.sqrt(3))}.')
    balls=[k,k+1,k+2,k,k+1];sums=[a+b for a,b in combinations(balls,2)]
    p.multi('2.2','Sampling without replacement distribution',f'Таван ялгаатай бөмбөлөг дээр {balls} тоонууд бичжээ. Хоёрыг зэрэг жигд сонгож, дугааруудын нийлбэрийг X гэв.', [(f'X={2*k+1} байх хосын тоо',sums.count(2*k+1)),(f'P(X={2*k+2})',F(sums.count(2*k+2),10)),('X-ийн ялгаатай боломжит утгууд (өсөх дарааллаар)',Values(sorted(set(sums)))),('E(X)',F(sum(sums),10))],'Тэнцүү магадлалтай C(5,2)=10 хосыг жагсаана. Нийлбэрийн давтамжийг 10-д хувааж тархалт, дундажийг олно.')
    hi=S.Rational(v+3);lo=S.Rational(2*v-3,2)
    p.multi('2.3','Cubic stationary points',f'f(x)=x³/3−(5/2)x²+4x+{S.Rational(7,6)+v} функцийг шинжил.', [('Уламжлал','(x−1)(x−4)',{'accept':['x²−5x+4','(x−4)(x−1)']}),('Сэжигтэй цэгүүдийн x',Values((1,4))),('Экстремум утгууд (максимум; минимум)',(hi,lo)),('Буурах завсар',*interval(1,4)),('f(x)=c гурван ялгаатай бодит шийдтэй байх c',*interval(lo,hi,'c'))],'Уламжлалын тэмдэг +,−,+. x=1 максимум, x=4 минимум. Хэвтээ шулуун экстремум утгуудын хооронд л гурван огтлолцолтой.')
    # Translate the original Möbius graph diagonally; remains increasing/decreasing and two fixed points.
    f=(2*(x-k)-4)/(x-k-3)+k
    p.multi('2.4','Rational inverse and fixed points',f'f(x)=({2+k}x−{k*k+5*k+4})/(x−{k+3}) функцийг авч үз.', [('Тодорхойлогдохгүй x',k+3),(f'f({k+5})',k+3),('f⁻¹(x)',f'({k+3}x−{k*k+5*k+4})/(x−{k+2})'),('Утгын мужаас хасагдах утга',k+2),('f ба f⁻¹ графикуудын огтлолцлын x утгууд',Values((k+1,k+4)))],f'u=x−{k}, v=y−{k} гэвэл v=(2u−4)/(u−3). Урвууг v-ээс u-г бодож олно. Тогтмол цэгүүд u=1,4 тул x={k+1}, {k+4}; f(f(x))=x-ийн бусад шийд байхгүй.')
    p.save()

if __name__=='__main__':
    for v in range(1,6):make(v)
