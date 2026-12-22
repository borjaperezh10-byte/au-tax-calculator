import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TaxCalculator from '@/components/TaxCalculator';
import {
  ABS_MEDIAN_WEEKLY_ALL,
  ABS_MEDIAN_WEEKLY_FULL_TIME,
  approxEarningsPercentile,
  calculate,
  fmtAUD,
  SALARY_PAGES,
  SALARY_PAGES_INDEXED,
} from '@/lib/tax';

interface Props {
  params: Promise<{ amount: string }>;
}

// Only the salaries in SALARY_PAGES exist. Without this, Next would render
// /salary/<anything> on demand, generating unlimited near-identical thin pages
// — exactly what Google's scaled-content policy and AdSense's "little original
// content" rejection target.
export const dynamicParams = false;

export async function generateStaticParams() {
  return SALARY_PAGES.map(s => ({ amount: String(s) }));
}

/* ------------------------------------------------------------------ *
 * Resident tax bands, FY 2026-27.
 *
 * TODO: these duplicate the bands in lib/tax.ts. Export them from there
 * and import here instead, so there is one source of truth to update
 * each year. They are only used for the explanatory copy below — every
 * figure shown to the user still comes from calculate().
 * ------------------------------------------------------------------ */
const RESIDENT_BANDS = [
  { from: 0,       to: 18_200,   rate: 0  },
  { from: 18_201,  to: 45_000,   rate: 15 },
  { from: 45_001,  to: 135_000,  rate: 30 },
  { from: 135_001, to: 190_000,  rate: 37 },
  { from: 190_001, to: Infinity, rate: 45 },
];

// Medicare Levy Surcharge — top of the singles base (nil) tier, FY 2026-27.
// The surcharge applies from $105,001; $105,000 itself is still base tier.
// Source: ATO, "Medicare levy surcharge income thresholds and rates"
// (2026-27 singles: base ≤$105,000 · tier 1 $105,001–$123,000 at 1% ·
//  tier 2 $123,001–$164,000 at 1.25% · tier 3 $164,001+ at 1.5%).
// This was $101,000 in 2025-26 — it is indexed, so re-check it every year
// and keep it in step with lib/tax.ts.
const MLS_SINGLE_THRESHOLD = 105_000;

// Average full-time earnings, used only for the "for reference" sentence.
// Source: ABS, Average Weekly Earnings, Australia, May 2026 (released 13 Aug 2026):
// full-time adult average weekly ordinary time earnings, persons, $2,083.70 a week
// (original and seasonally adjusted). Annualised: 2,083.70 x 52 = $108,352.
// This is a MEAN of ordinary time earnings, not a median, so the page copy says
// "average". Update it each time the ABS publishes (May and November releases)
// and keep the figure cited on /methodology in step.
const AVERAGE_FULLTIME_SALARY = 108_352;

// Source: ABS, Employee earnings, August 2025 (see lib/tax.ts). Weekly medians x 52.
const ABS_EARNINGS_URL =
  'https://www.abs.gov.au/statistics/labour/earnings-and-working-conditions/employee-earnings/aug-2025';
const MEDIAN_ALL = ABS_MEDIAN_WEEKLY_ALL * 52;
const MEDIAN_FULL_TIME = ABS_MEDIAN_WEEKLY_FULL_TIME * 52;

// Housing at 30% of gross income: the line the AIHW uses to describe housing stress.
const AIHW_HOUSING_URL = 'https://www.aihw.gov.au/reports/australias-welfare/housing-affordability';
const HOUSING_SHARE = 0.3;

// Modified OECD equivalence scale used by the ABS: 1 for the first adult, 0.5 for each
// other person aged 15 or over and 0.3 for each child under 15. Couple with two children: 2.1.
const ABS_EQUIVALENCE_URL =
  'https://www.abs.gov.au/census/guide-census-data/census-dictionary/2026/variables-topic/income-and-work/equivalised-total-household-income-weekly-hied';
const FAMILY_SCALE = 2.1;

function ordinal(n: number): string {
  const suffix = n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th';
  return `${n}${suffix}`;
}

function bandFor(salary: number) {
  return RESIDENT_BANDS.find(b => salary >= b.from && salary <= b.to)!;
}

function nextBand(salary: number) {
  return RESIDENT_BANDS.find(b => b.from > salary);
}

