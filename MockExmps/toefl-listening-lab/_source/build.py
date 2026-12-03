"""Validate and build the ten TOEFL Listening Lab tests.

Usage (from the repository root):

    python -B MockExmps/toefl-listening-lab/_source/build.py               # validate every test, write site JSON and papers
    python -B MockExmps/toefl-listening-lab/_source/build.py --check 3     # validate test03 only (cross-checks the rest), write nothing
    python -B MockExmps/toefl-listening-lab/_source/build.py --draft       # build before the recordings exist (estimated lengths)
    python -B MockExmps/toefl-listening-lab/_source/build.py --sheets DIR  # key-free solver sheets (scripts + questions) in DIR, keys in DIR/keys

Standard library only. Each `_source/testNN.py` holds one TOEFL iBT Listening section (January 2026 format): a routing
module and both second modules, in the shape of the TOEFL pack's forms (`MockExmps/toefl-mocks/_source/formNN.py`). The
question, key-spread and length-guess checks are the pack's own (`MockExmps/toefl-mocks/_source/build.py`, loaded, never
changed); this file adds the lab's rules (AUTHORING.md): longer recordings per module, scripts a speech engine can read,
Mongolian explanations, an exact supporting quote per question, and no script or prompt repeated from the nine mocks or
another test. The build writes `src/modules/toefl-listening/tests/NN.json` (the website's copy, with keys and scripts;
server only) and `MockExmps/toefl-listening-lab/test-NN.md` (the paper with scripts and key). Recording lengths come from
`audio/test-NN.json` (generate_audio.py); a full build refuses a recording that is missing or older than its script.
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
SITE = ROOT / "src" / "modules" / "toefl-listening" / "tests"
MOCKS = ROOT / "MockExmps" / "toefl-mocks"
TESTS = range(1, 11)


def _load_pack_build():
    """The TOEFL pack's build.py, for its checks. It adds its own folder to sys.path; take it out again so `common`
    there never shadows anything here."""
    spec = importlib.util.spec_from_file_location("toefl_pack_build", MOCKS / "_source" / "build.py")
    module = importlib.util.module_from_spec(spec)
    before = list(sys.path)
    spec.loader.exec_module(module)
    sys.path[:] = before
    return module


tb = _load_pack_build()
sys.path.insert(0, str(HERE))
import clips as C  # noqa: E402

# Errors quote Mongolian notes; a Windows console in cp1252 would crash printing them.
sys.stdout.reconfigure(encoding="utf-8")

PLAN = tb.LISTENING_PLAN
ROUTING = tb.ROUTING["listening"]  # (20, 32): Upper from 20 correct answers in the routing module
LETTERS = tb.LETTERS
KINDS = tb.LISTENING_KINDS
QUOTE_OPTIONAL = {"negative", "main_idea"}
DEEP = {"inference", "function", "attitude", "prediction"}
CYRILLIC = re.compile(r"[А-Яа-яЁёӨөҮү]")
# (low, high) words per task type and module; conversations also (low, high) turns.
PROMPT_WORDS = {"router": (4, 22), "lower": (4, 16), "upper": (8, 24)}
CONVERSATION_WORDS = {"router": (110, 170), "lower": (80, 125), "upper": (140, 200)}
CONVERSATION_TURNS = {"router": (8, 14), "lower": (6, 12), "upper": (8, 14)}
ANNOUNCEMENT_WORDS = {"router": (90, 130), "lower": (65, 100), "upper": (110, 150)}
TALK_WORDS = {"router": (240, 300), "upper": (280, 350)}
TYPE_NAMES = {"choose_response": "Listen and Choose a Response", "conversation": "Listen to a Conversation",
              "announcement": "Listen to an Announcement", "talk": "Listen to an Academic Talk"}
SITE_TYPES = {"choose_response": "response", "conversation": "conversation", "announcement": "announcement",
              "talk": "talk"}
WORDS_PER_SECOND = 2.6  # only for --draft, before a recording exists
STOP = set("""a an the of to in on at for and or but is are was were be been being it its this that these those with as by from
into than then so such not no can could will would should may might must do does did has have had i you he she we they
their there here what which who whom whose when where why how all any each every some more most other also only very
your our his her them us me my well yes yeah okay ok oh hmm right actually just really about get got going know think
one two three if out up now don't it's i'm that's i'll you're we're can't i've there's let's""".split())


def flat(text: str) -> str:
    text = text.replace("’", "'").replace("‘", "'").replace("“", '"').replace("”", '"')
    return re.sub(r"\s+", " ", text).strip()


