"""TOPIK Ⅱ mock 04: the four-picture options of listening items 1 and 2 (see pictures.py for the kit and the runner).

  python -X utf8 MockExmps/topik-mocks/_source/pictures.py --only=topik2-mock-04 --png
"""
from __future__ import annotations

from pictures import BLUE, FLOOR, RED, TEAL, book_stack, dog, man, park, woman, HOLD_STACK
from scenes import INK, WHITE, bookshelf, circle, door, held_book, line, path, poly, rect, svg

# --- item 1: a dog off its leash in a park -----------------------------------------------------------------------------

LEASH = '#E0A030'
HOLD_LEASH = (16, -103, 26, -76, 30, -58)        # hand low at the hip, holding a leash
POINT_DOWN = (16, -103, 36, -92, 56, -70)        # pointing ahead and down (at a dog)
DANGLING = path('M 30 -58 q 14 26 2 50', 'none', LEASH, 4) + circle(32, -8, 4, '#8A98A4', INK, 1.5)
DOG_SCALE = 1.3


def big_dog(x):
    """The kit's dog, facing right, drawn 1.3 times larger about its feet."""
    return f'<g transform="translate({x} {FLOOR}) scale({DOG_SCALE}) translate({-x} {-FLOOR})">' + dog(x, FLOOR, facing=1) + '</g>'


def ball(x, y):
    return circle(x, y, 8, '#D7E04A', INK, 2) + path(f'M {x - 6} {y - 4} q 6 5 12 0', 'none', WHITE, 1.5)


def taut_leash(holder_x, dog_x):
    """A leash from the hand of an unflipped holder at holder_x to the collar of a dog at dog_x facing right."""
    x1, y1 = holder_x + HOLD_LEASH[4], FLOOR + HOLD_LEASH[5]
    x2, y2 = dog_x + 16 * DOG_SCALE, FLOOR - 33 * DOG_SCALE
    return path(f'M {x1} {y1} Q {(x1 + x2) / 2} {max(y1, y2) + 14} {x2} {y2}', 'none', LEASH, 4)


def leashed(owner, other):
    """``owner`` (left) walks the dog on a leash; ``other`` (right) points at the dog."""
    return svg(*park(), owner(140, right=HOLD_LEASH, shirt=RED if owner is woman else BLUE),
               big_dog(250), taut_leash(140, 250),
               other(370, flip=True, right=POINT_DOWN, shirt=RED if other is woman else BLUE), v=0, room=False)


def loose(owner, other):
    """The dog stands loose beside a ball; ``owner`` (left) holds the empty leash; ``other`` (right) points at the dog."""
    return svg(*park(), owner(140, right=HOLD_LEASH, front=DANGLING, shirt=RED if owner is woman else BLUE),
               big_dog(250), ball(312, FLOOR - 9),
               other(370, flip=True, right=POINT_DOWN, shirt=RED if other is woman else BLUE), v=0, room=False)


def ii04_l01():
    return [leashed(man, woman), leashed(woman, man), loose(man, woman), loose(woman, man)]


# --- item 2: the book-return box outside a closed library -------------------------------------------------------------

DOOR_X, DOOR_W, BOX_X, FRONT_FLOOR = 280, 84, 438, 300


def return_box(cx, y_floor):
    """A metal book-return box on short legs: slanted lid, a slot, an open-book picture on the front (no lettering)."""
    return (line(cx - 24, y_floor - 18, cx - 24, y_floor, '#2F3B45', 6) + line(cx + 24, y_floor - 18, cx + 24, y_floor, '#2F3B45', 6)
            + rect(cx - 32, y_floor - 98, 64, 82, 6, '#3E6E8E', INK, 2.5)
            + poly([(cx - 36, y_floor - 96), (cx + 36, y_floor - 96), (cx + 30, y_floor - 112), (cx - 30, y_floor - 112)], '#2F5A75', INK, 2.5)
            + rect(cx - 20, y_floor - 88, 40, 7, 2, '#1E2A33')
            + rect(cx - 15, y_floor - 64, 14, 20, 1.5, WHITE, INK, 1.5) + rect(cx + 1, y_floor - 64, 14, 20, 1.5, WHITE, INK, 1.5)
            + ''.join(line(cx + dx, y_floor - 58 + k * 5, cx + dx + 9, y_floor - 58 + k * 5, '#9AA5B1', 1.2) for dx in (-13, 3) for k in range(3)))


def library_front(open_=False):
    """The front of a small library: a wall, a big window showing bookshelves, a glass door and the return box."""
    wall = rect(0, 28, 480, 266, 0, '#E9DFCB') + rect(0, 28, 480, 16, 0, '#B9A88E') + rect(0, 290, 480, 70, 0, '#D9D6CF')
    shelves = (rect(24, 70, 204, 136, 4, '#F3EEE2', INK, 3) + bookshelf(34, 200, 88, 124, shelves=3, seed=2)
               + bookshelf(130, 200, 88, 124, shelves=3, seed=6) + rect(24, 70, 204, 136, 4, '#CFE3EE', None, 0, 0.35)
               + rect(24, 70, 204, 136, 4, 'none', INK, 3) + line(126, 70, 126, 206, INK, 3))
    return [wall, shelves, door(DOOR_X, FRONT_FLOOR - 8, DOOR_W, 176, colour='#6F8FA6', open_=open_, hinge='right'),
            return_box(BOX_X, FRONT_FLOOR)]


POINT_RIGHT = (16, -103, 40, -104, 64, -98)       # pointing ahead at about chest height (at the box)
TO_SLOT = (16, -103, 32, -104, 46, -100)          # a hand at the box's slot
GIVE_R, GIVE_L = (16, -103, 34, -98, 52, -92), (-16, -103, 14, -96, 40, -90)


def ii04_l02():
    return [
        svg(*library_front(), man(200, shirt=TEAL, **HOLD_STACK), woman(330, shirt=RED, right=POINT_RIGHT), v=0, room=False),
        svg(*library_front(), man(262, shirt=TEAL), woman(368, shirt=RED, right=TO_SLOT, front=held_book(42, -100, '#E3B23C')),
            v=0, room=False),
        svg(*library_front(open_=True), woman(322, flip=True, shirt=RED, right=(16, -103, 32, -102, 48, -96)),
            man(206, shirt=TEAL, right=GIVE_R, left=GIVE_L, front=book_stack(46, -92)), v=0, room=False),
        svg(*library_front(), woman(200, shirt=RED, **HOLD_STACK), man(330, shirt=TEAL, right=POINT_RIGHT), v=0, room=False),
    ]


ITEMS = {1: ii04_l01, 2: ii04_l02}
