import type { Metadata } from 'next';
import ConsentBanner from '@/components/ConsentBanner';
import CookieSettingsButton from '@/components/CookieSettingsButton';
import Image from 'next/image';
import MobileNav from '@/components/MobileNav';
import SiteNav from '@/components/SiteNav';
import { FOOTER_POPULAR_GUIDES, NAV_GROUPS, NAV_TOP_LINKS } from '@/lib/nav';
import './globals.css';
import SiteFonts from '@/components/SiteFonts';
import SiteOnly from '@/components/SiteOnly';
import ThemeToggle from '@/components/ThemeToggle';
import { LAST_REVIEWED } from '@/lib/site';

// Runs before paint to set the initial theme class from localStorage (falling
// back to system preference) so there's no flash of the wrong theme.
const THEME_BOOT_SCRIPT = `
(function () {
  try {
    // Embedded widgets are always light, whatever the visitor's settings.
    if (location.pathname.indexOf('/embed/') === 0) return;
    var stored = localStorage.getItem('theme');
    var isDark = stored === 'dark' || ((stored === 'system' || !stored) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
})();
`;

const SITE_URL = 'https://www.auincometax.com';

// Site-wide structured data. The Person node is the E-E-A-T signal Google's
// documentation asks for on YMYL/financial content ("who created this?") —
// it is referenced as both author and publisher of the site.
const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#author`,
      name: 'Borja Pérez',
      url: `${SITE_URL}/about`,
      email: 'mailto:borja@auincometax.com',
      sameAs: ['https://www.linkedin.com/in/borjaph/'],
      description:
        'Creator and maintainer of auincometax.com. Builds and maintains the calculator and keeps its tax rates aligned with ATO published tables.',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#org`,
      name: 'AU Income Tax Calculator',
      url: SITE_URL,
      founder: { '@id': `${SITE_URL}/#author` },
      sameAs: ['https://x.com/auincometax_au', 'https://au.pinterest.com/auincometax/'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'AU Income Tax Calculator',
      description:
        'Free Australian income tax and take-home pay calculator for FY 2026-27, using ATO legislated rates.',
      inLanguage: 'en-AU',
      author: { '@id': `${SITE_URL}/#author` },
      publisher: { '@id': `${SITE_URL}/#author` },
    },
  ],
};

export const metadata: Metadata = {
  // Resolves every relative URL used in metadata (canonical, openGraph.url,
  // images). Required so per-page canonicals can be written as '/salary/80000'.
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Australia Income Tax Calculator 2026-27 | Take-Home Pay',
    template: '%s | AUIncomeTax',
  },
  description:
    'Free Australian income tax calculator for 2026-27. Calculate take-home pay, income tax, Medicare levy, HECS/HELP and super. Updated for the new 15% tax rate. Instant results.',
  keywords: [
    'income tax calculator australia',
    'australian tax calculator 2026',
    'salary after tax australia',
    'take home pay calculator australia',
    'ato tax calculator 2026-27',
    'medicare levy calculator',
    'hecs repayment calculator',
    'payg calculator australia',
    'net pay calculator australia',
  ],
  // Named author — inherited by every page unless overridden.
  authors: [{ name: 'Borja Pérez', url: `${SITE_URL}/about` }],
  creator: 'Borja Pérez',
  publisher: 'Borja Pérez',
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    siteName: 'AU Income Tax Calculator',
    // NOTE: `url` deliberately omitted here. When it was set to the homepage in
    // this root layout, every child page inherited it and emitted og:url
    // pointing at '/'. Each page now sets its own relative openGraph.url.
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Australia Income Tax Calculator 2026-27',
    description: 'Calculate your Australian take-home pay, tax, Medicare levy and HECS for 2026-27.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
  // NOTE: `alternates.canonical` deliberately omitted here. Next.js merges
  // metadata, so a canonical set in the root layout is inherited by every page
  // that does not override it — which silently canonicalised pages like
  // /glossary and /changelog to the homepage and would drop them from the
  // index. Each page must now declare its own: alternates: { canonical: '/…' }.
};


