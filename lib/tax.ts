// Australia Income Tax 2026-27
// Source: ATO — effective 1 July 2026
// Last verified: July 2026 | ato.gov.au

export interface TaxResult {
  grossIncome: number;
  taxableIncome: number;
  incomeTax: number;
  lito: number;
  netIncomeTax: number;
  medicareLevy: number;
  medicareLevySurcharge: number;
  hecsRepayment: number;
  superEmployer: number;
  totalDeductions: number;
  netIncome: number;
  effectiveRate: number;
  marginalRate: number;
}

export type Period = 'annual' | 'monthly' | 'fortnightly' | 'weekly' | 'daily' | 'hourly';
export type ResidencyType = 'resident' | 'non-resident' | 'working-holiday';

export const PERIOD_DIVISORS: Record<Period, number> = {
  annual:      1,
  monthly:     12,
  fortnightly: 26,
  weekly:      52,
  daily:       260,   // 52 weeks × 5 days
  hourly:      1_976, // 52 weeks × 38 hours (standard AU full-time)
};

export const PERIOD_LABELS: Record<Period, string> = {
  annual:      'per year',
  monthly:     'per month',
  fortnightly: 'per fortnight',
  weekly:      'per week',
  daily:       'per day',
  hourly:      'per hour',
};

// ─── RESIDENT INCOME TAX (before offsets) ─────────────────────────────────────
// Source: ATO tax rates 2026-27 | ato.gov.au/tax-rates-and-codes
/** @param firstRate rate on $18,201–$45,000: 15% in 2026-27 (16% in 2025-26, 14% from 1 July 2027). */
export function calcResidentIncomeTax(income: number, firstRate = 0.15): number {
  if (income <= 18_200)  return 0;
  if (income <= 45_000)  return (income - 18_200) * firstRate;
  const first = 26_800 * firstRate; // $4,020 at 15%
  if (income <= 135_000) return first + (income - 45_000) * 0.30;
  if (income <= 190_000) return first + 27_000 + (income - 135_000) * 0.37;
  return first + 47_350 + (income - 190_000) * 0.45;
}

// ─── NON-RESIDENT INCOME TAX ──────────────────────────────────────────────────
// Source: ATO non-resident tax rates 2026-27
export function calcNonResidentIncomeTax(income: number): number {
  if (income <= 135_000) return income * 0.30;
  if (income <= 190_000) return 40_500 + (income - 135_000) * 0.37;
  return 60_850 + (income - 190_000) * 0.45;
}

// ─── WORKING HOLIDAY MAKER INCOME TAX ────────────────────────────────────────
// Source: ATO Schedule 15 – Tax table for working holiday makers
// Applies to visa subclass 417 (Working Holiday) and 462 (Work and Holiday)
// No tax-free threshold. No LITO. No Medicare Levy (in most cases).
// The $45,001–$135,000 rate has been 30% since 2024-25 (down from 32.5%); Schedule 15 for 2026-27 keeps the same rates.
export function calcWHMIncomeTax(income: number): number {
  if (income <= 45_000)  return income * 0.15;
  if (income <= 135_000) return 6_750 + (income - 45_000) * 0.30;
  if (income <= 190_000) return 33_750 + (income - 135_000) * 0.37;
  return 54_100 + (income - 190_000) * 0.45;
}

// ─── COMBINED INCOME TAX DISPATCHER ──────────────────────────────────────────
export function calcIncomeTax(income: number, residency: ResidencyType): number {
  switch (residency) {
    case 'non-resident':    return calcNonResidentIncomeTax(income);
    case 'working-holiday': return calcWHMIncomeTax(income);
    default:                return calcResidentIncomeTax(income);
  }
}

// ─── LOW INCOME TAX OFFSET (LITO) ─────────────────────────────────────────────
// Source: ATO LITO 2026-27 — residents only
// Max $700 at income ≤ $37,500; phases out to nil at $66,667
export function calcLITO(income: number, residency: ResidencyType): number {
  if (residency !== 'resident') return 0;
  if (income <= 37_500) return 700;
  if (income <= 45_000) return 700 - (income - 37_500) * 0.05;
  if (income <= 66_667) return 325 - (income - 45_000) * 0.015;
  return 0;
}

// ─── MEDICARE LEVY ─────────────────────────────────────────────────────────────
// Source: ATO, Medicare levy reduction for low income earners (updated 30 June 2026, checked 14 Dec 2026).
// Residents only. WHMs are generally NOT entitled to Medicare.
// Shade-in: $28,011 → $35,013 for a single person. These are the ATO's 2025-26 thresholds, the latest
// published; we use them as the 2026-27 estimate until the ATO publishes 2026-27 figures.
export function calcMedicareLevy(income: number, residency: ResidencyType): number {
  if (residency !== 'resident') return 0;
  if (income <= 28_011) return 0;
  if (income <= 35_013) return (income - 28_011) * 0.10;
  return income * 0.02;
}

// ─── LOW INCOME SUPER TAX OFFSET (LISTO) ──────────────────────────────────────
// Source: ATO, What is the low income super tax offset? (15% of concessional contributions,
// max $500, min $10, ATI $37,000 or less, no temporary visa during the year except NZ citizens) and
// ATO, Low Income Superannuation Tax Offset (LISTO) (updated 17 March 2026, "now law"): from
// 1 July 2027 the threshold is $45,000 and the maximum $810. No phase-out above the threshold.
// Checked 14 Dec 2026.
export const LISTO_SETTINGS = {
  '2026-27': { threshold: 37_000, max: 500 },
  '2027-28': { threshold: 45_000, max: 810 },
} as const;
export type ListoYear = keyof typeof LISTO_SETTINGS;

/**
 * LISTO paid into super for a year.
 * @param adjustedTaxableIncome ATI: taxable income plus reportable employer super (salary sacrifice),
 *   reportable fringe benefits, net investment losses and other add-backs.
 * @param concessionalContributions before-tax contributions (super guarantee plus salary sacrifice).
 */
