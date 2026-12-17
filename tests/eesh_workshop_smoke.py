"""Workshop → ЭЕШ: the tab and its five subject tiles, a subject page (format by year, topic points by year, recurring
topics), «Дасгал» opening the drill page (/labs/eesh/<subject>/drill), the topic drill for a free account (free paper, by domain only) and an ЭЕШ plan (ten questions across years,
checked by the practice API, not repeated once checked, then shown as a weak topic), API guards, the open-sitting block
and the phone layout. 2026-11-20 pages: the subject page's Workshop grid, whole Part II and English text tasks, figure and
year-by-year drills, the pacing trainer, the score planner, formula sheets and the subject tools (vocabulary save included). Real pages, real server code, real database; simulated payment; no AI call.
"""
import os,re
from urllib.parse import quote
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright,expect
import smoke_context  # noqa: F401  New contexts start with the add-word tip set aside.
ROOT=Path(__file__).resolve().parents[1];ART=ROOT/'artifacts';ART.mkdir(exist_ok=True)
BASE=os.environ.get('TEST_BASE_URL','http://localhost:3001').rstrip('/');ORIGIN={'Origin':BASE}
DRILL=BASE+'/api/labs/eesh-drill';TASK=BASE+'/api/labs/eesh-task'
KEYS={'answers','answer','answerDisplay','explanation','answerValue'}
SUBJECTS=['math','physics','chemistry','biology','english']

def signup(context,name):
 r=context.request.post(BASE+'/api/auth/sign-up/email',headers=ORIGIN,data={'name':name,'email':'qa-exam-eesh-'+uuid4().hex[:12]+'@example.invalid','password':'Local-Test-'+uuid4().hex});assert r.ok,r.status
def subscribe(context,program):
 order=context.request.post(BASE+'/api/subscriptions/orders',headers=ORIGIN,data={'program':program}).json()
 assert context.request.post(BASE+'/api/subscriptions/orders/'+order['id']+'/confirm',headers=ORIGIN,data={'decision':'success'}).ok
def no_keys(body):
 for item in body['items']:
  assert not {'answers','answer','answerDisplay','explanation','answerValue'}&set(item),item.keys()
def fits(page):
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1'),page.url
def answer_all(page):
 items=page.locator('#drill li[aria-labelledby^="drill-"]');expect(items).to_have_count(10)
 for i in range(10):
  item=items.nth(i);item.locator('.answer-option').first.click();item.get_by_role('button',name='Шалгах').click()
  expect(item).to_have_attribute('data-result',re.compile('correct|wrong'))
  expect(item.get_by_text(re.compile('^(Зөв|Буруу)$'))).to_be_visible()

def fold_table(page):
 # The format table, folded under «Бүтэц жилээр» on a subject's overview.
 return page.locator('details',has=page.locator('summary',has_text='Бүтэц жилээр')).locator('table')

