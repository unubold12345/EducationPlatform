"""TOPIK Ⅰ mock 05, listening 15 and 16 (seasons and Korean culture), drawn with the shared kit (scenes.py, pictures.py).

15: watermelon by a valley stream. The man stands knee-deep in the stream and waves towards the bank, where the woman
sits on a big rock eating a slice of watermelon (key ②); the options swap who wades and who eats, put both people in
the water, or give the seated woman a cup instead of watermelon.
16: a kite in a winter field. The woman holds the reel of a kite flying high while the man points up at it (key ①); the
options swap who flies it, keep the kite in the woman's hands, or give each of them a flying kite.
"""
from __future__ import annotations

from pictures import BLUE, FLOOR, PURPLE, RED, man, tree, woman
from scenes import INK, WHITE, circle, ellipse, hsk, line, path, poly, rect, svg

# --- 15: watermelon by a valley stream -------------------------------------------------------------------------------

STREAM = '#8CC7E0'
SAND = '#E3D3A8'
SEAT_X, SEAT_GROUND = 100, 328      # the person sitting on the rock: lap on its top (y 278-292), feet on the sand
WADE_X = 330                        # one person wading, facing the bank (flipped)
WADE_PAIR = (282, 404)              # both wading (option ③)
WATER_Y = 290                       # the stream's surface across the waders' knees


def valley():
    sky = circle(420, 56, 22, '#F6D36B', INK, 2.5) + hsk._cloud(120, 62, 0.7) + hsk._cloud(300, 46, 0.5)
    hills = (path('M 0 214 Q 70 128 160 186 Q 240 110 330 176 Q 410 124 480 168 L 480 300 L 0 300 Z', '#A9CC94', INK, 2)
             + path('M 0 252 Q 120 196 236 246 Q 350 206 480 240 L 480 300 L 0 300 Z', '#8DBA78', INK, 2))
    trees = tree(34, 262, 0.45) + tree(262, 254, 0.38) + tree(452, 252, 0.42)
    ground = (path('M 0 262 Q 100 256 200 264 L 224 360 L 0 360 Z', SAND)
              + path('M 200 264 Q 340 252 480 260 L 480 360 L 224 360 Z', STREAM)
              + path('M 0 262 Q 100 256 200 264 Q 340 252 480 260', 'none', INK, 2))
    ripples = ''.join(path(f'M {x} {y} q 12 -5 24 0', 'none', '#D6EEF7', 3) for x, y in ((236, 274), (380, 270), (440, 282)))
    pebbles = ellipse(42, 348, 13, 6, '#BDB6AA', INK, 1.5) + ellipse(194, 304, 9, 5, '#BDB6AA', INK, 1.5)
    return [sky, hills, trees, ground, ripples, pebbles]


def rock():
    """A big flat grey rock on the sandy bank, sat on like a bench: its top at about y 280, its foot (y 320) just behind
    the sitter's feet so that they rest on the sand in front of it."""
    return (path('M 22 320 L 26 300 Q 32 282 64 279 L 142 277 Q 176 281 180 300 L 184 320 Z', '#A9A39A', INK, 2.5)
            + path('M 36 306 q 14 -5 28 0', 'none', '#8E887F', 2.5) + path('M 142 304 q 16 -4 30 0', 'none', '#8E887F', 2.5))


def melon(cx, top, w):
    """A slice of watermelon: the flat red side up at ``top``, the green rind curving below it."""
    h = w / 2

    def half(inset, fill, stroke=None):
        x0, x1, d = cx - w / 2 + inset, cx + w / 2 - inset, h - inset
        return path(f'M {x0} {top} Q {cx} {top + 2 * d} {x1} {top} Z', fill, stroke, 2 if stroke else 0)

    k = w / 30
    seeds = ''.join(ellipse(cx + dx * k, top + dy * k, 1.3, 1.8, INK) for dx, dy in ((-5, 3), (0, 5), (5, 3), (-2, 8), (3, 8)))
    return half(0, '#3E8E4E') + half(2.5, '#DDEFC8') + half(4.5, '#E2524F') + seeds + half(0, 'none', INK)


# Seated on the rock, a slice of watermelon held up to the mouth.
EAT = (16, -103, 36, -112, 15, -128)
HELD_MELON = melon(3, -142, 30)
PLATE = ellipse(152, 281, 20, 5, WHITE, INK, 2) + melon(152, 269, 24)     # a second slice on a plate on the rock
# The free hand rests on the rock beside the hip (the seated upper body sits 8 lower, so this is scene y 286).
REST_L = (-16, -103, -28, -78, -34, -50)
# Seated on the rock, drinking from a cup.
DRINK = (16, -103, 44, -112, 21, -139)
CUP = ('<g transform="rotate(-25 6 -132)">' + rect(-2, -144, 16, 19, 3, '#7FB3D5', INK, 2)
       + rect(-2, -144, 16, 4, 2, '#DCEBF5', INK, 1.5) + '</g>')
