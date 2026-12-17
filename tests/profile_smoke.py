import os
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright, expect
import smoke_context  # noqa: F401  New contexts start with the add-word tip set aside.

BASE = os.environ.get("TEST_BASE_URL", "http://localhost:3001").rstrip("/")
ART = Path(__file__).resolve().parent.parent / "artifacts"
ART.mkdir(exist_ok=True)
ORIGIN = {"Origin": BASE}

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(color_scheme="dark", viewport={"width":1440,"height":1000})
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(BASE)
    expect(page.locator(".education-backdrop")).to_have_count(0)
    page.locator(".profile-link").click()
    expect(page).to_have_url(BASE + "/login")
    expect(page.locator(".account-entry")).to_have_text("Нэвтрэх")
    # The old address leads into the Workspace profile, which asks a guest to sign in first.
    page.goto(BASE+"/profile")
    expect(page).to_have_url(BASE + "/login?next=%2Fworkspace%2Fprofile")
    page.get_by_role("link",name="Бүртгүүлэх",exact=True).click()
    page.mouse.move(0, 0)
    email = "qa-profile-" + uuid4().hex[:12] + "@example.invalid"
    password = "Local-Test-" + uuid4().hex
    page.get_by_label("Нэр",exact=True).fill("Profile QA")
    page.get_by_label("Имэйл",exact=True).fill(email)
    page.get_by_label("Нууц үг",exact=True).fill(password)
    page.get_by_role("button",name="Бүртгүүлэх",exact=True).click()
    expect(page).to_have_url(BASE + "/workspace/profile",timeout=20000)
    # Finished exams, active plans, open single-exam access.
    expect(page.locator(".profile-counts dd")).to_have_text(["0","0","0"])
    expect(page.locator(".wsp-account")).to_have_attribute("aria-current","page")
    # Signed in, the site header has no profile button: the profile lives in the Workspace.
    page.goto(BASE)
    expect(page.locator(".site-header nav a")).to_have_text(["Хөтөлбөрүүд","Workspace"])
    expect(page.locator(".account-entry")).to_have_count(0)
    page.goto(BASE+"/workspace/profile")
    # Each account row opens its own form under it; the forms start closed.
    expect(page.get_by_label("Харагдах нэр")).to_be_hidden()
    page.get_by_role("button",name="Засах",exact=True).click()
    page.get_by_label("Харагдах нэр").fill("Өүлэн Суралцагч")
    page.get_by_role("button",name="Өөрчлөлт хадгалах").click()
    expect(page.get_by_role("status")).to_have_text("Профайл хадгалагдлаа.")
    expect(page.locator(".identity-body h2")).to_have_text("Өүлэн Суралцагч")
    page.reload()
    page.get_by_role("button",name="Засах",exact=True).click()
    expect(page.get_by_label("Харагдах нэр")).to_have_value("Өүлэн Суралцагч")
    page.screenshot(path=str(ART / "profile-desktop-dark.png"),full_page=True)
    page.get_by_role("button",name="Солих",exact=True).click()
    # Current-password validation and confirmation prevent accidental changes.
    new_password = "Changed-Local-" + uuid4().hex
    page.get_by_label("Одоогийн нууц үг",exact=True).fill("wrong-password-123")
    page.get_by_label("Шинэ нууц үг",exact=True).fill(new_password)
    page.get_by_label("Шинэ нууц үг давтах",exact=True).fill(new_password + "x")
    page.get_by_role("button",name="Нууц үг шинэчлэх",exact=True).click()
    expect(page.locator(".profile-form .error-message")).to_contain_text("таарахгүй")
    page.get_by_label("Шинэ нууц үг давтах",exact=True).fill(new_password)
    page.get_by_role("button",name="Нууц үг шинэчлэх",exact=True).click()
    # A wrong current password gets its own sentence, without the length rule the new password already meets.
    expect(page.locator(".profile-form .error-message")).to_have_text("Одоогийн нууц үг буруу байна.")
    other = browser.new_context()
    assert other.request.post(BASE+"/api/auth/sign-in/email",headers=ORIGIN,data={"email":email,"password":password}).status == 200
    page.get_by_label("Одоогийн нууц үг",exact=True).fill(password)
    page.get_by_role("button",name="Нууц үг шинэчлэх",exact=True).click()
    expect(page.get_by_role("status")).to_have_text("Нууц үг шинэчлэгдлээ. Бусад төхөөрөмжөөс гаргалаа.")
    assert other.request.get(BASE+"/api/auth/get-session").json() is None
    other.close()
    assert context.request.get(BASE+"/api/auth/get-session").json()["user"]["email"] == email
    order = context.request.post(BASE+"/api/mock-payments",headers=ORIGIN,data={"slug":"sat-full-01"}).json()
    assert context.request.post(BASE+"/api/mock-payments/"+order["id"]+"/confirm",headers=ORIGIN,data={"decision":"success"}).ok
    attempt = context.request.post(BASE+"/api/mock-attempts",headers=ORIGIN,data={"slug":"sat-full-01"}).json()
    assert "id" in attempt
    page.goto(BASE+"/workspace")
    expect(page.locator('[data-stat="completed"] strong')).to_have_text("0")
    expect(page.locator('[data-stat="open"] strong')).to_have_text("1")
    expect(page.locator(".wsp-resume a")).to_have_attribute("href","/exams/attempts/"+attempt["id"])
    page.screenshot(path=str(ART / "dashboard-polished-dark.png"),full_page=True)
    # A plan, so the profile has a plan row to measure on a narrow phone.
    plan = context.request.post(BASE+"/api/subscriptions/orders",headers=ORIGIN,data={"program":"entrance"}).json()
    assert context.request.post(BASE+"/api/subscriptions/orders/"+plan["id"]+"/confirm",headers=ORIGIN,data={"decision":"success"}).ok
    for scheme in ["dark","light"]:
        page.emulate_media(color_scheme=scheme)
        for route in ["/workspace/profile","/workspace"]:
            page.goto(BASE+route);page.wait_for_load_state("networkidle")
            for width in [1440,390,320]:
                page.set_viewport_size({"width":width,"height":844})
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),(route,scheme,width)
                # The Workspace has its own account link: in the rail on desktop, in the top bar on phones.
                expect(page.locator(".wsp-account" if width>960 else ".wsp-top-account")).to_be_visible()
                if width <= 390 and route == "/workspace":
                    # The composer's subject and language selects keep their text on a phone (they had shrunk to their arrows).
                    assert page.evaluate("[...document.querySelectorAll('.wsp-composer-foot .wsp-select select')].every(s=>s.getBoundingClientRect().width>=80)"),(scheme,width)
                if width == 320 and route == "/workspace/profile":
                    # Plan rows stay compact under 380px (a column layout had made each one 200px tall).
                    heights = page.evaluate("[...document.querySelectorAll('.subscription-row.profile-row')].map(r=>r.getBoundingClientRect().height)")
                    assert heights and max(heights) < 150,(scheme,width,heights)
                if width == 390:
                    page.screenshot(path=str(ART / (route.strip("/").replace("/","-")+"-"+scheme+"-mobile.png")),full_page=True)
    page.goto(BASE+"/workspace/profile")
    page.locator(".profile-heading").get_by_role("button",name="Гарах",exact=True).click()
    expect(page).to_have_url(BASE+"/login")
    page.get_by_label("Имэйл",exact=True).fill(email)
    page.get_by_label("Нууц үг",exact=True).fill(new_password)
    page.get_by_role("button",name="Нэвтрэх",exact=True).click()
    expect(page).to_have_url(BASE+"/workspace",timeout=20000)
    # The viewport is still 320px wide here, so the account link is the Workspace top bar's.
    expect(page.locator(".wsp-top-account")).to_have_attribute("href","/workspace/profile")
    page.locator(".wsp-top-account").click()
    expect(page.locator(".identity-body h2")).to_have_text("Өүлэн Суралцагч")
    assert not errors,errors
    browser.close()
print("PASS: private profile, registration return, saved name, password confirmation/current-password checks, credential change, other-session revocation, dashboard totals/resume, inline sketches and light/dark mobile layouts")
