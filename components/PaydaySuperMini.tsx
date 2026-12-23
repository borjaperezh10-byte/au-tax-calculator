'use client';

import { useState } from 'react';
import DateInput from '@/components/DateInput';
import { calcQualifyingEarnings, PAYDAY_SUPER_RANGE, paydaySuperDueDate } from '@/lib/tax';

/* Two-field version of the Payday Super calculator for the guide. Same logic (lib/tax.ts). */

function money(n: number): string {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 2 }).format(n);
}

function longDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export default function PaydaySuperMini() {
  const [pay, setPay] = useState('3,000');
  const [payday, setPayday] = useState('2027-01-14');

  const ordinary = parseFloat(pay.replace(/[^0-9.]/g, '')) || 0;
  const { superGuarantee } = calcQualifyingEarnings({
    ordinary,
    loadings: 0,
    leave: 0,
    commissionsBonuses: 0,
    salarySacrifice: 0,
    overtime: 0,
    reimbursements: 0,
    unusedLeaveOnTermination: 0,
    qeYearToDate: 0,
  });
  const inRange =
    /^\d{4}-\d{2}-\d{2}$/.test(payday) && payday >= PAYDAY_SUPER_RANGE.from && payday <= PAYDAY_SUPER_RANGE.to;

  const label = 'mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300';
  const input =
    'w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-3 font-mono text-sm tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white';

  return (
    <section
      aria-labelledby="ps-mini-title"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800"
    >
      <p id="ps-mini-title" className="mb-4 font-semibold text-slate-900 dark:text-white">Check one pay</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Pay for ordinary hours, before tax</span>
          <span className="relative block">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400" aria-hidden="true">$</span>
            <input inputMode="decimal" autoComplete="off" className={`${input} pl-7`} value={pay} onChange={e => setPay(e.target.value)} />
          </span>
        </label>
        <label className="block">
          <span className={label}>Payday</span>
          <DateInput className={`${input} pl-3`} value={payday} onChange={setPayday} min={PAYDAY_SUPER_RANGE.from} max={PAYDAY_SUPER_RANGE.to} />
        </label>
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-950">
          <dt className="text-xs text-blue-700 dark:text-blue-300">Super your employer pays (12%)</dt>
          <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-blue-900 dark:text-white">{money(superGuarantee)}</dd>
        </div>
        <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950">
          <dt className="text-xs text-emerald-700 dark:text-emerald-300">Your fund must receive it by</dt>
          <dd className="mt-1 text-lg font-bold leading-snug text-emerald-900 dark:text-white">
            {inRange ? longDate(paydaySuperDueDate(payday, false)) : 'Pick a payday between 1 July 2026 and 30 June 2027'}
          </dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        7 business days after payday. New employees and first payments to a new fund get longer.{' '}
        <a href="/payday-super-calculator" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
          Add overtime, bonuses, leave or salary sacrifice in the full calculator
        </a>
        .
      </p>
    </section>
  );
}
