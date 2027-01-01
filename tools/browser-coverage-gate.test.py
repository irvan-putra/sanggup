#!/usr/bin/env python3
"""The gate's own rules, tested against reports written for the case.

The gate discounts one shape: a block V8 reports at zero while every range inside it is covered.
That discount must not swallow a real gap, so both directions are tested - the artifact is
discounted, and a block with any uncovered range inside it still fails. Vendor code stays out of
the gated figure either way.

The floors and their tolerances are tested as floors: a run at floor plus tolerance passes, one
more fails with the count named, a tolerance is only read from a run that measured the same source,
a wider same-source gap widens it, and a failed run moves nothing.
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


def run(data, cwd, blocks=0, uncovered=0, tol_blocks=0, tol_uncovered=0, source="s1", rec_source=None,
        floor_file=True):
    """Run the gate with a record whose counts encode the tolerance it was derived from."""
    path = pathlib.Path(cwd) / "coverage-browser.json"
    if data is not None:
        path.write_text(json.dumps(data))
    floor_path = pathlib.Path(cwd) / "floor.json"
    if floor_file:
        def measure(floor, tol):
            counts = [floor] if not tol else [floor, floor + tol]
            return {"floor": floor, "tolerance": tol, "counts": counts, "totals": [1] * len(counts),
                    "source": rec_source,
                    "tolerance_source": rec_source if tol else None,
                    "tolerance_pair": (f"from {floor} and {floor + tol} at source {rec_source}, totals 1 and 1"
                                       if tol else "no pair measured a gap yet")}
        floor_path.write_text(json.dumps({"measures": {"blocks": measure(blocks, tol_blocks),
                                                       "uncovered_ranges": measure(uncovered, tol_uncovered)},
                                          "about": "a case", "rule": "a case"}))
    env = dict(os.environ, BROWSER_COVERAGE_FLOOR=str(floor_path), BROWSER_COVERAGE_SOURCE=source)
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
        assert "blocks floor 1, tolerance 0" in out, out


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
        assert "uncovered_ranges is 1 over the floor of 0 plus a tolerance of 0" in out, out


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


# A run one over the floor passes inside a tolerance of one, and the pair that set the tolerance is
# printed beside it rather than the number alone.
def a_run_inside_the_tolerance_passes_and_prints_its_pair():
    with tempfile.TemporaryDirectory() as tmp:
        data = report([{"url": URL, "covered": 1, "total": 4}])
        code, out, floor_path = run(data, tmp, uncovered=2, tol_uncovered=1, rec_source="s1")
        assert code == 0, out
        assert "uncovered_ranges floor 2, tolerance 1 of 3" in out, out
        assert "(from 2 and 3 at source s1" in out, out
        assert "this run 3" in out, out
        assert json.loads(floor_path.read_text())["measures"]["uncovered_ranges"]["tolerance"] == 1, \
            "a run inside the tolerance moved it"


# One more than floor plus tolerance fails, and the line names the count and the pair it broke.
def one_more_than_floor_plus_tolerance_fails():
    with tempfile.TemporaryDirectory() as tmp:
        data = report([{"url": URL, "covered": 0, "total": 4}])
        code, out, floor_path = run(data, tmp, uncovered=2, tol_uncovered=1, source="s2", rec_source="s1")
        assert code == 1, out
        assert "uncovered_ranges is 1 over the floor of 2 plus a tolerance of 1" in out, out
        assert "a different source than this run's s2" in out, out
        assert json.loads(floor_path.read_text())["measures"]["uncovered_ranges"]["floor"] == 2, \
            "a failing run moved the record"


# A run that measured a different source gets no tolerance at all, and says so: a difference across
# sources is a code change, never measurement noise.
def a_different_source_gets_no_tolerance():
    with tempfile.TemporaryDirectory() as tmp:
        data = report([{"url": URL, "covered": 1, "total": 4}])
        code, out, _ = run(data, tmp, uncovered=2, tol_uncovered=0, source="s2", rec_source="s1")
        assert code == 1, out
        assert "no pair measured a gap yet" in out, out
        assert "uncovered_ranges is 1 over the floor of 2 plus a tolerance of 0" in out, out


# A new low at the same source lowers the floor and widens the spread the tolerance is read from,
# because both numbers are runs rather than choices.
def a_new_low_lowers_the_floor_and_widens_the_spread():
    with tempfile.TemporaryDirectory() as tmp:
        data = report([{"url": URL, "covered": 3, "total": 4}])
        code, out, floor_path = run(data, tmp, uncovered=2, tol_uncovered=1, rec_source="s1")
        assert code == 0, out
        written = json.loads(floor_path.read_text())["measures"]["uncovered_ranges"]
        assert written["floor"] == 1, written
        assert written["tolerance"] == 2, written
        assert sorted(written["counts"]) == [1, 2, 3], written


# A run that failed on another line moves nothing, even with a lower count.
def a_failed_run_does_not_lower_the_floor():
    with tempfile.TemporaryDirectory() as tmp:
        code, out, floor_path = run(None, tmp, blocks=6, uncovered=198)
        assert code == 1, out
        assert "is missing" in out, out
        written = json.loads(floor_path.read_text())["measures"]
        assert written["uncovered_ranges"]["floor"] == 198 and written["blocks"]["floor"] == 6, \
            "a failed run moved the record"


# A lower count lowers the floor, and the gate writes it.
def a_lower_count_lowers_the_floor():
    with tempfile.TemporaryDirectory() as tmp:
        data = report([{"url": URL, "covered": 4, "total": 5}])
        code, out, floor_path = run(data, tmp, uncovered=9)
        assert code == 0, out
        assert "the record is written - blocks floor 0 with a tolerance of 0, uncovered_ranges floor 1" in out, out
        assert json.loads(floor_path.read_text())["measures"]["uncovered_ranges"]["floor"] == 1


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
check("a run inside the tolerance passes and prints its pair", a_run_inside_the_tolerance_passes_and_prints_its_pair)
check("one more than floor plus tolerance fails", one_more_than_floor_plus_tolerance_fails)
check("a different source gets no tolerance", a_different_source_gets_no_tolerance)
check("a new low lowers the floor and widens the spread", a_new_low_lowers_the_floor_and_widens_the_spread)
check("a failed run does not lower the floor", a_failed_run_does_not_lower_the_floor)
check("a lower count lowers the floor", a_lower_count_lowers_the_floor)
check("a missing floor fails", a_missing_floor_fails)

print(f"browser-coverage-gate: {checks} checks passed")