/** Per-band decomposition of the income tax for this exact salary. */
function bandBreakdown(salary: number) {
  return RESIDENT_BANDS
    .filter(b => salary >= b.from)
    .map(b => {
      const upper = Math.min(salary, b.to);
      const taxable = Math.max(0, upper - b.from + (b.from === 0 ? 0 : 1));
      return {
        label:
          b.to === Infinity
            ? `Over ${fmtAUD(b.from - 1)}`
            : `${fmtAUD(b.from === 0 ? 0 : b.from - 1)} – ${fmtAUD(b.to)}`,
        rate: b.rate,
        taxable,
        tax: (taxable * b.rate) / 100,
      };
    })
    .filter(row => row.taxable > 0);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { amount } = await params;
  const salary = parseInt(amount, 10);
  if (!salary) return {};

  const r = calculate(salary, true, false, true);
  const net = fmtAUD(r.netIncome);
  const tax = fmtAUD(r.netIncomeTax + r.medicareLevy);
  const k   = (salary / 1000).toFixed(0);

  return {
    title: `$${k},000 Salary After Tax Australia 2026-27`,
    description: `On a $${k},000 salary in Australia, your take-home pay is ${net} per year after ${tax} in income tax and Medicare levy (2026-27).`,
    // Relative — resolved against metadataBase in app/layout.tsx
    alternates: { canonical: `/salary/${salary}` },
    robots: { index: SALARY_PAGES_INDEXED.includes(salary), follow: true },
    openGraph: {
      images: ['/opengraph-image'], url: `/salary/${salary}` },
  };
}