export function calcLISTO(adjustedTaxableIncome: number, concessionalContributions: number, year: ListoYear = '2026-27'): number {
  const { threshold, max } = LISTO_SETTINGS[year];
  if (adjustedTaxableIncome > threshold || concessionalContributions <= 0) return 0;
  const amount = Math.round(concessionalContributions * 0.15 * 100) / 100;
  return Math.min(max, Math.max(10, amount));
}

// ─── DEPARTING AUSTRALIA SUPERANNUATION PAYMENT (DASP) ────────────────────────
// Source: ATO, Payments from super, Table 14 (updated 16 September 2026) and ATO, Departing Australia
// superannuation payment (updated 21 April 2026). Checked 28 December 2026.
// The untaxed rate applies up to the untaxed plan cap ($1,935,000 in 2026-27); above it is not modelled.
export const DASP_RATES = {
  ordinary: { taxed: 0.35, untaxed: 0.45 },
  whm: { taxed: 0.65, untaxed: 0.65 },
} as const;

export interface DaspInput {
  taxFree: number;
  taxed: number;
  untaxed: number;
  /** This fund holds any contributions made while on a 417 or 462 visa. */
  whm: boolean;
}

/** Tax withheld from a DASP paid by one fund. */
export function calcDasp({ taxFree, taxed, untaxed, whm }: DaspInput): { payment: number; tax: number; net: number } {
  const [free, a, b] = [taxFree, taxed, untaxed].map(n => Math.max(0, n || 0));
  const rates = whm ? DASP_RATES.whm : DASP_RATES.ordinary;
  const payment = free + a + b;
  const tax = Math.round((a * rates.taxed + b * rates.untaxed) * 100) / 100;
  return { payment, tax, net: payment - tax };
}

/** Contributions tax taken inside the fund on before-tax contributions (ATO, updated 15 January 2026). */
export const SUPER_CONTRIBUTIONS_TAX = 0.15;

/** Rough super balance from wages: 12% super guarantee less 15% contributions tax; no fees, insurance or earnings. */
export function superFromWages(wages: number): { contributions: number; balance: number } {
  const contributions = Math.max(0, wages || 0) * 0.12;
  return { contributions, balance: contributions * (1 - SUPER_CONTRIBUTIONS_TAX) };
}

// ─── EMPLOYMENT TERMINATION PAYMENTS (ETP) AND GENUINE REDUNDANCY, 2026-27 ─────
// Source: ATO Schedule 11 (payments from 1 July 2026, updated 17 June 2026) and
// ATO Key super rates and thresholds: employment termination payments (updated 17 April 2026).
// Checked 14 Dec 2026.
export const GENUINE_REDUNDANCY_BASE_2026_27 = 13_598;
export const GENUINE_REDUNDANCY_PER_YEAR_2026_27 = 6_801;
export const ETP_CAP_2026_27 = 270_000;
export const ETP_WHOLE_OF_INCOME_CAP = 180_000; // not indexed

/** Tax-free limit of a genuine redundancy or early retirement scheme payment (2026-27). */
export function genuineRedundancyTaxFreeLimit(completedYears: number): number {
  return GENUINE_REDUNDANCY_BASE_2026_27 + GENUINE_REDUNDANCY_PER_YEAR_2026_27 * Math.max(0, Math.floor(completedYears));
}

/**
 * Splits a genuine redundancy payment (severance, payment in lieu of notice, gratuity; not unused
 * leave or wages owed) into its tax-free part and the excess, which is a (excluded) ETP.
 */
export function splitGenuineRedundancy(payment: number, completedYears: number): { taxFree: number; etp: number } {
  const taxFree = Math.min(payment, genuineRedundancyTaxFreeLimit(completedYears));
  return { taxFree, etp: payment - taxFree };
}

/**
 * Tax on the taxable component of a life benefit ETP (Schedule 11 rates, which include Medicare levy):
 * 32% under preservation age or 17% at or over it, up to the cap; 47% above it.
 * Excluded ETPs (e.g. genuine redundancy excess) use the ETP cap. Non-excluded ETPs (e.g. golden
 * handshake, non-genuine redundancy) use the smaller of the ETP cap and the whole-of-income cap
 * reduced by other taxable income for the year.
 */
export function calcEtpTax(
  taxable: number,
  opts: { reachedPreservationAge: boolean; excluded: boolean; otherTaxableIncome?: number },
): number {
  const woi = Math.max(0, ETP_WHOLE_OF_INCOME_CAP - (opts.otherTaxableIncome ?? 0));
  const cap = opts.excluded ? ETP_CAP_2026_27 : Math.min(ETP_CAP_2026_27, woi);
  const rate = opts.reachedPreservationAge ? 0.17 : 0.32;
  const below = Math.min(taxable, cap);
  return below * rate + Math.max(0, taxable - cap) * 0.47;
}

// ─── MEDICARE LEVY SURCHARGE ──────────────────────────────────────────────────
// Source: ATO, Medicare levy surcharge income, thresholds and rates (updated 22 June 2026) and ATO, M2 Medicare
// levy surcharge 2026 (updated 30 May 2026). Checked 28 December 2026.
// Two different amounts: income for MLS purposes (which adds reportable super contributions) picks the tier,
// but the rate is only charged on taxable income plus reportable fringe benefits.
/**
 * @param income     Income for MLS purposes: decides the tier.
 * @param chargedOn  Taxable income plus reportable fringe benefits: what the rate is charged on. Defaults to
 *                   `income`, which is right when there are no reportable super contributions.
 */
export function calcMLS(
  income: number,
  residency: ResidencyType,
  hasPrivateHealth: boolean,
  chargedOn: number = income,
): number {
  if (residency !== 'resident' || hasPrivateHealth || income <= 105_000) return 0;
  if (income <= 123_000) return chargedOn * 0.01;
  if (income <= 164_000) return chargedOn * 0.0125;
  return chargedOn * 0.015;
}

