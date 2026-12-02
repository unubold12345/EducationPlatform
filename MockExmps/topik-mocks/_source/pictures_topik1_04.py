"""TOPIK Ⅰ mock 04, listening 15 and 16 (office life), drawn with the shared kit (scenes.py, pictures.py).

15: coffee at the desk. A man puts a cup of coffee down on the desk of a woman who is typing on a laptop (key ②); the
options change who drinks the coffee, who sits and types, and whether the seated woman types or talks on the phone.
16: a parcel at the reception counter. The man behind the counter holds a box out to a woman (key ①); the options change
who stands behind the counter, the object (a flat envelope) and the direction (the woman holds a box out to the man).
"""
from __future__ import annotations

from pictures import FLOOR, ORANGE, PURPLE, TABLE_Y, TEAL, man, woman
from scenes import INK, UP_TO_EAR, chair, circle, counter, desk, path, phone, plant, rect, svg, window

# --- 15: coffee at the desk ------------------------------------------------------------------------------------------

DESK_X, DESK_W = 200, 210          # desk from x 95 to 305
DESK_TOP = TABLE_Y - 14            # top edge of the desk's surface band
SEAT_X = 186                       # the seated worker, behind the desk, facing the viewer
STAND_X = 334                      # the colleague standing past the desk's right end, facing left (flipped)
LID_W, LID_H = 54, 36


def office():
    board = rect(170, 44, 124, 76, 5, '#C9A46C', INK, 3) + rect(178, 52, 108, 60, 3, '#D9BC8A')
    notes = ''.join(rect(x, y, 22, 18, 2, c, INK, 1.5)
                    for x, y, c in ((188, 60, '#F6D36B'), (222, 68, '#A9D3DF'), (256, 58, '#F2A9A0'), (206, 88, '#BFE0B0')))
    cabinet = rect(392, FLOOR - 122, 66, 122, 4, '#B9C4CE', INK, 3) + ''.join(
        rect(400, FLOOR - 114 + i * 38, 50, 30, 3, '#CDD6DE', INK, 2) + rect(418, FLOOR - 102 + i * 38, 14, 5, 2, '#6F7C89')
        for i in range(3))
    return [window(28, 44, 110, 84), board + notes, cabinet, plant(425, FLOOR - 122)]


def laptop_back(x):
    """An open laptop on the desk seen from behind: the back of the lid faces the viewer, the base below it."""
    top = DESK_TOP - LID_H
    return (rect(x - 40, DESK_TOP - 6, 80, 8, 2, '#6F7C89', INK, 2)
            + rect(x - LID_W / 2, top, LID_W, LID_H, 4, '#AEB9C3', INK, 2.5) + circle(x, top + LID_H / 2 - 1, 4, '#E8ECEF'))


MUG = '#C9655C'


def mug(cx, bottom, handle=1, steam=True):
    """A red coffee mug standing on ``bottom``, its handle on the ``handle`` side (+1 or -1)."""
    h = handle
    out = (path(f'M {cx + 7 * h} {bottom - 15} q {9 * h} 0 {9 * h} 6 q 0 7 {-9 * h} 7', 'none', INK, 3)
           + rect(cx - 8, bottom - 18, 16, 18, 3, MUG, INK, 2) + rect(cx - 6, bottom - 17, 12, 3, 1, '#5A3A1E'))
    if steam:
        out += (path(f'M {cx - 3} {bottom - 23} q -4 -5 0 -10 q 4 -5 0 -10', 'none', '#B9A58A', 2)
                + path(f'M {cx + 4} {bottom - 23} q -4 -5 0 -10', 'none', '#B9A58A', 2))
    return out


# Seated behind the laptop (hips shifted 8 down): hands on the base just outside the lid's sides.
TYPE_R, TYPE_L = (16, -103, 30, -92, 32, -80), (-16, -103, -30, -92, -32, -80)
# Seated, the free hand resting on the desk beside the laptop.
REST_L = (-16, -103, -34, -88, -50, -72)
# Standing (flipped) and putting a mug down on the desk by its handle; the mug stands just inside the desk's top band.
MUG_BOTTOM = DESK_TOP + 4 - FLOOR
PLACE = (16, -103, 30, -92, 52, -72)
PLACED_MUG = mug(64, MUG_BOTTOM, handle=-1)
# Drinking: the elbow out, the mug tipped up against the lips, held by its handle.
DRINK = (16, -103, 44, -112, 21, -139)
DRINK_MUG = ('<g transform="rotate(-25 6 -132)">' + path('M 13 -139 q 9 0 9 6 q 0 7 -9 7', 'none', INK, 3)
             + rect(-2, -142, 16, 18, 3, MUG, INK, 2) + '</g>')


def seated(person_fn, shirt, **arms):
    return [chair(SEAT_X, FLOOR), person_fn(SEAT_X, seated=True, shirt=shirt, **arms)]


def work_desk():
    return [desk(DESK_X, TABLE_Y, DESK_W), laptop_back(SEAT_X)]


