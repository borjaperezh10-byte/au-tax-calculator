'use client';

import { useState } from 'react';
import NextSteps from '@/components/NextSteps';
import { salaryHref } from '@/lib/salary-link';
import {
  calcHourlyPay,
  CASUAL_DEFAULT_WEEKS,
  fmtAUD,
  FULL_TIME_HOURS,
  MIN_WAGE_CASUAL_HOURLY_2627,
  MIN_WAGE_HOURLY_2627,
  type ResidencyType,
} from '@/lib/tax';

/* Hourly rate to take-home pay, permanent or casual. Logic and sources in lib/tax.ts. */

const RESIDENCY: { key: ResidencyType; label: string }[] = [
  { key: 'resident', label: 'Australian resident' },
  { key: 'working-holiday', label: 'Working holiday (417/462)' },
  { key: 'non-resident', label: 'Foreign resident' },
];

function money(n: number): string {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 2 }).format(n);
}

function parseNum(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

const INPUT =
  'w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500';
const LABEL = 'block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1';
const HINT = 'block text-[11px] text-slate-400 mt-1';

export default function HourlyPayCalculator() {
  const [rateStr, setRateStr] = useState('30');
  const [hoursStr, setHoursStr] = useState(String(FULL_TIME_HOURS));
  const [casual, setCasual] = useState(false);
  const [loadingIncluded, setLoadingIncluded] = useState(true);
  const [weeksStr, setWeeksStr] = useState('52');
  const [residency, setResidency] = useState<ResidencyType>('resident');
  const [hecs, setHecs] = useState(false);

  const hours = Math.min(168, parseNum(hoursStr));
  const weeks = Math.min(52, parseNum(weeksStr));
  const isWhm = residency === 'working-holiday';
  const r = calcHourlyPay({
    rate: parseNum(rateStr),
    hoursPerWeek: hours,
    weeksPaid: weeks,
    casual,
    loadingIncluded,
    residency,
    hecs: hecs && !isWhm,
  });
  const minimum = casual ? MIN_WAGE_CASUAL_HOURLY_2627 : MIN_WAGE_HOURLY_2627;
  // Compare in whole cents: 26.44 x 1.25 is a hair above 33.05 in floating point.
  const belowMinimum = r.paidRate > 0 && Math.round(r.paidRate * 100) < Math.round(minimum * 100);

  const setType = (c: boolean) => {
    setCasual(c);
    setWeeksStr(String(c ? CASUAL_DEFAULT_WEEKS : 52));
  };

  const results = [
    { label: 'Per hour paid', gross: r.paidRate, net: r.netHour, exact: true },
    { label: 'Per week worked', gross: r.grossWeek, net: r.netWeek },
    { label: 'Per fortnight worked', gross: r.grossWeek * 2, net: r.netFortnight },
    { label: 'Per month (average)', gross: r.annual.grossIncome / 12, net: r.netMonth },
    { label: 'Per year', gross: r.annual.grossIncome, net: r.annual.netIncome },
  ];

  return (
    <div className="space-y-6">
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 sm:p-6">
      <div className="grid grid-cols-2 gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl mb-5" role="group" aria-label="Employment type">
        {[
          { v: false, label: 'Permanent (full or part-time)' },
          { v: true, label: 'Casual' },
        ].map(o => (
          <button
            key={o.label}
            type="button"
            aria-pressed={casual === o.v}
            onClick={() => setType(o.v)}
            className={`min-h-11 px-1 text-xs font-semibold rounded-lg transition-all ${
              casual === o.v
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className={LABEL}>Hourly rate ($, before tax)</span>
          <input inputMode="decimal" className={INPUT} value={rateStr} onChange={e => setRateStr(e.target.value)} />
        </label>
        <label className="block">
          <span className={LABEL}>Hours per week</span>
          <input inputMode="decimal" className={INPUT} value={hoursStr} onChange={e => setHoursStr(e.target.value)} />
          <span className={HINT}>Full time is 38.</span>
        </label>
        <label className="block">
          <span className={LABEL}>Paid weeks per year</span>
          <input inputMode="decimal" className={INPUT} value={weeksStr} onChange={e => setWeeksStr(e.target.value)} />
          <span className={HINT}>
            {casual ? '48 leaves four weeks off without pay.' : '52, because your leave is paid.'}
          </span>
        </label>
        <label className="block">
          <span className={LABEL}>Tax status</span>
          <select className={INPUT} value={residency} onChange={e => setResidency(e.target.value as ResidencyType)}>
            {RESIDENCY.map(o => (
              <option key={o.key} value={o.key}>{o.label}</option>
            ))}
          </select>
        </label>
        <div className="sm:col-span-2 flex flex-col justify-end text-sm text-slate-600 dark:text-slate-300">
          {casual && (
            <label className="flex min-h-11 items-center gap-3">
              <input type="checkbox" className="h-5 w-5 flex-shrink-0" checked={loadingIncluded} onChange={e => setLoadingIncluded(e.target.checked)} />
              My rate already includes the 25% casual loading
            </label>
          )}
          {!isWhm && (
            <label className="flex min-h-11 items-center gap-3">
              <input type="checkbox" className="h-5 w-5 flex-shrink-0" checked={hecs} onChange={e => setHecs(e.target.checked)} />
              I have a HECS/HELP debt
            </label>
          )}
        </div>
      </div>

      <div className="overflow-x-auto mt-6" aria-live="polite">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
              <th className="px-3 py-2 font-medium" />
              <th className="px-3 py-2 font-medium text-right">Before tax</th>
              <th className="px-3 py-2 font-medium text-right">Take-home</th>
            </tr>
          </thead>
          <tbody>
            {results.map(row => (
              <tr key={row.label} className="border-t border-slate-200 dark:border-slate-700">
                <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{row.label}</td>
                <td className="px-3 py-2 font-mono tabular-nums text-right text-slate-700 dark:text-slate-300">
                  {row.exact ? money(row.gross) : fmtAUD(row.gross)}
                </td>
                <td className="px-3 py-2 font-mono tabular-nums text-right font-bold text-slate-900 dark:text-white">
                  {row.exact ? money(row.net) : fmtAUD(row.net)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
        Yearly deductions: {fmtAUD(r.annual.netIncomeTax)} income tax
        {residency === 'resident' && <>, {fmtAUD(r.annual.medicareLevy)} Medicare levy</>}
        {hecs && !isWhm && <>, {fmtAUD(r.annual.hecsRepayment)} HELP repayment</>}. Super on top:{' '}
        {fmtAUD(r.superYear)} a year (12%).
      </p>

      {casual && r.paidRate > 0 && (
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          <strong className="text-slate-900 dark:text-white">Casual loading:</strong> {money(r.paidRate)} an hour is a{' '}
          {money(r.baseRate)} base plus {money(r.loadingPerHour)} of loading, about{' '}
          {fmtAUD(r.loadingPerHour * r.hoursPaid)} a year before tax. In exchange you get no paid annual leave and no
          paid sick leave.
        </p>
      )}

      {belowMinimum && (
        <p className="mt-3 border-l-4 border-amber-400 bg-amber-50 dark:bg-amber-950/40 pl-4 py-3 rounded-r text-sm text-slate-700 dark:text-slate-300">
          {money(r.paidRate)} is below the {casual ? 'casual ' : ''}national minimum wage of {money(minimum)} an hour for
          adults. Lower rates can apply to juniors, apprentices and trainees, among others.
        </p>
      )}

      {hours > FULL_TIME_HOURS && (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Hours above {FULL_TIME_HOURS} a week are counted at the same rate and with super. Overtime often pays more, and
          super is usually not due on it.
        </p>
      )}

      <p className="mt-4 text-xs text-slate-400">
        Estimate for 2026-27, based on the tax for the whole year spread over the weeks you are paid. It assumes this is
        your only income and you have private hospital cover if you earn above $105,000.
      </p>
    </div>
    <NextSteps
      steps={[
        isWhm
          ? { href: '/88-days-calculator', kicker: 'Visa 417 and 462', title: 'Count your 88 days', blurb: 'Log your regional jobs and check the 28 February 2027 cutoff.' }
          : { href: salaryHref('/', r.annual.grossIncome), kicker: 'Full year', title: 'See the full pay breakdown', blurb: 'This yearly pay with salary sacrifice, deductions and super.' },
        residency === 'resident'
          ? { href: salaryHref('/tax-cuts-calculator', r.annual.grossIncome), kicker: 'Tax cuts', title: 'Compare with 2027–28', blurb: 'What the 14% rate and the $250 offset change on this pay.' }
          : { href: '/tax-brackets', kicker: 'Rates', title: 'See the 2026–27 brackets', blurb: 'The rates behind this result.' },
        { href: '/payday-super-calculator', kicker: 'Super', title: 'Check your Payday Super', blurb: 'The 12% super on one pay and the date your fund must receive it.' },
      ]}
    />
    </div>
  );
}
