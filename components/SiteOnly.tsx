'use client';

import { usePathname } from 'next/navigation';
import { isEmbedPath } from '@/lib/embed';

/**
 * Leaves its children out of the embeddable widgets (/embed/*), which load inside other
 * people's sites: no header, footer, ads, consent banner, web fonts or page-view analytics.
 */
export default function SiteOnly({ children }: { children: React.ReactNode }) {
  return isEmbedPath(usePathname()) ? null : children;
}
