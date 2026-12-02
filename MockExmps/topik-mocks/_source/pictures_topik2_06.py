"""TOPIK Ⅱ mock 06: the four-picture options of listening items 1 and 2 (see pictures.py for the kit and the runner).

  python -X utf8 MockExmps/topik-mocks/_source/pictures.py --only=topik2-mock-06 --png
"""
from __future__ import annotations

from pictures import FLOOR, ORANGE, VEST, held_cat, man, tree, woman
from scenes import INK, SKIN, WHITE, circle, clipboard, ellipse, hsk, line, path, pen, poly, rect, svg

# --- item 1: a pet adoption centre; who holds the cat and who fills in the form -------------------------------------

STAFF = dict(apron=VEST)                                               # the staff member's green apron
HOLD_CAT = dict(right=(16, -103, 28, -88, 14, -84), left=(-16, -103, -26, -88, -8, -82), front=held_cat(4, -84))
WRITE = dict(left=(-16, -103, -27, -86, -10, -84), right=(16, -103, 30, -92, 6, -86), props=clipboard(-6, -88), front=pen(6, -86))
HOLD_OUT = dict(right=(16, -103, 34, -100, 50, -94), front=clipboard(58, -96))
CARRIER_HAND = (16, -103, 30, -80, 34, -58)
CAGE, BARS = '#9AA5B1', '#6F7B86'
MAN_X, WOMAN_X = 170, 310


def cage_animal(cx, floor_y, kind):
    """A small animal sitting at the bottom of a cage: a cat (pointed ears) or a puppy (floppy ears)."""
    if kind == 'cat':
        c = '#D98B4F'
        return (ellipse(cx, floor_y - 10, 13, 10, c, INK, 1.5) + circle(cx, floor_y - 26, 9, c, INK, 1.5)
                + poly([(cx - 8, floor_y - 30), (cx - 6, floor_y - 40), (cx - 1, floor_y - 33)], c, INK, 1.2)
                + poly([(cx + 1, floor_y - 33), (cx + 6, floor_y - 40), (cx + 8, floor_y - 30)], c, INK, 1.2)
                + circle(cx - 3, floor_y - 27, 1.4, INK) + circle(cx + 3, floor_y - 27, 1.4, INK))
    c = '#E3C9A0'
    return (ellipse(cx, floor_y - 10, 14, 10, c, INK, 1.5) + circle(cx, floor_y - 26, 10, c, INK, 1.5)
            + ellipse(cx - 9, floor_y - 25, 4, 8, '#A9764A', INK, 1.2) + ellipse(cx + 9, floor_y - 25, 4, 8, '#A9764A', INK, 1.2)
            + circle(cx - 3, floor_y - 28, 1.4, INK) + circle(cx + 3, floor_y - 28, 1.4, INK) + circle(cx, floor_y - 23, 2, INK))


def cage(x, y, w, h, kind=None):
    """One wire cage seen from the front, with a bowl or an animal inside, the bars drawn over it."""
    out = rect(x, y, w, h, 3, '#EEF1F3', CAGE, 3) + rect(x + 3, y + h - 8, w - 6, 5, 1, '#D8CDBA')
    out += cage_animal(x + w / 2, y + h - 5, kind) if kind else ellipse(x + w / 2, y + h - 9, 9, 4, '#4F7CAC', INK, 1.2)
    out += ''.join(line(x + bx, y + 3, x + bx, y + h - 3, BARS, 1.6) for bx in range(8, int(w) - 4, 9))
    return out + rect(x, y, w, h, 3, 'none', CAGE, 3)


