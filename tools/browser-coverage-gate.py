#!/usr/bin/env python3
"""Hold the browser figure to the best this repository has recorded.

The figure per file is the thing to read: V8 records coverage only for the functions a page
entered, so a total is not comparable across changes. What is comparable is a file against itself:
if the page enters a function and leaves one of its ranges at zero, that is a gap.

Two counts, held separately to the fewest this repository has recorded, in
tools/browser-coverage-floor.json (Irvan, 31 December 2026: a gate holds the best a repository has
recorded and may only rise):

- the blocks V8 counts at zero while every range inside them ran - the measurement's own artifact,
  not unreached code - and
- the ranges no pass covered, summed over the files we wrote.

They are not summed into one number, because a run that fixed a block and opened a gap would look
like nothing moved. Each may only fall: a run above either floor fails and prints both pairs, a run
at or under them passes, and a run under one lowers that number in the file, which this gate writes
so the record moves with the run that earned it.

Each count also carries a tolerance, and it is derived, never picked: it is the widest difference
between two runs that measured the same source - the same blob hashes of the files this run
measured - because two runs at one source measured the same code, and whatever separates them is
the measurement moving rather than a regression. This repository has one such pair: app.js measured
360 of 525 ranges in one run and 360 of 526 in the next, with the page's scripts identical between
the two commits, the same Chrome and the same playwright. A measure with no same-source pair gets a
tolerance of zero and says so, and a tolerance only widens when a further run at the same source
measures a wider gap.

The gap count is ranges, not files short: a file-count floor cannot move until a whole file is
complete, and a file that gained ranges and then lost them would leave the count unchanged and the
regression unseen.

Every run prints the floor and this run's counts. A run that failed on another line - a missing
report, a report naming no file of ours - writes nothing and says it is not the run that moves the
record.

    python3 tools/browser-coverage-gate.py coverage-browser.json [more reports...]

A report names its files as `file` (the page's own paths) or `url` (what the browser asked for);
either is read, because the flows that collect from playwright write the URL and the ones that
drive Chrome over CDP write the path.

Vendor code is kept out of the gated figure and reported beside it. A file we did not write cannot
be held to our standard - qrcode.js alone is 295 ranges, and a gate that refuses it is measuring the
vendor's completeness, not ours - but the figure stays in the output so a vendored file that stops
being used is still visible.
"""
import hashlib
import json
import os
import pathlib
import subprocess
import sys

MEASURES = ("blocks", "uncovered_ranges")

# The record the counts are held to, overridable so the gate's own tests can hand it a floor.
FLOOR = pathlib.Path(
    os.environ.get("BROWSER_COVERAGE_FLOOR") or pathlib.Path(__file__).with_name("browser-coverage-floor.json")
)


def name_of(entry):
    return entry.get("file") or entry.get("url") or "(unnamed)"


def is_vendor(entry):
    return "/vendor/" in name_of(entry)


def ranges_by_url(report):
    """Every range each script reported, keyed by the URL the report names it with.

    The report keeps the ranges under `entries`; the gate used to read only the counts beside them,
    which meant a question about a range could not be answered at all - whether a block V8 reports at
    zero actually ran, for one.
    """
    out = {}
    for entry in report.get("entries") or []:
        url = entry.get("url")
        if not url:
            continue
        ranges = []
        for fn in entry.get("functions") or []:
            ranges.extend(fn.get("ranges") or [])
        out[url] = ranges
    return out


def counter_artifacts(ranges):
    """The blocks V8 reports at zero while every range inside them ran.

    V8 sometimes counts a block through a different counter than its statements: the block reads
    zero, every range inside it reads a count. That is the measurement's own artifact, not a gap - a
    block whose every child ran did run - and it cannot hide a real gap, because a range nothing
    reached has no covered child. A block is an artifact when it has children and every child is
    covered or is an artifact itself; the pass repeats until nothing changes, so nested blocks
    resolve bottom-up.
    """
    zeros = [r for r in ranges if r.get("count", 0) == 0]
    done = set()
    changed = True
    while changed:
        changed = False
        for r in zeros:
            key = (r["startOffset"], r["endOffset"])
            if key in done:
                continue
            children = [
                c
                for c in ranges
                if c is not r
                and c["startOffset"] >= r["startOffset"]
                and c["endOffset"] <= r["endOffset"]
                and (c["startOffset"] > r["startOffset"] or c["endOffset"] < r["endOffset"])
            ]
            if not children:
                continue
            if all(
                c.get("count", 0) > 0 or (c["startOffset"], c["endOffset"]) in done
                for c in children
            ):
                done.add(key)
                changed = True
    return done


