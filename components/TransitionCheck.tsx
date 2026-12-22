'use client';

import { useEffect, useState } from 'react';
import { checkTransition, DAYS_AFTER, DAYS_BEFORE, LAST_DIRECT_LODGEMENT, type TransitionResult } from '@/lib/transition-check';

const inputCls =
  'mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500';
const labelCls = 'text-xs font-medium text-slate-600 dark:text-slate-300';
const linkCls = 'text-blue-600 dark:text-blue-400 font-medium hover:underline';

const BOX = {
  good: 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950 dark:border-emerald-800',
  warn: 'border-amber-300 bg-amber-50 dark:bg-amber-950 dark:border-amber-800',
  neutral: 'border-slate-300 bg-slate-50 dark:bg-slate-900 dark:border-slate-700',
};

function prettyDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Today in Canberra, YYYY-MM-DD. */
function todayInCanberra(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Sydney' }).format(new Date());
}

const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;

function describe(r: TransitionResult, lodgeDate: string): { cls: string; title: string; body: string } {
  if (r.verdict === 'on-track' && r.finish88) {
    return {
      cls: BOX.good,
      title: `The ${DAYS_BEFORE}-day rule fits your dates`,
      body:
        r.remaining88 === 0
          ? `You have the ${DAYS_BEFORE} days. Lodge a valid application by ${prettyDate(LAST_DIRECT_LODGEMENT)} and you don’t need an invitation.`
          : `At this pace you complete ${DAYS_BEFORE} days around ${prettyDate(r.finish88)}, before the date you plan to lodge. You can apply directly, with no invitation, until ${prettyDate(LAST_DIRECT_LODGEMENT)}.`,
    };
  }
  if (r.verdict === 'move-date' && r.finish88) {
    const early = lodgeDate < r.finish88;
    return {
      cls: BOX.warn,
      title: early ? 'Your lodgement date is too early' : `Lodging then means ${DAYS_AFTER} days`,
      body: `You would complete ${DAYS_BEFORE} days around ${prettyDate(r.finish88)}. To use the ${DAYS_BEFORE}-day rule, lodge between that date and ${prettyDate(LAST_DIRECT_LODGEMENT)}. ${
        early
          ? 'The work has to be complete before you lodge.'
          : `From 1 March 2027 you need ${DAYS_AFTER} days and an invitation.`
      }`,
    };
  }
  const reason = r.heldByMinimumPeriod
    ? `You would have the days, but not the minimum of three calendar months, by ${prettyDate(LAST_DIRECT_LODGEMENT)}.`
    : r.daysByCutoff >= DAYS_BEFORE
      ? `The last day to apply directly was ${prettyDate(LAST_DIRECT_LODGEMENT)}.`
      : `You would have about ${days(r.daysByCutoff)} by ${prettyDate(LAST_DIRECT_LODGEMENT)}, short of the ${DAYS_BEFORE} you need to apply directly.`;
  return {
    cls: BOX.warn,
    title: r.remaining120 === 0 ? `You have the ${DAYS_AFTER} days, but you need an invitation` : `Plan for ${DAYS_AFTER} days and an invitation`,
    body: `${reason} The days you work before 1 March 2027 still count.`,
  };
}

