#!/usr/bin/env python3
"""The gate's own rules, tested against reports written for the case.

The gate discounts one shape: a block V8 reports at zero while every range inside it is covered.
That discount must not swallow a real gap, so both directions are tested - the artifact is
discounted, and a block with any uncovered range inside it still fails. Vendor code stays out of
the gated figure either way.

The two floors are tested as floors: a run at either passes, one more of either fails with both
pairs printed, a run under one lowers that number in the file, and a failed run moves nothing.
"""
import json
import os
import pathlib
import subprocess
import sys
import tempfile

HERE = pathlib.Path(__file__).resolve().parent
GATE = HERE / "browser-coverage-gate.py"

checks = 0
URL = "http://127.0.0.1:1/app.js"


def report(files, entries=None):
    data = {"files": files}
    if entries is not None:
        data["entries"] = entries
    return data


def entry(url, ranges):
    return {"url": url, "functions": [{"functionName": "f", "ranges": ranges}]}


def run(data, cwd, blocks=0, uncovered=0, floor_file=True):
    path = pathlib.Path(cwd) / "coverage-browser.json"
    if data is not None:
        path.write_text(json.dumps(data))
    floor_path = pathlib.Path(cwd) / "floor.json"
    if floor_file:
        floor_path.write_text(json.dumps({"floor": {"blocks": blocks, "uncovered_ranges": uncovered},
                                          "about": "a case", "rule": "a case"}))
    env = dict(os.environ, BROWSER_COVERAGE_FLOOR=str(floor_path))
    done = subprocess.run([sys.executable, str(GATE), str(path)], cwd=cwd, capture_output=True, text=True, env=env)
    return done.returncode, done.stdout + done.stderr, floor_path


def check(name, fn):
    global checks
    fn()
    checks += 1
    print(f"PASS {name}")


def a_zero_block_whose_children_all_ran_is_discounted():
    with tempfile.TemporaryDirectory() as tmp:
        data = report(
            [{"url": URL, "covered": 2, "total": 3}],
            [entry(URL, [
                {"startOffset": 0, "endOffset": 200, "count": 1},
                {"startOffset": 10, "endOffset": 90, "count": 0},
                {"startOffset": 20, "endOffset": 50, "count": 4},
                {"startOffset": 55, "endOffset": 88, "count": 2},
            ])],
        )
        code, out, _ = run(data, tmp, blocks=1, uncovered=0)
        assert code == 0, out
        assert "app.js 2/2" in out, out
        assert "1 block(s) V8 counted at zero" in out, out
        assert "floor 1 block(s) and 0 uncovered range(s), this run 1 and 0" in out, out


def a_zero_block_with_an_uncovered_child_still_fails():
    with tempfile.TemporaryDirectory() as tmp:
        data = report(
            [{"url": URL, "covered": 1, "total": 2}],
            [entry(URL, [
                {"startOffset": 0, "endOffset": 200, "count": 1},
                {"startOffset": 10, "endOffset": 90, "count": 0},
                {"startOffset": 20, "endOffset": 50, "count": 4},
                {"startOffset": 55, "endOffset": 88, "count": 0},
            ])],
        )
        code, out, _ = run(data, tmp)
        assert code != 0, out
        assert "1 more uncovered range(s) than the floor of 0" in out, out


def a_leaf_range_nothing_reached_still_fails():
    with tempfile.TemporaryDirectory() as tmp:
        data = report(
            [{"url": URL, "covered": 1, "total": 2}],
            [entry(URL, [
                {"startOffset": 0, "endOffset": 200, "count": 1},
                {"startOffset": 10, "endOffset": 90, "count": 0},
            ])],
        )
        code, out, _ = run(data, tmp)
        assert code != 0, out
        assert "app.js 1/2" in out, out


def vendor_stays_out_of_the_gated_figure():
    with tempfile.TemporaryDirectory() as tmp:
        vendor = "http://127.0.0.1:1/vendor/lib.js"
        data = report(
            [{"url": URL, "covered": 1, "total": 1}, {"url": vendor, "covered": 0, "total": 5}],
            [entry(URL, [{"startOffset": 0, "endOffset": 10, "count": 1}]),
             entry(vendor, [{"startOffset": 0, "endOffset": 10, "count": 0}])],
        )
        code, out, _ = run(data, tmp)
        assert code == 0, out
        assert "vendor, reported separately and not gated" in out, out
        assert "0 uncovered range(s) of 1 across 1 file(s)" in out, out


def a_report_without_ranges_falls_back_to_its_counts():
    with tempfile.TemporaryDirectory() as tmp:
        data = report([{"url": URL, "covered": 2, "total": 3}])
        code, out, _ = run(data, tmp)
        assert code != 0, out
        assert "app.js 2/3, 1 uncovered" in out, out


