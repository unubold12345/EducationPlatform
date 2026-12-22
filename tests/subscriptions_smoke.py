import os
import re
import subprocess
from datetime import datetime
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright, expect
import smoke_context  # noqa: F401  New contexts start with the add-word tip set aside.
BASE=os.environ.get("TEST_BASE_URL","http://localhost:3001").rstrip("/")
ORIGIN={"Origin":BASE}
ROOT=Path(__file__).resolve().parent.parent
ART=ROOT/"artifacts";ART.mkdir(exist_ok=True)

def fixture(*args):
    return subprocess.check_output(["node","tests/subscription_fixture.mjs",*args],cwd=ROOT)

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    context=browser.new_context(color_scheme="dark",viewport={"width":1440,"height":1000})
    page=context.new_page();errors=[]
    page.on("pageerror",lambda error:errors.append(str(error)))
    # Guests never enter the Workspace (owner rule 2026-11-23): the plans page, its old address and a plan's purchase
    # page ask for sign-in; the plans page is then read with a free account.
    page.goto(BASE+"/plans")
    expect(page).to_have_url(BASE+"/login?next=%2Fworkspace%2Fplans")
    page.goto(BASE+"/workshops/ielts-writing-data")
    expect(page).to_have_url(BASE+"/login?next=%2Fworkshops%2Fielts-writing-data")
    assert context.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"ielts-academic-01"}).status==401
    assert context.request.post(BASE+"/api/mock-picks",headers=ORIGIN,data={"slug":"ielts-academic-01"}).status==401
    # Registration from a plan's purchase page returns to it.
    page.goto(BASE+"/subscribe/ielts_basic")
    expect(page).to_have_url(BASE+"/login?next=%2Fsubscribe%2Fielts_basic")
    page.get_by_role("link",name="Бүртгүүлэх",exact=True).click()
    page.mouse.move(0, 0)
    email="qa-sub-"+uuid4().hex[:12]+"@example.invalid"
    page.get_by_label("Нэр",exact=True).fill("Subscription QA")
    page.get_by_label("Имэйл",exact=True).fill(email)
    page.get_by_label("Нууц үг",exact=True).fill("Local-Test-"+uuid4().hex)
    page.get_by_role("button",name="Бүртгүүлэх",exact=True).click()
    expect(page).to_have_url(BASE+"/subscribe/ielts_basic",timeout=20000)
    page.goto(BASE+"/plans");page.wait_for_load_state("networkidle")
    expect(page).to_have_url(BASE+"/workspace/plans")
    expect(page.locator('.wsp-nav a[href="/workspace/plans"]')).to_have_attribute("aria-current","page")
    # One plan per exam (owner rule 2026-11-20), exam first, then tier: seven exam tabs, a 1 / 3 month switch, then the free
    # account beside that exam's Basic (and Pro for SAT, IELTS and TOEFL). An account with no goal starts on ЭЕШ.
    expect(page.locator(".pricing-exams .pricing-exam-name")).to_have_text(["ЭЕШ","SAT","IELTS","TOEFL","JLPT","HSK","TOPIK"])
    expect(page.locator('.pricing-exams a[data-exam="entrance"]')).to_have_attribute("aria-current","page")
    expect(page.locator('.pricing-length a[data-term="1"]')).to_have_attribute("aria-current","page")
    expect(page.locator(".pricing-card h3")).to_have_text(["Үнэгүй","ЭЕШ"])
    expect(page.locator(".pricing-price strong")).to_have_text(["₮0","₮19,900"])
    expect(page.locator('.pricing-card[data-program="entrance"]')).to_contain_text("Үгсийн санд 500 үг, файлаас 5 шалгалт")
    expect(page.locator('.pricing-card[data-program="entrance"]')).to_contain_text("800")
    # ЭЕШ list price ₮29,900 with the ₮19,900 launch sale (owner 2026-12-15), and a third length: the pass until the summer
    # 2027 exam, one price whatever day it is bought.
    expect(page.locator('.pricing-card[data-program="entrance"] .pricing-price s')).to_have_text("₮29,900")
    expect(page.locator(".pricing-length a")).to_have_text(["1 сар",re.compile(r"^3 сар"),"2027 ЭЕШ"])
    page.locator('.pricing-length a[data-term="season"]').click()
    expect(page).to_have_url(BASE+"/workspace/plans?exam=entrance&term=season")
    expect(page.locator('.pricing-length a[data-term="season"]')).to_have_attribute("aria-current","page")
    expect(page.locator(".pricing-price strong")).to_have_text(["₮0","₮89,000"])
    season_card=page.locator('.pricing-card[data-program="entrance"]')
    expect(season_card.locator(".pricing-price")).to_contain_text("/ 2027 оны ЭЕШ дуустал")
    expect(season_card.locator(".pricing-term-note")).to_have_text(re.compile(r"^2027.*хүртэл · сард ойролцоогоор ₮\d{1,2},\d00$"))
    expect(season_card.locator(".pricing-price s")).to_have_count(0)
    expect(season_card.get_by_role("link",name="Багц сонгох",exact=False)).to_have_attribute("href","/subscribe/entrance?term=season")
    expect(page.locator(".pricing-table tfoot")).to_contain_text("Үнэ / 2027 оны ЭЕШ дуустал")
    page.screenshot(path=str(ART/"plans-desktop-dark-season.png"),full_page=True)
    # Only ЭЕШ has a pass: on another exam the address falls back to one month and the switch has two lengths.
    page.goto(BASE+"/workspace/plans?exam=topik&term=season")
    expect(page.locator(".pricing-length a")).to_have_count(2)
    expect(page.locator('.pricing-length a[data-term="1"]')).to_have_attribute("aria-current","page")
    expect(page.locator(".pricing-price strong")).to_have_text(["₮0","₮29,900"])
    expect(page.locator('.pricing-card[data-program="topik_basic"]')).to_contain_text("1,200")
    page.goto(BASE+"/workspace/plans")
    free=page.locator('.pricing-card[data-program="free"]')
    expect(free.get_by_role("heading",name="Үнэгүй",exact=True)).to_be_visible()
    expect(free).to_contain_text("AI кредит / сар")
    expect(free).to_contain_text("үнэгүй хагас mock")
    expect(free).to_contain_text("файлаас 5 шалгалт")
    expect(free.get_by_role("link",name="Үнэгүй mock үзэх",exact=False)).to_have_attribute("href","/exams/eesh")
    page.locator('.pricing-exams a[data-exam="ielts"]').click()
    expect(page).to_have_url(BASE+"/workspace/plans?exam=ielts")
    expect(page.locator('.pricing-exams a[data-exam="ielts"]')).to_have_attribute("aria-current","page")
    expect(page.locator(".pricing-card h3")).to_have_text(["Үнэгүй","IELTS Basic","IELTS Pro"])
    expect(page.locator(".pricing-price strong")).to_have_text(["₮0","₮39,900","₮59,900"])
    basic=page.locator('.pricing-card[data-program="ielts_basic"]')
    expect(basic).to_have_attribute("data-tier","basic")
    expect(basic).to_contain_text("1,500")
    expect(basic).to_contain_text("IELTS Academic-ийн бүх mock")
    expect(basic).to_contain_text("IELTS workshop")
    expect(basic).to_contain_text("Хязгааргүй өгөх")
    expect(basic).to_contain_text("Шинжээчийн эссэ үнэлгээ: сард 3")
    expect(basic).to_contain_text("Үгсийн санд 1,500 үг, файлаас 5 шалгалт")
    expect(basic.get_by_role("link",name="Багц сонгох",exact=False)).to_have_attribute("href","/subscribe/ielts_basic")
    pro=page.locator('.pricing-card[data-program="ielts_pro"]')
    expect(pro).to_have_attribute("data-featured","")
    expect(pro).to_contain_text("3,000")
    expect(pro).to_contain_text("Онооны таамаг")
    expect(pro).to_contain_text("Шинжээчийн эссэ үнэлгээ: сард 6")
    expect(pro).to_contain_text("Үгсийн санд 3,000 үг, файлаас 15 шалгалт")
    expect(page.locator(".pricing-table thead th")).to_have_text(["Багц","Үнэгүй","IELTS Basic","IELTS Pro"])
    expect(page.locator(".pricing-table tbody th",has_text="Онооны таамаг")).to_have_count(1)
    expect(page.locator(".pricing-table tbody th",has_text="Шинжээчийн эссэ үнэлгээ")).to_have_count(1)
    expect(page.locator("#pricing-compare-heading")).to_have_text("IELTS: харьцуулалт")
    page.screenshot(path=str(ART/"plans-desktop-dark.png"),full_page=True)
    # Three months: about 17% below three single months (owner request 2026-12-15), shown with the price a month.
    page.locator('.pricing-length a[data-term="3"]').click()
    expect(page).to_have_url(BASE+"/workspace/plans?exam=ielts&term=3")
    expect(page.locator('.pricing-length a[data-term="3"]')).to_have_attribute("aria-current","page")
    expect(page.locator('.pricing-length a[data-term="3"]')).to_contain_text("−17%")
    expect(page.locator(".pricing-price strong")).to_have_text(["₮0","₮99,900","₮149,900"])
    expect(page.locator(".pricing-term-note")).to_have_text(["Сард ₮33,300","Сард ₮50,000"])
    expect(basic.get_by_role("link",name="Багц сонгох",exact=False)).to_have_attribute("href","/subscribe/ielts_basic?term=3")
    expect(page.locator(".pricing-table tfoot")).to_contain_text("Үнэ / 3 сар")
    expect(page.locator(".pricing-table tfoot")).to_contain_text("₮149,900")
    page.screenshot(path=str(ART/"plans-desktop-dark-3m.png"),full_page=True)
    # The length stays when the exam changes; JLPT, HSK and TOPIK have one plan, no Pro, no coaching or expert rows.
    page.locator('.pricing-exams a[data-exam="jlpt"]').click()
    expect(page).to_have_url(BASE+"/workspace/plans?exam=jlpt&term=3")
    expect(page.locator(".pricing-card h3")).to_have_text(["Үнэгүй","JLPT"])
    expect(page.locator(".pricing-price strong")).to_have_text(["₮0","₮49,900"])
    expect(page.locator('.pricing-card[data-program="jlpt_basic"]')).to_contain_text("JLPT N5, N4-ийн бүх mock")
    expect(page.locator('.pricing-card[data-program="jlpt_basic"]')).to_contain_text("Унших workshop")
    expect(page.locator('.pricing-card[data-tier="pro"]')).to_have_count(0)
    expect(page.locator(".pricing-table tbody th",has_text="Онооны таамаг")).to_have_count(0)
    expect(page.locator(".pricing-table tbody th",has_text="Шинжээчийн")).to_have_count(0)
    retired='.pricing-card[data-program="ielts"], .pricing-card[data-program="sat"], .pricing-card[data-program="language"], .pricing-card[data-program="language_basic"], .pricing-card[data-program^="english_"], .pricing-card[data-program^="asian_"]'
    for exam,titles in [("sat",["Үнэгүй","SAT Basic","SAT Pro"]),("toefl",["Үнэгүй","TOEFL Basic","TOEFL Pro"]),("hsk",["Үнэгүй","HSK"]),("topik",["Үнэгүй","TOPIK"]),("entrance",["Үнэгүй","ЭЕШ"])]:
        page.goto(BASE+"/workspace/plans?exam="+exam)
        expect(page.locator(".pricing-card h3")).to_have_text(titles)
        expect(page.locator(retired)).to_have_count(0)
    page.goto(BASE+"/workspace/plans?exam=sat")
    expect(page.locator('.pricing-card[data-program="sat_pro"]')).to_contain_text("SAT сэдвийн 10 асуултын дасгал")
    expect(page.locator('.pricing-card[data-program="sat_pro"]')).not_to_contain_text("эссэ")
    # Anything else in the address falls back to ЭЕШ for one month.
    page.goto(BASE+"/workspace/plans?exam=..%2Fadmin&term=12")
    expect(page.locator('.pricing-exams a[data-exam="entrance"]')).to_have_attribute("aria-current","page")
    expect(page.locator('.pricing-length a[data-term="1"]')).to_have_attribute("aria-current","page")
    expect(page.locator("#credits")).to_contain_text("Кредит")
    expect(page.locator(".pricing-single").last).to_contain_text("7 хоног")
    # The retired plans are not sold: their checkout pages are gone.
    for program in ["ielts","sat","language_basic","language","english_basic","english_pro","asian_basic","asian_pro"]:
        assert context.request.get(BASE+"/subscribe/"+program).status==404,program
    page.goto(BASE+"/workshops/ielts-writing-data")
    expect(page.locator(".program-gate")).to_be_visible()
    expect(page.locator(".program-gate")).to_contain_text("IELTS Basic багцаар IELTS Writing & Speaking workshop")
    expect(page.locator('.program-gate > a')).to_have_attribute("href","/workspace/workshop")
    expect(page.locator('.wsp-nav a[href="/workspace/workshop"]')).to_have_attribute("aria-current","page")
    expect(page.locator(".site-header")).to_be_hidden()
    assert "Commuting in a fictional town" not in page.content()
    page.get_by_role("link",name="Сарын эрх нээх",exact=False).click()
    expect(page).to_have_url(BASE+"/subscribe/ielts_basic",timeout=20000)
    # Plan purchase opens inside the Workspace, under its Plans tab, without the site header.
    expect(page.locator('.wsp-nav a[href="/workspace/plans"]')).to_have_attribute("aria-current","page")
    expect(page.locator(".site-header")).to_be_hidden()
    expect(page.locator(".checkout-summary")).to_contain_text("IELTS Academic-ийн бүх mock")
    expect(page.locator(".subscribe-terms a")).to_have_count(2)
    expect(page.locator('.subscribe-terms a[data-term="1"]')).to_have_attribute("aria-current","page")
    expect(page.locator(".checkout-total")).to_contain_text("₮39,900")
    user_id=context.request.get(BASE+"/api/auth/get-session").json()["user"]["id"]
    page.get_by_role("button",name="Амжилтгүй төлбөр турших",exact=True).click()
    expect(page.locator(".subscription-payment .error-message")).to_contain_text("амжилтгүй")
    assert context.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"ielts-academic-01"}).status==402
    assert context.request.post(BASE+"/api/mock-picks",headers=ORIGIN,data={"slug":"ielts-academic-01"}).status==402,"no plan, no pick"
    # The server prices the order; a client amount, owner, status or any length but 1 or 3 months is refused.
    for payload in [{"program":"ielts_basic","amountMnt":1},{"program":"ielts_basic","userId":"other"},{"program":"ielts_basic","status":"PAID"},
                    {"program":"ielts_basic","months":2},{"program":"ielts_basic","months":"3"},{"program":"ielts_basic","months":12},{"program":"ielts_basic","months":None},{"program":"ielts_basic","months":3.0001},
                    {"program":"ielts_basic","shownMnt":"39900"},{"program":"ielts_basic","shownMnt":-1},{"program":"ielts_basic","shownMnt":39900.5},{"program":"ielts_basic","shownMnt":None}]:
        assert context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data=payload).status==400,payload
    # The price on the page is only compared: another price now stops the order and names the amount charged now.
    old_page=context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"ielts_basic","shownMnt":1})
    assert old_page.status==409 and old_page.json()["amountMnt"]==39900,old_page.text()
    assert context.request.post(BASE+"/api/subscriptions/orders",headers={"Origin":"https://untrusted.invalid"},data={"program":"ielts_basic"}).status==403
    for program in ["all","ielts","sat","language_basic","language","english_basic","english_pro","asian_basic","asian_pro"]:
        assert context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":program}).status==404,program
        assert context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":program,"months":3}).status==404,program
    with page.expect_response(lambda response:"/api/subscriptions/orders/" in response.url and response.url.endswith("/confirm")) as first_paid:
        page.get_by_role("button",name="Сарын эрх нээх",exact=False).click()
    first_receipt=first_paid.value.json()
    expect(page.locator(".subscription-receipt")).to_contain_text("Бодит мөнгө суутгаагүй")
    expect(page.locator(".subscription-receipt .button")).to_have_attribute("href","/exams/ielts")
    page.screenshot(path=str(ART/"subscription-paid.png"),full_page=True)
    page.goto(BASE+"/workshops/ielts-writing-data")
    expect(page.locator(".workshop-response")).to_be_visible()
    expect(page.locator('.wsp-nav a[href="/workspace/workshop"]')).to_have_attribute("aria-current","page")
    page.get_by_label("Хариултаа бичнэ үү").fill("A workshop response written inside the Workspace.")
    page.get_by_role("button",name="Өөрийгөө шалгах",exact=False).click()
    expect(page.locator(".self-review")).to_be_visible()
    page.screenshot(path=str(ART/"subscription-language-workshop.png"),full_page=True)
    # IELTS Basic opens IELTS only (owner rule 2026-11-20): the TOEFL labs still list their mocks, but a TOEFL skill sends
    # the student to the mock page to buy it; SAT, ЭЕШ, JLPT, HSK and TOPIK stay closed, mocks and workshops alike. Checked
    # before any timed sitting opens.
    page.goto(BASE+"/labs/toefl-listening")
    expect(page.locator('.wsp-nav a[href="/workspace/workshop"]')).to_have_attribute("aria-current","page")
    expect(page.locator('a[data-mock^="toefl-"][data-locked]')).to_have_count(12)
    expect(page.locator('a[data-mock="toefl-01"]')).to_have_attribute("href","/exams/toefl-01")
    expect(page.locator('a[href^="/labs/mock/listening/toefl-"]')).to_have_count(0)
    page.goto(BASE+"/labs/mock/listening/toefl-01")
    expect(page).to_have_url(BASE+"/exams/toefl-01")
    page.goto(BASE+"/labs/toefl-reading")
    expect(page.locator('a[data-mock^="toefl-"][data-locked]')).to_have_count(12)
    expect(page.locator('a[href^="/labs/mock/reading/toefl-"]')).to_have_count(0)
    assert context.request.get(BASE+"/labs/mock/writing/ielts-academic-01").status==404,"IELTS writing is not a lab"
    page.goto(BASE+"/labs/mock/writing/toefl-01")
    expect(page).to_have_url(BASE+"/exams/toefl-01")
    for slug in ["toefl-01","sat-full-01","jlpt-n5-01","hsk1-mock-01","topik1-mock-01"]:
        assert context.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":slug}).status==402,slug
        assert context.request.get(BASE+"/api/exam-practice/"+slug).status==402,slug
    page.goto(BASE+"/labs/mock/reading/jlpt-n5-01")
    expect(page).to_have_url(BASE+"/exams/jlpt-n5-01")
    for path,plan in [("/labs/reading/jlpt","JLPT"),("/labs/reading/hsk","HSK"),("/labs/reading/topik","TOPIK"),("/labs/writing/hsk","HSK"),("/labs/writing/topik","TOPIK"),("/labs/listening/jlpt","JLPT"),("/labs/listening/hsk","HSK"),("/labs/listening/topik","TOPIK")]:
        page.goto(BASE+path)
        expect(page.get_by_text(plan+" багцад багтана",exact=False).first).to_be_visible()
    # IELTS Basic opens every IELTS mock with no picking, and its practice mode; ЭЕШ stays closed.
    assert context.request.get(BASE+"/api/exam-practice/ielts-academic-01").status==200,"practice on every covered mock"
    assert context.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"eesh-math-2024-m1"}).status==402
    for bad in [{},{"slug":""},{"slug":"x"*81},{"slug":"ielts-academic-01","extra":1}]:
        assert context.request.post(BASE+"/api/mock-picks",headers=ORIGIN,data=bad).status==400,bad
    assert context.request.post(BASE+"/api/mock-picks",headers={"Origin":"https://untrusted.invalid"},data={"slug":"ielts-academic-01"}).status==403
    assert context.request.post(BASE+"/api/mock-picks",headers=ORIGIN,data={"slug":"no-such-mock"}).status==404
    assert context.request.post(BASE+"/api/mock-picks",headers=ORIGIN,data={"slug":"eesh-math-2024-m1"}).status==402,"ЭЕШ is not in IELTS"
    assert context.request.post(BASE+"/api/mock-picks",headers=ORIGIN,data={"slug":"toefl-02"}).status==402,"TOEFL is not in IELTS"
    page.goto(BASE+"/exams/ielts-academic-01")
    expect(page.locator(".mock-pick")).to_have_count(0)
    expect(page.locator(".exam-preflight .status")).to_contain_text("Эрх нээлттэй")
    expect(page.get_by_role("link",name="Дадлагын горим нээх",exact=False)).to_be_visible()
    page.screenshot(path=str(ART/"subscription-plan-briefing.png"),full_page=True)
    opened=context.request.post(BASE+"/api/mock-picks",headers=ORIGIN,data={"slug":"ielts-academic-01"}).json()
    assert opened["kind"]=="plan","an open mock needs and uses no pick"
    mock=context.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"ielts-academic-01"})
    assert mock.status==200
    mock_id=mock.json()["id"]
    # One timed sitting at a time (2026-12-07). Access is checked first (402), so a mock the plan opens is refused only
    # because Academic 01 is open: 409 with the way back to it. That is how the lines below show a plan opens a mock.
    def opens(slug):
        answer=context.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":slug})
        return answer.status==409 and answer.json().get("open")=="/exams/attempts/"+mock_id
    assert opens("ielts-academic-03"),"every other IELTS mock opens too"
    page.goto(BASE+"/checkout/ielts-academic-01")
    expect(page.get_by_role("heading",name="Сарын багцад багтсан.")).to_be_visible()
    # A signed-in student starts on the exam of their plan, its tab marked and its card active.
    page.goto(BASE+"/workspace/plans")
    expect(page.locator('.pricing-exams a[data-exam="ielts"]')).to_have_attribute("aria-current","page")
    expect(page.locator('.pricing-exams a[data-exam="ielts"]')).to_have_attribute("data-owned","")
    expect(page.locator('.pricing-exams a[data-owned]')).to_have_count(1)
    active_card=page.locator('.pricing-card[data-program="ielts_basic"]')
    expect(active_card).to_have_attribute("data-active","")
    expect(active_card.locator(".status")).to_contain_text("Идэвхтэй")
    expect(active_card.get_by_role("link",name="1 сар сунгах",exact=False)).to_have_attribute("href","/subscribe/ielts_basic")
    expect(page.locator('.pricing-card[data-program="ielts_basic"] .pricing-picks')).to_have_count(0)
    # Renewal order/confirmation is idempotent and adds exactly one month once.
    orders=page.evaluate("""async()=>Promise.all([1,2].map(async()=>{const r=await fetch('/api/subscriptions/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({program:'ielts_basic'})});return await r.json()}))""")
    assert orders[0]["id"]==orders[1]["id"] and orders[0]["amountMnt"]==39900
    order_id=orders[0]["id"]
    # A three-month order is its own open order at the three-month price; { months: 1 } is the monthly one.
    quarter=context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"ielts_basic","months":3}).json()
    assert quarter["amountMnt"]==99900 and quarter["id"]!=order_id,quarter
    assert context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"ielts_basic","months":1}).json()["id"]==order_id
    other=browser.new_context()
    assert other.request.post(BASE+"/api/auth/sign-up/email",headers=ORIGIN,data={"name":"Other subscription QA","email":"qa-sub-other-"+uuid4().hex[:10]+"@example.invalid","password":"Local-Test-"+uuid4().hex}).status==200
    assert other.request.post(BASE+"/api/subscriptions/orders/"+order_id+"/confirm",headers=ORIGIN,data={"decision":"success"}).status==404
    assert other.request.post(BASE+"/api/subscriptions/orders/"+quarter["id"]+"/confirm",headers=ORIGIN,data={"decision":"success"}).status==404
    assert other.request.get(BASE+"/api/mock-attempts/"+mock_id).status==404
    receipts=page.evaluate("""async id=>Promise.all([1,2].map(async()=>{const r=await fetch('/api/subscriptions/orders/'+id+'/confirm',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({decision:'success'})});return await r.json()}))""",order_id)
    assert receipts[0]["status"]==receipts[1]["status"]=="PAID"
    assert receipts[0]["periodEnd"]==receipts[1]["periodEnd"]
    assert receipts[0]["periodStart"]==first_receipt["periodEnd"]
    repeat=context.request.post(BASE+"/api/subscriptions/orders/"+order_id+"/confirm",headers=ORIGIN,data={"decision":"success"}).json()
    assert repeat["periodEnd"]==receipts[0]["periodEnd"]
    # Paying the three-month order adds three billing months after the current end, once.
    quarter_paid=[context.request.post(BASE+"/api/subscriptions/orders/"+quarter["id"]+"/confirm",headers=ORIGIN,data={"decision":"success"}).json() for _ in range(2)]
    assert quarter_paid[0]["status"]=="PAID" and quarter_paid[0]["amountMnt"]==99900 and quarter_paid[0]["periodEnd"]==quarter_paid[1]["periodEnd"],quarter_paid
    assert quarter_paid[0]["periodStart"]==receipts[0]["periodEnd"],quarter_paid
    days=(datetime.fromisoformat(quarter_paid[0]["periodEnd"].replace("Z","+00:00"))-datetime.fromisoformat(quarter_paid[0]["periodStart"].replace("Z","+00:00"))).days
    assert 88<=days<=92,days
    page.goto(BASE+"/workspace/plans?exam=ielts&term=3")
    expect(page.locator('.pricing-card[data-program="ielts_basic"]').get_by_role("link",name="3 сар сунгах",exact=False)).to_have_attribute("href","/subscribe/ielts_basic?term=3")
    # The renewal keeps the open sitting and the access.
    assert context.request.get(BASE+"/api/mock-attempts/"+mock_id).status==200
    # The ЭЕШ plan opens every ЭЕШ mock with no picks.
    order=context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"entrance"}).json()
    assert order["amountMnt"]==19900
    paid=context.request.post(BASE+"/api/subscriptions/orders/"+order["id"]+"/confirm",headers=ORIGIN,data={"decision":"success"})
    assert paid.status==200 and paid.json()["status"]=="PAID"
    assert opens("eesh-math-2024-m1")
    # The ЭЕШ pass: the server prices it and sets its last day (31 July 2027, Ulaanbaatar); an active month is extended to
    # that day, and a second pass, which would add nothing, is refused. No other plan has one; the page sends no date.
    for bad in [{"program":"entrance","months":"season","until":"2030-01-01T00:00:00.000Z"},{"program":"entrance","months":"season","amountMnt":100},{"program":"entrance","months":"year"}]:
        assert context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data=bad).status==400,bad
    for none in ["topik_basic","ielts_pro","language"]:
        assert context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":none,"months":"season"}).status==404,none
    page.goto(BASE+"/subscribe/entrance?term=season")
    expect(page.locator('.subscribe-terms a')).to_have_count(3)
    expect(page.locator('.subscribe-terms a[data-term="season"]')).to_have_attribute("aria-current","page")
    expect(page.locator('.subscribe-terms a[data-term="season"]')).to_contain_text("₮89,000")
    expect(page.locator('.subscribe-terms a[data-term="season"]')).to_contain_text(re.compile(r"сараар авахаас ₮\d{2,3},\d00 хямд"))
    expect(page.locator(".subscribe-terms a").first).to_contain_text("₮29,900")
    expect(page.locator(".subscribe-terms a").first).to_contain_text("₮19,900")
    expect(page.locator(".checkout-total")).to_contain_text("2027 оны ЭЕШ дуустал")
    expect(page.locator(".checkout-total strong")).to_contain_text("₮89,000")
    expect(page.locator(".checkout-pay")).to_have_text(re.compile(r"^2027.* хүртэл сунгах · ₮89,000$"))
    page.screenshot(path=str(ART/"subscribe-season.png"),full_page=True)
    # Phones: the pass fits the checkout and the plans page, where it is the third choice of the length switch.
    desktop=page.viewport_size
    for width in [390,320]:
        for route in ["/subscribe/entrance?term=season","/workspace/plans?exam=entrance&term=season"]:
            page.set_viewport_size({"width":width,"height":844});page.goto(BASE+route);page.wait_for_load_state("networkidle")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(route,width)
            if route.startswith("/workspace"):
                expect(page.locator('.pricing-length a[data-term="season"]')).to_have_attribute("aria-current","page")
                assert page.evaluate("(()=>{const r=[...document.querySelectorAll('.pricing-length a')].map(a=>a.getBoundingClientRect());return r.length===3&&r.every(b=>Math.abs(b.top-r[0].top)<1&&b.height<40)})()"),(route,width)
                expect(page.get_by_role("link",name=re.compile(r"^2027.* хүртэл сунгах"))).to_have_attribute("href","/subscribe/entrance?term=season")
            if width==390:page.screenshot(path=str(ART/("subscribe-season-mobile.png" if route.startswith("/subscribe") else "plans-mobile-dark-season.png")),full_page=True)
    page.set_viewport_size(desktop);page.goto(BASE+"/subscribe/entrance?term=season")
    page.locator(".checkout-pay").click()
    # The page is drawn again without the pass, which is now owned; the receipt stays and still names it.
    expect(page.locator(".subscribe-terms a")).to_have_count(2)
    expect(page.locator(".subscription-receipt h2")).to_have_text(re.compile(r"^2027.* хүртэлх эрх нээгдлээ\.$"))
    expect(page.locator(".subscription-receipt")).to_contain_text("₮89,000")
    expect(page.locator(".subscription-receipt")).to_contain_text("2027.07.31 · 23:59")
    expect(page.locator(".subscription-receipt .renew-again")).to_have_count(0)
    again=context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"entrance","months":"season"})
    assert again.status==409 and "шаардлагагүй" in again.json()["error"],again.text()
    # So the pages stop offering it: the checkout and the plans page fall back to one month.
    page.goto(BASE+"/subscribe/entrance?term=season")
    expect(page.locator('.subscribe-terms a')).to_have_count(2)
    expect(page.locator(".checkout-total strong")).to_contain_text("₮19,900")
    page.goto(BASE+"/workspace/plans?exam=entrance&term=season")
    expect(page.locator(".pricing-length a")).to_have_count(2)
    expect(page.locator(".pricing-price strong")).to_have_text(["₮0","₮19,900"])
    assert opens("eesh-math-2024-m1")
    # A month bought after the pass is added after its last day, as for any renewal.
    after=context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"entrance"}).json()
    assert after["amountMnt"]==19900 and after["until"] is None,after
    after_paid=context.request.post(BASE+"/api/subscriptions/orders/"+after["id"]+"/confirm",headers=ORIGIN,data={"decision":"success"}).json()
    assert after_paid["periodStart"]=="2027-07-31T15:59:59.999Z" and after_paid["periodEnd"].startswith("2027-08-31T15:59:59"),after_paid
    # Practice access passes (no 402). The open IELTS sitting closes only that mock's own practice (403).
    assert context.request.get(BASE+"/api/exam-practice/eesh-physics-2024-p1").status==200
    open_sitting=context.request.get(BASE+"/api/exam-practice/ielts-academic-01")
    assert open_sitting.status==403 and "хугацаатай өгч байна" in open_sitting.json()["error"],open_sitting.text()
    page.goto(BASE+"/workspace/profile")
    expect(page.locator(".subscription-row")).to_have_count(2)
    page.screenshot(path=str(ART/"profile-subscriptions.png"),full_page=True)
    fixture("expire",user_id,"ielts_basic")
    assert context.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"ielts-academic-02"}).status==402
    assert context.request.post(BASE+"/api/mock-picks",headers=ORIGIN,data={"slug":"ielts-academic-02"}).status==402
    assert context.request.get(BASE+"/api/exam-practice/ielts-academic-01").status==402,"practice ended with the plan"
    assert context.request.get(BASE+"/api/mock-attempts/"+mock_id).status==200
    assert context.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"ielts-academic-01"}).json()["id"]==mock_id
    page.goto(BASE+"/workshops/ielts-writing-data")
    expect(page.locator(".program-gate")).to_be_visible()
    # A plan of a retired kind bought before 2026-11-13 keeps its rules until it ends: every IELTS mock, the workshops, no picks.
    fixture("legacy",user_id,"ielts")
    assert opens("ielts-academic-05")
    assert context.request.get(BASE+"/api/exam-practice/ielts-academic-07").status==200
    assert context.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"sat-full-02"}).status==402
    page.goto(BASE+"/workshops/ielts-writing-data")
    expect(page.locator(".workshop-response")).to_be_visible()
    page.goto(BASE+"/workspace/profile")
    legacy=page.locator(".subscription-row").filter(has_text="IELTS (хуучин багц)")
    expect(legacy.get_by_role("link",name="Шинэ багц сонгох",exact=True)).to_have_attribute("href","/workspace/plans")
    fixture("expire",user_id,"ielts")
    # A retired Гадаад хэл plan keeps every non-ЭЕШ mock and workshop until it ends, JLPT included, and an exam's Basic is not
    # sold on top of it (owner rule 2026-11-19).
    fixture("legacy",user_id,"language")
    assert opens("jlpt-n5-02"),"a retired Гадаад хэл plan still opens JLPT"
    page.goto(BASE+"/labs/reading/jlpt")
    # The plan passes, and the open timed sitting does not close the workshop (owner 2026-12-15).
    expect(page.get_by_role("heading",level=1)).to_be_visible()
    expect(page.get_by_text("багцад багтана",exact=False)).to_have_count(0)
    expect(page.get_by_text("Цагтай шалгалт явагдаж байхад",exact=False)).to_have_count(0)
    over_legacy=context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"ielts_basic"})
    assert over_legacy.status==409 and "Гадаад хэл Pro" in over_legacy.json()["error"],over_legacy.text()
    page.goto(BASE+"/workspace/profile")
    old=page.locator(".subscription-row").filter(has_text="Гадаад хэл Pro (хуучин багц)")
    expect(old.get_by_role("link",name="Шинэ багц сонгох",exact=True)).to_have_attribute("href","/workspace/plans")
    fixture("expire",user_id,"language")
    # A retired Англи хэл Basic (owner rule 2026-11-20) keeps SAT, IELTS and TOEFL until it ends; the plans page marks those
    # exams' tabs (its written notice was removed on owner request, 2026-11-26).
    fixture("legacy",user_id,"english_basic")
    for slug in ["toefl-02","sat-full-03","ielts-academic-04"]:
        picked=context.request.post(BASE+"/api/mock-picks",headers=ORIGIN,data={"slug":slug})
        assert picked.ok and picked.json()["kind"]=="plan",(slug,picked.text())
    assert context.request.post(BASE+"/api/mock-picks",headers=ORIGIN,data={"slug":"jlpt-n5-03"}).status==402,"Англи хэл never opened JLPT"
    page.goto(BASE+"/workspace/plans?exam=toefl")
    expect(page.locator(".pricing-legacy")).to_have_count(0)
    for exam in ["entrance","sat","ielts","toefl"]:
        expect(page.locator(f'.pricing-exams a[data-exam="{exam}"]')).to_have_attribute("data-owned","")
    expect(page.locator('.pricing-exams a[data-owned]')).to_have_count(4)
    fixture("expire",user_id,"english_basic")
    # Explicit renewal after expiry restores the plan.
    page.goto(BASE+"/subscribe/ielts_basic")
    expect(page.locator(".subscription-current")).to_contain_text("ХУГАЦАА ДУУССАН")
    page.get_by_role("button",name="Сарын эрх нээх",exact=False).click()
    expect(page.locator(".subscription-receipt")).to_be_visible()
    assert opens("ielts-academic-02"),"the renewed plan opens every mock again"
    # Three months of IELTS Pro bought on the page: the length switch, its price, and three billing months on payment.
    page.goto(BASE+"/subscribe/ielts_pro")
    page.locator('.subscribe-terms a[data-term="3"]').click()
    expect(page).to_have_url(BASE+"/subscribe/ielts_pro?term=3")
    expect(page.locator('.subscribe-terms a[data-term="3"]')).to_have_attribute("aria-current","page")
    expect(page.locator('.subscribe-terms a[data-term="3"]')).to_contain_text("сард ₮50,000 · 17% хэмнэнэ")
    expect(page.locator(".checkout-total")).to_contain_text("3 календарь сар")
    expect(page.locator(".checkout-total")).to_contain_text("₮149,900")
    page.screenshot(path=str(ART/"subscribe-3-months.png"),full_page=True)
    with page.expect_response(lambda response:"/api/subscriptions/orders/" in response.url and response.url.endswith("/confirm")) as pro_paid:
        page.get_by_role("button",name="3 сарын эрх нээх · ₮149,900",exact=True).click()
    pro_receipt=pro_paid.value.json()
    expect(page.locator(".subscription-receipt h2")).to_have_text("3 сарын эрх нээгдлээ.")
    expect(page.locator(".subscription-receipt")).to_contain_text("₮149,900")
    days=(datetime.fromisoformat(pro_receipt["periodEnd"].replace("Z","+00:00"))-datetime.fromisoformat(pro_receipt["periodStart"].replace("Z","+00:00"))).days
    assert pro_receipt["amountMnt"]==149900 and 88<=days<=92,(pro_receipt,days)
    # A Basic is not sold on top of an active Pro of its exam, for either length; other exams' plans are.
    for months in [1,3]:
        blocked=context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"ielts_basic","months":months})
        assert blocked.status==409 and "IELTS Pro" in blocked.json()["error"],blocked.text()
    toefl_order=context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"toefl_basic"})
    assert toefl_order.status==200 and toefl_order.json()["amountMnt"]==39900,toefl_order.text()
    sat_order=context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"sat_basic","months":3})
    assert sat_order.status==200 and sat_order.json()["amountMnt"]==74900,sat_order.text()
    page.goto(BASE+"/workshops/ielts-writing-data")
    expect(page.locator(".workshop-response")).to_be_visible()
    for route in ["/workspace/plans","/workspace/plans?exam=ielts&term=3","/workspace/plans?exam=topik","/subscribe/entrance","/subscribe/ielts_basic","/subscribe/ielts_pro?term=3","/labs/toefl-reading","/exams/sat-full-01","/workspace/profile","/workspace"]:
        for width in [1440,390,320]:
            page.set_viewport_size({"width":width,"height":844});page.goto(BASE+route);page.wait_for_load_state("networkidle")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(route,width)
            # Phones (owner 2026-12-10): the seven exam tabs are one rail that fits the screen; nothing scrolls sideways.
            if width<700 and route.startswith("/workspace/plans"):assert page.evaluate("(sel=>{const n=document.querySelector(sel),r=[...n.querySelectorAll('a')].map(a=>a.getBoundingClientRect());return n.scrollWidth<=n.clientWidth&&r.length===7&&r.every(b=>Math.abs(b.top-r[0].top)<1&&b.left>=0&&b.right<=innerWidth&&b.width>=36)})('.pricing-exams')"),(route,width)
            # The credit box on a phone: three packs side by side, equal in size, and the buy button the full width.
            if width<700 and route.startswith("/workspace/plans"):assert page.evaluate("(()=>{const p=[...document.querySelectorAll('#credits .pricing-packs button')].map(b=>b.getBoundingClientRect()),u=document.querySelector('#credits .pricing-packs'),b=document.querySelector('#credits .pricing-topup-buy .button');return p.length===3&&p.every(r=>Math.abs(r.top-p[0].top)<1&&Math.abs(r.height-p[0].height)<1&&Math.abs(r.width-p[0].width)<1)&&(!b||Math.abs(b.getBoundingClientRect().width-u.getBoundingClientRect().width)<1)})()"),(route,width)
            if width==390 and route=="/workspace/plans?exam=ielts&term=3":page.screenshot(path=str(ART/"plans-mobile-dark.png"),full_page=True)
            if width==390 and route=="/exams/sat-full-01":page.screenshot(path=str(ART/"subscription-plan-mobile.png"),full_page=True)
    page.emulate_media(color_scheme="light");page.goto(BASE+"/workspace/plans?exam=ielts");page.wait_for_load_state("networkidle")
    page.screenshot(path=str(ART/"plans-mobile-light.png"),full_page=True)
    assert not errors,errors
    browser.close()
print("PASS: plans per exam (free, ЭЕШ, SAT/IELTS/TOEFL Basic and Pro, JLPT, HSK, TOPIK) picked by exam tab then tier, 1 and 3 month prices, the ЭЕШ pass to the summer 2027 exam, retired IELTS/SAT/Гадаад хэл/Англи хэл plans honoured until they end and never sold, IELTS Basic opening every IELTS mock, its practice and workshops with no picks while TOEFL, SAT, ЭЕШ, JLPT/HSK/TOPIK stay closed, Basic refused on top of its Pro for either length, decline, tamper/origin/owner/length checks, idempotent one- and three-month renewal, a three-month Pro bought on the page, expiry/restoration, saved-attempt continuation and mobile plans/profile")
