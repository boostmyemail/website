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

/** Warning signs shown as extra health checks only when crossed. */
export const FLAG_THRESHOLDS = {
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

export type CheckStatus = "Green" | "Review" | "Red";

/** One row of the health checks: a benchmark band, or a warning sign. */
export type Check = {
  id: "budget" | "arr" | "contact" | "team" | "perEmail";
  label: string;
  value: string;
  status: CheckStatus;
  band: string;
  detail: string;
};

export type CostPart = {
  key: "tools" | "team" | "outside";
  label: string;
  value: string;
  /** Share of fully loaded spend, 0 to 1. */
  share: number;
};

export type LeanRow = { label: string; current: string; lean: string };

export type Report = {
  grade: GradeBand;
  summary: TextPart[];
  basis: string;
  underinvestment: string | null;
  arrNote: string | null;
  headline: { revenue: string; spend: string; roi: string };
  breakdown: CostPart[];
  checks: Check[];
  lean: {
    title: string;
    subtitle: string | null;
    rows: LeanRow[];
    toolingNote: string | null;
    footnote: string;
  };
  nextSteps: { intro: string | null; steps: string[] };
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

export function mult(n: number): string {
  if (!Number.isFinite(n)) return "Not measured";
  return `${n.toFixed(1)}×`;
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

function rubricStatus(value: number, greenBelow: number, redAbove: number): CheckStatus {
  if (value > redAbove) return "Red";
  if (value >= greenBelow) return "Review";
  return "Green";
}

const WITHIN_BENCHMARK = "Within the benchmark.";

function buildChecks(c: Computed): Check[] {
  const T = RUBRIC_THRESHOLDS;
  const budget = rubricStatus(c.shareA, T.budgetGreenBelow, T.budgetRedAbove);
  const arr = rubricStatus(c.arrShareA, T.arrGreenBelow, T.arrRedAbove);
  const contact = rubricStatus(c.perContactA, T.contactGreenBelow, T.contactRedAbove);

  const checks: Check[] = [
    {
      id: "budget",
      label: "Share of marketing budget",
      value: pct(c.shareA),
      status: budget,
      band: "Green under 15% · Red over 25%",
      detail:
        budget === "Green"
          ? WITHIN_BENCHMARK
          : "Check it against measured pipeline, expansion and saved churn before calling it overspend.",
    },
    {
      id: "arr",
      label: "Share of ARR",
      value: pct(c.arrShareA),
      status: arr,
      band: "Green under 1.5% · Red over 3%",
      detail:
        arr === "Green"
          ? WITHIN_BENCHMARK
          : "High for a company this size. Weigh it against the return in your grade.",
    },
    {
      id: "contact",
      label: "Tool cost per contact / yr",
      value: usd2(c.perContactA),
      status: contact,
      band: "Green under $0.25 · Red over $0.75",
      detail:
        contact === "Green"
          ? WITHIN_BENCHMARK
          : "Lean tools price at roughly $0.05 to $0.15 per contact per year at this size. Check which paid features are actually in use.",
    },
  ];

  const teamShare = c.A > 0 ? c.labor / c.A : Number.NaN;
  if (teamShare > FLAG_THRESHOLDS.laborShareOfTco) {
    checks.push({
      id: "team",
      label: "Team time share of email cost",
      value: pct(teamShare),
      status: "Red",
      band: "Flag over 70%",
      detail: "Headcount is the main cost lever here.",
    });
  }
  if (c.perEmailA > FLAG_THRESHOLDS.loadedCostPerEmail) {
    checks.push({
      id: "perEmail",
      label: "Loaded cost per email shipped",
      value: usd(c.perEmailA),
      status: "Red",
      band: "Flag over $1,500",
      detail: "Compare what the team's time costs with how many emails and nurtures ship.",
    });
  }
  return checks;
}

function buildLean(c: Computed): Report["lean"] {
  const inputs = c.inputs;
  const frees = c.freed > 0;
  const toolingSaves = c.A - c.B;
  return {
    title: frees
      ? `A lean setup would free about ${usd(c.freed)} a year.`
      : `For your numbers, a lean setup costs about the same or more: ${usd(c.C)} vs ${usd(c.A)} a year.`,
    subtitle: frees
      ? `${usd(c.year1Net)} in Year 1, after a one-time ${usd(inputs.migrate)} migration.`
      : "The case for a change here is senior output and experience. Savings come where team time on email is heavy.",
    rows: [
      { label: "Fully loaded spend / yr", current: usd(c.A), lean: usd(c.C) },
      { label: "Share of marketing budget", current: pct(c.shareA), lean: pct(c.shareC) },
      { label: "Return per $1", current: mult(c.roiA), lean: mult(c.roiC) },
      { label: "Cost per email shipped", current: usd(c.perEmailA), lean: usd(c.perEmailC) },
    ],
    toolingNote:
      toolingSaves > 0
        ? `Switching to a leaner tool alone, with no other change, would free about ${usd(toolingSaves)} a year.`
        : null,
    footnote: `The lean setup pairs a leaner email tool with a fractional lifecycle partner at ${usd(inputs.frac)} a month, in place of internal email labor and any current outside help. Return uses the same revenue in both columns, so it assumes output stays the same.`,
  };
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

  const basis = inputs.useOwnRev
    ? `Revenue uses your entered ${trimNumber(c.revPct)}% of ARR.`
    : `Revenue uses the ${BENCH_REV_PCT}% of ARR benchmark. Your own attribution or a holdout test would confirm it.`;

  const outsideBench = inputs.arr < ARR_BENCHMARK_MIN || inputs.arr > ARR_BENCHMARK_MAX;
  const share = (n: number) => (c.A > 0 ? n / c.A : 0);

  return {
    grade,
    summary,
    basis,
    underinvestment: underinvested ? UNDERINVESTMENT_NOTE : null,
    arrNote: outsideBench ? ARR_BENCHMARK_NOTE : null,
    headline: { revenue: usd(c.rev), spend: usd(c.A), roi: mult(c.roiA) },
    breakdown: [
      { key: "tools", label: "Tools", value: usd(c.tools), share: share(c.tools) },
      { key: "team", label: "Internal team", value: usd(c.labor), share: share(c.labor) },
      { key: "outside", label: "Outside help", value: usd(inputs.agency), share: share(inputs.agency) },
    ],
    checks: buildChecks(c),
    lean: buildLean(c),
    nextSteps: buildNextSteps(c, grade.grade),
  };
}

function buildNextSteps(c: Computed, grade: string): Report["nextSteps"] {
  if (grade === "A+" || grade === "A") {
    return {
      intro: null,
      steps: [
        "Keep the setup that got you here, and write down who owns email and what it ships each month.",
        "Check whether output is keeping up. If fewer emails ship than your team could support, there may be more lifecycle revenue available.",
        "Put any spare budget into the lifecycle moments closest to revenue: onboarding, activation, upgrades and retention.",
      ],
    };
  }

  if (grade === "B") {
    return {
      intro: null,
      steps: [
        "Watch platform costs at renewal, especially contact tiers and features you don't use.",
        `Compare your own attributed revenue with the ${BENCH_REV_PCT}% benchmark if you track it.`,
        "Look at where email supports pipeline and retention, and report that alongside cost.",
      ],
    };
  }

  if (grade === "C") {
    return {
      intro: null,
      steps: [
        "Review your platform tier and add-ons before the next renewal.",
        "Look at how much team time goes to email across roles, and what it ships.",
        "Talk through the numbers with someone who runs lifecycle programs.",
      ],
    };
  }

  if (grade === "D" || grade === "F") {
    return {
      intro:
        "A return below 1.5× usually points to an expensive platform tier, heavy team time on email, or both.",
      steps: [
        "Find the biggest line in where the money goes: tools, team time or outside help.",
        "Check which paid platform features are actually used each month.",
        "Before you backfill or hire for email, compare the fully loaded cost with a fractional option.",
      ],
    };
  }

  const steps: string[] = [];
  if (!(c.A > 0)) {
    steps.push("Enter the platform, other tools, team time, or outside help you pay for today.");
    steps.push("Calculate again once the fully loaded spend is above zero.");
  }
  if (c.rev === 0) {
    steps.push(`Use the ${BENCH_REV_PCT}% benchmark, or enter an email-influenced revenue percent above zero.`);
    if (c.A > 0) steps.push("Calculate again.");
  }
  return { intro: null, steps };
}

export function exampleIntro(arr: number): string {
  const millions = arr / 1_000_000;
  const label = Number.isInteger(millions) ? `$${millions} million` : usd(arr);
  return `The fields are filled with an example ${label} ARR company. Replace them with your own. A blank field uses the example value.`;
}
