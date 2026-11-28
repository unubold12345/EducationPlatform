"""TOPIK Ⅰ mock 06, listening 15 and 16 (friends and free time in the city), drawn with the shared kit (scenes.py,
pictures.py).

15: a karaoke room. The woman stands in front of the big screen singing into a microphone while the man sits on the
sofa clapping (key ②); the options swap who sings and who claps, have both of them stand and sing, or show the seated
man holding a phone to his ear instead of clapping.
16: before a bike ride by the river. The man, already wearing a helmet, holds a second helmet out to the bareheaded
woman, who reaches for it (key ④); the options swap the roles, take the man's own helmet away, or have him hand her a
bottle of water instead of a helmet.
"""
from __future__ import annotations

from pictures import BLUE, FLOOR, ORANGE, man, sofa, woman
from scenes import INK, UP_TO_EAR, circle, ellipse, hsk, line, path, phone, poly, rect, svg

# --- 15: a karaoke room ----------------------------------------------------------------------------------------------

SINGER_X = 170                  # one singer, standing in front of the screen
PAIR_X = (116, 228)             # both singing (option ③)
SOFA_X0, SOFA_W = 300, 132      # sofa back x 300-432, arms 284-448
SITTER_X, SITTER_GROUND = 366, FLOOR - 14


def karaoke_room():
    frame = rect(34, 34, 222, 146, 8, '#2E3440', INK, 3)
    picture = (rect(44, 44, 202, 126, 3, '#9FC9E0') + circle(206, 72, 12, '#F6D36B')
               + poly([(44, 170), (96, 112), (138, 146), (176, 118), (246, 170)], '#6E9E62')
               + poly([(44, 170), (120, 150), (190, 162), (246, 156), (246, 170)], '#4F8A55'))
    ball = (line(372, 0, 372, 26, '#6F7C89', 2) + circle(372, 42, 16, '#C9D1D8', INK, 2)
            + path('M 356 42 L 388 42 M 372 26 L 372 58 M 360 32 Q 372 40 384 32 M 360 52 Q 372 44 384 52', 'none', '#8A98A4', 1.5))
    sparks = ''.join(circle(x, y, r, c, None, 0, 0.8) for x, y, r, c in
                     ((304, 70, 7, '#F2C14E'), (330, 104, 6, '#D9695F'), (420, 84, 7, '#7FB3D5'), (448, 50, 6, '#8BC48A'),
                      (290, 128, 5, '#B79BD9'), (404, 128, 5, '#F2C14E')))
    return [frame + picture, ball, sparks, sofa(SOFA_X0, SOFA_W)]


# Singing: the elbow out, the hand just below the chin holding a microphone whose head is beside the mouth.
SING = (16, -103, 38, -108, 20, -122)
MIC = line(20, -116, 12, -130, '#3A4652', 5) + circle(10, -133, 6, '#5A6570', INK, 2) + circle(8, -135, 2, '#C9D1D8')
NOTE_AT = ((30, -164), (46, -148))
NOTES = ''.join(ellipse(x, y, 7, 5.5, '#FFFFFF') + line(x + 4, y, x + 4, y - 15, '#FFFFFF', 6)
                + path(f'M {x + 4} {y - 15} q 7 3 8 9', 'none', '#FFFFFF', 6) for x, y in NOTE_AT)
NOTES += ''.join(ellipse(x, y, 5, 3.5, '#8B6BB1') + line(x + 4, y, x + 4, y - 15, '#8B6BB1', 2.5)
                 + path(f'M {x + 4} {y - 15} q 7 3 8 9', 'none', '#8B6BB1', 2.5) for x, y in NOTE_AT)
# Clapping on the sofa: both hands meet beside the chin, short motion lines past them.
CLAP_R = (16, -103, 42, -106, 30, -123)
CLAP_L = (-16, -103, 4, -100, 21, -126)
CLAP_LINES = line(39, -136, 45, -143, INK, 2.5) + line(41, -125, 50, -125, INK, 2.5) + line(39, -114, 45, -107, INK, 2.5)


