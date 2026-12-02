"""TOPIK Ⅱ mock 05: the four-picture options of listening items 1 and 2 (see pictures.py for the kit and the runner).

  python -X utf8 MockExmps/topik-mocks/_source/pictures.py --only=topik2-mock-05 --png
"""
from __future__ import annotations

from pictures import BLUE, FLOOR, RED, man, park, woman
from scenes import INK, WHITE, circle, counter, ellipse, line, path, rect, svg

# --- item 1: a rectangular shield kite (방패연) in a park on a windy day ----------------------------------------------

SKY = '#CFE3EE'
STICK = '#8A6A45'
STRING = '#4A4F57'
REEL_AT = (6, -78)                                                     # reel centre, held at the belly by both handles
HOLD_REEL = dict(right=(16, -103, 30, -92, 26, -78), left=(-16, -103, -24, -88, -14, -78))
KITE_AT = (0, -214)                                                    # kite centre, held above the head with both hands
HOLD_KITE_UP = dict(right=(16, -103, 34, -140, 22, -184), left=(-16, -103, -34, -140, -22, -184))
POINT_UP = (16, -103, 30, -134, 44, -170)                             # pointing up and ahead at the flying kite
WIND = ''.join(path(f'M {x} {y} q 18 -8 36 0 t 36 0', 'none', '#9FB4C3', 3) for x, y in ((150, 40), (212, 74), (300, 28)))


def kite(cx, cy, s=1.0, tilt=0):
    """A rectangular shield kite: paper on a bamboo frame, a red disc at the top, a round hole in the middle."""
    w, h = 52 * s, 64 * s
    x0, y0 = cx - w / 2, cy - h / 2
    body = (rect(x0, y0, w, h, 2, '#FAF7EF', INK, 2.5) + rect(x0, y0 + h * 0.74, w, h * 0.26, 0, '#7FA7C9')
            + circle(cx, cy + 3 * s, 9 * s, SKY, INK, 1.5) + circle(cx, y0 + 13 * s, 7 * s, '#C9655C', INK, 1.5)
            + line(cx, y0, cx, y0 + h, STICK, 2) + line(x0, y0 + 2 * s, x0 + w, y0 + 2 * s, STICK, 2)
            + line(x0, y0, x0 + w, y0 + h, STICK, 1.6) + line(x0 + w, y0, x0, y0 + h, STICK, 1.6)
            + rect(x0, y0, w, h, 2, 'none', INK, 2.5))
    return f'<g transform="rotate({tilt} {cx} {cy})">{body}</g>' if tilt else body


def reel(cx, cy):
    """A wooden string reel (얼레) seen from the side: string wound between two round ends, a handle on each side."""
    return (line(cx - 21, cy, cx + 21, cy, STICK, 5) + rect(cx - 11, cy - 11, 22, 22, 2, '#F3EEE2', INK, 1.5)
            + ''.join(line(cx - 7 + 4.5 * k, cy - 11, cx - 7 + 4.5 * k, cy + 11, '#B8B0A0', 1.2) for k in range(4))
            + ellipse(cx - 12, cy, 4.5, 16, '#C9A46C', INK, 2) + ellipse(cx + 12, cy, 4.5, 16, '#C9A46C', INK, 2))


def string(x1, y1, x2, y2, sag=16):
    return path(f'M {x1} {y1} Q {(x1 + x2) / 2} {(y1 + y2) / 2 + sag} {x2} {y2}', 'none', STRING, 1.8)


def shirt(fn):
    return RED if fn is woman else BLUE


def kite_and_reel(kite_holder, reel_holder):
    """``reel_holder`` (left) stands a few steps back with the reel; ``kite_holder`` (right) holds the kite up."""
    rx, kx = 130, 340
    return svg(*park(), WIND,
               string(rx + REEL_AT[0], FLOOR + REEL_AT[1], kx, FLOOR + KITE_AT[1] + 12),
               reel_holder(rx, props=reel(*REEL_AT), shirt=shirt(reel_holder), **HOLD_REEL),
               kite_holder(kx, flip=True, props=kite(*KITE_AT), shirt=shirt(kite_holder), **HOLD_KITE_UP), v=0, room=False)


def flying():
    """The kite is up in the sky; the woman holds the reel and the man beside her points up at the kite."""
    mx, wx, kx, ky = 112, 218, 392, 74
    return svg(*park(), WIND, string(wx + REEL_AT[0], FLOOR + REEL_AT[1], kx, ky + 12, sag=34), kite(kx, ky, 0.62, 14),
               man(mx, right=POINT_UP, shirt=BLUE), woman(wx, props=reel(*REEL_AT), shirt=RED, **HOLD_REEL), v=0, room=False)


def alone():
    """The man holds the kite up in one hand and the reel in the other; the woman stands a few steps away."""
    kite_hand, reel_hand = (16, -103, 36, -140, 30, -186), (-16, -103, -28, -86, -24, -68)
    mx = 150
    return svg(*park(), WIND, string(mx - 44, FLOOR - 66, mx + 30, FLOOR - 200, sag=8),
               man(mx, props=reel(-44, -66) + kite(30, -216), right=kite_hand, left=reel_hand, shirt=BLUE),
               woman(360, flip=True, shirt=RED), v=0, room=False)


