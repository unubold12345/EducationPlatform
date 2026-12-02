"""Write key_plan.py: the answer letter of every four-option question in every form.

Why a plan: the first nine forms were keyed by hand and seven of them opened each Listening module with the same
letters (C A D B ...); two forms had an identical Lower module. A test taker who sits several forms could learn
that. The plan is drawn once, by a seeded search, so that

- every module passes build.py's own rules (each letter 15-36 % in a module of 12 or more, no four in a row,
  18-33 % over Reading and 19-31 % over Listening);
- no two forms agree on more than 40 % of the positions of a module of 12 or more questions, or share its first
  four letters;
- the nine 5-question modules (Reading Lower, Reading Upper) are all different.

build.py refuses a form whose keys differ from the plan. To add a form, add its number to FORMS and run
`python -B MockExmps/toefl-mocks/_source/make_key_plan.py`: existing forms keep their letters (the search is seeded per
form and forms are drawn in order), so only the new form gets a row.
"""

from __future__ import annotations

import random
from collections import Counter
from pathlib import Path

FORMS = range(1, 10)
SIZES = {"reading": {"router": 15, "lower": 5, "upper": 5}, "listening": {"router": 32, "lower": 15, "upper": 15}}
SECTION_SHARE = {"reading": (0.18, 0.33), "listening": (0.19, 0.31)}
LETTERS = "ABCD"


def module_ok(keys: str) -> bool:
    if any(keys[i] == keys[i + 1] == keys[i + 2] for i in range(len(keys) - 2)):
        return False  # stricter than the builder: no three in a row
    if len(keys) >= 12:
        return all(0.15 <= keys.count(letter) / len(keys) <= 0.36 for letter in LETTERS)
    return len(set(keys)) >= 3


def section_ok(section: str, modules: dict[str, str]) -> bool:
    joined = "".join(modules.values())
    low, high = SECTION_SHARE[section]
    return all(low <= joined.count(letter) / len(joined) <= high for letter in LETTERS)


def clashes(keys: str, others: list[str]) -> bool:
    for other in others:
        if len(keys) < 12:
            if keys == other:
                return True
            continue
        same = sum(a == b for a, b in zip(keys, other))
        if same / len(keys) > 0.40 or keys[:4] == other[:4]:
            return True
    return False


def draw() -> dict[int, dict[str, dict[str, str]]]:
    plan: dict[int, dict[str, dict[str, str]]] = {}
    for form in FORMS:
        rng = random.Random(f"toefl-key-plan-{form}")
        plan[form] = {}
        for section, sizes in SIZES.items():
            while True:
                modules = {}
                for module, size in sizes.items():
                    earlier = [plan[n][section][module] for n in plan if n != form]
                    while True:
                        keys = "".join(rng.choice(LETTERS) for _ in range(size))
                        if module_ok(keys) and not clashes(keys, earlier):
                            break
                    modules[module] = keys
                if section_ok(section, modules):
                    break
            plan[form][section] = modules
    return plan


def main() -> None:
    plan = draw()
    lines = ['"""Answer letters per form, section and module. Written by make_key_plan.py; do not edit by hand."""',
             "", "KEY_PLAN = {"]
    for form, sections in plan.items():
        lines.append(f"    {form}: {{")
        for section, modules in sections.items():
            inner = ", ".join(f'"{module}": "{keys}"' for module, keys in modules.items())
            lines.append(f'        "{section}": {{{inner}}},')
        lines.append("    },")
    lines += ["}", ""]
    Path(__file__).with_name("key_plan.py").write_text("\n".join(lines), encoding="utf-8", newline="\n")
    for form, sections in plan.items():
        counts = Counter("".join(keys for modules in sections.values() for keys in modules.values()))
        print(form, sections, dict(sorted(counts.items())))


if __name__ == "__main__":
    main()
