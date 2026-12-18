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

export default function PayTaxTable({ period }: { period: PayPeriod }) {
  const [residency, setResidency] = useState<WithholdingResidency>('resident');
  const [taxFreeThreshold, setTaxFreeThreshold] = useState(true);
  const [medicare, setMedicare] = useState(true);
  const [help, setHelp] = useState(false);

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
