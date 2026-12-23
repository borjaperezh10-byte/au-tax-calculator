/* ------------------------------------------------------------------ *
 * 2027 transition check: 88 or 120 days for a second Working Holiday
 * (417) or Work and Holiday (462) visa.
 *
 * Checked against Home Affairs on 22 December 2026 (page last updated
 * 18 December 2026):
 *   https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/changes-to-whm-visa-application-rules-subclasses-417-462
 *   https://immi.homeaffairs.gov.au/Visa-subsite/files/resources/whm-fact-sheet.pdf
 *
 *  - 3 months (88 days) if the work is completed and a valid application
 *    is lodged by 28 February 2027.
 *  - From 1 March 2027: 4 months (120 days) and an invitation. Eligible
 *    work done before then counts.
 *  - The third visa stays at 179 days. UK passport holders are exempt.
 *  - Days are calendar days; part-time counts as a proportion of
 *    full-time (an estimate, as in lib/specified-work.ts).
 *  - 88 days cannot be completed in less than 3 calendar months. The
 *    same logic with 4 months for the 120 days is our assumption.
 * ------------------------------------------------------------------ */

import { DAY_MS, calendarMonthsEnd, formatDate, parseDate } from './calendar-dates.ts';

export const LAST_DIRECT_LODGEMENT = '2027-02-28';
export const DAYS_BEFORE = 88;
export const DAYS_AFTER = 120;

export interface TransitionInput {
  /** Days already counted, up to and including today. */
  daysDone: number;
  hoursPerWeek: number;
  /** Normal full-time hours for that job. */
  fullTimeHours: number;
  /** Planned lodgement date, YYYY-MM-DD. */
  lodgeDate: string;
  /** First day of specified work, or '' if unknown. */
  firstDay: string;
  /** Expiry of the current (first) visa, or '' if unknown. */
  visaExpiry: string;
}

/**
 * on-track: 88 days done and lodged by the cutoff, on the planned date.
 * move-date: 88 days fit before the cutoff, but not with the planned date.
 * needs-120: 88 days are not reached by the cutoff.
 */
export type TransitionVerdict = 'on-track' | 'move-date' | 'needs-120';

export interface TransitionResult {
  verdict: TransitionVerdict;
  /** Estimated days on the last direct lodgement date. */
  daysByCutoff: number;
  remaining88: number;
  remaining120: number;
  /** Day the target is met, minimum period included; null if no days are being added. */
  finish88: string | null;
  finish120: string | null;
  /** 88 days are reached by the cutoff, but the 3 calendar months are not. */
  heldByMinimumPeriod: boolean;
  /** The 120 days would be met after the current visa expires. */
  expiresBefore120: boolean;
  /** The 88 days would be met after the current visa expires. */
  expiresBefore88: boolean;
}

/** Returns null when a required input is missing or not valid. */
export function checkTransition(input: TransitionInput, today: string): TransitionResult | null {
  const now = parseDate(today);
  const lodge = parseDate(input.lodgeDate);
  const cutoff = parseDate(LAST_DIRECT_LODGEMENT);
  const { daysDone, hoursPerWeek, fullTimeHours } = input;
  if (now === null || lodge === null || cutoff === null || lodge < now) return null;
  if (![daysDone, hoursPerWeek, fullTimeHours].every(Number.isFinite)) return null;
  if (daysDone < 0 || hoursPerWeek < 0 || fullTimeHours <= 0) return null;

  const pace = Math.min(hoursPerWeek / fullTimeHours, 1);
  const first = parseDate(input.firstDay);
  const expiry = parseDate(input.visaExpiry);

  const reach = (target: number): number | null => {
    if (daysDone >= target) return now;
    if (pace === 0) return null;
    return now + Math.ceil((target - daysDone) / pace - 1e-9) * DAY_MS;
  };
  const withMinimum = (reached: number | null, months: number): number | null =>
    reached === null || first === null ? reached : Math.max(reached, calendarMonthsEnd(first, months));

  const reach88 = reach(DAYS_BEFORE);
  const finish88 = withMinimum(reach88, 3);
  const finish120 = withMinimum(reach(DAYS_AFTER), 4);

  let verdict: TransitionVerdict = 'needs-120';
  if (now <= cutoff && finish88 !== null && finish88 <= cutoff) {
    verdict = lodge >= finish88 && lodge <= cutoff ? 'on-track' : 'move-date';
  }

  const daysLeft = Math.max(Math.round((cutoff - now) / DAY_MS), 0);
  return {
    verdict,
    daysByCutoff: Math.floor(daysDone + daysLeft * pace + 1e-9),
    remaining88: Math.max(Math.ceil(DAYS_BEFORE - daysDone), 0),
    remaining120: Math.max(Math.ceil(DAYS_AFTER - daysDone), 0),
    finish88: finish88 === null ? null : formatDate(finish88),
    finish120: finish120 === null ? null : formatDate(finish120),
    heldByMinimumPeriod: reach88 !== null && reach88 <= cutoff && finish88 !== null && finish88 > cutoff,
    expiresBefore88: expiry !== null && finish88 !== null && finish88 > expiry,
    expiresBefore120: expiry !== null && finish120 !== null && finish120 > expiry,
  };
}
