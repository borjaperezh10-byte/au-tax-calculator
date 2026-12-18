import type { Metadata } from 'next';
import { socialMeta } from '@/lib/site';
import PaydaySuperCalculator from '@/components/PaydaySuperCalculator';

const PATH = '/payday-super-calculator';
const TITLE = 'Payday Super Calculator 2026–27 | Qualifying Earnings & Due Date';
const DESC =
  'Work out qualifying earnings, the 12% super guarantee and the date your fund must receive it under Payday Super: 7 business days after payday, or 20 for new staff.';

const ATO_QE =
  'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/paying-super-on-payday/what-payments-are-qualifying-earnings';
const ATO_DEADLINES =
  'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/paying-super-on-payday/payment-deadlines-for-payday-super';
const ATO_MCB =
  'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/paying-super-on-payday/what-payments-are-qualifying-earnings/maximum-contributions-base';
const FWO_2026 = 'https://www.fairwork.gov.au/employment-conditions/public-holidays/2026-public-holidays';
const FWO_2027 = 'https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...socialMeta(TITLE, DESC, PATH),
  alternates: { canonical: PATH },
  authors: [{ name: 'Borja Pérez', url: 'https://www.auincometax.com/about' }],
};

const FAQS = [
  {
    q: 'How many days does an employer have to pay super under Payday Super?',
    a: 'The super fund must receive the contribution within 7 business days after payday. For the first contribution for a new or rehired employee, or the first one to a new fund, the limit is 20 business days.',
  },
  {
    q: 'What counts as a business day for Payday Super?',
    a: 'Any day that is not a Saturday, a Sunday or a public holiday that applies to the whole of an Australian state or territory. A state-wide holiday in another state still counts, so NT Picnic Day pushes the deadline back for an employer in Sydney.',
  },
  {
    q: 'Is super paid on overtime from 1 July 2026?',
    a: 'Generally no. Overtime outside the ordinary hours set by an award or agreement is not qualifying earnings. If ordinary hours are not clearly identified, all hours worked count as ordinary hours and super is due on them.',
  },
  {
    q: 'Does salary sacrifice reduce the super guarantee?',
    a: 'No. Amounts sacrificed to super still count as qualifying earnings, and they do not count towards the 12% the employer must pay. On $3,000 with $300 sacrificed, the employer pays $360 of super guarantee and the fund receives $660 in total.',
  },
  {
    q: 'Is there a limit on qualifying earnings in 2026-27?',
    a: 'Yes. The maximum contributions base for 2026-27 is $270,830 of qualifying earnings per employer for the financial year. Once an employee reaches it, the employer does not have to pay super guarantee for the rest of the year.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Payday Super Calculator 2026-27',
  url: 'https://www.auincometax.com' + PATH,
  description: DESC,
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Any',
  inLanguage: 'en-AU',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'AUD' },
  publisher: { '@type': 'Organization', name: 'AU Income Tax Calculator', url: 'https://www.auincometax.com' },
};

const P = 'text-slate-600 dark:text-slate-300 leading-relaxed text-[15px]';
const H2 = 'text-xl font-bold text-slate-900 dark:text-white mb-3';
const LINK = 'text-blue-600 dark:text-blue-400 hover:underline';
const EXT = { target: '_blank', rel: 'noopener noreferrer', className: LINK } as const;
const TD = 'px-3 py-2';

const DEADLINE_EXAMPLES = [
  ['Thu 9 July 2026', 'New employee, first contribution (20 days)', 'Fri 7 August 2026', 'NT Picnic Day (3 Aug) is skipped. This is the ATO’s own example.'],
  ['Thu 30 July 2026', 'Regular pay (7 days)', 'Tue 11 August 2026', 'NT Picnic Day skipped. Also from the ATO example.'],
  ['Thu 1 October 2026', 'Regular pay (7 days)', 'Tue 13 October 2026', 'Labour Day in NSW, ACT and SA and King’s Birthday in QLD (5 Oct).'],
  ['Thu 24 December 2026', 'Regular pay (7 days)', 'Thu 7 January 2027', 'Christmas, the Boxing Day holiday (28 Dec) and New Year’s Day.'],
];

