'use client';

import { useEffect, useState } from 'react';
import { calcEmbedPay, fmtAUD, type EmbedPer } from '@/lib/tax';
import { installEventTracking, trackEmbedLoaded } from '@/lib/track';

/* Compact calculator shown inside an iframe on other sites (/embed/*). Its height must stay
 * under its `height` in lib/embed.ts at any width from 280px, so rows never appear or disappear. */

const PER_LABEL: Record<EmbedPer, string> = {
  hour: 'Hour',
  weekly: 'Week',
  fortnightly: 'Fortnight',
  annual: 'Year',
};
const SHOWN_LABEL = { weekly: 'a week', fortnightly: 'a fortnight', annual: 'a year' } as const;

const VARIANTS = {
  resident: {
    heading: 'Income tax calculator 2026–27',
    pers: ['annual', 'fortnightly', 'weekly'] as EmbedPer[],
    start: { amount: '80,000', per: 'annual' as EmbedPer },
    href: 'https://www.auincometax.com/',
    taxLabel: 'Tax + Medicare levy',
    note: 'Full-year resident with private hospital cover.',
  },
  whm: {
    heading: 'Working holiday tax 2026–27',
    pers: ['hour', 'weekly', 'fortnightly', 'annual'] as EmbedPer[],
    start: { amount: '30', per: 'hour' as EmbedPer },
    href: 'https://www.auincometax.com/working-holiday-maker',
    taxLabel: 'Income tax',
    note: 'Visa 417 or 462, no Medicare levy.',
  },
};

function parseNum(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : 0;
}

const money = (n: number) => fmtAUD(Math.round(n) || 0);
const FIELD =
  'w-full h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100 disabled:text-slate-400';
const LABEL = 'block text-xs font-medium text-slate-600 mb-1 whitespace-nowrap';

export default function EmbedCalculator({ variant }: { variant: keyof typeof VARIANTS }) {
  const v = VARIANTS[variant];
  const isWhm = variant === 'whm';
  const [amount, setAmount] = useState(v.start.amount);
  const [per, setPer] = useState<EmbedPer>(v.start.per);
  const [hours, setHours] = useState('38');
  const [weeks, setWeeks] = useState('26');
  const [hecs, setHecs] = useState(false);

  useEffect(() => {
    trackEmbedLoaded();
    return installEventTracking();
  }, []);

  const hoursPerWeek = parseNum(hours);
  const weeksPaid = isWhm ? parseNum(weeks) : 52;
  const { shownPer, period, year } = calcEmbedPay({
    amount: parseNum(amount),
    per,
    hoursPerWeek,
    weeksPaid,
    residency: isWhm ? 'working-holiday' : 'resident',
    hecs,
  });

  // Keep the same yearly pay when the period changes, so $80,000 a year becomes $3,076.92 a fortnight.
  function changePer(next: EmbedPer) {
    const one = calcEmbedPay({ amount: 1, per: next, hoursPerWeek, weeksPaid, residency: 'resident', hecs: false }).year.gross;
    if (one > 0 && year.gross > 0) {
      setAmount((year.gross / one).toLocaleString('en-AU', { maximumFractionDigits: 2 }));
    }
    setPer(next);
  }

  const rows = [
    ...(isWhm ? [{ label: 'Gross pay', value: money(period.gross) }] : []),
    { label: v.taxLabel, value: money(period.tax) },
    ...(isWhm ? [] : [{ label: 'HECS-HELP repayment', value: money(period.hecs) }]),
    { label: 'Employer super (12%), on top', value: money(period.super) },
  ];

  return (
    <main className="min-h-screen bg-white px-4 py-3 text-slate-900">
      <div className="mx-auto max-w-[480px]">
        <h1 className="text-base font-bold leading-6">{v.heading}</h1>

        <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2">
          <div>
            <label htmlFor="em-amount" className={LABEL}>Pay before tax ($)</label>
            <input id="em-amount" inputMode="decimal" className={FIELD} value={amount} onChange={e => setAmount(e.target.value)} />
          </div>
          <div>
            <label htmlFor="em-per" className={LABEL}>Per</label>
            <select id="em-per" className={FIELD} value={per} onChange={e => changePer(e.target.value as EmbedPer)}>
              {v.pers.map(p => (
                <option key={p} value={p}>{PER_LABEL[p]}</option>
              ))}
            </select>
          </div>
          {isWhm ? (
            <>
              <div>
                <label htmlFor="em-hours" className={LABEL}>Hours a week</label>
                <input id="em-hours" inputMode="decimal" className={FIELD} value={hours} disabled={per !== 'hour'} onChange={e => setHours(e.target.value)} />
              </div>
              <div>
                <label htmlFor="em-weeks" className={LABEL}>Weeks worked</label>
                <input id="em-weeks" inputMode="decimal" className={FIELD} value={weeks} disabled={per === 'annual'} onChange={e => setWeeks(e.target.value)} />
              </div>
            </>
          ) : (
            <label className="col-span-2 flex items-center gap-2 text-sm text-slate-700">
              <input type="checkbox" className="h-4 w-4 accent-blue-600" checked={hecs} onChange={e => setHecs(e.target.checked)} />
              I have a HECS-HELP debt
            </label>
          )}
        </div>

        <div className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-center" aria-live="polite">
          <p className="text-xs font-medium text-emerald-800">Take-home pay {SHOWN_LABEL[shownPer]}</p>
          <p className="text-2xl font-bold leading-8 tabular-nums text-emerald-800">{money(period.net)}</p>
          <p className="text-xs text-emerald-800">
            {shownPer === 'annual' ? `${money(year.net / 52)} a week on average` : `${money(year.net)} in the income year`}
          </p>
        </div>

        <dl className="mt-2 text-sm">
          {rows.map(r => (
            <div key={r.label} className="flex justify-between gap-2 border-b border-slate-100 py-1">
              <dt className="text-slate-600">{r.label}</dt>
              <dd className="font-semibold tabular-nums">{r.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-2 text-[11px] leading-4 text-slate-500">
          {v.note} Estimate only, not tax advice.
        </p>
        <p className="mt-1 text-[11px] leading-4 text-slate-500">
          2026–27 ATO rates ·{' '}
          <a href={v.href} target="_blank" rel="noopener" className="font-medium text-blue-700 underline">
            Full breakdown at auincometax.com
          </a>
        </p>
      </div>
    </main>
  );
}
