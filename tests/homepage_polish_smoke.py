"""Homepage motion/accessibility, Speaking discovery/return path and Google-link recovery UI."""
import json
import os
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright, expect
BASE=os.environ.get('TEST_BASE_URL','http://localhost:3001').rstrip('/')
ART=Path(__file__).resolve().parent.parent/'artifacts'
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    for theme in ['light','dark']:
        context=browser.new_context(color_scheme=theme,viewport={'width':1440,'height':950})
        page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.add_init_script("window.motionLog=[];const animate=Element.prototype.animate;Element.prototype.animate=function(...args){window.motionLog.push({className:this.className,keyframes:args[0]});return animate.apply(this,args)}")
        page.route('**/api/labs/ielts-speaking/warm',lambda route:route.fulfill(status=200,body='{}'))
        page.goto(BASE);page.wait_for_load_state('networkidle')
        # No sketches, aura or grid behind the page since 2026-11-25 (owner: no templated look).
        expect(page.locator('.education-backdrop, .home-sketches, .home-atmosphere')).to_have_count(0)
        expect(page.locator('.home-exam')).to_have_count(7)
        expect(page.locator('.launch-panel a')).to_have_count(7)
        # One plan per exam (owner rule 2026-11-20): each goal lists its exams' own Basic plans.
        expect(page.locator('.home-plan-name')).to_have_text(['ЭЕШ','SAT Basic','IELTS Basic','TOEFL Basic','JLPT','HSK','TOPIK'])
        expect(page.locator('.home-plan-price strong')).to_have_text(['₮29,900']*7)
        # Removed 2026-12-04 (owner): closing call to action, Lexlab card, Free / single-mock rows, payment note, Workspace photo.
        expect(page.locator('.home-close, .lawtest, .home-plan-extra, .home-note, .home-workshop-photo')).to_have_count(0)
        expect(page.locator('.home-path-plans .home-plan-link')).to_have_count(7)
        expect(page.locator('.home-path-plans .home-plan-link').first).to_have_attribute('href','/subscribe/entrance')
        expect(page.locator('#program-jlpt')).to_contain_text('N5')
        expect(page.locator('#program-entrance')).to_contain_text('Математик, физик, хими')
        expect(page.locator('.home-lab-card')).to_have_count(8)
        expect(page.locator('.home-tool-list > li')).to_have_count(4)
        expect(page.locator('.home-path-photo img')).to_have_count(3)
        # The product films, the hero's link to them and the plan-limits table were removed (owner 2026-11-27).
        expect(page.locator('video, #demos, .home-films, .home-hero-watch, .home-compare')).to_have_count(0)
        expect(page.locator('.home-page')).to_have_class('container home-page home-art-editorial')
        expect(page.locator('.site-header nav a[href="/#programs"]')).to_be_visible()
        first_question=page.locator('.home-question-list details').first
        first_question.locator('summary').click()
        expect(first_question).to_have_attribute('open','')
        expect(first_question.locator('p')).to_be_visible()
        first_question.locator('summary').click()
        # The hero's sample question: pick an exam, answer, see the key and explanation, try again.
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
        expect(page.locator('#program-jlpt a')).to_have_attribute('href','/exams/jlpt')
        section=page.locator('.home-lab-card[href="/labs/ielts-speaking"]')
        section.scroll_into_view_if_needed()
        # Sections no longer fade and slide in on scroll (2026-11-25).
        assert page.evaluate("window.motionLog.length") == 0
        expect(section).to_be_visible()
        page.evaluate('window.scrollTo(0,0)')
        page.screenshot(path=str(ART/f'home-polish-{theme}-desktop.png'),full_page=True)
        assert not errors, errors
        # Guests never enter the Workspace (owner rule 2026-11-23): the lab card leads to sign-in and back to the lab.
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
        page=context.new_page()
        for width in [390,320]:
            page.set_viewport_size({'width':width,'height':844})
            for route in ['/', '/programs/ielts','/login?error=account_not_linked','/workspace/profile?error=email_does_not_match']:
                page.goto(BASE+route);page.wait_for_load_state('networkidle')
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(theme,width,route)
                if route=='/':
                    assert page.evaluate('document.getAnimations().length')==0
                    page.evaluate('window.scrollTo(0,0)')
                    page.screenshot(path=str(ART/f'home-polish-{theme}-{width}.png'),full_page=True)
                if route=='/login?error=account_not_linked':
                    expect(page.locator('.auth-card .error-message[role="alert"]')).to_contain_text('Google холбох')
                    expect(page.locator('.auth-card a[href="/verify-email"]')).to_have_count(0)
        page.goto(BASE+'/programs/ielts');expect(page.locator('.speaking-invitation a')).to_have_attribute('href','/labs/ielts-speaking')
        context.close()
    context=browser.new_context(java_script_enabled=False)
    page=context.new_page();page.goto(BASE)
    expect(page.locator('.home-hero h1')).to_be_visible();expect(page.locator('.home-hero-facts')).to_be_visible();expect(page.locator('.home-lab-card[href="/labs/ielts-speaking"]')).to_be_visible()
    expect(page.locator('video, .home-compare')).to_have_count(0)
    expect(page.locator('.home-exam')).to_have_count(7)
    expect(page.locator('.home-plan')).to_have_count(7)
    assert page.locator('[data-reveal]').count()>=8
    context.close();browser.close()
print('PASS: homepage (sample question, exam structure, plans by goal; no films or limits table), reduced motion/no JS, themes/mobile, Speaking discovery/login return and Google linking UI recovery (mocked failure).')
