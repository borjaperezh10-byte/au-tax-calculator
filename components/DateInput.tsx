/**
 * Native date field plus the chosen date in words. Browsers show native date fields in the
 * visitor's own format (10/05/2026 can be May or October) and a page cannot change that, so
 * the date in words removes the doubt.
 */
export default function DateInput({
  value, onChange, ...rest
}: { value: string; onChange: (value: string) => void; className?: string; min?: string; max?: string }) {
  const t = /^\d{4}-\d{2}-\d{2}$/.test(value) ? Date.parse(`${value}T00:00:00Z`) : NaN;
  return (
    <>
      <input type="date" {...rest} value={value} onChange={e => onChange(e.target.value)} />
      {Number.isFinite(t) && (
        <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
          {new Date(t).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}
        </span>
      )}
    </>
  );
}
