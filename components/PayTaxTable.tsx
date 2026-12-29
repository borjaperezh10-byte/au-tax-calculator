'use client';

import { useState } from 'react';
import {
  calcWithholdingRow,
  fmtAUD,
  payTableAmounts,
  withholdingScale,
  type PayPeriod,
  type WithholdingOptions,
  type WithholdingResidency,
} from '@/lib/tax';
import CopyTableButton from '@/components/CopyTableButton';

/* ------------------------------------------------------------------ *
 * Weekly / fortnightly PAYG withholding table with a small selector.
 * The table is rendered on the server with the default options
 * (resident, tax-free threshold, Medicare levy, no HELP), so the HTML
 * already carries the full table; the toggles only re-render it.
 * Formulas: ATO Schedules 1, 8 and 15 (see lib/tax.ts).
 * ------------------------------------------------------------------ */

const RESIDENCY: { value: WithholdingResidency; label: string }[] = [
  { value: 'resident', label: 'Resident' },
  { value: 'foreign', label: 'Foreign resident' },
  { value: 'whm', label: 'Working holiday' },
];

const SCALE_NOTE: Record<string, string> = {
  '1': 'ATO Schedule 1, scale 1: resident who has not claimed the tax-free threshold (for example, a second job). Its Medicare column is an estimate at 2% of the pay, because the ATO has no exemption scale to compare it with.',
  '2': 'ATO Schedule 1, scale 2: resident who claimed the tax-free threshold. The Medicare column is the gap between scale 2 and scale 5 (full Medicare exemption).',
  '3': 'ATO Schedule 1, scale 3: foreign resident. Foreign residents do not pay the Medicare levy and cannot claim the tax-free threshold.',
  '5': 'ATO Schedule 1, scale 5: resident with a full Medicare levy exemption (Medicare levy variation declaration lodged with the employer).',
  whm: 'ATO Schedule 15: working holiday maker with a registered employer. 15% is withheld until your payments for the year pass $45,000, then 30% (37% above $135,000).',
};

function Toggle({
  label,
  value,
  onChange,
  disabled,
  hint,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
  hint?: string;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">{label}</p>
      <div className="grid grid-cols-2 gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl" role="group" aria-label={label}>
        {[true, false].map(v => (
          <button
            key={String(v)}
            type="button"
            disabled={disabled}
            onClick={() => onChange(v)}
            aria-pressed={value === v}
            className={`py-2 text-xs font-semibold rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
              value === v
                ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
            }`}
          >
            {v ? 'Yes' : 'No'}
          </button>
        ))}
      </div>
      {hint && <p className="text-[11px] text-slate-400 mt-1">{hint}</p>}
    </div>
  );
}