def ii05_l01():
    return [kite_and_reel(man, woman), flying(), kite_and_reel(woman, man), alone()]


# --- item 2: tying the ribbon of a hanbok jacket in a hanbok rental shop ----------------------------------------------

JACKET_M, RIBBON_M = '#7FA7C9', '#2F5A75'                 # the man's light-blue jacket (저고리) and its ribbon (고름)
JACKET_W, RIBBON_W, SKIRT_W = '#F2C94C', '#7A4E9E', '#C9655C'
TROUSERS = '#E2E6E9'                                      # the man's light hanbok trousers (바지)
HANGER = '#6B6F75'
TIE = dict(right=(16, -103, 34, -100, 48, -94), left=(-16, -103, 14, -92, 44, -90))       # hands at the other's chest
SELF_TIE = dict(right=(16, -103, 30, -96, 14, -90), left=(-16, -103, -24, -92, 6, -88))   # hands at one's own chest
HOLD_HANGER = (16, -103, 36, -118, 46, -134)


def hanbok_front(ribbon, skirt=None):
    """In a person's props: the white collar band and the long ribbon of a hanbok jacket; for a woman also the long
    skirt (치마) from the chest down."""
    out = path('M -17 -86 L 17 -86 L 28 -8 L -28 -8 Z', skirt, INK, 2.5) if skirt else ''
    return (out + path('M -9 -113 L 12 -88', 'none', INK, 9) + path('M -9 -113 L 12 -88', 'none', WHITE, 5)
            + path('M 10 -86 Q 6 -72 3 -56', 'none', ribbon, 5) + path('M 10 -86 Q 14 -72 17 -58', 'none', ribbon, 5)
            + circle(10, -88, 4.5, ribbon, INK, 1.5))


def jacket(cx, top, colour, ribbon, h=26):
    """A hanbok jacket seen flat on a hanger: body, wide sleeves, collar band and ribbon."""
    b = top + h
    return (path(f'M {cx - 18} {top} L {cx + 18} {top} L {cx + 36} {top + 22} L {cx + 27} {top + 30} L {cx + 18} {top + 20} '
                 f'L {cx + 18} {b} L {cx - 18} {b} L {cx - 18} {top + 20} L {cx - 27} {top + 30} L {cx - 36} {top + 22} Z', colour, INK, 2)
            + line(cx - 8, top + 1, cx + 7, top + 18, WHITE, 3.5)
            + line(cx + 7, top + 18, cx + 4, b + 22, ribbon, 3) + line(cx + 7, top + 18, cx + 11, b + 20, ribbon, 3))


def hanger(cx, top):
    return path(f'M {cx - 3} {top - 2} q 0 -9 7 -8', 'none', HANGER, 2) + path(f'M {cx - 22} {top + 8} L {cx} {top - 1} L {cx + 22} {top + 8}', 'none', HANGER, 3)


def hanbok_rail(x0=300, x1=474, y=70):
    """A wall rail with three women's hanbok (jacket over a long skirt) on hangers."""
    out = line(x0, y, x1, y, STICK, 5) + line(x0 + 4, y - 14, x0 + 4, y, STICK, 4) + line(x1 - 4, y - 14, x1 - 4, y, STICK, 4)
    for i, (j, s) in enumerate((('#F2C94C', '#C9655C'), ('#9CC7A6', '#8B6BB1'), ('#F4B6C2', '#4F7CAC'))):
        cx, top = x0 + 32 + i * 56, y + 10
        out += (hanger(cx, top) + path(f'M {cx - 20} {top + 22} L {cx + 20} {top + 22} L {cx + 29} {top + 118} L {cx - 29} {top + 118} Z', s, INK, 2)
                + jacket(cx, top + 6, j, s, h=20))
    return out


def mirror_stand(x, w=62, h=186):
    top = FLOOR - h
    return (line(x + 10, FLOOR - 6, x - 2, FLOOR, STICK, 6) + line(x + w - 10, FLOOR - 6, x + w + 2, FLOOR, STICK, 6)
            + rect(x, top, w, h - 6, 6, '#9C7A55', INK, 3) + rect(x + 7, top + 7, w - 14, h - 20, 4, '#DCEBF2', INK, 2)
            + line(x + 16, top + 34, x + 34, top + 16, WHITE, 4) + line(x + 16, top + 58, x + 46, top + 28, WHITE, 3))


def shop(*people):
    return svg(mirror_stand(26), hanbok_rail(), *people, counter(346, FLOOR, 120, 84), v=0)


def ii05_l02():
    return [
        shop(man(185, shirt=JACKET_M, pants=TROUSERS, props=hanbok_front(RIBBON_M)), woman(240, flip=True, shirt=RED, **TIE)),
        shop(woman(185, shirt=JACKET_W, props=hanbok_front(RIBBON_W, SKIRT_W)), man(240, flip=True, shirt=BLUE, **TIE)),
        shop(man(150, flip=True, shirt=JACKET_M, pants=TROUSERS, props=hanbok_front(RIBBON_M), **SELF_TIE), woman(408, shirt=RED)),
        shop(man(165, shirt=BLUE), woman(258, flip=True, shirt=RED, right=HOLD_HANGER,
                                         front=hanger(46, -132) + jacket(46, -126, JACKET_M, RIBBON_M, h=34))),
    ]


ITEMS = {1: ii05_l01, 2: ii05_l02}
