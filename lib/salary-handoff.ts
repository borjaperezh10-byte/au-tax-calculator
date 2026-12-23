'use client';

import { useEffect } from 'react';

/* Carries the salary from one calculator to the next one the visitor opens. It is kept out of
 * the URL on purpose: the page-view analytics record URLs, and the privacy policy promises that
 * nothing typed into a calculator reaches them. The value stays in this browser tab and is
 * deleted as soon as the next calculator reads it. */

const KEY = 'salary-handoff';
const MAX = 9_999_999;

export function handOffSalary(path: string, salary: number): void {
  const n = Math.round(salary);
  if (!(n > 0 && n <= MAX)) return;
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ path, salary: n }));
  } catch {
    /* storage unavailable: the next calculator opens with its own example */
  }
}

function takeSalary(): number | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    const { path, salary } = JSON.parse(raw) as { path?: unknown; salary?: unknown };
    return path === window.location.pathname && typeof salary === 'number' && salary > 0 && salary <= MAX ? salary : null;
  } catch {
    return null;
  }
}

/** Calls `apply` once after load if the previous calculator handed over a salary. `apply` must be stable. */
export function useHandedOffSalary(apply: (salary: number) => void): void {
  useEffect(() => {
    // Deferred so the first render matches the statically generated HTML.
    const t = window.setTimeout(() => {
      const salary = takeSalary();
      if (salary !== null) apply(salary);
    }, 0);
    return () => window.clearTimeout(t);
  }, [apply]);
}