// ─── HECS/HELP REPAYMENT ──────────────────────────────────────────────────────
// Source: ATO — Study and training support loans: rates and repayment
// thresholds, 2026-27 (Table 1). Verified September 2026.
// ato.gov.au/tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds
//
// From 1 July 2025 the compulsory repayment is MARGINAL: it is charged only on
// the repayment income ABOVE the first threshold ($69,528 for 2026-27), not on
// the whole income as under the old flat-rate system. The exception is the top
// band, which the ATO defines as a flat 10% of TOTAL repayment income.
//
//   $0       – $69,528  : Nil
//   $69,529  – $129,717 : 15c for each $1 over $69,528
//   $129,718 – $186,050 : $9,028 + 17c for each $1 over $129,717
//   $186,051 and over   : 10% of total repayment income
//
// The $9,028 base is 15% of the first band's span, so the schedule is
// continuous. `repaymentIncome` must be repayment income, not gross salary —
// see the note where calcHECS is called in calculate().
const HECS_FIRST_THRESHOLD = 69_528;

export function calcHECS(repaymentIncome: number): number {
  if (repaymentIncome <= HECS_FIRST_THRESHOLD) return 0;
  if (repaymentIncome <= 129_717) return Math.round((repaymentIncome - HECS_FIRST_THRESHOLD) * 0.15);
  if (repaymentIncome <= 186_050) return Math.round(9_028 + (repaymentIncome - 129_717) * 0.17);
  return Math.round(repaymentIncome * 0.10);
}

// ─── MARGINAL RATE ─────────────────────────────────────────────────────────────
export function getMarginalRate(income: number, residency: ResidencyType): number {
  if (residency === 'working-holiday') {
    if (income <= 45_000)  return 15;
    if (income <= 135_000) return 30;
    if (income <= 190_000) return 37;
    return 45;
  }
  if (residency === 'non-resident') {
    if (income <= 135_000) return 30;
    if (income <= 190_000) return 37;
    return 45;
  }
  // Resident
  if (income <= 18_200)  return 0;
  if (income <= 45_000)  return 15;
  if (income <= 135_000) return 30;
  if (income <= 190_000) return 37;
  return 45;
}

// ─── FULL TAX CALCULATION ─────────────────────────────────────────────────────
/**
 * @param salary         Annual gross salary (before salary sacrifice)
 * @param residency      Tax residency type
 * @param hecs           Has HECS/HELP debt?
 * @param privateHealth  Has private hospital cover? (affects MLS)
 * @param workDeduction  Work-related deduction amount (reduces taxable income)
 * @param salarySacrifice Pre-tax super/salary sacrifice (reduces taxable income; employer SG stays 12% of salary before sacrifice)
 */
export function calculate(
  salary: number,
  residency: ResidencyType | boolean, // boolean kept for backwards compatibility
  hecs: boolean,
  privateHealth: boolean,
  workDeduction = 0,
  salarySacrifice = 0,
): TaxResult {
  // Backwards compatibility: boolean true = 'resident', false = 'non-resident'
  const res: ResidencyType =
    typeof residency === 'boolean'
      ? (residency ? 'resident' : 'non-resident')
      : residency;

  const taxableIncome  = Math.max(0, salary - workDeduction - salarySacrifice);
  const incomeTax      = calcIncomeTax(taxableIncome, res);
  const lito           = calcLITO(taxableIncome, res);
  const netIncomeTax   = Math.max(0, incomeTax - lito);
  // Medicare levy is charged on TAXABLE income (after deductions and salary sacrifice).
  const medicareLevy   = calcMedicareLevy(taxableIncome, res);
  // MLS uses "income for MLS purposes": taxable income plus reportable super
  // contributions (salary sacrifice), so sacrificing never takes anyone out of the surcharge.
  // The rate itself is charged on taxable income only (fringe benefits are not modelled here).
  const mls            = calcMLS(taxableIncome + salarySacrifice, res, privateHealth, taxableIncome);

  // HECS is assessed on *repayment income*, not gross salary. Repayment income
  // adds reportable super contributions (salary sacrifice) back onto taxable
  // income — so sacrificing salary into super does NOT reduce the HECS
  // repayment, even though it lowers income tax. (Reportable fringe benefits,
  // net investment losses and exempt foreign income are also part of repayment
  // income but are not modelled here.)
  const repaymentIncome = taxableIncome + salarySacrifice;
  const hecsRepayment  = hecs ? calcHECS(repaymentIncome) : 0;

  const superEmployer  = salary * 0.12;
  const superSacrifice = salarySacrifice; // already pre-tax, goes into super
  const totalDeductions = netIncomeTax + medicareLevy + mls + hecsRepayment;
  const netIncome      = salary - totalDeductions - salarySacrifice;
  const effectiveRate  = salary > 0 ? (totalDeductions / salary) * 100 : 0;

  return {
    grossIncome: salary,
    taxableIncome,
    incomeTax,
    lito,
    netIncomeTax,
    medicareLevy,
    medicareLevySurcharge: mls,
    hecsRepayment,
    superEmployer: superEmployer + superSacrifice,
    totalDeductions,
    netIncome,
    effectiveRate,
    marginalRate: getMarginalRate(taxableIncome, res),
  };
}

