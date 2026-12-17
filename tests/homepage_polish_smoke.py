"""Homepage (2026-12-10 design): exam-name headline, exam explorer with 1-7 keys, sample question, Workspace, prices, questions;
reduced motion/no JS, themes/mobile, Speaking discovery/return path and Google-link recovery UI."""
import json
import os
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright, expect
import smoke_context  # noqa: F401  New contexts start with the add-word tip set aside.
BASE=os.environ.get('TEST_BASE_URL','http://localhost:3001').rstrip('/')
ART=Path(__file__).resolve().parent.parent/'artifacts'
NAMES=['SAT','IELTS','TOEFL','ЭЕШ','JLPT','HSK','TOPIK']
HREFS=['/exams/sat','/exams/ielts','/exams/toefl','/exams/eesh','/exams/jlpt','/exams/hsk','/exams/topik']
def visible_panels(page):return page.evaluate("[...document.querySelectorAll('#programs [role=tabpanel]')].filter(e=>getComputedStyle(e).display!=='none').map(e=>e.id)")
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    for theme in ['light','dark']:
        context=browser.new_context(color_scheme=theme,viewport={'width':1440,'height':950})
        # The site is dark unless light was chosen (2026-12-10); a saved choice drives each pass.
        context.add_init_script("localStorage.setItem('education-theme',%r)"%theme)
        page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.add_init_script("window.motionLog=[];const animate=Element.prototype.animate;Element.prototype.animate=function(...args){window.motionLog.push({className:this.className,keyframes:args[0]});return animate.apply(this,args)}")
        page.route('**/api/labs/ielts-speaking/warm',lambda route:route.fulfill(status=200,body='{}'))
        page.goto(BASE);page.wait_for_load_state('networkidle')
        assert page.locator('html').get_attribute('data-theme')==theme
        # No sketches, aura or grid behind the page since 2026-11-25 (owner: no templated look).
        expect(page.locator('.education-backdrop, .home-sketches, .home-atmosphere')).to_have_count(0)
        # The headline is the seven exam names, each linking to its exams and carrying its mock count.
        names=page.locator('.hx-names a')
        expect(names).to_have_count(7)
        for index,(name,href) in enumerate(zip(NAMES,HREFS)):
            expect(names.nth(index)).to_have_attribute('href',href)
            assert names.nth(index).inner_text().startswith(name),(index,names.nth(index).inner_text())
        expect(page.locator('.hx-badge')).to_have_attribute('href','#programs')
        # Pointing at one name dims the others (Linear's hero), on devices that can hover.
        page.wait_for_timeout(1300)
        names.nth(2).hover();page.wait_for_timeout(450)
        assert page.evaluate("[...document.querySelectorAll('.hx-names a')].map(a=>+getComputedStyle(a).opacity)")==[.22,.22,1,.22,.22,.22,.22]
        page.mouse.move(0,0)
        # Removed 2026-12-04 (owner): closing call to action, Lexlab card, Free / single-mock rows, payment note, Workspace photo.
        expect(page.locator('.home-close, .lawtest, .home-plan-extra, .home-note, .home-workshop-photo')).to_have_count(0)
        # The product films, the hero's link to them and the plan-limits table were removed (owner 2026-11-27).
        expect(page.locator('video, #demos, .home-films, .home-hero-watch, .home-compare')).to_have_count(0)
        expect(page.locator('.site-header nav a[href="/#programs"]')).to_be_visible()
        # Exam explorer: one panel at a time, chosen from the list, with the arrow keys, or with 1-7 while it is on screen.
        tabs=page.locator('#programs [role=tab]')
        expect(tabs).to_have_count(7)
        expect(page.locator('#programs [role=tabpanel]')).to_have_count(7)
        assert visible_panels(page)==['program-sat']
        page.keyboard.press('5');assert visible_panels(page)==['program-sat'],'keys act only while the explorer is on screen'
        page.locator('#programs').scroll_into_view_if_needed();page.wait_for_timeout(300)
        page.keyboard.press('5');assert visible_panels(page)==['program-jlpt']
        expect(page.locator('#program-jlpt')).to_contain_text('N5')
        expect(tabs.nth(4)).to_have_attribute('aria-selected','true')
        tabs.nth(3).click();assert visible_panels(page)==['program-entrance']
        expect(page.locator('#program-entrance')).to_contain_text('Математик, физик, хими')
        page.keyboard.press('ArrowDown');assert visible_panels(page)==['program-jlpt']
        assert page.evaluate('document.activeElement.id')=='program-tab-jlpt'
        expect(page.locator('#program-jlpt a').first).to_have_attribute('href','/exams/jlpt')
        # Section bars are drawn to scale: SAT's four modules and its break add up to its 2 h 24 min.
        tabs.nth(0).click()
        assert page.evaluate("[...document.querySelectorAll('#program-sat .hx-bar li')].map(li=>+li.style.getPropertyValue('--m')).reduce((a,b)=>a+b,0)")==144
        # Prices by exam (owner requests 2026-12-15): SAT ₮29,900 / ₮49,900, IELTS and TOEFL ₮39,900 / ₮59,900, ЭЕШ (on sale from
        # ₮29,900), JLPT and HSK ₮19,900, TOPIK ₮29,900.
        rows=page.locator('.hx-price-row:not(.hx-price-head)')
        expect(rows).to_have_count(7)
        expect(rows.locator('a strong')).to_have_text(['₮29,900','₮49,900']+['₮39,900','₮59,900']*2+['₮19,900']*3+['₮29,900'])
        expect(rows.first.locator('a').first).to_have_attribute('href','/subscribe/sat_basic')
        expect(rows.nth(3).locator('a').first).to_have_attribute('href','/subscribe/entrance')
        expect(page.locator('.hx-price-none')).to_have_count(4)
        expect(page.locator('.hx-labs a')).to_have_count(8)
        expect(page.locator('.hx-tools > li')).to_have_count(4)
        first_question=page.locator('.hx-faq-list details').first
        first_question.locator('summary').click()
        expect(first_question).to_have_attribute('open','')
        expect(first_question.locator('p')).to_be_visible()
        first_question.locator('summary').click()
        # The sample question: pick an exam, answer, see the key and explanation, try again.
        sample=page.locator('.home-try')
        sample.get_by_role('tab',name='JLPT',exact=True).click()
        expect(sample.get_by_role('tab',name='JLPT',exact=True)).to_have_attribute('aria-selected','true')
        expect(sample.locator('.home-try-prompt')).to_contain_text('コーヒー')
        sample.locator('.home-try-options button').nth(1).click()
        expect(sample.locator('.home-try-verdict')).to_have_text('Буруу. Зөв хариулт: 1.')
        expect(sample.locator('.home-try-options button[data-state="right"]')).to_contain_text('のみます')
        expect(sample.locator('.home-try-next a')).to_have_attribute('href','/exams/jlpt')
        sample.get_by_role('button',name='Дахин бодох',exact=True).click()
        expect(sample.locator('.home-try-verdict')).to_have_count(0)
        section=page.locator('.hx-labs a[href="/labs/ielts-speaking"]')
        section.scroll_into_view_if_needed()
        # Sections do not fade and slide in on scroll (2026-11-25); only the headline rises in once, in CSS.
        assert page.evaluate("window.motionLog.length") == 0
        expect(section).to_be_visible()
        page.evaluate('window.scrollTo(0,0)')
        page.screenshot(path=str(ART/f'home-polish-{theme}-desktop.png'),full_page=True)
        assert not errors, errors
        # Guests never enter the Workspace (owner rule 2026-11-23): the lab link leads to sign-in and back to the lab.
        section.click();expect(page).to_have_url(BASE+'/login?next=%2Flabs%2Fielts-speaking')
        # Real local email sign-up: the successful redirect returns to Speaking, not dashboard.
        page.locator('.auth-switch a[href^="/register"]').click()
        page.get_by_label('Нэр',exact=True).fill('Homepage QA')
        page.get_by_label('Имэйл',exact=True).fill('qa-home-'+uuid4().hex[:12]+'@example.invalid')
        page.get_by_label('Нууц үг',exact=True).fill('Homepage-Test-'+uuid4().hex)
        page.get_by_role('button',name='Бүртгүүлэх',exact=True).click()
        expect(page).to_have_url(BASE+'/labs/ielts-speaking',timeout=20000)
        page.goto(BASE+'/workspace/profile');expect(page.get_by_role('button',name='Google холбох',exact=True)).to_be_visible()
        # UI failure recovery uses a mocked link response; OAuth policy has separate in-memory tests.
        page.route('**/api/auth/link-social',lambda route:route.fulfill(status=400,content_type='application/json',body=json.dumps({'message':'Unable to link','code':'TEST_FAILURE'})))
        page.get_by_role('button',name='Google холбох',exact=True).click()
        expect(page.locator('.google-connection [role="alert"]')).to_be_visible()
        expect(page.get_by_role('button',name='Google холбох',exact=True)).to_be_enabled()
        context.close()
        context=browser.new_context(color_scheme=theme,reduced_motion='reduce')
        context.add_init_script("localStorage.setItem('education-theme',%r)"%theme)
        page=context.new_page()
        for width in [390,320]:
            page.set_viewport_size({'width':width,'height':844})
            for route in ['/', '/programs/ielts','/login?error=account_not_linked','/workspace/profile?error=email_does_not_match']:
                page.goto(BASE+route);page.wait_for_load_state('networkidle')
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(theme,width,route)
                if route=='/':
                    assert page.evaluate('document.getAnimations().length')==0
                    # Phones: the headline fits the screen; the explorer's seven exams and the sample question's seven tabs
                    # are one row each, the way the Workshop tab rail reads.
                    assert page.evaluate("[...document.querySelectorAll('.hx-names a')].every(a=>{const r=a.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth})"),(theme,width)
                    for row in ['#programs [role=tab]','.home-try-tabs button']:assert page.evaluate("(sel=>{const r=[...document.querySelectorAll(sel)].map(a=>a.getBoundingClientRect());return r.length===7&&r.every(b=>Math.abs(b.top-r[0].top)<1&&b.left>=0&&b.right<=innerWidth)})(%r)"%row),(theme,width,row)
                    assert page.evaluate("[...document.querySelectorAll('.hx-price-row')].every(r=>r.scrollWidth<=r.clientWidth)"),(theme,width)
                    assert page.evaluate('document.documentElement.scrollHeight')<6800,(theme,width)
                    page.evaluate('window.scrollTo(0,0)')
                    page.screenshot(path=str(ART/f'home-polish-{theme}-{width}.png'),full_page=True)
                if route=='/login?error=account_not_linked':
                    expect(page.locator('.auth-card .error-message[role="alert"]')).to_contain_text('Google холбох')
                    expect(page.locator('.auth-card a[href="/verify-email"]')).to_have_count(0)
        page.goto(BASE+'/programs/ielts');expect(page.locator('.speaking-invitation a')).to_have_attribute('href','/labs/ielts-speaking')
        context.close()
    # Without JavaScript every exam panel shows, one below another, and the list that switches them is hidden.
    context=browser.new_context(java_script_enabled=False)
    page=context.new_page();page.goto(BASE)
    expect(page.locator('.hx-names')).to_be_visible();expect(page.locator('.hx-meta')).to_be_visible();expect(page.locator('.hx-labs a[href="/labs/ielts-speaking"]')).to_be_visible()
    expect(page.locator('video, .home-compare')).to_have_count(0)
    expect(page.locator('#programs .hx-list')).to_be_hidden()
    for panel in ['sat','ielts','toefl','entrance','jlpt','hsk','topik']:expect(page.locator('#program-'+panel)).to_be_visible()
    expect(page.locator('.hx-price-row:not(.hx-price-head)')).to_have_count(7)
    context.close();browser.close()
print('PASS: homepage (exam-name headline, explorer with keys and links, prices, sample question, Workspace; no films or limits table), reduced motion/no JS, themes/mobile, Speaking discovery/login return and Google linking UI recovery (mocked failure).')
