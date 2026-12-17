"""Workshop → SAT (owner request 2026-11-20; layout 2026-11-21: no other-workshop links, and the lesson books in the
JLPT/HSK/TOPIK deck layout): the tab with seven workshops and the Pro tile; a SAT page links back to the tab only; the R&W and
Math labs (since 2026-12-01 three practice tests as cards like the TOEFL labs, first module free, no topic path, a module full
width; then the mocks' modules with mock access); the lesson books
(hero, numbered topic path, the topic's tabs Дүрэм or Арга → Дасгал one question at a time like the exam screen, first topic
for everyone, the rest with the SAT plan, keys only from the check API); the English grammar handbook (filtered to SAT, each
group's first topic free, the rest with an English plan, the Mock tab on the mocks' own questions through their practice
mode); the time-management trainer (a whole module of a mock against its real time, shared with the other exams since
2026-11-24) and the score planner in the reading layout; Desmos beside the practice; API guards, the
open-sitting block and the phone layout. Real pages, real server code, real database; simulated payment; no AI call.
"""
import os,re
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright,expect
import smoke_context  # noqa: F401  New contexts start with the add-word tip set aside.
ROOT=Path(__file__).resolve().parents[1];ART=ROOT/'artifacts';ART.mkdir(exist_ok=True)
BASE=os.environ.get('TEST_BASE_URL','http://localhost:3001').rstrip('/');ORIGIN={'Origin':BASE}
LESSONS=BASE+'/api/labs/sat-lessons';PACE=BASE+'/api/labs/pace';GRAMMAR=BASE+'/api/labs/grammar-lessons'
KEYS={'answers','answer','answerDisplay','explanation','answerValue','why'}
WORKSHOPS=['rw','math','grammar','expression','desmos','pace','score']
# Time management is the trainer every exam shares since 2026-11-24; its old SAT address redirects there.
HREF=lambda w:'/labs/pace/sat' if w=='pace' else '/labs/sat-'+w
# One question of the lesson runner (the deck quiz: counter and dots on top, the check and its result in the footer).
ITEM='section[aria-labelledby^="lesson-q-"]'
LOCKED=re.compile(r'^,?\s*түгжээтэй$',re.I)  # a locked topic's screen-reader word (no «Багцад» since 2026-11-25, owner)
# A practice-test card of the R&W and Math labs: open ones link to their module, locked ones to the plans.
OPEN_CARD='[data-sat-test]';LOCKED_CARD='[data-sat-test-locked]'

def signup(context,name):
 r=context.request.post(BASE+'/api/auth/sign-up/email',headers=ORIGIN,data={'name':name,'email':'qa-exam-satws-'+uuid4().hex[:12]+'@example.invalid','password':'Local-Test-'+uuid4().hex});assert r.ok,r.status
def subscribe(context,program):
 order=context.request.post(BASE+'/api/subscriptions/orders',headers=ORIGIN,data={'program':program}).json()
 assert context.request.post(BASE+'/api/subscriptions/orders/'+order['id']+'/confirm',headers=ORIGIN,data={'decision':'success'}).ok
def check(context,book,topic,item,response,origin=ORIGIN):
 return context.request.post(LESSONS,headers=origin,data={'book':book,'topic':topic,'item':item,'response':response})
def grammar(context,topic,item,response,origin=ORIGIN):
 return context.request.post(GRAMMAR,headers=origin,data={'book':'grammar','topic':topic,'item':item,'response':response})
def fits(page):
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1'),page.url
def dots(page):
 return page.get_by_role('list',name='Асуултууд').get_by_role('button')
def practice(page):
 # A topic opens on its first tab (Дүрэм or Арга); the questions are on «Дасгал».
 page.get_by_role('tab',name=re.compile('^Дасгал')).click()
def test_cards(page,opened):
 # The R&W and Math labs since 2026-12-01 (owner: "just show sat's rw and math example tests like ielts and toefl, do not
 # make sidebar", then "remove those too"): nine module cards, no topic path, no question-type or skill sets.
 expect(page.get_by_role('heading',level=2,name='Дасгал тестүүд')).to_be_visible()
 expect(page.locator(OPEN_CARD)).to_have_count(opened);expect(page.locator(LOCKED_CARD)).to_have_count(9-opened)
 expect(page.locator(OPEN_CARD).first).to_have_attribute('data-sat-test','t1-m1')
 if opened<9:expect(page.locator(LOCKED_CARD).first).to_have_attribute('href','/workspace/plans?exam=sat')
 no_path(page);html=page.content();assert 'Асуултын төрлөөр' not in html and 'Ур чадвараар' not in html,page.url