export default function TransitionCheck() {
  const [today, setToday] = useState('');
  const [uk, setUk] = useState(false);
  const [daysDone, setDaysDone] = useState('');
  const [hours, setHours] = useState('38');
  const [fullTime, setFullTime] = useState('38');
  const [lodgeDate, setLodgeDate] = useState(LAST_DIRECT_LODGEMENT);
  const [firstDay, setFirstDay] = useState('');
  const [visaExpiry, setVisaExpiry] = useState('');

  // The date is read after mount so the first render matches the static HTML.
  useEffect(() => {
    const t = window.setTimeout(() => setToday(todayInCanberra()), 0);
    return () => window.clearTimeout(t);
  }, []);

  const complete = daysDone !== '' && hours !== '' && fullTime !== '' && lodgeDate !== '';
  const result = complete
    ? checkTransition(
        { daysDone: Number(daysDone), hoursPerWeek: Number(hours), fullTimeHours: Number(fullTime), lodgeDate, firstDay, visaExpiry },
        today,
      )
    : null;

  let box: { cls: string; title: string; body: string };
  if (uk) {
    box = {
      cls: BOX.good,
      title: 'You don’t need the 88 or the 120 days',
      body: 'UK passport holders are exempt from the specified work requirement for a second or third subclass 417 visa, and from the invitation process.',
    };
  } else if (result) {
    box = describe(result, lodgeDate);
  } else if (today && lodgeDate && lodgeDate < today) {
    box = { cls: BOX.neutral, title: 'Check your lodgement date', body: 'The date you plan to lodge is in the past.' };
  } else {
    box = {
      cls: BOX.neutral,
      title: 'Enter the days you have so far',
      body: 'Use 0 if you have not started. If you are not sure, add your jobs in the day tracker first.',
    };
  }

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 sm:p-6 space-y-5">
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">88 or 120 days for your second visa?</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          The 88 days apply if you finish them and lodge by 28 February 2027. After that, a second 417 or 462 visa
          needs 120.
        </p>
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" checked={uk} onChange={e => setUk(e.target.checked)} />
        <span className="text-sm text-slate-700 dark:text-slate-300">I&rsquo;m applying for a 417 with a UK passport</span>
      </label>

      {!uk && (
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className={labelCls}>Specified work days so far</span>
            <input type="number" min={0} inputMode="numeric" placeholder="e.g. 45" className={inputCls} value={daysDone} onChange={e => setDaysDone(e.target.value)} />
          </label>
          <label className="block">
            <span className={labelCls}>Date you plan to lodge your application</span>
            <input type="date" className={inputCls} value={lodgeDate} onChange={e => setLodgeDate(e.target.value)} />
          </label>
          <label className="block">
            <span className={labelCls}>Hours you work per week</span>
            <input type="number" min={0} inputMode="decimal" className={inputCls} value={hours} onChange={e => setHours(e.target.value)} />
          </label>
          <label className="block">
            <span className={labelCls}>Full-time hours per week in that job</span>
            <input type="number" min={1} inputMode="decimal" className={inputCls} value={fullTime} onChange={e => setFullTime(e.target.value)} />
          </label>
          <label className="block">
            <span className={labelCls}>First day of specified work <span className="text-slate-400 font-normal">(optional)</span></span>
            <input type="date" className={inputCls} value={firstDay} onChange={e => setFirstDay(e.target.value)} />
          </label>
          <label className="block">
            <span className={labelCls}>Current visa expiry <span className="text-slate-400 font-normal">(optional)</span></span>
            <input type="date" className={inputCls} value={visaExpiry} onChange={e => setVisaExpiry(e.target.value)} />
          </label>
        </div>
      )}

      <div aria-live="polite" className={`border rounded-xl p-4 ${box.cls}`}>
        <p className="font-bold text-slate-900 dark:text-white">{box.title}</p>
        <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">{box.body}</p>

        {!uk && result && (
          <>
            <dl className="grid grid-cols-2 gap-3 mt-4">
              {[
                { target: DAYS_BEFORE, left: result.remaining88, finish: result.finish88 },
                { target: DAYS_AFTER, left: result.remaining120, finish: result.finish120 },
              ].map(({ target, left, finish }) => (
                <div key={target} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">To reach {target} days</dt>
                  <dd className="font-mono text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                    {left === 0 ? 'Done' : `${left} more ${left === 1 ? 'day' : 'days'}`}
                  </dd>
                  {finish && finish > today && (
                    <dd className="text-xs text-slate-500 dark:text-slate-400">around {prettyDate(finish)}</dd>
                  )}
                </div>
              ))}
            </dl>
            {(result.expiresBefore88 || (result.verdict !== 'on-track' && result.expiresBefore120)) && (
              <p className="text-sm text-amber-800 dark:text-amber-200 mt-3">
                Your current visa would expire before you reach {result.expiresBefore88 ? DAYS_BEFORE : DAYS_AFTER} days.
                The work has to be done while you hold your first visa.
              </p>
            )}
            {!firstDay && result.finish88 && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                You can&rsquo;t complete the 88 days in less than three calendar months. Add your first day to include
                that in the dates.
              </p>
            )}
            <p className="text-sm mt-3">
              <a href="/guides/next-year-regional-work-guarantee" className={linkCls}>
                How registration and invitations work
              </a>
            </p>
          </>
        )}
      </div>

      <div className="border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950 rounded-xl p-4">
        <p className="font-semibold text-slate-900 dark:text-white text-sm">What will you take home from those hours?</p>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          Working holiday makers pay 15% tax on the first $45,000, and eligible employees get 12% super on top.{' '}
          <a href="/working-holiday-maker" className={linkCls}>Calculate your 417 or 462 take-home pay</a>
        </p>
      </div>

      <p className="text-xs text-slate-400">
        Estimate only. Home Affairs decides whether your days count. For a third visa you still need 179 days: use the
        day tracker.
      </p>
    </div>
  );
}
