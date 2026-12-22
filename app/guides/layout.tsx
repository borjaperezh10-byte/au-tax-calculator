import type { ReactNode } from 'react';
import GuideAside from '@/components/GuideAside';

export default function GuidesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <GuideAside />
    </div>
  );
}