function cents(n: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export default function PayTaxTable({ period }: { period: PayPeriod }) {
  const [residency, setResidency] = useState<WithholdingResidency>('resident');
  const [taxFreeThreshold, setTaxFreeThreshold] = useState(true);
  const [medicare, setMedicare] = useState(true);
  const [help, setHelp] = useState(false);
  const [payStr, setPayStr] = useState(period === 'weekly' ? '1,500' : '3,000');

  const isResident = residency === 'resident';
  const effective: WithholdingOptions = {
    residency,
    taxFreeThreshold: isResident ? taxFreeThreshold : false,
    medicare: isResident && taxFreeThreshold ? medicare : isResident,
    help: residency === 'whm' ? false : help,
  };
  const scale = withholdingScale(effective);
  const rows = payTableAmounts(period).map(g => calcWithholdingRow(g, period, effective));
  const unit = period === 'weekly' ? 'week' : 'fortnight';
  const showMedicare = isResident && effective.medicare;
  const showHelp = effective.help;
  const pay = parseFloat(payStr.replace(/[^0-9.]/g, '')) || 0;
  const own = calcWithholdingRow(pay, period, effective);

  const header = [
    `Gross per ${unit}`,
    'Annual equivalent',
    'Tax withheld',
    ...(showMedicare ? ['of which Medicare levy'] : []),
    ...(showHelp ? ['HELP'] : []),
    'Net pay',
    'Super 12%',
  ];
  const tsv = [
    header.join('\t'),
    ...rows.map(r =>
      [
        r.gross,
        r.annual,
        r.taxWithheld,
        ...(showMedicare ? [r.medicare] : []),
        ...(showHelp ? [r.help] : []),
        r.net,
        r.super.toFixed(2),
      ].join('\t'),
    ),
  ].join('\n');

  return (
    <div>
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 mb-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-4">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-2" id="pt-residency">
              Residency for tax
            </p>
            <div className="grid grid-cols-3 gap-2" role="group" aria-labelledby="pt-residency">
              {RESIDENCY.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setResidency(value)}
                  aria-pressed={residency === value}
                  className={`py-2 text-xs font-medium rounded-xl border-2 transition-all ${
                    residency === value
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                      : 'border-slate-200 dark:border-slate-600 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <Toggle
            label="Tax-free threshold claimed"
            value={isResident ? taxFreeThreshold : false}
            onChange={setTaxFreeThreshold}
            disabled={!isResident}
            hint={isResident ? 'Claim it from one employer only.' : 'Residents only.'}
          />
          <Toggle
            label="Medicare levy"
            value={isResident ? (taxFreeThreshold ? medicare : true) : false}
            onChange={setMedicare}
            disabled={!isResident || !taxFreeThreshold}
            hint={
              !isResident
                ? 'Not paid by foreign residents or WHMs.'
                : taxFreeThreshold
                  ? 'No = full exemption declared.'
                  : 'Exemption needs the tax-free threshold.'
            }
          />
          <Toggle
            label="HECS-HELP debt"
            value={residency === 'whm' ? false : help}
            onChange={setHelp}
            disabled={residency === 'whm'}
            hint={residency === 'whm' ? 'Not applied to WHM pay.' : 'Adds the ATO Schedule 8 amount.'}
          />
          <div className="flex items-end">
            <CopyTableButton tsv={tsv} />
          </div>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
          {SCALE_NOTE[scale === null ? 'whm' : String(scale)]}
        </p>
        <div className="mt-5 grid gap-4 border-t border-slate-200 pt-5 dark:border-slate-700 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-600 dark:text-slate-300">
              {`Your exact pay per ${unit}, before tax`}
            </span>
            <span className="relative block">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400" aria-hidden="true">$</span>
              <input
                inputMode="decimal"
                autoComplete="off"
                value={payStr}
                onChange={e => setPayStr(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-7 pr-3 font-mono text-sm tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
              />
            </span>
          </label>
          <dl className="grid grid-cols-2 gap-3 sm:col-span-2 sm:grid-cols-3 lg:col-span-3" aria-live="polite">
            <div className="rounded-xl bg-blue-50 p-3 dark:bg-blue-950">
              <dt className="text-xs text-blue-700 dark:text-blue-300">Tax withheld</dt>
              <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-blue-900 dark:text-white">{fmtAUD(own.taxWithheld)}</dd>
            </div>
            {showHelp && (
              <div className="rounded-xl bg-amber-50 p-3 dark:bg-amber-950">
                <dt className="text-xs text-amber-700 dark:text-amber-300">HELP withheld</dt>
                <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-amber-900 dark:text-white">{fmtAUD(own.help)}</dd>
              </div>
            )}
            <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-950">
              <dt className="text-xs text-emerald-700 dark:text-emerald-300">Net pay</dt>
              <dd className="mt-1 font-mono text-xl font-bold tabular-nums text-emerald-900 dark:text-white">{cents(own.net)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="overflow-x-auto bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
        <table className="w-full text-sm">
          <caption className="sr-only">
            {`PAYG tax withheld and net pay per ${unit}, 2026-27`}
          </caption>
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 text-left text-xs text-slate-400 uppercase tracking-wide">
              {header.map((h, i) => (
                <th key={h} scope="col" className={`px-3 py-3 font-medium ${i === 0 ? '' : 'text-right'}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="font-mono tabular-nums">
            {rows.map(r => (
              <tr key={r.gross} className="border-b border-slate-100 dark:border-slate-700/50 last:border-0">
                <th scope="row" className="px-3 py-2 text-left font-sans font-semibold text-slate-900 dark:text-white">
                  {fmtAUD(r.gross)}
                </th>
                <td className="px-3 py-2 text-right text-slate-500 dark:text-slate-400">{fmtAUD(r.annual)}</td>
                <td className="px-3 py-2 text-right text-slate-700 dark:text-slate-300">{fmtAUD(r.taxWithheld)}</td>
                {showMedicare && (
                  <td className="px-3 py-2 text-right text-slate-500 dark:text-slate-400">{fmtAUD(r.medicare)}</td>
                )}
                {showHelp && (
                  <td className="px-3 py-2 text-right text-slate-500 dark:text-slate-400">{fmtAUD(r.help)}</td>
                )}
                <td className="px-3 py-2 text-right font-bold text-slate-900 dark:text-white">{fmtAUD(r.net)}</td>
                <td className="px-3 py-2 text-right text-slate-500 dark:text-slate-400">{fmtAUD(r.super)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-400 mt-3">
        Tax withheld already includes the Medicare levy part. Net pay = gross − tax withheld
        {showHelp ? ' − HELP' : ''}. Super is 12% of the gross, paid by your employer on top of
        your pay. Amounts in whole dollars, rounded the way the ATO formulas round them.
      </p>
    </div>
  );
}
