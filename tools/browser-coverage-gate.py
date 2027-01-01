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
import json
import os
import pathlib
import sys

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
    """The fewest blocks and uncovered ranges recorded, or None when the record is not there."""
    if not FLOOR.exists():
        return None
    data = json.loads(FLOOR.read_text())
    floor = data.get("floor") or {}
    blocks, ranges = floor.get("blocks"), floor.get("uncovered_ranges")
    if not isinstance(blocks, int) or not isinstance(ranges, int):
        return None
    return {"blocks": blocks, "uncovered_ranges": ranges}


def write_floor(blocks, ranges, was):
    """Lower each record to this run's count, keeping the file's own account of what it is."""
    data = json.loads(FLOOR.read_text())
    data["floor"] = {"blocks": blocks, "uncovered_ranges": ranges}
    data["recorded"] = (
        f"{was['blocks']} block(s) and {was['uncovered_ranges']} uncovered range(s) until a run measured "
        f"{blocks} and {ranges}; both may only fall"
    )
    FLOOR.write_text(json.dumps(data, indent=2) + "\n")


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

    floor = load_floor()
    if floor is None:
        print(
            f"browser coverage gate: {FLOOR} is missing or names no floor; the floor is the best this "
            "repository has recorded, so there is nothing to hold the counts against"
        )
        failures += 1
    elif reports_read:
        print(
            f"browser coverage gate: floor {floor['blocks']} block(s) and "
            f"{floor['uncovered_ranges']} uncovered range(s), this run {discounted} and {uncovered}"
        )
        rose = []
        if discounted > floor["blocks"]:
            rose.append(f"{discounted - floor['blocks']} more block(s) than the floor of {floor['blocks']}")
        if uncovered > floor["uncovered_ranges"]:
            rose.append(
                f"{uncovered - floor['uncovered_ranges']} more uncovered range(s) than the floor of "
                f"{floor['uncovered_ranges']}"
            )
        if rose:
            print("browser coverage gate: " + "; ".join(rose) + "; both counts may only fall")
            failures += 1
        elif failures == 0 and (discounted < floor["blocks"] or uncovered < floor["uncovered_ranges"]):
            write_floor(discounted, uncovered, floor)
            print(
                f"browser coverage gate: the floor falls from {floor['blocks']} block(s) and "
                f"{floor['uncovered_ranges']} uncovered range(s) to {discounted} and {uncovered}, "
                f"written to {FLOOR}"
            )
            floor = {"blocks": discounted, "uncovered_ranges": uncovered}
        elif failures:
            print(
                f"browser coverage gate: {discounted} block(s) and {uncovered} uncovered range(s) are "
                "under the floor, but this run failed on the lines above, so it is not the run that "
                "moves the record"
            )

    if failures:
        held = (
            "no floor recorded"
            if floor is None
            else f"a floor of {floor['blocks']} block(s) and {floor['uncovered_ranges']} uncovered range(s)"
        )
        print(f"browser coverage gate: {failures} failure(s) above, with {uncovered} uncovered range(s) against {held}")
        return 1
    print(
        f"browser coverage gate: {total_files} files, {discounted} block(s) V8 counted at zero and "
        f"{uncovered} uncovered range(s), inside the floor of {floor['blocks']} and {floor['uncovered_ranges']}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
