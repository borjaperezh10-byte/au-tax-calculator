interface Segment {
  label: string;
  amount: number;
  color: string; // Tailwind background class
}

/** Where each dollar of a gross amount goes, as one stacked bar with its legend. */
export default function IncomeBar({ total, segments }: { total: number; segments: Segment[] }) {
  const pct = (n: number) => (total > 0 ? (Math.max(0, n) / total) * 100 : 0);
  const summary = segments.map(s => `${s.label} ${pct(s.amount).toFixed(0)}%`).join(', ');
  return (
    <div className="mb-5" role="img" aria-label={`Share of gross pay: ${summary}`}>
      <div className="mb-2 flex h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
        {segments.map(s => (
          <div key={s.label} className={`${s.color} h-full transition-all duration-300`} style={{ width: `${pct(s.amount)}%` }} />
        ))}
      </div>
      <div className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400" aria-hidden="true">
        {segments.map(s => (
          <span key={s.label} className="flex items-center gap-1">
            <span className={`${s.color} inline-block h-2 w-2 rounded-sm`} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