def cage_rack(x, kinds):
    """Four cages in two rows on a low cabinet against the back wall."""
    w, h, top = 54, 58, 96
    out = rect(x - 4, top - 6, 2 * w + 14, 2 * h + 16, 4, '#C9D1D8', INK, 2)
    for i, kind in enumerate(kinds):
        out += cage(x + 2 + (i % 2) * (w + 2), top + (i // 2) * (h + 4), w, h, kind)
    return out + rect(x - 4, top + 2 * h + 10, 2 * w + 14, FLOOR - 4 - (top + 2 * h + 10), 4, '#B98A57', INK, 2.5)


def paw_sign(cx, cy):
    """A paw print on a round wall plaque (no lettering)."""
    return (circle(cx, cy, 24, '#F3EAD8', INK, 2.5) + ellipse(cx, cy + 7, 9, 7, '#8A5A3B')
            + ''.join(circle(cx + dx, cy + dy, 3.6, '#8A5A3B') for dx, dy in ((-10, -4), (-4, -11), (4, -11), (10, -4))))


def pet_carrier(hx, hy):
    """An empty plastic pet carrier held by its top handle at (hx, hy); its wire door faces the viewer."""
    x0, y0, w, h = hx - 20, hy + 7, 40, 34
    return (path(f'M {hx - 9} {hy + 8} Q {hx} {hy - 6} {hx + 9} {hy + 8}', 'none', '#3E6E8E', 4)
            + rect(x0, y0, w, h, 6, '#7FA7C9', INK, 2) + rect(x0 + 6, y0 + 6, w - 12, h - 11, 3, '#2E3440', INK, 1.5)
            + ''.join(line(x0 + 10 + k * 6.5, y0 + 7, x0 + 10 + k * 6.5, y0 + h - 6, '#C9D1D8', 1.6) for k in range(4)))


def shelter(staff_kw, visitor_kw):
    """The staff member (left, green apron) and the visitor (right, facing him) in front of the cage racks."""
    return svg(cage_rack(18, ('cat', None, 'dog', 'cat')), cage_rack(350, ('dog', 'cat', None, 'dog')), paw_sign(240, 70),
               man(MAN_X, **STAFF, **staff_kw), woman(WOMAN_X, flip=True, **visitor_kw), v=0)


def ii06_l01():
    return [
        shelter(WRITE, HOLD_CAT),
        shelter(HOLD_CAT, WRITE),
        shelter(HOLD_OUT, HOLD_CAT),
        shelter(HOLD_CAT, dict(right=CARRIER_HAND, front=pet_carrier(34, -58))),
    ]


# --- item 2: a water station beside a marathon course ------------------------------------------------------------------

RUNNER_SHIRT, SHORTS = ORANGE, '#2E3440'
HELPER_SHIRT = '#F2EFE8'
TABLE_TOP = FLOOR - 62
GIVE = (16, -103, 40, -112, 64, -108)           # a long reach across the table: the hand at (64, -108)
TAKE = (16, -103, 32, -108, 46, -106)            # reaching out to take something
CLAP = dict(right=(16, -103, 26, -96, 5, -106), left=(-16, -103, -24, -96, -5, -106),
            front=path('M 22 -112 l 9 -7 M 24 -101 l 11 -1 M -22 -112 l -9 -7 M -24 -101 l -11 -1', 'none', INK, 2.5))


def paper_cup(cx, cy, s=1.0):
    """A white paper cup with a blue band, its centre at (cx, cy)."""
    return (poly([(cx - 7 * s, cy - 9 * s), (cx + 7 * s, cy - 9 * s), (cx + 5 * s, cy + 9 * s), (cx - 5 * s, cy + 9 * s)], WHITE, INK, 1.8)
            + rect(cx - 6.2 * s, cy - 2 * s, 12.4 * s, 4 * s, 0, '#7FA7C9') + ellipse(cx, cy - 9 * s, 7 * s, 2 * s, '#CFE3EE', INK, 1.2))


def banana(cx, cy, tilt=0, s=1.0):
    """One yellow banana lying as a crescent, centre at (cx, cy)."""
    body = (path(f'M {-16 * s} {-2 * s} Q 0 {14 * s} {16 * s} {-4 * s} Q 0 {5 * s} {-16 * s} {-2 * s} Z', '#F2D04B', INK, 1.8)
            + line(16 * s, -4 * s, 19 * s, -7 * s, '#6B5A2B', 3) + circle(-16 * s, -2 * s, 1.6 * s, '#6B5A2B'))
    return f'<g transform="translate({cx} {cy}) rotate({tilt})">{body}</g>'


def water_table(x0=60, x1=250):
    """A folding table with rows of paper cups and a tray of bananas."""
    out = (line(x0 + 14, TABLE_TOP, x0 + 22, FLOOR, '#6F7B86', 5) + line(x1 - 14, TABLE_TOP, x1 - 22, FLOOR, '#6F7B86', 5)
           + rect(x0, TABLE_TOP - 4, x1 - x0, 10, 3, '#E8ECEF', INK, 2.5))
    out += ''.join(paper_cup(x0 + 18 + k * 19, TABLE_TOP - 13) for k in range(4))
    tray_x = x1 - 74
    out += ellipse(tray_x, TABLE_TOP - 6, 34, 6, '#B98A57', INK, 2)
    out += (banana(tray_x - 9, TABLE_TOP - 13, -8, 1.15) + banana(tray_x + 11, TABLE_TOP - 14, 10, 1.15)
            + banana(tray_x + 1, TABLE_TOP - 21, 0, 1.15))
    return out


def runner_gear():
    """In a person's props: dark running shorts over bare legs and a blank white race bib on the shirt."""
    return (path('M -17 -54 L 17 -54 L 19 -28 L 3 -28 L 0 -38 L -3 -28 L -19 -28 Z', SHORTS, INK, 2)
            + rect(-11, -98, 22, 17, 2, WHITE, INK, 1.8)
            + ''.join(circle(px, py, 1.3, '#8A98A4') for px, py in ((-8, -95), (8, -95), (-8, -84), (8, -84))))


def course():
    """A road along a park: sky, two trees, the grey road with a kerb and a traffic cone."""
    cone = lambda x: (poly([(x - 10, 300), (x + 10, 300), (x + 3, 270), (x - 3, 270)], ORANGE, INK, 2)
                      + rect(x - 7, 284, 14, 5, 1, WHITE) + rect(x - 14, 298, 28, 5, 2, ORANGE, INK, 1.5))
    return [hsk._cloud(120, 58, 0.8), hsk._cloud(380, 46, 0.6), tree(40, 286, 0.8), tree(448, 286, 0.85),
            rect(0, 290, 480, 70, 0, '#B9BEC3'), rect(0, 286, 480, 6, 0, '#D9DCD6'), cone(462)]


def helper(fn, x, **kw):
    return fn(x, apron=VEST, shirt=HELPER_SHIRT, **kw)


def runner(fn, x, **kw):
    kw.setdefault('hair_style', 'bun' if fn is woman else None)
    return fn(x, shirt=RUNNER_SHIRT, pants=SKIN, props=runner_gear() + kw.pop('props', ''), **kw)


def handing(helper_fn, runner_fn, item):
    """The helper behind the table reaches across it and hands ``item`` to the runner standing at its end."""
    hx, rx = 160, 282
    return svg(*course(), helper(helper_fn, hx, right=GIVE, front=item(64, -110)), water_table(),
               runner(runner_fn, rx, flip=True, right=TAKE), v=0, room=False)


def striding_runner(x):
    """A runner in mid-stride heading right, leaning forward, arms swinging, with speed lines behind him."""
    feet = (ellipse(-13, -3, 11, 5, INK), ellipse(13, -3, 11, 5, INK))
    body = man(x, shirt=RUNNER_SHIRT, pants='none', bend=10, props=runner_gear(),
               right=(16, -103, 34, -86, 40, -104), left=(-16, -103, -30, -84, -36, -66))
    for f in feet:                                    # the kit's standing feet; the stride below draws its own
        body = body.replace(f, '', 1)
    g = FLOOR
    legs = (path(f'M {x - 6} {g - 46} Q {x - 18} {g - 28} {x - 36} {g - 34}', 'none', SKIN, 12)
            + path(f'M {x + 6} {g - 46} Q {x + 22} {g - 30} {x + 26} {g - 6}', 'none', SKIN, 12)
            + ellipse(x - 40, g - 34, 10, 5, INK) + ellipse(x + 32, g - 4, 11, 5, INK))
    speed = ''.join(line(x - 92 + d, g - 120 + k * 22, x - 60 + d, g - 120 + k * 22, '#8A98A4', 3) for k, d in ((0, 8), (1, 0), (2, 8)))
    return speed + legs + body


def ii06_l02():
    return [
        handing(woman, man, lambda hx, hy: banana(hx + 4, hy - 6, -62, 1.35)),
        handing(man, woman, paper_cup),
        svg(*course(), helper(woman, 150, **CLAP), water_table(), striding_runner(380), v=0, room=False),
        handing(woman, man, paper_cup),
    ]


ITEMS = {1: ii06_l01, 2: ii06_l02}