def content_words(text: str) -> set[str]:
    return {w for w in tb.norm(text).split() if w not in STOP and len(w) > 2}


def overlap(a: str, b: str) -> float:
    x, y = content_words(a), content_words(b)
    return len(x & y) / max(1, min(len(x), len(y)))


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


def script_text(task: dict) -> str:
    script = task.get("script", task.get("prompt", ""))
    return script if isinstance(script, str) else " ".join(line for _, line in script)


def speakable(text: str, where: str, rep) -> None:
    for problem in C.unspeakable(text):
        rep.err(where, f"not readable by the speech engine ({problem}); write it as it is spoken")


def in_range(value: int, bounds: tuple[int, int], where: str, what: str, rep) -> None:
    if not bounds[0] <= value <= bounds[1]:
        rep.err(where, f"{value} {what} ({bounds[0]}-{bounds[1]} allowed)")


def check_set_question(question: dict, task: dict, where: str, rep) -> None:
    tb.check_question(question, where, KINDS, rep)
    mongolian(question.get("why", ""), where, rep, 420, "explanation (why)")
    kind = question.get("kind")
    quote = question.get("quote", "")
    if kind == "negative" and not re.search(r"\b(NOT|EXCEPT)\b", question.get("q", "")):
        rep.err(where, "a negative question must say NOT or EXCEPT in capitals")
    if not quote:
        if kind not in QUOTE_OPTIONAL:
            rep.err(where, "missing 'quote' (the exact words of the script that support the key)")
    else:
        script = task.get("script", "")
        places = [script] if isinstance(script, str) else [line for _, line in script]
        if not any(flat(quote) in flat(place) for place in places):
            rep.err(where, f"quote is not in the script word for word (inside one turn): {quote[:70]!r}")
        if not 3 <= len(quote.split()) <= 45:
            rep.err(where, "quote must have 3 to 45 words")
    for option in question.get("options", []):
        if re.search(r"\b(all|none) of the above\b", option, re.I):
            rep.err(where, f"no 'all/none of the above' options: {option!r}")
    key = question.get("options", [""] * 4)[LETTERS.index(question["answer"])] if question.get("answer") in LETTERS \
        and len(question.get("options", [])) == 4 else ""
    if key and len(key.split()) >= 5 and flat(key).lower().rstrip(".") in flat(script_text(task)).lower():
        rep.warn(where, "the key repeats the script word for word; paraphrase it")