# A run at both floors passes, and prints the pair it holds and the pair it measured.
def a_run_at_both_floors_passes():
    with tempfile.TemporaryDirectory() as tmp:
        data = report(
            [{"url": URL, "covered": 2, "total": 4}],
            [entry(URL, [
                {"startOffset": 0, "endOffset": 200, "count": 1},
                {"startOffset": 10, "endOffset": 90, "count": 0},
                {"startOffset": 20, "endOffset": 50, "count": 4},
                {"startOffset": 55, "endOffset": 88, "count": 2},
            ])],
        )
        code, out, floor_path = run(data, tmp, blocks=1, uncovered=1)
        assert code == 0, out
        assert "floor 1 block(s) and 1 uncovered range(s), this run 1 and 1" in out, out
        written = json.loads(floor_path.read_text())
        assert written["floor"] == {"blocks": 1, "uncovered_ranges": 1}, "a run at the floor moved the record"


# The two counts are held separately: one more block fails even with no new uncovered range, and
# the line says which count rose.
def one_more_block_fails_on_its_own():
    with tempfile.TemporaryDirectory() as tmp:
        data = report(
            [{"url": URL, "covered": 2, "total": 4}],
            [entry(URL, [
                {"startOffset": 0, "endOffset": 200, "count": 1},
                {"startOffset": 10, "endOffset": 90, "count": 0},
                {"startOffset": 20, "endOffset": 50, "count": 4},
                {"startOffset": 55, "endOffset": 88, "count": 2},
            ])],
        )
        code, out, floor_path = run(data, tmp, blocks=0, uncovered=2)
        assert code == 1, out
        assert "1 more block(s) than the floor of 0" in out, out
        assert "uncovered range(s) than the floor" not in out, out
        assert json.loads(floor_path.read_text())["floor"]["blocks"] == 0, "a failing run moved the record"


# One more uncovered range fails on its own, and the block count is not blamed for it.
def one_more_uncovered_range_fails_on_its_own():
    with tempfile.TemporaryDirectory() as tmp:
        data = report([{"url": URL, "covered": 2, "total": 4}])
        code, out, _ = run(data, tmp, blocks=0, uncovered=1)
        assert code == 1, out
        assert "1 more uncovered range(s) than the floor of 1" in out, out
        assert "more block(s)" not in out, out


# Fewer of both lowers both, and the gate writes the numbers itself.
def a_run_under_both_floors_lowers_both():
    with tempfile.TemporaryDirectory() as tmp:
        data = report([{"url": URL, "covered": 3, "total": 4}])
        code, out, floor_path = run(data, tmp, blocks=4, uncovered=9)
        assert code == 0, out
        assert "the floor falls from 4 block(s) and 9 uncovered range(s) to 0 and 1" in out, out
        written = json.loads(floor_path.read_text())
        assert written["floor"] == {"blocks": 0, "uncovered_ranges": 1}, written
        assert written["about"] == "a case", "the file's own account of itself was lost"


# A run that failed on another line moves nothing, even with fewer of both.
def a_failed_run_does_not_lower_the_floor():
    with tempfile.TemporaryDirectory() as tmp:
        code, out, floor_path = run(None, tmp, blocks=6, uncovered=198)
        assert code == 1, out
        assert "is missing" in out, out
        assert json.loads(floor_path.read_text())["floor"] == {"blocks": 6, "uncovered_ranges": 198}, \
            "a failed run moved the record"


# A floor that is not there is a failure, not a free pass.
def a_missing_floor_fails():
    with tempfile.TemporaryDirectory() as tmp:
        data = report([{"url": URL, "covered": 1, "total": 1}])
        code, out, _ = run(data, tmp, floor_file=False)
        assert code == 1, out
        assert "names no floor" in out, out


check("a zero block whose children all ran is discounted", a_zero_block_whose_children_all_ran_is_discounted)
check("a zero block with an uncovered child still fails", a_zero_block_with_an_uncovered_child_still_fails)
check("a leaf range nothing reached still fails", a_leaf_range_nothing_reached_still_fails)
check("vendor stays out of the gated figure", vendor_stays_out_of_the_gated_figure)
check("a report without ranges falls back to its counts", a_report_without_ranges_falls_back_to_its_counts)
check("a run at both floors passes", a_run_at_both_floors_passes)
check("one more block fails on its own", one_more_block_fails_on_its_own)
check("one more uncovered range fails on its own", one_more_uncovered_range_fails_on_its_own)
check("a run under both floors lowers both", a_run_under_both_floors_lowers_both)
check("a failed run does not lower the floor", a_failed_run_does_not_lower_the_floor)
check("a missing floor fails", a_missing_floor_fails)

print(f"browser-coverage-gate: {checks} checks passed")
