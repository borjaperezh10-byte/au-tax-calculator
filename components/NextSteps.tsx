'use client';

import { handOffSalary } from '@/lib/salary-handoff';

export interface NextStep {
  href: string;
  kicker: string;
  title: string;
  blurb: string;
  /** Opens the next calculator with this salary already filled in. */
  salary?: number;
}

/** Two or three links shown right under a calculator result. */
export default function NextSteps({ steps, title = 'Check next with your numbers' }: { steps: NextStep[]; title?: string }) {
  return (
    <nav aria-label={title}>
      <p className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</p>
      <ul className="grid gap-3 sm:grid-cols-3" role="list">
        {steps.map(s => (
          <li key={s.href}>
            <a
              href={s.href}
              onClick={() => {
                if (s.salary) handOffSalary(s.href, s.salary);
              }}
              className="block h-full rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800"
            >
              <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{s.kicker}</span>
              <span className="mt-1 block text-sm font-semibold text-blue-700 dark:text-blue-300">{s.title} →</span>
              <span className="mt-1 block text-xs text-slate-600 dark:text-slate-300">{s.blurb}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