def validate(test: dict, rep) -> None:
    n = test.get("number")
    tag = f"test {n:02d}" if isinstance(n, int) else "test ??"
    for key in ("number", "summary", "router", "lower", "upper"):
        if key not in test:
            rep.err(tag, f"missing '{key}'")
            return
    mongolian(test["summary"], f"{tag} summary", rep, 150, "summary")
    voices: list[str] = []
    all_keys: list[str] = []
    for module, plan in PLAN.items():
        tasks = test[module]
        if [t.get("type") for t in tasks] != plan:
            rep.err(f"{tag} {module}", f"task order must be {plan}")
            continue
        module_keys: list[str] = []
        previous_voice = None
        indirect_hint = 0
        for i, task in enumerate(tasks, 1):
            where = f"{tag} {module} task {i}"
            kind = task["type"]
            if kind == "choose_response":
                tb.check_voice(task.get("voice"), where, rep)
                prompt = task.get("prompt", "")
                in_range(tb.words(prompt), PROMPT_WORDS[module], where, "words in the prompt", rep)
                speakable(prompt, where, rep)
                question = {"q": prompt, "options": task.get("options"), "answer": task.get("answer"),
                            "kind": "detail", "why": task.get("why")}
                tb.check_question(question, where, KINDS, rep, max_option_words=14)
                mongolian(task.get("why", ""), where, rep, 300, "explanation (why)")
                module_keys.append(task.get("answer", "?"))
                voices.append(task.get("voice"))
                if task.get("answer") in LETTERS and len(task.get("options", [])) == 4:
                    key = task["options"][LETTERS.index(task["answer"])]
                    if not re.match(r"(yes|no|yeah|sure|of course)\b", key.strip().lower()):
                        indirect_hint += 1
                    shared = content_words(prompt) & content_words(key)
                    if len(shared) >= 3:
                        rep.warn(where, f"the key repeats prompt words {sorted(shared)}; a repeated word should be a trap, not the key")
                current = task.get("voice")
            elif kind == "conversation":
                script, speakers = task.get("script", []), task.get("voices", {})
                if not re.fullmatch(r"Listen to a conversation [a-z].*\.", task.get("setting", "")):
                    rep.err(where, f"setting must read like 'Listen to a conversation between two students.': {task.get('setting')!r}")
                if len(speakers) != 2:
                    rep.err(where, "exactly two speakers required")
                for voice in speakers.values():
                    tb.check_voice(voice, where, rep)
                if sorted(str(v)[:1] for v in speakers.values()) != ["F", "M"]:
                    rep.err(where, "the two speakers are a woman and a man")
                if any(speaker not in speakers for speaker, _ in script):
                    rep.err(where, "script uses a speaker without a voice")
                if any(a[0] == b[0] for a, b in zip(script, script[1:])):
                    rep.err(where, "two turns in a row by the same speaker; join them")
                in_range(len(script), CONVERSATION_TURNS[module], where, "turns", rep)
                in_range(sum(tb.words(line) for _, line in script), CONVERSATION_WORDS[module], where, "words", rep)
                for _, line in script:
                    speakable(line, where, rep)
                if len(task.get("questions", [])) != 2:
                    rep.err(where, "2 questions required")
                if module != "lower" and not any(q.get("kind") in DEEP for q in task.get("questions", [])):
                    rep.err(where, "one of the two questions must be inference, function, attitude or prediction")
                voices += list(speakers.values())
                current = None
            else:
                tb.check_voice(task.get("voice"), where, rep)
                script = task.get("script", "")
                speakable(script, where, rep)
                if kind == "announcement":
                    if not re.fullmatch(r"Listen to an announcement [a-z].*\.", task.get("setting", "")):
                        rep.err(where, f"setting must read like 'Listen to an announcement in a classroom.': {task.get('setting')!r}")
                    in_range(tb.words(script), ANNOUNCEMENT_WORDS[module], where, "words", rep)
                    count = 2
                else:
                    if not task.get("subject") or not 2 <= len(task.get("title", "").split()) <= 8:
                        rep.err(where, "a talk needs 'subject' and a 'title' of 2 to 8 words")
                    in_range(tb.words(script), TALK_WORDS[module], where, "words", rep)
                    count = 4
                    kinds = [q.get("kind") for q in task.get("questions", [])]
                    if kinds and kinds[0] not in ("main_idea", "purpose"):
                        rep.err(where, "the first question of a talk is the main idea or the purpose")
                    if len(set(kinds)) < 3:
                        rep.err(where, "use at least three different question kinds")
                    if module == "upper" and sum(1 for k in kinds if k in DEEP) < 2:
                        rep.err(where, "an Upper talk needs at least two inference, function, attitude or prediction questions")
                if len(task.get("questions", [])) != count:
                    rep.err(where, f"{len(task.get('questions', []))} questions ({count} required)")
                voices.append(task.get("voice"))
                current = task.get("voice")
            if current and current == previous_voice and kind != "choose_response":
                rep.warn(where, f"voice {current} reads two recordings in a row")
            previous_voice = current
            for j, question in enumerate(task.get("questions", []), 1):
                check_set_question(question, task, f"{where} q{j}", rep)
            module_keys += [q.get("answer", "?") for q in task.get("questions", [])]
        if module == "router" and indirect_hint < 8:
            rep.err(f"{tag} {module}", f"only {indirect_hint} Choose a Response keys are indirect (at least 8 of 12)")
        tb.check_keys(module_keys, f"{tag} {module}", rep)
        all_keys += module_keys
    tb.check_keys(all_keys, f"{tag} (all modules)", rep, 0.19, 0.31, module=False)
    accents = Counter(v.split("-")[1] for v in voices if v in tb.VOICES)
    for accent in ("US", "UK", "AU"):
        if accents[accent] < 6:
            rep.err(tag, f"only {accents[accent]} parts use a {accent} voice (at least 6 required)")
    for path in ("lower", "upper"):
        tb.check_rank_strategies(tb.choice_items(test["router"]) + tb.choice_items(test[path]),
                                 f"{tag} Module 1 + {path.title()}", rep)


def fingerprints(test: dict):
    """(where, category, text) for everything that must not repeat between tests or copy a mock."""
    out = []
    n = test["number"]
    for module in PLAN:
        for i, task in enumerate(test[module], 1):
            where = f"test {n:02d} {module} task {i}"
            if task["type"] == "choose_response":
                out.append((where, "prompt", tb.norm(task.get("prompt", ""))))
            else:
                out.append((where, "script", tb.norm(script_text(task))))
            if task["type"] == "talk":
                out.append((where, "talk title", tb.norm(task.get("title", ""))))
    return out


