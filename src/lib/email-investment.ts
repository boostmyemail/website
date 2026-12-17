/**
 * Email Marketing Investment Calculator.
 *
 * Every tunable number lives in this file. Change GRADES to move the
 * letter cut points. Bands are checked from the top: a return lands in
 * the first band whose `min` it meets. The last band uses -Infinity.
 *
 * Letter grades are the familiar US scale: A+, A, B, C, D, F. There is no E.
 * Card border follows `tone`: caution and warning use the red accent border.
 * Positive and neutral use the neutral border.
 */

export const BENCH_REV_PCT = 2.6;

export const DEFAULTS = {
  arr: 8_000_000,
  mktPct: 10,
  contacts: 25_000,
  emails: 12,
  revPct: 2.6,
  esp: 24_300,
  addons: 6_000,
  agency: 0,
  sal: 161_000,
  burden: 30,
  lean: 3_000,
  frac: 9_000,
  migrate: 10_000,
} as const;

/** When true, the lean tool never costs more than the current platform. */
export const CAP_LEAN_AT_CURRENT_PLATFORM = true;

/** High grades with fewer sends than this get the underinvestment note. */
export const UNDERINVESTMENT_EMAILS_PER_MONTH = 4;

export const UNDERINVESTMENT_NOTE =
  "Your return looks strong, partly because spend is low. With fewer than 4 emails a month, there may be lifecycle revenue left on the table.";

export const ARR_BENCHMARK_MIN = 1_000_000;
export const ARR_BENCHMARK_MAX = 25_000_000;
export const ARR_BENCHMARK_NOTE =
  "Benchmarks here are for $1M to $25M ARR B2B SaaS.";

export const ARR_INPUT_MAX = 1_000_000_000;

export const FLAG_THRESHOLDS = {
  budgetShare: 0.25,
  platformCostPerContact: 0.75,
  laborShareOfTco: 0.7,
  loadedCostPerEmail: 1500,
} as const;

export const RUBRIC_THRESHOLDS = {
  budgetGreenBelow: 0.15,
  budgetRedAbove: 0.25,
  arrGreenBelow: 0.015,
  arrRedAbove: 0.03,
  contactGreenBelow: 0.25,
  contactRedAbove: 0.75,
} as const;

export type GradeTone = "positive" | "neutral" | "caution" | "warning";

export type GradeBand = {
  grade: string;
  min: number;
  label: string;
  tone: GradeTone;
};

export const GRADES: readonly GradeBand[] = [
  { grade: "A+", min: 5.0, label: "Strong return", tone: "positive" },
  { grade: "A", min: 3.0, label: "Healthy return", tone: "positive" },
  { grade: "B", min: 2.0, label: "On target", tone: "neutral" },
  { grade: "C", min: 1.5, label: "Below target", tone: "caution" },
  { grade: "D", min: 1.0, label: "Overspending", tone: "warning" },
  { grade: "F", min: -Infinity, label: "Email costs more than it returns", tone: "warning" },
];

export const FIELD_KEYS = [
  "arr",
  "mktPct",
  "contacts",
  "emails",
  "revPct",
  "esp",
  "addons",
  "agency",
  "sal",
  "burden",
  "lean",
  "frac",
  "migrate",
] as const;

export type FieldKey = (typeof FIELD_KEYS)[number];

export type CalculatorInputs = {
  arr: number;
  mktPct: number;
  contacts: number;
  emails: number;
  useOwnRev: boolean;
  revPct: number;
  esp: number;
  addons: number;
  agency: number;
  sal: number;
  burden: number;
  lean: number;
  frac: number;
  migrate: number;
};

export type Computed = {
  inputs: CalculatorInputs;
  mkt: number;
  revPct: number;
  rev: number;
  labor: number;
  tools: number;
  leanUsed: number;
  A: number;
  B: number;
  C: number;
  shareA: number;
  shareC: number;
  arrShareA: number;
  arrShareC: number;
  peopleA: number;
  peopleC: number;
  perContactA: number;
  perContactC: number;
  emailsYr: number;
  perEmailA: number;
  perEmailC: number;
  roiA: number;
  roiC: number;
  freed: number;
  year1Net: number;
};

export type TextPart = { text: string; strong?: boolean };

export type FlagTone = "warning" | "info" | "ok";

