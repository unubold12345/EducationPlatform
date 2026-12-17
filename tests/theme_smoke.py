import os
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright, expect
import smoke_context  # noqa: F401  New contexts start with the add-word tip set aside.

BASE = os.environ.get("TEST_BASE_URL", "http://localhost:3001").rstrip("/")
ARTIFACTS = Path(__file__).resolve().parent.parent / "artifacts"
ARTIFACTS.mkdir(exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(color_scheme="dark", viewport={"width": 1440, "height": 1000})
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(BASE)
    page.wait_for_load_state("networkidle")
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    # Dark redesign (2026-12-10, measured on linear.app): page #08090a, primary buttons Linear's #e5e5e6 pills, Geist type.
    assert page.evaluate("getComputedStyle(document.body).backgroundColor") == "rgb(8, 9, 10)"
    assert page.evaluate("getComputedStyle(document.querySelector('.button')).backgroundColor") == "rgb(229, 229, 230)"
    assert page.evaluate("getComputedStyle(document.querySelector('.button')).borderRadius") == "999px"
    page.evaluate("document.fonts.ready")
    assert "geist" in page.evaluate("getComputedStyle(document.body).fontFamily").lower()
    # Mongolian Ө and Ү come from Geist itself, not a fallback face.
    assert page.evaluate("document.fonts.check('16px Geist', 'ӨөҮү')")
    expect(page.locator('.hx-names a[href="/exams/sat"]')).to_be_visible()
    expect(page.locator('.hx-names a[href="/exams/ielts"]')).to_be_visible()
    expect(page.locator('.hx-names a[href="/exams/eesh"]')).to_be_visible()
    page.screenshot(path=str(ARTIFACTS / "theme-home-dark.png"), full_page=True)
    page.set_viewport_size({"width": 320, "height": 844})
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    page.screenshot(path=str(ARTIFACTS / "theme-home-dark-mobile.png"), full_page=True)
    page.set_viewport_size({"width": 1440, "height": 1000})
    page.locator(".theme-toggle").click()
    expect(page.locator("html")).to_have_attribute("data-theme", "light")
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-theme", "light")
    page.locator(".theme-toggle").focus()
    page.keyboard.press("Enter")
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    # The sign-in page as a guest, who never enters the Workspace (owner rule 2026-11-23); the rest with an account.
    page.goto(BASE + "/exams")
    expect(page).to_have_url(BASE + "/login?next=%2Fexams")
    page.wait_for_load_state("networkidle")
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    for width in [1440, 320]:
        page.set_viewport_size({"width": width, "height": 1000})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), ("/login", width)
    page.screenshot(path=str(ARTIFACTS / "theme-login-mobile.png"), full_page=True)
    assert context.request.post(BASE + "/api/auth/sign-up/email", headers={"Origin": BASE}, data={"name": "Theme QA", "email": "qa-theme-" + uuid4().hex[:12] + "@example.invalid", "password": "Local-Test-" + uuid4().hex}).ok
    for route in ["/exams", "/exams/sat", "/exams/ielts", "/exams/ielts-academic-01", "/programs", "/programs/entrance", "/workshops/ielts-writing-data"]:
        page.goto(BASE + route)
        page.wait_for_load_state("networkidle")
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        if route.startswith("/exams"):
            # Exam pages open inside the Workspace, whose tab rail marks Exams as the current tab.
            expect(page.locator('.wsp-nav a[href="/exams"]')).to_have_attribute("aria-current", "page")
            expect(page.locator(".site-header")).to_be_hidden()
        for width in [1440, 320]:
            page.set_viewport_size({"width": width, "height": 1000})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (route, width)
            if route == "/exams" and width == 1440:
                page.screenshot(path=str(ARTIFACTS / "theme-exams-desktop.png"), full_page=True)
        page.screenshot(path=str(ARTIFACTS / ("theme" + route.replace("/", "-") + "-mobile.png")), full_page=True)
    context.close()
    # Dark is the default since 2026-12-10, also on a light system; only a saved choice turns the site light.
    light = browser.new_context(color_scheme="light")
    page = light.new_page()
    page.goto(BASE)
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    page.evaluate("localStorage.setItem('education-theme', 'light')")
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-theme", "light")
    light.close()
    assert not errors, errors
    browser.close()
print("Theme: dark default palette, Geist, pill buttons, saved overrides, keyboard toggle, routes and mobile passed")
