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
        for entry in own:
            print(f"  {name_of(entry)} {entry['covered']}/{entry['total']}")
            if entry["covered"] != entry["total"]:
                failures += 1
        if vendor:
            covered = sum(entry["covered"] for entry in vendor)
            total = sum(entry["total"] for entry in vendor)
            print(f"vendor, reported separately and not gated: {covered}/{total} ranges")
            for entry in vendor:
                print(f"  {name_of(entry)} {entry['covered']}/{entry['total']}")

    if failures:
        print(f"browser coverage gate: {failures} gap(s); every range has to be covered")
        return 1
    print(f"browser coverage gate: {total_files} files, every range covered")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
