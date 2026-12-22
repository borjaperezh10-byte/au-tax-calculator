import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { socialMeta } from '@/lib/site';
import {
  ABS_MEDIAN_HOURLY,
  ABS_MEDIAN_WEEKLY_FULL_TIME,
  calcHECS,
  calcHourlyPay,
  calcMLS,
  CASUAL_DEFAULT_WEEKS,
  fmtAUD,
  HOURLY_PAGES,
  MIN_WAGE_CASUAL_HOURLY_2627,
  MIN_WAGE_ENTRY_HOURLY_2627,
  MIN_WAGE_HOURLY_2627,
  type HourlyPayResult,
} from '@/lib/tax';

interface Props {
  params: Promise<{ rate: string }>;
}

// Only the rates in HOURLY_PAGES exist, each with its own section below (rateNote).
// Do not add a rate without writing one: pages that only change the figures were
// retired from /salary on 30 November 2026.
export const dynamicParams = false;

export function generateStaticParams() {
  return HOURLY_PAGES.map(r => ({ rate: String(r) }));
}

const FWO_WAGE =
  'https://www.fairwork.gov.au/newsroom/media-releases/2026-media-releases/july-2026/20260701-minimum-wage-increase-media-release';
const FWO_MIN = 'https://www.fairwork.gov.au/tools-and-resources/fact-sheets/minimum-workplace-entitlements/minimum-wages';
const FWO_CASUAL = 'https://www.fairwork.gov.au/starting-employment/types-of-employees/casual-employees';
const ABS_EARNINGS =
  'https://www.abs.gov.au/statistics/labour/earnings-and-working-conditions/employee-earnings/aug-2025';
const ATO_HELP =
  'https://www.ato.gov.au/tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds';

const HELP_THRESHOLD = 69_528;
const LITO_END = 66_667;
const MLS_THRESHOLD = 105_000;
const YEAR_HOURS = 38 * 52;

const money = (n: number) => '$' + n.toFixed(2);
const P = 'text-slate-600 dark:text-slate-300 leading-relaxed text-[15px]';
const H2 = 'text-xl font-bold text-slate-900 dark:text-white mb-3';
const LINK = 'text-blue-600 dark:text-blue-400 hover:underline';
const EXT = { target: '_blank', rel: 'noopener noreferrer', className: LINK } as const;
const TD = 'px-3 py-2';
const NUM = `${TD} font-mono tabular-nums text-right`;

const resident = { residency: 'resident', hecs: false } as const;
const permanent = (rate: number, hoursPerWeek = 38, hecs = false) =>
  calcHourlyPay({ ...resident, hecs, rate, hoursPerWeek, weeksPaid: 52, casual: false });
const casual = (rate: number, hoursPerWeek = 38) =>
  calcHourlyPay({ ...resident, rate, hoursPerWeek, weeksPaid: CASUAL_DEFAULT_WEEKS, casual: true, loadingIncluded: true });

