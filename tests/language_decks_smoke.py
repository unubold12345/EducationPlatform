"""JLPT/HSK word decks in Workshop: exam tabs (remembered), paid-only access (that exam's own plan, owner rule 2026-11-20; free
accounts and other exams' plans get no level), the deck page (lessons, furigana/pinyin toggle, examples, cards, quiz), progress saved on the account, API
guards, and the phone layout. Real page, real server code, real database; no AI call.
"""
import json,os,re
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright,expect
import smoke_context  # noqa: F401  New contexts start with the add-word tip set aside.
ROOT=Path(__file__).resolve().parent.parent;ART=ROOT/'artifacts';ART.mkdir(exist_ok=True)
BASE=os.environ.get('TEST_BASE_URL','http://localhost:3001').rstrip('/');ORIGIN={'Origin':BASE}
REVIEW=BASE+'/api/labs/words/{}/review'
ROOT=Path(__file__).resolve().parents[1]
def deck_words(deck):
 data=json.loads((ROOT/'assets'/'language-decks'/f'{deck}.json').read_text(encoding='utf-8'))
 return [word for lesson in data['lessons'] for word in lesson['words']]

def run_drill(page,words=None):
 '''Answers a Workshop quiz to the end: "meaning", "term" and pairs from the deck file when given, the first tone choice,
 and skips the rest (a skipped exercise comes back once). Returns the number of exercise screens.'''
 by_term={w['term']:w for w in words or []};by_meaning={}
 for w in words or []: by_meaning.setdefault(w['meaning'],w)
 screens=0
 for _ in range(120):
  if page.locator('#drill-result-heading').count(): return screens
  section=page.locator('section[data-kind]');kind=section.get_attribute('data-kind');screens+=1
  options=page.get_by_role('group',name='Хариултууд')
  prompt=page.locator('[data-prompt]').inner_text() if page.locator('[data-prompt]').count() else ''
  if kind=='match':
   left=page.get_by_role('group',name='Зүүн тал').get_by_role('button')
   for i in range(left.count()):
    button=left.nth(i);term=button.inner_text().strip();button.click()
    page.get_by_role('group',name='Баруун тал').get_by_role('button',name=by_term[term]['meaning'],exact=True).click()
  elif kind=='meaning' and prompt in by_term:
   options.get_by_role('button',name=by_term[prompt]['meaning'],exact=True).click();page.get_by_role('button',name='Шалгах').click()
  elif kind=='term' and prompt in by_meaning:  # kana charts only: deck word options also show their reading
   options.get_by_role('button',name=by_meaning[prompt]['term'],exact=True).click();page.get_by_role('button',name='Шалгах').click()
  elif kind=='tone':
   options.get_by_role('button').first.click();page.get_by_role('button',name='Шалгах').click()
  else:
   page.get_by_role('button',name='Алгасах').click()
  page.get_by_role('button',name='Үргэлжлүүлэх').click()
 raise AssertionError('quiz did not end')


def signup(context,name):
 r=context.request.post(BASE+'/api/auth/sign-up/email',headers=ORIGIN,data={'name':name,'email':'qa-decks-'+uuid4().hex[:12]+'@example.invalid','password':'Local-Test-'+uuid4().hex});assert r.ok,r.status
def subscribe(context,program):
 order=context.request.post(BASE+'/api/subscriptions/orders',headers=ORIGIN,data={'program':program}).json()
 assert context.request.post(BASE+'/api/subscriptions/orders/'+order['id']+'/confirm',headers=ORIGIN,data={'decision':'success'}).ok