export default function PaydaySuperCalculatorPage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3">
            Payday Super · FY 2026–27
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            Payday Super Calculator
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Enter one pay to see its qualifying earnings, the 12% super guarantee on it and the date
            the super fund must receive the money. For employees checking their super and small
            employers checking their payroll.
          </p>
          <p className="text-xs text-slate-400 mt-3">
            Rules checked against the ATO on 17 December 2026. By{' '}
            <a href="/about" className="text-blue-500 hover:underline">Borja Pérez</a>.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-12">
        <section className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-5 text-[15px] text-blue-900 dark:text-blue-200 leading-relaxed">
          <p>
            <strong>Quick answer:</strong> from 1 July 2026 super is 12% of each pay&rsquo;s{' '}
            <strong>qualifying earnings</strong> (ordinary pay, loadings, paid leave, commissions,
            bonuses and salary sacrifice, but not overtime or reimbursements). The fund must receive
            it within <strong>7 business days</strong> after payday, or 20 for a new employee&rsquo;s
            first contribution. A $3,000 fortnight means $360 of super.
          </p>
        </section>

        <PaydaySuperCalculator />

        <section>
          <h2 className={H2}>How the calculator works</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              It adds up the parts of the pay that the ATO lists as qualifying earnings (QE), shows
              what it left out, and applies the 12% super guarantee rate. If you enter the QE the same
              employer has already paid since 1 July, it stops at the 2026-27{' '}
              <a href={ATO_MCB} {...EXT}>maximum contributions base</a> of $270,830.
            </p>
            <p>
              Enter the pay before salary sacrifice. Amounts you sacrifice to super stay in QE, and
              the calculator adds them to the super guarantee to show the total that should reach
              your fund. Amounts sacrificed to anything else, such as a novated lease, are not QE, so
              leave them out of the base pay.
            </p>
            <p>
              For the due date it counts business days after payday. Weekends and public holidays
              that cover a whole state or territory, in any state, are skipped. Where a holiday only
              covers part of a state, or can be moved by regional councils (Melbourne Cup, the WA
              King&rsquo;s Birthday) or only starts in the evening (Christmas Eve and New Year&rsquo;s
              Eve in some states), we count the day as a business day. That keeps the date we show on
              or before the legal deadline.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>Due dates in practice</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 text-left">
                  <th className={`${TD} font-semibold`}>Payday</th>
                  <th className={`${TD} font-semibold`}>Contribution</th>
                  <th className={`${TD} font-semibold`}>Fund must receive it by</th>
                  <th className={`${TD} font-semibold`}>Days skipped</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                {DEADLINE_EXAMPLES.map(row => (
                  <tr key={row[0]} className="border-t border-slate-200 dark:border-slate-700">
                    {row.map((c, i) => (
                      <td key={i} className={`${TD} ${i === 2 ? 'font-semibold' : ''}`}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={`${P} mt-4`}>
            The deadline is when the fund <strong>receives</strong> the money with enough detail to
            allocate it, not when the employer sends it. Clearing houses and bank transfers take
            time, so employers who pay on the last day risk missing it. A bonus, commission or back
            pay paid outside the normal pay cycle is due 7 business days after the next regular
            payday.
          </p>
        </section>

        <section>
          <h2 className={H2}>What counts and what doesn&rsquo;t</h2>
          <p className={P}>
            The full line-by-line list, with three worked fortnightly payslips and what happens when
            an employer pays late, is in our guide to{' '}
            <a href="/guides/qualifying-earnings-payday-super" className={LINK}>qualifying earnings under Payday Super</a>.
            For what the change means on your payslip and in your super account, read{' '}
            <a href="/guides/payday-super" className={LINK}>Payday Super: what changes for you</a>. To see
            the super next to the tax on each pay, use the{' '}
            <a href="/fortnightly-tax-table" className={LINK}>fortnightly tax table</a>.
          </p>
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
        </section>

        <section className="text-xs text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-700 pt-6">
          <p>
            Sources: ATO, <a href={ATO_QE} {...EXT}>what payments are qualifying earnings</a> (updated
            2 September 2026), <a href={ATO_DEADLINES} {...EXT}>payment deadlines for Payday Super</a>{' '}
            (updated 29 September 2026) and <a href={ATO_MCB} {...EXT}>maximum contributions base</a>{' '}
            (updated 13 October 2026); Fair Work Ombudsman public holiday lists for{' '}
            <a href={FWO_2026} {...EXT}>2026</a> and <a href={FWO_2027} {...EXT}>2027</a>. All checked
            17 December 2026. The deadline calculation covers paydays from 1 July 2026 to 30 June 2027.
          </p>
          <p className="mt-2">
            General information only. It is not tax, legal or payroll advice, and awards or
            agreements can require more super than the minimum. See our{' '}
            <a href="/methodology" className={LINK}>methodology</a> and{' '}
            <a href="/tax-disclaimer" className={LINK}>tax disclaimer</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
