/** Switch row used by the calculators: the whole row is the touch target. */
export default function Toggle({
  id, checked, onChange, name, desc,
}: {
  id: string; checked: boolean; onChange: (v: boolean) => void; name: string; desc?: string;
}) {
  return (
    <label
      htmlFor={`toggle-${id}`}
      className="flex items-center justify-between gap-3 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer hover:border-slate-300 transition-colors"
    >
      <div>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{name}</p>
        {desc && <p className="text-xs text-slate-400 mt-0.5">{desc}</p>}
      </div>
      <div className="relative flex-shrink-0">
        <input
          id={`toggle-${id}`}
          type="checkbox"
          className="sr-only peer"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
        />
        <div className="w-10 h-6 bg-slate-300 peer-checked:bg-blue-500 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2" />
        <div className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform peer-checked:translate-x-4" />
      </div>
    </label>
  );
}
