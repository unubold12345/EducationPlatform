import re
import os,json,csv,io
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright,expect
import smoke_context  # noqa: F401  New contexts start with the add-word tip set aside.
BASE=os.environ.get("TEST_BASE_URL","http://localhost:3001").rstrip("/")
ROOT=Path(__file__).resolve().parent.parent
ART=ROOT/"artifacts";ART.mkdir(exist_ok=True)
ORIGIN={"Origin":BASE}
demos=json.loads((ROOT/"src/data/demo-accounts.json").read_text(encoding="utf-8"))
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True)
    guest=browser.new_context()
    page=guest.new_page();page.goto(BASE+"/admin")
    expect(page).to_have_url(BASE+"/login?next=%2Fadmin")
    assert guest.request.post(BASE+"/api/admin",headers=ORIGIN,data={}).status==401
    assert guest.request.get(BASE+"/api/admin/export?kind=users").status==401
    student=browser.new_context()
    password="Admin-QA-"+uuid4().hex
    response=student.request.post(BASE+"/api/auth/sign-up/email",headers=ORIGIN,data={"email":"qa-admin-"+uuid4().hex[:12]+"@example.invalid","name":"=SUM(1,2)","password":password,"role":"admin","adminMembership":{"userId":"forged"}})
    assert response.ok,response.status
    target=response.json()["user"]["id"]
    for action in ["grant-month","expire-plan","revoke-sessions","review-content","suspend","unsuspend","add-note"]:
        assert student.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":action,"target":target,"reason":"Unauthorized attempt","program":"sat"}).status==403
    assert student.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-price","target":"sat","amount":100,"reason":"Unauthorized attempt"}).status==403
    assert student.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"grant-credits","target":target,"amount":500,"reason":"Unauthorized attempt"}).status==403
    assert student.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-credits","target":"free","amount":5000,"reason":"Unauthorized attempt"}).status==403
    assert student.request.post(BASE+"/api/admin/content/sat-full-01",headers=ORIGIN,data={"action":"fix","revision":0,"path":["stages",0,"questions",0],"patch":{"prompt":"x"},"reason":"Unauthorized attempt"}).status==403
    assert student.request.get(BASE+"/api/admin/export?kind=users").status==403
    member=student.new_page();member.goto(BASE+"/admin")
    expect(member.get_by_role("heading",name="Админ эрх шаардлагатай.")).to_be_visible()
    member.goto(BASE+"/admin/content/sat-full-01");assert member.locator(".admin-main").count()==0
    member.goto(BASE+"/admin/users/"+target);assert member.locator(".admin-main").count()==0
    admin=browser.new_context(viewport={"width":1440,"height":1000},color_scheme="light")
    assert admin.request.post(BASE+"/api/auth/sign-in/email",headers=ORIGIN,data={"email":demos[0]["email"],"password":demos[0]["password"]}).ok
    page=admin.new_page();errors=[];page.on("pageerror",lambda error:errors.append(str(error)))
    page.goto(BASE+"/workspace/profile");page.get_by_role("link",name="Удирдлагын төв",exact=True).click()
    expect(page.get_by_role("heading",name="Удирдлагын төв",exact=False)).to_be_visible()
    page.screenshot(path=str(ART/"admin-overview-light.png"),full_page=True)
    for tab in ["users","subscriptions","payments","attempts","usage","content","pricing","credits","audit","settings"]:
        page.goto(BASE+"/admin?tab="+tab);page.wait_for_load_state("networkidle")
        assert page.locator(".admin-main").count()==1
    # One job per tab: every sub-view has its own address and renders.
    for view in ["pricing&kind=sales","pricing&kind=credits","pricing&kind=packs","pricing&kind=history","credits&view=ledger","announcements&kind=sent","settings&kind=notes","usage&kind=exams","usage&kind=tools","usage&kind=days"]:
        page.goto(BASE+"/admin?tab="+view);page.wait_for_load_state("networkidle")
        assert page.locator(".admin-main").count()==1 and page.locator(".admin-subtabs a[aria-current=page]").count()==1,view
    # Usage report (2026-12-06): what students do, from existing tables. The account this run just registered is a test
    # account, so it is in the test-data figures: one more sign-up in the 7-day funnel and in today's row.
    page.goto(BASE+"/admin?tab=usage&data=test&filter=7")
    expect(page.locator(".admin-subtabs a[aria-current=page]")).to_have_text("Юүлүүр")
    expect(page.locator('.admin-data-scope[aria-label="Хугацаа"] a[aria-current=page]')).to_have_text("7 хоног")
    expect(page.locator(".admin-table-wrap tbody tr")).to_have_count(5)
    funnel=[int(text.replace(",","")) for text in page.locator(".admin-table-wrap tbody tr td:nth-child(2)").all_inner_texts()]
    assert funnel[0]>=1 and all(count<=funnel[0] for count in funnel),funnel
    expect(page.locator(".admin-table-wrap thead th")).to_have_count(3)
    expect(page.locator(".admin-table-wrap tbody tr").first.locator("td").nth(2)).to_have_text("100%")
    page.screenshot(path=str(ART/"admin-usage-funnel.png"),full_page=True)
    page.locator(".admin-subtabs a",has_text="Өдрөөр").click()
    expect(page.locator(".admin-table-wrap tbody tr")).to_have_count(7)
    assert int(page.locator(".admin-table-wrap tbody tr").first.locator("td").nth(1).inner_text().replace(",",""))>=1
    page.goto(BASE+"/admin?tab=usage&kind=days&filter=30");expect(page.locator(".admin-table-wrap tbody tr")).to_have_count(30)
    page.goto(BASE+"/admin?tab=usage&kind=tools&data=test&filter=90");page.wait_for_load_state("networkidle")
    page.screenshot(path=str(ART/"admin-usage-tools.png"),full_page=True)
    page.goto(BASE+"/admin?tab=usage&kind=exams&data=test&filter=90");page.wait_for_load_state("networkidle")
    page.screenshot(path=str(ART/"admin-usage-exams.png"),full_page=True)
    member.goto(BASE+"/admin?tab=usage");assert member.locator(".admin-main").count()==0
    assert admin.request.get(BASE+"/api/admin/content/sat-algebra").status==404
    assert page.goto(BASE+"/admin/content/sat-algebra").status==404
    page.goto(BASE+"/admin/content/sat-full-01")
    expect(page.locator(".admin-questions > li")).to_have_count(15)
    page.locator(".admin-questions > li").first.get_by_role("button",name="Засах").click()
    expect(page.locator(".admin-fix-form")).to_be_visible();expect(page.locator('.admin-fix-form input[aria-label^="Сонголт"]')).to_have_count(4)
    page.locator(".admin-questions > li").first.get_by_role("button",name="Хаах").click()
    # The other jobs on a content record are tabs: the full editor and the review status.
    page.locator(".admin-subtabs a",has_text="Бүтэн засварлагч").click();expect(page.locator(".content-editor")).to_be_visible()
    expect(page.locator(".admin-questions")).to_have_count(0)
    page.locator(".admin-subtabs a",has_text="Хяналт").click();expect(page.locator(".admin-action form")).to_be_visible()
    page.goto(BASE+"/admin/content/sat-full-02");expect(page.locator(".admin-fixer-bar span")).to_contain_text("асуулт")
    expect(page.locator(".admin-questions > li")).to_have_count(15);expect(page.locator(".admin-fixer .admin-pager button[aria-current=page]")).to_have_text("1")
    for key in ["sat-full-01","ielts-academic-01","ielts-writing-data"]+[f"sat-full-{n:02}" for n in range(2,10)]+[f"ielts-academic-{n:02}" for n in range(2,7)]:
        page.goto(BASE+"/admin/content/"+key);expect(page.locator(".admin-main")).to_be_visible()
    # The ЭЕШ mocks are ordinary editable mocks; the withdrawn official papers have no admin page.
    for key in ["eesh-math-2024-m1","eesh-math-2025-m5"]:
        page.goto(BASE+"/admin/content/"+key);expect(page.locator(".admin-main")).to_be_visible()
    for key in ["eec-math-2020-a","eec-english-2019-a","eesh-english-01"]:
        page.goto(BASE+"/admin/content/"+key);assert page.locator(".admin-main").count()==0
    member.goto(BASE+"/admin/content/eesh-math-2024-m1");assert member.locator(".admin-main").count()==0
    for subject in ["math","english"]:
        page.goto(BASE+"/admin/content/dornod-2026-"+subject+"-online-4")
        assert page.locator(".admin-main").count()==0
    page.goto(BASE+"/admin?tab=content");assert page.locator('a[href*="dornod-2026"]').count()==0
    assert admin.request.post(BASE+"/api/admin",headers={"Origin":"https://untrusted.invalid"},data={}).status==403
    for body in [{"action":"drop-db","target":target,"reason":"Invalid operation"},{"action":"grant-month","target":target,"program":"all","reason":"Unknown program"},{"action":"grant-month","target":target,"program":"sat","reason":"bad"},{"action":"grant-month","target":target,"program":"sat","reason":"Unknown fields","amountMnt":1}]:
        assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data=body).status==400
    assert admin.request.post(BASE+"/api/admin",headers={**ORIGIN,"Content-Type":"application/json"},data="x"*9000).status==413
    assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"grant-month","target":"missing-user","program":"ielts_pro","reason":"Missing user test"}).status==404
    # The retired IELTS, SAT, Англи хэл and Ази хэл plans are not sold or granted any more; an admin can still end one.
    for retired in ["sat","english_pro","asian_basic"]:
        assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"grant-month","target":target,"program":retired,"reason":"Retired plan grant"}).status==400,retired
    assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"expire-plan","target":target,"program":"ielts","reason":"No retired plan to end"}).status==404
    def mutate(action,**kwargs):
        response=admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":action,"target":target,"program":"entrance","reason":"Local admin browser verification",**kwargs})
        assert response.ok,(response.status,response.text())
    assert student.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"eesh-math-2023-m1"}).status==402
    mutate("grant-month")
    assert student.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"eesh-math-2023-m1"}).ok
    assert student.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"sat-full-01"}).status==402
    mutate("expire-plan")
    assert student.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"eesh-math-2023-m2"}).status==402
    page.goto(BASE+"/admin?tab=users&data=test&q="+response.json()["user"]["email"])
    expect(page.locator("tbody tr")).to_have_count(1)
    page.locator("tbody tr a").first.click();page.wait_for_url("**/admin/users/"+target)
    expect(page.locator(".admin-user-email")).to_have_text(response.json()["user"]["email"])
    expect(page.locator(".admin-table-wrap")).to_have_count(0)
    page.locator(".admin-subtabs a",has_text="Нэвтрэлт, үйлдэл").click();page.wait_for_url("**view=activity**")
    expect(page.locator(".admin-table-wrap tbody tr").last).to_contain_text("Бүртгүүлсэн")
    page.locator(".admin-subtabs a",has_text="Тойм").click();expect(page.locator(".admin-user-actions")).to_be_visible()
    page.on("dialog",lambda dialog:dialog.accept())
    page.locator(".admin-user-actions textarea").fill("Local admin UI verification note")
    page.get_by_role("button",name="Тэмдэглэл нэмэх").click()
    expect(page.locator(".admin-user-actions [role=status]")).to_contain_text("Хадгаллаа")
    expect(page.locator(".admin-log")).to_contain_text("Local admin UI verification note")
    # AI credits: a bonus for this month only, validated on the server and shown on the user record.
    for bad in [{"amount":0},{"amount":10001},{"amount":"25"},{"amount":2.5},{}]:
        assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"grant-credits","target":target,"reason":"Invalid grant check",**bad}).status==400,bad
    assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"grant-credits","target":"missing-user","amount":5,"reason":"Missing user grant"}).status==404
    page.locator(".admin-user-actions select[name=action]").select_option("grant-credits")
    page.locator(".admin-user-actions input[name=amount]").fill("25")
    page.locator(".admin-user-actions textarea").fill("Local credit grant verification")
    page.get_by_role("button",name="AI кредит олгох (энэ сар)").click()
    expect(page.locator(".admin-user-actions [role=status]")).to_contain_text("Хадгаллаа")
    page.reload();expect(page.locator(".admin-facts")).to_contain_text("урамшуулал 25")
    expect(page.locator(".admin-facts")).to_contain_text("125 / 125")
    page.goto(BASE+"/admin/users/"+target+"?view=credits");expect(page.locator(".admin-empty")).to_contain_text("AI үйлдэл хийгдээгүй")
    page.goto(BASE+"/admin/users/"+target+"?view=admin");expect(page.locator(".admin-table-wrap tbody")).to_contain_text("grant-credits")
    page.goto(BASE+"/admin?tab=credits&data=test");expect(page.locator(".admin-metrics")).to_contain_text("Бодит DeepSeek зардал")
    page.goto(BASE+"/admin?data=test");expect(page.locator(".admin-ai-strip")).to_contain_text("кредит")
    mutate("review-content",target="sat-full-01",status="IN_REVIEW")
    mutate("review-content",target="sat-full-01",status="PENDING",reason="Local smoke verification completed; independent editorial review remains pending")
    for kind in ["users","subscriptions","payments","credits","audit"]:
        exported=admin.request.get(BASE+"/api/admin/export?kind="+kind+"&data=test")
        assert exported.ok and "private, no-store" in exported.headers["cache-control"]
        assert not any(key in exported.text() for key in ["accessToken","refreshToken","password","sessionToken"])
        if kind=="users":assert "'=SUM(1,2)" in exported.text()
    assert admin.request.get(BASE+"/api/admin/export?kind=unknown").status==400
    page.goto(BASE+"/admin?tab=audit&q=Local%20admin%20browser")
    expect(page.locator("tbody tr").first).to_be_visible()
    mutate("revoke-sessions")
    revoked_session=student.request.get(BASE+"/api/auth/get-session")
    assert revoked_session.status==200,(revoked_session.status,revoked_session.text())
    assert revoked_session.json() is None,(revoked_session.status,revoked_session.text())
    assert student.request.post(BASE+"/api/admin",headers=ORIGIN,data={}).status==401
    # Suspension: refused at sign-in until lifted; admins and self cannot be suspended.
    email=response.json()["user"]["email"]
    assert student.request.post(BASE+"/api/auth/sign-in/email",headers=ORIGIN,data={"email":email,"password":password}).ok
    assert student.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"eesh-math-2024-m1"}).status==402
    mutate("suspend",reason="Local suspension verification")
    assert student.request.get(BASE+"/api/auth/get-session").json() is None
    refused=student.request.post(BASE+"/api/auth/sign-in/email",headers=ORIGIN,data={"email":email,"password":password})
    assert refused.status==403 and "ACCOUNT_SUSPENDED" in refused.text(),(refused.status,refused.text())
    assert student.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"eesh-math-2024-m1"}).status==401
    me=admin.request.get(BASE+"/api/auth/get-session").json()["user"]["id"]
    assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"suspend","target":me,"reason":"Self suspension attempt"}).status==400
    page.goto(BASE+"/admin/users/"+target);expect(page.locator(".admin-warning")).to_contain_text("Local suspension verification")
    page.goto(BASE+"/admin?tab=users&data=test&filter=suspended");expect(page.locator("tbody")).to_contain_text(email)
    mutate("unsuspend",reason="Local suspension lifted")
    assert student.request.post(BASE+"/api/auth/sign-in/email",headers=ORIGIN,data={"email":email,"password":password}).ok
    page.goto(BASE+"/admin/users/"+target+"?view=activity");expect(page.locator(".admin-table-wrap tbody")).to_contain_text("Нэвтэрсэн")
    page.goto(BASE+"/admin/users/"+target+"?view=admin");expect(page.locator(".admin-table-wrap tbody")).to_contain_text("unsuspend")
    # Prices: validated, audited, shown on /workspace/plans and used for new orders; restored afterwards. Each plan length has
    # its own price row (owner rule 2026-11-20): the plan's key for a month, "<plan>:3m" for three months.
    for bad in [{"amount":999},{"amount":45050},{"amount":"45000"},{"amount":45000,"target":"all"},{"amount":45000,"target":"ielts_pro:2m"},{"amount":45000,"target":"ielts_pro:1m"},{"amount":45000,"target":"ielts_pro:3"}]:
        assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-price","target":"ielts_pro","reason":"Invalid price check",**bad}).status==400,bad
    for retired in ["sat","english_pro","english_pro:3m","asian_basic","language:3m"]:
        assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-price","target":retired,"amount":45000,"reason":"Retired plan price"}).status==400,retired
    def price(value,reason,target="ielts_pro"):
        r=admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-price","target":target,"amount":value,"reason":reason});assert r.ok,(r.status,r.text())
    price(45500,"Local price change verification")
    page.goto(BASE+"/workspace/plans?exam=ielts");expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-price strong')).to_have_text("₮45,500")
    page.goto(BASE+"/admin?tab=pricing");expect(page.locator(".admin-rows")).to_contain_text("₮45,500")
    # The ЭЕШ pass to the summer 2027 exam is a price row of its own after ЭЕШ's one and three months; only ЭЕШ has one.
    expect(page.locator(".admin-rows .admin-cell-title").nth(2)).to_have_text("ЭЕШ · 2027 оны ЭЕШ дуустал")
    expect(page.locator(".admin-rows .admin-row").nth(2)).to_contain_text("₮89,000")
    assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-price","target":"topik_basic:season","amount":50000,"reason":"No such pass"}).status==400
    page.locator(".admin-rows .admin-row").filter(has=page.locator(".admin-cell-title",has_text=re.compile(r"^IELTS Pro$"))).get_by_role("button",name="Засах").click()
    expect(page.locator(".admin-row-form input[name=amount]")).to_have_value("45500")
    page.goto(BASE+"/admin?tab=pricing&kind=history");expect(page.locator(".admin-table-wrap tbody tr").first).to_contain_text("₮45,500")
    price(59900,"Local price restored after verification")
    # The three-month row: its own price on the page and in new three-month orders, the monthly one untouched.
    price(150000,"Local three-month price verification",target="ielts_pro:3m")
    page.goto(BASE+"/admin?tab=pricing")
    quarter_row=page.locator(".admin-rows .admin-row").filter(has=page.locator(".admin-cell-title",has_text=re.compile(r"^IELTS Pro · 3 сар$")))
    expect(quarter_row).to_contain_text("₮150,000");expect(quarter_row).to_contain_text("/ 3 сар");expect(quarter_row).to_contain_text("анхны ₮149,900")
    page.goto(BASE+"/admin?tab=pricing&kind=history");expect(page.locator(".admin-table-wrap tbody tr").first).to_contain_text("IELTS Pro · 3 сар")
    page.goto(BASE+"/workspace/plans?exam=ielts&term=3");expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-price strong')).to_have_text("₮150,000")
    page.goto(BASE+"/workspace/plans?exam=ielts");expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-price strong')).to_have_text("₮59,900")
    quarter_order=student.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"ielts_pro","months":3})
    assert quarter_order.ok and quarter_order.json()["amountMnt"]==150000,quarter_order.text()
    price(149900,"Local three-month price restored",target="ielts_pro:3m")
    stale_quarter=student.request.post(BASE+"/api/subscriptions/orders/"+quarter_order.json()["id"]+"/confirm",headers=ORIGIN,data={"decision":"success"})
    assert stale_quarter.status==409,"an order priced before the change is refused, never charged the old price"
    assert student.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"ielts_pro","months":3}).json()["amountMnt"]==149900
    # Sales: validated, audited, shown beside the regular price, charged on new orders, and cancelled again.
    def sale(amount,reason,target="ielts_pro",**extra):
        return admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-sale","target":target,"amount":amount,"reason":reason,**extra})
    for bad in [{"amount":59900},{"amount":60000},{"amount":39950},{"amount":999},{"amount":"39900"},{"amount":39900,"saleEndsAt":"2020-01-01"},{"amount":39900,"saleEndsAt":"soon"},{"amount":None,"saleEndsAt":"2099-01-01"},{"amount":39900,"extra":1}]:
        assert sale(reason="Invalid sale check",**bad).status==400,bad
    for retired in ["sat","english_pro","english_pro:3m"]:
        assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-sale","target":retired,"amount":20000,"reason":"Retired plan sale"}).status==400,retired
    assert student.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-sale","target":"ielts_pro","amount":39900,"reason":"Unauthorized attempt"}).status==403
    ok=sale(39900,"Local sale verification",saleEndsAt="2099-12-31");assert ok.ok,(ok.status,ok.text())
    page.goto(BASE+"/workspace/plans?exam=ielts")
    card=page.locator('.pricing-card[data-program="ielts_pro"]')
    expect(card.locator(".pricing-price s")).to_have_text("₮59,900")
    expect(card.locator(".pricing-price strong")).to_have_text("₮39,900")
    expect(card.locator(".pricing-sale-note")).to_contain_text("Хямдарсан үнэ")
    expect(page.locator('.pricing-card[data-program="ielts_basic"] .pricing-price s')).to_have_count(0)
    page.screenshot(path=str(ART/"plans-sale.png"),full_page=True)
    # A sale is per length: the three-month price stays regular.
    page.goto(BASE+"/workspace/plans?exam=ielts&term=3");expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-price s')).to_have_count(0)
    page.goto(BASE+"/admin?tab=pricing&kind=sales");expect(page.locator(".admin-sale[data-live]").filter(has=page.locator(".admin-cell-title",has_text="IELTS Pro"))).to_have_count(1)
    # The ЭЕШ launch sale written by the 15 December migration: both lengths, ₮19,900 and ₮49,900.
    expect(page.locator(".admin-sale[data-live]").filter(has=page.locator(".admin-cell-title",has_text=re.compile(r"^ЭЕШ")))).to_have_text([re.compile(r"Хямдарсан ₮19,900"),re.compile(r"Хямдарсан ₮49,900")])
    expect(page.locator(".admin-sale[data-live]").filter(has=page.locator(".admin-cell-title",has_text="IELTS Pro"))).to_contain_text("Хямдарсан ₮39,900")
    # A new order is charged the sale price; once the sale is cancelled that order no longer matches and is refused.
    sale_order=student.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"ielts_pro"})
    assert sale_order.ok and sale_order.json()["amountMnt"]==39900,sale_order.text()
    assert sale(None,"Local sale cancelled after verification").ok
    page.goto(BASE+"/workspace/plans?exam=ielts");expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-price s')).to_have_count(0)
    expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-price strong')).to_have_text("₮59,900")
    stale=student.request.post(BASE+"/api/subscriptions/orders/"+sale_order.json()["id"]+"/confirm",headers=ORIGIN,data={"decision":"success"})
    assert stale.status==409,stale.text()
    fresh_order=student.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"ielts_pro"}).json()
    assert fresh_order["amountMnt"]==59900 and fresh_order["id"]==sale_order.json()["id"],fresh_order
    student.request.post(BASE+"/api/subscriptions/orders/"+fresh_order["id"]+"/confirm",headers=ORIGIN,data={"decision":"decline"})
    page.goto(BASE+"/admin?tab=pricing&kind=sales");expect(page.locator(".admin-sale[data-live]").filter(has=page.locator(".admin-cell-title",has_text="IELTS Pro"))).to_have_count(0)
    expect(page.locator("main")).to_contain_text("Хямдралын түүх")
    # A three-month sale shows on the three-month view only, and is cancelled again.
    assert sale(129900,"Local three-month sale verification",target="ielts_pro:3m").ok
    page.goto(BASE+"/workspace/plans?exam=ielts&term=3")
    expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-price s')).to_have_text("₮149,900")
    expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-price strong')).to_have_text("₮129,900")
    page.goto(BASE+"/workspace/plans?exam=ielts");expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-price s')).to_have_count(0)
    assert sale(None,"Local three-month sale cancelled",target="ielts_pro:3m").ok
    # A regular price at or below the sale clears the sale with it.
    assert sale(39900,"Local sale for the price change check").ok
    price(35000,"Local price below the sale");page.goto(BASE+"/admin?tab=pricing&kind=sales");expect(page.locator(".admin-sale[data-live]").filter(has=page.locator(".admin-cell-title",has_text="IELTS Pro"))).to_have_count(0)
    price(59900,"Local price restored after the sale check")
    # A checkout left open while the price moves (owner 2026-12-23): the button never charges a price it did not show.
    buyer=browser.new_context()
    assert buyer.request.post(BASE+"/api/auth/sign-up/email",headers=ORIGIN,data={"email":"qa-admin-buyer-"+uuid4().hex[:12]+"@example.invalid","name":"Open checkout QA","password":"Admin-QA-"+uuid4().hex}).ok
    left_open=buyer.new_page();left_open.goto(BASE+"/subscribe/ielts_pro")
    pay=left_open.locator(".checkout-pay");notice=left_open.locator("[data-price-changed]")
    expect(pay).to_contain_text("₮59,900");expect(notice).to_have_count(0)
    price(65000,"Local price change under an open checkout")
    pay.click()
    expect(notice).to_contain_text("₮59,900 → ₮65,000");expect(notice).to_contain_text("Төлбөр хийгдээгүй")
    expect(pay).to_contain_text("₮65,000");expect(left_open.locator(".checkout-total strong")).to_have_text("₮65,000")
    left_open.screenshot(path=str(ART/"subscribe-price-changed.png"),full_page=True)
    assert left_open.locator(".subscription-receipt").count()==0
    assert buyer.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"ielts-academic-01"}).status==402,"nothing was paid"
    # The order exists now (a declined try) and the price moves again before it is paid: asked again, then charged what is shown.
    left_open.get_by_role("button",name="Амжилтгүй төлбөр турших",exact=True).click()
    expect(left_open.locator(".subscription-payment .error-message")).to_contain_text("амжилтгүй")
    price(59900,"Local price restored under an open checkout")
    pay.click()
    expect(notice).to_contain_text("₮65,000 → ₮59,900");expect(pay).to_contain_text("₮59,900")
    pay.click()
    expect(left_open.locator(".subscription-receipt")).to_contain_text("₮59,900")
    # Paid: the address no longer carries the old price, so a reload does not say that nothing was paid.
    expect(left_open).to_have_url(BASE+"/subscribe/ielts_pro");left_open.reload()
    expect(left_open.locator(".checkout-pay")).to_contain_text("₮59,900");expect(notice).to_have_count(0)
    buyer.close()
    # Credit packs: the whole list is validated and saved at once, shown on the plans page, and reset to the defaults.
    def packs(value,reason="Local credit pack list verification",target="packs"):
        return admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-credit-packs","target":target,"packs":value,"reason":reason})
    for bad in [[{"credits":500,"amountMnt":2500},{"credits":500,"amountMnt":3000}],[{"credits":5,"amountMnt":2500}],[{"credits":500,"amountMnt":2550}],[{"credits":500,"amountMnt":2500,"extra":1}],"packs",[None],[{"credits":100*(i+1),"amountMnt":1000} for i in range(13)]]:
        assert packs(bad).status==400,bad
    assert packs([{"credits":500,"amountMnt":2500}],target="default").status==400
    assert student.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-credit-packs","target":"packs","packs":[],"reason":"Unauthorized attempt"}).status==403
    assert packs([],"Local default credit packs before the list check").ok,"a reset needs no earlier custom list"
    player=student.new_page();player.goto(BASE+"/workspace/plans")
    expect(player.locator(".pricing-packs button strong")).to_have_text(["200 кредит","500 кредит","1,000 кредит"])
    assert packs([{"credits":300,"amountMnt":1500},{"credits":1000,"amountMnt":5000},{"credits":7000,"amountMnt":30000}]).ok
    player.goto(BASE+"/workspace/plans")
    expect(player.locator(".pricing-packs button strong")).to_have_text(["300 кредит","1,000 кредит","7,000 кредит"])
    expect(player.locator(".pricing-packs button").nth(2)).to_contain_text("₮30,000")
    player.locator(".pricing-packs button").nth(2).click();expect(player.get_by_role("button",name="7,000 кредит авах",exact=False)).to_be_visible()
    removed=student.request.post(BASE+"/api/credits/orders",headers=ORIGIN,data={"credits":200,"amountMnt":1000})
    assert removed.status==409,removed.text()
    assert student.request.post(BASE+"/api/credits/orders",headers=ORIGIN,data={"credits":7000,"amountMnt":25000}).status==409,"the right size at the wrong price"
    big=student.request.post(BASE+"/api/credits/orders",headers=ORIGIN,data={"credits":7000,"amountMnt":30000});assert big.ok and big.json()["credits"]==7000,big.text()
    # The one unpaid order follows the pack chosen last; it is paid at that pack's size.
    small=student.request.post(BASE+"/api/credits/orders",headers=ORIGIN,data={"credits":300,"amountMnt":1500}).json()
    assert small["id"]==big.json()["id"] and small["credits"]==300 and small["amountMnt"]==1500,small
    admin_packs_page=page.goto(BASE+"/admin?tab=pricing&kind=packs");expect(page.locator(".admin-pack-row")).to_have_count(3)
    page.screenshot(path=str(ART/"admin-credit-packs.png"),full_page=True)
    # Removing the pack an unpaid order was opened for refuses its confirmation instead of adding credits.
    assert packs([{"credits":1000,"amountMnt":5000}]).ok
    assert student.request.post(BASE+"/api/credits/orders/"+small["id"]+"/confirm",headers=ORIGIN,data={"decision":"success"}).status==409
    assert packs([],"Local default credit packs restored").ok
    player.goto(BASE+"/workspace/plans");expect(player.locator(".pricing-packs button strong")).to_have_text(["200 кредит","500 кредит","1,000 кредит"])
    player.close()
    # Monthly AI credit amounts: validated, audited, shown on /workspace/plans; restored afterwards.
    for bad in [{"target":"jlpt","amount":100},{"target":"ielts_pro:3m","amount":100},{"target":"ielts_pro","amount":-1},{"target":"ielts_pro","amount":100001},{"target":"ielts_pro","amount":"3500"}]:
        assert admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-credits","reason":"Invalid credit amount check",**bad}).status==400,bad
    def credits(value,reason):
        r=admin.request.post(BASE+"/api/admin",headers=ORIGIN,data={"action":"set-credits","target":"ielts_pro","amount":value,"reason":reason});assert r.ok,(r.status,r.text())
    credits(3500,"Local credit amount verification")
    page.goto(BASE+"/workspace/plans?exam=ielts");expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-credits')).to_contain_text("3,500")
    page.goto(BASE+"/admin?tab=pricing&kind=credits");expect(page.locator('.admin-credit-allowances [data-credit-key="ielts_pro"]')).to_contain_text("3,500 кредит")
    page.goto(BASE+"/admin?tab=pricing&kind=history&filter=set-price");expect(page.locator(".admin-table-wrap tbody tr").first).to_contain_text("₮59,900")
    credits(3000,"Local credit amount restored after verification")
    page.goto(BASE+"/workspace/plans?exam=ielts");expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-credits')).to_contain_text("3,000")
    expect(page.locator('.pricing-card[data-program="ielts_pro"] .pricing-price strong')).to_have_text("₮59,900")
    # Single-question fix publishes a new version through validation; invalid fixes are refused.
    detail=admin.request.get(BASE+"/api/admin/content/sat-full-01").json()
    revision=(detail["draft"] or {}).get("revision",0)
    body=detail["history"][0]["body"] if detail["history"] else detail["source"]
    for bad in [{"path":["slug"],"patch":{"prompt":"x"}},{"path":["stages",0,"questions",0],"patch":{"id":"forged"}},{"path":["stages",0,"questions",0],"patch":{"correct":9}},{"path":["stages",0,"questions",0],"patch":{"options":["one"]}},{"path":["questions",0],"patch":{"prompt":"x"}}]:
        assert admin.request.post(BASE+"/api/admin/content/sat-full-01",headers=ORIGIN,data={"action":"fix","revision":revision,"reason":"Invalid fix check",**bad}).status==400,bad
    old=body["stages"][0]["questions"][0]["explanation"]
    fixed=admin.request.post(BASE+"/api/admin/content/sat-full-01",headers=ORIGIN,data={"action":"fix","revision":revision,"path":["stages",0,"questions",0],"patch":{"explanation":old+" (verified)"},"reason":"Local question fix verification"})
    assert fixed.ok,(fixed.status,fixed.text())
    restored=admin.request.post(BASE+"/api/admin/content/sat-full-01",headers=ORIGIN,data={"action":"fix","revision":fixed.json()["revision"],"path":["stages",0,"questions",0],"patch":{"explanation":old},"reason":"Local question fix restored"})
    assert restored.ok,(restored.status,restored.text())
    assert admin.request.post(BASE+"/api/admin/content/sat-full-01",headers=ORIGIN,data={"action":"fix","revision":0,"path":["stages",0,"questions",0],"patch":{"explanation":"stale"},"reason":"Stale revision check"}).status==409
    page.goto(BASE+"/admin?tab=audit&filter=content-fix");expect(page.locator("tbody tr").first).to_contain_text("sat-full-01")
    expect(page.locator(".admin-pager")).to_contain_text("нийт")
    page.goto(BASE+"/admin?tab=content");page.screenshot(path=str(ART/"admin-content-light.png"),full_page=True)
    for theme in ["light","dark"]:
        page.evaluate("theme=>{localStorage.setItem('education-theme',theme);document.documentElement.dataset.theme=theme}",theme)
        for width in [390,320]:
            page.set_viewport_size({"width":width,"height":900});page.goto(BASE+"/admin")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            page.screenshot(path=str(ART/f"admin-{theme}-{width}.png"),full_page=True)
            page.goto(BASE+"/admin?tab=users");assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
            page.goto(BASE+"/admin?tab=pricing");assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    page.set_viewport_size({"width":1440,"height":1000});page.evaluate("localStorage.setItem('education-theme','light')")
    page.goto(BASE+"/")
    expect(page.locator(".education-backdrop")).to_have_count(0)
    page.screenshot(path=str(ART/"background-vivid-light.png"),full_page=True)
    assert not errors,errors
    browser.close()
print("Admin authorization, controls, user records, notes, AI credit grants and amounts, the AI credits tab, suspension, sign-in activity, prices, question fixes, audit, exports, content pages, pagination and responsive themes passed.")