def singer(person_fn, x, shirt):
    return person_fn(x, shirt=shirt, right=SING, front=MIC + NOTES)


def clapper(person_fn, shirt):
    return person_fn(SITTER_X, seated=True, ground=SITTER_GROUND, shirt=shirt, right=CLAP_R, left=CLAP_L, front=CLAP_LINES)


def caller(person_fn, shirt):
    return person_fn(SITTER_X, seated=True, ground=SITTER_GROUND, shirt=shirt, right=UP_TO_EAR, front=phone(*UP_TO_EAR[4:]))


def i06_l15():
    return [
        svg(*karaoke_room(), singer(man, SINGER_X, BLUE), clapper(woman, ORANGE), v=2, room=True),
        svg(*karaoke_room(), singer(woman, SINGER_X, ORANGE), clapper(man, BLUE), v=2, room=True),
        svg(*karaoke_room(), singer(woman, PAIR_X[0], ORANGE), singer(man, PAIR_X[1], BLUE), v=2, room=True),
        svg(*karaoke_room(), singer(woman, SINGER_X, ORANGE), caller(man, BLUE), v=2, room=True),
    ]


# --- 16: helmets before a bike ride by the river ---------------------------------------------------------------------

GIVER_X, TAKER_X = 190, 330     # the giver faces right, the taker stands past the meeting point facing left (flipped)
BIKE_GROUND = 300
OWN_HELMET, SPARE_HELMET = '#D9695F', '#8B6BB1'


