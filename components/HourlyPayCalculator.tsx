'use client';

import { useState } from 'react';
import IncomeBar from '@/components/IncomeBar';
import NextSteps from '@/components/NextSteps';
import QuickAmounts from '@/components/QuickAmounts';
import Toggle from '@/components/Toggle';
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

const RESIDENCY: { key: ResidencyType; label: string; title: string }[] = [
  { key: 'resident', label: '🇦🇺 AU Resident', title: 'Australian tax resident' },
  { key: 'non-resident', label: 'Non-Resident', title: 'Foreign resident for tax purposes' },
  { key: 'working-holiday', label: '🎒 Working Holiday', title: 'Visa subclass 417 or 462' },
];

const PANEL = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800';
const KICKER = 'mb-4 text-xs font-semibold uppercase tracking-widest text-slate-400';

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
const HINT = 'block text-xs text-slate-400 mt-1';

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
  const rate = parseNum(rateStr);
  const r = calcHourlyPay({
    rate,
    hoursPerWeek: hours,
    weeksPaid: weeks,
    casual,
    loadingIncluded,
    residency,
    hecs: hecs && !isWhm,
  });
  const minimum = casual ? MIN_WAGE_CASUAL_HOURLY_2627 : MIN_WAGE_HOURLY_2627;
  // The lowest legal value for the figure being typed: a casual base rate has no loading in it.
  const typedMinimum = casual && loadingIncluded ? MIN_WAGE_CASUAL_HOURLY_2627 : MIN_WAGE_HOURLY_2627;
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
    <div className="grid gap-5 md:grid-cols-2">
      {/* Input */}
      <div className={PANEL}>
        <p className={KICKER}>Your job</p>
        <div className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-900" role="group" aria-label="Employment type">
          {[
            { v: false, label: 'Permanent' },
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

        <label htmlFor="hp-rate" className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">Hourly rate before tax</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-semibold text-slate-400" aria-hidden="true">$</span>
          <input
            id="hp-rate"
            inputMode="decimal"
            autoComplete="off"
            className="w-full rounded-xl border-2 border-slate-200 bg-slate-50 py-3.5 pl-9 pr-4 font-mono text-2xl font-semibold text-slate-900 transition-colors focus:border-blue-500 focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            value={rateStr}
            onChange={e => setRateStr(e.target.value)}
          />
        </div>
        <QuickAmounts
          label="Quick hourly rates"
          value={rate}
          onPick={n => setRateStr(String(n))}
          options={[
            { value: typedMinimum, label: `$${typedMinimum} min` },
            ...[30, 35, 40, 50].filter(n => n > typedMinimum).map(n => ({ value: n, label: `$${n}` })),
          ]}
        />

        {belowMinimum && (
          <p className="mt-3 rounded-r border-l-4 border-amber-400 bg-amber-50 py-3 pl-4 pr-3 text-sm text-slate-700 dark:bg-amber-950/40 dark:text-slate-300">
            {money(r.paidRate)} is below the {casual ? 'casual ' : ''}national minimum wage of {money(minimum)} an hour for
            adults. Lower rates can apply to juniors, apprentices and trainees, among others.
          </p>
        )}

        {casual && (
          <div className="mt-3">
            <Toggle
              id="hp-loading"
              checked={loadingIncluded}
              onChange={setLoadingIncluded}
              name="My rate already includes the 25% loading"
              desc={loadingIncluded ? 'Switch off if this is your base rate.' : `We add 25%: you are paid ${money(r.paidRate)} an hour.`}
            />
          </div>
        )}

        <div className="mt-5 grid grid-cols-2 gap-3">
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
        </div>

        <p className="mb-2 mt-5 text-sm font-medium text-slate-600 dark:text-slate-300" id="hp-residency">Tax residency</p>
        <div className="grid grid-cols-3 gap-2" role="group" aria-labelledby="hp-residency">
          {RESIDENCY.map(o => (
            <button
              key={o.key}
              type="button"
              title={o.title}
              aria-pressed={residency === o.key}
              onClick={() => setResidency(o.key)}
              className={`min-h-11 rounded-xl border-2 py-2 text-xs font-medium transition-all ${
                residency === o.key
                  ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                  : 'border-slate-200 text-slate-500 hover:border-slate-300 dark:border-slate-600 dark:text-slate-300'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>

        {!isWhm && (
          <div className="mt-3">
            <Toggle id="hp-hecs" checked={hecs} onChange={setHecs} name="HECS / HELP debt" desc="Repayment taken out by your employer" />
          </div>
        )}
      </div>

      {/* Results */}
      <div className={PANEL}>
        <p className={KICKER}>Your take-home pay</p>
        <div className="mb-5 rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-5 text-center dark:bg-emerald-950">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">Take-home pay</p>
          <p className="font-mono text-4xl font-bold leading-none text-emerald-700 dark:text-emerald-300" aria-live="polite" aria-atomic="true">
            {fmtAUD(r.annual.netIncome)}
          </p>
          <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-400">per year, from {fmtAUD(r.annual.grossIncome)} before tax</p>
          <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-emerald-200 pt-3 dark:border-emerald-800">
            {[
              { label: 'Per hour', value: money(r.netHour) },
              { label: 'Per week', value: fmtAUD(r.netWeek) },
              { label: 'Per fortnight', value: fmtAUD(r.netFortnight) },
            ].map(x => (
              <div key={x.label}>
                <dt className="text-xs text-emerald-700 dark:text-emerald-400">{x.label}</dt>
                <dd className="font-mono text-sm font-bold tabular-nums text-emerald-800 dark:text-emerald-200">{x.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <IncomeBar
          total={r.annual.grossIncome}
          segments={[
            { label: 'Take-home', amount: r.annual.netIncome, color: 'bg-emerald-500' },
            { label: 'Tax', amount: r.annual.netIncomeTax, color: 'bg-red-500' },
            ...(residency === 'resident' ? [{ label: 'Medicare', amount: r.annual.medicareLevy, color: 'bg-blue-500' }] : []),
            ...(hecs && !isWhm ? [{ label: 'HECS', amount: r.annual.hecsRepayment, color: 'bg-violet-500' }] : []),
          ]}
        />

        <div className="overflow-x-auto" aria-live="polite">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
                <th className="px-2 py-2 font-medium" />
                <th className="px-2 py-2 font-medium text-right">Before tax</th>
                <th className="px-2 py-2 font-medium text-right">Take-home</th>
              </tr>
            </thead>
            <tbody>
              {results.map(row => (
                <tr key={row.label} className="border-t border-slate-200 dark:border-slate-700">
                  <td className="px-2 py-2 text-slate-700 dark:text-slate-300">{row.label}</td>
                  <td className="px-2 py-2 font-mono tabular-nums text-right text-slate-700 dark:text-slate-300">
                    {row.exact ? money(row.gross) : fmtAUD(row.gross)}
                  </td>
                  <td className="px-2 py-2 font-mono tabular-nums text-right font-bold text-slate-900 dark:text-white">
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
    </div>
    <NextSteps
      steps={[
        isWhm
          ? { href: '/88-days-calculator', kicker: 'Visa 417 and 462', title: 'Count your 88 days', blurb: 'Log your regional jobs and check the 28 February 2027 cutoff.' }
          : { href: '/', salary: r.annual.grossIncome, kicker: 'Full year', title: 'See the full pay breakdown', blurb: 'This yearly pay with salary sacrifice, deductions and super.' },
        residency === 'resident'
          ? { href: '/tax-cuts-calculator', salary: r.annual.grossIncome, kicker: 'Tax cuts', title: 'Compare with 2027–28', blurb: 'What the 14% rate and the $250 offset change on this pay.' }
          : { href: '/tax-brackets', kicker: 'Rates', title: 'See the 2026–27 brackets', blurb: 'The rates behind this result.' },
        { href: '/payday-super-calculator', kicker: 'Super', title: 'Check your Payday Super', blurb: 'The 12% super on one pay and the date your fund must receive it.' },
      ]}
    />
    </div>
  );
}
