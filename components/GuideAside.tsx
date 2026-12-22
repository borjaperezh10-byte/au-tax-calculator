'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { guideTool, isWorkingHolidayGuide } from '@/lib/guide-tools';

interface Heading {
  id: string;
  text: string;
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

/**
 * Index of the guide, its calculator and (for working holiday makers) the Money Kit, in the
 * empty right margin of wide screens. It reads the headings from the page, so it works for every
 * guide, and it is positioned outside the text column, so nothing moves when it appears.
 */
export default function GuideAside() {
  const slug = (usePathname() ?? '').replace(/^\/guides\/?/, '').replace(/\/$/, '');
  const ref = useRef<HTMLElement>(null);
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [top, setTop] = useState(0);
  const [active, setActive] = useState('');

  useEffect(() => {
    const wrapper = ref.current?.parentElement;
    if (!slug || !wrapper) return;
    const nodes = [...wrapper.querySelectorAll<HTMLElement>('main h2')].filter(h => h.textContent?.trim());
    if (nodes.length === 0) return;

    const added = new Set<string>();
    const found = nodes.map(h => {
      const text = h.textContent!.trim();
      if (!h.id) {
        const base = slugify(text) || 'section';
        let id = base;
        for (let n = 2; document.getElementById(id); n++) id = `${base}-${n}`;
        h.id = id;
        added.add(id);
      }
      return { id: h.id, text };
    });

    // The guide body starts under the white header band.
    const body = wrapper.querySelector<HTMLElement>('main > div:last-of-type');
    const place = () => {
      if (body) setTop(body.getBoundingClientRect().top - wrapper.getBoundingClientRect().top);
    };
    const markActive = () => {
      let current = found[0].id;
      for (const h of nodes) {
        if (h.getBoundingClientRect().top > 160) break;
        current = h.id;
      }
      setActive(current);
    };

    // A link shared from the index points to an id that did not exist when the page loaded.
    const target = decodeURIComponent(window.location.hash.slice(1));
    if (target && added.has(target)) document.getElementById(target)?.scrollIntoView();

    let frame = window.requestAnimationFrame(() => {
      setHeadings(found);
      place();
      markActive();
    });
    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(markActive);
    };
    const resize = new ResizeObserver(place);
    resize.observe(wrapper);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [slug]);

  if (!slug) return null;
  const tool = guideTool(slug);

  return (
    <aside
      ref={ref}
      aria-label="Guide index and tools"
      style={{ top }}
      className="absolute bottom-0 left-[calc(50%+24.5rem)] hidden w-52 py-8 xl:block"
    >
      {headings.length > 0 && (
        <div className="sticky top-32 max-h-[calc(100vh-9rem)] space-y-5 overflow-y-auto text-sm">
          <nav aria-label="On this page">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">On this page</p>
            <ul className="border-l border-slate-200 dark:border-slate-700" role="list">
              {headings.map(h => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    aria-current={active === h.id ? 'location' : undefined}
                    className={`-ml-px block border-l-2 py-1 pl-3 leading-snug ${
                      active === h.id
                        ? 'border-blue-600 font-semibold text-blue-700 dark:border-blue-400 dark:text-blue-300'
                        : 'border-transparent text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400'
                    }`}
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={tool.href}
            className="block rounded-xl border border-slate-200 bg-white p-3 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800"
          >
            <span className="block text-xs text-slate-500 dark:text-slate-400">Work out your own figure</span>
            <span className="font-semibold text-blue-700 dark:text-blue-300">{tool.label} →</span>
          </a>
          {isWorkingHolidayGuide(slug) && (
            <a
              href="/leaving-australia-money-kit"
              className="block rounded-xl border border-blue-200 bg-blue-50 p-3 hover:border-blue-400 dark:border-blue-800 dark:bg-blue-950"
            >
              <span className="block text-xs text-slate-600 dark:text-slate-300">Leaving soon?</span>
              <span className="font-semibold text-blue-700 dark:text-blue-300">Leaving Australia Money Kit · A$29 →</span>
            </a>
          )}
        </div>
      )}
    </aside>
  );
}
