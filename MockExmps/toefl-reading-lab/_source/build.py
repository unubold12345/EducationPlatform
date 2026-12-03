"""Validate and build the ten TOEFL Reading Lab tests.

Usage (from the repository root):

    python -B MockExmps/toefl-reading-lab/_source/build.py               # validate every test, write site JSON and papers
    python -B MockExmps/toefl-reading-lab/_source/build.py --check 3     # validate test03 only (cross-checks the rest), write nothing
    python -B MockExmps/toefl-reading-lab/_source/build.py --check 3 --screen   # also list other words that fit each gap
    python -B MockExmps/toefl-reading-lab/_source/build.py --sheets DIR  # key-free solver sheets in DIR, keys in DIR/keys

Standard library only. Each `_source/testNN.py` holds one TOEFL iBT Reading section (January 2026 format): a routing
module and both second modules, in the shape of the TOEFL pack's forms (`MockExmps/toefl-mocks/_source/formNN.py`). The
blueprint and text checks are the pack's own (`MockExmps/toefl-mocks/_source/build.py`, loaded, never changed); this file
adds the lab's rules: Mongolian explanations, an exact supporting quote per question, a Mongolian note per gap, and no
text or topic repeated from the nine mocks or another test. The build writes `src/modules/reading-lab/toefl-tests/NN.json`
(the website's copy, with keys; server only) and `MockExmps/toefl-reading-lab/test-NN.md` (the paper with its key).
"""

from __future__ import annotations

import importlib
import importlib.util
import json
import re
import sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
PACK = HERE.parent
ROOT = PACK.parent.parent
SITE = ROOT / "src" / "modules" / "reading-lab" / "toefl-tests"
MOCKS = ROOT / "MockExmps" / "toefl-mocks"
TESTS = range(1, 11)


def _load_pack_build():
    """The TOEFL pack's build.py, for its blueprint and checks. It adds its own folder to sys.path; take it out again
    so `common` there never shadows anything here."""
    spec = importlib.util.spec_from_file_location("toefl_pack_build", MOCKS / "_source" / "build.py")
    module = importlib.util.module_from_spec(spec)
    before = list(sys.path)
    spec.loader.exec_module(module)
    sys.path[:] = before
    return module


tb = _load_pack_build()
sys.path.insert(0, str(HERE))
# Errors quote Mongolian notes; a Windows console in cp1252 would crash printing them.
sys.stdout.reconfigure(encoding="utf-8")

READING_PLAN = tb.READING_PLAN
MINUTES = tb.MINUTES["reading"]
ROUTING = tb.ROUTING["reading"]  # (21, 35): Upper from 21 correct answers in the routing module
LETTERS = tb.LETTERS
NEGATIVE = {"negative", "negative_factual"}
QUOTE_OPTIONAL = NEGATIVE | {"main_idea"}
PREFIX = {"router": "r", "lower": "l", "upper": "u"}
CYRILLIC = re.compile(r"[А-Яа-яЁёӨөҮү]")
FORMAT_NAMES = {
    "email": "Email", "notice": "Notice", "text_messages": "Text messages", "social_post": "Social media post",
    "schedule": "Schedule", "flyer": "Flyer", "menu": "Menu", "memo": "Memo", "advertisement": "Advertisement",
    "receipt": "Receipt", "webpage": "Web page", "instructions": "Instructions", "letter": "Letter", "form": "Form",
    "review": "Review",
}
STOP = set("""a an the of to in on at for and or but is are was were be been being it its this that these those with as by from
into than then so such not no can could will would should may might must do does did has have had i you he she we they
their there here what which who whom whose when where why how all any each every some more most other also only very
your our his her them us me my""".split())


def flat(text: str) -> str:
    """Whitespace folded and typographic quotes made plain, for quote matching."""
    text = text.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    return re.sub(r"\s+", " ", text).strip()


def content_words(text: str) -> set[str]:
    return {w for w in tb.norm(text).split() if w not in STOP and len(w) > 2}


def overlap(a: str, b: str) -> float:
    x, y = content_words(a), content_words(b)
    return len(x & y) / max(1, min(len(x), len(y)))


def head_term(text: str) -> str:
    """The concept a Complete the Words paragraph defines: its first words up to the verb ("Pollination", "In
    economics, opportunity cost")."""
    first = tb.sentences(tb.full_text(text))[0]
    first = re.sub(r"^(in|for|among)\s+[a-z ]+,\s+", "", first, flags=re.I)
    match = re.match(r"(.+?)\s+(is|are|was|were|refers|describes|means|occurs|happens|explains|shows)\b", first)
    return tb.norm(match.group(1) if match else " ".join(first.split()[:3]))


