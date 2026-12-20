#!/usr/bin/env python3
"""Check that the inner pages use one stylesheet instead of carrying their own copies.

sanggup.css holds the rules the five inner pages agree on. A page links it and keeps a
style block only for what it uses alone, or for a rule it has drifted from the common one.

For every page that links the sheet:
  * it links site.css exactly once, at the right relative path;
  * no rule inside its style block repeats a rule the sheet carries;
  * no rule inside its style block styles a selector the sheet carries, which would mean
    the sheet's version is landing on something the page styles differently.

It also checks that the Pages deploy copies the sheet into _site. The deploy builds _site from
a list of files rather than the whole repo, so a sheet missing from that list 404s on the live
site and every page renders without it while every local check still passes.

Run from the repository root: python3 tools/check_css_sheet.py
Exits 1 and lists every violation when the check fails.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHEET = ROOT / "sanggup.css"
PAGES_WORKFLOW = ROOT / ".github/workflows/pages.yml"

PAGES = {
    "kit/index.html": "../sanggup.css",
    "plan/index.html": "../sanggup.css",
    "review/ecosystem/index.html": "../../sanggup.css",
    "review/tools/index.html": "../../sanggup.css",
    "signoff/index.html": "../sanggup.css",
}

STYLE_RE = re.compile(r"<style[^>]*>(.*?)</style>", re.S)


def rules(text):
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    return {line.strip() for line in text.split("\n") if line.strip()}


def selector(rule):
    return rule.split("{")[0].strip()


def page_rules(path):
    text = path.read_text(encoding="utf-8")
    return rules("".join(STYLE_RE.findall(text)))


def deploy_copies_sheet():
    """The Pages deploy assembles _site from a file list; the sheet has to be on it."""
    if not PAGES_WORKFLOW.exists():
        return [f"{PAGES_WORKFLOW.relative_to(ROOT)}: missing, so nothing proves the sheet is published"]
    copies = [
        line for line in PAGES_WORKFLOW.read_text(encoding="utf-8").split("\n")
        if "_site" in line and "cp " in line
    ]
    if not copies:
        return [f"{PAGES_WORKFLOW.relative_to(ROOT)}: no cp line assembling _site"]
    if SHEET.name not in " ".join(copies):
        return [
            f"{PAGES_WORKFLOW.relative_to(ROOT)}: the _site copy list does not include {SHEET.name}, "
            "so the live pages would load without the sheet"
        ]
    return []


def main():
    shared = rules(SHEET.read_text(encoding="utf-8"))
    shared_selectors = {selector(r) for r in shared}
    problems = deploy_copies_sheet()
    for name, href in PAGES.items():
        path = ROOT / name
        text = path.read_text(encoding="utf-8")
        if text.count('rel="stylesheet"') != 1 or f'href="{href}"' not in text:
            problems.append(f"{name}: must link {href} exactly once")
            continue
        for rule in sorted(page_rules(path)):
            if rule in shared:
                problems.append(f"{name}: repeats a rule the sheet carries: {rule[:80]}")
            elif selector(rule) in shared_selectors:
                problems.append(
                    f"{name}: styles {selector(rule)!r} differently from the sheet; "
                    "the sheet cannot carry a selector a page styles on its own"
                )
    if problems:
        print("css sheet check failed:", file=sys.stderr)
        for p in problems:
            print("  " + p, file=sys.stderr)
        print(
            "\nKeep a shared rule in sanggup.css only. A page that needs different values for a "
            "selector the sheet carries keeps its rule page-local and the sheet drops that "
            "selector for everyone.",
            file=sys.stderr,
        )
        sys.exit(1)
    print(f"ok: {len(PAGES)} pages link {SHEET.name}, {len(shared)} shared rules, no copies, "
          f"and the deploy publishes the sheet")


if __name__ == "__main__":
    main()
