'use client';

import { useState } from 'react';
import {
  calcQualifyingEarnings,
  MAX_CONTRIBUTION_BASE_2627,
  PAYDAY_SUPER_RANGE,
  paydaySuperDueDate,
  type QualifyingEarningsInput,
} from '@/lib/tax';

/* ------------------------------------------------------------------ *
 * Payday Super calculator: qualifying earnings (QE) for one pay, the
 * 12% super guarantee on it and the date the fund must receive it.
 * Logic and sources in lib/tax.ts.
 * ------------------------------------------------------------------ */

type Cycle = 'weekly' | 'fortnightly' | 'monthly';
type Field = keyof Omit<QualifyingEarningsInput, 'qeYearToDate'>;

const FIELDS: { key: Field; label: string; qe: boolean; hint: string }[] = [
  { key: 'ordinary', label: 'Base pay for ordinary hours', qe: true, hint: 'Before any salary sacrifice.' },
  { key: 'loadings', label: 'Casual loading and shift or public holiday penalties', qe: true, hint: '' },
  { key: 'leave', label: 'Paid annual, sick or long service leave', qe: true, hint: 'Leave taken, or cashed out while you stay employed.' },
  { key: 'commissionsBonuses', label: 'Commissions and bonuses', qe: true, hint: 'All commissions count. A bonus paid only for overtime does not.' },
  { key: 'salarySacrifice', label: 'Salary sacrificed to super from this pay', qe: true, hint: 'Already part of the pay above; it does not reduce the base.' },
  { key: 'overtime', label: 'Overtime outside ordinary hours', qe: false, hint: 'Excluded when your award or agreement sets your ordinary hours.' },
  { key: 'reimbursements', label: 'Expense reimbursements', qe: false, hint: '' },
  { key: 'unusedLeaveOnTermination', label: 'Unused leave paid out when you leave', qe: false, hint: 'Annual and long service leave paid on termination.' },
];

const CYCLE_LABEL: Record<Cycle, string> = { weekly: 'Weekly', fortnightly: 'Fortnightly', monthly: 'Monthly' };

function money(n: number): string {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 2 }).format(n);
}

function longDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

function parseNum(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export default function PaydaySuperCalculator() {
  const [cycle, setCycle] = useState<Cycle>('fortnightly');
  const [values, setValues] = useState<Record<Field, string>>({
    ordinary: '3,000',
    loadings: '0',
    leave: '0',
    commissionsBonuses: '0',
    salarySacrifice: '0',
    overtime: '0',
    reimbursements: '0',
    unusedLeaveOnTermination: '0',
  });
  const [ytd, setYtd] = useState('0');
  const [payday, setPayday] = useState('2027-01-14');
  const [firstContribution, setFirstContribution] = useState(false);

  const input = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, parseNum(v)])) as Record<Field, number>;
  const r = calcQualifyingEarnings({ ...input, qeYearToDate: parseNum(ytd) });

  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(payday);
  const inRange = validDate && payday >= PAYDAY_SUPER_RANGE.from && payday <= PAYDAY_SUPER_RANGE.to;
  const due = inRange ? paydaySuperDueDate(payday, firstContribution) : null;

  const inputCls =
    'w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500';

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 sm:p-6">
      <div className="mb-5">
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-2" id="ps-cycle">
          Pay cycle
        </p>
        <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl" role="group" aria-labelledby="ps-cycle">
          {(Object.keys(CYCLE_LABEL) as Cycle[]).map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setCycle(c)}
              aria-pressed={cycle === c}
              className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                cycle === c
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
              }`}
            >
              {CYCLE_LABEL[c]}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-3">
        What this {cycle === 'monthly' ? 'month' : cycle === 'weekly' ? 'week' : 'fortnight'}&rsquo;s pay includes
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map(f => (
          <label key={f.key} className="block">
            <span className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              <span>{f.label}</span>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  f.qe
                    ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-500'
                }`}
              >
                {f.qe ? 'QE' : 'Not QE'}
              </span>
            </span>
            <input
              inputMode="decimal"
              className={inputCls}
              value={values[f.key]}
              onChange={e => setValues(v => ({ ...v, [f.key]: e.target.value }))}
            />
            {f.hint && <span className="block text-[11px] text-slate-400 mt-1">{f.hint}</span>}
          </label>
        ))}
        <label className="block">
          <span className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
            QE already paid by this employer since 1 July
          </span>
          <input inputMode="decimal" className={inputCls} value={ytd} onChange={e => setYtd(e.target.value)} />
          <span className="block text-[11px] text-slate-400 mt-1">
            Only matters near the ${MAX_CONTRIBUTION_BASE_2627.toLocaleString('en-AU')} yearly cap.
          </span>
        </label>
        <div>
          <label htmlFor="ps-payday" className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
            Payday
          </label>
          <input
            id="ps-payday"
            type="date"
            min={PAYDAY_SUPER_RANGE.from}
            max={PAYDAY_SUPER_RANGE.to}
            className={inputCls}
            value={payday}
            onChange={e => setPayday(e.target.value)}
          />
          <label className="mt-2 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={firstContribution}
              onChange={e => setFirstContribution(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
            />
            New employee, rehired, or first payment to a new fund
          </label>
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3" aria-live="polite">
        <div className="rounded-xl bg-slate-50 dark:bg-slate-900 p-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">Qualifying earnings (QE)</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white font-mono tabular-nums">{money(r.qualifyingEarnings)}</p>
          <p className="text-[11px] text-slate-400 mt-1">Left out: {money(r.excluded)}</p>
        </div>
        <div className="rounded-xl bg-blue-50 dark:bg-blue-950 p-4">
          <p className="text-xs text-blue-700 dark:text-blue-300">Super guarantee (12%)</p>
          <p className="text-2xl font-bold text-blue-900 dark:text-white font-mono tabular-nums">{money(r.superGuarantee)}</p>
          <p className="text-[11px] text-blue-700/70 dark:text-blue-300/70 mt-1">
            {r.capReached
              ? `Capped: 12% of ${money(r.qeForSg)}, the QE left under the yearly cap.`
              : `Total to your fund with salary sacrifice: ${money(r.totalToFund)}`}
          </p>
        </div>
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950 p-4">
          <p className="text-xs text-emerald-700 dark:text-emerald-300">Fund must receive it by</p>
          {due ? (
            <>
              <p className="text-lg font-bold text-emerald-900 dark:text-white leading-snug">{longDate(due)}</p>
              <p className="text-[11px] text-emerald-700/70 dark:text-emerald-300/70 mt-1">
                {firstContribution ? '20' : '7'} business days after payday
              </p>
            </>
          ) : (
            <p className="text-sm text-emerald-900 dark:text-emerald-200 mt-1">
              Pick a payday between 1 July 2026 and 30 June 2027.
            </p>
          )}
        </div>
      </div>
      <p className="text-[11px] text-slate-400 mt-4">
        Business days skip weekends and any public holiday that covers a whole state or territory, wherever
        the employer is. Holidays that only cover part of a state are not skipped, so the date is never later
        than the legal deadline. Bonuses or back pay paid outside the normal pay cycle are due 7 business days
        after the next regular payday.
      </p>
    </div>
  );
}
