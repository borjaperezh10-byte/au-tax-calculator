'use client';

import { useState } from 'react';
import MoneyKitCard from '@/components/MoneyKitCard';

export interface GuideEntry {
  href: string;
  title: string;
  blurb: string;
}

export interface GuideGroup {
  heading: string;
  intro: string;
  guides: GuideEntry[];
}

/** Search box, topic filters and the two-column list on /guides. Every guide is in the static HTML. */
export default function GuideBrowser({ groups }: { groups: GuideGroup[] }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<string | null>(null);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = groups
    .filter(g => topic === null || g.heading === topic)
    .map(g => ({
      ...g,
      guides: g.guides.filter(x => {
        const text = `${x.title} ${x.blurb} ${g.heading}`.toLowerCase();
        return words.every(w => text.includes(w));
      }),
    }))
    .filter(g => g.guides.length > 0);
  const count = visible.reduce((n, g) => n + g.guides.length, 0);
  const filtering = words.length > 0 || topic !== null;

  const clear = () => {
    setQuery('');
    setTopic(null);
  };

  return (
    <div className="space-y-10">
      {/* data-no-track: the usage counts treat every other field on the site as a calculator */}
      <div role="search" data-no-track>
        <label htmlFor="guide-search" className="sr-only">Search the guides</label>
        <input
          id="guide-search"
          type="search"
          autoComplete="off"
          placeholder="Search: bonus, HECS, 88 days…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
        />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
          {[null, ...groups.map(g => g.heading)].map(t => (
            <button
              key={t ?? 'all'}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
                topic === t
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {t ?? 'All guides'}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
          {count === 0 ? 'No guide matches that search.' : `${count} ${count === 1 ? 'guide' : 'guides'}`}
          {filtering && (
            <button type="button" onClick={clear} className="ml-2 font-medium text-blue-600 hover:underline dark:text-blue-400">
              Show all
            </button>
          )}
        </p>
      </div>

      {visible.map(group => (
        <section key={group.heading}>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{group.heading}</h2>
          <p className="mb-4 mt-1 text-sm text-slate-500 dark:text-slate-400">{group.intro}</p>
          <ul className="grid gap-3 md:grid-cols-2" role="list">
            {group.guides.map(guide => (
              <li key={guide.href}>
                <a
                  href={guide.href}
                  className="group block h-full rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800"
                >
                  <span className="text-base font-semibold text-blue-600 group-hover:underline dark:text-blue-400">{guide.title}</span>
                  <span className="mt-1 block text-sm text-slate-600 dark:text-slate-300">{guide.blurb}</span>
                </a>
              </li>
            ))}
          </ul>
          {group.heading === 'Working holiday makers' && <MoneyKitCard className="mt-6" />}
        </section>
      ))}
    </div>
  );
}