/** The part of each page that only makes sense for that rate. */
function rateNote(rate: number): { title: string; body: ReactNode } {
  const p = permanent(rate);
  switch (rate) {
    case 25: {
      const min = permanent(MIN_WAGE_HOURLY_2627);
      return {
        title: 'Is $25 an hour legal in 2026–27?',
        body: (
          <>
            <p>
              For most adults, no. The national minimum wage has been {money(MIN_WAGE_HOURLY_2627)} an hour since the first
              full pay period starting on or after 1 July 2026, and even the entry-level award rate for the first six months
              is {money(MIN_WAGE_ENTRY_HOURLY_2627)}. $25 is under both.
            </p>
            <p>
              It can be right for a <a href={FWO_MIN} {...EXT}>junior, an apprentice, a trainee</a> or an employee whose
              disability affects their productivity. If none of those is you, the gap at 38 hours is{' '}
              {money((MIN_WAGE_HOURLY_2627 - rate) * 38)} a week before tax. Over a year the minimum wage would leave
              you {fmtAUD(min.annual.netIncome - p.annual.netIncome)} more after tax. The Fair Work Ombudsman can check
              which rate applies to your job.
            </p>
          </>
        ),
      };
    }
    case 28: {
      const min = permanent(MIN_WAGE_HOURLY_2627);
      return {
        title: 'How far $28 is above the minimum wage',
        body: (
          <>
            <p>
              $28 is {money(rate - MIN_WAGE_HOURLY_2627)} an hour over the national minimum of{' '}
              {money(MIN_WAGE_HOURLY_2627)}. Full time, that is {fmtAUD(p.annual.grossIncome - min.annual.grossIncome)} more
              a year before tax and {fmtAUD(p.annual.netIncome - min.annual.netIncome)} after it. You keep about
              two thirds of the difference, because at this income each extra dollar loses 30 cents to tax, 2 cents to
              the Medicare levy and 1.5 cents of low income tax offset.
            </p>
            <p>
              Check your award before you accept it. The national minimum is the floor for jobs with no award or agreement,
              and many awards set a higher rate for your classification. A casual job built on a $28 base should
              pay <a href="/hourly/35" className={LINK}>$35 an hour</a>.
            </p>
          </>
        ),
      };
    }
    case 30: {
      const sameGross = p.annual.grossIncome / (CASUAL_DEFAULT_WEEKS * 38);
      const sick = p.annual.grossIncome / ((CASUAL_DEFAULT_WEEKS - 2) * 38);
      return {
        title: '$30 permanent or $30 casual: what a casual needs to match it',
        body: (
          <>
            <p>
              A permanent worker on $30 is paid {fmtAUD(p.annual.grossIncome)} for the year, holidays included. A casual who
              takes the same four weeks off has 48 weeks to earn it, which takes {money(sameGross)} an hour. Add ten
              sick days and it takes {money(sick)}.
            </p>
            <p>
              The full 25% loading on a $30 base brings the rate to $37.50, so a properly paid casual comes out ahead
              in cash in a normal year. A casual offered $30 all-in does not: they lose{' '}
              {fmtAUD(p.annual.netIncome - casual(rate).annual.netIncome)} a year after tax against the permanent job, and
              the rate is below the casual minimum.
            </p>
          </>
        ),
      };
    }
    case 32:
      return {
        title: 'Why a raise from $32 is worth a little more after $33.74',
        body: (
          <>
            <p>
              At {fmtAUD(p.annual.grossIncome)} a year you still get {fmtAUD(p.annual.lito)} of the low income tax offset. It
              shrinks by 1.5 cents for each extra dollar and ends at {fmtAUD(LITO_END)}, which is{' '}
              {money(LITO_END / YEAR_HOURS)} an hour full time. Up to there you keep 66.5 cents of each extra dollar. After it
              you keep 68.
            </p>
            <p>
              In practice a rise from $32 to $33 adds {fmtAUD(permanent(33).netWeek - p.netWeek)} a week to a full-timer&rsquo;s
              take-home pay. With a HELP debt nothing changes yet, because repayments start above {fmtAUD(HELP_THRESHOLD)}, or
              about {money(HELP_THRESHOLD / YEAR_HOURS)} an hour.
            </p>
          </>
        ),
      };
    case 35: {
      const extraHours = 20;
      const income = p.annual.grossIncome + extraHours * rate;
      return {
        title: '$35 an hour stops just short of the HELP threshold',
        body: (
          <>
            <p>
              Full time at $35 is {fmtAUD(p.annual.grossIncome)}, only {fmtAUD(HELP_THRESHOLD - p.annual.grossIncome)} under
              the <a href={ATO_HELP} {...EXT}>2026-27 repayment threshold of {fmtAUD(HELP_THRESHOLD)}</a>. A handful of extra
              shifts, a bonus or a rise to {money(Math.ceil((HELP_THRESHOLD / YEAR_HOURS) * 100) / 100)} an hour takes you over it.
            </p>
            <p>
              That is less painful than it sounds. You repay 15 cents of each dollar above the threshold, not a share of
              your whole pay. Work {extraHours} extra hours at $35 in the year and your income is {fmtAUD(income)}; the
              repayment is {fmtAUD(calcHECS(income))}. Without a HELP debt, crossing the line changes nothing.
            </p>
          </>
        ),
      };
    }
    case 40: {
      const help = permanent(rate, 38, true);
      return {
        title: '$40 an hour with a HELP debt, and against the median',
        body: (
          <>
            <p>
              This is the first rate on our list where a full-timer with a student loan repays something:{' '}
              {fmtAUD(help.annual.hecsRepayment)} a year, or {fmtAUD(help.annual.hecsRepayment / 26)} a fortnight. Take-home
              pay drops to {fmtAUD(help.annual.netIncome)}. At 20 hours a week the income is well under the threshold, so
              there is no compulsory repayment.
            </p>
            <p>
              The <a href={ABS_EARNINGS} {...EXT}>ABS median hourly rate</a> was {money(ABS_MEDIAN_HOURLY)} in August 2025. So $40 is{' '}
              {money(ABS_MEDIAN_HOURLY - rate)} below the middle, even though it is{' '}
              {Math.round((rate / MIN_WAGE_HOURLY_2627 - 1) * 100)}% above the minimum wage.
            </p>
          </>
        ),
      };
    }
    case 45: {
      const medianFt = ABS_MEDIAN_WEEKLY_FULL_TIME * 52;
      return {
        title: 'Is $45 an hour good pay?',
        body: (
          <>
            <p>
              It depends which median you use. The <a href={ABS_EARNINGS} {...EXT}>ABS median hourly rate</a> was{' '}
              {money(ABS_MEDIAN_HOURLY)} in August 2025, so $45 is {money(rate - ABS_MEDIAN_HOURLY)} above it. But the median
              full-time employee earned {fmtAUD(ABS_MEDIAN_WEEKLY_FULL_TIME)} a week, or {fmtAUD(medianFt)} a year, and 38 hours at
              $45 is {fmtAUD(medianFt - p.annual.grossIncome)} short of that.
            </p>
            <p>
              The two figures count different people. The hourly one includes part-timers and casuals, and the weekly
              one only full-timers, some of whom work more than 38 hours. If $45 is a casual rate, compare its base of{' '}
              {money(casual(rate).baseRate)} with a permanent offer.
            </p>
          </>
        ),
      };
    }
    case 50: {
      const room = MLS_THRESHOLD - p.annual.grossIncome;
      const over = 106_000;
      return {
        title: 'Overtime at $50 an hour can bring the Medicare levy surcharge',
        body: (
          <>
            <p>
              Full time at $50 is {fmtAUD(p.annual.grossIncome)}. Singles without private hospital cover pay the
              surcharge once their income passes {fmtAUD(MLS_THRESHOLD)}, and you are {fmtAUD(room)} away. That is{' '}
              {Math.round(room / rate)} hours at $50, or about {(room / rate / 52).toFixed(1)} extra hours a week.
            </p>
            <p>
              Unlike income tax, the surcharge applies to the whole income once you cross the line. At {fmtAUD(over)} it costs{' '}
              {fmtAUD(calcMLS(over, 'resident', false))}. If you expect to go over, compare that with the price of basic
              hospital cover in our <a href="/guides/medicare-levy-and-surcharge" className={LINK}>Medicare levy and surcharge guide</a>.
            </p>
          </>
        ),
      };
    }
    default:
      throw new Error(`Write a rateNote before adding /hourly/${rate}`);
  }
}

