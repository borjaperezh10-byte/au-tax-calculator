'use client';

import { useEffect } from 'react';

const MAX = 9_999_999;

/**
 * Link to another calculator that carries the salary the visitor typed. It travels in the
 * URL fragment, so it never reaches the server or the analytics and creates no extra URLs
 * for search engines.
 */
export function salaryHref(path: string, salary: number): string {
  const n = Math.round(salary);
  return n > 0 && n <= MAX ? `${path}#salary=${n}` : path;
}

function readSalary(): number | null {
  const m = /^#salary=(\d{1,7})$/.exec(window.location.hash);
  const n = m ? Number(m[1]) : 0;
  return n > 0 ? n : null;
}

/** Calls `apply` once after load when the page was opened with #salary=…. `apply` must be stable. */
export function useSalaryFromLink(apply: (salary: number) => void): void {
  useEffect(() => {
    // Deferred so the first render matches the statically generated HTML.
    const t = window.setTimeout(() => {
      const salary = readSalary();
      if (salary !== null) apply(salary);
    }, 0);
    return () => window.clearTimeout(t);
  }, [apply]);
}
