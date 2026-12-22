import type { Metadata } from 'next';
import { socialMeta } from '@/lib/site';
import { compareTaxCuts, fmtAUD } from '@/lib/tax';
import TaxCutsCalculator from '@/components/TaxCutsCalculator';

const PATH = '/tax-cuts-calculator';
const TITLE = 'Australian Tax Cuts Calculator: 2026–27 vs 2027–28';
const DESC =
  'See how much less tax you pay in 2026–27 and 2027–28: the 15% and 14% rates, the $1,000 work deduction and the $250 offset, compared with 2025–26.';

const ATO_RATES = 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents';
const ATO_CUTS =
  'https://www.ato.gov.au/about-ato/new-legislation/in-detail/individuals/personal-income-tax-new-tax-cuts-for-every-australian-taxpayer';
const ATO_WATO =
  'https://www.ato.gov.au/about-ato/new-legislation/in-detail/individuals/working-australians-tax-offset';
const ATO_DEDUCTION =
  'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/deductions-you-can-claim/work-related-deductions/standard-deduction-for-work-related-expenses';
const ATO_HELP = 'https://www.ato.gov.au/tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds';
const ACT = 'https://www.legislation.gov.au/C2026A00049';
const BUDGET_EXPLAINER = 'https://budget.gov.au/content/factsheets/download/tax-explainers-new-tax-cuts-workers.pdf';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...socialMeta(TITLE, DESC, PATH),
  alternates: { canonical: PATH },
  authors: [{ name: 'Borja Pérez', url: 'https://www.auincometax.com/about' }],
};