with sync_playwright() as p:
 browser=p.chromium.launch();errors=[]
 # Signed out: the deck page sends to sign-in, the route refuses.
 guest=browser.new_context();gp=guest.new_page()
 for path in ['/labs/words/jlpt-n5','/labs/kana','/labs/pinyin']:
  gp.goto(BASE+path);expect(gp).to_have_url(re.compile(r'/login\?next='))
 assert guest.request.post(REVIEW.format('jlpt-n5'),headers=ORIGIN,data={'results':[{'id':'0123456789','grade':'good'}]}).status==401
 guest.close()

 # Free account: tabs, no IELTS tiles on the JLPT tab, locked tiles, locked page, 403 from the route.
 free=browser.new_context(viewport={'width':1280,'height':900});signup(free,'Free Decks');fp=free.new_page();fp.on('pageerror',lambda e:errors.append(str(e)))
 fp.goto(BASE+'/workspace/workshop');tabs=fp.get_by_role('navigation',name='Шалгалт')
 expect(tabs.get_by_role('link',name='IELTS')).to_have_attribute('aria-current','page')
 expect(fp.get_by_text('Сонсгол лаб')).to_be_visible()
 tabs.get_by_role('link',name='JLPT').click();expect(fp).to_have_url(re.compile(r'exam=jlpt'))
 expect(tabs.get_by_role('link',name='JLPT')).to_have_attribute('aria-current','page')
 expect(fp.get_by_role('heading',name='N5 үгсийн сан')).to_be_visible();expect(fp.get_by_role('heading',name='N4 үгсийн сан')).to_be_visible()
 assert fp.get_by_text('Сонсгол лаб').count()==0 and fp.get_by_text('IELTS даалгавар').count()==0,'JLPT tab shows only JLPT'
 expect(fp.locator('.workshop-note')).to_contain_text('JLPT багцад багтана')
 expect(fp.locator('.workshop-tile').first).to_have_attribute('href','/workspace/plans')
 # The last tab is remembered.
 fp.goto(BASE+'/workspace/workshop');expect(tabs.get_by_role('link',name='JLPT')).to_have_attribute('aria-current','page')
 fp.goto(BASE+'/labs/words/jlpt-n5');expect(fp.get_by_role('heading',name='JLPT N5 үгсийн сан')).to_be_visible()
 expect(fp.get_by_text('JLPT багцад багтана').first).to_be_visible();assert fp.get_by_text('おはよう').count()==0
 assert free.request.post(REVIEW.format('jlpt-n5'),headers=ORIGIN,data={'results':[{'id':'0123456789','grade':'good'}]}).status==403
 fp.goto(BASE+'/workspace/workshop?exam=jlpt');expect(fp.locator('.workshop-tile').first).to_contain_text('Үсгийн хүснэгт')
 for path,title,plan in [('/labs/kana','Хирагана · Катакана','JLPT'),('/labs/pinyin','Pinyin · аялгуу','HSK'),('/labs/hangul','Хангыль · 한글','TOPIK')]:
  fp.goto(BASE+path);expect(fp.get_by_role('heading',name=title)).to_be_visible()
  expect(fp.get_by_text(plan+' багцад багтана').first).to_be_visible();assert fp.locator('table').count()==0,path
 assert free.request.post(REVIEW.format('kana-hiragana'),headers=ORIGIN,data={'results':[{'id':'0123456789','grade':'good'}]}).status==403
 fp.goto(BASE+'/labs/words/jlpt-kanji-n5');expect(fp.get_by_role('heading',name='JLPT N5 ханз')).to_be_visible()
 expect(fp.get_by_text('JLPT багцад багтана').first).to_be_visible();assert fp.get_by_text('イチ').count()==0
 assert free.request.post(REVIEW.format('jlpt-kanji-n5'),headers=ORIGIN,data={'results':[{'id':'0123456789','grade':'good'}]}).status==403
 # The TOEFL tab (owner requests 2026-11-19): speaking and writing practice, and the mocks' listening and reading labs,
 # in the IELTS tab's order. Every account sees the tiles; speaking and writing open with the TOEFL plan (2026-11-23).
 fp.goto(BASE+'/workspace/workshop?exam=toefl');expect(tabs.get_by_role('link',name='TOEFL')).to_have_attribute('aria-current','page')
 # Then the English word decks (Академик үгс, 2026-11-28), Цагийн менежмент (every exam, 2026-11-24) and the Pro book library
 # (Workshop → Номын сан, 2026-11-23).
 expect(fp.locator('.workshop-tile')).to_have_count(9)
 for index,href in enumerate(['/labs/toefl-speaking','/labs/toefl-writing','/labs/toefl-listening','/labs/toefl-reading','/labs/grammar?exam=toefl','/labs/english-words?exam=toefl','/labs/pace/toefl','/labs/library','/labs/progress?exam=toefl']):expect(fp.locator('.workshop-tile').nth(index)).to_have_attribute('href',href)
 assert fp.get_by_text('N5 үгсийн сан').count()==0 and fp.get_by_text('Speaking Lab').count()==0,'TOEFL tab shows only TOEFL'
 fp.screenshot(path=str(ART/'workshop-toefl-tab.png'),full_page=True)
 # TOEFL speaking needs the TOEFL plan (owner 2026-11-23): a free account gets the locked panel, and the report route
 # refuses it before anything is held. The writing studio gives a free account Email and Discussion only (owner
 # 2026-12-04) and free writing on an own topic (owner 2026-12-08): no Build a Sentence tab, and none of its sentences.
 fp.goto(BASE+'/labs/toefl-speaking');expect(fp.get_by_role('heading',name='TOEFL ярих дадлага')).to_be_visible()
 expect(fp.get_by_text('TOEFL Basic, TOEFL Pro багцад багтана')).to_be_visible();assert fp.get_by_text('Listen and Repeat').count()==0
 fp.goto(BASE+'/labs/toefl-writing');fp.wait_for_load_state('networkidle')
 tabs=fp.get_by_role('tablist',name='Бичгийн төрөл').get_by_role('tab');expect(tabs).to_have_count(3)
 expect(tabs.nth(0)).to_contain_text('Email');expect(tabs.nth(0)).to_have_attribute('aria-selected','true');expect(tabs.nth(1)).to_contain_text('Discussion');expect(tabs.nth(2)).to_contain_text('Free writing')
 assert fp.get_by_text('Build a Sentence').count()==0 and 'I still need to add the final graph' not in fp.content(),'no Build a Sentence for a free account'
 interview={'topic':'commuting','language':'mn','answers':[{'question':1,'transcript':'I usually study at the library because it is quiet and I can focus on my work there for many hours every day.','seconds':30}]}
 assert free.request.post(BASE+'/api/labs/toefl-speaking',headers=ORIGIN,data=interview).status==403
 # IELTS listening and reading (owner 2026-11-23): only Test 1 and the first sample are free; the rest are listed, locked.
 # The Listening Lab's ten recorded tests (owner 2026-11-30): a locked test sends its part titles, never its script.
 fp.goto(BASE+'/labs/ielts-listening');expect(fp.locator('[data-test]')).to_have_count(10);expect(fp.locator('[data-locked] [data-test]')).to_have_count(9)
 # Exam mode plays once with no pause or seek. Paused from outside the page (a media key, a headset button) it can be
 # carried on from where it stopped; it is not called finished and it cannot be replayed (2026-12-07).
 fp.get_by_role('tab',name='Шалгалт').click();once=fp.locator('[data-exam] button').first;fp.wait_for_function("document.querySelector('audio').readyState>=1");once.click()
 fp.wait_for_function("(()=>{const a=document.querySelector('audio');return !a.paused&&a.currentTime>0.3;})()",timeout=15000);expect(once).to_be_disabled()
 stopped=fp.evaluate("(()=>{const a=document.querySelector('audio');a.pause();return a.currentTime;})()")
 expect(once).to_be_enabled();expect(fp.locator('[data-exam] input[type=range]')).to_be_disabled();expect(fp.get_by_text('Бичлэг дууслаа')).to_have_count(0)
 once.click();fp.wait_for_function("(at)=>{const a=document.querySelector('audio');return !a.paused&&a.currentTime>=at;}",arg=stopped,timeout=15000);expect(once).to_be_disabled()
 fp.get_by_role('tab',name='Дадлага').click()
 fp.locator('[data-test="2"]').click();expect(fp.locator('[data-drill-locked]')).to_have_count(4);expect(fp.locator('[data-drill-locked]').first).to_have_attribute('href','/workspace/plans?exam=ielts')
 locked=json.loads((ROOT/'src'/'modules'/'listening-lab'/'tests'/'02.json').read_text(encoding='utf-8'))['parts'][0]
 script=max((line['text'] for line in locked['lines'] if line['speaker']!='Narrator'),key=len)
 assert locked['title'] in fp.content() and script not in fp.content(),'a locked test sends its title, never its script'
 # The recordings are not public files: Test 1 plays for anyone, Tests 2–10 need the plan even with the URL.
 assert free.request.get(BASE+'/listening-lab/test-1-part-1.mp3').status==200
 for drill in ['test-2-part-1','test-5-part-3','test-10-part-4']:assert free.request.get(BASE+'/listening-lab/'+drill+'.mp3').status==403,drill
 assert free.request.get(BASE+'/listening-lab/t1-breakfast.mp3').status==404,'the synthetic tests are gone'
 guest=browser.new_context();assert guest.request.get(BASE+'/listening-lab/test-2-part-1.mp3').status==401,'signed out';guest.close()
 fp.goto(BASE+'/labs/ielts-reading');expect(fp.locator('button[data-sample]')).to_have_count(1);expect(fp.locator('a[data-sample-locked]')).to_have_count(14)
 assert free.request.patch(BASE+'/api/labs/ielts-reading/samples/takhi',headers=ORIGIN,data={'action':'retry','attempts':0}).status==403
 # A free account sees the mocks with their briefing links, not the lab pages.
 fp.goto(BASE+'/labs/toefl-listening');expect(fp.locator('a[data-mock^="toefl-"]')).to_have_count(12)
 assert fp.locator('a[href^="/labs/mock/"]').count()==0,'a locked mock links to its briefing'
 free.close()

 # IELTS Basic: the IELTS workshops only, never the JLPT/HSK/TOPIK decks or the TOEFL mocks' labs (owner rule 2026-11-20).
 english=browser.new_context(viewport={'width':1280,'height':900});signup(english,'English Decks');subscribe(english,'ielts_basic')
 ep=english.new_page();ep.on('pageerror',lambda e:errors.append(str(e)))
 ep.goto(BASE+'/workspace/workshop?exam=hsk');expect(ep.locator('.workshop-note')).to_contain_text('HSK багцад багтана')
 expect(ep.locator('.workshop-tile').nth(1)).to_have_attribute('href','/workspace/plans')
 ep.goto(BASE+'/labs/words/hsk-1');expect(ep.get_by_text('HSK багцад багтана').first).to_be_visible()
 for deck in ['hsk-1','jlpt-n5','kana-hiragana']:
  assert english.request.post(REVIEW.format(deck),headers=ORIGIN,data={'results':[{'id':'0123456789','grade':'good'}]}).status==403,deck
 ep.goto(BASE+'/labs/toefl-reading');expect(ep.locator('a[data-mock^="toefl-"]')).to_have_count(12)
 assert ep.locator('a[href^="/labs/mock/"]').count()==0,'IELTS Basic does not open the TOEFL mocks'
 ep.goto(BASE+'/labs/ielts-reading');expect(ep.locator('a[href^="/labs/mock/reading/ielts-"]').first).to_be_visible()
 expect(ep.locator('button[data-sample]')).to_have_count(15);expect(ep.locator('a[data-sample-locked]')).to_have_count(0)
 ep.goto(BASE+'/labs/ielts-listening');expect(ep.locator('[data-locked] [data-test]')).to_have_count(0);ep.locator('[data-test="2"]').click();expect(ep.locator('[data-drill^="test-2-"]')).to_have_count(4)
 for drill in ['test-2-part-1','test-10-part-4']:
  audio=english.request.get(BASE+'/listening-lab/'+drill+'.mp3');assert audio.status==200 and audio.headers['content-type']=='audio/mpeg',drill
 english.close()

 # TOEFL Basic opens the TOEFL speaking and writing studios (owner 2026-11-23).
 toefl=browser.new_context(viewport={'width':1280,'height':900});signup(toefl,'TOEFL Decks');subscribe(toefl,'toefl_basic')
 fp=toefl.new_page();fp.on('pageerror',lambda e:errors.append(str(e)))
 # TOEFL Speaking: five Listen and Repeat scenes (no AI) and six interview topics, under the Workshop tab.
 fp.goto(BASE+'/labs/toefl-speaking');expect(fp.get_by_role('heading',name='Listen and Repeat')).to_be_visible()
 expect(fp.get_by_role('tablist',name='Нөхцөл байдал').get_by_role('tab')).to_have_count(5)
 expect(fp.get_by_text('Өгүүлбэр далд байна')).to_be_visible();expect(fp.get_by_role('button',name='▶ Сонсох')).to_be_visible()
 fp.get_by_role('tab',name='Take an Interview').click();expect(fp.get_by_role('tablist',name='Сэдэв').get_by_role('tab')).to_have_count(6)
 expect(fp.get_by_role('button',name='Ярилцлага эхлэх →')).to_be_visible()
 fp.screenshot(path=str(ART/'toefl-speaking.png'),full_page=True)
 # TOEFL Essay Studio: Build a Sentence first, checked here with no AI; then the email and discussion tasks.
 fp.goto(BASE+'/labs/toefl-writing');expect(fp.get_by_role('heading',name='Build a Sentence')).to_be_visible()
 expect(fp.locator('.toefl-practice .toefl-build')).to_have_count(1)
 fp.get_by_role('tab',name='Discussion').click();expect(fp.locator('.toefl-task')).to_be_visible()
 fp.screenshot(path=str(ART/'toefl-writing-discussion.png'),full_page=True)
 toefl.close()

 # Basic: decks open; the page, cards, quiz and saved progress.
 # One exam's plan opens that exam's decks only: JLPT first leaves HSK locked, then the HSK plan opens it too.
 basic=browser.new_context(viewport={'width':1280,'height':900});signup(basic,'Basic Decks');subscribe(basic,'jlpt_basic')
 assert basic.request.post(REVIEW.format('hsk-1'),headers=ORIGIN,data={'results':[{'id':'0123456789','grade':'good'}]}).status==403,'JLPT does not open HSK'
 subscribe(basic,'hsk_basic')
 page=basic.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(BASE+'/workspace/workshop?exam=hsk');expect(page.get_by_role('heading',name='HSK 1 үгсийн сан')).to_be_visible()
 expect(page.locator('.workshop-tile').first).to_have_attribute('href','/labs/pinyin')
 expect(page.locator('.workshop-tile').nth(1)).to_have_attribute('href','/labs/words/hsk-1')
 # Tiles carry no badge or link line (owner 2026-11-26); the whole tile is the link.
 expect(page.locator('.workshop-tile :is(.wsp-tag, .text-link)')).to_have_count(0)
 page.goto(BASE+'/workspace/workshop?exam=jlpt');expect(page.locator('.workshop-tile').first).to_have_attribute('href','/labs/kana')
 page.locator('.workshop-tile').nth(1).click();expect(page).to_have_url(BASE+'/labs/words/jlpt-n5')
 expect(page.get_by_role('heading',name='JLPT N5',exact=True)).to_be_visible()
 expect(page.get_by_role('navigation',name='Workspace цэс').get_by_role('link',name='Workshop')).to_have_attribute('aria-current','page')
 lessons=page.get_by_role('navigation',name='Хичээлүүд');expect(lessons.get_by_role('button')).to_have_count(29)
 words=page.locator('[aria-labelledby="deck-words-heading"] li')
 expect(words.first).to_contain_text('おはよう');expect(words).to_have_count(23)
 # Furigana toggle: kanji words show their reading; off hides it and is remembered.
 lessons.get_by_role('button').nth(1).click();expect(page.get_by_role('heading',name='Хүмүүс, гэр бүл',exact=True)).to_be_visible()
 row=words.filter(has_text='家族');expect(row).to_contain_text('かぞく')
 toggle=page.get_by_role('button',name='ふりがな');expect(toggle).to_have_attribute('aria-pressed','true')
 toggle.click();expect(toggle).to_have_attribute('aria-pressed','false');expect(row).not_to_contain_text('かぞく')
 page.reload();expect(page.get_by_role('button',name='ふりがな')).to_have_attribute('aria-pressed','false')
 page.get_by_role('button',name='ふりがな').click()
 lessons.get_by_role('button').nth(1).click();romaji=page.get_by_role('button',name='Romaji');expect(romaji).to_have_attribute('aria-pressed','false');expect(row).not_to_contain_text('kazoku')
 romaji.click();expect(row).to_contain_text('kazoku');page.reload();expect(page.get_by_role('button',name='Romaji')).to_have_attribute('aria-pressed','true')
 lessons.get_by_role('button').nth(1).click();expect(row).to_contain_text('kazoku')
 page.get_by_role('button',name='Romaji').click();expect(page.get_by_role('button',name='Romaji')).to_have_attribute('aria-pressed','false')
 lessons.get_by_role('button').nth(0).click()
 # A card opens its example (reading, meaning) as a panel after the card's row; the card keeps its place.
 words.first.get_by_role('button').first.click();example=page.locator('#deck-word-example');expect(example.locator('p[lang="ja-JP"]')).to_be_visible()
 expect(example.locator('p').nth(2)).to_contain_text(re.compile('[А-Яа-яӨөҮү]'))
 assert words.first.bounding_box()['y']==words.nth(1).bounding_box()['y'],'the open card left its row'
 # Cards (the lesson's Карт tab): grading saves progress through the deck route.
 page.get_by_role('tab',name='Карт').click();card=page.locator('[data-study-word]');expect(card).to_be_visible();first_id=card.get_attribute('data-study-word')
 page.get_by_role('button',name='Утгыг харах').click()
 with page.expect_response(lambda r:'/api/labs/words/jlpt-n5/review' in r.url) as hit:page.get_by_role('button',name='Мэдсэн').click()
 assert hit.value.ok,hit.value.status;assert hit.value.json()['words'][0]['box']==1
 expect(page.locator('[data-study-word]')).not_to_have_attribute('data-study-word',first_id)
 page.reload();page.get_by_role('navigation',name='Хичээлүүд').get_by_role('button').nth(0).click()
 expect(page.locator('[aria-labelledby="deck-words-heading"] li').first).to_contain_text('Сурч буй')
 # Today's review starts a quiz at once; the close button returns to the deck.
 page.get_by_role('button',name=re.compile('^Өнөөдрийн давталт')).click();expect(page.get_by_role('progressbar',name='Явц')).to_be_visible()
 page.get_by_role('button',name='Дасгалаас гарах').click();expect(page.get_by_role('heading',name='JLPT N5',exact=True)).to_be_visible()
 # Quiz maker: 29 lessons, kinds, count; a 5-question quiz answered from the deck file, grades saved through the route.
 page.get_by_role('button',name='Quiz үүсгэх').click();expect(page.get_by_role('heading',name='JLPT N5 quiz')).to_be_visible()
 expect(page.get_by_role('group',name='Хичээл').get_by_role('button',name=re.compile(r'^\d+\. '))).to_have_count(29)
 kinds=page.get_by_role('group',name='Дасгалын төрөл')
 for name in ['Үг сонгох','Бичих','Бүрдүүлэх','Өгүүлбэр','Сонсох']:
  button=kinds.get_by_role('button',name=re.compile('^'+name))
  if button.count() and button.get_attribute('aria-pressed')=='true': button.click()
 counts=page.get_by_role('group',name='Асуултын тоо');expect(counts.get_by_role('button')).to_have_text(['5','10','20','30','50','Бүгд'])
 page.get_by_role('group',name='Асуултын тоо').get_by_role('button',name='5',exact=True).click()
 page.get_by_role('group',name='Аль үгсийг').get_by_role('button',name='Бүгд').click()
 expect(page.get_by_text('5 асуулт · 23 үгнээс')).to_be_visible()
 n5=deck_words('jlpt-n5')
 with page.expect_response(lambda r:'/api/labs/words/jlpt-n5/review' in r.url) as hit:
  page.get_by_role('button',name='Эхлэх').click();screens=run_drill(page,n5)
 assert hit.value.ok and len(hit.value.json()['words'])==5,hit.value.status
 assert screens==6,screens
 expect(page.get_by_role('heading',name='Гайхалтай!')).to_be_visible();expect(page.get_by_text('100%')).to_be_visible()
 expect(page.get_by_text(re.compile('Явц хадгалагдлаа'))).to_be_visible()
 page.get_by_role('button',name='Дуусгах').click();expect(page.get_by_role('heading',name='JLPT N5',exact=True)).to_be_visible()
 # The maker remembers its settings in this browser.
 page.get_by_role('button',name='Quiz үүсгэх').click();expect(page.get_by_role('group',name='Асуултын тоо').get_by_role('button',name='5',exact=True)).to_have_attribute('aria-pressed','true')
 page.get_by_role('button',name='Буцах').click()
 # Route guards.
 assert basic.request.post(REVIEW.format('jlpt-n5'),data={'results':[{'id':first_id,'grade':'good'}]}).status==403,'no origin'
 assert basic.request.post(REVIEW.format('jlpt-n9'),headers=ORIGIN,data={'results':[{'id':first_id,'grade':'good'}]}).status==404
 assert basic.request.post(REVIEW.format('jlpt-n5'),headers=ORIGIN,data={'results':[{'id':'0123456789','grade':'good'}]}).status==400,'word not in deck'
 assert basic.request.post(REVIEW.format('hsk-1'),headers=ORIGIN,data={'results':[{'id':first_id,'grade':'good'}]}).status==400,'word from another deck'
 assert basic.request.post(REVIEW.format('jlpt-n5'),headers=ORIGIN,data={'results':[{'id':first_id,'grade':'perfect'}]}).status==400
 assert basic.request.post(REVIEW.format('jlpt-n5'),headers=ORIGIN,data={'results':[{'id':first_id,'grade':'good','box':5}]}).status==400
 assert basic.request.post(REVIEW.format('jlpt-n5'),headers=ORIGIN,data={'results':[{'id':'%010x'%i,'grade':'good'} for i in range(61)]}).status==400
 # HSK: pinyin and Chinese voice language on the page.
 page.goto(BASE+'/labs/words/hsk-1');expect(page.locator('[aria-labelledby="deck-words-heading"] li').first).to_contain_text('wǒ')
 expect(page.get_by_role('button',name='Pinyin')).to_be_visible();expect(page.locator('[lang="zh-CN"]').first).to_be_visible()
 page.screenshot(path=str(ART/'language-decks-desktop.png'))
 # Kanji: tiles after the word decks, on/kun readings on the card, example words, no voice for a lone kanji, a lesson quiz saved.
 page.goto(BASE+'/workspace/workshop?exam=jlpt');expect(page.get_by_role('heading',name='N5 ханз')).to_be_visible();expect(page.get_by_role('heading',name='N4 ханз')).to_be_visible()
 page.goto(BASE+'/labs/words/jlpt-kanji-n5');expect(page.get_by_role('heading',name='JLPT N5 ханз',exact=True)).to_be_visible()
 card=page.locator('[aria-labelledby="deck-words-heading"] > ul > li').first;expect(card).to_contain_text('一');expect(card).to_contain_text('イチ');expect(card).to_contain_text('нэг')
 assert card.get_by_role('button',name=re.compile('сонсох$')).count()==0,'a lone kanji is not read aloud'
 card.get_by_role('button').first.click();expect(page.locator('#deck-word-example')).to_contain_text('ひとつ')
 page.get_by_role('button',name='Уншлага').click();expect(card).not_to_contain_text('イチ');page.get_by_role('button',name='Уншлага').click()
 with page.expect_response(lambda r:'/api/labs/words/jlpt-kanji-n5/review' in r.url) as hit:
  page.get_by_role('button',name='Энэ хичээлийн quiz').click();run_drill(page,deck_words('jlpt-kanji-n5'))
 assert hit.value.ok and len(hit.value.json()['words'])==10,hit.value.status
 page.get_by_role('button',name='Дуусгах').click();expect(page.get_by_role('heading',name='JLPT N5 ханз',exact=True)).to_be_visible()
 page.screenshot(path=str(ART/'language-kanji-desktop.png'))
 # HSK characters (owner 2026-11-19: a filter in the word deck, no decks of their own, no writing): the «Ханз» tab shows the
 # lesson's new characters with pinyin and meaning; a card opens the deck words that hold it; nothing reads a lone character.
 page.goto(BASE+'/workspace/workshop?exam=hsk');expect(page.locator('a[href^="/labs/words/hsk-hanzi"]')).to_have_count(0)
 assert basic.request.get(BASE+'/labs/words/hsk-hanzi-1').status==404
 page.goto(BASE+'/labs/words/hsk-1');page.get_by_role('tab',name='Ханз').click()
 chars=page.locator('[aria-labelledby="deck-chars-heading"] > ul > li');expect(chars).to_have_count(27)
 card=chars.first;expect(card).to_contain_text('我');expect(card).to_contain_text('wǒ');expect(card).to_contain_text('би')
 assert card.get_by_role('button',name=re.compile('сонсох$')).count()==0,'a lone character is not read aloud'
 card.get_by_role('button').first.click();expect(page.locator('#deck-char-words')).to_contain_text('我们')
 page.get_by_role('button',name='Pinyin').click();expect(card).not_to_contain_text('wǒ');page.get_by_role('button',name='Pinyin').click()
 expect(page.locator('[aria-labelledby="deck-words-heading"]')).to_be_hidden()
 page.screenshot(path=str(ART/'language-hanzi-desktop.png'))
 page.get_by_role('tab',name='Үгс').click();expect(page.locator('[aria-labelledby="deck-words-heading"] li').first).to_contain_text('wǒ')
 # Kana: chart first, romaji on, katakana, sections; one plain test (script or both, sections, count), answered and saved.
 page.goto(BASE+'/labs/kana');expect(page.get_by_role('heading',name='Хирагана · Катакана')).to_be_visible()
 chart=page.locator('table');expect(chart.get_by_role('button',name=re.compile('^し shi'))).to_be_visible();expect(chart).to_contain_text('shi')
 page.get_by_role('button',name='Romaji').click();expect(chart).not_to_contain_text('shi');page.get_by_role('button',name='Romaji').click()
 page.get_by_role('navigation',name='Үсэг').get_by_role('button',name='カタカナ').click();expect(chart.get_by_role('button',name=re.compile('^シ shi'))).to_be_visible()
 page.get_by_role('navigation',name='Хүснэгтийн хэсэг').get_by_role('button',name='Дауны тэмдэг').click();expect(chart.get_by_role('button',name=re.compile('^ガ ga'))).to_be_visible()
 page.get_by_role('navigation',name='Хүснэгтийн хэсэг').get_by_role('button',name='Нийлмэл').click();expect(chart.get_by_role('button',name=re.compile('^キャ kya'))).to_be_visible()
 page.get_by_role('navigation',name='Үсэг').get_by_role('button',name='ひらがな').click()
 page.get_by_role('button',name='Шалгалт өгөх').click();kana_test=page.get_by_role('dialog',name='Шалгалт');expect(kana_test.get_by_role('button',name='Эхлэх · 20 асуулт')).to_be_visible()
 kana_test.get_by_role('button',name='Болих').click();expect(kana_test).to_be_hidden();page.get_by_role('button',name='Шалгалт өгөх').click()
 kana_test.get_by_role('group',name='Асуулт').get_by_role('button',name='Бүгд').click();expect(kana_test.get_by_role('button',name='Эхлэх · 46 асуулт')).to_be_visible()
 kana_test.get_by_role('group',name='Үсэг').get_by_role('button',name='Хоёулаа').click();expect(kana_test.get_by_role('button',name='Эхлэх · 92 асуулт')).to_be_visible()
 sections=kana_test.get_by_role('group',name='Хэсэг');sections.get_by_role('button',name=re.compile('^Үндсэн')).click()
 expect(kana_test.get_by_role('button',name='Хэсэг сонгоно уу')).to_be_disabled()
 sections.get_by_role('button',name=re.compile('^Нийлмэл')).click();expect(kana_test.get_by_role('button',name='Эхлэх · 66 асуулт')).to_be_visible()
 # All 66 combined kana of both scripts: the first answered wrong (the answer is shown), the rest right from the chart files.
 romaji_of={w['term']:w['romaji'] for deck in ['kana-hiragana','kana-katakana'] for w in deck_words(deck)}
 with page.expect_response(lambda r:'/api/labs/words/kana-hiragana/review' in r.url) as hira, page.expect_response(lambda r:'/api/labs/words/kana-katakana/review' in r.url) as kata:
  kana_test.get_by_role('button',name='Эхлэх · 66 асуулт').click()
  for i in range(66):
   expect(page.get_by_text(f'{i+1} / 66',exact=True)).to_be_visible()
   right=romaji_of[page.locator('[data-kana]').inner_text().strip()];options=page.get_by_role('group',name='Хариултууд').get_by_role('button')
   expect(options).to_have_count(4)
   if i==0:
    wrong=next(k for k in range(4) if options.nth(k).inner_text()[1:].strip()!=right);options.nth(wrong).click();expect(page.get_by_text('Зөв хариулт:')).to_be_visible()
    page.get_by_role('button',name='Дараах').click()
   else:
    page.get_by_role('group',name='Хариултууд').get_by_role('button',name=right,exact=True).click()
    if i<65: page.keyboard.press('Enter')
 expect(page.get_by_role('heading',name='Гайхалтай!')).to_be_visible();expect(page.locator('#kana-result-heading + p')).to_have_text('65 / 66')
 assert hira.value.ok and kata.value.ok and len(hira.value.json()['words'])==33 and len(kata.value.json()['words'])==33,(hira.value.status,kata.value.status)
 expect(page.get_by_text('Явц хадгалагдлаа.')).to_be_visible()
 # The missed letter comes back alone; then the chart shows the saved progress.
 page.get_by_role('button',name='Алдсанаа давтах').click();expect(page.get_by_text('1 / 1',exact=True)).to_be_visible()
 page.get_by_role('group',name='Хариултууд').get_by_role('button',name=romaji_of[page.locator('[data-kana]').inner_text().strip()],exact=True).click()
 expect(page.locator('#kana-result-heading + p')).to_have_text('1 / 1');expect(page.get_by_text('Явц хадгалагдлаа.')).to_be_visible()
 page.get_by_role('button',name='Буцах').click();expect(page.locator('table')).to_be_visible()
 page.reload();page.get_by_role('navigation',name='Хүснэгтийн хэсэг').get_by_role('button',name='Нийлмэл').click()
 expect(page.locator('table [data-box="1"]')).to_have_count(33)
 assert basic.request.post(REVIEW.format('kana-hiragana'),headers=ORIGIN,data={'results':[{'id':first_id,'grade':'good'}]}).status==400,'deck word on the kana chart'
 page.screenshot(path=str(ART/'language-kana-desktop.png'))
 # Pinyin: tones, chart cells play their example character, the tone drill saves through the route.
 page.goto(BASE+'/labs/pinyin');expect(page.get_by_role('heading',name='Pinyin · аялгуу')).to_be_visible()
 expect(page.locator('button[aria-label*="аялгуу"]')).to_have_count(5);expect(page.get_by_text('3 + 3 → 2 + 3')).to_be_visible()
 sections=page.get_by_role('navigation',name='Хүснэгтийн хэсэг');sections.get_by_role('button',name='ü').click()
 page.locator('table').get_by_role('button',name='xue',exact=True).click();expect(page.locator('p[aria-live]').first).to_contain_text('xu')
 sections.get_by_role('button',name='a · o · e').click();page.locator('table').get_by_role('button',name='zhi',exact=True).click()
 page.screenshot(path=str(ART/'language-pinyin-desktop.png'))
 with page.expect_response(lambda r:'/api/labs/words/hsk-tones/review' in r.url) as hit:
  page.get_by_role('button',name='Эхлэх').click();expect(page.get_by_role('heading',name='Зөв аялгууг сонго')).to_be_visible();run_drill(page)
 assert hit.value.ok and len(hit.value.json()['words'])==10,hit.value.status
 expect(page.get_by_text(re.compile('Явц хадгалагдлаа'))).to_be_visible()
 page.get_by_role('button',name='Дуусгах').click();expect(page.get_by_role('heading',name='Pinyin · аялгуу')).to_be_visible()
 # Phone: one column, no sideways scroll.
 page.set_viewport_size({'width':390,'height':844});page.goto(BASE+'/labs/words/jlpt-n5')
 expect(page.get_by_role('heading',name='JLPT N5',exact=True)).to_be_visible()
 assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1'),'no horizontal page scroll'
 page.screenshot(path=str(ART/'language-decks-phone.png'),full_page=False)
 page.goto(BASE+'/workspace/workshop?exam=jlpt');assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1')
 for path,name in [('/labs/kana','kana'),('/labs/pinyin','pinyin'),('/labs/words/jlpt-kanji-n4','kanji')]:
  page.goto(BASE+path);expect(page.locator('h1')).to_be_visible()
  if path=='/labs/pinyin': page.get_by_role('navigation',name='Хүснэгтийн хэсэг').get_by_role('button',name='i',exact=True).click()
  assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1'),path+': no horizontal page scroll'
  page.screenshot(path=str(ART/f'language-{name}-phone.png'),full_page=True)
 # JLPT Workshop tests (2026-12-01): ten 文法・読解 and ten 聴解 papers behind the JLPT plan. Cards on the two workshop pages,
 # a reading paper taken to its marked result, a listening paper whose recordings open at the start, and the API's guards.
 page.set_viewport_size({'width':1280,'height':900});JT=BASE+'/api/labs/jlpt-tests/'
 paper=json.loads((ROOT/'src'/'modules'/'jlpt-tests'/'tests'/'reading-n4-02.json').read_text(encoding='utf-8'))
 key={q['id']:q['answer'] for g in paper['groups'] for s in g['sets'] for q in s['questions']};assert len(key)==29
 outsider=browser.new_context();signup(outsider,'No JLPT');subscribe(outsider,'hsk_basic')
 assert outsider.request.patch(JT+'jlpt-reading-n4-02',headers=ORIGIN,data={'action':'start','timed':True,'attempts':0}).status==403
 assert outsider.request.get(JT+'jlpt-listening-n5-01/audio?clip=q01').status==403
 op=outsider.new_page();op.goto(BASE+'/labs/reading/jlpt/n4-02');expect(op.get_by_text('JLPT багцад багтана').first).to_be_visible();assert op.locator('[data-start]').count()==0;outsider.close()
 page.goto(BASE+'/labs/listening/jlpt');expect(page.locator('[data-jlpt-test^="jlpt-listening-"]')).to_have_count(10)
 page.goto(BASE+'/labs/reading/jlpt');expect(page.locator('[data-jlpt-test^="jlpt-reading-"]')).to_have_count(10)
 page.locator('[data-jlpt-test="jlpt-reading-n4-02"]').click();expect(page).to_have_url(BASE+'/labs/reading/jlpt/n4-02')
 assert '"explanation"' not in page.content() and '"answer"' not in page.content()
 assert basic.request.patch(JT+'jlpt-reading-n4-02',data={'action':'start','timed':True,'attempts':0}).status==403,'origin'
 assert basic.request.patch(JT+'jlpt-reading-n4-02',headers=ORIGIN,data={'action':'save','answers':{},'attempts':0}).status==409,'not started'
 assert basic.request.patch(JT+'jlpt-reading-n9-01',headers=ORIGIN,data={'action':'retry','attempts':0}).status==404
 page.locator('[data-start]').click();expect(page.get_by_role('timer')).to_be_visible()
 assert basic.request.patch(JT+'jlpt-reading-n4-02',headers=ORIGIN,data={'action':'save','answers':{'q01':7},'attempts':0}).status==400
 assert basic.request.patch(JT+'jlpt-reading-n4-02',headers=ORIGIN,data={'action':'save','answers':{},'attempts':0,'result':{}}).status==400
 pages=page.get_by_role('navigation',name='Хуудсууд').get_by_role('button').count();count=0
 for at in range(pages):
  for item in page.locator('.jlpt-item').all():
   qid=item.get_attribute('id')[3:];count+=1;item.locator('label').nth(key[qid] if count>3 else (key[qid]+1)%4).click()
  if at<pages-1: page.locator('[data-next]').click()
 assert count==29;expect(page.get_by_text('29/29 хариулсан')).to_be_visible()
 page.wait_for_timeout(1200);page.reload();expect(page.get_by_text('29/29 хариулсан')).to_be_visible()
 page.once('dialog',lambda dialog:dialog.accept());page.locator('[data-submit],[data-submit-early]').first.click()
 expect(page.get_by_role('status',name='Дүн')).to_contain_text('26/29');expect(page.get_by_text('Зөв хариулт:').first).to_be_visible()
 page.screenshot(path=str(ART/'jlpt-test-reading-result.png'),full_page=True)
 page.goto(BASE+'/labs/reading/jlpt');expect(page.locator('[data-jlpt-test="jlpt-reading-n4-02"] em')).to_have_text('26/29')
 LT=JT+'jlpt-listening-n4-03';assert basic.request.get(LT+'/audio?clip=q01').status==403,'recordings open at the start'
 page.goto(BASE+'/labs/listening/jlpt/n4-03');assert 'transcript' not in page.content()
 page.get_by_role('checkbox').uncheck();page.locator('[data-start]').click();expect(page.locator('[data-practice-audio]')).to_be_visible();assert page.locator('audio[controls]').count()==0
 clip=basic.request.get(LT+'/audio?clip=q01',headers={'Range':'bytes=0-9'});assert clip.status==206 and clip.headers['content-type']=='audio/mpeg'
 assert basic.request.get(LT+'/audio?clip=q99').status==404 and basic.request.get(LT+'/audio').status==404
 # The shared player (2026-12-07) plays, changes speed, steps back and pauses.
 shared=page.locator('[data-practice-audio]').first;live="document.querySelector('[data-practice-audio] audio')"
 shared.get_by_role('button',name='Тоглуулах').click();page.wait_for_function("(()=>{const a="+live+";return !!a&&!a.paused&&a.currentTime>0.3;})()",timeout=15000)
 shared.get_by_label('Хурд').select_option('1.15');assert page.evaluate(live+".playbackRate")==1.15
 shared.get_by_role('button',name='5 секунд буцах').click();assert page.evaluate(live+".currentTime")<0.6
 shared.get_by_role('button',name='Түр зогсоох').click();assert page.evaluate(live+".paused")
 expect(page.get_by_role('navigation',name='Хуудсууд').get_by_role('button')).to_have_count(28)
 page.locator('.jlpt-item label').first.click();page.once('dialog',lambda dialog:dialog.accept());page.locator('[data-submit-early]').click()
 expect(page.get_by_role('status',name='Дүн')).to_contain_text('/28');expect(page.locator('[data-practice-audio]').first).to_be_visible();assert page.locator('audio[controls]').count()==0
 expect(page.locator('[data-set] [lang="ja"] p').first).to_be_visible()
 page.set_viewport_size({'width':390,'height':800});assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1'),'JLPT test result: no horizontal page scroll'
 page.screenshot(path=str(ART/'jlpt-test-listening-phone.png'),full_page=True)
 # Exam mode (the clock on): the once-only recording shows the same bar and takes no input (2026-12-07).
 page.set_viewport_size({'width':1280,'height':900});page.goto(BASE+'/labs/listening/jlpt/n4-04');page.locator('[data-start]').click()
 bar=page.locator('[data-locked-audio]');begin=page.locator('[data-play]');expect(bar.or_(begin)).to_be_visible()
 if begin.count(): begin.click()
 expect(bar).to_be_visible();expect(bar.locator('input[type=range]')).to_be_disabled()
 assert bar.locator('button,select').count()==0 and page.locator('[data-practice-audio]').count()==0 and page.locator('audio[controls]').count()==0
 page.wait_for_function("(()=>{const a=document.querySelector('audio');return !!a&&!a.paused&&a.currentTime>0.3;})()",timeout=15000)
 # Paused from outside the page (a media key, a headset button), the once-only recording offers a button and carries on
 # from where it stopped, behind the same locked bar (2026-12-07).
 page.wait_for_function("document.querySelector('audio').currentTime>1.2",timeout=15000)
 stopped=page.evaluate("(()=>{const a=document.querySelector('audio');a.pause();return a.currentTime;})()")
 expect(begin).to_be_visible();expect(begin).to_have_text('Үргэлжлүүлэх');begin.click()
 page.wait_for_function("(at)=>{const a=document.querySelector('audio');return !!a&&!a.paused&&a.currentTime>=at;}",arg=stopped,timeout=15000)
 expect(bar).to_be_visible();assert bar.locator('button,select').count()==0
 # HSK Workshop tests (2026-12-02): ten 阅读 and ten 听力 papers behind the HSK plan. Cards on the two workshop pages, a reading
 # paper taken to its marked result, a listening paper whose recordings open at the start, the pinyin switch and the API's guards.
 page.set_viewport_size({'width':1280,'height':900});HT=BASE+'/api/labs/hsk-tests/'
 paper=json.loads((ROOT/'src'/'modules'/'hsk-tests'/'tests'/'reading-2-03.json').read_text(encoding='utf-8'))
 key={q['id']:q['answer'] for g in paper['groups'] for s in g['sets'] for q in s['questions']};assert len(key)==25
 outsider=browser.new_context();signup(outsider,'No HSK');subscribe(outsider,'jlpt_basic')
 assert outsider.request.patch(HT+'hsk-reading-2-03',headers=ORIGIN,data={'action':'start','timed':True,'attempts':0}).status==403
 assert outsider.request.get(HT+'hsk-listening-1-02/audio?clip=q01').status==403
 op=outsider.new_page();op.goto(BASE+'/labs/reading/hsk/hsk2-03');expect(op.get_by_text('HSK багцад багтана').first).to_be_visible();assert op.locator('[data-start]').count()==0;outsider.close()
 page.goto(BASE+'/labs/listening/hsk');expect(page.locator('[data-hsk-test^="hsk-listening-"]')).to_have_count(10)
 page.goto(BASE+'/labs/reading/hsk');expect(page.locator('[data-hsk-test^="hsk-reading-"]')).to_have_count(10)
 page.locator('[data-hsk-test="hsk-reading-2-03"]').click();expect(page).to_have_url(BASE+'/labs/reading/hsk/hsk2-03')
 assert '"explanation"' not in page.content() and '"answer"' not in page.content()
 assert basic.request.patch(HT+'hsk-reading-2-03',data={'action':'start','timed':True,'attempts':0}).status==403,'origin'
 assert basic.request.patch(HT+'hsk-reading-2-03',headers=ORIGIN,data={'action':'save','answers':{},'attempts':0}).status==409,'not started'
 assert basic.request.patch(HT+'hsk-reading-3-01',headers=ORIGIN,data={'action':'retry','attempts':0}).status==404
 page.locator('[data-start]').click();expect(page.get_by_role('timer')).to_be_visible()
 assert basic.request.patch(HT+'hsk-reading-2-03',headers=ORIGIN,data={'action':'save','answers':{'q01':6},'attempts':0}).status==400
 assert basic.request.patch(HT+'hsk-reading-2-03',headers=ORIGIN,data={'action':'save','answers':{},'attempts':0,'result':{}}).status==400
 expect(page.locator('.hsk-picture-grid img')).to_have_count(6);assert page.locator('.hsk-picture-grid img').first.evaluate('i=>i.complete&&i.naturalWidth>0')
 pages=page.get_by_role('navigation',name='Хуудсууд').get_by_role('button').count();count=0;assert pages==5
 for at in range(pages):
  for item in page.locator('.hsk-item').all():
   qid=item.get_attribute('id')[3:];count+=1;labels=item.locator('label');labels.nth(key[qid] if count>3 else (key[qid]+1)%labels.count()).click()
  if at<pages-1: page.locator('[data-next]').click()
 assert count==25;expect(page.get_by_text('25/25 хариулсан')).to_be_visible()
 page.wait_for_timeout(1200);page.reload();expect(page.get_by_text('25/25 хариулсан')).to_be_visible()
 page.once('dialog',lambda dialog:dialog.accept());page.locator('[data-submit],[data-submit-early]').first.click()
 expect(page.get_by_role('status',name='Дүн')).to_contain_text('22/25');expect(page.get_by_text('Зөв хариулт:').first).to_be_visible()
 page.screenshot(path=str(ART/'hsk-test-reading-result.png'),full_page=True)
 page.goto(BASE+'/labs/reading/hsk');expect(page.locator('[data-hsk-test="hsk-reading-2-03"] em')).to_have_text('22/25')
 LT=HT+'hsk-listening-1-02';assert basic.request.get(LT+'/audio?clip=q01').status==403,'recordings open at the start'
 page.goto(BASE+'/labs/listening/hsk/hsk1-02');assert 'transcript' not in page.content()
 page.get_by_role('checkbox').uncheck();page.locator('[data-start]').click();expect(page.locator('[data-practice-audio]')).to_be_visible();assert page.locator('audio[controls]').count()==0
 clip=basic.request.get(LT+'/audio?clip=q01',headers={'Range':'bytes=0-9'});assert clip.status==206 and clip.headers['content-type']=='audio/mpeg'
 assert basic.request.get(LT+'/audio?clip=p3',headers={'Range':'bytes=0-9'}).status==206
 assert basic.request.get(LT+'/audio?clip=q99').status==404 and basic.request.get(LT+'/audio').status==404
 expect(page.get_by_role('navigation',name='Хуудсууд').get_by_role('button')).to_have_count(16)
 expect(page.locator('.hsk-options-pictures img')).to_have_count(3)
 page.locator('.hsk-item label').first.click();page.once('dialog',lambda dialog:dialog.accept());page.locator('[data-submit-early]').click()
 expect(page.get_by_role('status',name='Дүн')).to_contain_text('/20');expect(page.locator('[data-practice-audio]').first).to_be_visible();assert page.locator('audio[controls]').count()==0
 expect(page.locator('[data-set] .hsk-pinyin').first).to_be_visible()
 page.locator('[data-pinyin]').click();expect(page.locator('[data-set] .hsk-pinyin')).to_have_count(0);expect(page.locator('[data-set] .hsk-han').first).to_be_visible()
 page.set_viewport_size({'width':390,'height':800});assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1'),'HSK test result: no horizontal page scroll'
 page.screenshot(path=str(ART/'hsk-test-listening-phone.png'),full_page=True)
 # TOPIK Workshop tests (2026-12-02): ten 읽기 and ten 듣기 papers behind the TOPIK plan. Cards on the two workshop pages, a reading
 # paper taken to its marked result, a listening paper whose recordings open at the start, its pictures and the API's guards.
 page.set_viewport_size({'width':1280,'height':900});TT=BASE+'/api/labs/topik-tests/'
 paper=json.loads((ROOT/'src'/'modules'/'topik-tests'/'tests'/'reading-2-02.json').read_text(encoding='utf-8'))
 key={q['id']:q['answer'] for g in paper['groups'] for s in g['sets'] for q in s['questions']};assert len(key)==25
 outsider=browser.new_context();signup(outsider,'No TOPIK');subscribe(outsider,'hsk_basic')
 assert outsider.request.patch(TT+'topik-reading-2-02',headers=ORIGIN,data={'action':'start','timed':True,'attempts':0}).status==403
 assert outsider.request.get(TT+'topik-listening-1-03/audio?clip=q01').status==403
 op=outsider.new_page();op.goto(BASE+'/labs/reading/topik/topik2-02');expect(op.get_by_text('TOPIK багцад багтана').first).to_be_visible();assert op.locator('[data-start]').count()==0;outsider.close()
 subscribe(basic,'topik_basic')
 page.goto(BASE+'/labs/listening/topik');expect(page.locator('[data-topik-test^="topik-listening-"]')).to_have_count(10)
 page.goto(BASE+'/labs/reading/topik');expect(page.locator('[data-topik-test^="topik-reading-"]')).to_have_count(10)
 page.locator('[data-topik-test="topik-reading-2-02"]').click();expect(page).to_have_url(BASE+'/labs/reading/topik/topik2-02')
 assert '"explanation"' not in page.content() and '"answer"' not in page.content()
 assert basic.request.patch(TT+'topik-reading-2-02',data={'action':'start','timed':True,'attempts':0}).status==403,'origin'
 assert basic.request.patch(TT+'topik-reading-2-02',headers=ORIGIN,data={'action':'save','answers':{},'attempts':0}).status==409,'not started'
 assert basic.request.patch(TT+'topik-reading-3-01',headers=ORIGIN,data={'action':'retry','attempts':0}).status==404
 page.locator('[data-start]').click();expect(page.get_by_role('timer')).to_be_visible()
 assert basic.request.patch(TT+'topik-reading-2-02',headers=ORIGIN,data={'action':'save','answers':{'q01':4},'attempts':0}).status==400
 assert basic.request.patch(TT+'topik-reading-2-02',headers=ORIGIN,data={'action':'save','answers':{},'attempts':0,'result':{}}).status==400
 pages=page.get_by_role('navigation',name='Хуудсууд').get_by_role('button').count();count=0;assert pages==12
 for at in range(pages):
  for item in page.locator('.topik-item').all():
   qid=item.get_attribute('id')[3:];count+=1;labels=item.locator('.topik-options label');assert labels.count()==4
   labels.nth(key[qid] if count>3 else (key[qid]+1)%4).click()
  if at==3: expect(page.locator('.topik-chart svg').first).to_be_visible();expect(page.locator('.topik-doc').first).to_be_visible()
  if at<pages-1: page.locator('[data-next]').click()
 assert count==25;expect(page.get_by_text('25/25 хариулсан')).to_be_visible()
 page.wait_for_timeout(1200);page.reload();expect(page.get_by_text('25/25 хариулсан')).to_be_visible()
 page.once('dialog',lambda dialog:dialog.accept());page.locator('[data-submit],[data-submit-early]').first.click()
 expect(page.get_by_role('status',name='Дүн')).to_contain_text('22/25');expect(page.get_by_text('Зөв хариулт:').first).to_be_visible()
 page.screenshot(path=str(ART/'topik-test-reading-result.png'),full_page=True)
 page.goto(BASE+'/labs/reading/topik');expect(page.locator('[data-topik-test="topik-reading-2-02"] em')).to_have_text('22/25')
 LT=TT+'topik-listening-1-03';assert basic.request.get(LT+'/audio?clip=q01').status==403,'recordings open at the start'
 page.goto(BASE+'/labs/listening/topik/topik1-03');assert 'transcript' not in page.content()
 page.get_by_role('checkbox').uncheck();page.locator('[data-start]').click();expect(page.locator('[data-practice-audio]')).to_be_visible();assert page.locator('audio[controls]').count()==0
 clip=basic.request.get(LT+'/audio?clip=q01',headers={'Range':'bytes=0-9'});assert clip.status==206 and clip.headers['content-type']=='audio/mpeg'
 assert basic.request.get(LT+'/audio?clip=q17',headers={'Range':'bytes=0-9'}).status==206,'a paired set is one recording'
 assert basic.request.get(LT+'/audio?clip=q18').status==404 and basic.request.get(LT+'/audio?clip=q99').status==404 and basic.request.get(LT+'/audio').status==404
 steps=page.get_by_role('navigation',name='Хуудсууд').get_by_role('button');expect(steps).to_have_count(18)
 steps.nth(10).click();expect(page.locator('.topik-options-pictures img')).to_have_count(4);page.wait_for_function("[...document.querySelectorAll('.topik-options-pictures img')].every(i=>i.complete&&i.naturalWidth>0)")
 steps.nth(16).click();expect(page.locator('.topik-item')).to_have_count(2)
 page.locator('.topik-item .topik-options label').first.click();page.once('dialog',lambda dialog:dialog.accept());page.locator('[data-submit-early]').click()
 expect(page.get_by_role('status',name='Дүн')).to_contain_text('/20');expect(page.locator('[data-practice-audio]').first).to_be_visible();assert page.locator('audio[controls]').count()==0
 expect(page.locator('b[lang="ko"]').first).to_be_visible()
 page.set_viewport_size({'width':390,'height':800});assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1'),'TOPIK test result: no horizontal page scroll'
 page.screenshot(path=str(ART/'topik-test-listening-phone.png'),full_page=True)
 basic.close()
 assert not errors,errors
 browser.close()
print('PASS: Workshop exam tabs (remembered, one exam at a time), JLPT/HSK decks paid only (free: locked tiles/page, 403), '
 'guest sign-in redirect and 401, Basic opens N5/HSK 1, 29 lessons, furigana toggle remembered, examples, card grade saved through '
 'the deck route and kept after reload, shared quiz with lessons, origin/deck/word/grade/shape/size guards, pinyin, romaji toggle, '
 'N5/N4 kanji decks (paid, on/kun readings, example words, no voice, lesson quiz saved), '
 'HSK characters as a «Ханз» tab in the word deck (pinyin, meaning, deck words, no voice; no character decks), '
 'Kana chart (romaji, katakana, sections, a test set up in a modal: 66 letters of both scripts with a miss and its retry, saved to both charts, paid), Pinyin (tones, chart, tone quiz saved, paid), deck quiz maker (kinds, count, remembered) and a 5-question quiz answered 100% and saved, phone layout, JLPT Workshop tests (20 cards, plan/origin/stage/shape guards, a reading paper marked 26/29, listening recordings open at the start, scripts after the end)')
