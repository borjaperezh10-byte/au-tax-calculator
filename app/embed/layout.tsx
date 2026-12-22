import type { Metadata } from 'next';

// Framed on other sites; the full calculators are the pages meant for search results.
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return children;
}