def riverside():
    sky = hsk._cloud(92, 52, 0.7) + hsk._cloud(318, 38, 0.55)
    towers = ''
    for x, top, w, c in ((18, 132, 40, '#B9C4CE'), (64, 112, 34, '#A9B5C0'), (104, 140, 46, '#C4CDD5'),
                         (300, 120, 38, '#A9B5C0'), (344, 100, 30, '#B9C4CE'), (380, 136, 50, '#C4CDD5'), (436, 124, 36, '#A9B5C0')):
        towers += rect(x, top, w, 200 - top, 2, c, INK, 1.5)
        towers += ''.join(rect(x + 6 + i * 10, top + 8 + j * 14, 5, 7, 1, '#EEF1F4')
                          for i in range(int((w - 8) // 10)) for j in range(int((190 - top) // 14)))
    far_bank = rect(0, 192, 480, 18, 0, '#8DBA78') + line(0, 192, 480, 192, INK, 1.5)
    river = rect(0, 208, 480, 50, 0, '#8CC7E0') + line(0, 208, 480, 208, INK, 1.5)
    ripples = ''.join(path(f'M {x} {y} q 12 -5 24 0', 'none', '#D6EEF7', 3) for x, y in ((40, 226), (150, 242), (360, 222), (420, 244)))
    grass = path('M 0 256 Q 240 250 480 256 L 480 300 L 0 300 Z', '#A9CC94', INK, 1.5)
    walk = rect(0, 294, 480, 66, 0, '#E3D3A8') + line(0, 294, 480, 294, INK, 1.5)
    return [sky, towers, far_bank, river, ripples, grass, walk]


def bicycle(cx, ground, colour):
    r = 21
    rx, fx, wy = cx - 31, cx + 31, ground - r
    bx, by = cx - 3, wy                  # pedal crank at axle height
    sx, sy = cx - 12, ground - 56        # top of the seat post
    hx, hy = cx + 21, ground - 58        # top of the head tube
    out = ''.join(circle(wx, wy, r, 'none', INK, 4) + circle(wx, wy, r - 6, 'none', '#9AA5AF', 1.5) + circle(wx, wy, 3, INK)
                  for wx in (rx, fx))
    out += (line(rx, wy, bx, by, colour, 5) + line(rx, wy, sx, sy, colour, 5) + line(sx, sy, bx, by, colour, 5)
            + line(sx, sy + 6, hx, hy + 6, colour, 5) + line(bx, by, hx, hy + 8, colour, 5) + line(hx, hy, fx, wy, colour, 5))
    out += rect(sx - 10, sy - 7, 20, 7, 3, '#2E3440', INK, 1.5)
    out += line(hx, hy, hx - 3, hy - 11, INK, 4) + line(hx - 11, hy - 11, hx + 5, hy - 11, INK, 4)
    out += circle(bx, by, 4.5, '#5A6570', INK, 1.5)
    return out


def vents(cx, top, bottom):
    return ''.join(rect(cx + dx - 2.5, top, 5, bottom - top, 2.5, '#2E3440') for dx in (-11, 0, 11))


def worn_helmet(colour):
    """A bike helmet on the head (local coordinates): a dome over the hair with three vents and a chin strap."""
    return (line(-19, -147, -8, -126, '#2E3440', 2.5) + line(19, -147, 8, -126, '#2E3440', 2.5)
            + path('M -25 -147 Q -27 -186 0 -187 Q 27 -186 25 -147 Q 0 -153 -25 -147 Z', colour, INK, 2.5)
            + vents(0, -180, -160))


def held_helmet(cx, rim, colour):
    """A helmet held out by its rim, dome up, the open chin straps hanging below."""
    return (path(f'M {cx - 14} {rim} q 0 14 9 18 M {cx + 14} {rim} q 0 14 -9 18', 'none', '#2E3440', 2.5)
            + path(f'M {cx - 26} {rim} Q {cx - 28} {rim - 38} {cx} {rim - 39} Q {cx + 28} {rim - 38} {cx + 26} {rim} Q {cx} {rim - 6} {cx - 26} {rim} Z',
                   colour, INK, 2.5)
            + vents(cx, rim - 32, rim - 12))


def held_bottle(cx, bottom):
    return (rect(cx - 8, bottom - 40, 16, 40, 5, '#BFE0EC', INK, 2.5) + rect(cx - 8, bottom - 26, 16, 12, 0, '#4F7CAC', None, 0, 0.75)
            + rect(cx - 5, bottom - 48, 10, 9, 2, '#4F7CAC', INK, 2))


GIVE = (16, -103, 40, -100, 64, -96)             # holding something out at chest height
GIVEN_HELMET = held_helmet(80, -92, SPARE_HELMET)    # scene x 244-296: the giver's hand on its left, the taker's on its right
GIVEN_BOTTLE = held_bottle(66, -76)
TAKE = (16, -103, 32, -104, 46, -100)            # the taker's hand on the helmet's right side
TAKE_LONG = (16, -103, 40, -104, 62, -100)       # ... or on the bottle, which is held closer to the giver


def bikes():
    return [bicycle(64, BIKE_GROUND, '#4F7CAC'), bicycle(420, BIKE_GROUND, '#3E8E7E')]


def scene16(giver, taker, giver_helmet, bottle=False):
    """``giver``/``taker`` are (person_fn, shirt); ``giver_helmet`` says whether the giver wears a helmet."""
    (gfn, gshirt), (tfn, tshirt) = giver, taker
    worn = worn_helmet(OWN_HELMET) if giver_helmet else ''
    if bottle:
        giver_fig = gfn(GIVER_X, shirt=gshirt, right=GIVE, props=GIVEN_BOTTLE, front=worn)
        taker_fig = tfn(TAKER_X, flip=True, shirt=tshirt, right=TAKE_LONG)
    else:
        giver_fig = gfn(GIVER_X, shirt=gshirt, right=GIVE, front=worn + GIVEN_HELMET)
        taker_fig = tfn(TAKER_X, flip=True, shirt=tshirt, right=TAKE)
    return svg(*riverside(), *bikes(), giver_fig, taker_fig, v=0, room=False)


def i06_l16():
    w, m = (woman, ORANGE), (man, BLUE)
    return [
        scene16(w, m, True),
        scene16(m, w, False),
        scene16(m, w, True, bottle=True),
        scene16(m, w, True),
    ]


ITEMS = {15: i06_l15, 16: i06_l16}