export default async function SalaryPage({ params }: Props) {
  const { amount } = await params;
  const salary = parseInt(amount, 10);

  if (!salary || salary < 1000 || salary > 2_000_000) notFound();

  const r = calculate(salary, true, false, true);
  const k = (salary / 1000).toFixed(0);

  // Exact value of a $1,000 pay rise, computed with the site's own engine
  // rather than by re-deriving the marginal maths here.
  const rPlus = calculate(salary + 1_000, true, false, true);
  const keepPerThousand = rPlus.netIncome - r.netIncome;

  const band     = bandFor(salary);
  const upcoming = nextBand(salary);
  const gapToNextBand = upcoming ? upcoming.from - salary : null;
  const breakdown = bandBreakdown(salary);

  // Strictly greater: $105,000 exactly is still in the nil tier.
  const aboveMLSThreshold = salary > MLS_SINGLE_THRESHOLD;
  const vsAverage = salary - AVERAGE_FULLTIME_SALARY;

  // What-if scenarios for this exact salary, computed with the site engine
  const scenarioHelp = calculate(salary, true, true, true)
  const scenarioDeduction = calculate(salary, true, false, true, 1000)
  const scenarioSacrifice = calculate(salary, true, false, true, 0, 5000)
  const scenarioWhm = calculate(salary, 'working-holiday', false, true)
  const scenarioNonRes = calculate(salary, 'non-resident', false, true)
  const scenarioRows = [
    { label: 'Resident, no extras (the figure above)', net: r.netIncome },
    { label: 'Resident with a HELP or HECS debt', net: scenarioHelp.netIncome },
    { label: 'Resident claiming the $1,000 standard deduction', net: scenarioDeduction.netIncome },
    { label: 'Resident sacrificing $5,000 into super', net: scenarioSacrifice.netIncome },
    { label: 'Working holiday maker (visa 417 or 462)', net: scenarioWhm.netIncome },
    { label: 'Foreign resident for tax purposes', net: scenarioNonRes.netIncome },
  ]
  const helpCost = r.netIncome - scenarioHelp.netIncome
  const sacrificeCost = r.netIncome - scenarioSacrifice.netIncome
  const whmDiff = scenarioWhm.netIncome - r.netIncome

  // "Is it a good salary?" figures
  const percentile = approxEarningsPercentile(salary)
  const vsMedianAll = salary - MEDIAN_ALL
  const vsMedianFullTime = salary - MEDIAN_FULL_TIME
  const housingWeek = (salary * HOUSING_SHARE) / 52
  const leftWeek = r.netIncome / 52 - housingWeek
  const leftFamilyEquivalent = leftWeek / FAMILY_SCALE
  const save10Year = r.netIncome * 0.1
  const verdict =
    vsMedianFullTime >= 0
      ? 'Yes, by the usual yardsticks: it is above both the median for all employees and the full-time median.'
      : vsMedianAll >= 0
        ? 'It is a middle-of-the-road salary: above the median for all employees but below the full-time median.'
        : 'It is on the low side for full-time work: below the median for all employees, a group that includes part-timers.'

  // With and without a HELP debt
  const helpRows = [
    { label: 'Income tax and Medicare levy', a: r.netIncomeTax + r.medicareLevy, b: scenarioHelp.netIncomeTax + scenarioHelp.medicareLevy },
    { label: 'Compulsory HELP repayment', a: 0, b: scenarioHelp.hecsRepayment },
    { label: 'Take-home pay', a: r.netIncome, b: scenarioHelp.netIncome },
  ]

  // Quick stats for the static header
  const stats = [
    { label: 'Annual take-home', value: fmtAUD(r.netIncome) },
    { label: 'Monthly take-home', value: fmtAUD(r.netIncome / 12) },
    { label: 'Fortnightly take-home', value: fmtAUD(r.netIncome / 26) },
    { label: 'Weekly take-home', value: fmtAUD(r.netIncome / 52) },
    { label: 'Hourly take-home (38h/wk)', value: fmtAUD(r.netIncome / 52 / 38) },
    { label: 'Income tax', value: fmtAUD(r.netIncomeTax) },
    { label: 'Medicare levy', value: fmtAUD(r.medicareLevy) },
    { label: 'Effective tax rate', value: r.effectiveRate.toFixed(1) + '%' },
    { label: 'Marginal tax rate', value: r.marginalRate + '%' },
  ];

  const datasetLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Australian take-home pay on a $' + k + ',000 salary, 2026-27',
    description:
      'Income tax, Medicare levy and take-home pay for a $' + k + ',000 salary for an Australian resident in 2026-27, calculated with the 2026-27 resident rates.',
    url: 'https://www.auincometax.com/salary/' + salary,
    isAccessibleForFree: true,
    license: 'https://www.auincometax.com/terms-of-use',
    inLanguage: 'en-AU',
    temporalCoverage: '2026-07-01/2027-06-30',
    spatialCoverage: 'Australia',
    keywords: ['salary after tax', 'take-home pay', 'Australia', '2026-27'],
    creator: { '@type': 'Organization', name: 'AU Income Tax Calculator', url: 'https://www.auincometax.com' },
    variableMeasured: [
      { '@type': 'PropertyValue', name: 'Annual take-home pay (AUD)', value: Math.round(r.netIncome) },
      { '@type': 'PropertyValue', name: 'Income tax (AUD)', value: Math.round(r.netIncomeTax) },
      { '@type': 'PropertyValue', name: 'Medicare levy (AUD)', value: Math.round(r.medicareLevy) },
    ],
  };

  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetLd) }} />
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3">
            🇦🇺 FY 2026–27
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            ${k},000 Salary in Australia — After Tax 2026-27
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Take-home pay, tax breakdown and deductions on a ${(salary).toLocaleString('en-AU')} annual salary
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Quick stats — static, no JS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {stats.map(({ label, value }) => (
            <div key={label} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
              <p className="text-xs text-slate-400 mb-1">{label}</p>
              <p className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">{value}</p>
            </div>
          ))}
        </div>

        {/* Interactive calculator with this salary pre-loaded */}
        <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-4">
          Adjust and calculate
        </h2>
        <TaxCalculator initialSalary={salary} />

        {/* ---------------------------------------------------------------- *
         * What this salary actually means — written from this salary's own
         * computed figures, so no two pages say the same thing.
         * ---------------------------------------------------------------- */}
        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
            What a ${k},000 salary means in practice
          </h2>

          <div className="prose-sm max-w-none space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              At ${(salary).toLocaleString('en-AU')} you sit in the{' '}
              <strong className="text-slate-900 dark:text-white">{band.rate}% tax bracket</strong>, but that
              is not the rate you actually pay on your whole salary. Australia taxes income in
              slices, so your{' '}
              <strong className="text-slate-900 dark:text-white">effective rate is {r.effectiveRate.toFixed(1)}%</strong>{' '}
              once every band is added up — {(band.rate - r.effectiveRate).toFixed(1)} percentage points
              below your marginal rate. In cash terms you keep{' '}
              <strong className="text-slate-900 dark:text-white">{fmtAUD(r.netIncome)}</strong> of the{' '}
              {fmtAUD(salary)} before super.
            </p>

            <p>
              The number that matters when you negotiate a raise is the marginal one. Every extra
              dollar above ${(salary).toLocaleString('en-AU')} is taxed at {band.rate}% plus the
              Medicare levy, so{' '}
              <strong className="text-slate-900 dark:text-white">
                a $1,000 pay rise puts about {fmtAUD(keepPerThousand)} in your pocket
              </strong>
              {' '}— roughly {((keepPerThousand / 1000) * 100).toFixed(0)} cents in the dollar.
            </p>

            {gapToNextBand !== null && upcoming && (
              <p>
                You are{' '}
                <strong className="text-slate-900 dark:text-white">{fmtAUD(gapToNextBand)}</strong> below
                the {upcoming.rate}% bracket, which begins at {fmtAUD(upcoming.from)}. Crossing it does
                not raise the tax on the income you already earn — only the portion above{' '}
                {fmtAUD(upcoming.from)} is taxed at the higher rate. There is no salary in Australia at
                which earning more leaves you worse off.
              </p>
            )}

            {!upcoming && (
              <p>
                ${(salary).toLocaleString('en-AU')} sits in the top bracket, so every additional dollar
                is taxed at {band.rate}% plus the Medicare levy. At this level, salary sacrifice into
                super and the timing of bonuses make a materially bigger difference to your net income
                than they do further down the scale.
              </p>
            )}

            {aboveMLSThreshold && (
              <p className="border-l-4 border-amber-400 bg-amber-50 dark:bg-amber-950/40 pl-4 py-3 rounded-r">
                <strong className="text-slate-900 dark:text-white">Watch the Medicare Levy Surcharge.</strong>{' '}
                ${(salary).toLocaleString('en-AU')} is above the {fmtAUD(MLS_SINGLE_THRESHOLD)} single
                threshold, which means that without an appropriate level of private hospital cover you
                would pay the surcharge <em>on top of</em> the {fmtAUD(r.medicareLevy)} Medicare levy
                already shown above. The figures on this page assume you hold private hospital cover —
                switch it off in the calculator to see the difference. Note that the ATO tests this
                against your <em>income for MLS purposes</em>, which adds things like reportable fringe
                benefits, reportable super contributions and net investment losses to your taxable
                income, so the threshold can bite at a lower salary than you would expect.
              </p>
            )}

            {salary >= 250_000 && (
              <p className="border-l-4 border-amber-400 bg-amber-50 dark:bg-amber-950/40 pl-4 py-3 rounded-r">
                <strong className="text-slate-900 dark:text-white">Division 293 applies at this income.</strong>{' '}
                Once combined income plus concessional super contributions exceed $250,000, an extra 15%
                tax applies to those contributions. It is assessed separately by the ATO and is not
                included in the take-home figure above.
              </p>
            )}

            <p>
              For reference, ${(salary).toLocaleString('en-AU')} is{' '}
              {vsAverage === 0 ? (
                'close to average full-time earnings in Australia'
              ) : vsAverage > 0 ? (
                <>about {fmtAUD(vsAverage)} above average full-time earnings</>
              ) : (
                <>about {fmtAUD(Math.abs(vsAverage))} below average full-time earnings</>
              )}
              {' '}(ABS, May 2026; see our <a href="/methodology" className="text-blue-500 hover:underline">methodology page</a>). On top of your salary, your employer must also pay the 12% superannuation guarantee —
              roughly {fmtAUD(salary * 0.12)} a year — which does not appear in your take-home pay but
              is part of what the role is worth.
            </p>
          </div>
        </section>

        {/* Band-by-band decomposition — different on every page */}
        <section className="mt-10">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            How the ${k},000 is taxed, band by band
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            Resident rates, FY 2026–27. Medicare levy and any offsets are applied separately and are
            included in the totals at the top of this page.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 text-left">
                  <th className="px-3 py-2 font-semibold text-slate-600 dark:text-slate-300">Income band</th>
                  <th className="px-3 py-2 font-semibold text-slate-600 dark:text-slate-300">Rate</th>
                  <th className="px-3 py-2 font-semibold text-slate-600 dark:text-slate-300 text-right">Your income in band</th>
                  <th className="px-3 py-2 font-semibold text-slate-600 dark:text-slate-300 text-right">Tax from band</th>
                </tr>
              </thead>
              <tbody>
                {breakdown.map(row => (
                  <tr key={row.label} className="border-t border-slate-200 dark:border-slate-700">
                    <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.label}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-slate-700 dark:text-slate-300">{row.rate}%</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-right text-slate-700 dark:text-slate-300">{fmtAUD(row.taxable)}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-right font-semibold text-slate-900 dark:text-white">{fmtAUD(row.tax)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-3">
            Every rate on this page comes from the ATO&apos;s legislated 2026–27 tables. The full workings,
            including the low income tax offset and Medicare levy shade-in, are set out on our{' '}
            <a href="/methodology" className="text-blue-500 hover:underline">methodology page</a>.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            How your situation changes the {fmtAUD(salary)} result
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
            The figure above is for an Australian tax resident with no study debt and no extra
            deductions. Here is the same salary under the most common variations, all worked out
            with the 2026-27 rates.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
                  <th className="px-3 py-2 font-medium">Situation</th>
                  <th className="px-3 py-2 font-medium text-right">Take-home per year</th>
                  <th className="px-3 py-2 font-medium text-right">Difference</th>
                </tr>
              </thead>
              <tbody>
                {scenarioRows.map((row) => (
                  <tr key={row.label} className="border-t border-slate-200 dark:border-slate-700">
                    <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.label}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-right text-slate-900 dark:text-white">{fmtAUD(row.net)}</td>
                    <td className="px-3 py-2 font-mono tabular-nums text-right text-slate-700 dark:text-slate-300">
                      {row.net === r.netIncome ? '-' : (row.net > r.netIncome ? '+' : '-') + fmtAUD(Math.abs(row.net - r.netIncome))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-4">
            On {fmtAUD(salary)} your employer also pays about {fmtAUD(r.superEmployer)} a year into
            super (12%), so the full package is worth around {fmtAUD(salary + r.superEmployer)}.{' '}
            {helpCost > 0
              ? 'A HELP or HECS debt takes ' + fmtAUD(helpCost) + ' a year at this income. '
              : 'No compulsory HELP or HECS repayment applies at this income. '}
            A $5,000 salary sacrifice lowers your take-home by only {fmtAUD(sacrificeCost)}, because
            it also cuts your income tax and Medicare levy by {fmtAUD(5000 - sacrificeCost)}, and the full $5,000 goes into
            super. A working holiday maker on the same salary takes home {fmtAUD(Math.abs(whmDiff))}{' '}
            {whmDiff >= 0 ? 'more' : 'less'} than a resident. The difference comes from the working
            holiday rates: no tax-free threshold and no low income offset, but no Medicare levy.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
            Is ${k},000 a good salary in Australia in 2026–27?
          </h2>
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>
              <strong className="text-slate-900 dark:text-white">{verdict}</strong>{' '}
              {percentile !== null && (
                <>
                  It sits at roughly the {ordinal(Math.round(percentile))} percentile, so about{' '}
                  {100 - Math.round(percentile)} in 100 employees earn more.
                </>
              )}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
                    <th className="px-3 py-2 font-medium">Benchmark (before tax)</th>
                    <th className="px-3 py-2 font-medium text-right">Per year</th>
                    <th className="px-3 py-2 font-medium text-right">{fmtAUD(salary)} compared</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: 'Median, all employees (part-time included)', v: MEDIAN_ALL },
                    { label: 'Median, full-time employees', v: MEDIAN_FULL_TIME },
                    { label: 'Average, full-time adults', v: AVERAGE_FULLTIME_SALARY },
                  ].map(b => (
                    <tr key={b.label} className="border-t border-slate-200 dark:border-slate-700">
                      <td className="px-3 py-2">{b.label}</td>
                      <td className="px-3 py-2 font-mono tabular-nums text-right">{fmtAUD(b.v)}</td>
                      <td className="px-3 py-2 font-mono tabular-nums text-right text-slate-900 dark:text-white">
                        {salary >= b.v ? '+' : '-'}{fmtAUD(Math.abs(salary - b.v))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <strong className="text-slate-900 dark:text-white">Living alone:</strong> if housing takes 30% of
              your gross pay ({fmtAUD(housingWeek)} a week), {fmtAUD(leftWeek)} a week is left for everything
              else. Putting aside 10% of your take-home pay would save {fmtAUD(save10Year)} a year.
            </p>
            <p>
              <strong className="text-slate-900 dark:text-white">Supporting a partner and two young children:</strong>{' '}
              the ABS scale for comparing households counts that family as 2.1 single adults, so the same{' '}
              {fmtAUD(leftWeek)} goes about as far as {fmtAUD(leftFamilyEquivalent)} a week would for one person.
              That is before any family payments or a second income.
            </p>
            <p className="text-xs text-slate-400">
              Medians and percentiles: <a href={ABS_EARNINGS_URL} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">ABS, Employee earnings, August 2025</a>{' '}
              (weekly figures x 52; the percentile is our straight-line estimate between the points the ABS
              publishes, and wages have moved since then). Average: ABS, Average Weekly Earnings, May 2026. The
              30% share is the line the <a href={AIHW_HOUSING_URL} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">AIHW</a>{' '}
              uses to describe housing stress in lower-income households; your rent or mortgage may be higher or lower. Household
              scale: <a href={ABS_EQUIVALENCE_URL} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">ABS equivalised income</a>.
              Checked 22 December 2026.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
            ${k},000 after tax with vs without a HECS/HELP debt
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
                  <th className="px-3 py-2 font-medium" />
                  <th className="px-3 py-2 font-medium text-right">No debt, per year</th>
                  <th className="px-3 py-2 font-medium text-right">With HELP, per year</th>
                  <th className="px-3 py-2 font-medium text-right">No debt, per fortnight</th>
                  <th className="px-3 py-2 font-medium text-right">With HELP, per fortnight</th>
                </tr>
              </thead>
              <tbody>
                {helpRows.map(row => (
                  <tr key={row.label} className="border-t border-slate-200 dark:border-slate-700">
                    <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.label}</td>
                    {[row.a, row.b, row.a / 26, row.b / 26].map((v, i) => (
                      <td key={i} className="px-3 py-2 font-mono tabular-nums text-right text-slate-900 dark:text-white">{fmtAUD(v)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
            {helpCost > 0 ? (
              <>
                In 2026–27 you repay 15 cents for each dollar of repayment income above $69,528, and 17 cents above
                $129,717. On {fmtAUD(salary)} that is {fmtAUD(helpCost)} a year, or {((helpCost / salary) * 100).toFixed(1)}%
                of the salary. It comes off your loan, so it is a repayment rather than a tax.
              </>
            ) : (
              <>
                There is no difference at this salary. Compulsory repayments only start above $69,528 of repayment
                income in 2026–27, which is {fmtAUD(69_528 - salary)} more than you earn here. The debt is still
                indexed each 1 June.
              </>
            )}{' '}
            Work out your own figure with the{' '}
            <a href="/hecs-help-repayment" className="text-blue-600 dark:text-blue-400 hover:underline">HECS-HELP repayment calculator</a>.
            Paid by the hour? See the{' '}
            <a href="/hourly-to-salary-calculator" className="text-blue-600 dark:text-blue-400 hover:underline">hourly to salary calculator</a>.
          </p>
        </section>

        {/* Nearby salaries — balanced window, not the eight lowest */}
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-4">Compare nearby salaries</h2>
          <div className="flex flex-wrap gap-2">
            {(() => {
              const others = SALARY_PAGES.filter(s => s !== salary).sort((a, b) => a - b);
              const idx = others.findIndex(s => s > salary);
              const splitAt = idx === -1 ? others.length : idx;
              const below = others.slice(0, splitAt);
              const above = others.slice(splitAt);
              // Four either side where possible, topped up from whichever side has room.
              const takeBelow = below.slice(-Math.max(4, 8 - above.length));
              const takeAbove = above.slice(0, 8 - takeBelow.length);
              return [...takeBelow, ...takeAbove];
            })().map(s => (
              <a
                key={s}
                href={`/salary/${s}`}
                className="text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 border border-blue-200 dark:border-blue-800 rounded-lg px-3 py-1.5 transition-colors"
              >
                ${(s / 1000).toFixed(0)}K salary
              </a>
            ))}
          </div>
        </section>

        {/* Back */}
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="/" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            ← Back to calculator
          </a>
          <a href="/salary-table" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            See the full salary &amp; tax table →
          </a>
          <a href="/tax-brackets" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            Australian tax brackets 2026-27 →
          </a>
          <a href="/guides/how-australian-income-tax-works" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            How Australian income tax works →
          </a>
          <a href="/guides/marginal-vs-effective-tax-rate" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            Marginal vs effective tax rate →
          </a>
          <a href="/guides/how-to-read-your-payslip" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
            How to read your payslip →
          </a>
        </div>
      </div>
      {/* The ATO source line and disclaimer now live once, in the site footer
          in app/layout.tsx — the page-level footer that used to sit here was
          rendering a second, duplicate copy on every salary page. */}
    </main>
  );
}
