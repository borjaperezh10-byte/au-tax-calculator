import type { Metadata } from 'next';
import { socialMeta } from '@/lib/site';
import PayTaxTable from '@/components/PayTaxTable';
import Infographic from '@/components/Infographic';

const PATH = '/fortnightly-tax-table';
const TITLE = 'Fortnightly Tax Table Australia 2026–27 | PAYG Take-Home Pay';
const DESC =
  'Tax withheld from fortnightly pay in 2026-27, from $1,000 to $10,000: Medicare levy, HECS-HELP, net pay and 12% super, using the ATO withholding formulas.';

const ATO_LI = 'https://www.ato.gov.au/law/view/view.htm?docid=%22OPS%2FLI202618%2F00001%22';
const ATO_FORTNIGHTLY = 'https://www.ato.gov.au/tax-rates-and-codes/tax-table-fortnightly';
const ATO_SCHEDULE_8 =
  'https://www.ato.gov.au/tax-rates-and-codes/schedule-8-statement-of-formulas-for-calculating-study-and-training-support-loans-components';
const ATO_SCHEDULE_15 = 'https://www.ato.gov.au/tax-rates-and-codes/schedule-15-tax-table-for-working-holiday-makers';
const ATO_WITHHELD_CALC = 'https://www.ato.gov.au/calculators-and-tools/tax-withheld-calculator';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...socialMeta(TITLE, DESC, PATH),
  alternates: { canonical: PATH },
  authors: [{ name: 'Borja Pérez', url: 'https://www.auincometax.com/about' }],
};

