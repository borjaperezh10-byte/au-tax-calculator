// Date helpers shared by the working holiday tools. Dates are UTC midnights (ms).

export const DAY_MS = 86_400_000;

export function parseDate(s: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const t = Date.parse(`${s}T00:00:00Z`);
  return Number.isFinite(t) ? t : null;
}

export function formatDate(t: number): string {
  return new Date(t).toISOString().slice(0, 10);
}

/**
 * Last day of a period of `months` calendar months that starts on `start`
 * (e.g. 3 months from 15 January ends on 14 April). If the same day does
 * not exist in the target month, the period ends on that month's last day.
 * Home Affairs does not define the arithmetic, so results are approximate.
 */
export function calendarMonthsEnd(start: number, months: number): number {
  const d = new Date(start);
  const y = d.getUTCFullYear();
  const mo = d.getUTCMonth() + months;
  const day = d.getUTCDate();
  const daysInTarget = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
  if (day > daysInTarget) return Date.UTC(y, mo, daysInTarget);
  return Date.UTC(y, mo, day) - DAY_MS;
}
