/** Row of one-tap values under a number field. */
export default function QuickAmounts({
  label, options, value, onPick,
}: {
  label: string;
  options: { value: number; label: string }[];
  value: number;
  onPick: (value: number) => void;
}) {
  return (
    <div className="mt-2 flex gap-1.5" role="group" aria-label={label}>
      {options.map(o => (
        <button
          key={o.value}
          type="button"
          onClick={() => onPick(o.value)}
          aria-pressed={value === o.value}
          className={`min-h-11 flex-1 rounded-lg border px-1 text-xs font-semibold transition-all ${
            value === o.value
              ? 'border-blue-600 bg-blue-600 text-white'
              : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