# Standing in the water (flipped to face the bank) and waving with the raised hand.
WAVE = (16, -103, 38, -124, 34, -160)
WAVE_LINES = path('M 46 -168 q 7 6 0 13', 'none', INK, 2) + path('M 53 -174 q 10 10 0 22', 'none', INK, 2)


def water_over(*xs):
    """The stream drawn again in front of the waders' lower legs, with a ring of ripples round each pair of knees."""
    surface = path(f'M 207 {WATER_Y} L 480 {WATER_Y} L 480 360 L 224 360 Z', STREAM, opacity=0.9)
    rings = ''.join(ellipse(x, WATER_Y + 1, 25, 5, 'none', '#E8F6FB', 2.5) for x in xs)
    ripples = ''.join(path(f'M {x} {y} q 12 -5 24 0', 'none', '#D6EEF7', 3) for x, y in ((252, 330), (430, 340), (330, 348)))
    return surface + rings + ripples + path('M 200 264 L 224 360', 'none', INK, 2)


def eater(person_fn, shirt):
    return person_fn(SEAT_X, ground=SEAT_GROUND, seated=True, shirt=shirt, right=EAT, left=REST_L, front=HELD_MELON)


def waver(person_fn, shirt, x=WADE_X):
    return person_fn(x, flip=True, shirt=shirt, right=WAVE, front=WAVE_LINES)


def i05_l15():
    return [
        svg(*valley(), rock(), PLATE, eater(man, BLUE), waver(woman, PURPLE), water_over(WADE_X), room=False),
        svg(*valley(), rock(), PLATE, eater(woman, PURPLE), waver(man, BLUE), water_over(WADE_X), room=False),
        svg(*valley(), rock(), woman(WADE_PAIR[0], shirt=PURPLE), waver(man, BLUE, WADE_PAIR[1]), water_over(*WADE_PAIR),
            room=False),
        svg(*valley(), rock(), woman(SEAT_X, ground=SEAT_GROUND, seated=True, shirt=PURPLE, right=DRINK, left=REST_L, front=CUP),
            waver(man, BLUE), water_over(WADE_X), room=False),
    ]


# --- 16: a kite in a winter field ------------------------------------------------------------------------------------

FLYER_X, WATCHER_X = 230, 112
KITE_AT = (372, 74)
SECOND_KITE_AT = (186, 48)       # the man's own kite in option ④: downwind like hers, its string between the heads
KITE_COLOURS = ('#D9695F', '#F2C14E', '#4F7CAC', '#3E8E7E')
SECOND_COLOURS = ('#8B6BB1', '#F4F1E8', '#D98B4F', '#6E9E62')
YELLOW, TEAL_SCARF = '#F2C14E', '#3E8E7E'


def bare_tree(x, ground, s=1.0):
    c = '#8B6A4A'
    trunk = path(f'M {x - 6 * s} {ground} L {x - 3 * s} {ground - 72 * s} L {x + 3 * s} {ground - 72 * s} L {x + 6 * s} {ground} Z',
                 c, INK, 2)
    twigs = ''.join(path(f'M {x + a * s} {ground - b * s} L {x + c2 * s} {ground - d * s}', 'none', c, w * s)
                    for a, b, c2, d, w in ((0, 68, -26, 104, 5), (0, 68, 22, 112, 5), (1, 50, 30, 76, 4), (-1, 46, -30, 68, 4),
                                           (-15, 86, -24, 118, 3), (11, 90, 28, 124, 3), (0, 70, 2, 118, 4)))
    return trunk + twigs


def winter_field():
    clouds = hsk._cloud(86, 72, 0.6) + hsk._cloud(282, 40, 0.5)
    hills = path('M 0 252 Q 90 204 190 242 Q 290 194 380 238 Q 430 218 480 230 L 480 290 L 0 290 Z', '#CBD0BE', INK, 2)
    field = path('M 0 284 Q 120 276 240 284 T 480 282 L 480 360 L 0 360 Z', '#E6DEC4', INK, 2)
    grass = ''.join(path(f'M {x} {y} l -4 -9 M {x} {y} l 0 -11 M {x} {y} l 4 -9', 'none', '#B8A878', 2)
                    for x, y in ((40, 344), (156, 302), (300, 348), (420, 310), (462, 352), (70, 300), (350, 302)))
    return [clouds, hills, bare_tree(316, 262, 0.5), field, bare_tree(36, 300, 0.95), bare_tree(452, 298, 1.05), grass]


