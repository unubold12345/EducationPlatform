"""Write key_plan.py: the answer letter of every four-option question in every form.

Why a plan: the first nine forms were keyed by hand and seven of them opened each Listening module with the same
letters (C A D B ...); two forms had an identical Lower module. A test taker who sits several forms could learn
that. The plan is drawn once, by a seeded search, so that

- every module passes build.py's own rules (each letter 15-36 % in a module of 12 or more, no four in a row,
  18-33 % over Reading and 19-31 % over Listening);
- no two forms agree on more than 40 % of the positions of a module of 12 or more questions, or share its first
  four letters;
- the nine 5-question modules (Reading Lower, Reading Upper) are all different;
- since 2026-12-03, few runs of four questions (1-4, 5-8, ...) use all four letters once: at most one in a module of up
  to 15 questions, two in the 32-question router (by chance about 1 in 11 runs does). Form 01's Reading router had
  ADCB CBDA BCAD, so a test taker who saw three letters of a run knew the fourth.

build.py refuses a form whose keys differ from the plan or break a rule above. To add a form, add its number to FORMS
and run `python -B MockExmps/toefl-mocks/_source/make_key_plan.py`: every module already in key_plan.py that passes the
rules keeps its letters, so only the new form, and any module that breaks a rule, is drawn (seeded per form and module).
Then put each redrawn key where the plan says in the form's source (`swap_to_plan.py` swaps the key with the option at
the planned letter, nothing else).
"""

from __future__ import annotations

import random
from collections import Counter
from pathlib import Path

FORMS = range(1, 10)
SIZES = {"reading": {"router": 15, "lower": 5, "upper": 5}, "listening": {"router": 32, "lower": 15, "upper": 15}}
SECTION_SHARE = {"reading": (0.18, 0.33), "listening": (0.19, 0.31)}
LETTERS = "ABCD"


def quartets(keys: str) -> int:
    """Runs 1-4, 5-8, ... that use each of the four letters once."""
    return sum(len(set(keys[i:i + 4])) == 4 for i in range(0, len(keys) - 3, 4))


def module_ok(keys: str) -> bool:
    if any(keys[i] == keys[i + 1] == keys[i + 2] for i in range(len(keys) - 2)):
        return False  # stricter than the builder: no three in a row
    if quartets(keys) > (1 if len(keys) <= 15 else 2):
        return False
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


def existing() -> dict:
    try:
        from key_plan import KEY_PLAN
    except ImportError:
        return {}
    return KEY_PLAN


def draw() -> dict[int, dict[str, dict[str, str]]]:
    """Keep every planned module that passes the rules; draw the rest (a new form, or a module that breaks a rule)."""
    kept = existing()
    plan: dict[int, dict[str, dict[str, str]]] = {}
    for form in FORMS:
        plan[form] = {}
        for section, sizes in SIZES.items():
            old = kept.get(form, {}).get(section, {})
            others = lambda module: [plan[n][section][module] for n in plan if n != form and section in plan[n]] +                 [kept[n][section][module] for n in kept if n != form and n not in plan and section in kept[n]]
            modules = {module: old[module] for module in sizes
                       if module in old and len(old[module]) == sizes[module] and module_ok(old[module])
                       and not clashes(old[module], others(module))}
            if len(modules) == len(sizes) and section_ok(section, modules):
                plan[form][section] = modules
                continue
            missing = [module for module in sizes if module not in modules]
            rng = random.Random(f"toefl-key-plan-{form}-{section}-{'-'.join(missing)}")
            for _ in range(200000):
                trial = dict(modules)
                for module in missing:
                    while True:
                        keys = "".join(rng.choice(LETTERS) for _ in range(sizes[module]))
                        if module_ok(keys) and not clashes(keys, others(module)):
                            break
                    trial[module] = keys
                if section_ok(section, trial):
                    plan[form][section] = {module: trial[module] for module in sizes}
                    break
            else:
                raise SystemExit(f"form {form} {section}: no plan found")
    return plan


def main() -> None:
    before = existing()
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
        changed = [f"{section} {module}" for section, modules in sections.items() for module, keys in modules.items()
                   if before.get(form, {}).get(section, {}).get(module) != keys]
        print(form, dict(sorted(counts.items())), "redrawn: " + ", ".join(changed) if changed else "kept")


if __name__ == "__main__":
    main()
