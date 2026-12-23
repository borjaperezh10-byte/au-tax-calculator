'use client';

import { useCallback, useState } from 'react';
import NextSteps from '@/components/NextSteps';
import QuickAmounts from '@/components/QuickAmounts';
import Toggle from '@/components/Toggle';
import { useHandedOffSalary } from '@/lib/salary-handoff';
import { compareTaxCuts, fmtAUD, type TaxCutYear, type TaxCutYearResult } from '@/lib/tax';

/* ------------------------------------------------------------------ *
 * Tax cuts calculator: the same salary under the 2025-26, 2026-27 and
 * 2027-28 rules. Logic, sources and assumptions in lib/tax.ts.
 * ------------------------------------------------------------------ */

const SLIDER = { min: 30_000, max: 250_000, step: 1_000 };

const YEAR_NOTE: Record<TaxCutYear, { label: string; note: string }> = {
  '2025-26': { label: '2025–26', note: 'Before the changes: 16% rate' },
  '2026-27': { label: '2026–27', note: 'Now: 15% rate, $1,000 deduction' },
  '2027-28': { label: '2027–28', note: 'From 1 July 2027: 14% rate, $250 offset' },
};

function parseNum(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

/** Whole dollars, without "-$0" for amounts that round to nothing. */
const money = (n: number) => fmtAUD(Math.round(n) || 0);
const minus = (n: number) => (Math.round(n) > 0 ? `−${money(n)}` : '$0');

export default function TaxCutsCalculator() {
  const [salaryStr, setSalaryStr] = useState('80,000');
  const [expensesStr, setExpensesStr] = useState('0');
  const [help, setHelp] = useState(false);
  useHandedOffSalary(useCallback((n: number) => setSalaryStr(n.toLocaleString('en-AU')), []));

  const salary = parseNum(salaryStr);
  const workExpenses = parseNum(expensesStr);
  const years = compareTaxCuts({ salary, workExpenses, help });
  const [, now, next] = years;

  const rows: { label: string; value: (y: TaxCutYearResult) => string; strong?: boolean }[] = [
    { label: 'Work deduction used', value: y => money(y.deduction) },
    { label: 'Taxable income', value: y => money(y.taxableIncome) },
    { label: 'Tax before offsets', value: y => money(y.grossTax) },
    { label: 'Low income tax offset', value: y => minus(y.lito) },
    { label: 'Working Australians tax offset', value: y => (y.year === '2027-28' ? minus(y.wato) : 'n/a') },
    { label: 'Medicare levy', value: y => money(y.medicareLevy) },
    { label: 'Income tax and Medicare levy', value: y => money(y.totalTax), strong: true },
    ...(help ? [{ label: 'HELP repayment', value: (y: TaxCutYearResult) => money(y.help) }] : []),
    { label: 'Take-home pay', value: y => money(y.takeHome), strong: true },
  ];

  const parts: { label: string; value: (y: TaxCutYearResult) => string; strong?: boolean }[] = [
    { label: 'Lower rate on $18,201 to $45,000', value: y => money(y.saving.rate) },
    { label: '$1,000 standard deduction', value: y => money(y.saving.deduction) },
    { label: '$250 Working Australians tax offset', value: y => (y.year === '2027-28' ? money(y.saving.wato) : 'n/a') },
    { label: 'Total tax saved a year', value: y => money(y.saving.total), strong: true },
  ];

  const inputCls =
    'w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 pl-7 pr-3 py-2 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500';
  const labelCls = 'block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1';
  const th = 'px-1.5 sm:px-3 py-2 font-semibold text-slate-600 dark:text-slate-300';
  const cell = 'px-1.5 sm:px-3 py-2 text-right font-mono tabular-nums whitespace-nowrap';

  const yearTable = (title: string, body: typeof rows, cols: TaxCutYearResult[]) => (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full text-xs sm:text-sm border border-slate-200 dark:border-slate-700">
        <caption className="text-left text-sm font-semibold text-slate-900 dark:text-white pb-2">{title}</caption>
        <thead>
          <tr className="bg-slate-50 dark:bg-slate-900">
            <th scope="col" className={`${th} text-left`}>Per year</th>
            {cols.map(y => (
              <th key={y.year} scope="col" className={`${th} text-right whitespace-nowrap`}>{YEAR_NOTE[y.year].label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="text-slate-700 dark:text-slate-300">
          {body.map(r => (
            <tr
              key={r.label}
              className={`border-t border-slate-200 dark:border-slate-700 ${r.strong ? 'font-semibold text-slate-900 dark:text-white' : ''}`}
            >
              <th scope="row" className={`px-1.5 sm:px-3 py-2 text-left ${r.strong ? 'font-semibold' : 'font-normal'}`}>{r.label}</th>
              {cols.map(y => (
                <td key={y.year} className={cell}>{r.value(y)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  let deductionNote: string;
  if (workExpenses > 1_000) {
    deductionNote = `You are better off claiming your actual ${money(workExpenses)} of expenses than the $1,000 standard deduction. You need written evidence for all of them, and the standard deduction adds nothing on top.`;
  } else if (workExpenses === 1_000) {
    deductionNote = 'Your expenses equal the $1,000 standard deduction, so the tax is the same either way. Taking the standard deduction means no receipts.';
  } else if (workExpenses === 0) {
    deductionNote = 'The standard deduction gives you up to $1,000 without receipts. You claimed nothing before, so all of it is new.';
  } else {
    deductionNote = `The standard deduction gives you up to $1,000 without receipts. It replaces your ${money(workExpenses)} claim, so only the difference is new.`;
  }

  return (
    <div className="space-y-6">
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 sm:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="tc-salary" className={labelCls}>Salary before tax, per year</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">$</span>
            <input
              id="tc-salary"
              inputMode="decimal"
              className={inputCls}
              value={salaryStr}
              onChange={e => setSalaryStr(e.target.value)}
            />
          </div>
          <input
            type="range"
            aria-label="Salary slider"
            aria-valuetext={money(salary)}
            className="mt-3 w-full accent-blue-600"
            {...SLIDER}
            value={Math.min(SLIDER.max, Math.max(SLIDER.min, salary))}
            onChange={e => setSalaryStr(Number(e.target.value).toLocaleString('en-AU'))}
          />
          <div className="flex justify-between text-xs text-slate-400">
            <span>$30,000</span>
            <span>$250,000</span>
          </div>
          <QuickAmounts
            label="Quick salary amounts"
            value={salary}
            onPick={n => setSalaryStr(n.toLocaleString('en-AU'))}
            options={[50_000, 80_000, 100_000, 120_000, 150_000].map(n => ({ value: n, label: `$${n / 1000}K` }))}
          />
        </div>
        <div>
          <label htmlFor="tc-expenses" className={labelCls}>Work expenses you usually claim</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">$</span>
            <input
              id="tc-expenses"
              inputMode="decimal"
              className={inputCls}
              value={expensesStr}
              onChange={e => setExpensesStr(e.target.value)}
              aria-describedby="tc-expenses-hint"
            />
          </div>
          <QuickAmounts
            label="Quick work expenses"
            value={workExpenses}
            onPick={n => setExpensesStr(n.toLocaleString('en-AU'))}
            options={[0, 300, 1_000, 2_000].map(n => ({ value: n, label: `$${n.toLocaleString('en-AU')}` }))}
          />
          <p id="tc-expenses-hint" className="text-xs text-slate-400 mt-1">
            Uniforms, tools, laundry, working from home, car and similar. Leave out union fees, donations
            and tax agent fees: you claim those on top in every year.
          </p>
          <div className="mt-3">
            <Toggle id="tc-help" checked={help} onChange={setHelp} name="HECS / HELP debt" desc="Shows your repayment in each year" />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3" aria-live="polite">
        {years.map(y => {
          const isBase = y.year === '2025-26';
          return (
            <div
              key={y.year}
              className={`rounded-xl p-4 ${isBase ? 'bg-slate-50 dark:bg-slate-900' : 'bg-emerald-50 dark:bg-emerald-950'}`}
            >
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{YEAR_NOTE[y.year].label}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{YEAR_NOTE[y.year].note}</p>
              <p className="mt-3 text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">
                {money(y.totalTax)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">income tax and Medicare levy</p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                Take-home <span className="font-mono font-semibold tabular-nums">{money(y.takeHome)}</span>
              </p>
              <p
                className={`mt-1 text-sm font-semibold ${isBase ? 'text-slate-500 dark:text-slate-400' : 'text-emerald-700 dark:text-emerald-300'}`}
              >
                {isBase ? 'Starting point' : `${money(y.saving.total)} less than 2025–26`}
              </p>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{deductionNote}</p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        Going from 2026–27 to 2027–28 saves you another{' '}
        <strong className="text-slate-900 dark:text-white">{money(now.totalTax - next.totalTax)}</strong> a year.
      </p>

      {yearTable('Where the saving comes from, compared with 2025–26', parts, [now, next])}

      <details className="mt-4">
        <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-blue-700 dark:text-blue-300">
          Show the full calculation for each year
        </summary>
        {yearTable('Your tax in each year', rows, years)}
      </details>

      <p className="text-xs text-slate-400 mt-4">
        Estimate for an Australian resident for the full year whose only income is salary or wages, with private
        hospital cover (no Medicare levy surcharge). Figures are rounded to the dollar.
        {help &&
          ' HELP is shown apart because it pays off your own debt. The 2027–28 repayment uses the 2026–27 thresholds, as the new ones are not published yet.'}
      </p>
    </div>
    <NextSteps
      steps={[
        { href: '/', salary, kicker: 'Take-home pay', title: 'See your full pay breakdown', blurb: 'This salary per week, fortnight and month, with super and salary sacrifice.' },
        { href: '/hecs-help-repayment', salary, kicker: 'HECS-HELP', title: 'Work out your repayment', blurb: 'The yearly repayment on this income and how long your loan would take to clear.' },
        { href: '/guides/instant-1000-work-deduction', kicker: 'Guide', title: 'The $1,000 work deduction', blurb: 'Who can claim it and when your actual expenses are worth more.' },
      ]}
    />
    </div>
  );
}
