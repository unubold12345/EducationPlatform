# Re-key the Workshop's TOEFL Listening and Reading tests (2026-12-03 review).
#
# Their answer letters ran in fours: 122 of 140 runs of four Listening questions and 46 of 50 Reading runs used each
# letter once (by chance about 1 in 11), and tests 01/06, 02/07, 03/08 and 04/09 of the Listening bank had nearly the
# same letters. For every module that breaks the pack's rules (MockExmps/toefl-mocks/_source/build.py check_keys: shares,
# runs, at most one such run in up to 15 questions, two in 32; none in a 5-question module, and a module is kept only
# below the limit) or repeats another test's letters (more than 40 % of the
# positions in a module of 12 or more, the same first four, or an identical short module), new letters are drawn,
# seeded per bank, test and module. Then, in the test's source (`testNN.py`):
#   - the key and the option at its new letter change places (nothing else moves) and `answer` gets the new letter;
#   - the question's Mongolian explanation (`why`) swaps those two letters where it names an option, i.e. a standalone
#     A-D outside «» quotes (English quotes can hold the article "A").
# Saved progress stores option indices and frozen result letters, so the moves are written to a map that the tests'
# state reader applies to progress saved before this re-key (src/modules/toefl-listening/rekey.json,
# src/modules/reading-lab/toefl-rekey.json: test id -> question id -> `was`, the old index of the option now at each
# position). Then run each bank's build.py. Run from the repository root: python -B scripts/maintenance/toefl-workshop-rekey.py [--dry]
import ast, json, random, re, sys
from collections import Counter
from pathlib import Path

ROOT = Path.cwd()
sys.path.insert(0, str(ROOT / "MockExmps/toefl-mocks/_source"))
BANKS = [
    ("listening", "MockExmps/toefl-listening-lab/_source", "src/modules/toefl-listening/tests", "src/modules/toefl-listening/rekey.json", (0.19, 0.31)),
    ("reading", "MockExmps/toefl-reading-lab/_source", "src/modules/reading-lab/toefl-tests", "src/modules/reading-lab/toefl-rekey.json", (0.18, 0.33)),
]
MODULES = ["router", "lower", "upper"]
PARAMS = {"q": ["stem", "a", "b", "c", "d", "answer", "kind", "why", "quote"],
          "lcr": ["voice", "prompt", "a", "b", "c", "d", "answer", "why"]}
LETTERS = "ABCD"
OPTION_LETTER = re.compile(r"(?<![A-Za-z0-9’'\\])[A-D](?![A-Za-z0-9’'])")


def quartets(keys):
    return sum(len(set(keys[i:i + 4])) == 4 for i in range(0, len(keys) - 3, 4))


def module_ok(keys, kept=False):
    """The pack's rules. A module kept as it is must also be at chance level or below (no such run in up to 15
    questions, at most one in 32), so that a bank where nearly every module sat at the limit is redrawn, not kept."""
    if any(keys[i] == keys[i + 1] == keys[i + 2] for i in range(len(keys) - 2)):
        return False
    limit = (0 if len(keys) <= 15 else 1) if kept else (0 if len(keys) < 8 else 1 if len(keys) <= 15 else 2)
    if quartets(keys) > limit:
        return False
    if len(keys) >= 12:
        return all(0.15 <= keys.count(letter) / len(keys) <= 0.36 for letter in LETTERS)
    return len(set(keys)) >= 3


def clashes(keys, others):
    for other in others:
        if len(keys) < 12:
            if keys == other:
                return True
        elif sum(a == b for a, b in zip(keys, other)) / len(keys) > 0.40 or keys[:4] == other[:4]:
            return True
    return False


def section_ok(modules, bounds):
    joined = "".join(modules.values())
    return all(bounds[0] <= joined.count(letter) / len(joined) <= bounds[1] for letter in LETTERS)


def swap_letters(text, x, y):
    """Swap option letters x and y where they stand alone outside «» quotes."""
    out, at = [], 0
    for quote in re.finditer(r"«[^»]*»", text):
        out.append(OPTION_LETTER.sub(lambda m: {x: y, y: x}.get(m.group(0), m.group(0)), text[at:quote.start()]))
        out.append(quote.group(0)); at = quote.end()
    out.append(OPTION_LETTER.sub(lambda m: {x: y, y: x}.get(m.group(0), m.group(0)), text[at:]))
    return "".join(out)


def calls(tree):
    found = []
    for node in ast.walk(tree):
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id in PARAMS:
            args = dict(zip(PARAMS[node.func.id], node.args))
            args.update({kw.arg: kw.value for kw in node.keywords if kw.arg})
            found.append(args)
    return sorted(found, key=lambda args: (args["answer"].lineno, args["answer"].col_offset))


def choice_ids(site, module):
    return [q["id"] for task in site["modules"][module] for q in task["questions"]
            if isinstance(q.get("answer"), int) and len(q.get("options") or []) == 4]