// The first two fit on a phone; the rest appear from the md breakpoint up.
const TRUST_SIGNALS = [
  'Updated for FY 2026–27',
  'Rates sourced from the ATO',
  'Free calculators, no signup',
  'No income data stored',
];
const TRUST_SIGNALS_ON_PHONES = 2;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <head>
        {/* Set initial theme class before paint — avoids a flash of the wrong theme */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <SiteOnly>
        {/* Site-wide structured data: named author/publisher (E-E-A-T) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        {/* AdSense site verification only (loads nothing). The AdSense script itself is
            injected by <ConsentBanner /> after the visitor accepts. */}
        <meta name="google-adsense-account" content="ca-pub-8059094828506918" />
        {/* Cloudflare Web Analytics — manual install (DNS-only domain, not proxied).
            type="module" scripts are already deferred, so this is not a blocking script. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "e37a6c8e41624b568583a441031261ea"}'
        />
        <meta name="p:domain_verify" content="3d0f7514aea3861be4c217a656e83e54" />
        </SiteOnly>
        <SiteFonts />
      </head>
      <body className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased">
        <SiteOnly>
        {/* Skip to main content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:font-semibold"
        >
          Skip to main content
        </a>

        {/* Site header / navigation */}
        <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-800/95 backdrop-blur border-b border-slate-200 dark:border-slate-700">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
            <a
              href="/"
              className="flex items-center gap-2.5 group flex-shrink-0"
              aria-label="AU Income Tax Calculator — home"
            >
              {/* Full logo lockup (icon + wordmark + tagline), supplied brand asset.
                  Two color variants swapped by theme for contrast — the artwork's
                  navy text is unreadable on a dark header, so a light-text version
                  renders in dark mode instead of recoloring via CSS filters. */}
              <Image src="/logo-header.png" alt="AU Income Tax — Calculate with confidence" width={211} height={56} loading="eager" className="h-12 sm:h-14 w-auto flex-shrink-0 dark:hidden" />
              <Image src="/logo-header-dark.png" alt="AU Income Tax — Calculate with confidence" width={211} height={56} className="h-12 sm:h-14 w-auto flex-shrink-0 hidden dark:block" />
            </a>
            <nav aria-label="Main navigation" className="hidden md:block">
              <SiteNav groups={NAV_GROUPS} links={NAV_TOP_LINKS} />
            </nav>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <MobileNav groups={NAV_GROUPS} links={NAV_TOP_LINKS} />
            </div>
          </div>

          {/* Trust bar — verifiable claims only, each backed by a page on the site (Methodology / Privacy Policy) */}
          <div className="border-t border-slate-100 dark:border-slate-700/60 bg-slate-50/80 dark:bg-slate-900/40">
            <div className="max-w-5xl mx-auto px-4 py-2 flex flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-5">
              {TRUST_SIGNALS.map((signal, i) => (
                <span key={signal} className={`${i < TRUST_SIGNALS_ON_PHONES ? 'inline-flex' : 'hidden md:inline-flex'} items-center gap-1 sm:gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap`}>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="flex-shrink-0 text-emerald-500">
                    <circle cx="6" cy="6" r="6" fill="currentColor" />
                    <path d="M3.5 6.2L5.2 7.8L8.5 4.2" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {signal}
                </span>
              ))}
            </div>
          </div>
        </header>
        </SiteOnly>

        <div id="main-content">
          {children}
        </div>

        <SiteOnly>
        {/* Vercel Web Analytics: cookieless, no personal data */}
        <script
          dangerouslySetInnerHTML={{
            __html: "window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };",
          }}
        />
        <script defer src="/_vercel/insights/script.js" />

        {/* Site-wide footer */}
        <footer className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 mt-8">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 mb-6">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-3">Calculators</p>
                <ul className="space-y-2" role="list">
                  <li><a href="/" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Income Tax</a></li>
                  <li><a href="/working-holiday-maker" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Working Holiday</a></li>
                  <li><a href="/88-days-calculator" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">88 Days Calculator</a></li>
                  <li><a href="/hecs-help-repayment" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">HECS-HELP Repayment</a></li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-3">Reference</p>
                <ul className="space-y-2" role="list">
                  <li><a href="/tax-brackets" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Tax Brackets 2026-27</a></li>
                  <li><a href="/salary-table" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Salary &amp; Tax Table</a></li>
                  <li><a href="/guides" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">All Guides</a></li>
                  <li><a href="/methodology" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Methodology</a></li>
                  <li><a href="/glossary" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Tax Glossary</a></li>
                  <li><a href="/changelog" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Changelog</a></li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-3">Popular guides</p>
                <ul className="space-y-2" role="list">
                  {FOOTER_POPULAR_GUIDES.map(g => (
                    <li key={g.href}>
                      <a href={g.href} className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">
                        {g.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-3">Salaries</p>
                <ul className="space-y-2" role="list">
                  {[60000, 80000, 100000, 120000, 150000].map(s => (
                    <li key={s}>
                      <a href={`/salary/${s}`} className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">
                        ${(s/1000).toFixed(0)}K salary
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-slate-400 mb-3">Site</p>
                <ul className="space-y-2" role="list">
                  <li><a href="/about" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">About</a></li>
                  <li><a href="/free-tax-calculator-widget" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Free Widget</a></li>
                  <li><a href="/contact" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Contact</a></li>
                  <li><a href="/privacy-policy" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Privacy Policy</a></li>
                  <li><CookieSettingsButton className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400" /></li>
                  <li><a href="/terms-of-use" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Terms of Use</a></li>
                  <li><a href="/tax-disclaimer" className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400">Tax Disclaimer</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-700 pt-6 text-center space-y-2">
              {/* Named byline — the "who created this" signal Google asks for on
                  financial (YMYL) content. Appears on every page of the site. */}
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Built and maintained by{' '}
                <a href="/about" className="font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400">
                  Borja Pérez
                </a>
                , who is not a tax agent. Rates come from official tables and calculations are documented in full on our{' '}
                <a href="/methodology" className="text-blue-500 hover:underline">methodology page</a>.
              </p>
              <p className="text-xs text-slate-400">
                Rates based on{' '}
                <a href="https://www.ato.gov.au" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">ATO</a>
                {' '}legislated 2026–27 tables. Last reviewed {LAST_REVIEWED}.
              </p>
              <p className="text-xs text-slate-400">
                For indicative purposes only — not financial or tax advice.{' '}
                <a href="/tax-disclaimer" className="text-blue-500 hover:underline">Full disclaimer →</a>
              </p>
              <p className="text-xs text-slate-400">
                Follow us:{' '}
                <a href="https://x.com/auincometax_au" target="_blank" rel="me noopener noreferrer" className="text-blue-500 hover:underline">X</a>
                {' · '}
                <a href="https://au.pinterest.com/auincometax/" target="_blank" rel="me noopener noreferrer" className="text-blue-500 hover:underline">Pinterest</a>
                {' · '}
                <a href="/guides" className="text-blue-500 hover:underline">All guides</a>
              </p>
              <p className="text-xs text-slate-400">
                © {new Date().getFullYear()} auincometax.com — Free Australian income tax calculator
              </p>
            </div>
          </div>
        </footer>
        <ConsentBanner />
        </SiteOnly>
      </body>
    </html>
  );
}
