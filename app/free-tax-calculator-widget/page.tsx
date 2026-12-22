import type { Metadata } from 'next';
import EmbedCodeBox from '@/components/EmbedCodeBox';
import { EMBED_WIDGETS, embedCode } from '@/lib/embed';
import { socialMeta } from '@/lib/site';

const PATH = '/free-tax-calculator-widget';
const TITLE = 'Free Australian Tax Calculator Widget for Your Site';
const DESC =
  'Add a free 2026-27 Australian income tax or working holiday tax calculator to your website. Copy one block of HTML: no ads, no cookies, no sign-up.';

const ATO_RESIDENT = 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents';
const ATO_WHM = 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-working-holiday-makers';
const ATO_HELP = 'https://www.ato.gov.au/tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...socialMeta(TITLE, DESC, PATH),
  alternates: { canonical: PATH },
  authors: [{ name: 'Borja Pérez', url: 'https://www.auincometax.com/about' }],
};

const FAQS = [
  {
    q: 'Is the widget really free?',
    a: 'Yes, for personal and commercial websites, with no account, no ads inside the widget and no limit on page views. Please do not present it as an official ATO tool or as your own tax advice.',
  },
  {
    q: 'Do I have to keep the credit link under the widget?',
    a: 'No. The line under the calculator is optional and you can remove or reword it. The small link inside the widget stays, because it takes your readers to the full breakdown and the method.',
  },
  {
    q: 'What happens when the tax rates change?',
    a: 'The calculator loads from auincometax.com, so when we update the rates it changes on your site too. You do not need to paste new code.',
  },
  {
    q: 'Does the widget use cookies or collect what people type?',
    a: 'No. It sets no cookies and the figures stay in the browser. We count, without any identifier, how many times the widget loads, on which website, and how many times it is used.',
  },
  {
    q: 'Will it slow my page down?',
    a: 'The code uses lazy loading, so the browser normally waits to load the calculator until the reader scrolls near it. It runs in its own frame and cannot change the styles of your page.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const P = 'text-slate-600 dark:text-slate-300 leading-relaxed text-[15px]';
const H2 = 'text-xl font-bold text-slate-900 dark:text-white mb-3';
const LINK = 'text-blue-600 dark:text-blue-400 hover:underline';
const EXT = { target: '_blank', rel: 'noopener noreferrer', className: LINK } as const;

export default function WidgetPage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            Free Australian tax calculator widget for your website
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-2xl">
            Give your readers a 2026–27 take-home pay calculator without building one. Copy the code, paste it
            into your page and it works. No ads, no cookies and no sign-up.
          </p>
          <p className="text-xs text-slate-400 mt-3">
            By <a href="/about" className="text-blue-500 hover:underline">Borja Pérez</a>. December 2026.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {EMBED_WIDGETS.map(w => (
          <section key={w.path}>
            <h2 className={H2}>{w.name}</h2>
            <p className={`${P} mb-4`}>{w.blurb}</p>
            <div className="grid gap-6 md:grid-cols-2">
              <iframe
                src={w.path}
                width="100%"
                height={w.height}
                loading="lazy"
                title={w.title}
                className="max-w-[480px] rounded-xl border border-slate-200"
              />
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Embed code</h3>
                <EmbedCodeBox code={embedCode(w)} label={`Embed code: ${w.name}`} />
              </div>
            </div>
          </section>
        ))}

        <section>
          <h2 className={H2}>How to add it to your site</h2>
          <ol className={`list-decimal pl-5 space-y-2 ${P}`}>
            <li>Press <strong>Copy embed code</strong> next to the calculator you want.</li>
            <li>
              In WordPress, add a <strong>Custom HTML</strong> block where you want the calculator and paste the
              code. In other site builders, look for the element that accepts HTML or embed code.
            </li>
            <li>Preview the page, try a salary and publish.</li>
          </ol>
          <p className={`${P} mt-4`}>
            If the calculator does not appear, your site builder is probably removing iframes. Some hosted plans
            only allow them on paid tiers or for administrators. You can link to the{' '}
            <a href="/" className={LINK}>income tax calculator</a> or the{' '}
            <a href="/working-holiday-maker" className={LINK}>working holiday calculator</a> instead.
          </p>
          <p className={`${P} mt-4`}>
            The widget fills the width of its column up to 480 pixels. To make it wider or narrower, change{' '}
            <code className="font-mono text-sm">max-width:480px</code> in the code. Keep the height as it
            is so nothing is cut off.
          </p>
        </section>

        <section>
          <h2 className={H2}>What it calculates</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              Both widgets work out the tax on a full year of pay and spread it over each pay. Employers use the
              ATO withholding tables instead, so a payslip can differ by a few dollars. The 12% employer super
              is shown on top of the pay, not taken from it.
            </p>
            <p>
              <strong>Income tax calculator.</strong> It applies the 2026–27{' '}
              <a href={ATO_RESIDENT} {...EXT}>resident rates</a>, the low income tax offset, the Medicare levy
              and, if you tick the box, the <a href={ATO_HELP} {...EXT}>HELP repayment</a>, which starts above
              $69,528. It assumes a resident for the full year with private hospital cover, so there is no
              Medicare levy surcharge, and it leaves out deductions.
            </p>
            <p>
              <strong>Working holiday calculator.</strong> It applies the{' '}
              <a href={ATO_WHM} {...EXT}>working holiday maker rates</a>: 15% on the first $45,000 and 30% from
              there to $135,000. The rates are the same for visas 417 and 462. The weeks worked matter because
              the 15% limit is yearly. It assumes no Medicare levy, which is the usual case.
            </p>
            <p>
              The Medicare levy uses the 2025–26 low-income thresholds, the latest published. The formulas are in
              our <a href="/methodology" className={LINK}>methodology</a>.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>Frequently asked questions</h2>
          <div className="space-y-5">
            {FAQS.map(f => (
              <div key={f.q}>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{f.q}</h3>
                <p className={P}>{f.a}</p>
              </div>
            ))}
          </div>
          <p className={`${P} mt-5`}>
            Need another size, colour or calculator? <a href="/contact" className={LINK}>Write to us</a>.
          </p>
        </section>

        <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-700 pt-6">
          General information only, not financial or tax advice. We are not affiliated with the ATO. Using the
          widget means accepting our <a href="/terms-of-use" className={LINK}>terms of use</a>. See also the{' '}
          <a href="/tax-disclaimer" className={LINK}>tax disclaimer</a> and the{' '}
          <a href="/privacy-policy" className={LINK}>privacy policy</a>.
        </p>
      </div>
    </main>
  );
}
