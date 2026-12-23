'use client';

import { useEffect, useState } from 'react';
import SpecifiedWorkTracker from '@/components/SpecifiedWorkTracker';
import TransitionCheck from '@/components/TransitionCheck';

const HASH = '#transition-check';

const MODES = [
  { id: 'tracker', label: 'Day tracker' },
  { id: 'transition', label: '2027 check: 88 or 120 days' },
] as const;

type Mode = (typeof MODES)[number]['id'];

/** The two tools on /88-days-calculator. Links to #transition-check open the second one. */
export default function SpecifiedWorkTools() {
  const [mode, setMode] = useState<Mode>('tracker');

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === HASH) setMode('transition');
    };
    const t = window.setTimeout(openFromHash, 0);
    window.addEventListener('hashchange', openFromHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('hashchange', openFromHash);
    };
  }, []);

  return (
    <div id="transition-check" className="scroll-mt-24 space-y-4">
      <div role="group" aria-label="Choose a tool" className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
        {MODES.map(m => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mode === m.id}
            onClick={() => setMode(m.id)}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              mode === m.id
                ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div hidden={mode !== 'tracker'}>
        <SpecifiedWorkTracker />
      </div>
      <div hidden={mode !== 'transition'}>
        <TransitionCheck />
      </div>
    </div>
  );
}