def no_path(page):
 # A lab module shows its questions full width: no topic path and no rules tab.
 expect(page.get_by_role('navigation',name='Сэдвүүд')).to_have_count(0);expect(page.get_by_role('tablist',name='Сэдвийн хэсэг')).to_have_count(0)
def run_pace(page,slug,section,count):
 # Workshop → Цагийн менежмент: a mock's module, whole and in order, against the module's real time; marked at the end.
 page.locator(f'[data-pace-mock="{slug}"] [data-pace-section="{section}"]').click()
 page.locator('[data-pace-start]').click()
 expect(page.get_by_role('timer')).to_be_visible()
 for i in range(count):
  expect(page.get_by_text(re.compile(rf'· {i+1}/{count}$'))).to_be_visible()
  options=page.locator('.answer-option')
  if options.count():options.first.click()
  else:page.locator('#pace-short').fill('1')
  if i<count-1:page.get_by_role('button',name='Дараах →').click()
 page.locator('[data-pace-finish]').click()
 rows=page.locator('[data-pace-row]');expect(rows).to_have_count(count)
 return [rows.nth(i).locator('td').nth(3).inner_text() for i in range(count)]

with sync_playwright() as p:
 browser=p.chromium.launch();errors=[]
 # Guests never enter the Workspace (owner rule 2026-11-23): the tab and every SAT page ask for sign-in; the APIs
 # refuse the guest below.
 guest=browser.new_context(viewport={'width':1440,'height':950});gp=guest.new_page();gp.on('pageerror',lambda e:errors.append(str(e)))
 for path,back in [('/workspace/workshop?exam=sat','%2Fworkspace%2Fworkshop%3Fexam%3Dsat'),('/labs/sat-expression?topic=contrast','%2Flabs%2Fsat-expression%3Ftopic%3Dcontrast'),
   ('/labs/sat-grammar?topic=subject-verb-agreement','%2Flabs%2Fsat-grammar%3Ftopic%3Dsubject-verb-agreement')]+[('/labs/sat-'+w,'%2Flabs%2Fsat-'+w) for w in WORKSHOPS]:
  gp.goto(BASE+path);expect(gp).to_have_url(BASE+'/login?next='+back);assert gp.locator('.wsp-side').count()==0,path
 gp.close()
 # A free account reads the tab and tiles; a SAT page links back to the tab, not to the other workshops.
 reader=browser.new_context(viewport={'width':1440,'height':950});signup(reader,'SAT Workshop Reader');gp=reader.new_page();gp.on('pageerror',lambda e:errors.append(str(e)))
 gp.goto(BASE+'/workspace/workshop?exam=sat');tabs=gp.get_by_role('navigation',name='Шалгалт')
 expect(tabs.get_by_role('link',name='SAT')).to_have_attribute('aria-current','page')
 tiles=gp.locator('.workshop-tile');expect(tiles).to_have_count(10)
 for index,workshop in enumerate(WORKSHOPS):expect(tiles.nth(index)).to_have_attribute('href',HREF(workshop))
 # Then the English word decks (Академик үгс, 2026-11-28) and the Pro book library (Workshop → Номын сан, 2026-11-23), both
 # shared with the IELTS and TOEFL tabs.
 expect(tiles.nth(7)).to_have_attribute('href','/labs/english-words?exam=sat');expect(tiles.nth(7)).to_contain_text('Академик үгс')
 expect(tiles.nth(8)).to_have_attribute('href','/labs/library');expect(tiles.nth(8)).to_contain_text('Номын сан')
 # Ахиц ба таамаг moved from the Workspace rail into the IELTS, TOEFL and SAT tabs (2026-11-23); in the SAT tab it also
 # replaces the Pro skill drill's tile, which opens from that page.
 expect(tiles.nth(9)).to_have_attribute('href','/labs/progress?exam=sat');expect(tiles.nth(9)).to_contain_text('Ахиц ба таамаг')
 # No badge on a tile (owner 2026-11-26): the plan is named on the progress page, not on the tile.
 expect(gp.locator('.workshop-tile :is(.wsp-tag, .text-link)')).to_have_count(0)
 expect(gp.locator('.workshop-tile[href="/labs/progress/drill"]')).to_have_count(0)
 expect(gp.get_by_role('navigation',name='Workspace цэс').get_by_role('link',name='Ахиц ба таамаг')).to_have_count(0)
 expect(tiles.first.locator('svg[role=img]')).to_be_visible()
 gp.screenshot(path=str(ART/'sat-workshop-tab.png'),full_page=True)
 # Lessons: the rules, then one question at a time; options shown, keys and explanations only from the check API.
 gp.goto(BASE+'/labs/sat-expression');expect(gp.get_by_role('heading',level=1)).to_have_text('Шилжилт ба тэмдэглэл')
 expect(gp.locator('a[href="/workspace/workshop?exam=sat"]')).to_have_text('Workshop')
 for workshop in WORKSHOPS:
  if workshop!='expression':expect(gp.locator(f'a[href="{HREF(workshop)}"]')).to_have_count(0)
 expect(gp.get_by_role('heading',name='Шилжих үг: эсрэгцэл ба нэмэлт')).to_be_visible()
 expect(gp.get_by_role('tablist',name='Сэдвийн хэсэг').get_by_role('tab')).to_have_count(2)
 expect(gp.get_by_role('tab',name='Дүрэм')).to_have_attribute('aria-selected','true')
 gp.get_by_role('button',name='Дасгал хийх →').click();expect(gp.get_by_role('tab',name=re.compile('^Дасгал'))).to_have_attribute('aria-selected','true')
 expect(dots(gp)).to_have_count(6);item=gp.locator(ITEM);expect(item).to_have_count(1)
 html=gp.content();assert 'Nevertheless,' in html and 'Шүүмжлэгчид муу гэж үзсэн' not in html
 dots(gp).nth(1).click();expect(dots(gp).nth(1)).to_have_attribute('aria-current','step');expect(gp.locator(ITEM).get_by_text('2 / 6',exact=True)).to_be_visible()
 gp.goto(BASE+'/labs/sat-expression?topic=cause');expect(gp.get_by_role('heading',name='Шилжих үг: шалтгаан, жишээ, дараалал')).to_be_visible()
 expect(dots(gp)).to_have_count(0)
 assert "The river's water level dropped sharply" not in gp.content()
 assert check(guest,'expression','contrast','t1','Nevertheless,').status==401
 assert guest.request.get(PACE+'?exam=sat&slug=sat-free&section=sat-rw-1').status==401
 # The grammar handbook on the SAT page, in the deck layout: the topic path (filtered to SAT) beside the open topic and its tabs.
 gp.goto(BASE+'/labs/sat-grammar');expect(gp.get_by_role('heading',level=1)).to_have_text('Англи хэлний дүрэм')
 tree=gp.get_by_role('navigation',name='Дүрмийн сэдвүүд')
 # Only the SAT topics, with no switch to another exam's grammar (owner 2026-12-04: "separate them"). Eleven since Mocks 10–12 added possessive nouns.
 expect(tree.get_by_role('group',name='Шалгалтаар шүүх')).to_have_count(0);expect(tree.locator('a')).to_have_count(11)
 expect(tree.locator('a[aria-current="page"]')).to_be_visible();expect(tree.get_by_text(LOCKED).first).to_be_attached()
 expect(gp.get_by_role('tablist',name='Сэдвийн хэсэг').get_by_role('tab')).to_have_count(3)
 expect(gp.get_by_role('tab',name=re.compile('^Дасгал'))).to_be_visible();expect(gp.get_by_role('tab',name=re.compile('^Mock-ийн асуулт'))).to_be_visible()
 gp.goto(BASE+'/labs/sat-grammar?topic=subject-verb-agreement');expect(gp.get_by_role('heading',level=2,name='Өгүүлэгдэхүүн ба үйл үгийн нийлэмж')).to_be_visible()
 expect(gp.get_by_text(re.compile(r'mock-д \d+ асуулт')).first).to_be_visible()
 gp.get_by_role('tab',name=re.compile('^Дасгал')).click()
 assert 'Тиймээс ганц тооны is' not in gp.content()  # the explanation stays on the server (the passage itself says «of letters written»)
 gp.goto(BASE+'/labs/sat-grammar?topic=sentence-boundaries');expect(gp.get_by_text('Дүрмийн тайлбар, жишээ, дасгал нь англи хэлний багцад багтана',exact=False)).to_be_visible()
 assert 'Хоосон зайны хоёр тал хоёулаа бүрэн өгүүлбэр' not in gp.content()
 assert grammar(guest,'subject-verb-agreement','a1','is').status==401
 # The score planner is open: 1400 split evenly is 700 a section, with the Module 1 cut of these mocks.
 gp.goto(BASE+'/labs/sat-score');gp.locator('input[type=range]').fill('1400');expect(gp.locator('output')).to_have_text('1400')
 cards=gp.locator('h3:text-is("Reading & Writing"), h3:text-is("Math")');expect(cards).to_have_count(2)
 expect(gp.get_by_text('Module 1-д 18/27',exact=True)).to_be_visible();expect(gp.get_by_text('Module 1-д 15/22',exact=True)).to_be_visible()
 expect(gp.get_by_text('700',exact=True)).to_have_count(2)
 gp.get_by_role('button',name='Math давуу').click();expect(gp.get_by_text('660',exact=True)).to_have_count(1);expect(gp.get_by_text('740',exact=True)).to_have_count(1)
 gp.screenshot(path=str(ART/'sat-workshop-score.png'),full_page=True)
 # The labs (2026-12-01, like the TOEFL Reading and Listening labs): the practice tests as cards (Practice Test 1's Module 1
 # open to every account, no question text on the list), the SAT mocks' modules below; the free mock opens in the lab, a
 # mock without access goes to its briefing.
 gp.goto(BASE+'/labs/sat-rw');expect(gp.get_by_role('heading',level=1)).to_have_text('Reading & Writing лаб');test_cards(gp,1)
 assert 'Before the twentieth century, most maps' not in gp.content()
 mocks=gp.get_by_role('region',name='Mock-уудын Reading & Writing модулиуд')
 expect(mocks.locator('a[href="/labs/mock/rw/sat-free"]')).to_have_count(1);expect(mocks.locator('a[href="/exams/sat-full-01"]')).to_have_count(1)
 gp.screenshot(path=str(ART/'sat-workshop-rw-tests.png'),full_page=True)
 # A card opens its module full width: the questions at once (no keys in the page), back to the list.
 gp.locator('[data-sat-test="t1-m1"]').click();expect(gp).to_have_url(BASE+'/labs/sat-rw?topic=t1-m1')
 expect(gp.get_by_role('heading',level=1)).to_have_text('Дасгал тест 1 · Module 1');expect(dots(gp)).to_have_count(27);no_path(gp)
 html=gp.content();assert 'Before the twentieth century, most maps' in html and 'Хоёр цэгийн ард: цөөн хөндийд' not in html
 expect(gp.locator('a[href="/labs/sat-rw"]').first).to_contain_text('Дасгал тестүүд')
 # A locked module: title and count only, no question text. The retired type sets fall back to the list.
 gp.goto(BASE+'/labs/sat-rw?topic=t2-hard');expect(gp.get_by_role('heading',level=1)).to_have_text('Дасгал тест 2 · Module 2 · хүнд');expect(dots(gp)).to_have_count(0)
 expect(gp.get_by_role('link',name='Багц харах →')).to_have_attribute('href','/workspace/plans?exam=sat')
 assert "Although the committee's report was presented" not in gp.content()
 gp.goto(BASE+'/labs/sat-rw?topic=data');expect(gp.locator(OPEN_CARD+','+LOCKED_CARD)).to_have_count(9);assert 'Average daily screen time' not in gp.content()
 gp.goto(BASE+'/labs/sat-math');expect(gp.get_by_role('heading',level=1)).to_have_text('Math лаб');test_cards(gp,1)
 expect(gp.get_by_role('region',name='Mock-уудын Math модулиуд').locator('a[href="/exams/sat-full-01"]')).to_have_count(1)
 # Desmos stays closed on the Math lab until its button is clicked (owner 2026-11-23), then stays open from item to item.
 gp.goto(BASE+'/labs/sat-math?topic=t1-m1');expect(dots(gp)).to_have_count(22);no_path(gp)
 desmos=gp.locator(ITEM).get_by_role('button',name='Desmos',exact=True);expect(desmos).to_have_attribute('aria-pressed','false')
 expect(gp.locator('iframe[title="Desmos graphing calculator"]')).to_have_count(0)
 desmos.click();expect(desmos).to_have_attribute('aria-pressed','true');expect(gp.locator('iframe[title="Desmos graphing calculator"]')).to_have_count(1)
 second=gp.locator(ITEM).get_by_role('button',name='Дасгал 2',exact=True);second.click();expect(second).to_have_attribute('aria-current','step');expect(gp.locator('iframe[title="Desmos graphing calculator"]')).to_have_count(1)
 assert check(guest,'rw','t1-m1','q2','flexible').status==401
 gp.goto(BASE+'/labs/sat-desmos');practice(gp);expect(gp.locator('iframe[title="Desmos graphing calculator"]')).to_have_count(1)
 expect(gp.get_by_role('heading',name='Томьёоны хуудас')).to_be_visible()

 # A free account: the first topic of each page, checked by the API; the rest is refused; the pacing set uses the free mock.
 free=browser.new_context(viewport={'width':1440,'height':950});signup(free,'SAT Workshop Free');fp=free.new_page();fp.on('pageerror',lambda e:errors.append(str(e)))
 fp.goto(BASE+'/labs/sat-expression');practice(fp);item=fp.locator(ITEM)
 item.get_by_text('Nevertheless,',exact=True).click();fp.get_by_role('button',name='Шалгах').click()
 expect(item.locator('footer')).to_have_attribute('data-state','correct');expect(item.get_by_text('Зөв',exact=True)).to_be_visible()
 fp.get_by_role('button',name='Үргэлжлүүлэх').click();item=fp.locator(ITEM)
 item.get_by_text('Instead,',exact=True).click();fp.get_by_role('button',name='Шалгах').click()
 expect(item.locator('footer')).to_have_attribute('data-state','wrong');expect(item).to_contain_text('Зөв хариу: Moreover,')
 expect(dots(fp).nth(0)).to_have_attribute('data-state','correct');expect(dots(fp).nth(1)).to_have_attribute('data-state','wrong')
 fp.reload();expect(fp.locator('a[href="/labs/sat-expression?topic=contrast"]')).to_contain_text('1 / 6 зөв')
 practice(fp);expect(dots(fp).nth(0)).to_have_attribute('data-state','earlier')
 body=check(free,'expression','contrast','t1','Nevertheless,').json();assert body['correct'] is True and body['answer']=='Nevertheless,' and body['why'],body
 assert check(free,'desmos','systems','d1','6').json()['correct'] is True
 body=check(free,'rw','t1-m1','q2','flexible').json();assert body['correct'] is True and body['why'],body
 assert check(free,'rw','t1-m1','q1','detailed').json()['correct'] is False
 assert check(free,'math','t1-m1','q3','9').json()['correct'] is True
 for book,topic,item_id,answer in [('rw','t1-easy','q1','x'),('math','t1-easy','q1','1'),('rw','t2-hard','q1','impartial'),('math','t3-hard','q2','-1'),('expression','cause','u1','As a result,')]:
  locked=check(free,book,topic,item_id,answer);assert locked.status==403 and 'SAT Basic' in locked.json()['error'],(book,locked.status)
 # The question-type and skill sets left the labs on 2026-12-01: unknown topics now.
 for book,topic,item_id,answer in [('rw','words','w1','hardy'),('math','linear','l4','−6'),('math','data','t2','10/23')]:assert check(free,book,topic,item_id,answer).status==400,(book,topic)
 # The SAT-only grammar book moved into the handbook (2026-11-21).
 assert check(free,'grammar','boundaries','b1','ecosystems;').status==400
 assert check(free,'expression','nope','t1','x').status==400
 assert check(free,'expression','contrast','zz','x').status==400
 assert check(free,'expression','contrast','t1','x',{'Origin':'https://untrusted.invalid'}).status==403
 fp.goto(BASE+'/labs/sat-math?topic=t1-m1');dots(fp).nth(2).click();item=fp.locator(ITEM)
 item.locator('input[inputmode=decimal]').fill('9');fp.get_by_role('button',name='Шалгах').click();expect(item.locator('footer')).to_have_attribute('data-state','correct')
 # The card keeps this browser's right answers.
 fp.goto(BASE+'/labs/sat-math');expect(fp.locator('[data-sat-test="t1-m1"]')).to_contain_text('1/22 зөв')
 fp.goto(BASE+'/labs/sat-expression?topic=cause');expect(fp.get_by_role('link',name='Багц харах →')).to_have_attribute('href','/workspace/plans?exam=sat')
 # Grammar handbook: each group's first topic for every account; the rest with an English plan, checked on the server.
 body=grammar(free,'subject-verb-agreement','a1','is').json();assert body['correct'] is True and body['why'],body
 assert grammar(free,'subject-verb-agreement','t3','these').json()['correct'] is False
 locked=grammar(free,'sentence-boundaries','b1','ecosystems;');assert locked.status==403 and 'SAT Basic' in locked.json()['error'],locked.status
 assert grammar(free,'nope','a1','is').status==400
 assert free.request.post(GRAMMAR,headers=ORIGIN,data={'book':'sat','topic':'subject-verb-agreement','item':'a1','response':'is'}).status==400
 assert grammar(free,'subject-verb-agreement','a1','is',{'Origin':'https://untrusted.invalid'}).status==403
 fp.goto(BASE+'/labs/sat-grammar?topic=subject-verb-agreement');fp.get_by_role('tab',name=re.compile('^Дасгал')).click();item=fp.locator(ITEM)
 item.get_by_text('is',exact=True).click();fp.get_by_role('button',name='Шалгах').click();expect(item.locator('footer')).to_have_attribute('data-state','correct')
 # Step 3: the free SAT mock's own questions on this topic, checked and saved through that mock's practice mode.
 fp.get_by_role('tab',name=re.compile('^Mock-ийн асуулт')).click()
 mock=fp.get_by_role('tabpanel');expect(mock.locator('.answer-option').first).to_be_visible(timeout=15000)
 mock.locator('.answer-option').first.click();mock.get_by_role('button',name='Шалгах').click()
 expect(mock.get_by_text(re.compile('^(Зөв|Буруу)$')).first).to_be_visible();expect(mock.get_by_text('Хариу тухайн mock-ийн дадлагын горимд хадгалагдана.')).to_be_visible()
 fp.screenshot(path=str(ART/'sat-workshop-grammar.png'),full_page=True)
 for bad,status in [('exam=eesh&slug=sat-free&section=sat-rw-1',400),('exam=sat&slug=sat-free&section=rw',404),('exam=sat&slug=sat-free&section=a/b',400),
                    ('exam=ielts&slug=sat-free&section=sat-rw-1',404),('exam=sat&slug=sat-full-01&section=sat-rw-1',402)]:
  assert free.request.get(PACE+'?'+bad).status==status,bad
 # The whole module in the mock's order, key-free, with each question's share of the 32 minutes; no random set.
 got=free.request.get(PACE+'?exam=sat&slug=sat-free&section=sat-rw-1').json()
 assert got['section']['seconds']==1920 and len(got['questions'])==27 and len(got['targets'])==27,got['section']
 assert [q['label'] for q in got['questions']]==[q['label'] for q in free.request.get(PACE+'?exam=sat&slug=sat-free&section=sat-rw-1').json()['questions']]
 for item in got['questions']:assert not KEYS&set(item),item.keys()
 assert free.request.post(PACE+'?exam=sat',data={'slug':'sat-free','section':'sat-rw-1','answers':{}}).status==403
 assert free.request.post(PACE+'?exam=sat',headers=ORIGIN,data={'slug':'sat-free','section':'sat-rw-1','answers':{'nope':'A'}}).status==400
 fp.goto(BASE+'/labs/pace/sat');expect(fp.get_by_role('heading',level=1)).to_have_text('Цагийн менежмент')
 expect(fp.locator('[data-pace-mock="sat-free"] [data-pace-section]')).to_have_count(2)
 expect(fp.locator('[data-pace-mock="sat-full-01"]')).to_have_attribute('data-locked','')
 # The old address sends students to the shared trainer.
 fp.goto(BASE+'/labs/sat-pace');expect(fp).to_have_url(BASE+'/labs/pace/sat')
 results=run_pace(fp,'sat-free','sat-math-1',22)
 assert all(re.match(r'^(Зөв|Буруу)',value) for value in results),results
 expect(fp.get_by_role('heading',name='Асуулт бүрээр')).to_be_visible()
 fp.screenshot(path=str(ART/'sat-workshop-pace.png'),full_page=True)
 # A full mock's lab opens only with access: a free account is sent to the briefing.
 fp.goto(BASE+'/labs/mock/rw/sat-full-01');expect(fp).to_have_url(BASE+'/exams/sat-full-01')

 # SAT Basic: every topic and every mock, and the whole grammar handbook.
 plan=browser.new_context(viewport={'width':1440,'height':950});signup(plan,'SAT Workshop Plan');subscribe(plan,'sat_basic');pp=plan.new_page();pp.on('pageerror',lambda e:errors.append(str(e)))
 assert check(plan,'expression','cause','u1','As a result,').json()['correct'] is True
 assert grammar(plan,'sentence-boundaries','b1','ecosystems;').json()['correct'] is True
 # Practice tests: every module open with the plan; number answers take any spelling.
 assert check(plan,'rw','t1-m1','q2','flexible').json()['correct'] is True and check(plan,'rw','t2-hard','q1','persuasive').json()['correct'] is False
 assert check(plan,'math','t3-hard','q2','−1').json()['correct'] is True and check(plan,'math','t1-hard','q20','9.6').json()['correct'] is True
 pp.goto(BASE+'/labs/sat-rw');test_cards(pp,9)
 pp.locator('[data-sat-test="t2-hard"]').click();expect(pp.get_by_role('heading',level=1)).to_have_text('Дасгал тест 2 · Module 2 · хүнд')
 expect(dots(pp)).to_have_count(27);no_path(pp)
 pp.screenshot(path=str(ART/'sat-workshop-rw-test.png'),full_page=True)
 pp.goto(BASE+'/labs/sat-math?topic=t1-m1');expect(dots(pp)).to_have_count(22)
 dots(pp).nth(2).click();expect(pp.locator(ITEM).get_by_text('3 / 22',exact=True)).to_be_visible();item=pp.locator(ITEM)
 item.locator('input[inputmode=decimal]').fill('9');pp.get_by_role('button',name='Шалгах').click();expect(item.locator('footer')).to_have_attribute('data-state','correct')
 pp.screenshot(path=str(ART/'sat-workshop-math-test.png'),full_page=True)
 # An R&W module: the student checks one and reads the explanation.
 pp.goto(BASE+'/labs/sat-rw?topic=t1-m1');item=pp.locator(ITEM)
 item.get_by_text('incomplete',exact=True).click();pp.get_by_role('button',name='Шалгах').click()
 expect(item.locator('footer')).to_have_attribute('data-state','correct');expect(item).to_contain_text('Хоёр цэгийн ард: цөөн хөндийд')
 assert check(plan,'desmos','parabolas','q4','-3/2').json()['correct'] is True
 assert check(plan,'expression','synthesis','s2','Hamadi paints large outdoor murals, and she uses acrylic paint.').json()['correct'] is False
 pp.goto(BASE+'/labs/sat-grammar?topic=modifiers');pp.get_by_role('tab',name=re.compile('^Дасгал')).click();expect(dots(pp)).to_have_count(6)
 expect(pp.get_by_role('navigation',name='Дүрмийн сэдвүүд').get_by_text(LOCKED)).to_have_count(0)
 assert len(plan.request.get(PACE+'?exam=sat&slug=sat-full-01&section=sat-math-1').json()['questions'])==22
 pp.goto(BASE+'/labs/sat-math');expect(pp.locator('a[href="/labs/mock/math/sat-full-01"]')).to_have_count(1);test_cards(pp,9)
 pp.goto(BASE+'/labs/mock/rw/sat-full-01');expect(pp.get_by_text('Reading & Writing · Module 1').first).to_be_visible()
 expect(pp.get_by_text('Math · Module 1')).to_have_count(0)
 pp.goto(BASE+'/labs/sat-desmos?topic=sliders');expect(pp.get_by_role('heading',name='Параметр ба slider')).to_be_visible();pp.screenshot(path=str(ART/'sat-workshop-desmos.png'),full_page=True)
 pp.goto(BASE+'/labs/sat-expression?topic=synthesis');pp.screenshot(path=str(ART/'sat-workshop-expression.png'),full_page=True)
 # Phone layout: no sideways scroll on either tab; a lesson book's topic path is a strip scrolled to the current topic.
 for width in [390,320]:
  pp.set_viewport_size({'width':width,'height':844})
  for path in ['/workspace/workshop?exam=sat','/labs/sat-grammar','/labs/sat-desmos','/labs/sat-score','/labs/pace/sat','/labs/sat-rw','/labs/sat-math','/labs/sat-rw?topic=t3-hard','/labs/sat-math?topic=t2-m1']:
   pp.goto(BASE+path);pp.wait_for_timeout(200);fits(pp)
   # The exam tabs are one rail of seven cells that fits a phone; nothing scrolls sideways (owner 2026-12-10).
   if path.startswith('/workspace/workshop'):assert pp.evaluate("(sel=>{const n=document.querySelector(sel),r=[...n.querySelectorAll('a')].map(a=>a.getBoundingClientRect());return n.scrollWidth<=n.clientWidth&&r.length===7&&r.every(b=>Math.abs(b.top-r[0].top)<1&&b.left>=0&&b.right<=innerWidth&&b.width>=36)})('.workshop-tabs')"),width
   # Workshop tiles go two across on a phone (owner 2026-12-10).
   if path.startswith('/workspace/workshop'):assert pp.evaluate("getComputedStyle(document.querySelector('.workshop-index-grid')).gridTemplateColumns.split(' ').length")==2,width
   if pp.get_by_role('tab',name=re.compile('^Дасгал')).count():practice(pp);pp.wait_for_timeout(200);fits(pp)
   if path=='/labs/sat-grammar':pp.screenshot(path=str(ART/f'sat-workshop-grammar-{width}.png'),full_page=True)
   if path=='/labs/sat-rw':pp.screenshot(path=str(ART/f'sat-workshop-rw-tests-{width}.png'),full_page=True)
   if path=='/labs/sat-rw?topic=t3-hard':expect(dots(pp)).to_have_count(27);pp.screenshot(path=str(ART/f'sat-workshop-rw-test-{width}.png'))
 # An open timed sitting leaves the lesson pages, the handbook, the pacing trainer and their APIs open (owner 2026-12-15).
 # Only the mock being sat stays closed: the trainer does not run its sections.
 attempt=plan.request.post(BASE+'/api/mock-attempts',headers=ORIGIN,data={'slug':'sat-free'});assert attempt.ok,attempt.status
 during=check(plan,'expression','contrast','t1','Nevertheless,');assert during.status==200,during.status
 during=grammar(plan,'subject-verb-agreement','a1','is');assert during.status==200,during.status
 blocked=plan.request.get(PACE+'?exam=sat&slug=sat-free&section=sat-rw-1');assert blocked.status==403 and blocked.json()['href'].startswith('/exams/attempts/'),blocked.status
 assert len(plan.request.get(PACE+'?exam=sat&slug=sat-full-01&section=sat-math-1').json()['questions'])==22,'another mock runs in the trainer during a sitting'
 pp.set_viewport_size({'width':1440,'height':950})
 for path in ['/labs/sat-grammar','/labs/sat-desmos','/labs/pace/sat','/labs/sat-rw','/labs/sat-math']:
  pp.goto(BASE+path);expect(pp.get_by_role('heading',level=1)).to_be_visible()
  expect(pp.get_by_role('heading',name='Эхлээд шалгалтаа дуусгана уу')).to_have_count(0)
 browser.close()
 assert not errors,errors
print('SAT Workshop smoke passed: tab and tiles, back link only, labs (test cards, a module full width), lesson books (deck layout: path, rules tab, one question at a time) '
      'and keys, grammar handbook (SAT filter, free group topic, plan, Mock tab), time management (a whole module of the free mock / plan, key-free API, old address redirect), score planner, Desmos, API guards, '
      'open during a timed sitting except the mock being sat, phone layout.')
