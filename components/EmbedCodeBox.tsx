'use client';

import { useRef, useState } from 'react';

/** Read-only HTML snippet with a copy button. If the clipboard is blocked, it selects the code instead. */
export default function EmbedCodeBox({ code, label }: { code: string; label: string }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState<'idle' | 'copied' | 'selected'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('copied');
    } catch {
      ref.current?.focus();
      ref.current?.select();
      setStatus('selected');
    }
    setTimeout(() => setStatus('idle'), 3000);
  }

  return (
    <div data-no-track>
      <textarea
        ref={ref}
        readOnly
        rows={8}
        value={code}
        aria-label={label}
        spellCheck={false}
        className="w-full rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 p-3 font-mono text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="button"
        onClick={copy}
        className="mt-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        <span aria-live="polite">
          {status === 'copied' ? 'Copied' : status === 'selected' ? 'Selected: press Ctrl+C or ⌘C' : 'Copy embed code'}
        </span>
      </button>
    </div>
  );
}