// ─── FORMAT & UTILITIES ───────────────────────────────────────────────────────
export function fmtAUD(n: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export function forPeriod(annual: number, period: Period): number {
  return annual / PERIOD_DIVISORS[period];
}

/** Salaries shown as rows in the salary table (/salary-table). */
export const SALARY_TABLE_AMOUNTS = [
  30000, 35000, 40000, 45000, 50000, 55000, 60000, 65000, 70000,
  75000, 80000, 85000, 90000, 95000, 100000, 110000, 120000,
  130000, 140000, 150000, 160000, 180000, 200000, 250000, 300000,
];

/**
 * Salaries that have their own page (/salary/NNNN). On 30 Nov 2026 the other
 * 17 pages were retired and now redirect to /salary-table (see next.config.ts),
 * because they differed from their neighbours only by the figures.
 */
export const SALARY_PAGES = [50000, 60000, 70000, 80000, 90000, 100000, 120000, 150000];

/** Kept for existing imports: every salary page is now indexable. */
export const SALARY_PAGES_INDEXED = SALARY_PAGES;

/** Salary amounts whose pages were retired; each redirects to the salary table. */
export const RETIRED_SALARY_PAGES = SALARY_TABLE_AMOUNTS.filter(s => !SALARY_PAGES.includes(s));

/** 2026-27 resident bracket summary (for display) */
export const RESIDENT_BRACKETS_2627 = [
  { range: '$0 – $18,200',        rate: '0%',  note: 'Tax-free threshold' },
  { range: '$18,201 – $45,000',   rate: '15%', note: 'Reduced from 16% in 2025-26' },
  { range: '$45,001 – $135,000',  rate: '30%', note: '' },
  { range: '$135,001 – $190,000', rate: '37%', note: '' },
  { range: '$190,001+',           rate: '45%', note: 'Plus 2% Medicare Levy' },
];

/** 2025-26 resident bracket summary (for comparison) */
export const RESIDENT_BRACKETS_2526 = [
  { range: '$0 – $18,200',        rate: '0%',  note: 'Tax-free threshold' },
  { range: '$18,201 – $45,000',   rate: '16%', note: 'Now 15% from 1 July 2026' },
  { range: '$45,001 – $135,000',  rate: '30%', note: '' },
  { range: '$135,001 – $190,000', rate: '37%', note: '' },
  { range: '$190,001+',           rate: '45%', note: '' },
];

/** WHM bracket summary (for display) */
export const WHM_BRACKETS_2627 = [
  { range: '$0 – $45,000',        rate: '15%', note: 'Flat rate, no tax-free threshold' },
  { range: '$45,001 – $135,000',  rate: '30%', note: 'Reduced from 32.5% in 2024-25; unchanged for 2026-27' },
  { range: '$135,001 – $190,000', rate: '37%', note: '' },
  { range: '$190,001+',           rate: '45%', note: '' },
];

// ─── TAX CUTS COMPARISON: 2025-26, 2026-27 AND 2027-28 ────────────────────────
// Sources (checked 22 December 2026):
// - ATO, Tax rates: Australian residents (updated 13 August 2026): 16% and 15% rates
// - ATO, Personal income tax: new tax cuts (updated 13 May 2026, "now law"): 14% from 1 July 2027
// - ATO, Standard deduction for work-related expenses (updated 2 November 2026)
// - Treasury Laws Amendment (Tax Reform No. 1) Act 2026 (C2026A00049): ITAA 1997 s 25-130
//   (standard deduction) and ss 61-155 and 61-160 (Working Australians tax offset, WATO)
// - ATO, Study and training support loans thresholds (updated 30 June 2026)
// The Medicare levy uses the 2025-26 thresholds in every year and HELP uses the 2026-27 thresholds
// for 2027-28: the later figures are not published yet.

export type TaxCutYear = '2025-26' | '2026-27' | '2027-28';

export const TAX_CUT_SETTINGS: Record<
  TaxCutYear,
  { firstRate: number; standardDeduction: number; wato: number; helpYear: '2025-26' | '2026-27' }
> = {
  '2025-26': { firstRate: 0.16, standardDeduction: 0, wato: 0, helpYear: '2025-26' },
  '2026-27': { firstRate: 0.15, standardDeduction: 1_000, wato: 0, helpYear: '2026-27' },
  '2027-28': { firstRate: 0.14, standardDeduction: 1_000, wato: 250, helpYear: '2026-27' },
};

/** HELP repayment for 2025-26 (ATO Table 2); calcHECS covers 2026-27. */
export function calcHECS2526(repaymentIncome: number): number {
  if (repaymentIncome <= 67_000) return 0;
  if (repaymentIncome <= 125_000) return Math.round((repaymentIncome - 67_000) * 0.15);
  if (repaymentIncome <= 179_285) return Math.round(8_700 + (repaymentIncome - 125_000) * 0.17);
  return Math.round(repaymentIncome * 0.10);
}

export interface TaxCutInput {
  /** Gross salary or wages for the year: the only income modelled. */
  salary: number;
  /** Work expenses the person can claim, of the kind that reduces the standard deduction. */
  workExpenses: number;
  help: boolean;
}

export interface TaxCutYearResult {
  year: TaxCutYear;
  /** Deduction used: own expenses, or the standard deduction when it is higher. */
  deduction: number;
  usesStandardDeduction: boolean;
  taxableIncome: number;
  /** Before offsets. */
  grossTax: number;
  /** Offsets actually used (they cannot take the tax below nil). */
  lito: number;
  wato: number;
  incomeTax: number;
  medicareLevy: number;
  /** Income tax plus Medicare levy, without HELP. */
  totalTax: number;
  help: number;
  takeHome: number;
  /** Tax saved against 2025-26, by measure. The three parts add up to `total`. */
  saving: { rate: number; deduction: number; wato: number; total: number };
}

function residentTax(taxable: number, firstRate: number, watoMax: number) {
  const grossTax = calcResidentIncomeTax(taxable, firstRate);
  const lito = Math.min(grossTax, calcLITO(taxable, 'resident'));
  // s 61-160: lesser of $250 and the basic tax on net labour income, which here is all the
  // taxable income. Non-refundable, so also limited to the tax left after LITO.
  const wato = Math.min(watoMax, grossTax - lito);
  const incomeTax = grossTax - lito - wato;
  const medicareLevy = calcMedicareLevy(taxable, 'resident');
  return { grossTax, lito, wato, incomeTax, medicareLevy, totalTax: incomeTax + medicareLevy };
}

/** One year of the comparison on /tax-cuts-calculator (full-year resident, salary only, no MLS). */
export function calcTaxCutYear(input: TaxCutInput, year: TaxCutYear): TaxCutYearResult {
  const salary = pos(input.salary);
  const own = Math.min(salary, pos(input.workExpenses));
  const base = TAX_CUT_SETTINGS['2025-26'];
  const s = TAX_CUT_SETTINGS[year];

  const standard = Math.min(s.standardDeduction, salary);
  const deduction = Math.max(own, standard);
  const taxableIncome = salary - deduction;
  const result = residentTax(taxableIncome, s.firstRate, s.wato);

  // Add one measure at a time: rate, then deduction, then WATO.
  const before = residentTax(salary - own, base.firstRate, 0).totalTax;
  const withRate = residentTax(salary - own, s.firstRate, 0).totalTax;
  const withDeduction = residentTax(taxableIncome, s.firstRate, 0).totalTax;

  const help = !input.help ? 0 : s.helpYear === '2025-26' ? calcHECS2526(taxableIncome) : calcHECS(taxableIncome);
  return {
    year,
    deduction,
    usesStandardDeduction: standard > own,
    taxableIncome,
    ...result,
    help,
    takeHome: salary - result.totalTax - help,
    saving: {
      rate: before - withRate,
      deduction: withRate - withDeduction,
      wato: withDeduction - result.totalTax,
      total: before - result.totalTax,
    },
  };
}

export function compareTaxCuts(input: TaxCutInput): TaxCutYearResult[] {
  return (Object.keys(TAX_CUT_SETTINGS) as TaxCutYear[]).map(y => calcTaxCutYear(input, y));
}

// ─── PAYG WITHHOLDING (what your employer takes out of each pay) ─────────────
// Source: ATO Schedule 1 – Statement of formulas for calculating amounts to be
// withheld (NAT 1004), Schedule 8 – study and training support loans
// components (NAT 3539) and Schedule 15 – working holiday makers, all in the
// Taxation Administration (Withholding Schedules) Instrument 2026 (LI 2026/18),
// in force from 1 July 2026. Checked 17 December 2026.
// Withholding is an estimate of the year's tax spread across pays; the final
// tax is worked out in the tax return.

export type PayPeriod = 'weekly' | 'fortnightly';
export type WithholdingResidency = 'resident' | 'foreign' | 'whm';
/** Schedule 1 scales with formulas: 1 no tax-free threshold, 2 tax-free
 *  threshold claimed, 3 foreign resident, 5 full Medicare exemption,
 *  6 half Medicare exemption. */
export type WithholdingScale = 1 | 2 | 3 | 5 | 6;

/** [weekly earnings less than, a, b]; the last row applies to everything above. */
type Coeff = readonly [number, number, number];

export const SCHEDULE_1_COEFFICIENTS_2627: Record<WithholdingScale, readonly Coeff[]> = {
  1: [
    [188, 0.15, 0.15],
    [371, 0.2084, 11.0185],
    [515, 0.179, 0.1066],
    [932, 0.3227, 74.1674],
    [2_246, 0.32, 71.6508],
    [3_303, 0.39, 228.8816],
    [Infinity, 0.47, 493.1893],
  ],
  2: [
    [362, 0, 0],
    [538, 0.15, 54.3462],
    [673, 0.25, 108.2135],
    [721, 0.17, 54.3473],
    [865, 0.179, 60.8377],
    [1_282, 0.3227, 185.1935],
    [2_596, 0.32, 181.7319],
    [3_653, 0.39, 363.4627],
    [Infinity, 0.47, 655.7704],
  ],
  3: [
    [2_596, 0.3, 0.3],
    [3_653, 0.37, 181.7308],
    [Infinity, 0.45, 474.0385],
  ],
  5: [
    [362, 0, 0],
    [721, 0.15, 54.3462],
    [865, 0.159, 60.8365],
    [1_282, 0.3027, 185.1923],
    [2_596, 0.3, 181.7308],
    [3_653, 0.37, 363.4615],
    [Infinity, 0.45, 655.7692],
  ],
  6: [
    [362, 0, 0],
    [721, 0.15, 54.3462],
    [865, 0.159, 60.8365],
    [908, 0.3027, 185.1923],
    [1_135, 0.3527, 230.6135],
    [1_282, 0.3127, 185.1923],
    [2_596, 0.31, 181.7308],
    [3_653, 0.38, 363.4615],
    [Infinity, 0.46, 655.7692],
  ],
};

/** Schedule 8 (2026-27): study and training support loans (HELP etc.) component. */
export const SCHEDULE_8_COEFFICIENTS_2627: Record<'withThreshold' | 'noThreshold', readonly Coeff[]> = {
  // Tax-free threshold claimed, or foreign resident
  withThreshold: [
    [1_337, 0, 0],
    [2_494, 0.15, 200.5615],
    [3_577, 0.17, 250.4527],
    [Infinity, 0.1, 0],
  ],
  noThreshold: [
    [987, 0, 0],
    [2_144, 0.15, 148.0615],
    [2_727, 0.17, 190.9527],
    [Infinity, 0.1, 0],
  ],
};

/** Schedule 15: registered employers withhold 15% from working holiday makers
 *  until their payments for the year pass $45,000. */
export const WHM_WITHHOLDING_RATE_FIRST_45K = 0.15;

/** Extra amount a payee can ask for when the year has 53 weekly or 27
 *  fortnightly pays (Schedule 1, 2026-27). [earnings from, extra]. */
export const EXTRA_PAY_WITHHOLDING_2627: Record<PayPeriod, readonly (readonly [number, number])[]> = {
  weekly: [[875, 3], [2_575, 7], [3_650, 12]],
  fortnightly: [[1_700, 12], [5_200, 27], [7_250, 48]],
};

/** ATO rounding: nearest dollar, 50 cents rounds up, no rounding to cents first. */
function roundAto(y: number): number {
  return Math.floor(y + 0.5 + 1e-9);
}

/** Weekly earnings x used by the formulas: weekly equivalent, cents ignored, plus 99 cents. */
export function weeklyEarningsX(gross: number, period: PayPeriod): number {
  const weekly = period === 'fortnightly' ? gross / 2 : gross;
  return Math.floor(weekly + 1e-9) + 0.99;
}

function applyCoefficients(x: number, table: readonly Coeff[]): number {
  const row = table.find(([lessThan]) => x < lessThan) ?? table[table.length - 1];
  const [, a, b] = row;
  if (a === 0) return 0;
  return Math.max(0, roundAto(a * x - b));
}

/** Rounded weekly amount → amount for the pay period (fortnightly = weekly × 2). */
function toPeriod(weeklyRounded: number, period: PayPeriod): number {
  return period === 'fortnightly' ? weeklyRounded * 2 : weeklyRounded;
}

/** PAYG withholding from a weekly or fortnightly pay using a Schedule 1 scale. */
export function calcScaleWithholding(gross: number, period: PayPeriod, scale: WithholdingScale): number {
  const x = weeklyEarningsX(gross, period);
  return toPeriod(applyCoefficients(x, SCHEDULE_1_COEFFICIENTS_2627[scale]), period);
}

/** HELP / study and training support loans component (Schedule 8). */
export function calcStslWithholding(gross: number, period: PayPeriod, taxFreeThresholdOrForeign: boolean): number {
  const x = weeklyEarningsX(gross, period);
  const table = SCHEDULE_8_COEFFICIENTS_2627[taxFreeThresholdOrForeign ? 'withThreshold' : 'noThreshold'];
  return toPeriod(applyCoefficients(x, table), period);
}

/** Working holiday maker withholding with a registered employer, while the
 *  year's payments are $45,000 or less (Schedule 15): 15% of the pay, cents ignored. */
export function calcWhmWithholding(gross: number): number {
  return roundAto(WHM_WITHHOLDING_RATE_FIRST_45K * Math.floor(gross + 1e-9));
}

export interface WithholdingOptions {
  residency: WithholdingResidency;
  /** Residents only. */
  taxFreeThreshold: boolean;
  /** Residents who claim the tax-free threshold only: false = full Medicare exemption (scale 5). */
  medicare: boolean;
  /** Not used for working holiday makers. */
  help: boolean;
}

export interface WithholdingRow {
  gross: number;
  annual: number;
  /** Total PAYG withheld for income tax, Medicare levy included. */
  taxWithheld: number;
  /** The Medicare levy part of taxWithheld (see withholdingScale for how it is split). */
  medicare: number;
  help: number;
  net: number;
  super: number;
}

export const SUPER_GUARANTEE_RATE = 0.12;

/** Which Schedule 1 scale an employer uses for these options (null for WHMs). */
export function withholdingScale(opts: WithholdingOptions): WithholdingScale | null {
  if (opts.residency === 'whm') return null;
  if (opts.residency === 'foreign') return 3;
  if (!opts.taxFreeThreshold) return 1;
  return opts.medicare ? 2 : 5;
}

export function calcWithholdingRow(gross: number, period: PayPeriod, opts: WithholdingOptions): WithholdingRow {
  const scale = withholdingScale(opts);
  let taxWithheld: number;
  let medicare = 0;
  if (scale === null) {
    taxWithheld = calcWhmWithholding(gross);
  } else {
    taxWithheld = calcScaleWithholding(gross, period, scale);
    if (scale === 2) {
      // Medicare part = scale 2 minus scale 5 (same pay, full exemption)
      medicare = taxWithheld - calcScaleWithholding(gross, period, 5);
    } else if (scale === 1) {
      // Scale 1 has no exemption counterpart: show 2% of the pay as an estimate
      medicare = roundAto(0.02 * Math.floor(gross + 1e-9));
    }
  }
  const help = opts.help && opts.residency !== 'whm'
    ? calcStslWithholding(gross, period, opts.residency === 'foreign' || opts.taxFreeThreshold)
    : 0;
  return {
    gross,
    annual: gross * (period === 'weekly' ? 52 : 26),
    taxWithheld,
    medicare,
    help,
    net: gross - taxWithheld - help,
    super: Math.round(gross * SUPER_GUARANTEE_RATE * 100) / 100,
  };
}

/** Rows shown on /fortnightly-tax-table and /weekly-tax-table. */
export function payTableAmounts(period: PayPeriod): number[] {
  const out: number[] = [];
  if (period === 'fortnightly') {
    for (let g = 1_000; g <= 6_000; g += 100) out.push(g);
    for (let g = 6_250; g <= 10_000; g += 250) out.push(g);
  } else {
    for (let g = 500; g <= 3_000; g += 50) out.push(g);
    for (let g = 3_100; g <= 5_000; g += 100) out.push(g);
  }
  return out;
}

// ─── HOURLY PAY (permanent and casual) ────────────────────────────────────────
// Sources (checked 22 December 2026):
// - Fair Work Ombudsman, minimum wage increase (1 July 2026): $26.44 an hour, $33.05 casual
//   (25% loading included), $25.74 entry-level award rate for up to the first six months.
// - Fair Work Ombudsman, National Employment Standards: 38-hour week, 4 weeks of paid annual
//   leave and 10 days of paid sick and carer's leave for permanent staff, not for casuals.

export const MIN_WAGE_HOURLY_2627 = 26.44;
export const MIN_WAGE_CASUAL_HOURLY_2627 = 33.05;
export const MIN_WAGE_ENTRY_HOURLY_2627 = 25.74;
export const CASUAL_LOADING = 0.25;
export const FULL_TIME_HOURS = 38;
/** Paid weeks assumed for a casual who takes the four weeks off a permanent worker gets paid. */
export const CASUAL_DEFAULT_WEEKS = 48;

export interface HourlyPayInput {
  /** Hourly rate before tax. */
  rate: number;
  hoursPerWeek: number;
  /** Weeks paid in the year: 52 for permanent staff (leave is paid), usually fewer for casuals. */
  weeksPaid: number;
  casual: boolean;
  /** Casuals only: true when `rate` already contains the 25% loading. */
  loadingIncluded?: boolean;
  residency: ResidencyType;
  hecs: boolean;
}

export interface HourlyPayResult {
  /** Hourly rate actually paid, casual loading included. */
  paidRate: number;
  /** Rate without the casual loading (same as paidRate for permanent staff). */
  baseRate: number;
  loadingPerHour: number;
  grossWeek: number;
  hoursPaid: number;
  annual: TaxResult;
  /** Take-home pay for each hour paid. */
  netHour: number;
  /** Take-home pay in a week that is paid. */
  netWeek: number;
  netFortnight: number;
  /** Year's take-home divided by 12. */
  netMonth: number;
  /** 12% super guarantee, up to the maximum contributions base. */
  superYear: number;
}

/** Yearly tax on an hourly rate, spread over the hours and weeks that are paid. */
export function calcHourlyPay(i: HourlyPayInput): HourlyPayResult {
  const rate = pos(i.rate);
  const hours = pos(i.hoursPerWeek);
  const weeks = Math.min(52, pos(i.weeksPaid));
  const paidRate = i.casual && !i.loadingIncluded ? rate * (1 + CASUAL_LOADING) : rate;
  const baseRate = i.casual ? paidRate / (1 + CASUAL_LOADING) : rate;
  const grossWeek = paidRate * hours;
  const annual = calculate(grossWeek * weeks, i.residency, i.hecs, true);
  const hoursPaid = hours * weeks;
  return {
    paidRate,
    baseRate,
    loadingPerHour: paidRate - baseRate,
    grossWeek,
    hoursPaid,
    annual,
    netHour: hoursPaid > 0 ? annual.netIncome / hoursPaid : 0,
    netWeek: weeks > 0 ? annual.netIncome / weeks : 0,
    netFortnight: weeks > 0 ? (annual.netIncome / weeks) * 2 : 0,
    netMonth: annual.netIncome / 12,
    superYear: Math.min(annual.grossIncome, MAX_CONTRIBUTION_BASE_2627) * SUPER_GUARANTEE_RATE,
  };
}

/** Hourly rates that have their own page (/hourly/NN). */
export const HOURLY_PAGES = [25, 28, 30, 32, 35, 40, 45, 50];

// ─── WHERE A SALARY SITS (ABS Employee earnings, August 2025) ────────────────
// Source: ABS, Employee earnings, August 2025 (released 12 December 2025, latest available on
// 22 December 2026). Weekly earnings before tax in the main job, all employees including
// part-time. The full-time median is $1,741 a week and the median hourly rate $42.90.
export const ABS_WEEKLY_PERCENTILES: readonly (readonly [number, number])[] = [
  [10, 450], [25, 900], [50, 1_425], [75, 2_127], [90, 3_000],
];
export const ABS_MEDIAN_WEEKLY_ALL = 1_425;
export const ABS_MEDIAN_WEEKLY_FULL_TIME = 1_741;
export const ABS_MEDIAN_HOURLY = 42.9;

/**
 * Approximate percentile of a yearly salary among all employees, as a straight line between
 * the percentiles the ABS publishes. Null outside the 10th to 90th range, where it has no data.
 */
export function approxEarningsPercentile(annual: number): number | null {
  const weekly = annual / 52;
  for (let k = 1; k < ABS_WEEKLY_PERCENTILES.length; k++) {
    const [p0, w0] = ABS_WEEKLY_PERCENTILES[k - 1];
    const [p1, w1] = ABS_WEEKLY_PERCENTILES[k];
    if (weekly >= w0 && weekly <= w1) return p0 + ((weekly - w0) / (w1 - w0)) * (p1 - p0);
  }
  return null;
}

// ─── PAYDAY SUPER (from 1 July 2026) ──────────────────────────────────────────
// Sources (checked 17 December 2026):
// - ATO, What payments are qualifying earnings (updated 2 September 2026)
// - ATO, Maximum contributions base (updated 13 October 2026): $270,830 for 2026-27
// - ATO, Payment deadlines for Payday Super (updated 29 September 2026)
// - Fair Work Ombudsman, 2026 and 2027 public holidays

/** Annual cap on qualifying earnings an employer must pay super guarantee on (2026-27). */
export const MAX_CONTRIBUTION_BASE_2627 = 270_830;

export interface QualifyingEarningsInput {
  /** Pay for ordinary hours, before any salary sacrifice. */
  ordinary: number;
  /** Casual loading and shift or public holiday penalties. */
  loadings: number;
  /** Paid annual, sick/personal or long service leave taken (or cashed out while employed). */
  leave: number;
  /** Commissions and bonuses (not bonuses paid only for overtime). */
  commissionsBonuses: number;
  /** Amount the employee salary sacrifices to super from this pay. Counts as QE. */
  salarySacrifice: number;
  /** Overtime outside ordinary hours set by an award or agreement. Not QE. */
  overtime: number;
  /** Expense reimbursements. Not QE. */
  reimbursements: number;
  /** Unused leave paid out on termination. Not QE. */
  unusedLeaveOnTermination: number;
  /** Qualifying earnings already paid by this employer this financial year. */
  qeYearToDate: number;
}

export interface QualifyingEarningsResult {
  qualifyingEarnings: number;
  excluded: number;
  /** QE that super guarantee is charged on, after the maximum contribution base. */
  qeForSg: number;
  superGuarantee: number;
  /** Super guarantee plus the employee's salary sacrifice: what the fund should receive. */
  totalToFund: number;
  capReached: boolean;
}

const cents = (n: number) => Math.round(n * 100) / 100;
const pos = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

export function calcQualifyingEarnings(i: QualifyingEarningsInput): QualifyingEarningsResult {
  const qe = pos(i.ordinary) + pos(i.loadings) + pos(i.leave) + pos(i.commissionsBonuses);
  const excluded = pos(i.overtime) + pos(i.reimbursements) + pos(i.unusedLeaveOnTermination);
  // Salary sacrificed amounts are already part of the pay entered above (it is
  // entered before salary sacrifice), so they stay inside QE and are not added twice.
  const room = Math.max(0, MAX_CONTRIBUTION_BASE_2627 - pos(i.qeYearToDate));
  const qeForSg = Math.min(qe, room);
  const superGuarantee = cents(qeForSg * SUPER_GUARANTEE_RATE);
  return {
    qualifyingEarnings: cents(qe),
    excluded: cents(excluded),
    qeForSg: cents(qeForSg),
    superGuarantee,
    totalToFund: cents(superGuarantee + pos(i.salarySacrifice)),
    capReached: qeForSg < qe,
  };
}

/**
 * Public holidays that apply to the whole of at least one state or territory,
 * 1 July 2026 to 31 August 2027 (Fair Work Ombudsman lists). Under Payday Super a
 * business day is any day that is not a weekend or such a holiday, in ANY state.
 * Holidays that only cover part of a state (show days, Royal Hobart Regatta,
 * Tasmania's Recreation Day and Easter Tuesday) and those that regional areas may
 * move (Melbourne Cup, WA King's Birthday) or that only cover the evening
 * (Christmas Eve and New Year's Eve) are left out, so the deadline shown is never
 * later than the legal one. Weekend holidays are left out because weekends never count.
 */
export const PAYDAY_SUPER_HOLIDAYS: readonly string[] = [
  '2026-08-03', // NT Picnic Day (in the ATO's own example)
  '2026-09-25', // VIC Friday before the AFL Grand Final
  '2026-10-05', // Labour Day ACT, NSW, SA; King's Birthday QLD
  '2026-12-25', // Christmas Day
  '2026-12-28', // Boxing Day (additional day) / Proclamation Day holiday SA
  '2027-01-01', // New Year's Day
  '2027-01-26', // Australia Day
  '2027-03-01', // Labour Day WA
  '2027-03-08', // Canberra Day ACT, Adelaide Cup SA, Labour Day VIC, Eight Hours Day TAS
  '2027-03-26', // Good Friday
  '2027-03-29', // Easter Monday
  '2027-04-26', // Anzac Day additional day (ACT, NSW, WA) / Anzac Day NT, QLD
  '2027-05-03', // May Day NT, Labour Day QLD
  '2027-05-31', // Reconciliation Day ACT
  '2027-06-07', // Western Australia Day
  '2027-06-14', // King's Birthday (most states)
  '2027-08-02', // NT Picnic Day
];

/** First and last payday the deadline calculation covers. */
export const PAYDAY_SUPER_RANGE = { from: '2026-07-01', to: '2027-06-30' } as const;

function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function toIsoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function isPaydaySuperBusinessDay(iso: string): boolean {
  const day = parseIsoDate(iso).getUTCDay();
  return day !== 0 && day !== 6 && !PAYDAY_SUPER_HOLIDAYS.includes(iso);
}

/** The date `n` business days after `iso` (the payday itself is not counted). */
export function addPaydaySuperBusinessDays(iso: string, n: number): string {
  const d = parseIsoDate(iso);
  let left = n;
  while (left > 0) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (isPaydaySuperBusinessDay(toIsoDate(d))) left--;
  }
  return toIsoDate(d);
}

