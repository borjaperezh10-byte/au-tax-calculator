'use client';

import { useState } from 'react';
import { calcDasp, superFromWages } from '@/lib/tax';

/* Tax withheld from a Departing Australia Superannuation Payment, one fund at a time.
 * Logic and ATO sources: calcDasp and superFromWages in lib/tax.ts. */

function money(n: number): string {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', minimumFractionDigits: 2 }).format(n);
}

function parse(v: string): number {
  return parseFloat(v.replace(/[^0-9.]/g, '')) || 0;
}

const LABEL = 'mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300';

function MoneyField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className={LABEL}>{label}</span>
      <span className="relative block">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400" aria-hidden="true">$</span>
        <input
          inputMode="decimal"
          autoComplete="off"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-7 pr-3 font-mono text-sm tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
        />
      </span>
    </label>
  );
}

function Choice<T extends string>({ label, value, options, onChange }: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <p className={LABEL}>{label}</p>
      <div className="grid grid-cols-2 gap-2">
        {options.map(o => (
          <button
            key={o.value}
            type="button"
            onClick={() => onChange(o.value)}
            aria-pressed={value === o.value}
            className={`rounded-xl border-2 px-2 py-2 text-xs font-medium transition-all ${
              value === o.value
                ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                : 'border-slate-200 text-slate-600 hover:border-slate-300 dark:border-slate-600 dark:text-slate-300'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function DaspCalculator() {
  const [visa, setVisa] = useState<'whm' | 'other'>('whm');
  const [from, setFrom] = useState<'balance' | 'wages'>('balance');
  const [taxed, setTaxed] = useState('5,000');
  const [taxFree, setTaxFree] = useState('0');
  const [untaxed, setUntaxed] = useState('0');
  const [wages, setWages] = useState('40,000');

  const whm = visa === 'whm';
  const estimate = superFromWages(parse(wages));
  const { payment, tax, net } = calcDasp(
    from === 'wages'
      ? { taxFree: 0, taxed: estimate.balance, untaxed: 0, whm }
      : { taxFree: parse(taxFree), taxed: parse(taxed), untaxed: parse(untaxed), whm },
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div className="space-y-4">
        <Choice
          label="Does this fund hold super from a 417 or 462 visa?"
          value={visa}
          onChange={setVisa}
          options={[
            { value: 'whm', label: 'Yes, all or some of it' },
            { value: 'other', label: 'No, another temporary visa' },
          ]}
        />
        <Choice
          label="Start from"
          value={from}
          onChange={setFrom}
          options={[
            { value: 'balance', label: 'My fund’s statement' },
            { value: 'wages', label: 'My wages (estimate)' },
          ]}
        />
        {from === 'wages' ? (
          <div>
            <MoneyField label="Total wages before tax in Australia" value={wages} onChange={setWages} />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              12% super is {money(estimate.contributions)}; about {money(estimate.balance)} is left after the 15%
              contributions tax in the fund. Fees, insurance and investment returns are not included.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            <MoneyField label="Taxable: taxed element" value={taxed} onChange={setTaxed} />
            <MoneyField label="Taxable: untaxed element" value={untaxed} onChange={setUntaxed} />
            <MoneyField label="Tax-free component" value={taxFree} onChange={setTaxFree} />
          </div>
        )}
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2" aria-live="polite">
        <div className="rounded-xl bg-blue-50 p-4 dark:bg-blue-950">
          <dt className="text-xs text-blue-700 dark:text-blue-300">Tax withheld from {money(payment)}</dt>
          <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-blue-900 dark:text-white">{money(tax)}</dd>
        </div>
        <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950">
          <dt className="text-xs text-emerald-700 dark:text-emerald-300">You receive</dt>
          <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-900 dark:text-white">{money(net)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        {whm
          ? '65% of the taxable component. If the fund holds any contributions from your working holiday visa, that rate covers all of it.'
          : '35% of the taxed element and 45% of the untaxed element.'}{' '}
        Work out each fund separately. Most employer super is in the taxed element.
      </p>
    </div>
  );
}
