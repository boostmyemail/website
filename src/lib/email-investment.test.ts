import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildReport,
  collectInputs,
  compute,
  DEFAULTS,
  gradeFor,
  type CalculatorInputs,
  type FieldKey,
} from "./email-investment.ts";

function inputs(overrides: Partial<CalculatorInputs> = {}): CalculatorInputs {
  return {
    arr: DEFAULTS.arr,
    mktPct: DEFAULTS.mktPct,
    contacts: DEFAULTS.contacts,
    emails: DEFAULTS.emails,
    useOwnRev: false,
    revPct: DEFAULTS.revPct,
    esp: DEFAULTS.esp,
    addons: DEFAULTS.addons,
    agency: DEFAULTS.agency,
    sal: DEFAULTS.sal,
    burden: DEFAULTS.burden,
    lean: DEFAULTS.lean,
    frac: DEFAULTS.frac,
    migrate: DEFAULTS.migrate,
    ...overrides,
  };
}

function raw(overrides: Partial<Record<FieldKey, string>> = {}): Record<FieldKey, string> {
  const base: Record<FieldKey, string> = {
    arr: "8000000",
    mktPct: "10",
    contacts: "25000",
    emails: "12",
    revPct: "2.6",
    esp: "24300",
    addons: "6000",
    agency: "0",
    sal: "161000",
    burden: "30",
    lean: "3000",
    frac: "9000",
    migrate: "10000",
  };
  return { ...base, ...overrides };
}

describe("grade scale", () => {
  it("maps the six return thresholds to A+ A B C D F", () => {
    assert.equal(gradeFor(5).grade, "A+");
    assert.equal(gradeFor(4.999).grade, "A");
    assert.equal(gradeFor(3).grade, "A");
    assert.equal(gradeFor(2.999).grade, "B");
    assert.equal(gradeFor(2).grade, "B");
    assert.equal(gradeFor(1.999).grade, "C");
    assert.equal(gradeFor(1.5).grade, "C");
    assert.equal(gradeFor(1.499).grade, "D");
    assert.equal(gradeFor(1).grade, "D");
    assert.equal(gradeFor(0.99).grade, "F");
    assert.equal(gradeFor(Number.NaN).grade, "—");
    assert.equal(gradeFor(5).label, "Strong return");
    assert.equal(gradeFor(3).label, "Healthy return");
    assert.equal(gradeFor(2).label, "On target");
    assert.equal(gradeFor(1.5).label, "Below target");
    assert.equal(gradeFor(1).label, "Overspending");
    assert.equal(gradeFor(0.99).label, "Email costs more than it returns");
  });
});