function describe(rate: number) {
  const p = permanent(rate);
  return {
    title: `$${rate} an Hour After Tax in Australia (2026-27)`,
    description: `$${rate} an hour is ${fmtAUD(p.annual.grossIncome)} a year full time. After 2026-27 tax you keep ${fmtAUD(p.annual.netIncome)}, or ${fmtAUD(p.netWeek)} a week. Casual and 20-hour figures too.`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const rate = Number((await params).rate);
  if (!HOURLY_PAGES.includes(rate)) return {};
  const { title, description } = describe(rate);
  const path = `/hourly/${rate}`;
  return {
    title,
    description,
    ...socialMeta(title, description, path),
    alternates: { canonical: path },
    authors: [{ name: 'Borja Pérez', url: 'https://www.auincometax.com/about' }],
  };
}

export default async function HourlyRatePage({ params }: Props) {
  const rate = Number((await params).rate);
  if (!HOURLY_PAGES.includes(rate)) notFound();

  const p38 = permanent(rate);
  const p20 = permanent(rate, 20);
  const c38 = casual(rate);
  const c20 = casual(rate, 20);
  const help = permanent(rate, 38, true);
  const whm = calcHourlyPay({ rate, hoursPerWeek: 38, weeksPaid: 52, casual: false, residency: 'working-holiday', hecs: false });
  const note = rateNote(rate);
  const loaded = rate * 1.25;
  const casualLegal = rate >= MIN_WAGE_CASUAL_HOURLY_2627;

  const columns: { label: string; r: HourlyPayResult }[] = [
    { label: 'Permanent, 38 h', r: p38 },
    { label: 'Permanent, 20 h', r: p20 },
    { label: 'Casual, 38 h', r: c38 },
    { label: 'Casual, 20 h', r: c20 },
  ];
  const rows: { label: string; v: (r: HourlyPayResult) => string; strong?: boolean }[] = [
    { label: 'Gross per week worked', v: r => fmtAUD(r.grossWeek) },
    { label: 'Take-home per week worked', v: r => fmtAUD(r.netWeek), strong: true },
    { label: 'Take-home per fortnight worked', v: r => fmtAUD(r.netFortnight) },
    { label: 'Gross per year', v: r => fmtAUD(r.annual.grossIncome) },
    { label: 'Income tax and Medicare levy', v: r => fmtAUD(r.annual.netIncomeTax + r.annual.medicareLevy) },
    { label: 'Take-home per year', v: r => fmtAUD(r.annual.netIncome), strong: true },
    { label: 'Take-home per hour', v: r => money(r.netHour) },
    { label: 'Super on top (12%)', v: r => fmtAUD(r.superYear) },
  ];

  const faqs = [
    {
      q: `How much is $${rate} an hour per year in Australia?`,
      a: `Full time (38 hours, 52 paid weeks) it is ${fmtAUD(p38.annual.grossIncome)} before tax and ${fmtAUD(p38.annual.netIncome)} after 2026-27 income tax and Medicare levy, for an Australian resident without a HELP debt.`,
    },
    {
      q: `How much is $${rate} an hour for 20 hours a week?`,
      a: `${fmtAUD(p20.grossWeek)} a week before tax and about ${fmtAUD(p20.netWeek)} after it, if you are paid all year and it is your only job. Over the year that is ${fmtAUD(p20.annual.netIncome)} in your pocket.`,
    },
    {
      q: `Does $${rate} an hour include casual loading?`,
      a: casualLegal
        ? `Ask your employer. If it does, the base rate is ${money(c38.baseRate)} and ${money(c38.loadingPerHour)} is loading. If the 25% is paid on top, you get ${money(loaded)} an hour.`
        : `For an adult casual it should not: $${rate} with the loading inside is below the casual minimum of ${money(MIN_WAGE_CASUAL_HOURLY_2627)}. ${rate >= MIN_WAGE_HOURLY_2627 ? `With 25% on top, the rate becomes ${money(loaded)}.` : `Even with 25% on top (${money(loaded)}) it falls short.`}`,
    },
  ];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.auincometax.com' },
      { '@type': 'ListItem', position: 2, name: 'Hourly to salary calculator', item: 'https://www.auincometax.com/hourly-to-salary-calculator' },
      { '@type': 'ListItem', position: 3, name: `$${rate} an hour`, item: `https://www.auincometax.com/hourly/${rate}` },
    ],
  };

  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3">
            Hourly pay · FY 2026–27
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            ${rate} an hour after tax in Australia
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Full time you keep about <strong className="text-slate-900 dark:text-white">{fmtAUD(p38.netWeek)} a week</strong>, or{' '}
            {fmtAUD(p38.annual.netIncome)} of a {fmtAUD(p38.annual.grossIncome)} year. That is {money(p38.netHour)} for each hour you
            are paid.
          </p>
          <p className="text-xs text-slate-400 mt-3">
            By <a href="/about" className="text-blue-500 hover:underline">Borja Pérez</a> · Updated December 2026
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-10">
        <section>
          <h2 className={H2}>38 hours or 20 hours, permanent or casual</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 text-left">
                  <th className={`${TD} font-semibold`}>${rate} an hour</th>
                  {columns.map(c => (
                    <th key={c.label} className={`${TD} font-semibold text-right`}>{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                {rows.map(row => (
                  <tr key={row.label} className="border-t border-slate-200 dark:border-slate-700">
                    <td className={TD}>{row.label}</td>
                    {columns.map(c => (
                      <td key={c.label} className={`${NUM} ${row.strong ? 'font-bold text-slate-900 dark:text-white' : ''}`}>
                        {row.v(c.r)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Australian resident, only job, tax-free threshold claimed, no HELP debt. Permanent staff are paid 52 weeks.
            The casual columns treat ${rate} as the full rate and count {CASUAL_DEFAULT_WEEKS} weeks, four unpaid weeks off.
          </p>
        </section>

        <section>
          <h2 className={H2}>{note.title}</h2>
          <div className={`space-y-4 ${P}`}>{note.body}</div>
        </section>

        <section>
          <h2 className={H2}>Does ${rate} already include the casual loading?</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              {casualLegal ? (
                <>
                  It can. With the 25% loading inside, ${rate} is a {money(c38.baseRate)} base plus {money(c38.loadingPerHour)}, above
                  the <a href={FWO_WAGE} {...EXT}>casual minimum of {money(MIN_WAGE_CASUAL_HOURLY_2627)}</a>. If the ad quotes
                  ${rate} as the base, you should see {money(loaded)} on your payslip.
                </>
              ) : (
                <>
                  Not for an adult. Taking the 25% loading out of ${rate} leaves a {money(c38.baseRate)} base, and the{' '}
                  <a href={FWO_WAGE} {...EXT}>casual minimum is {money(MIN_WAGE_CASUAL_HOURLY_2627)}</a>, which is{' '}
                  {money(MIN_WAGE_CASUAL_HOURLY_2627 - rate)} more.{' '}
                  {rate >= MIN_WAGE_HOURLY_2627
                    ? `If $${rate} is the base rate, a casual should get ${money(loaded)}.`
                    : `Adding 25% to a $${rate} base gives ${money(loaded)}, still short of that minimum, so it only works where a lower rate is allowed, such as a junior rate.`}
                </>
              )}{' '}
              <a href={FWO_CASUAL} {...EXT}>Casuals</a> don&rsquo;t get paid annual or sick leave. To test your own hours and
              weeks, use the <a href="/hourly-to-salary-calculator" className={LINK}>hourly to salary calculator</a>.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>With a HELP debt or a working holiday visa</h2>
          <p className={P}>
            {help.annual.hecsRepayment > 0
              ? `Full time at $${rate}, a HELP debt takes ${fmtAUD(help.annual.hecsRepayment)} a year, which leaves ${fmtAUD(help.netWeek)} a week.`
              : `Full time at $${rate}, there is no compulsory HELP repayment.`}{' '}
            A <a href="/guides/working-holiday-maker-tax" className={LINK}>working holiday maker</a> has no tax-free threshold, but
            no Medicare levy either: over a full year of 38-hour weeks they keep {fmtAUD(whm.netWeek)} a week,{' '}
            {fmtAUD(Math.abs(whm.netWeek - p38.netWeek))} {whm.netWeek < p38.netWeek ? 'less' : 'more'} than a resident.
          </p>
        </section>

        <section>
          <h2 className={H2}>Frequently asked questions</h2>
          <div className="space-y-5">
            {faqs.map(f => (
              <div key={f.q}>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{f.q}</h3>
                <p className={P}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={H2}>Other hourly rates</h2>
          <div className="flex flex-wrap gap-2">
            {[
              ...HOURLY_PAGES.filter(r => r !== rate).map(r => ({ href: `/hourly/${r}`, label: `$${r} an hour` })),
              { href: '/guides/minimum-wage-after-tax', label: 'Minimum wage after tax' },
              { href: '/weekly-tax-table', label: 'Weekly tax table' },
            ].map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 hover:bg-blue-100 border border-blue-200 dark:border-blue-800 rounded-lg px-3 py-1.5 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </section>

        <section className="text-xs text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-700 pt-6">
          <p>
            Wage rules: <a href={FWO_WAGE} {...EXT}>Fair Work Ombudsman, 1 July 2026</a>, checked 22 December 2026. Tax: ATO
            2026-27 rates, as set out in our <a href="/methodology" className={LINK}>methodology</a>. Yearly tax spread over the
            weeks paid; the tax withheld on a payslip can differ slightly. General information only, not tax or workplace advice. See our{' '}
            <a href="/tax-disclaimer" className={LINK}>tax disclaimer</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