const FAQS = [
  {
    q: 'What tax cuts start on 1 July 2027?',
    a: 'Two. The rate on income between $18,201 and $45,000 falls from 15% to 14%, worth up to $268 a year, and residents with income from work get a new Working Australians tax offset of up to $250. Both are law. At $50,000 or more from work they add up to $518 a year.',
  },
  {
    q: 'What changed on 1 July 2026?',
    a: 'The rate on income between $18,201 and $45,000 fell from 16% to 15%, worth up to $268 a year, and a standard deduction of up to $1,000 for work expenses started. You claim the deduction in the 2026-27 tax return, which you lodge from July 2027.',
  },
  {
    q: 'How much is the $1,000 instant work deduction worth?',
    a: 'If you claimed nothing before, $320 a year at a salary of $80,000: 30% income tax plus the 2% Medicare levy. If you already claimed $300 of expenses, only the extra $700 is new, which is $224. If your expenses are above $1,000, it is worth nothing extra and you claim your actual expenses.',
  },
  {
    q: 'Will the tax cuts show up in my pay or in my refund?',
    a: 'The lower rates reach your pay through the ATO withholding tables. The $1,000 deduction and the $250 offset are worked out when you lodge your tax return, so they normally appear as a bigger refund or a smaller bill.',
  },
  {
    q: 'Do the tax cuts change my HECS-HELP repayment?',
    a: 'The rate cuts and the $250 offset do not, because the repayment is based on repayment income, not on tax. The $1,000 deduction can: it lowers your taxable income, so someone in the 15% repayment band who claimed nothing before repays up to $150 less that year. The debt itself does not shrink.',
  },
  {
    q: 'Do working holiday makers get these tax cuts?',
    a: 'Generally no. The 15% and 14% rates on $18,201 to $45,000 belong to the resident scale, and the deduction and the offset are for Australian residents for tax purposes. Working holiday makers have their own rates, so use the working holiday calculator instead.',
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
  name: 'Australian Tax Cuts Calculator 2026-27 vs 2027-28',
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

const RULES = [
  ['Rate on $18,201 to $45,000', '16%', '15%', '14%'],
  ['Standard work deduction', 'None', 'Up to $1,000', 'Up to $1,000'],
  ['Working Australians tax offset', 'None', 'None', 'Up to $250'],
  ['Low income tax offset', 'Up to $700', 'Up to $700', 'Up to $700'],
  ['30%, 37% and 45% brackets', 'From $45,001, $135,001 and $190,001', 'No change', 'No change'],
];

const SALARIES = [25_000, 30_000, 40_000, 50_000, 60_000, 80_000, 100_000, 150_000, 200_000];
const SAVINGS = SALARIES.map(salary => {
  const [, now, next] = compareTaxCuts({ salary, workExpenses: 0, help: false });
  const [, nowOwn, nextOwn] = compareTaxCuts({ salary, workExpenses: 1_000, help: false });
  return [salary, now.saving.total, next.saving.total, nowOwn.saving.total, nextOwn.saving.total].map(n => fmtAUD(Math.round(n)));
});

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border border-slate-200 dark:border-slate-700">
        <thead>
          <tr className="bg-slate-50 dark:bg-slate-800 text-left">
            {head.map(h => (
              <th key={h} className={`${TD} font-semibold text-slate-600 dark:text-slate-300`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="text-slate-700 dark:text-slate-300">
          {rows.map(r => (
            <tr key={r[0]} className="border-t border-slate-200 dark:border-slate-700">
              {r.map((c, i) => (
                <td key={i} className={`${TD} ${i === 0 ? 'font-medium' : ''}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TaxCutsCalculatorPage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3">
            Tax changes · 2025–26 to 2027–28
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            Australian Tax Cuts Calculator: 2026–27 vs 2027–28
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Enter your salary to see your tax under three years of rules side by side: the 15% and 14%
            rates, the $1,000 work deduction and the $250 Working Australians tax offset.
          </p>
          <p className="text-xs text-slate-400 mt-3">
            Rules checked against the ATO and the legislation on 22 December 2026. By{' '}
            <a href="/about" className="text-blue-500 hover:underline">Borja Pérez</a>.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-12">
        <section className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-5 text-[15px] text-blue-900 dark:text-blue-200 leading-relaxed">
          <p>
            <strong>Quick answer:</strong> on $80,000 with no work expenses to claim, a resident pays{' '}
            <strong>$588 less</strong> tax in 2026–27 than in 2025–26, and <strong>$1,106 less</strong> in
            2027–28. The lower rate gives $268 and then $536, the $1,000 deduction gives $320 and, from
            1 July 2027, the new offset gives $250. All of it is already law.
          </p>
        </section>

        <TaxCutsCalculator />

        <section>
          <h2 className={H2}>What applies in each year</h2>
          <Table head={['Rule', '2025–26', '2026–27', '2027–28']} rows={RULES} />
          <p className={`${P} mt-4`}>
            Income years run from 1 July to 30 June. The $1,000 deduction applies now, but you only see it
            when you lodge your 2026–27 return from July 2027. The $250 offset first appears in the 2027–28
            return, from July 2028.
          </p>
        </section>

        <section>
          <h2 className={H2}>Tax saved a year, by salary</h2>
          <Table
            head={['Salary', '2026–27, no expenses', '2027–28, no expenses', '2026–27, $1,000 of expenses', '2027–28, $1,000 of expenses']}
            rows={SAVINGS}
          />
          <p className="text-xs text-slate-400 mt-2">
            Income tax and Medicare levy saved compared with 2025–26, for a full-year resident whose only
            income is salary. The last two columns are worked out with $1,000 of expenses claimed in all three
            years.
          </p>
          <p className={`${P} mt-4`}>
            People who already claim $1,000 or more only gain from the lower rate and the offset: $268, then
            $786, once their taxable income passes $45,000. The largest total gains go to people who claimed
            little before and have a high marginal rate. At $25,000 the 2027–28 changes wipe out the
            whole $388 of tax, so there is nothing more to save.
          </p>
        </section>

        <section>
          <h2 className={H2}>How the calculator works</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              For each year it takes your deduction off your salary, applies that year&rsquo;s{' '}
              <a href={ATO_RATES} {...EXT}>resident rates</a>, subtracts the offsets and adds the Medicare
              levy. The saving is then split by adding one change at a time: first the rate, then the
              deduction, then the offset.
            </p>
            <p>
              <strong>Deduction.</strong> In 2025–26 it uses the expenses you enter. From 2026–27 it uses
              the higher of your expenses and the <a href={ATO_DEDUCTION} {...EXT}>standard deduction</a>,
              which is the lower of $1,000 and your wages. The two do not stack: each dollar of these
              expenses you claim takes a dollar off the standard deduction.
            </p>
            <p>
              <strong>Why it is not just $1,000 times your tax rate.</strong> The deduction also lowers the
              Medicare levy and, between $37,500 and $66,667 of taxable income, it raises the low income tax
              offset. That is why it is worth $335 at $50,000 but $320 at $80,000.
            </p>
            <p>
              <strong>Offset.</strong> The <a href={ATO_WATO} {...EXT}>Working Australians tax offset</a> is
              the lower of $250 and the tax on your net income from work, and it cannot take your tax below
              nil. It has no upper income limit.
            </p>
            <p>
              Our results match the{' '}
              <a href={BUDGET_EXPLAINER} {...EXT}>Budget explainer&rsquo;s examples</a>: at $50,000, $518 less
              tax in 2027–28 than in 2026–27, and up to $335 more from the deduction.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>What it leaves out</h2>
          <ul className={`list-disc pl-5 space-y-2 ${P}`}>
            <li>
              Income that is not from a job, such as interest, rent, a business or capital gains. The offset
              and the standard deduction depend on income from work.
            </li>
            <li>
              The <a href="/guides/medicare-levy-and-surcharge" className={LINK}>Medicare levy surcharge</a>,
              which higher earners without private hospital cover pay, and family reductions of the levy.
            </li>
            <li>
              Medicare levy and HELP thresholds that are not published yet. The levy uses the 2025–26
              low-income thresholds in every year, and the 2027–28{' '}
              <a href={ATO_HELP} {...EXT}>HELP repayment</a> uses the 2026–27 thresholds. Both are normally
              raised over time, so low earners and people with a HELP debt could pay slightly less than shown.
            </li>
            <li>
              Foreign residents and working holiday makers. See the{' '}
              <a href="/working-holiday-maker" className={LINK}>working holiday tax calculator</a>.
            </li>
          </ul>
        </section>

        <section>
          <h2 className={H2}>Read more</h2>
          <p className={P}>
            For the detail behind each change, read our guides to{' '}
            <a href="/guides/working-australians-tax-offset" className={LINK}>the $250 offset and the 14% rate</a>{' '}
            and <a href="/guides/instant-1000-work-deduction" className={LINK}>the $1,000 instant work deduction</a>,
            including which expenses reduce it. The full scales are on the{' '}
            <a href="/tax-brackets" className={LINK}>tax brackets page</a>. For your 2026–27 pay with salary
            sacrifice or without hospital cover, use the <a href="/" className={LINK}>income tax calculator</a>,
            and for a HELP debt the <a href="/hecs-help-repayment" className={LINK}>HECS-HELP calculator</a>.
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
            Sources: ATO, <a href={ATO_RATES} {...EXT}>tax rates for Australian residents</a> (updated 13 August
            2026), <a href={ATO_CUTS} {...EXT}>new tax cuts for every Australian taxpayer</a> (updated 13 May
            2026), <a href={ATO_WATO} {...EXT}>Working Australians tax offset</a> (published 23 July 2026),{' '}
            <a href={ATO_DEDUCTION} {...EXT}>standard deduction for work-related expenses</a> (updated 2 November
            2026) and <a href={ATO_HELP} {...EXT}>study and training loan thresholds</a> (updated 30 June 2026);{' '}
            <a href={ACT} {...EXT}>Treasury Laws Amendment (Tax Reform No. 1) Act 2026</a>; and the Budget 2026–27
            explainer <a href={BUDGET_EXPLAINER} {...EXT}>New tax cuts for Australian workers</a>. All checked 22
            December 2026.
          </p>
          <p className="mt-2">
            General information only, not financial or tax advice. Check with the ATO or a registered tax agent
            before you rely on it. See our <a href="/methodology" className={LINK}>methodology</a> and{' '}
            <a href="/tax-disclaimer" className={LINK}>tax disclaimer</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