describe("acceptance cases", () => {
  it("scores the default example as an F with the research figures", () => {
    const computed = compute(inputs());
    assert.equal(computed.mkt, 800_000);
    assert.equal(computed.rev, 208_000);
    assert.equal(computed.labor, 209_300);
    assert.equal(computed.tools, 30_300);
    assert.equal(computed.A, 239_600);
    assert.equal(computed.C, 117_000);
    assert.equal(computed.B, 218_300);
    assert.equal(computed.freed, 122_600);
    assert.equal(computed.year1Net, 112_600);

    const report = buildReport(inputs());
    assert.equal(report.grade.grade, "F");
    assert.deepEqual(report.headline, { revenue: "$208,000", spend: "$239,600", roi: "0.9×" });
    assert.deepEqual(
      report.breakdown.map((part) => [part.key, part.value]),
      [
        ["tools", "$30,300"],
        ["team", "$209,300"],
        ["outside", "$0"],
      ],
    );
    assert.deepEqual(
      report.checks.map((check) => [check.id, check.value, check.status]),
      [
        ["budget", "29.9%", "Red"],
        ["arr", "3.0%", "Review"],
        ["contact", "$1.21", "Red"],
        ["team", "87.4%", "Red"],
        ["perEmail", "$1,664", "Red"],
      ],
    );
    assert.match(report.basis, /2\.6% of ARR benchmark/);
    assert.equal(report.underinvestment, null);
    assert.match(report.lean.title, /\$122,600/);
    assert.match(report.lean.subtitle ?? "", /\$112,600/);
    assert.deepEqual(report.lean.rows[0], {
      label: "Fully loaded spend / yr",
      current: "$239,600",
      lean: "$117,000",
    });
    assert.deepEqual(report.lean.rows[2], { label: "Return per $1", current: "0.9×", lean: "1.8×" });
    assert.match(report.lean.toolingNote ?? "", /\$21,300/);
    assert.match(report.nextSteps.intro ?? "", /below 1\.5×/);
  });

  it("grades an entered 5% revenue share as C and drops the benchmark caveat", () => {
    const report = buildReport(inputs({ useOwnRev: true, revPct: 5 }));
    assert.equal(report.headline.revenue, "$400,000");
    assert.equal(report.headline.roi, "1.7×");
    assert.equal(report.grade.grade, "C");
    assert.equal(report.grade.label, "Below target");
    assert.match(report.basis, /your entered 5%/);
    assert.doesNotMatch(report.basis, /benchmark/);
  });

  it("says the lean setup costs more when labor is already light", () => {
    const report = buildReport(inputs({ sal: 20_000, agency: 0, esp: 2_000 }));
    assert.equal(report.grade.grade, "A+");
    assert.equal(report.headline.spend, "$34,000");
    assert.equal(report.lean.rows[0].lean, "$116,000");
    assert.match(report.lean.title, /costs about the same or more/);
    assert.match(report.lean.title, /\$116,000/);
    assert.match(report.lean.title, /\$34,000/);
    assert.equal(report.lean.toolingNote, null);
    assert.deepEqual(
      report.checks.map((check) => check.id),
      ["budget", "arr", "contact", "team"],
    );
    assert.equal(report.underinvestment, null);
  });

  it("keeps an A+ and adds the underinvestment note under 4 emails a month", () => {
    const report = buildReport(inputs({ sal: 20_000, agency: 0, esp: 2_000, emails: 3 }));
    assert.equal(report.grade.grade, "A+");
    assert.match(report.underinvestment ?? "", /fewer than 4 emails/);
  });

  it("does not add the underinvestment note at 4 emails a month", () => {
    const report = buildReport(inputs({ sal: 20_000, agency: 0, esp: 2_000, emails: 4 }));
    assert.equal(report.grade.grade, "A+");
    assert.equal(report.underinvestment, null);
  });

  it("returns Not graded when revenue is overridden to zero", () => {
    const report = buildReport(inputs({ useOwnRev: true, revPct: 0 }));
    assert.equal(report.grade.grade, "—");
    assert.equal(report.grade.label, "Not graded");
    assert.match(report.summary[0].text, /no return verdict/);
    assert.match(report.nextSteps.steps[0], /revenue percent above zero/);
  });

  it("validates required and out-of-range fields and defaults the rest", () => {
    const blankArr = collectInputs(raw({ arr: "" }), false);
    assert.equal(blankArr.ok, false);
    if (!blankArr.ok) assert.match(blankArr.errors.arr ?? "", /ARR/);

    const zeroArr = collectInputs(raw({ arr: "0" }), false);
    assert.equal(zeroArr.ok, false);

    const highBudget = collectInputs(raw({ mktPct: "150" }), false);
    assert.equal(highBudget.ok, false);
    if (!highBudget.ok) assert.match(highBudget.errors.mktPct ?? "", /0\.1 to 100/);

    const zeroBudget = collectInputs(raw({ mktPct: "0" }), false);
    assert.equal(zeroBudget.ok, false);

    const negativeTool = collectInputs(raw({ esp: "-1" }), false);
    assert.equal(negativeTool.ok, false);

    const blanks = collectInputs(
      raw({
        mktPct: "",
        contacts: "",
        emails: "",
        esp: "",
        addons: "",
        agency: "",
        sal: "",
        burden: "",
        lean: "",
        frac: "",
        migrate: "",
      }),
      false,
    );
    assert.equal(blanks.ok, true);
    if (blanks.ok) {
      assert.equal(blanks.values.mktPct, 10);
      assert.equal(blanks.values.sal, 161_000);
      assert.equal(blanks.values.esp, 24_300);
      const report = buildReport(blanks.values);
      assert.equal(report.grade.grade, "F");
      assert.equal(report.headline.spend, "$239,600");
    }

    const junkRevIgnored = collectInputs(raw({ revPct: "nope" }), false);
    assert.equal(junkRevIgnored.ok, true);

    const blankOverride = collectInputs(raw({ revPct: "" }), true);
    assert.equal(blankOverride.ok, true);
    if (blankOverride.ok) assert.equal(blankOverride.values.revPct, 2.6);

    const commas = collectInputs(raw({ arr: "$8,000,000", sal: "161,000" }), false);
    assert.equal(commas.ok, true);
    if (commas.ok) {
      assert.equal(commas.values.arr, 8_000_000);
      assert.equal(commas.values.sal, 161_000);
    }
  });

  it("caps the lean tool at the current platform cost", () => {
    const computed = compute(inputs({ esp: 2_000, lean: 3_000 }));
    assert.equal(computed.leanUsed, 2_000);
  });

  it("adds the ARR benchmark note outside $1M to $25M", () => {
    assert.match(buildReport(inputs({ arr: 500_000 })).arrNote ?? "", /\$1M to \$25M/);
    assert.equal(buildReport(inputs({ arr: 1_000_000 })).arrNote, null);
    assert.equal(buildReport(inputs({ arr: 25_000_000 })).arrNote, null);
    assert.match(buildReport(inputs({ arr: 25_000_001 })).arrNote ?? "", /\$1M to \$25M/);
  });
});
