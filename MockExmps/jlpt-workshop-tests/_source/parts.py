"""Row helpers for the JLPT Workshop tests. Offline authoring only; the website never imports these files.

Every row is one line, fields split by the ASCII bar `|`. The FIRST choice is always the correct one (the build
places it), and the LAST field is the Mongolian explanation. See AUTHORING.md for the full brief.
"""


def rows(text):
    out = []
    for line in text.strip().splitlines():
        line = line.strip()
        if line:
            out.append([field.strip() for field in line.split('|')])
    return out


def choices(text):
    """`stem|correct|wrong|wrong|wrong|тайлбар`"""
    result = []
    for fields in rows(text):
        stem, *options, explanation = fields
        result.append(dict(prompt=stem, choices=options, explanation=explanation))
    return result


def order(text):
    """`prefix|chunk1/chunk2/chunk3/chunk4|suffix|тайлбар` (chunks in the correct order; ★ is the third)."""
    return [dict(prefix=p, chunks=[c.strip() for c in c4.split('/')], suffix=s, explanation=e) for p, c4, s, e in rows(text)]


def passage(text, questions):
    """One text with its questions (rows as in `choices`). Newlines in `text` are kept (notices, tables)."""
    return dict(passage=text.strip('\n'), questions=choices(questions))


def talks(text):
    """課題理解 / ポイント理解: `situation|question|dialogue|correct|wrong|wrong|wrong|тайлбар`.

    The narrator reads situation + question, the dialogue follows (`女：…男：…`), then the question again.
    """
    result = []
    for fields in rows(text):
        situation, question, dialogue, *options, explanation = fields
        result.append(dict(situation=situation, question=question, dialogue=dialogue, choices=options, explanation=explanation))
    return result


def says(text):
    """発話表現: `situation|voice|correct|wrong|wrong|тайлбар`; voice is 男 or 女 (who reads the three choices)."""
    result = []
    for fields in rows(text):
        situation, voice, *options, explanation = fields
        result.append(dict(situation=situation, voice=voice, choices=options, explanation=explanation))
    return result


def replies(text):
    """即時応答: `男：line|correct|wrong|wrong|тайлбар`; the other gender reads the three replies."""
    result = []
    for fields in rows(text):
        line, *options, explanation = fields
        result.append(dict(line=line, choices=options, explanation=explanation))
    return result


def reading(level, number, **parts):
    return dict(skill='reading', level=level, number=number, **parts)


def listening(level, number, **parts):
    return dict(skill='listening', level=level, number=number, **parts)
