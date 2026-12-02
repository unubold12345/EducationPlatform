"""Constructors for the TOEFL Listening Lab test files (named parts.py so it never shadows the TOEFL pack's common.py). See AUTHORING.md for the rules each field must follow."""

from __future__ import annotations


def q(stem: str, a: str, b: str, c: str, d: str, answer: str, kind: str, why: str, quote: str = "") -> dict:
    """A four-option question about a recording.

    `answer` is "A"-"D". `why` is the Mongolian explanation the student reads after the test. `quote` is the exact
    English words of the script that support the key (copied character for character); it may be empty only for
    NOT/EXCEPT questions and main-idea questions.
    """
    return {"q": stem, "options": [a, b, c, d], "answer": answer, "kind": kind, "why": why, "quote": quote}


def lcr(voice: str, prompt: str, a: str, b: str, c: str, d: str, answer: str, why: str) -> dict:
    """Listen and Choose a Response: one spoken sentence (never printed) and four printed replies. `why` is Mongolian."""
    return {"type": "choose_response", "voice": voice, "prompt": prompt, "options": [a, b, c, d], "answer": answer,
            "why": why}


def conversation(setting: str, voices: dict[str, str], script: list[tuple[str, str]], questions: list[dict]) -> dict:
    """Listen to a Conversation: two speakers (a woman and a man), the script as (speaker, line) turns, two questions."""
    return {"type": "conversation", "setting": setting, "voices": voices, "script": script, "questions": questions}


def announcement(setting: str, voice: str, script: str, questions: list[dict]) -> dict:
    """Listen to an Announcement: one speaker, two questions."""
    return {"type": "announcement", "setting": setting, "voice": voice, "script": script, "questions": questions}


def talk(subject: str, title: str, voice: str, script: str, questions: list[dict]) -> dict:
    """Listen to an Academic Talk: one lecturer, four questions. `title` is a short topic label for the test's card
    and the review ("The waggle dance of honeybees"); it is never shown before the test is finished."""
    return {"type": "talk", "subject": subject, "title": title, "voice": voice, "script": script,
            "questions": questions}
