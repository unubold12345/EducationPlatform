"""The start and the screen of a timed sitting (owner requests 2026-12-17): the 30-second countdown before the sitting
exists, the add-word key's forced tip (dark page, only «Ойлголоо» closes it), the cover over a sitting the student
has left, whose clock keeps running, and the question before Back or a reload leaves it. A fresh free account sits the
free SAT mock; the sitting is ended at the end.
"""
import os
import time
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4
from playwright.sync_api import sync_playwright, expect
import smoke_context  # noqa: F401  This suite opens its contexts with word_tip=True.

ROOT = Path(__file__).resolve().parent.parent
BASE = os.environ.get("TEST_BASE_URL", "http://localhost:3001").rstrip("/")
ORIGIN = {"Origin": BASE}
ART = ROOT / "artifacts"
ART.mkdir(exist_ok=True)
TIP = "education-word-catch-tip"
LEAVE = "Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange'))"
COME_BACK = "delete document.visibilityState"


def seconds_left(context, attempt):
    state = context.request.get(BASE + "/api/mock-attempts/" + attempt).json()
    deadline = datetime.fromisoformat(state["deadline"].replace("Z", "+00:00"))
    return state["stage"]["seconds"], (deadline - datetime.now(timezone.utc)).total_seconds()


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    context = browser.new_context(word_tip=True, viewport={"width": 1440, "height": 950}, reduced_motion="reduce", color_scheme="dark")
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    email = "qa-exam-start-" + uuid4().hex[:12] + "@example.invalid"
    assert context.request.post(BASE + "/api/auth/sign-up/email", headers=ORIGIN, data={"name": "Sitting start QA", "email": email, "password": "Local-Test-" + uuid4().hex}).ok

    page.goto(BASE + "/exams/sat-free")
    page.locator(".exam-agreement input").check()
    start = page.get_by_role("button", name="Шалгалт эхлэх / үргэлжлүүлэх", exact=False)
    start.click()
    countdown = page.locator("[data-start-countdown]")
    expect(countdown).to_be_visible()
    timer = countdown.get_by_role("timer")
    first = int(timer.inner_text())
    assert 27 <= first <= 30, first

    # The key's tip is forced: focus waits on «Ойлголоо», Escape does not close it and a press anywhere else lands on
    # the dark layer, «Болих» included.
    tip = page.get_by_role("dialog", name="Үг нэмэх товч")
    expect(tip).to_be_visible()
    close = tip.get_by_role("button", name="Ойлголоо", exact=True)
    expect(close).to_be_focused()
    page.keyboard.press("Escape")
    expect(tip).to_be_visible()
    cancel = countdown.get_by_role("button", name="Болих", exact=True)
    box = cancel.bounding_box()
    assert page.evaluate("([x,y])=>!!document.elementFromPoint(x,y).closest('[data-word-tip]')", [box["x"] + box["width"] / 2, box["y"] + box["height"] / 2])
    page.keyboard.press("Tab")
    page.keyboard.press("Tab")
    expect(close).to_be_focused()
    page.screenshot(path=str(ART / "sitting-start-tip.png"))
    close.click()
    expect(tip).to_have_count(0)
    expect(countdown.get_by_role("button", name="Одоо эхлэх", exact=True)).to_be_focused()
    page.wait_for_timeout(1200)
    assert int(timer.inner_text()) < first
    page.screenshot(path=str(ART / "sitting-start-countdown.png"))

    # «Болих» goes back to the page without a sitting.
    cancel.click()
    expect(countdown).to_have_count(0)
    assert page.url == BASE + "/exams/sat-free"

    # At zero the sitting opens by itself, and its clock starts then: the 30 seconds took nothing from the exam.
    start.click()
    expect(countdown).to_be_visible()
    expect(tip).to_be_visible()
    close.click()
    page.wait_for_url("**/exams/attempts/*", timeout=40000)
    attempt = page.url.rsplit("/", 1)[1]
    seconds, left = seconds_left(context, attempt)
    assert seconds - left < 8, (seconds, left)

    # The tip closed on the countdown stays closed in the sitting, a reload included.
    expect(page.locator("[data-word-catch]")).to_be_visible()
    expect(page.locator("[data-word-tip]")).to_have_count(0)
    page.reload()
    expect(page.locator("[data-word-catch]")).to_be_visible()
    page.wait_for_timeout(500)
    expect(page.locator("[data-word-tip]")).to_have_count(0)

    # Leaving the tab covers the questions with the clock still running; no key reaches the sitting until
    # «Үргэлжлүүлэх».
    place = page.locator(".exam-question-number strong")
    expect(place).to_contain_text("Question 1 of")
    page.evaluate(LEAVE)
    cover = page.locator("[data-sitting-pause]")
    expect(cover).to_be_visible()
    expect(cover.get_by_role("timer")).to_be_visible()
    resume = cover.get_by_role("button", name="Үргэлжлүүлэх", exact=True)
    expect(resume).to_be_focused()
    page.evaluate(COME_BACK)
    page.keyboard.press("j")
    expect(place).to_contain_text("Question 1 of")
    page.wait_for_timeout(1200)
    expect(cover).to_be_visible()
    page.screenshot(path=str(ART / "sitting-start-cover.png"))
    resume.click()
    expect(cover).to_have_count(0)
    page.keyboard.press("j")
    expect(place).to_contain_text("Question 2 of")
    seconds, left_after = seconds_left(context, attempt)
    assert left_after < left - 1, (left, left_after)

    # A new tab of the same sitting shows the tip again (it was closed, not ticked): nothing under it answers.
    second = context.new_page()
    second.on("pageerror", lambda error: errors.append(str(error)))
    second.goto(BASE + "/exams/attempts/" + attempt)
    tip2 = second.get_by_role("dialog", name="Үг нэмэх товч")
    expect(tip2).to_be_visible()
    radio = second.get_by_role("radio").first
    spot = radio.bounding_box()
    second.mouse.click(spot["x"] + spot["width"] / 2, spot["y"] + spot["height"] / 2)
    expect(radio).not_to_be_checked()
    where = second.locator(".exam-question-number strong")
    before = where.inner_text()
    second.keyboard.press("j")
    second.wait_for_timeout(300)
    expect(where).to_have_text(before)
    # Ticked, it stays away for good in this browser.
    tip2.get_by_label("Дахиж харуулахгүй").check()
    tip2.get_by_role("button", name="Ойлголоо", exact=True).click()
    expect(tip2).to_have_count(0)
    assert second.evaluate(f"localStorage.getItem('{TIP}')") == "hidden"
    second.reload()
    expect(second.locator("[data-word-catch]")).to_be_visible()
    second.wait_for_timeout(500)
    expect(second.locator("[data-word-tip]")).to_have_count(0)

    # Leaving by accident asks first. Back from the exam page the app opened it from: the browser moves, the sitting
    # stays and asks, and no key reaches it; «Шалгалтад үлдэх» and Escape keep it.
    page.bring_to_front()
    asked = []
    page.on("dialog", lambda dialog: (asked.append(dialog.type), dialog.accept()))
    # A typed address (here page.goto) gets the browser's own question while the sitting runs.
    page.goto(BASE + "/exams/sat-free")
    assert asked == ["beforeunload"], asked
    asked.clear()
    page.get_by_role("link", name="Нээлттэй оролдлого", exact=False).click()
    page.wait_for_url("**/exams/attempts/" + attempt)
    expect(place).to_be_visible()
    ask = page.get_by_role("alertdialog")
    page.evaluate("history.back()")
    expect(ask).to_contain_text("Шалгалтаас гарах уу?")
    expect(ask.get_by_role("timer")).to_be_visible()
    assert page.url == BASE + "/exams/attempts/" + attempt, page.url
    stay = ask.get_by_role("button", name="Шалгалтад үлдэх", exact=True)
    expect(stay).to_be_focused()
    at = place.inner_text()
    page.keyboard.press("j")
    page.wait_for_timeout(300)
    expect(place).to_have_text(at)
    page.screenshot(path=str(ART / "sitting-leave-ask.png"))
    page.keyboard.press("Escape")
    expect(ask).to_have_count(0)
    page.evaluate("history.back()")
    expect(ask).to_be_visible()
    stay.click()
    expect(ask).to_have_count(0)
    assert page.url == BASE + "/exams/attempts/" + attempt, page.url
    # F5 asks the page's question; «Дахин ачаалах» reloads with no second (browser) question.
    page.keyboard.press("F5")
    expect(ask).to_contain_text("Хуудсыг дахин ачаалах уу?")
    with page.expect_navigation():
        ask.get_by_role("button", name="Дахин ачаалах", exact=True).click()
    expect(place).to_be_visible()
    assert asked == [], asked
    # The browser's own reload asks the browser's question while the sitting runs.
    page.locator(".sit-detail").click(position={"x": 4, "y": 4})
    page.reload()
    expect(place).to_be_visible()
    assert asked == ["beforeunload"], asked
    # «Гарах» goes where Back was going, without the browser's question; the sitting runs on.
    page.goto(BASE + "/exams/sat-free")
    asked.clear()
    page.get_by_role("link", name="Нээлттэй оролдлого", exact=False).click()
    page.wait_for_url("**/exams/attempts/" + attempt)
    expect(place).to_be_visible()
    page.evaluate("history.back()")
    ask.get_by_role("button", name="Гарах", exact=True).click()
    page.wait_for_url(BASE + "/exams/sat-free")
    expect(page.get_by_role("link", name="Нээлттэй оролдлого", exact=False)).to_be_visible()
    assert asked == [], asked

    assert context.request.post(BASE + "/api/mock-attempts/" + attempt + "/end", headers=ORIGIN).status == 200
    assert not errors, errors
    browser.close()

print("PASS: sitting start countdown (cancel, opens itself at zero, clock starts then), forced add-word tip (focus, Escape, dark layer, Tab, closed on the countdown stays closed, ticked stays away), cover on leaving with the clock running and keys held, Back/F5 ask before leaving (stay, Escape, reload, leave) and the browser asks on its own reload")
