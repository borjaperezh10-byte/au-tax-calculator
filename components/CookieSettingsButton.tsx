'use client';

import { ADS_ENABLED, OPEN_EVENT } from './ConsentBanner';

export default function CookieSettingsButton({ className }: { className?: string }) {
  if (!ADS_ENABLED) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      Cookie settings
    </button>
  );
}