def load_floor():
    """The recorded floor, tolerance and source of each measure, or None when the record is absent."""
    if not FLOOR.exists():
        return None
    data = json.loads(FLOOR.read_text())
    measures = data.get("measures")
    if not isinstance(measures, dict):
        return None
    for name in MEASURES:
        entry = measures.get(name)
        if not isinstance(entry, dict) or not isinstance(entry.get("floor"), int):
            return None
    return data


def repo_path(name):
    """The repository path a report names, or None when it is not a file here.

    A report names its files as a URL the browser asked for (`/app.js?v=0.2.5`) or as the page's own
    path (`/web/app.js`); both reduce to a path in this tree.
    """
    path = name.split("#")[0].split("?")[0]
    path = path.split("://")[-1]
    if "://" in name:
        path = path.split("/", 1)[-1] if "/" in path else path
    path = path.lstrip("/")
    return path or None


def source_of(names):
    """A hash of the files this run measured, so two runs can be known to have measured one source."""
    override = os.environ.get("BROWSER_COVERAGE_SOURCE")
    if override:
        return override
    pairs = []
    for name in sorted(set(names)):
        path = repo_path(name)
        if not path or not pathlib.Path(path).is_file():
            continue
        done = subprocess.run(["git", "hash-object", path], capture_output=True, text=True)
        if done.returncode != 0:
            continue
        pairs.append(f"{path}:{done.stdout.strip()}")
    if not pairs:
        return None
    return hashlib.sha256("\n".join(pairs).encode()).hexdigest()


def held(entry, count, source, total_now):
    """The floor, the tolerance and the pair the count is judged against.

    The tolerance is the widest spread ever seen between two runs of one source, and it applies at
    every source: the jitter is the instrument's, not the code's - V8 compiles one more nested block
    lazily in one run than the other, and which file it is compiling does not change how often it
    does that. So a new stage does not make it a different instrument, and a tree nobody has measured
    before is judged with the tolerance this measurement has already shown.

    It widens only from a pair of runs at one source, never from a run judged on its own, and a run
    at a different source cannot widen it. The line says which source it came from, and how much of
    the count it is excusing, because a tolerance of one on two hundred is the instrument and a
    tolerance of twenty is a hole.
    """
    floor = entry["floor"]
    tolerance = entry.get("tolerance") or 0
    from_source = entry.get("tolerance_source")
    from_pair = entry.get("tolerance_pair")
    counts = list(entry.get("counts") or [])
    seen = list(entry.get("totals") or [])
    if source and entry.get("source") == source and counts:
        spread = max(counts + [count]) - min(counts + [count])
        if spread > tolerance:
            tolerance = spread
            from_source = source
            from_pair = (
                f"from {min(counts + [count])} and {max(counts + [count])} at source {source[:12]}, "
                f"totals {min(seen + [total_now])} and {max(seen + [total_now])}"
            )
        return (floor, tolerance, from_pair or "no pair measured a gap yet", counts + [count],
                seen + [total_now], source, from_source)
    pair = from_pair or "no pair measured a gap yet"
    if source and from_source and from_source != source:
        pair = (
            f"{pair} - a different source than this run's {source[:12]}, because the jitter is the "
            "instrument's and not the code's"
        )
    return floor, tolerance, pair, [count], [total_now], source, from_source


def write_floor(record, name, floor, tolerance, counts, totals, source, from_source, from_pair):
    """Write one measure's record: the floor may only fall, the tolerance only widens on a pair."""
    entry = record["measures"][name]
    entry["floor"] = floor
    entry["tolerance"] = tolerance
    entry["tolerance_source"] = from_source
    entry["tolerance_pair"] = from_pair
    entry["counts"] = counts
    entry["totals"] = totals
    entry["source"] = source
    record["recorded"] = (
        "each measure holds the fewest recorded, with the widest same-source gap ever seen as its "
        "tolerance, applied at every source"
    )
    FLOOR.write_text(json.dumps(record, indent=2) + "\n")


