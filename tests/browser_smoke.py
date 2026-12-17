import os
import re
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright, expect
import smoke_context  # noqa: F401  New contexts start with the add-word tip set aside.

BASE = os.environ.get("TEST_BASE_URL", "http://localhost:3001").rstrip("/")
artifacts = Path(__file__).resolve().parent.parent / "artifacts"
artifacts.mkdir(exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    response = page.goto(BASE)
    assert response.status == 200
    page.wait_for_load_state("networkidle")
    # The hero states site details (owner 2026-11-26). Since 2026-12-10 the headline is the seven exam names, each with its
    # mock count, under a badge with the total; three free-account facts sit below.
    expect(page.locator("h1#hx-title a")).to_have_text([re.compile("^" + name) for name in ["SAT", "IELTS", "TOEFL", "ЭЕШ", "JLPT", "HSK", "TOPIK"]])
    expect(page.locator(".hx-badge")).to_contain_text("бүтэн mock")
    expect(page.locator(".hx-meta li")).to_have_count(3)
    assert page.locator("html").get_attribute("lang") == "mn"
    page.screenshot(path=str(artifacts / "homepage-desktop.png"), full_page=True)
    # The Lexlab card left the homepage 2026-12-04 (owner); the programme list keeps it.
    expect(page.locator('.lawtest')).to_have_count(0)
    assert page.goto(BASE + "/programs").status == 200
    page.wait_for_load_state("networkidle")
    expect(page.get_by_role("link", name="Lexlab-ийн эрх үзэх")).to_have_attribute("href", "https://lexlab.site/plan")
    expect(page.locator('#lawtest-title')).to_have_text('Lexlab')
    original_theme = page.locator('html').get_attribute('data-theme')
    for theme in ['light', 'dark']:
        page.evaluate('(theme)=>document.documentElement.dataset.theme=theme', theme)
        logo = page.locator('.lexlab-logo-'+theme)
        expect(logo).to_be_visible()
        # The artwork may sit below the fold; trigger its lazy image load.
        logo.scroll_into_view_if_needed()
        page.wait_for_function('(theme)=>{const image=document.querySelector(".lexlab-logo-"+theme);return image.complete && image.naturalWidth>0}', arg=theme)
        page.locator('.lawtest').screenshot(path=str(artifacts/('lexlab-'+theme+'.png')))
    page.evaluate('(theme)=>document.documentElement.dataset.theme=theme', original_theme)
    page.goto(BASE)
    page.wait_for_load_state("networkidle")
    page.get_by_role("link", name="Хөтөлбөрүүд", exact=True).click()
    expect(page).to_have_url(BASE + "/#programs")
    expect(page.locator("#programs [role=tabpanel]")).to_have_count(7)  # SAT, IELTS, TOEFL, ЭЕШ, JLPT, HSK, TOPIK
    expect(page.locator('#program-sat a').first).to_have_attribute("href", "/exams/sat")
    expect(page.locator('#program-entrance a').first).to_have_attribute("href", "/exams/eesh")
    # A link to one exam opens its panel.
    page.goto(BASE + "/#program-entrance")
    expect(page.locator("#program-entrance")).to_be_visible()
    expect(page.locator("#program-sat")).to_be_hidden()
    # Existing public programme addresses remain available for saved links.
    page.goto(BASE + "/programs/sat")
    expect(page.get_by_role("heading", name="SAT", exact=True)).to_be_visible()
    expect(page.locator(".program-mock-card a")).to_have_attribute("href", "/exams/sat")
    # Practice exercises were removed: their pages and APIs are gone and nothing links to them.
    for path in ["/practice", "/exercises/sat-algebra", "/learn/attempts/missing"]:
        assert page.goto(BASE + path).status == 404, path
    for path in ["/api/practice", "/api/exercises/sat-algebra", "/api/attempts"]:
        assert page.request.post(BASE + path, data={}).status == 404, path
    # The site header links to programmes and the Workspace only; exams, plans and the profile live in the Workspace.
    page.goto(BASE)
    expect(page.locator(".site-header nav a")).to_have_text(["Хөтөлбөрүүд", "Workspace"])
    expect(page.locator('.site-footer a[href="/plans"]')).to_have_count(0)
    for path in ["/", "/programs", "/programs/sat", "/programs/ielts", "/programs/entrance"]:
        page.goto(BASE + path)
        assert page.locator('a[href*="/practice"], a[href*="/exercises"], a[href*="/learn/"]').count() == 0, path
        # Search setup (2026-12-06): indexing is off on this server, so the public pages keep the noindex tag, carry no
        # canonical address, and each has its own description.
        assert "noindex" in page.locator('meta[name="robots"]').get_attribute("content"), path
        assert page.locator('link[rel="canonical"]').count() == 0, path
        assert len(page.locator('meta[name="description"]').get_attribute("content")) >= 50, path
    robots = page.request.get(BASE + "/robots.txt")
    assert robots.status == 200 and "Allow: /" in robots.text() and "Sitemap" not in robots.text() and "Disallow" not in robots.text(), robots.text()
    sitemap = page.request.get(BASE + "/sitemap.xml")
    assert sitemap.status == 200 and "<urlset" in sitemap.text() and "<url>" not in sitemap.text(), sitemap.text()
    page.goto(BASE + "/programs/ielts")
    expect(page.get_by_role("heading", name="Writing & Speaking workshop")).to_be_visible()
    # Guests never enter the Workspace (owner rule 2026-11-23): every address inside it asks for sign-in and no rail
    # is drawn, whether the homepage links to it or not.
    for path in ["/workspace", "/workspace/plans", "/workspace/workshop", "/exams", "/exams/sat", "/exams/sat-full-01", "/labs/ielts-writing", "/labs/sat-rw",
                 "/labs/eesh/math", "/labs/library", "/workshops/ielts-writing-data", "/subscribe/sat_basic", "/checkout/sat-full-01", "/workspace/no-such-page", "/labs/no-such-lab"]:
        page.goto(BASE + path)
        assert page.url.startswith(BASE + "/login"), path
        assert page.locator(".wsp-side").count() == 0, path
    page.goto(BASE + "/exams/sat")
    expect(page).to_have_url(BASE + "/login?next=%2Fexams%2Fsat")
    page.goto(BASE)
    page.locator(".hx-actions a.button:not(.secondary)").click()
    expect(page).to_have_url(BASE + "/login?next=%2Fworkspace")
    # A session cookie that is not a session gets no further than the server's own check.
    forged = browser.new_context()
    forged.add_cookies([{"name": "education-platform.session_token", "value": "not-a-session.signature", "url": BASE}])
    forged_page = forged.new_page()
    forged_page.goto(BASE + "/exams/sat")
    expect(forged_page).to_have_url(BASE + "/login?next=%2Fexams%2Fsat")
    assert forged_page.locator(".wsp-side").count() == 0
    forged.close()
    # Signing in after a homepage link was turned away lands on that page at once: the form loads the page in full, so
    # the router does not replay the guest's "go to sign-in" answer (a blank sign-in page, 2026-11-24).
    returning = browser.new_context()
    back = returning.new_page()
    back.on("pageerror", lambda error: errors.append(str(error)))
    back_email, back_password = "qa-browser-back-" + uuid4().hex[:12] + "@example.invalid", "Local-Test-" + uuid4().hex
    assert returning.request.post(BASE + "/api/auth/sign-up/email", headers={"Origin": BASE}, data={"name": "Browser return QA", "email": back_email, "password": back_password}).ok
    returning.clear_cookies()
    back.goto(BASE)
    back.wait_for_load_state("networkidle")
    back.locator('.hx-names a[href="/exams/sat"]').click()
    expect(back).to_have_url(BASE + "/login?next=%2Fexams%2Fsat")
    back.get_by_label("Имэйл", exact=True).fill(back_email)
    back.get_by_label("Нууц үг", exact=True).fill(back_password)
    back.get_by_role("button", name="Нэвтрэх", exact=True).click()
    expect(back).to_have_url(BASE + "/exams/sat", timeout=20000)
    expect(back.locator(".mock-card")).to_have_count(12)
    expect(back.locator('.wsp-nav a[href="/exams"]')).to_have_attribute("aria-current", "page")
    # Signing out is a full load too: the sign-in page shows, and the Workspace asks for sign-in again.
    back.goto(BASE + "/workspace/profile")
    back.get_by_role("button", name="Гарах", exact=True).click()
    expect(back).to_have_url(BASE + "/login", timeout=20000)
    expect(back.locator(".auth-card")).to_be_visible()
    back.goto(BASE + "/exams/sat")
    expect(back).to_have_url(BASE + "/login?next=%2Fexams%2Fsat")
    returning.close()
    # The rest is seen signed in; sign-in from a guarded address returns to it.
    page.goto(BASE + "/exams/ielts")
    expect(page).to_have_url(BASE + "/login?next=%2Fexams%2Fielts")
    page.get_by_role("link", name="Бүртгүүлэх", exact=True).click()
    page.mouse.move(0, 0)
    page.get_by_label("Нэр", exact=True).fill("Browser QA")
    page.get_by_label("Имэйл", exact=True).fill("qa-browser-" + uuid4().hex[:12] + "@example.invalid")
    page.get_by_label("Нууц үг", exact=True).fill("Local-Test-" + uuid4().hex)
    page.get_by_role("button", name="Бүртгүүлэх", exact=True).click()
    expect(page).to_have_url(BASE + "/exams/ielts", timeout=20000)
    for path in ["/workspace/plans", "/exams"]:
        page.goto(BASE + path)
        assert page.locator('a[href*="/practice"], a[href*="/exercises"], a[href*="/learn/"]').count() == 0, path
    # The library lists five categories (incl. HSK); SAT and IELTS collect twelve mocks each.
    page.goto(BASE + "/exams")
    expect(page.locator(".library-list .exam-card")).to_have_count(7)  # SAT, IELTS, ЭЕШ, JLPT, HSK, TOEFL, TOPIK
    for program, prefix, last in [("sat", "sat-full", 12), ("ielts", "ielts-academic", 12)]:
        page.goto(BASE + "/exams/" + program)
        expect(page.locator(".mock-card")).to_have_count(last)
        expect(page.locator(f'a[href="/exams/{prefix}-{last:02}"]')).to_have_count(1)
    response = page.goto(BASE + "/programs/not-a-program")
    assert response.status == 404
    expect(page.get_by_role("heading", name="Энэ хуудас олдсонгүй.")).to_be_visible()
    # Desktop keyboard entry includes an accessible skip link.
    page.goto(BASE)
    page.keyboard.press("Tab")
    expect(page.get_by_role("link", name="Үндсэн агуулга руу")).to_be_focused()
    # Every Workshop activity lives inside the same Workspace.
    for width in [1440, 390, 320]:
        page.set_viewport_size({"width": width, "height": 844})
        for theme in ["light", "dark"]:
            for activity in ["/labs/ielts-writing", "/labs/ielts-speaking", "/labs/ielts-listening", "/workshops/ielts-writing-data"]:
                page.goto(BASE + activity)
                page.evaluate("theme => document.documentElement.dataset.theme = theme", theme)
                expect(page.locator('.wsp-nav a[href="/workspace/workshop"]')).to_have_attribute("aria-current", "page")
                expect(page.locator(".site-header")).to_be_hidden()
                expect(page.locator(".site-footer")).to_be_hidden()
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, theme, activity)
                page.screenshot(path=str(artifacts / ("workspace-" + activity.rsplit("/", 1)[1] + "-" + theme + "-" + str(width) + ".png")), full_page=True)
        if width < 961:
            page.get_by_role("button", name="Цэс нээх", exact=True).click()
            expect(page.locator(".wsp-side")).to_be_visible()
            page.get_by_role("link", name="Workshop", exact=True).click()
            expect(page).to_have_url(BASE + "/workspace/workshop")
            expect(page.locator(".wsp-side")).to_be_hidden()
    for width in [390, 320]:
        page.set_viewport_size({"width": width, "height": 844})
        for path in ["/", "/programs", "/programs/sat", "/programs/ielts", "/programs/entrance", "/workspace/plans"]:
            page.goto(BASE + path)
            page.wait_for_load_state("networkidle")
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"Overflow: {width} {path}"
        if width == 390:
            page.goto(BASE)
            page.screenshot(path=str(artifacts / "homepage-mobile.png"), full_page=True)
    assert not errors, errors
    browser.close()
    print("PASS: navigation, removed exercise routes and links, guests sent to sign-in from every Workspace address (forged cookie too) and back after registering, 404, keyboard skip link, desktop and mobile layouts; no browser page errors.")