export type Flag = {
  code: number;
  tone: FlagTone;
  title: string;
  detail: string;
};

export type RubricStatus = "Green" | "Review" | "Red";

export type ColumnTrio = { current: string; lean: string; diff: string };

export type Report = {
  grade: GradeBand;
  summary: TextPart[];
  basis: string;
  underinvestment: string | null;
  arrNote: string | null;
  metrics: {
    spend: string;
    spendDetail: string;
    budgetShare: string;
    arrShare: string;
    peopleShare: string;
    perContact: string;
    perEmail: string;
    roi: string;
    revenue: string;
    revenueDetail: string;
    marketingBudget: string;
  };
  comparison: {
    spend: ColumnTrio;
    budgetShare: ColumnTrio;
    arrShare: ColumnTrio;
    peopleShare: ColumnTrio;
    perContact: ColumnTrio;
    perEmail: ColumnTrio;
    roi: ColumnTrio;
    freed: ColumnTrio;
    year1: ColumnTrio;
    year1Label: string;
    footnote: string;
  };
  bars: {
    a: number;
    b: number;
    c: number;
    aValue: string;
    bValue: string;
    cValue: string;
    note: string;
  };
  rubric: { budget: RubricStatus; arr: RubricStatus; contact: RubricStatus };
  flags: Flag[];
  meaning: { title: string; paragraphs: string[]; steps: string[]; notes: string[] };
};

const MONEY_FIELDS: readonly FieldKey[] = [
  "esp",
  "addons",
  "agency",
  "sal",
  "lean",
  "frac",
  "migrate",
];