def i04_l15():
    typing = dict(right=TYPE_R, left=TYPE_L)
    return [
        svg(*office(), *seated(woman, PURPLE, **typing), *work_desk(),
            man(STAND_X, flip=True, shirt=TEAL, right=DRINK, front=DRINK_MUG)),
        svg(*office(), *seated(woman, PURPLE, **typing), *work_desk(),
            man(STAND_X, flip=True, shirt=TEAL, right=PLACE, front=PLACED_MUG)),
        svg(*office(), *seated(man, TEAL, **typing), *work_desk(),
            woman(STAND_X, flip=True, shirt=PURPLE, right=PLACE, front=PLACED_MUG)),
        svg(*office(), *seated(woman, PURPLE, right=UP_TO_EAR, left=REST_L, front=phone(*UP_TO_EAR[4:])), *work_desk(),
            man(STAND_X, flip=True, shirt=TEAL, right=PLACE, front=PLACED_MUG)),
    ]


# --- 16: a parcel at the reception counter ---------------------------------------------------------------------------

CLERK_X, CLERK_GROUND = 196, FLOOR - 16      # behind the counter (feet hidden)
GUEST_X = 326                                 # just past the counter's right end, facing left (flipped)


def lobby():
    art = (rect(132, 50, 150, 72, 6, '#E6E1D6', INK, 2.5) + circle(180, 86, 18, '#4F7CAC', INK, 2)
           + rect(206, 70, 54, 32, 4, '#E3B23C', INK, 2))
    lift = (rect(392, 100, 80, FLOOR - 100, 3, '#B9C4CE', INK, 3) + rect(398, 108, 33, FLOOR - 108, 2, '#D3DCE4', INK, 2)
            + rect(433, 108, 33, FLOOR - 108, 2, '#D3DCE4', INK, 2))
    return [window(14, 58, 96, 84), art, lift, plant(58, FLOOR)]


def parcel(cx, cy, w=46, h=32):
    """A taped cardboard parcel, centred on (cx, cy)."""
    return (rect(cx - w / 2, cy - h / 2, w, h, 3, '#C98B4B', INK, 2.5) + rect(cx - w / 2 + 1, cy - h / 2 + 8, w - 2, 4, 0, '#A8733C')
            + rect(cx - 4, cy - h / 2 + 1, 8, h - 2, 0, '#D9A86A', None, 0, 0.9))


def envelope(cx, cy, w=40, h=26):
    return (rect(cx - w / 2, cy - h / 2, w, h, 2, '#F1E6CF', INK, 2)
            + path(f'M {cx - w / 2 + 1} {cy - h / 2 + 1} L {cx} {cy + 2} L {cx + w / 2 - 1} {cy - h / 2 + 1}', 'none', INK, 1.5))


def reception():
    return counter(110, FLOOR, 190, 72)       # body x 110-300 from y 246; top slab x 104-306, y 236-248


# The person behind the counter holds a parcel out to the +x side on both hands (local coordinates, ground FLOOR - 16).
GIVE_R, GIVE_L = (16, -103, 40, -90, 66, -74), (-16, -103, 12, -88, 42, -74)
GIVEN_BOX = parcel(56, -90)                   # scene x 229-275, y 196-228
# The person in front reaches out with both hands for it (flipped, ground FLOOR).
TAKE_R, TAKE_L = (16, -103, 34, -106, 52, -106), (-16, -103, 10, -100, 40, -102)
# One hand holding an envelope out by its edge; the other person reaches for it with one hand.
ENVELOPE_R = (16, -103, 34, -96, 54, -86)
HELD_ENVELOPE = envelope(76, -88)              # scene x 252-292
REACH_ONE = (16, -103, 30, -108, 40, -108)
# The person in front holds a parcel out across the counter on both hands (flipped, ground FLOOR).
OFFER_R, OFFER_L = (16, -103, 42, -108, 68, -104), (-16, -103, 14, -106, 42, -104)
OFFERED_BOX = parcel(56, -120)                 # scene x 247-293, y 182-214: held up well above the slab


def i04_l16():
    return [
        svg(*lobby(), man(CLERK_X, ground=CLERK_GROUND, shirt=TEAL, right=GIVE_R, left=GIVE_L, front=GIVEN_BOX), reception(),
            woman(GUEST_X, flip=True, shirt=ORANGE, right=TAKE_R, left=TAKE_L)),
        svg(*lobby(), woman(CLERK_X, ground=CLERK_GROUND, shirt=ORANGE, right=GIVE_R, left=GIVE_L, front=GIVEN_BOX), reception(),
            man(GUEST_X, flip=True, shirt=TEAL, right=TAKE_R, left=TAKE_L)),
        svg(*lobby(), man(CLERK_X, ground=CLERK_GROUND, shirt=TEAL, right=ENVELOPE_R, front=HELD_ENVELOPE), reception(),
            woman(GUEST_X, flip=True, shirt=ORANGE, right=REACH_ONE)),
        svg(*lobby(), man(CLERK_X, ground=CLERK_GROUND, shirt=TEAL), reception(),
            woman(GUEST_X, flip=True, shirt=ORANGE, right=OFFER_R, left=OFFER_L, front=OFFERED_BOX)),
    ]


ITEMS = {15: i04_l15, 16: i04_l16}
