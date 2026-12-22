'use client';

import { usePathname } from 'next/navigation';
import { isEmbedPath } from '@/lib/embed';

/**
 * Web fonts for the site, not for the embeddable widgets. The tags live in this client component
 * because React preloads a stylesheet that a server component passes down, even if it is not rendered.
 */
export default function SiteFonts() {
  if (isEmbedPath(usePathname())) return null;
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      {/* Rendered by the root layout, so the font loads on every page (rule targets pages/_document). */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap"
        rel="stylesheet"
      />
    </>
  );
}
