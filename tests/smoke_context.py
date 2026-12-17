"""Imported by every browser suite before it opens a browser.

The add-word key's tip (src/modules/vocabulary/word-catch.tsx, owner 2026-12-17) darkens every sitting, practice and
Workshop page until «Ойлголоо», and nothing under it can be pressed. Each new browser context therefore starts as a
student who ticked «Дахиж харуулахгүй». A suite that tests the tip opens its context with word_tip=True
(tests/sitting_start_smoke.py).
"""
from playwright.sync_api import Browser

TIP_SET_ASIDE = "try{localStorage.setItem('education-word-catch-tip','hidden')}catch(e){}"
_new_context = Browser.new_context


def _context(self, *args, word_tip=False, **kwargs):
    context = _new_context(self, *args, **kwargs)
    if not word_tip:
        context.add_init_script(TIP_SET_ASIDE)
    return context


# `browser.new_page` makes its own context without going through `new_context`.
_new_page = Browser.new_page


def _page(self, *args, word_tip=False, **kwargs):
    page = _new_page(self, *args, **kwargs)
    if not word_tip:
        page.context.add_init_script(TIP_SET_ASIDE)
    return page


Browser.new_context = _context
Browser.new_page = _page