const FAQS = [
  {
    q: 'How much tax comes out of a $3,000 fortnightly pay in 2026-27?',
    a: 'For an Australian resident who claims the tax-free threshold, the employer withholds $598, which includes $60 for the Medicare levy. Net pay is $2,402, and the employer pays $360 of super (12%) on top.',
  },
  {
    q: 'Why is the tax on my payslip different from my annual tax divided by 26?',
    a: 'Employers use the ATO withholding formulas, which convert each pay to a weekly amount, round it to the dollar and double it. They also spread the low income tax offset across the year. The result is close to, but not the same as, your final tax, and the difference is settled when you lodge your tax return.',
  },
  {
    q: 'What happens in a year with 27 fortnightly pays?',
    a: 'The ATO formulas assume 26 pays. With 27, about one extra pay of income is taxed using the same per-pay amounts, so too little may be withheld. You can ask your employer to withhold an extra $12 a fortnight on pay from $1,700 to $5,199, $27 from $5,200 to $7,249, and $48 from $7,250.',
  },
  {
    q: 'How much is withheld for HECS-HELP from a fortnightly pay?',
    a: 'Nothing until your pay is about $2,674 a fortnight if you claim the tax-free threshold. Above that the ATO Schedule 8 formula applies; at $4,000 a fortnight it adds $200 to the tax withheld.',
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

export default function FortnightlyTaxTablePage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3">
            PAYG withholding · FY 2026–27
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            Fortnightly Tax Table 2026–27
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-3xl">
            How much tax your employer takes out of each fortnightly pay, and what lands in your
            account. Figures use the ATO withholding formulas in force from 1 July 2026, the same
            ones payroll software uses, so they should match your payslip to the dollar.
          </p>
          <p className="text-xs text-slate-400 mt-3">
            Formulas checked against the ATO on 17 December 2026. By{' '}
            <a href="/about" className="text-blue-500 hover:underline">Borja Pérez</a>.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        <section className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-5 text-[15px] text-blue-900 dark:text-blue-200 leading-relaxed">
          <p>
            <strong>Quick answer:</strong> on a $3,000 fortnightly pay, a resident who claims the
            tax-free threshold has <strong>$598</strong> withheld (Medicare levy included) and takes
            home <strong>$2,402</strong>. On $2,000 the figure is $276 withheld and $1,724 net. Your
            employer pays 12% super on top, which is $360 on a $3,000 fortnight.
          </p>
        </section>

        <section aria-labelledby="table-title">
          <h2 id="table-title" className={H2}>
            Tax withheld per fortnight, $1,000 to $10,000
          </h2>
          <p className={`${P} mb-4 max-w-3xl`}>
            Rows go up by $100 to $6,000 and then by $250. Use the buttons to match your tax file
            number declaration: whether you claimed the tax-free threshold, have a HELP debt, or are
            a foreign resident or working holiday maker.
          </p>
          <PayTaxTable period="fortnightly" />
        </section>

        <Infographic
          file="fortnightly-pay-after-tax-australia-2026-27"
          alt="Fortnightly take-home pay in Australia for 2026–27, for salaries from $50,000 to $150,000, with and without a HECS debt. For example, $80,000 a year is $2,455 a fortnight, or $2,395 with HECS, and $100,000 is $2,978, or $2,802 with HECS."
          caption="Take-home pay per fortnight by yearly salary, for a resident who claims the tax-free threshold."
        />

        <section>
          <h2 className={H2}>Withholding is not your final tax</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              The amount in the table is PAYG withholding. It is your employer&rsquo;s estimate of
              your tax, paid to the ATO each fortnight. Your real tax is only worked out after 30
              June, when you lodge your tax return and the ATO applies the 2026-27 rates to your
              whole year of income.
            </p>
            <p>
              The formulas assume you earn the same every fortnight for 26 fortnights. They already
              build in the low income tax offset (LITO, up to $700) and the Medicare levy
              low-income reduction, so a resident on a modest wage does not wait until tax time to
              see them. If your pay changes during the year, or you have a second job, deductions or
              investment income, the two figures drift apart.
            </p>
            <p>
              Example: $2,000 every fortnight is $52,000 a year. The table withholds $276 a
              fortnight, $7,176 over 26 pays. Our{' '}
              <a href="/" className={LINK}>annual calculator</a> puts the tax and Medicare levy on
              $52,000 at $6,940 after LITO, so this person can expect a refund of a little over $200, before any
              deductions. At $3,000 a fortnight ($78,000 a year) the gap is only $68.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>When 2026-27 has 27 fortnightly pays</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              A year has 26 fortnights plus one or two spare days. Every 11 years or so, those days
              add up and a payroll that pays on a fixed weekday runs 27 pays inside one financial
              year. Whether that happens to you depends on your employer&rsquo;s pay day, not on the
              calendar alone.
            </p>
            <p>
              The ATO formulas assume 26 pays, so in a 27-pay year your employer withholds too
              little and you may get a bill at tax time. The ATO lets you ask your employer to
              withhold a fixed extra amount from each pay:
            </p>
            <div className="overflow-x-auto max-w-md">
              <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800 text-left">
                    <th className="px-3 py-2 font-semibold">Fortnightly earnings</th>
                    <th className="px-3 py-2 font-semibold text-right">Extra per fortnight</th>
                  </tr>
                </thead>
                <tbody className="font-mono tabular-nums">
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-3 py-2">$1,700 to $5,199</td><td className="px-3 py-2 text-right">$12</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-3 py-2">$5,200 to $7,249</td><td className="px-3 py-2 text-right">$27</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className="px-3 py-2">$7,250 and over</td><td className="px-3 py-2 text-right">$48</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              Source: ATO Schedule 1, &ldquo;When there are 27 pays in a financial year&rdquo; (LI
              2026/18). It is optional: the extra amount is credited to you in your tax return like
              any other withholding.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>Which column applies to you</h2>
          <ul className={`space-y-3 list-disc pl-5 ${P}`}>
            <li>
              <strong>Tax-free threshold &ldquo;No&rdquo;:</strong> what a second employer uses.
              At $2,000 a fortnight it withholds $498 instead of $276. Read{' '}
              <a href="/guides/tax-on-a-second-job" className={LINK}>tax on a second job</a> to see
              why, and how the difference comes back.
            </li>
            <li>
              <strong>HECS-HELP:</strong> the extra amount starts once the weekly equivalent of your
              pay reaches $1,337 ($2,674 a fortnight) with the tax-free threshold, or $987 a week
              ($1,974 a fortnight) without it. Compulsory repayments are now marginal, so the
              amount grows gradually. The{' '}
              <a href="/hecs-help-repayment" className={LINK}>HECS-HELP calculator</a> shows the
              yearly figure.
            </li>
            <li>
              <strong>Foreign resident:</strong> 30% from the first dollar up to $135,000 a year,
              with no Medicare levy. $3,000 a fortnight means $900 withheld.
            </li>
            <li>
              <strong>Working holiday maker:</strong> 15% with a registered employer, so $450 on
              $3,000. Once your pay for the year passes $45,000, which happens after the 15th
              fortnight at $3,000, the rate goes up to 30%. See the{' '}
              <a href="/working-holiday-maker" className={LINK}>working holiday tax calculator</a>.
            </li>
          </ul>
        </section>

        <section>
          <h2 className={H2}>Check it against your payslip</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              Your payslip shows gross pay, PAYG tax and net pay for the fortnight, plus the super
              your employer paid. If PAYG tax differs from this table by more than a dollar or two,
              check the tax file number declaration you gave your employer, any salary sacrifice or
              allowances, and whether the pay included a bonus or back pay. Our guide on{' '}
              <a href="/guides/how-to-read-your-payslip" className={LINK}>how to read your payslip</a>{' '}
              goes through each line.
            </p>
            <p>
              Need the tax rates behind these numbers? See the{' '}
              <a href="/tax-brackets" className={LINK}>2026-27 tax brackets</a>. Paid weekly? Use
              the <a href="/weekly-tax-table" className={LINK}>weekly tax table</a>.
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
        </section>

        <section className="text-xs text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-700 pt-6">
          <p>
            Sources: ATO,{' '}
            <a href={ATO_LI} {...EXT}>Taxation Administration (Withholding Schedules) Instrument 2026</a>{' '}
            (Schedule 1 scales 1, 2, 3 and 5, Schedule 8 and Schedule 15, in force from 1 July 2026),
            the <a href={ATO_FORTNIGHTLY} {...EXT}>fortnightly tax table</a>,{' '}
            <a href={ATO_SCHEDULE_8} {...EXT}>Schedule 8</a> and{' '}
            <a href={ATO_SCHEDULE_15} {...EXT}>Schedule 15</a>, all checked 17 December 2026. Our
            figures match the ATO&rsquo;s published sample data for every scale. To check a single
            pay, use the ATO <a href={ATO_WITHHELD_CALC} {...EXT}>tax withheld calculator</a>. More
            on our method in the <a href="/methodology" className={LINK}>methodology</a>.
          </p>
          <p className="mt-2">
            General information only. It is not tax advice and does not cover every situation, such
            as tax offsets claimed through your employer, allowances or salary sacrifice. See our{' '}
            <a href="/tax-disclaimer" className={LINK}>tax disclaimer</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