def main(dry):
    # One shot: the maps translate progress saved before revision 2, so they must never be rewritten. A run on the
    # re-keyed sources would draw again (a module is kept only below the limit) and move keys a second time.
    done = [map_path for _, _, _, map_path, _ in BANKS if (ROOT / map_path).exists()]
    if done and not dry:
        raise SystemExit(f"{', '.join(done)} exist: this re-key (revision 2) is applied. Another one needs KEY_REVISION 3 in "
                         "src/modules/workshops/rekey-state.ts and a second map that the state reader applies after this one.")
    for bank, source, site_dir, map_path, bounds in BANKS:
        files = sorted((ROOT / source).glob("test[0-9][0-9].py"))
        sites = {f.stem: json.loads((ROOT / site_dir / f"{f.stem[4:]}.json").read_text(encoding="utf-8")) for f in files}
        old = {}
        for f in files:
            site = sites[f.stem]
            old[f.stem] = {m: "".join(LETTERS[q["answer"]] for task in site["modules"][m] for q in task["questions"]
                                      if isinstance(q.get("answer"), int) and len(q.get("options") or []) == 4) for m in MODULES}
        final, moves, total = {}, {}, 0
        for f in files:
            name = f.stem
            others = lambda m: [final[n][m] for n in final]
            keep = {m: old[name][m] for m in MODULES if module_ok(old[name][m], kept=True) and not clashes(old[name][m], others(m))}
            if len(keep) == 3 and section_ok(keep, bounds):
                final[name] = keep; continue
            missing = [m for m in MODULES if m not in keep]
            rng = random.Random(f"toefl-{bank}-rekey-{name}-{'-'.join(missing)}")
            for _ in range(200000):
                trial = dict(keep)
                for m in missing:
                    while True:
                        keys = "".join(rng.choice(LETTERS) for _ in range(len(old[name][m])))
                        if module_ok(keys) and not clashes(keys, others(m)):
                            break
                    trial[m] = keys
                if section_ok(trial, bounds):
                    final[name] = {m: trial[m] for m in MODULES}; break
            else:
                raise SystemExit(f"{bank} {name}: no letters found")
        for f in files:
            name, site = f.stem, sites[f.stem]
            data = f.read_bytes()
            found = calls(ast.parse(data))
            have = "".join(args["answer"].value for args in found)
            want_old = "".join(old[name][m] for m in MODULES)
            if have != want_old:
                raise SystemExit(f"{bank} {name}: source letters {have} are not the site's {want_old} in module order")
            plan = "".join(final[name][m] for m in MODULES)
            ids = [i for m in MODULES for i in choice_ids(site, m)]
            starts = [0]
            for line in data.split(b"\n")[:-1]:
                starts.append(starts[-1] + len(line) + 1)
            span = lambda node: (starts[node.lineno - 1] + node.col_offset, starts[node.end_lineno - 1] + node.end_col_offset)
            edits, expected_why = [], {}
            for at, (args, x, y) in enumerate(zip(found, have, plan)):
                if x == y:
                    continue
                (x0, x1), (y0, y1) = span(args[x.lower()]), span(args[y.lower()])
                edits += [(x0, x1, data[y0:y1]), (y0, y1, data[x0:x1])]
                a0, a1 = span(args["answer"])
                edits.append((a0, a1, data[a0:a0 + 1] + y.encode() + data[a0:a0 + 1]))
                w0, w1 = span(args["why"])
                edits.append((w0, w1, swap_letters(data[w0:w1].decode("utf-8"), x, y).encode("utf-8")))
                expected_why[at] = swap_letters(args["why"].value, x, y)
                was = list(range(4)); xi, yi = LETTERS.index(x), LETTERS.index(y); was[xi], was[yi] = yi, xi
                moves.setdefault(site["id"], {})[ids[at]] = was
            for start, end, text in sorted(edits, reverse=True):
                data = data[:start] + text + data[end:]
            check = calls(ast.parse(data))
            assert "".join(a["answer"].value for a in check) == plan, name
            for at, why in expected_why.items():
                assert check[at]["why"].value == why, f"{name} question {at + 1}: explanation edit"
            moved = sum(a != b for a, b in zip(have, plan))
            total += moved
            print(f"{bank} {name}: {moved} keys moved; quartets {sum(quartets(old[name][m]) for m in MODULES)} -> {sum(quartets(final[name][m]) for m in MODULES)}")
            if not dry and moved:
                f.write_bytes(data)
        if not dry:
            (ROOT / map_path).write_text(json.dumps(moves, indent=1) + "\n", encoding="utf-8", newline="\n")
        print(f"{bank}: {total} keys moved" + (" (dry run)" if dry else f"; map in {map_path}"))


if __name__ == "__main__":
    main("--dry" in sys.argv)