def mongolian(text: str, where: str, rep, limit: int, what: str) -> None:
    if not text or not text.strip():
        rep.err(where, f"missing {what}")
        return
    letters = [c for c in text if c.isalpha()]
    cyr = sum(1 for c in letters if CYRILLIC.match(c))
    if not letters or cyr / len(letters) < 0.45:
        rep.err(where, f"{what} must be written in Mongolian: {text[:60]!r}")
    if len(text) > limit:
        rep.err(where, f"{what} is {len(text)} characters (at most {limit})")


def task_text(task: dict) -> str:
    if task["type"] == "academic":
        return "\n".join(task.get("paragraphs", []))
    return task.get("text", "")


def check_choice_extras(question: dict, task: dict, where: str, rep) -> None:
    mongolian(question.get("why", ""), where, rep, 420, "explanation (why)")
    kind = question.get("kind")
    quote = question.get("quote", "")
    if kind in NEGATIVE and not re.search(r"\b(NOT|EXCEPT)\b", question.get("q", "")):
        rep.err(where, "a negative question must say NOT or EXCEPT in capitals")
    if not quote:
        if kind not in QUOTE_OPTIONAL:
            rep.err(where, "missing 'quote' (the exact words of the text that support the key)")
    else:
        if flat(quote) not in flat(task_text(task)):
            rep.err(where, f"quote is not in the text word for word: {quote[:70]!r}")
        if len(quote.split()) > 45:
            rep.err(where, "quote longer than 45 words; quote only the supporting words")
    for option in question.get("options", []):
        if re.search(r"\b(all|none) of the above\b", option, re.I):
            rep.err(where, f"no 'all/none of the above' options: {option!r}")


def key_ranks(questions: list[dict]) -> list[float]:
    """Length rank of each key among its options (1 = longest; ties share the rank)."""
    ranks = []
    for question in questions:
        lengths = [len(o) for o in question["options"]]
        key = lengths[LETTERS.index(question["answer"])]
        longer = sum(1 for n in lengths if n > key)
        same = sum(1 for n in lengths if n == key)
        ranks.append(longer + (same + 1) / 2)
    return ranks


def validate(test: dict, rep) -> None:
    n = test.get("number")
    tag = f"test {n:02d}" if isinstance(n, int) else "test ??"
    for key in ("number", "summary", "router", "lower", "upper"):
        if key not in test:
            rep.err(tag, f"missing '{key}'")
            return
    mongolian(test["summary"], f"{tag} summary", rep, 150, "summary")
    choice: list[dict] = []
    all_keys: list[str] = []
    for module, plan in READING_PLAN.items():
        tasks = test[module]
        if [t.get("type") for t in tasks] != [p.split(":")[0] for p in plan]:
            rep.err(f"{tag} {module}", f"task order must be {plan}")
            continue
        module_keys: list[str] = []
        for i, (task, spec) in enumerate(zip(tasks, plan), 1):
            where = f"{tag} {module} task {i}"
            if task["type"] == "complete_words":
                tb.check_complete_words(task, where, rep)
                notes = task.get("notes", [])
                if len(notes) != 10:
                    rep.err(where, f"{len(notes)} notes (one Mongolian note per gap, 10)")
                for j, (note, (shown, missing)) in enumerate(zip(notes, tb.BLANK.findall(task.get("text", ""))), 1):
                    mongolian(note, f"{where} note {j}", rep, 200, "gap note")
                    if (shown + missing).lower() not in note.lower():
                        rep.err(f"{where} note {j}", f"the note must name the word '{shown + missing}'")
                if not task.get("subject"):
                    rep.err(where, "missing 'subject'")
            elif task["type"] == "daily_life":
                tb.check_daily(task, int(spec.split(":")[1]), where, rep)
                heading = task.get("heading", "")
                if not re.fullmatch(r"Read (a|an) [a-z][a-z -]+\.", heading):
                    rep.err(where, f"heading must read like 'Read a notice.': {heading!r}")
            else:
                tb.check_academic(task, where, rep)
            for j, question in enumerate(task.get("questions", []), 1):
                check_choice_extras(question, task, f"{where} q{j}", rep)
                choice.append(question)
            module_keys += [q.get("answer", "?") for q in task.get("questions", [])]
        tb.check_keys(module_keys, f"{tag} {module}", rep)
        all_keys += module_keys
    tb.check_keys(all_keys, f"{tag} (all modules)", rep, 0.18, 0.33, module=False)
    formats = [t.get("format") for m in READING_PLAN for t in test[m] if t.get("type") == "daily_life"]
    if len(set(formats)) < 5:
        rep.err(f"{tag}", "the six daily-life texts must use at least five different formats")
    valid = [q for q in choice if len(q.get("options", [])) == 4 and q.get("answer") in LETTERS]
    if valid:
        ranks = key_ranks(valid)
        longest = sum(1 for r in ranks if r <= 1.0) / len(ranks)
        shortest = sum(1 for r in ranks if r >= 4.0) / len(ranks)
        if longest > 0.36:
            rep.err(tag, f"the key is the longest option in {longest:.0%} of the questions (at most 36%)")
        elif longest > 0.30:
            rep.warn(tag, f"the key is the longest option in {longest:.0%} of the questions")
        if shortest > 0.36:
            rep.err(tag, f"the key is the shortest option in {shortest:.0%} of the questions (at most 36%)")
    for path in ("lower", "upper"):
        tb.check_rank_strategies(tb.choice_items(test["router"]) + tb.choice_items(test[path]), f"{tag} Module 1 + {path.title()}", rep)