/** Date the fund must receive the contribution: 7 business days after payday, or
 *  20 for the first contribution for a new (or rehired) employee or to a new fund. */
export function paydaySuperDueDate(payday: string, firstContribution: boolean): string {
  return addPaydaySuperBusinessDays(payday, firstContribution ? 20 : 7);
}

// ─── EMBEDDABLE WIDGETS (/embed/*) ────────────────────────────────────────────

/** What the amount typed in the widget is paid per. */
export type EmbedPer = 'hour' | 'weekly' | 'fortnightly' | 'annual';

export interface EmbedPayInput {
  /** Pay before tax for each `per`. */
  amount: number;
  per: EmbedPer;
  /** Only used when the amount is per hour. */
  hoursPerWeek: number;
  /** Weeks paid in the income year, at most 52. Not used for annual amounts. */
  weeksPaid: number;
  residency: ResidencyType;
  hecs: boolean;
}

export interface EmbedPayAmounts {
  gross: number;
  net: number;
  /** Income tax after offsets, plus the Medicare levy. */
  tax: number;
  hecs: number;
  super: number;
}

export interface EmbedPayResult {
  /** Period the `period` amounts refer to: an hourly rate is shown per week. */
  shownPer: Exclude<EmbedPer, 'hour'>;
  period: EmbedPayAmounts;
  year: EmbedPayAmounts;
}

/** Tax on the whole year's pay, spread evenly over the pays received. Assumes private hospital cover (no surcharge). */
export function calcEmbedPay(i: EmbedPayInput): EmbedPayResult {
  const weeks = Math.min(52, pos(i.weeksPaid));
  const shownPer = i.per === 'hour' ? 'weekly' : i.per;
  const pays = shownPer === 'annual' ? 1 : shownPer === 'fortnightly' ? weeks / 2 : weeks;
  const perPay = pos(i.amount) * (i.per === 'hour' ? pos(i.hoursPerWeek) : 1);
  const r = calculate(perPay * pays, i.residency, i.hecs, true);
  const year: EmbedPayAmounts = {
    gross: r.grossIncome,
    net: r.netIncome,
    tax: r.netIncomeTax + r.medicareLevy,
    hecs: r.hecsRepayment,
    super: Math.min(r.grossIncome, MAX_CONTRIBUTION_BASE_2627) * SUPER_GUARANTEE_RATE,
  };
  const share = (n: number) => (pays > 0 ? n / pays : 0);
  return {
    shownPer,
    period: { gross: share(year.gross), net: share(year.net), tax: share(year.tax), hecs: share(year.hecs), super: share(year.super) },
    year,
  };
}
