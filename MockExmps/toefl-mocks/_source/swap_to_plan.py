"""Put each key where key_plan.py says, by swapping it with the option at the planned letter (2026-12-03).

make_key_plan.py redraws only a module that breaks a rule; this script then edits the form sources so build.py
accepts them. For every four-option question (`q(...)` and `lcr(...)`, in file order: Reading router, Lower, Upper,
then Listening router, Lower, Upper) whose letter differs from the plan, the key and the option at the planned letter
change places and `answer` gets the new letter. Wording, explanations and every other option stay as they are; the
recordings never speak the options, so no audio changes. Run from the repository root:

    python -B MockExmps/toefl-mocks/_source/swap_to_plan.py [--dry]
"""

from __future__ import annotations

import ast
import sys
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE))
from key_plan import KEY_PLAN  # noqa: E402

ORDER = [("reading", "router"), ("reading", "lower"), ("reading", "upper"),
         ("listening", "router"), ("listening", "lower"), ("listening", "upper")]
PARAMS = {"q": ["stem", "a", "b", "c", "d", "answer", "kind", "why"],
          "lcr": ["voice", "prompt", "a", "b", "c", "d", "answer", "why"]}
LETTERS = "ABCD"


def calls(tree: ast.AST) -> list[dict[str, ast.expr]]:
    found = []
    for node in ast.walk(tree):
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id in PARAMS:
            args = dict(zip(PARAMS[node.func.id], node.args))
            args.update({kw.arg: kw.value for kw in node.keywords if kw.arg})
            found.append(args)
    return sorted(found, key=lambda args: (args["answer"].lineno, args["answer"].col_offset))


def main(dry: bool) -> None:
    total = 0
    for form, sections in KEY_PLAN.items():
        path = HERE / f"form{form:02d}.py"
        data = path.read_bytes()
        found = calls(ast.parse(data))
        plan = "".join(sections[section][module] for section, module in ORDER)
        have = "".join(args["answer"].value for args in found)
        if len(have) != len(plan):
            raise SystemExit(f"form {form}: {len(have)} four-option questions in the source, {len(plan)} in the plan")
        starts = [0]
        for line in data.split(b"\n")[:-1]:
            starts.append(starts[-1] + len(line) + 1)
        span = lambda node: (starts[node.lineno - 1] + node.col_offset, starts[node.end_lineno - 1] + node.end_col_offset)
        edits = []
        for args, old, new in zip(found, have, plan):
            if old == new:
                continue
            x, y = (args[letter.lower()] for letter in (old, new))
            (x0, x1), (y0, y1) = span(x), span(y)
            edits += [(x0, x1, data[y0:y1]), (y0, y1, data[x0:x1])]
            a0, a1 = span(args["answer"])
            quote = data[a0:a0 + 1]
            edits.append((a0, a1, quote + new.encode() + quote))
        for start, end, text in sorted(edits, reverse=True):
            data = data[:start] + text + data[end:]
        moved = sum(a != b for a, b in zip(have, plan))
        total += moved
        if moved:
            print(f"form {form:02d}: {moved} keys moved")
            if not dry:
                path.write_bytes(data)
                check = "".join(args["answer"].value for args in calls(ast.parse(data)))
                assert check == plan, f"form {form}: the edit did not reach the plan"
    print(f"{total} keys moved" + (" (dry run)" if dry else ""))


if __name__ == "__main__":
    main("--dry" in sys.argv)