export function formatInputNumber(n: number): string {
  if (!Number.isFinite(n)) return "";
  if (Number.isInteger(n)) return n.toLocaleString("en-US");
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

export function usd(n: number): string {
  if (!Number.isFinite(n)) return "—";
  const rounded = Math.round(n);
  const abs = Math.abs(rounded).toLocaleString("en-US");
  return rounded < 0 ? `−$${abs}` : `$${abs}`;
}

export function usd2(n: number): string {
  if (!Number.isFinite(n)) return "—";
  const abs = Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return n < 0 ? `−$${abs}` : `$${abs}`;
}

export function pct(n: number): string {
  if (!Number.isFinite(n)) return "—";
  return `${(n * 100).toFixed(1).replace("-", "−")}%`;
}

export function pts(deltaRatio: number): string {
  if (!Number.isFinite(deltaRatio)) return "—";
  const value = deltaRatio * 100;
  const abs = Math.abs(value).toFixed(1);
  if (value > 0) return `+${abs} pts`;
  if (value < 0) return `−${abs} pts`;
  return `${abs} pts`;
}

export function mult(n: number): string {
  if (!Number.isFinite(n)) return "Not measured";
  return `${n.toFixed(1)}×`;
}

export function signedMult(n: number): string {
  if (!Number.isFinite(n)) return "—";
  const abs = Math.abs(n).toFixed(1);
  if (n > 0) return `+${abs}×`;
  if (n < 0) return `−${abs}×`;
  return `${abs}×`;
}

export function trimNumber(n: number): string {
  if (!Number.isFinite(n)) return "—";
  return n.toFixed(2).replace(/\.?0+$/, "");
}

export function parseLoose(
  raw: string,
): { kind: "blank" } | { kind: "invalid" } | { kind: "ok"; value: number } {
  const cleaned = raw.replace(/[$,%\s]/g, "");
  if (cleaned === "") return { kind: "blank" };
  const value = parseFloat(cleaned);
  if (!Number.isFinite(value)) return { kind: "invalid" };
  return { kind: "ok", value };
}

export function gradeFor(roiA: number): GradeBand {
  if (!Number.isFinite(roiA)) {
    return { grade: "—", min: Number.NaN, label: "Not graded", tone: "neutral" };
  }
  for (const band of GRADES) {
    if (roiA >= band.min) return band;
  }
  return GRADES[GRADES.length - 1];
}

export function meaningTitle(grade: string): string {
  switch (grade) {
    case "A+":
    case "A":
      return "Your email investment is efficient.";
    case "B":
      return "Your email investment is on target.";
    case "C":
      return "Your email investment is below target.";
    case "D":
      return "Email return is well below target.";
    case "F":
      return "Email is costing more than it returns.";
    default:
      return "Not graded";
  }
}

function moneyError(raw: string, fallback: number): { value: number } | { error: string } {
  const parsed = parseLoose(raw);
  if (parsed.kind === "blank") return { value: fallback };
  if (parsed.kind === "invalid") return { error: "Enter a number." };
  if (parsed.value < 0) return { error: "Enter zero or a positive amount." };
  return { value: parsed.value };
}

export function collectInputs(
  raw: Record<FieldKey, string>,
  useOwnRev: boolean,
): { ok: true; values: CalculatorInputs } | { ok: false; errors: Partial<Record<FieldKey, string>> } {
  const errors: Partial<Record<FieldKey, string>> = {};
  const values: Partial<CalculatorInputs> = { useOwnRev };

  const arrParsed = parseLoose(raw.arr);
  if (arrParsed.kind === "blank") errors.arr = "Enter your ARR to calculate.";
  else if (arrParsed.kind === "invalid") errors.arr = "Enter a number.";
  else if (arrParsed.value <= 0) errors.arr = "ARR has to be above zero.";
  else if (arrParsed.value > ARR_INPUT_MAX) errors.arr = "ARR has to be 1,000,000,000 or less.";
  else values.arr = arrParsed.value;

  const mktParsed = parseLoose(raw.mktPct);
  if (mktParsed.kind === "blank") values.mktPct = DEFAULTS.mktPct;
  else if (mktParsed.kind === "invalid") errors.mktPct = "Enter a number.";
  else if (mktParsed.value < 0.1 || mktParsed.value > 100) {
    errors.mktPct = "Enter a percent from 0.1 to 100.";
  } else values.mktPct = mktParsed.value;

  const contactsParsed = parseLoose(raw.contacts);
  if (contactsParsed.kind === "blank") values.contacts = DEFAULTS.contacts;
  else if (contactsParsed.kind === "invalid") errors.contacts = "Enter a number.";
  else if (contactsParsed.value < 1 || !Number.isInteger(contactsParsed.value)) {
    errors.contacts = "Enter a whole number of contacts, at least 1.";
  } else values.contacts = contactsParsed.value;

  const emailsParsed = parseLoose(raw.emails);
  if (emailsParsed.kind === "blank") values.emails = DEFAULTS.emails;
  else if (emailsParsed.kind === "invalid") errors.emails = "Enter a number.";
  else if (emailsParsed.value < 0) errors.emails = "Enter zero or more.";
  else values.emails = emailsParsed.value;

  if (useOwnRev) {
    const revParsed = parseLoose(raw.revPct);
    if (revParsed.kind === "blank") values.revPct = BENCH_REV_PCT;
    else if (revParsed.kind === "invalid") errors.revPct = "Enter a number.";
    else if (revParsed.value < 0 || revParsed.value > 100) {
      errors.revPct = "Enter a percent from 0 to 100.";
    } else values.revPct = revParsed.value;
  } else {
    values.revPct = BENCH_REV_PCT;
  }

  const burdenParsed = parseLoose(raw.burden);
  if (burdenParsed.kind === "blank") values.burden = DEFAULTS.burden;
  else if (burdenParsed.kind === "invalid") errors.burden = "Enter a number.";
  else if (burdenParsed.value < 0 || burdenParsed.value > 100) {
    errors.burden = "Enter a percent from 0 to 100.";
  } else values.burden = burdenParsed.value;

  for (const key of MONEY_FIELDS) {
    const result = moneyError(raw[key], DEFAULTS[key]);
    if ("error" in result) errors[key] = result.error;
    else values[key] = result.value;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, values: values as CalculatorInputs };
}

export function compute(inputs: CalculatorInputs): Computed {
  const revPct = inputs.useOwnRev ? inputs.revPct : BENCH_REV_PCT;
  const mkt = (inputs.arr * inputs.mktPct) / 100;
  const rev = (inputs.arr * revPct) / 100;
  const labor = inputs.sal * (1 + inputs.burden / 100);
  const tools = inputs.esp + inputs.addons;
  const leanUsed = CAP_LEAN_AT_CURRENT_PLATFORM
    ? Math.min(inputs.lean, inputs.esp)
    : inputs.lean;
  const A = tools + labor + inputs.agency;
  const B = leanUsed + inputs.addons + labor + inputs.agency;
  const C = leanUsed + inputs.addons + inputs.frac * 12;
  const contacts = Math.max(inputs.contacts, 1);
  const emailsYr = Math.max(inputs.emails * 12, 1);

  return {
    inputs,
    mkt,
    revPct,
    rev,
    labor,
    tools,
    leanUsed,
    A,
    B,
    C,
    shareA: A / mkt,
    shareC: C / mkt,
    arrShareA: A / inputs.arr,
    arrShareC: C / inputs.arr,
    peopleA: A > 0 ? (labor + inputs.agency) / A : Number.NaN,
    peopleC: C > 0 ? (inputs.frac * 12) / C : Number.NaN,
    perContactA: tools / contacts,
    perContactC: (leanUsed + inputs.addons) / contacts,
    emailsYr,
    perEmailA: A / emailsYr,
    perEmailC: C / emailsYr,
    roiA: rev > 0 && A > 0 ? rev / A : Number.NaN,
    roiC: rev > 0 && C > 0 ? rev / C : Number.NaN,
    freed: A - C,
    year1Net: A - C - inputs.migrate,
  };
}

function rubricStatus(value: number, greenBelow: number, redAbove: number): RubricStatus {
  if (value > redAbove) return "Red";
  if (value >= greenBelow) return "Review";
  return "Green";
}

function spendDiff(current: number, next: number): string {
  const delta = next - current;
  if (!(current > 0)) return usd(delta);
  return `${usd(delta)} (${pct(delta / current)})`;
}

function barNote(a: number, b: number): string {
  const delta = a - b;
  if (delta > 0) return `B frees ${usd(delta)} a year.`;
  if (delta < 0) return `B costs ${usd(Math.abs(delta))} more a year.`;
  return "B does not change the yearly spend.";
}

function barWidth(value: number, max: number): number {
  if (!(max > 0) || !(value > 0)) return 0;
  return (value / max) * 100;
}

export function buildReport(inputs: CalculatorInputs): Report {
  const c = compute(inputs);
  const grade = gradeFor(c.roiA);
  const graded = grade.grade !== "—";
  const underinvested =
    graded &&
    (grade.grade === "A+" || grade.grade === "A") &&
    inputs.emails < UNDERINVESTMENT_EMAILS_PER_MONTH;

  const summary: TextPart[] = graded
    ? [
        { text: "Email returns " },
        { text: mult(c.roiA), strong: true },
        { text: " for every $1 of fully loaded email spend. The target for small B2B SaaS is " },
        { text: "2× to 3×", strong: true },
        { text: "." },
      ]
    : [
        {
          text:
            !(c.A > 0) && c.rev === 0
              ? "Enter your email costs to see a return. Without a return figure there is no return verdict."
              : !(c.A > 0)
                ? "Enter your email costs to see a return."
                : "Without a return figure there is no return verdict.",
        },
      ];

  const source = inputs.useOwnRev ? "your entered" : `the ${BENCH_REV_PCT}% benchmark`;
  const basis = `Based on ${source} email-influenced revenue of ${usd(c.rev)} a year.`;

  const outsideBench = inputs.arr < ARR_BENCHMARK_MIN || inputs.arr > ARR_BENCHMARK_MAX;

  const flags: Flag[] = [];
  if (c.shareA > FLAG_THRESHOLDS.budgetShare) {
    flags.push({
      code: 1,
      tone: "warning",
      title: "Email is over a quarter of the marketing budget.",
      detail:
        "Check it against measured pipeline, expansion and saved churn before calling it overspend.",
    });
  }
  if (inputs.esp / Math.max(inputs.contacts, 1) > FLAG_THRESHOLDS.platformCostPerContact) {
    flags.push({
      code: 2,
      tone: "warning",
      title: "Platform cost is above $0.75 per marketing contact per year.",
      detail:
        "Lean tools price at roughly $0.05 to $0.15 per contact per year at this size. Check which paid features are actually in use.",
    });
  }
  if (c.A > 0 && c.labor / c.A > FLAG_THRESHOLDS.laborShareOfTco) {
    flags.push({
      code: 3,
      tone: "warning",
      title: "Team time is over 70% of what email costs.",
      detail: "Headcount is the main cost lever here.",
    });
  }
  if (c.perEmailA > FLAG_THRESHOLDS.loadedCostPerEmail) {
    flags.push({
      code: 4,
      tone: "warning",
      title: "Over $1,500 fully loaded per email shipped.",
      detail: "Compare what the team's time costs with how many emails and nurtures ship.",
    });
  }
  if (c.rev === 0) {
    flags.push({
      code: 5,
      tone: "warning",
      title: "Email-influenced revenue is set to zero.",
      detail: "Without a return figure there is no return verdict.",
    });
  }
  if (!flags.some((flag) => flag.code >= 1 && flag.code <= 5)) {
    flags.push({
      code: 7,
      tone: "ok",
      title: "No warning signs on these inputs.",
      detail: "Spend looks proportionate for these numbers.",
    });
  }
  if (!inputs.useOwnRev) {
    flags.push({
      code: 6,
      tone: "info",
      title: "Return uses the 2.6% benchmark estimate.",
      detail:
        "This is an attributed share of revenue. Your own attribution or a holdout test would confirm it.",
    });
  }
  flags.sort((a, b) => a.code - b.code);

  const meaning = buildMeaning(c, grade.grade, underinvested);

  const maxBar = Math.max(c.A, c.B, c.C, 0);
  const dash = "—";

  return {
    grade,
    summary,
    basis,
    underinvestment: underinvested ? UNDERINVESTMENT_NOTE : null,
    arrNote: outsideBench ? ARR_BENCHMARK_NOTE : null,
    metrics: {
      spend: usd(c.A),
      spendDetail: `${usd(c.tools)} tools · ${usd(c.labor)} internal team · ${usd(c.inputs.agency)} agency/fractional`,
      budgetShare: pct(c.shareA),
      arrShare: pct(c.arrShareA),
      peopleShare: pct(c.peopleA),
      perContact: usd2(c.perContactA),
      perEmail: usd(c.perEmailA),
      roi: mult(c.roiA),
      revenue: usd(c.rev),
      revenueDetail: `${usd(inputs.arr)} × ${trimNumber(c.revPct)}%`,
      marketingBudget: usd(c.mkt),
    },
    comparison: {
      spend: { current: usd(c.A), lean: usd(c.C), diff: spendDiff(c.A, c.C) },
      budgetShare: { current: pct(c.shareA), lean: pct(c.shareC), diff: pts(c.shareC - c.shareA) },
      arrShare: { current: pct(c.arrShareA), lean: pct(c.arrShareC), diff: pts(c.arrShareC - c.arrShareA) },
      peopleShare: {
        current: pct(c.peopleA),
        lean: pct(c.peopleC),
        diff: pts(c.peopleC - c.peopleA),
      },
      perContact: {
        current: usd2(c.perContactA),
        lean: usd2(c.perContactC),
        diff: usd2(c.perContactC - c.perContactA),
      },
      perEmail: {
        current: usd(c.perEmailA),
        lean: usd(c.perEmailC),
        diff: usd(c.perEmailC - c.perEmailA),
      },
      roi: {
        current: mult(c.roiA),
        lean: mult(c.roiC),
        diff: signedMult(c.roiC - c.roiA),
      },
      freed: { current: dash, lean: usd(c.freed), diff: usd(c.freed) },
      year1: { current: dash, lean: usd(c.year1Net), diff: usd(c.year1Net) },
      year1Label: `Year 1 net after ${usd(inputs.migrate)} migration`,
      footnote: `Difference is the new lean column minus the current column. The new lean state pairs a leaner email tool with a fractional lifecycle partner at ${usd(inputs.frac)} a month, which takes the place of internal email labor and any current agency or fractional spend. The return uses the same email-influenced revenue in both columns, so it assumes output stays the same.`,
    },
    bars: {
      a: barWidth(c.A, maxBar),
      b: barWidth(c.B, maxBar),
      c: barWidth(c.C, maxBar),
      aValue: usd(c.A),
      bValue: usd(c.B),
      cValue: usd(c.C),
      note: barNote(c.A, c.B),
    },
    rubric: {
      budget: rubricStatus(
        c.shareA,
        RUBRIC_THRESHOLDS.budgetGreenBelow,
        RUBRIC_THRESHOLDS.budgetRedAbove,
      ),
      arr: rubricStatus(c.arrShareA, RUBRIC_THRESHOLDS.arrGreenBelow, RUBRIC_THRESHOLDS.arrRedAbove),
      contact: rubricStatus(
        c.perContactA,
        RUBRIC_THRESHOLDS.contactGreenBelow,
        RUBRIC_THRESHOLDS.contactRedAbove,
      ),
    },
    flags,
    meaning,
  };
}

function buildMeaning(c: Computed, grade: string, underinvested: boolean): Report["meaning"] {
  const roiText = mult(c.roiA);
  const roiCText = mult(c.roiC);
  const notes: string[] = [];

  if (grade !== "—") {
    if (c.freed > 0) {
      notes.push(
        `The lean setup would free about ${usd(c.freed)} a year (${usd(c.year1Net)} in Year 1 after migration). That is budget you could put toward higher-return channels.`,
      );
    } else {
      notes.push(
        `For your numbers, the lean setup costs about the same or more (${usd(c.C)} vs ${usd(c.A)} a year). The case for a change here is senior output and experience, with cost savings where team time on email is heavy.`,
      );
      if (c.A - c.B > 0) {
        notes.push(`Leaner tooling alone would free about ${usd(c.A - c.B)} a year.`);
      }
    }
  }

  if (grade === "A+" || grade === "A") {
    return {
      title: meaningTitle(grade),
      paragraphs: [
        `Email returns ${roiText} for every $1 you spend on it, fully loaded. That's above the 2× to 3× target for small B2B SaaS.`,
        ...(underinvested ? [UNDERINVESTMENT_NOTE] : []),
      ],
      steps: [
        "Keep the setup that got you here, and write down who owns email and what it ships each month.",
        "Check whether output is keeping up. If fewer emails ship than your team could support, there may be more lifecycle revenue available.",
        "Put any spare budget into the lifecycle moments closest to revenue: onboarding, activation, upgrades and retention.",
      ],
      notes,
    };
  }

  if (grade === "B") {
    return {
      title: meaningTitle(grade),
      paragraphs: [
        `Email returns ${roiText} for every $1 of fully loaded spend, inside the 2× to 3× target range.`,
      ],
      steps: [
        "Watch platform costs at renewal, especially contact tiers and features you don't use.",
        "Compare your own attributed revenue with the 2.6% benchmark if you track it.",
        "Look at where email supports pipeline and retention, and report that alongside cost.",
      ],
      notes,
    };
  }

  if (grade === "C") {
    return {
      title: meaningTitle(grade),
      paragraphs: [
        `Email returns ${roiText} for every $1 of fully loaded spend, a little under the 2× to 3× target. In the lean setup, the return would be ${roiCText}.`,
      ],
      steps: [
        "Review your platform tier and add-ons before the next renewal.",
        "Look at how much team time goes to email across roles, and what it ships.",
        "Talk through the numbers with someone who runs lifecycle programs.",
      ],
      notes,
    };
  }

  if (grade === "D" || grade === "F") {
    return {
      title: meaningTitle(grade),
      paragraphs: [
        `Email returns ${roiText} for every $1 of fully loaded spend. Below 1.5× usually points to an expensive platform tier, heavy team time on email, or both.`,
      ],
      steps: [
        "Find the biggest cost line in the breakdown above: tools, team time or outside help.",
        "Check which paid platform features are actually used each month.",
        "Before you backfill or hire for email, compare the fully loaded cost with a fractional option.",
      ],
      notes,
    };
  }

  const paragraphs: string[] = [];
  const steps: string[] = [];
  if (!(c.A > 0)) {
    paragraphs.push("Enter your email costs to see a return.");
    steps.push("Enter the platform, other tools, team time, or outside help you pay for today.");
    steps.push("Calculate again once the fully loaded spend is above zero.");
  }
  if (c.rev === 0) {
    paragraphs.push("Without a return figure there is no return verdict.");
    steps.push("Use the 2.6% benchmark, or enter an email-influenced revenue percent above zero.");
    if (c.A > 0) steps.push("Calculate again.");
  }

  return { title: "Not graded", paragraphs, steps, notes };
}

export function exampleIntro(arr: number): string {
  const millions = arr / 1_000_000;
  const label = Number.isInteger(millions) ? `$${millions} million` : usd(arr);
  return `The fields are filled with an example ${label} ARR company. Replace them with your own.`;
}
