"""Constructors for the TOEFL Reading Lab test files (named parts.py so it never shadows the TOEFL pack's common.py). See AUTHORING.md for the rules each field must follow."""

from __future__ import annotations


def q(stem: str, a: str, b: str, c: str, d: str, answer: str, kind: str, why: str, quote: str = "") -> dict:
    """A four-option question.

    `answer` is "A"-"D". `why` is the Mongolian explanation the student reads after the test. `quote` is the exact
    English words of the text that support the key (copied character for character); it may be empty only for
    NOT/EXCEPT questions and main-idea questions.
    """
    return {"q": stem, "options": [a, b, c, d], "answer": answer, "kind": kind, "why": why, "quote": quote}


def words(subject: str, text: str, notes: list[str]) -> dict:
    """Complete the Words: `text` marks each cut word as shown[missing]; `notes` has one Mongolian note per gap."""
    return {"type": "complete_words", "subject": subject, "text": text, "notes": notes}


def daily(fmt: str, heading: str, text: str, questions: list[dict]) -> dict:
    """Read in Daily Life: one everyday text and its two or three questions."""
    return {"type": "daily_life", "format": fmt, "heading": heading, "text": text.strip(), "questions": questions}


def academic(subject: str, title: str, paragraphs: list[str], questions: list[dict]) -> dict:
    """Read an Academic Passage: a titled passage of three paragraphs and five questions."""
    return {"type": "academic", "subject": subject, "title": title, "paragraphs": paragraphs, "questions": questions}