def main(paths):
    if not paths:
        print("browser coverage gate: no report named, so nothing was measured")
        return 1

    failures = 0
    total_files = 0
    total_ranges = 0
    uncovered = 0
    discounted = 0
    reports_read = 0
    measured = []
    for raw in paths:
        path = pathlib.Path(raw)
        if not path.exists():
            print(f"browser coverage gate: {path} is missing; the run that writes it did not")
            failures += 1
            continue
        report = json.loads(path.read_text())
        files = report.get("files") or []
        if not files:
            print(f"browser coverage gate: {path} names no files, so it measured nothing")
            failures += 1
            continue
        own = [entry for entry in files if not is_vendor(entry)]
        vendor = [entry for entry in files if is_vendor(entry)]
        if not own:
            print(f"browser coverage gate: {path} names no file of ours, so it measured nothing")
            failures += 1
            continue
        total_files += len(own)
        reports_read += 1
        print(f"{path}:")
        by_url = ranges_by_url(report)
        for entry in own:
            ranges = by_url.get(name_of(entry)) or []
            covered, total = entry["covered"], entry["total"]
            credited = 0
            if ranges:
                credited = len(counter_artifacts(ranges))
                total -= credited
                discounted += credited
            short = total - covered
            measured.append(name_of(entry))
            total_ranges += total
            uncovered += short
            print(
                f"  {name_of(entry)} {covered}/{total}, {short} uncovered"
                + (f" ({credited} block(s) V8 counted at zero while every range inside ran)" if credited else "")
            )
        if vendor:
            covered = sum(entry["covered"] for entry in vendor)
            total = sum(entry["total"] for entry in vendor)
            print(f"vendor, reported separately and not gated: {covered}/{total} ranges")
            for entry in vendor:
                print(f"  {name_of(entry)} {entry['covered']}/{entry['total']}")

    if reports_read:
        print(
            f"browser coverage gate: {discounted} block(s) V8 counted at zero, {uncovered} uncovered "
            f"range(s) of {total_ranges} across {total_files} file(s)"
        )

    judged = {}
    record = load_floor()
    if record is None:
        print(
            f"browser coverage gate: {FLOOR} is missing or names no floor; the floor is the best this "
            "repository has recorded, so there is nothing to hold the counts against"
        )
        failures += 1
    elif reports_read:
        source = source_of(measured)
        rose = []
        written = []
        judged = {}
        for name, count, total_now in (
            ("blocks", discounted, total_ranges),
            ("uncovered_ranges", uncovered, total_ranges),
        ):
            floor, tolerance, pair, counts, totals, src, from_source = held(
                record["measures"][name], count, source, total_now
            )
            share = (100.0 * tolerance / count) if count else 0.0
            print(
                f"browser coverage gate: {name} floor {floor}, tolerance {tolerance} of {count} "
                f"({share:.1f}%) ({pair}), this run {count}"
            )
            if count > floor + tolerance:
                rose.append(
                    f"{name} is {count - floor - tolerance} over the floor of {floor} plus a tolerance of "
                    f"{tolerance}"
                )
            judged[name] = (floor, tolerance)
            written.append((name, min(floor, count), tolerance, counts, totals, src, from_source, pair))
        if rose:
            print("browser coverage gate: " + "; ".join(rose) + "; both counts may only fall")
            failures += 1
        elif failures:
            print(
                "browser coverage gate: the counts are inside their floors and tolerances, but this run "
                "failed on the lines above, so it is not the run that moves the record"
            )
        else:
            for name, floor, tolerance, counts, totals, src, from_source, pair in written:
                write_floor(record, name, floor, tolerance, counts, totals, src, from_source, from_pair=pair)
            print(
                "browser coverage gate: the record is written - "
                + ", ".join(
                    f"{name} floor {record['measures'][name]['floor']} with a tolerance of "
                    f"{record['measures'][name]['tolerance']}"
                    for name in MEASURES
                )
            )

    if failures:
        if record is None:
            held_text = "no floor recorded"
        elif reports_read:
            held_text = ", ".join(
                f"{name} floor {floor} plus a tolerance of {tolerance}"
                for name, (floor, tolerance) in judged.items()
            )
        else:
            held_text = ", ".join(
                f"{name} floor {record['measures'][name]['floor']} plus a tolerance of "
                f"{record['measures'][name].get('tolerance', 0)}"
                for name in MEASURES
            )
        print(
            f"browser coverage gate: {failures} failure(s) above, with {discounted} block(s) and "
            f"{uncovered} uncovered range(s) against {held_text}"
        )
        return 1
    print(
        f"browser coverage gate: {total_files} files, {discounted} block(s) V8 counted at zero and "
        f"{uncovered} uncovered range(s), inside the floors and tolerances above"
    )
    return 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
