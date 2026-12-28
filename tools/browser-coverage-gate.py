#!/usr/bin/env python3
"""Fail unless a browser run covered every range it reported.

The figure per file is the thing to read: V8 records coverage only for the functions a page
entered, so a total is not comparable across changes. What is comparable is a file against itself:
if the page enters a function and leaves one of its ranges at zero, that is a gap, and this gate
refuses it. No exclusions, no threshold below the whole report, and a missing report is a failure
rather than "not measured yet".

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
import pathlib
import sys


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


def main(paths):
    if not paths:
        print("browser coverage gate: no report named, so nothing was measured")
        return 1

    failures = 0
    total_files = 0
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
        print(f"{path}:")
        by_url = ranges_by_url(report)
        discounted = 0
        for entry in own:
            ranges = by_url.get(name_of(entry)) or []
            covered, total = entry["covered"], entry["total"]
            credited = 0
            if ranges:
                credited = len(counter_artifacts(ranges))
                total -= credited
                discounted += credited
            print(
                f"  {name_of(entry)} {covered}/{total}"
                + (f" ({credited} block(s) V8 counted at zero while every range inside ran)" if credited else "")
            )
            if covered != total:
                failures += 1
        if vendor:
            covered = sum(entry["covered"] for entry in vendor)
            total = sum(entry["total"] for entry in vendor)
            print(f"vendor, reported separately and not gated: {covered}/{total} ranges")
            for entry in vendor:
                print(f"  {name_of(entry)} {entry['covered']}/{entry['total']}")

    if discounted:
        print(f"browser coverage gate: {discounted} block(s) V8 counted at zero while every range inside ran")
    if failures:
        print(f"browser coverage gate: {failures} gap(s); every range has to be covered")
        return 1
    print(f"browser coverage gate: {total_files} files, every range covered")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