def mock_fingerprints():
    out = []
    for path in sorted(MOCKS.glob("mock-*/mock.json")):
        mock = json.loads(path.read_text(encoding="utf-8"))
        for module, tasks in mock["listening"].items():
            for i, task in enumerate(tasks, 1):
                where = f"mock {mock['number']:02d} listening {module} task {i}"
                if task["type"] == "choose_response":
                    out.append((where, "prompt", tb.norm(task["prompt"])))
                else:
                    out.append((where, "script", tb.norm(script_text(task))))
    return out


def similar_prompts(a: str, b: str) -> bool:
    x, y = set(a.split()), set(b.split())
    return a == b or (len(x & y) / max(1, len(x | y)) >= 0.7 and len(x & y) >= 4)


def cross_check(tests: dict[int, dict], rep) -> None:
    mocks = mock_fingerprints()
    prints = [p for n in sorted(tests) for p in fingerprints(tests[n])]
    for index, (where, category, text) in enumerate(prints):
        others = prints[:index] + mocks
        for other_where, other_category, other in others:
            if category == "talk title" and other_category == "talk title" and text == other:
                rep.err(where, f"talk title repeats {other_where}")
            if category == "prompt" and other_category == "prompt" and similar_prompts(text, other):
                rep.err(where, f"prompt is (nearly) the same as {other_where}: {other!r}")
            if category == "script" and other_category == "script":
                share = overlap(text, other)
                if share >= 0.6:
                    rep.err(where, f"script shares {share:.0%} of its content words with {other_where}")
                elif share >= 0.45:
                    rep.warn(where, f"script shares {share:.0%} of its content words with {other_where}")
    names = Counter()
    for n, test in tests.items():
        seen = set()
        for module in PLAN:
            for task in test[module]:
                if task["type"] != "choose_response":
                    seen |= set(re.findall(r"(?:Professor|Dr\.|Mr\.|Mrs\.|Ms\.) ([A-Z][a-z]+)", script_text(task)))
        names.update(seen)
    repeated = sorted(name for name, count in names.items() if count > 1)
    if repeated:
        rep.warn("cross-check", f"titled surnames used in more than one test: {repeated}")


def article(word: str) -> str:
    return "an" if word[:1].lower() in "aeiou" else "a"


def site_test(test: dict, draft: bool, rep) -> dict:
    n = test["number"]
    manifest = C.load_manifest(n)
    clips = {clip["id"]: clip for clip in C.recordings(test)}
    modules, seconds, titles = {}, {}, []
    for module, rows in C.number_test(test).items():
        tasks, lengths, responses, set_questions = [], [], 0, 0
        for task, numbers in rows:
            kind = task["type"]
            clip = f"{C.PREFIX[module]}-{numbers[0]:02d}"
            record = manifest.get(clip)
            if record and record.get("sourceSha256") == clips[clip]["sourceSha256"] and (C.AUDIO_SITE / clips[clip]["file"]).exists():
                length = record["seconds"]
            elif draft:
                length = round(tb.words(script_text(task)) / WORDS_PER_SECOND + 1.5, 1)
            else:
                rep.err(f"test {n:02d} {clip}", "recording missing or older than its script; run generate_audio.py")
                length = 0
            lengths.append(length)
            if kind == "choose_response":
                responses += 1
                transcript = [{"speaker": None, "text": task["prompt"]}]
                questions = [{"id": f"{C.PREFIX[module]}{numbers[0]}", "number": numbers[0], "kind": "response",
                              "prompt": "", "options": task["options"], "answer": LETTERS.index(task["answer"]),
                              "explanation": task["why"]}]
                extra = {}
            else:
                set_questions += len(numbers)
                script = task["script"]
                transcript = [{"speaker": None, "text": script}] if isinstance(script, str) else \
                    [{"speaker": who, "text": line} for who, line in script]
                questions = []
                for number, question in zip(numbers, task["questions"]):
                    item = {"id": f"{C.PREFIX[module]}{number}", "number": number, "kind": question["kind"],
                            "prompt": question["q"], "options": question["options"],
                            "answer": LETTERS.index(question["answer"]), "explanation": question["why"]}
                    if question.get("quote"):
                        item["evidence"] = question["quote"]
                    questions.append(item)
                if kind == "talk":
                    subject = task["subject"]
                    extra = {"setting": f"Listen to part of a talk in {article(subject)} {subject.lower()} class.",
                             "subject": subject, "title": task["title"]}
                    if module != "lower":
                        titles.append(task["title"])
                else:
                    extra = {"setting": task["setting"]}
            tasks.append({"type": SITE_TYPES[kind], "clip": clip, "seconds": length, **extra, "transcript": transcript,
                          "questions": questions})
        modules[module] = tasks
        seconds[module] = C.module_seconds(lengths, responses, set_questions)
    return {"id": f"toefl-listening-{n:02d}", "number": n, "summary": test["summary"], "talks": titles,
            "seconds": seconds, "routing": {"upper": ROUTING[0], "of": ROUTING[1]}, "modules": modules}