def kite(cx, cy, s=1.0, colours=KITE_COLOURS, hanging=False):
    """A diamond kite with cross spars and a bowed tail (streaming to the right when flying, hanging when held)."""
    t, r, b, lft, c = (cx, cy - 30 * s), (cx + 22 * s, cy), (cx, cy + 34 * s), (cx - 22 * s, cy), (cx, cy)
    sail = (poly([lft, t, c], colours[0]) + poly([t, r, c], colours[1]) + poly([r, b, c], colours[2]) + poly([b, lft, c], colours[3])
            + poly([t, r, b, lft], 'none', INK, 2) + line(*t, *b, INK, 1.5) + line(*lft, *r, INK, 1.5))
    bx, by = b
    if hanging:
        knots = [(bx + 4 * s, by + 16 * s), (bx - 4 * s, by + 32 * s), (bx + 3 * s, by + 48 * s)]
        tail = f'M {bx} {by} q {8 * s} {8 * s} {4 * s} {16 * s} q {-6 * s} {8 * s} {-8 * s} {16 * s} q {2 * s} {8 * s} {7 * s} {16 * s}'
    else:
        knots = [(bx + 14 * s, by + 20 * s), (bx + 34 * s, by + 38 * s), (bx + 58 * s, by + 52 * s)]
        tail = f'M {bx} {by} q {2 * s} {14 * s} {14 * s} {20 * s} q {12 * s} {6 * s} {20 * s} {18 * s} q {10 * s} {12 * s} {24 * s} {14 * s}'
    bows = ''.join(poly([(x - 6 * s, y - 4 * s), (x, y), (x - 6 * s, y + 4 * s)], '#D9695F', INK, 1)
                   + poly([(x + 6 * s, y - 4 * s), (x, y), (x + 6 * s, y + 4 * s)], '#D9695F', INK, 1) for x, y in knots)
    return sail + path(tail, 'none', INK, 1.5) + bows


# A kite reel held in both hands in front of the chest; the string leaves it at the reel's centre.
REEL_R, REEL_L = (16, -103, 32, -86, 19, -96), (-16, -103, -32, -86, -19, -96)
REEL = (rect(-12, -102, 24, 12, 3, '#B98A57', INK, 2) + line(-8, -96, 8, -96, '#F4F1E8', 3)
        + ellipse(-14, -96, 4, 11, '#9C7A55', INK, 2) + ellipse(14, -96, 4, 11, '#9C7A55', INK, 2))
REEL_Y = FLOOR - 96
# Holding a kite by its side corners in front of the chest (option ③).
HOLD_R, HOLD_L = (16, -103, 32, -88, 19, -100), (-16, -103, -32, -88, -19, -100)
HELD_KITE = kite(0, -100, 0.85, hanging=True)
# Pointing up at the kite, which flies high to the right.
POINT_UP = (16, -103, 36, -122, 54, -146)


def scarf(colour):
    return rect(-15, -125, 30, 9, 4, colour, INK, 2) + rect(4, -120, 8, 22, 3, colour, INK, 2)


def kite_string(x, kx, ky):
    """The string from the end of the reel on the kite's side up to the kite, sagging a little under its own weight."""
    side = 1 if kx > x else -1
    x0 = x + 14 * side
    return path(f'M {x0} {REEL_Y} Q {(x0 + kx) / 2 + 16 * side} {(REEL_Y + ky) / 2 + 28} {kx} {ky}', 'none', INK, 1.5)


def flyer(person_fn, shirt, scarf_colour, x=FLYER_X):
    return person_fn(x, shirt=shirt, props=scarf(scarf_colour), right=REEL_R, left=REEL_L, front=REEL)


def watcher(person_fn, shirt, scarf_colour):
    return person_fn(WATCHER_X, shirt=shirt, props=scarf(scarf_colour), right=POINT_UP)


def flying(x, at, colours=KITE_COLOURS, s=1.0):
    """A kite in the sky on its string; drawn after the person so that the string visibly leaves the reel."""
    return kite(*at, s, colours) + kite_string(x, *at)


def i05_l16():
    return [
        svg(*winter_field(), flyer(woman, RED, YELLOW), watcher(man, BLUE, TEAL_SCARF), flying(FLYER_X, KITE_AT), room=False),
        svg(*winter_field(), flyer(man, BLUE, TEAL_SCARF), watcher(woman, RED, YELLOW), flying(FLYER_X, KITE_AT), room=False),
        svg(*winter_field(), woman(FLYER_X, shirt=RED, props=scarf(YELLOW), right=HOLD_R, left=HOLD_L, front=HELD_KITE),
            man(WATCHER_X, shirt=BLUE, props=scarf(TEAL_SCARF)), room=False),
        svg(*winter_field(), flyer(woman, RED, YELLOW), flyer(man, BLUE, TEAL_SCARF, x=WATCHER_X), flying(FLYER_X, KITE_AT),
            flying(WATCHER_X, SECOND_KITE_AT, SECOND_COLOURS, 0.9), room=False),
    ]


ITEMS = {15: i05_l15, 16: i05_l16}
