import type { Metadata } from 'next';
import { socialMeta } from '@/lib/site';
import PayTaxTable from '@/components/PayTaxTable';

const PATH = '/weekly-tax-table';
const TITLE = 'Weekly Tax Calculator & Table 2026–27 (PAYG Withholding)';
const DESC =
  'Type your weekly pay to see the tax withheld and net pay in 2026-27, or read the table from $500 to $5,000. $1,500 a week: $299 withheld, $1,201 net.';

const ATO_LI = 'https://www.ato.gov.au/law/view/view.htm?docid=%22OPS%2FLI202618%2F00001%22';
const ATO_WEEKLY = 'https://www.ato.gov.au/tax-rates-and-codes/tax-table-weekly';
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
    q: 'How much tax is taken out of $1,000 a week in Australia in 2026-27?',
    a: 'If you are a resident and claim the tax-free threshold, your employer withholds $138 (including $20 for the Medicare levy) and you take home $862. Without the tax-free threshold, as in a second job, $249 is withheld.',
  },
  {
    q: 'How much tax do I pay on $1,500 a week?',
    a: 'A resident who claims the tax-free threshold has $299 withheld and takes home $1,201. With a HECS-HELP debt another $25 is withheld. Without the tax-free threshold it is $409, a foreign resident has $450 withheld, and a working holiday maker with a registered employer has $225 until their pay for the year passes $45,000.',
  },
  {
    q: 'How do employers work out weekly tax?',
    a: 'They take your weekly earnings, drop the cents, add 99 cents and apply the ATO formula y = ax − b for your scale, then round to the nearest dollar. For $1,500 a week with the tax-free threshold that is 0.32 × 1,500.99 − 181.7319 = 298.58, so $299.',
  },
  {
    q: 'What if there are 53 weekly pays in the financial year?',
    a: 'The formulas assume 52 pays, so a 53rd pay can leave you short at tax time. You can ask your employer to withhold an extra $3 a week on pay from $875 to $2,574, $7 from $2,575 to $3,649, and $12 from $3,650.',
  },
  {
    q: 'How much tax does a working holiday maker pay on weekly wages?',
    a: 'A registered employer withholds 15% until your pay for the year passes $45,000, so $150 on a $1,000 week. After that it is 30%. An employer that is not registered must use the foreign resident rate of 30% from the first dollar.',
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
const TD = 'px-3 py-2';

export default function WeeklyTaxTablePage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3">
            PAYG withholding · FY 2026–27
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            Weekly Tax Calculator and Table 2026–27
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-3xl">
            Tax withheld and take-home pay for weekly wages from $500 to $5,000, common in
            hospitality, retail, construction and farm work. Worked out with the ATO withholding
            formulas that payroll software uses from 1 July 2026.
          </p>
          <p className="text-xs text-slate-400 mt-3">
            Formulas checked against the ATO on 28 December 2026. By{' '}
            <a href="/about" className="text-blue-500 hover:underline">Borja Pérez</a>.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        <section className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-5 text-[15px] text-blue-900 dark:text-blue-200 leading-relaxed">
          <p>
            <strong>Quick answer:</strong> a resident who claims the tax-free threshold has{' '}
            <strong>$138</strong> withheld from a $1,000 week and takes home <strong>$862</strong>.
            On $1,500 a week it is $299 withheld and $1,201 net. Super of 12% ($120 and $180) is paid
            by your employer on top of your wage.
          </p>
        </section>

        <section aria-labelledby="table-title">
          <h2 id="table-title" className={H2}>
            Tax withheld per week, $500 to $5,000
          </h2>
          <p className={`${P} mb-4 max-w-3xl`}>
            Pick the options from your tax file number declaration and type your exact pay to see the
            amount your employer should withhold. Rows go up by $50 to $3,000 and then by $100.
          </p>
          <PayTaxTable period="weekly" />
        </section>

        <section>
          <h2 className={H2}>Tax on $1,500 a week, five ways</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              The same $1,500 leaves very different amounts in your bank account. What changes it is
              your residency, the tax-free threshold and any study loan:
            </p>
            <div className="overflow-x-auto max-w-2xl">
              <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800 text-left">
                    <th className="px-3 py-2 font-semibold">$1,500 a week, 2026-27</th>
                    <th className="px-3 py-2 font-semibold text-right">Withheld</th>
                    <th className="px-3 py-2 font-semibold text-right">Net pay</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>Resident, tax-free threshold claimed</td><td className={`${TD} text-right`}>$299</td><td className={`${TD} text-right`}>$1,201</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>Same, with a HECS-HELP debt</td><td className={`${TD} text-right`}>$324</td><td className={`${TD} text-right`}>$1,176</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>Resident, no tax-free threshold (second job)</td><td className={`${TD} text-right`}>$409</td><td className={`${TD} text-right`}>$1,091</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>Foreign resident</td><td className={`${TD} text-right`}>$450</td><td className={`${TD} text-right`}>$1,050</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>Working holiday maker, first $45,000 of the year</td><td className={`${TD} text-right`}>$225</td><td className={`${TD} text-right`}>$1,275</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Over 52 weeks, $1,500 is $78,000 a year. The first person has $15,548 withheld, and the
              tax and Medicare levy on $78,000 of taxable income are $15,480, so withholding is $68
              over before any deduction. Your refund mostly comes from deductions and from weeks you
              did not work, not from the table itself.
            </p>
            <p>
              For any other figure, type your exact pay in the box above the table. It applies the
              formula to the dollar, so $1,127 a week gives $179 withheld and $948 net, which the $50
              rows cannot show.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>How a weekly withholding amount is worked out</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              The ATO publishes a formula, y = ax − b, with a different pair of numbers (a and b)
              for each band of weekly earnings. Here is the calculation for $1,500 a week, for a
              resident who claims the tax-free threshold (scale 2):
            </p>
            <div className="overflow-x-auto max-w-xl">
              <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                <tbody className="font-mono tabular-nums">
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>Weekly earnings, cents dropped</td><td className={`${TD} text-right`}>$1,500.00</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>Add 99 cents (x)</td><td className={`${TD} text-right`}>1,500.99</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>Band $1,282 to $2,596: a = 0.3200, b = 181.7319</td><td className={`${TD} text-right`}>0.32 × 1,500.99 − 181.7319</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>Result</td><td className={`${TD} text-right`}>298.58</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700 font-semibold"><td className={TD}>Rounded to the nearest dollar</td><td className={`${TD} text-right`}>$299</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The a and b values blend the 2026-27 tax rates, the Medicare levy and the low income
              tax offset into one line per band. That is why 0.32 is not one of the tax rates: it is
              the 30% rate plus the 2% Medicare levy.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>Weekly withholding versus your tax return</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              PAYG withholding assumes you earn the same wage for 52 weeks. Weekly pay often
              isn&rsquo;t like that: shifts change, seasons end, and many people only work part of
              the year. Your actual tax is calculated once, in your tax return, on the income you
              really earned between 1 July and 30 June.
            </p>
            <p>
              If you work 20 weeks at $1,000 and then stop, $2,760 is withheld, but $20,000 of
              income for the year is well inside the range where a resident pays little or no tax
              once the tax-free threshold and the low income tax offset (LITO) are applied. Most of
              that money comes back as a refund. Use the{' '}
              <a href="/" className={LINK}>income tax calculator</a> with your real yearly income to
              estimate it.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>Years with 53 weekly pays</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              52 weeks are 364 days, one short of a year (two in a leap year). Every five or six
              years a weekly payroll lands 53 pay days in one financial year. The formulas are
              built for 52, so the extra pay is not covered and you could owe tax. On request, your
              employer can withhold a little more each week:
            </p>
            <div className="overflow-x-auto max-w-md">
              <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800 text-left">
                    <th className="px-3 py-2 font-semibold">Weekly earnings</th>
                    <th className="px-3 py-2 font-semibold text-right">Extra per week</th>
                  </tr>
                </thead>
                <tbody className="font-mono tabular-nums">
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>$875 to $2,574</td><td className={`${TD} text-right`}>$3</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>$2,575 to $3,649</td><td className={`${TD} text-right`}>$7</td></tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700"><td className={TD}>$3,650 and over</td><td className={`${TD} text-right`}>$12</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              Source: ATO Schedule 1, &ldquo;When there are 53 pays in a financial year&rdquo; (LI
              2026/18).
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>Second jobs, HELP debts and visas</h2>
          <ul className={`space-y-3 list-disc pl-5 ${P}`}>
            <li>
              <strong>Second job:</strong> you claim the tax-free threshold from one employer only.
              The other uses the &ldquo;No&rdquo; column, which takes $249 from $1,000 instead of
              $138. More in <a href="/guides/tax-on-a-second-job" className={LINK}>tax on a second job</a>.
            </li>
            <li>
              <strong>HECS-HELP:</strong> nothing extra below $1,337 a week if you claim the
              tax-free threshold ($987 if you don&rsquo;t). At $2,000 a week the ATO formula adds
              $100. See the <a href="/hecs-help-repayment" className={LINK}>HECS-HELP calculator</a>.
            </li>
            <li>
              <strong>Working holiday makers:</strong> 15% of each pay with a registered employer
              until $45,000 for the year, then 30%. At $1,000 a week you cross $45,000 after 45
              weeks. The <a href="/working-holiday-maker" className={LINK}>working holiday tax calculator</a>{' '}
              covers the full year.
            </li>
            <li>
              <strong>Foreign residents:</strong> 30% from the first dollar and no Medicare levy,
              so $300 on $1,000.
            </li>
          </ul>
          <p className={`${P} mt-4`}>
            To match these figures with your own pay, read{' '}
            <a href="/guides/how-to-read-your-payslip" className={LINK}>how to read your payslip</a>.
            The yearly rates are on the <a href="/tax-brackets" className={LINK}>2026-27 tax brackets</a>{' '}
            page, and if you are paid every two weeks use the{' '}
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
            Sources: ATO,{' '}
            <a href={ATO_LI} {...EXT}>Taxation Administration (Withholding Schedules) Instrument 2026</a>{' '}
            (Schedule 1 scales 1, 2, 3 and 5, Schedule 8 and Schedule 15, in force from 1 July 2026),
            the <a href={ATO_WEEKLY} {...EXT}>weekly tax table</a>,{' '}
            <a href={ATO_SCHEDULE_8} {...EXT}>Schedule 8</a> and{' '}
            <a href={ATO_SCHEDULE_15} {...EXT}>Schedule 15</a>, all checked 28 December 2026. Our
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