def render_paper(site: dict, key: bool) -> str:
    """The test as a paper. With `key`: scripts, keys and explanations (the reviewer's copy). Without: the scripts
    and the questions only, for a key-free solve from the transcript."""
    lines = [f"# TOEFL Listening Lab - Test {site['number']:02d}" + ("" if key else " (solver sheet, no key)"), ""]
    names = {"router": "Module 1 (routing)", "lower": "Module 2 - Lower", "upper": "Module 2 - Upper"}
    for module, tasks in site["modules"].items():
        lines += [f"## {names[module]}", ""]
        for task in tasks:
            first, last = task["questions"][0]["number"], task["questions"][-1]["number"]
            span = f"{first}" if first == last else f"{first}-{last}"
            title = {"response": "Choose a Response", "conversation": "Conversation", "announcement": "Announcement",
                     "talk": "Academic Talk"}[task["type"]]
            lines += [f"### {span}. {title}" + (f" - {task['setting']}" if task.get("setting") else ""), ""]
            for turn in task["transcript"]:
                lines.append(f"> **{turn['speaker']}:** {turn['text']}" if turn["speaker"] else f"> {turn['text']}")
                if turn["speaker"]:
                    lines.append(">")
            if lines[-1] == ">":
                lines.pop()
            lines.append("")
            for question in task["questions"]:
                if question["prompt"]:
                    lines.append(f"{question['number']}. {question['prompt']}")
                else:
                    lines.append(f"{question['number']}. (choose the best response)")
                for i, option in enumerate(question["options"]):
                    mark = " ✓" if key and i == question["answer"] else ""
                    lines.append(f"   {LETTERS[i]}. {option}{mark}")
                if key:
                    lines.append(f"   *{question['kind']}* · {question['explanation']}"
                                 + (f" · «{question['evidence']}»" if question.get("evidence") else ""))
                lines.append("")
    return "\n".join(lines).rstrip() + "\n"


def sheet_keys(site: dict) -> dict:
    return {f"{module}-{question['number']}": LETTERS[question["answer"]]
            for module, tasks in site["modules"].items() for task in tasks for question in task["questions"]}


def stats(test: dict) -> dict:
    out = {module: [tb.words(script_text(t)) for t in test[module] if t["type"] != "choose_response"] for module in PLAN}
    items = [i for m in PLAN for i in tb.choice_items(test[m])]
    out["keys"] = dict(sorted(Counter(i["answer"] for i in items).items()))
    return out


def main() -> int:
    args = sys.argv[1:]
    only = {int(a) for a in args if a.isdigit()}
    check, draft = "--check" in args, "--draft" in args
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
    if check:
        # Another test's problems are its author's: show only what names the tests being checked.
        tags = tuple(f"test {n:02d}" for n in focus)
        rep.warnings = [w for w in rep.warnings if w.startswith(tags) or any(t in w for t in tags)]
        rep.errors = [e for e in rep.errors if e.startswith(tags) or any(t in e for t in tags)]
    sites = {}
    if not check and not rep.errors:
        for n in focus:
            sites[n] = site_test(tests[n], draft, rep)
    for line in rep.warnings:
        print("warning:", line)
    for line in rep.errors:
        print("ERROR:", line)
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
    for n, site in sites.items():
        (SITE / f"{n:02d}.json").write_text(json.dumps(site, ensure_ascii=False, indent=1) + "\n", encoding="utf-8",
                                            newline="\n")
        (PACK / f"test-{n:02d}.md").write_text(render_paper(site, True), encoding="utf-8", newline="\n")
        if sheets:
            (sheets / "keys").mkdir(parents=True, exist_ok=True)
            (sheets / f"sheet-{n:02d}.md").write_text(render_paper(site, False), encoding="utf-8", newline="\n")
            (sheets / "keys" / f"key-{n:02d}.json").write_text(json.dumps(sheet_keys(site), indent=1) + "\n",
                                                               encoding="utf-8", newline="\n")
    print(f"built: {focus}{' (draft lengths)' if draft else ''} - warnings: {len(rep.warnings)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