def fingerprints(test: dict):
    """(where, category, text) for everything that must not repeat between tests or copy a mock."""
    out = []
    n = test["number"]
    for module in READING_PLAN:
        for i, task in enumerate(test[module], 1):
            where = f"test {n:02d} {module} task {i}"
            out += task_prints(task, where)
    return out


def task_prints(task: dict, where: str):
    out = []
    kind = task.get("type")
    if kind == "complete_words":
        out.append((where, "words text", tb.norm(tb.full_text(task.get("text", "")))))
        out.append((where, "words concept", head_term(task.get("text", ""))))
    elif kind == "daily_life":
        out.append((where, "daily text", tb.norm(task.get("text", ""))))
    elif kind == "academic":
        out.append((where, "passage title", tb.norm(task.get("title", ""))))
        out.append((where, "passage", tb.norm(" ".join(task.get("paragraphs", [])))))
    return out


def mock_prints():
    out = []
    for path in sorted(MOCKS.glob("mock-*/mock.json")):
        form = json.loads(path.read_text(encoding="utf-8"))
        for module, tasks in form["reading"].items():
            for i, task in enumerate(tasks, 1):
                out += task_prints(task, f"mock {form['number']:02d} {module} task {i}")
    return out


def cross_check(tests: dict[int, dict], rep) -> None:
    pack = mock_prints()
    ours = [p for n in sorted(tests) for p in fingerprints(tests[n])]
    for i, (where, category, value) in enumerate(ours):
        if not value:
            continue
        for other_where, other_category, other in pack + ours[:i]:
            if other_category != category or not other:
                continue
            if value == other:
                rep.err(where, f"same {category} as {other_where}")
            elif category in ("daily text", "words text", "passage") and overlap(value, other) >= 0.5:
                rep.warn(where, f"{category} shares half its content words with {other_where}")
            elif category == "passage title" and overlap(value, other) >= 0.67:
                rep.warn(where, f"title close to {other_where}")


# ---------------------------------------------------------------------------------------------------------------
# Gap screen: other English words that fit the letters shown (Harper's dictionary, see the TOEFL pack README)
# ---------------------------------------------------------------------------------------------------------------
_WORDS: set[str] | None = None


def english_words() -> set[str]:
    global _WORDS
    if _WORDS is not None:
        return _WORDS
    data = (ROOT / "node_modules" / "harper.js" / "dist" / "harper_wasm_bg.wasm").read_bytes()
    start = data.find(b"\na/~DP(\n")
    end = data.find(b"\x00", start)
    found: set[str] = set()
    for line in data[start:end].decode("utf-8", "replace").split("\n"):
        word, _, flags = line.partition("/")
        if not word.isalpha() or not word.islower():
            continue
        found.add(word)
        forms = []
        if "S" in flags:
            forms += [word + "s", word + "es", word[:-1] + "ies" if word.endswith("y") else word + "s"]
        if "d" in flags:
            forms += [word + "d" if word.endswith("e") else word + "ed", word[:-1] + "ied" if word.endswith("y") else word + "ed"]
        if "G" in flags:
            forms += [word[:-1] + "ing" if word.endswith("e") else word + "ing", word + "ing"]
        if "Y" in flags:
            forms += [word + "ly", word[:-1] + "ily" if word.endswith("y") else word + "ly"]
        found.update(forms)
    _WORDS = found
    return found


