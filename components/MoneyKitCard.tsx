/** The paid kit, described only by what it contains (see /leaving-australia-money-kit). */
export default function MoneyKitCard({ className = '' }: { className?: string }) {
  return (
    <section className={`rounded-xl border border-blue-200 bg-blue-50 p-6 dark:border-blue-800 dark:bg-blue-950 ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-300">For working holiday makers</p>
      <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">Leaving Australia Money Kit</h2>
      <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">
        A 108-page guide and a 15-sheet Excel planner to lodge your final tax return, claim your super (DASP) and move your money out of Australia. Includes a dated checklist and 20 email templates.
      </p>
      <a
        href="/leaving-australia-money-kit"
        className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        See what is inside · A$29
      </a>
    </section>
  );
}
