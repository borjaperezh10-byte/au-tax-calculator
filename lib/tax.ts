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
export function calcResidentIncomeTax(income: number): number {
  if (income <= 18_200)  return 0;
  if (income <= 45_000)  return (income - 18_200) * 0.15;
  if (income <= 135_000) return 4_020 + (income - 45_000) * 0.30;
  if (income <= 190_000) return 31_020 + (income - 135_000) * 0.37;
  return 51_370 + (income - 190_000) * 0.45;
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
// Source: ATO MLS thresholds 2026-27
// Applies to residents earning >$105,000 without private hospital cover
export function calcMLS(
  income: number,
  residency: ResidencyType,
  hasPrivateHealth: boolean,
): number {
  if (residency !== 'resident' || hasPrivateHealth || income <= 105_000) return 0;
  if (income <= 123_000) return income * 0.01;
  if (income <= 164_000) return income * 0.0125;
  return income * 0.015;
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
  const mls            = calcMLS(taxableIncome + salarySacrifice, res, privateHealth);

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