def screen(test: dict) -> list[str]:
    lines = []
    vocab = english_words()
    for module in READING_PLAN:
        for i, task in enumerate(test[module], 1):
            if task.get("type") != "complete_words":
                continue
            for shown, missing in tb.BLANK.findall(task["text"]):
                answer = (shown + missing).lower()
                others = sorted(w for w in vocab if len(w) == len(answer) and w.startswith(shown.lower()) and w != answer)
                if others:
                    lines.append(f"test {test['number']:02d} {module} task {i}: {shown}[{missing}] also fits "
                                 f"{', '.join(others[:12])}{' ...' if len(others) > 12 else ''}")
    return lines


# ---------------------------------------------------------------------------------------------------------------
# Output
# ---------------------------------------------------------------------------------------------------------------
def site_task(task: dict, module: str, start: int, numbers: dict) -> dict:
    """One task in the website's shape. `numbers` counts questions within the module (id) and the paper (number)."""
    def next_id():
        numbers["id"] += 1
        numbers["number"] += 1
        return f"{PREFIX[module]}{numbers['id']}", numbers["number"]

    if task["type"] == "complete_words":
        segments: list = []
        questions = []
        position = 0
        notes = iter(task["notes"])
        for match in tb.BLANK.finditer(task["text"]):
            if match.start() > position:
                segments.append(task["text"][position:match.start()])
            qid, number = next_id()
            segments.append({"q": qid})
            shown, missing = match.group(1), match.group(2)
            questions.append({"id": qid, "number": number, "prefix": shown, "missing": len(missing),
                              "answer": shown + missing, "explanation": next(notes)})
            position = match.end()
        if position < len(task["text"]):
            segments.append(task["text"][position:])
        return {"type": "words", "subject": task["subject"], "segments": segments, "questions": questions}

    questions = []
    for question in task["questions"]:
        qid, number = next_id()
        item = {"id": qid, "number": number, "kind": question["kind"], "prompt": question["q"],
                "options": question["options"], "answer": LETTERS.index(question["answer"]),
                "explanation": question["why"]}
        if question.get("quote"):
            item["evidence"] = question["quote"]
        questions.append(item)
    if task["type"] == "daily_life":
        return {"type": "daily", "format": task["format"], "heading": task["heading"], "text": task["text"],
                "questions": questions}
    return {"type": "academic", "subject": task["subject"], "title": task["title"],
            "paragraphs": task["paragraphs"], "questions": questions}


def site_test(test: dict) -> dict:
    n = test["number"]
    modules = {}
    for module in READING_PLAN:
        numbers = {"id": 0, "number": 0 if module == "router" else ROUTING[1]}
        modules[module] = [site_task(task, module, 0, numbers) for task in test[module]]
    passages = [t["title"] for m in ("router", "upper") for t in test[m] if t["type"] == "academic"]
    return {"id": f"toefl-reading-{n:02d}", "number": n, "summary": test["summary"], "passages": passages,
            "minutes": MINUTES, "routing": {"upper": ROUTING[0], "of": ROUTING[1]}, "modules": modules}


MODULE_TITLE = {"router": "Module 1 (routing)", "lower": "Module 2 · Lower", "upper": "Module 2 · Upper"}
TASK_TITLE = {"words": "Complete the Words", "daily": "Read in Daily Life", "academic": "Read an Academic Passage"}


def gap_text(task: dict, key: bool) -> str:
    out = []
    for part in task["segments"]:
        if isinstance(part, str):
            out.append(part)
        else:
            question = next(q for q in task["questions"] if q["id"] == part["q"])
            shown = question["prefix"] + ("[" + question["answer"][len(question["prefix"]):] + "]" if key
                                          else "_" * question["missing"])
            out.append(f"({question['number']}) {shown}")
    return "".join(out)