with sync_playwright() as p:
 browser=p.chromium.launch();errors=[]
 # Guests never enter the Workspace (owner rule 2026-11-23): the tab and every subject page ask for sign-in and come
 # back to the same page where sign-in knows it; the APIs refuse the guest below.
 guest=browser.new_context(viewport={'width':1440,'height':950});gp=guest.new_page();gp.on('pageerror',lambda e:errors.append(str(e)))
 for path in ['/workspace/workshop?exam=eesh','/labs/eesh/math','/labs/eesh/math/drill?topic=logarithm','/labs/eesh/math/forecast','/labs/eesh/math/part2','/labs/eesh/math/pace',
   '/labs/eesh/math/formulas','/labs/eesh/math/plan','/labs/eesh/chemistry/tools','/labs/eesh/english/tools','/labs/eesh/english/grammar','/labs/eesh/history']:
  gp.goto(BASE+path);expect(gp).to_have_url(BASE+'/login?next='+quote(path,safe=''));assert gp.locator('.wsp-side').count()==0,path
 gp.close()
 # A free account reads the tab, the tiles and a subject page.
 reader=browser.new_context(viewport={'width':1440,'height':950});signup(reader,'ЭЕШ Workshop reader');gp=reader.new_page();gp.on('pageerror',lambda e:errors.append(str(e)))
 gp.goto(BASE+'/workspace/workshop?exam=eesh');tabs=gp.get_by_role('navigation',name='Шалгалт')
 expect(tabs.get_by_role('link',name='ЭЕШ')).to_have_attribute('aria-current','page')
 tiles=gp.locator('.workshop-tile');expect(tiles).to_have_count(5)
 for index,subject in enumerate(SUBJECTS):expect(tiles.nth(index)).to_have_attribute('href','/labs/eesh/'+subject)
 expect(tiles.first.locator('svg[role=img]')).to_be_visible()
 gp.screenshot(path=str(ART/'eesh-workshop-tab.png'),full_page=True)
 tiles.first.click();expect(gp).to_have_url(BASE+'/labs/eesh/math')
 # The overview (2026-11-21, the deck layout): hero with the drill and forecast links, the Workshop cards, the topics, the
 # points by year, and the format table folded under «Бүтэц жилээр».
 expect(gp.get_by_role('heading',level=1)).to_have_text('Математик')
 for name in ['Workshop','Хамгийн их давтагддаг даалгавар','Сэдвийн оноо жилээр']:expect(gp.get_by_role('heading',name=name,exact=True)).to_be_visible()
 expect(gp.get_by_role('region',name='Сэдвийн оноо жилээр').locator('tbody tr')).to_have_count(6)
 fold=fold_table(gp);expect(fold).to_be_hidden();gp.locator('summary',has_text='Бүтэц жилээр').click();expect(fold).to_be_visible()
 expect(fold).to_contain_text('2015–2026');expect(fold).to_contain_text('2020 оны mock байхгүй')
 expect(gp.get_by_role('link',name='Сэдвээр дасгал',exact=True)).to_have_attribute('href','/labs/eesh/math/drill')
 # «Дасгал» opens the drill page on that topic.
 gp.locator('a[aria-label$=": дасгал хийх"]').first.click();expect(gp).to_have_url(re.compile(r'/labs/eesh/math/drill\?topic=[a-z-]+$'))
 # An older ?topic= link on the subject page goes on to the drill page (a free account has no topic drill, so no topic title).
 gp.goto(BASE+'/labs/eesh/math?topic=logarithm');expect(gp).to_have_url(BASE+'/labs/eesh/math/drill?topic=logarithm');expect(gp.get_by_role('heading',level=1)).to_have_text('Сэдвээр дасгал')
 assert gp.goto(BASE+'/labs/eesh/history/drill').status==404
 # The 2027 forecast: linked from the subject page, open to every account, with the predicted make-up, chances and the backtest.
 gp.goto(BASE+'/labs/eesh/math');gp.get_by_role('link',name='2027 оны таамаг',exact=True).click();expect(gp).to_have_url(BASE+'/labs/eesh/math/forecast')
 expect(gp.get_by_role('heading',level=1)).to_have_text('2027 оны ЭЕШ: Математик хичээлд юу гарч болох вэ?')
 for name in ['Таамагласан бүтэц','Гарч болох сэдэв ба даалгавар','Даалгавар бүрээр','Чиглэлийн оноо','Хэр найдвартай вэ?']:expect(gp.get_by_role('heading',name=name,exact=True)).to_be_visible()
 makeup=gp.locator('section',has=gp.get_by_role('heading',name='Таамагласан бүтэц',exact=True))
 assert sum(int(n) for n in makeup.locator('li b').all_inner_texts())==40,'math make-up adds up to 36 + 4'
 expect(gp.get_by_role('heading',name=re.compile('^Бараг заавал гарна'))).to_be_visible()
 expect(gp.locator('a[aria-label$=": дасгал хийх"]').first).to_have_attribute('href',re.compile(r'^/labs/eesh/math/drill\?topic=[a-z-]+$'))
 expect(gp.locator('section',has=gp.get_by_role('heading',name='Хэр найдвартай вэ?')).locator('tbody tr')).to_have_count(3)
 # Physics follows each year's own paper (2026-11-20): chances and a backtest like the others; 2024 copies 2026 and is left out.
 gp.goto(BASE+'/labs/eesh/physics/forecast');reliable=gp.locator('section',has=gp.get_by_role('heading',name='Хэр найдвартай вэ?'));expect(reliable).to_contain_text('2024 оны хувилбар олдоогүй');expect(reliable.locator('tbody tr')).to_have_count(3)
 gp.goto(BASE+'/labs/eesh/biology/forecast');expect(gp.locator('section',has=gp.get_by_role('heading',name='Таамагласан бүтэц',exact=True))).to_contain_text('II хэсэг · 4 бүтээх даалгавар · чиглэлээр')
 assert gp.goto(BASE+'/labs/eesh/history/forecast').status==404
 gp.goto(BASE+'/labs/eesh/physics');expect(fold_table(gp)).to_contain_text('I хэсгийн оноо 80 → 76')
 gp.goto(BASE+'/labs/eesh/biology');expect(fold_table(gp)).to_contain_text('Сонгох асуулт 50 → 46')
 gp.goto(BASE+'/labs/eesh/english');expect(fold_table(gp)).to_contain_text('Хасагдсан: Сонсож ойлгох')
 assert gp.goto(BASE+'/labs/eesh/history').status==404
 assert guest.request.get(DRILL+'?subject=math&topic=logarithm').status==401
 # 2026-11-21 (owner request): no links to the other workshops on a workshop page. A subject's overview (its Workshop tile)
 # lists the subject's Workshop pages; every other page links back to that overview.
 def hub_links(subject,ids):
  gp.goto(BASE+'/labs/eesh/'+subject);links=gp.get_by_role('region',name='Workshop',exact=True).get_by_role('link')
  expect(links).to_have_count(len(ids))
  for i,page_id in enumerate(ids):expect(links.nth(i)).to_have_attribute('href',f'/labs/eesh/{subject}/{page_id}')
 hub_links('math',['part2','figures','years','pace','plan','formulas'])
 expect(gp.get_by_role('link',name='← Workshop · ЭЕШ')).to_have_attribute('href','/workspace/workshop?exam=eesh')
 expect(gp.get_by_role('complementary',name=re.compile('ЭЕШ workshop'))).to_have_count(0)
 gp.goto(BASE+'/labs/eesh/math/figures');expect(gp.get_by_role('link',name='← Математик · ЭЕШ')).to_have_attribute('href','/labs/eesh/math')
 expect(gp.get_by_role('navigation',name='Хичээл')).to_have_count(0)
 hub_links('english',['reading','grammar','years','pace','plan','tools'])
 # The English grammar handbook on the ЭЕШ page, in the deck layout: the topic path (filtered to ЭЕШ) beside the open topic.
 gp.goto(BASE+'/labs/eesh/english/grammar');expect(gp.get_by_role('heading',level=1)).to_have_text('Англи хэлний дүрэм')
 expect(gp.get_by_role('link',name='Англи хэл · ЭЕШ',exact=True)).to_have_attribute('href','/labs/eesh/english')
 tree=gp.get_by_role('navigation',name='Дүрмийн сэдвүүд')
 # Only the ЭЕШ topics, with no switch to another exam's grammar (owner 2026-12-04: "separate them").
 expect(tree.get_by_role('group',name='Шалгалтаар шүүх')).to_have_count(0);expect(tree.locator('a')).to_have_count(65)
 expect(tree.locator('a').first).to_have_attribute('href',re.compile(r'^/labs/eesh/english/grammar\?topic='))
 expect(gp.get_by_role('tab',name=re.compile('^Mock-ийн асуулт'))).to_be_visible()
 for path in ['/labs/eesh/math/tools','/labs/eesh/math/grammar','/labs/eesh/english/part2','/labs/eesh/english/figures','/labs/eesh/english/formulas','/labs/eesh/math/reading','/labs/eesh/history/part2']:assert gp.goto(BASE+path).status==404,path
 # The exam-question APIs refuse a guest.
 assert guest.request.get(TASK+'?subject=math&kind=part2&all=1').status==401
 # Formula sheet: open to every account, by topic, every formula typeset.
 gp.goto(BASE+'/labs/eesh/math/formulas');expect(gp.get_by_role('heading',level=1)).to_have_text('Томьёоны хуудас')
 assert gp.locator('section[id^="f-"]').count()>=25 and gp.locator('.katex').count()>=200;expect(gp.locator('.katex-error')).to_have_count(0)
 # Score planner for an account with no answers yet: the forecast's topics at 50%.
 gp.goto(BASE+'/labs/eesh/math/plan');expect(gp.locator('input[type=range]')).to_be_visible()
 assert gp.locator('ol li').count()>=10
 # The tools run in the browser on the site's own data.
 gp.goto(BASE+'/labs/eesh/chemistry/tools');bal=gp.get_by_role('region',name='Тэгшитгэл тэнцүүлэх')
 for formula,value in [('Fe','4'),('O2','3'),('Fe2O3','2')]:bal.get_by_label(formula+'-ийн коэффициент',exact=True).fill(value)
 bal.get_by_role('button',name='Шалгах').click();expect(bal.get_by_role('status')).to_contain_text('Зөв!')
 bal.get_by_role('button',name='C₃H₈ + O₂…').click();bal.get_by_role('button',name='Хариу харах').click();expect(bal).to_contain_text('C₃H₈ + 5O₂ → 3CO₂ + 4H₂O')
 expect(gp.get_by_role('region',name='Молийн масс')).to_contain_text(re.compile(r'249\.\d\d'))
 quiz=gp.get_by_role('region',name='Үелэх систем');quiz.locator('button:not([aria-pressed])').first.click();expect(quiz.get_by_role('status')).to_contain_text(re.compile(r'Зөв!|Буруу\.'))
 gp.goto(BASE+'/labs/eesh/physics/tools');units=gp.get_by_role('region',name='Нэгж хувиргах')
 units.get_by_label(re.compile('^Хариу')).fill('1');units.get_by_role('button',name='Шалгах').click();expect(units.get_by_role('status')).to_contain_text(re.compile(r'Зөв!|Буруу\.'))
 gp.goto(BASE+'/labs/eesh/biology/tools');pun=gp.get_by_role('region',name='Пеннетийн тор')
 expect(pun).to_contain_text('9 : 3 : 3 : 1');pun.get_by_role('button',name='Aa × Aa',exact=True).click();expect(pun).to_contain_text('3 : 1');expect(pun.locator('table tbody tr')).to_have_count(2)
 gp.goto(BASE+'/labs/eesh/english/tools');forms=gp.get_by_role('region',name='Үгийн хэлбэр')
 forms.get_by_label('Хариу',exact=True).fill('qqq');forms.get_by_role('button',name='Шалгах').click();expect(forms.get_by_role('status')).to_contain_text('Буруу.')
 phrases=gp.get_by_role('region',name='Phrasal verb ба хэлц үг');phrases.locator('button:not([aria-pressed])').first.click();expect(phrases.get_by_role('button',name='Дараах →')).to_be_visible()
 guest.close();reader.close()

 # Free account: no topic drill; a domain drill comes from the free paper and is checked by the practice API.
 free=browser.new_context(viewport={'width':1440,'height':950});signup(free,'ЭЕШ Workshop free')
 assert free.request.get(DRILL+'?subject=math&topic=logarithm').status==402
 for query in ['?subject=math','?subject=history&topic=logarithm','?subject=math&topic=nope','?subject=math&topic=logarithm&domain=Алгебр','?subject=english&topic=reading-mc']:
  assert free.request.get(DRILL+query).status==400,query
 body=free.request.get(DRILL+'?subject=math&domain=Алгебр').json();no_keys(body)
 assert body['freeOnly'] and body['items'] and all(item['slug']=='eesh-math-free' and item['year'] is None for item in body['items']),body
 fp=free.new_page();fp.on('pageerror',lambda e:errors.append(str(e)))
 # A topic the free account cannot drill: a plan notice, and the picker offers the areas it can drill.
 fp.goto(BASE+'/labs/eesh/math/drill?topic=logarithm');expect(fp.get_by_role('heading',level=1)).to_have_text('Сэдвээр дасгал')
 expect(fp.locator('p',has_text='«Логарифм» сэдвээр')).to_contain_text('ЭЕШ багц');select=fp.get_by_label('Сэдэв',exact=True)
 assert all(value.startswith('domain:') for value in select.locator('option').evaluate_all('o=>o.map(x=>x.value)'))
 expect(fp.locator('#drill')).to_contain_text('ЭЕШ багц')
 # The picker's choice gets its own address and loads there.
 with fp.expect_response(lambda r:'/api/labs/eesh-drill' in r.url):select.select_option('domain:Алгебр');fp.get_by_role('button',name='10 асуулт авах').click()
 expect(fp).to_have_url(re.compile(r'/labs/eesh/math/drill\?domain='));expect(fp.get_by_role('heading',level=1)).to_have_text('Алгебр')
 first=fp.locator('#drill li[aria-labelledby^="drill-"]').first;expect(first).to_contain_text('Үнэгүй туршилт')
 first.locator('.answer-option').first.click();first.get_by_role('button',name='Шалгах').click();expect(first).to_have_attribute('data-result',re.compile('correct|wrong'))
 fp.goto(BASE+'/labs/eesh/math');expect(fp.get_by_role('heading',name='Таны сул сэдэв')).to_be_visible()
 # Whole tasks and the new drill modes: the free paper only; the year-by-year page needs a plan.
 body=free.request.get(TASK+'?subject=math&kind=part2&all=1').json()
 assert body['freeOnly'] and body['task'] and body['task']['slug']=='eesh-math-free',body
 assert not KEYS&set().union(*[set(question) for question in body['task']['questions']])
 for query in ['?subject=math&kind=reading&all=1','?subject=english&kind=part2&all=1','?subject=math&kind=part2','?subject=math&kind=part2&all=1&skip=nope','?subject=math&kind=part2&topic=equilibrium']:assert free.request.get(TASK+query).status==400,query
 # mode=pace went with the old ten-question trainer (2026-11-24); Цагийн менежмент uses the shared pace API.
 for query in ['?subject=math&all=1','?subject=math&all=1&mode=years','?subject=math&domain=Алгебр&mode=years','?subject=math&topic=logarithm&mode=nope','?subject=math&all=1&mode=pace']:assert free.request.get(DRILL+query).status==400,query
 assert free.request.get(DRILL+'?subject=math&all=1&mode=figures').ok
 fp.goto(BASE+'/labs/eesh/math/years');expect(fp.get_by_text('Жилээр харьцуулахад бүх оны mock хэрэгтэй')).to_be_visible()
 free.close()

 # ЭЕШ plan: ten questions of one topic from different years; checked ones do not come back; the topic is then a weak-topic card.
 plan=browser.new_context(viewport={'width':1440,'height':950});signup(plan,'ЭЕШ Workshop plan');subscribe(plan,'entrance')
 # Grammar with the ЭЕШ plan (owner 2026-12-04): the ЭЕШ page lists the ЭЕШ topics only, all open. The IELTS, TOEFL, SAT and
 # unfiltered pages stay as locked as for a free account; a topic the ЭЕШ papers never use is not on the ЭЕШ page.
 gq=plan.new_page();LOCK='Дүрмийн тайлбар, жишээ, дасгал нь англи хэлний багцад багтана'
 gq.goto(BASE+'/labs/eesh/english/grammar?topic=present-perfect');expect(gq.get_by_role('heading',level=2,name='Present perfect',exact=False).or_(gq.locator('h2').first)).to_be_visible()
 assert gq.get_by_text(LOCK,exact=False).count()==0,'the ЭЕШ plan opens an ЭЕШ topic on the ЭЕШ page'
 gtree=gq.get_by_role('navigation',name='Дүрмийн сэдвүүд');expect(gtree.locator('a')).to_have_count(65);expect(gtree.get_by_text('түгжээтэй')).to_have_count(0)
 gq.goto(BASE+'/labs/eesh/english/grammar?topic=stative-verbs');expect(gtree.locator('a[href$="topic=stative-verbs"]')).to_have_count(0);assert gq.get_by_text(LOCK,exact=False).count()==0
 gq.goto(BASE+'/labs/grammar?exam=ielts');expect(gq.get_by_role('group',name='Шалгалтаар шүүх')).to_have_count(0);expect(gq.get_by_role('tab',name=re.compile('^Mock-ийн асуулт'))).to_have_count(0)
 for other in ['/labs/grammar?exam=ielts&topic=present-perfect','/labs/grammar?exam=toefl&topic=present-perfect','/labs/grammar?topic=present-perfect','/labs/sat-grammar?topic=sentence-boundaries']:
  gq.goto(BASE+other);expect(gq.get_by_text(LOCK,exact=False)).to_be_visible();assert 'ЭЕШ' not in gq.get_by_text(LOCK,exact=False).inner_text(),other
 gcheck=lambda topic,item:plan.request.post(BASE+'/api/labs/grammar-lessons',headers=ORIGIN,data={'book':'grammar','topic':topic,'item':item,'response':0})
 assert gcheck('present-perfect','t2').status in (200,400) and gcheck('stative-verbs','t5').status==403  # 400: the answer's shape, past the plan check
 gq.close()
 body=plan.request.get(DRILL+'?subject=chemistry&topic=equilibrium').json();no_keys(body)
 assert len(body['items'])==10 and body['open']==body['total']==18 and not body['freeOnly'],body
 assert len({item['year'] for item in body['items']})>=5 and len({(item['year'],item['label']) for item in body['items']})==10
 page=plan.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(BASE+'/labs/eesh/math')
 # Logarithm ranks below the top ten, in the «Бусад … сэдэв» block.
 page.locator('summary',has_text=re.compile(r'^Бусад \d+ сэдэв$')).click()
 with page.expect_response(lambda r:'/api/labs/eesh-drill' in r.url) as loaded:page.get_by_role('link',name='Логарифм: дасгал хийх').click()
 expect(page).to_have_url(re.compile(r'/labs/eesh/math/drill\?topic=logarithm$'));expect(page.get_by_role('heading',level=1)).to_have_text('Логарифм')
 expect(page.get_by_label('Сэдэв',exact=True)).to_have_value('topic:logarithm')
 answered={(item['slug'],item['id']) for item in loaded.value.json()['items']};assert len(answered)==10
 answer_all(page);expect(page.locator('#drill').get_by_text(re.compile(r'10/10 шалгасан'))).to_be_visible()
 expect(page.locator('#drill').get_by_role('button',name='Шинэ 10 асуулт').last).to_be_visible()
 page.screenshot(path=str(ART/'eesh-drill-1440.png'),full_page=True)
 # The ten answered questions are in their mocks' practice records and are not offered again.
 for slug,qid in answered:assert qid in plan.request.get(BASE+'/api/exam-practice/'+slug).json()['reveals']
 again=plan.request.get(DRILL+'?subject=math&topic=logarithm').json()
 assert again['items'] and not answered&{(item['slug'],item['id']) for item in again['items']}
 # Another topic from the picker gets its own address, heading and questions.
 with page.expect_response(lambda r:'/api/labs/eesh-drill' in r.url) as switched:
  page.get_by_label('Сэдэв',exact=True).select_option('topic:quadratic');page.locator('#drill').get_by_role('button',name='Шинэ 10 асуулт').first.click()
 assert switched.value.ok;expect(page).to_have_url(re.compile(r'/labs/eesh/math/drill\?topic=quadratic$'));expect(page.get_by_role('heading',level=1)).to_have_text('Квадрат тэгшитгэл, Виет')
 page.goto(BASE+'/labs/eesh/math');weak=page.locator('section',has=page.get_by_role('heading',name='Таны сул сэдэв'))
 expect(weak).to_contain_text('Логарифм');expect(weak).to_contain_text('/10 зөв')
 expect(weak.get_by_role('link',name='Дасгал').first).to_have_attribute('href',re.compile(r'^/labs/eesh/math/drill\?(topic|domain)='))
 page.screenshot(path=str(ART/'eesh-math-1440.png'),full_page=True)
 # Part II: one whole task with its sub-questions, checked by the practice API; «Дараагийн» moves to another task.
 page.goto(BASE+'/labs/eesh/physics/part2')
 with page.expect_response(lambda r:'/api/labs/eesh-task' in r.url) as got:page.get_by_role('button',name='Даалгавар авах').click()
 task=got.value.json()['task'];assert task and not KEYS&set().union(*[set(question) for question in task['questions']]),task
 card=page.locator('article[aria-labelledby="task-title"]');expect(card).to_contain_text('Даалгавар '+task['title'])
 n=len(task['questions']);card.get_by_role('button',name='Бүгдийг шалгах').click();expect(card.get_by_role('status').last).to_contain_text(f'{n}/{n} шалгасан')
 reveals=plan.request.get(BASE+'/api/exam-practice/'+task['slug']).json()['reveals'];assert all(question['id'] in reveals for question in task['questions'])
 page.screenshot(path=str(ART/'eesh-part2-1440.png'),full_page=True)
 with page.expect_response(lambda r:'/api/labs/eesh-task' in r.url) as nxt:card.get_by_role('button',name='Дараагийн даалгавар').click()
 other=nxt.value.json()['task'];assert other and (other['slug'],other['questions'][0]['id'])!=(task['slug'],task['questions'][0]['id'])
 # English texts come whole with tips: the passage when the task has one (some reading tasks are sentence completions or
 # short gapped contexts; the unit test checks every task's text against its paper).
 with page.expect_response(lambda r:'/api/labs/eesh-task' in r.url and 'subject=english' in r.url) as got:page.goto(BASE+'/labs/eesh/english/reading?domain='+quote('Уншиж ойлгох'))
 reading=got.value.json()['task'];assert reading and reading['domain']=='Уншиж ойлгох' and not KEYS&set().union(*[set(question) for question in reading['questions']]),reading
 card=page.locator('article[aria-labelledby="task-title"]');expect(card).to_contain_text(reading['title'])
 if reading.get('passage'):assert reading['passage']['text'];expect(card.get_by_role('region',name=reading['passage']['title'])).to_be_visible()
 elif reading.get('context'):expect(card.get_by_text(reading.get('contextTitle') or 'Өгөгдөл',exact=True)).to_be_visible()
 else:assert all(question['prompt'] for question in reading['questions']),reading
 # The tips sit in the side card, under the picker (the JLPT reading layout).
 expect(page.get_by_text('Энэ төрлийн даалгаврын зөвлөгөө',exact=True)).to_be_visible()
 # Figures only; one question per year, oldest first.
 page.goto(BASE+'/labs/eesh/physics/figures?all=1');items=page.locator('li[aria-labelledby^="drill-"]');expect(items).to_have_count(10)
 for i in range(10):assert items.nth(i).locator('figure, svg').count()>0,i
 page.goto(BASE+'/labs/eesh/math/years?topic=quadratic');items=page.locator('li[aria-labelledby^="drill-"]');expect(items.first).to_be_visible()
 years=[int(year) for year in items.locator('strong > span').all_inner_texts()];assert len(years)>=5 and years==sorted(set(years)),years
 # Цагийн менежмент: the shared trainer (2026-11-24) — a whole paper on its printed time, marked at the end. The run has
 # its own address, so the page's back link returns to the picker, not to the subject page.
 page.goto(BASE+'/labs/eesh/math/pace');expect(page.get_by_role('heading',level=1)).to_have_text('Цагийн менежмент')
 mock=page.locator('[data-pace-mock]:not([data-locked])').first;mock.locator('[data-pace-section]').first.click()
 page.locator('[data-pace-start]').click();expect(page.get_by_role('timer')).to_be_visible();expect(page).to_have_url(re.compile(r'/labs/eesh/math/pace\?mock=eesh-math-'))
 page.locator('.answer-option').first.click();page.once('dialog',lambda d:d.accept());page.locator('[data-pace-finish]').click()
 expect(page.locator('[data-pace-row]').first).to_be_visible()
 page.get_by_role('link',name='← Цагийн менежмент').click();expect(page).to_have_url(BASE+'/labs/eesh/math/pace');expect(page.locator('[data-pace-start]')).to_be_visible()
 # Score planner from this student's checked answers.
 page.goto(BASE+'/labs/eesh/math/plan');expect(page.get_by_text(re.compile(r'\d+ шалгасан хариултаас'))).to_be_visible()
 # A missed English word goes to the vocabulary bank in its own deck.
 page.goto(BASE+'/labs/eesh/english/tools');forms=page.get_by_role('region',name='Үгийн хэлбэр')
 forms.get_by_label('Хариу',exact=True).fill('qqq');forms.get_by_role('button',name='Шалгах').click()
 forms.get_by_role('button',name='Алдсан 1 үгээ үгийн санд хадгалах').click();expect(forms.get_by_role('status').last).to_contain_text('«ЭЕШ: үгийн хэлбэр» багцад нэмэгдлээ')

 # Phone width: no sideways scroll; the wide tables scroll inside their frame.
 page.set_viewport_size({'width':390,'height':900})
 # Drill pages are measured once their questions show: figures are up to 900 px wide and long topic names fill the picker.
 for path in ['/workspace/workshop?exam=eesh','/labs/eesh/english','/labs/eesh/math/drill?topic=logarithm','/labs/eesh/physics/drill?topic=heat','/labs/eesh/biology/drill','/labs/eesh/math/forecast','/labs/eesh/chemistry/forecast','/labs/eesh/biology/forecast',
              '/labs/eesh/physics/figures?all=1','/labs/eesh/chemistry/years?topic=equilibrium','/labs/eesh/math/part2?all=1','/labs/eesh/english/reading?all=1','/labs/eesh/math/plan','/labs/eesh/math/formulas','/labs/eesh/physics/formulas','/labs/eesh/chemistry/tools','/labs/eesh/biology/tools','/labs/eesh/english/tools']:
  page.goto(BASE+path)
  if '/drill?' in path or '/figures?' in path:expect(page.locator('li[aria-labelledby^="drill-"]')).to_have_count(10)
  if '/years?' in path:expect(page.locator('li[aria-labelledby^="drill-"]').first).to_be_visible()
  if '/part2?' in path or '/reading?' in path:expect(page.locator('article[aria-labelledby="task-title"]')).to_be_visible()
  if path.endswith('/biology/tools'):page.get_by_role('button',name='AaBbCc × AaBbCc').click()
  page.wait_for_timeout(300);fits(page)
 page.goto(BASE+'/labs/eesh/chemistry/tools');page.screenshot(path=str(ART/'eesh-tools-390.png'),full_page=True)
 page.goto(BASE+'/labs/eesh/english');page.screenshot(path=str(ART/'eesh-english-390.png'),full_page=True)

 # An open timed sitting leaves the Workshop open (owner 2026-12-15); only the paper being sat stays closed.
 attempt=plan.request.post(BASE+'/api/mock-attempts',headers=ORIGIN,data={'slug':'eesh-math-free'});assert attempt.ok,attempt.status
 during=plan.request.get(DRILL+'?subject=math&topic=logarithm');assert during.status==200 and len(during.json()['items'])==10,during.status
 for _ in range(3):
  during=plan.request.get(DRILL+'?subject=math&domain=Алгебр');assert during.status==200,during.status
  assert during.json()['items'] and all(item['slug']!='eesh-math-free' for item in during.json()['items']),'the paper being sat is left out of the drill'
 during=plan.request.get(TASK+'?subject=math&kind=part2&all=1');assert during.status==200 and during.json()['task']['slug']!='eesh-math-free',during.status
 sat=plan.request.get(BASE+'/api/exam-practice/eesh-math-free');assert sat.status==403 and 'хугацаатай өгч байна' in sat.json()['error'],sat.text()
 assert plan.request.get(BASE+'/api/exam-practice/eesh-math-2024-m1').status==200,'another paper stays open for practice'
 page.goto(BASE+'/labs/eesh/math/pace');expect(page.get_by_role('heading',name='Эхлээд шалгалтаа дуусгана уу')).to_have_count(0)
 plan.close();browser.close()
 assert not errors,errors
print('PASS: Workshop ЭЕШ tab (5 subject tiles), subject pages (hero, format changes folded, topic points by year, recurring topics), drill for a free account '
      '(free paper by domain, 402 for topics) and an ЭЕШ plan (10 across years, no keys, checked ones not repeated, weak-topic card), 400/401 guards, '
      'open during a timed sitting except the paper being sat, phone layout; 2026-11-20 pages: Workshop grid, Part II and English text tasks, figures, years, pacing, '
      'score planner, formula sheets (KaTeX), chemistry/physics/biology/English tools with vocabulary save')