def render_paper(site: dict, key: bool) -> str:
    """The test as Markdown: with `key`, every answer and explanation (for review); without, a key-free solver sheet."""
    lines = [f"# TOEFL Reading Lab · Test {site['number']:02d}", ""]
    if key:
        lines += [site["summary"], "",
                  f"Module 1: {MINUTES['router']} minutes, 35 questions. Module 2 Upper from {ROUTING[0]} correct "
                  f"answers in Module 1, otherwise Lower; {MINUTES['upper']} minutes, 15 questions.", ""]
    else:
        lines += ["Answer every question. Module 2 has two versions (Lower and Upper); answer both.",
                  "Complete the Words: write the whole word for each gap. Choice questions: answer A, B, C or D.", ""]
    for module, tasks in site["modules"].items():
        lines += [f"## {MODULE_TITLE[module]}", ""]
        for task in tasks:
            lines += [f"### {TASK_TITLE[task['type']]}" + (f" · {task['subject']}" if task.get("subject") else ""), ""]
            if task["type"] == "words":
                lines += ["Fill in the missing letters in the paragraph.", "", gap_text(task, key), ""]
                if key:
                    lines += [f"- {q['number']}. **{q['answer']}** · {q['explanation']}" for q in task["questions"]]
                    lines.append("")
                continue
            if task["type"] == "daily":
                lines += [f"*{task['heading']}* ({FORMAT_NAMES[task['format']]})", "", "```", task["text"], "```", ""]
            else:
                lines += [f"**{task['title']}**", ""]
                lines += [f"({i}) {p}" for i, p in enumerate(task["paragraphs"], 1)] + [""]
            for question in task["questions"]:
                lines += [f"{question['number']}. {question['prompt']}"]
                for i, option in enumerate(question["options"]):
                    mark = " ✓" if key and i == question["answer"] else ""
                    lines.append(f"   {LETTERS[i]}. {option}{mark}")
                if key:
                    lines.append(f"   *{question['kind']}* · {question['explanation']}"
                                 + (f" · «{question['evidence']}»" if question.get("evidence") else ""))
                lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def sheet_keys(site: dict) -> dict:
    keys = {}
    for module, tasks in site["modules"].items():
        for task in tasks:
            for question in task["questions"]:
                label = f"{module}-{question['number']}"
                keys[label] = question["answer"].lower() if task["type"] == "words" else LETTERS[question["answer"]]
    return keys


def stats(test: dict) -> dict:
    out = {}
    for module in READING_PLAN:
        out[module] = [tb.words(task_text(t)) for t in test[module]]
    choice = [q for m in READING_PLAN for t in test[m] for q in t.get("questions", [])]
    out["keys"] = dict(sorted(Counter(q["answer"] for q in choice).items()))
    ranks = key_ranks(choice)
    out["key_length_rank"] = dict(sorted(Counter(str(r) for r in ranks).items()))
    return out


def main() -> int:
    args = sys.argv[1:]
    only = {int(a) for a in args if a.isdigit()}
    check = "--check" in args
    sheets = Path(args[args.index("--sheets") + 1]) if "--sheets" in args else None
    rep = tb.Report()
    tests: dict[int, dict] = {}
    valid: dict[int, bool] = {}
    for n in TESTS:
        if not (HERE / f"test{n:02d}.py").exists():
            continue
        try:
            module = importlib.import_module(f"test{n:02d}")
        except Exception as error:
            rep.err(f"test {n:02d}", f"cannot be imported: {error!r}")
            continue
        test = module.TEST
        if test.get("number") != n:
            rep.err(f"test {n:02d}", f"TEST['number'] is {test.get('number')!r}")
            continue
        before = len(rep.errors)
        if not check or n in only or not only:
            try:
                validate(test, rep)
            except Exception as error:
                rep.err(f"test {n:02d}", f"validation crashed: {error!r}")
        valid[n] = len(rep.errors) == before
        tests[n] = test
    try:
        cross_check({n: t for n, t in tests.items() if valid.get(n)}, rep)
    except Exception as error:
        rep.err("cross-check", f"crashed: {error!r}")
    focus = [n for n in tests if not only or n in only]
    for line in rep.warnings:
        print("warning:", line)
    for line in rep.errors:
        print("ERROR:", line)
    if "--screen" in args:
        for n in focus:
            for line in screen(tests[n]):
                print("screen:", line)
    for n in focus:
        if valid.get(n):
            print(f"test {n:02d} statistics:", json.dumps(stats(tests[n])))
    if check:
        print(f"checked: {focus} - errors: {len(rep.errors)} - warnings: {len(rep.warnings)}")
        return 1 if rep.errors else 0
    if rep.errors:
        print(f"errors: {len(rep.errors)} - nothing written")
        return 1
    SITE.mkdir(parents=True, exist_ok=True)
    for n in focus:
        site = site_test(tests[n])
        (SITE / f"{n:02d}.json").write_text(json.dumps(site, ensure_ascii=False, indent=1) + "\n", encoding="utf-8",
                                            newline="\n")
        (PACK / f"test-{n:02d}.md").write_text(render_paper(site, True), encoding="utf-8", newline="\n")
        if sheets:
            (sheets / "keys").mkdir(parents=True, exist_ok=True)
            (sheets / f"sheet-{n:02d}.md").write_text(render_paper(site, False), encoding="utf-8", newline="\n")
            (sheets / "keys" / f"key-{n:02d}.json").write_text(json.dumps(sheet_keys(site), indent=1) + "\n",
                                                               encoding="utf-8", newline="\n")
    print(f"built: {focus} - warnings: {len(rep.warnings)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
