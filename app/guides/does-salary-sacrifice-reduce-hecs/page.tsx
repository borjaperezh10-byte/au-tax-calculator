import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/does-salary-sacrifice-reduce-hecs';
const TITLE = 'Does Salary Sacrifice Reduce HECS-HELP Repayments? (2026-27)';
const DESC =
  'Salary sacrifice into super does not reduce your HECS-HELP repayment, and an FBT-exempt electric car can raise it. 2026-27 figures for $75k, $90k and $110k.';

const ATO_RATES =
  'https://www.ato.gov.au/tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds';
const ATO_REPAY =
  'https://www.ato.gov.au/individuals-and-families/study-and-training-support-loans/when-must-you-repay-your-loan';
const ATO_TESTS = 'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/income-tests';
const ATO_SACRIFICE =
  'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/how-to-save-more-in-your-super/salary-sacrificing-super';
const ATO_SACRIFICE_EMPLOYEES =
  'https://www.ato.gov.au/individuals-and-families/jobs-and-employment-types/working-as-an-employee/salary-sacrificing-for-employees';
const ATO_RFBA =
  'https://www.ato.gov.au/individuals-and-families/jobs-and-employment-types/working-as-an-employee/reportable-fringe-benefits-for-employees';
const ATO_FBT_RATES = 'https://www.ato.gov.au/tax-rates-and-codes/fringe-benefits-tax-rates-and-thresholds';
const ATO_EV =
  'https://www.ato.gov.au/businesses-and-organisations/hiring-and-paying-your-workers/fringe-benefits-tax/types-of-fringe-benefits/fbt-on-cars-other-vehicles-parking-and-tolls/electric-cars-exemption';
const ATO_NEWS = 'https://www.ato.gov.au/about-ato/new-legislation/latest-news-on-tax-law-and-policy';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { images: ['/opengraph-image'], url: PATH, title: TITLE, description: DESC, type: 'article' },
  authors: [{ name: 'Borja Pérez', url: 'https://www.auincometax.com/about' }],
};

export default function Page() {
  return (
    <GuideArticle
      path={PATH}
      title="Does salary sacrifice reduce your HECS-HELP repayment?"
      headline={TITLE}
      description={DESC}
      badge="Guide · Study loans"
      subtitle="Sacrificing salary cuts your income tax, but your study loan repayment is worked out on a wider income figure. Here is what gets added back for super, electric cars and petrol cars, with 2026-27 numbers."
      updated="December 2026"
      quick="No, not if you sacrifice into super. The ATO adds reportable super contributions back when it works out your repayment income, so on a $90,000 salary the 2026-27 repayment is $3,071 whether you sacrifice $10,000 or nothing. An electric car that is exempt from fringe benefits tax can make the repayment go up, because a grossed-up value of the car is added to your income."
      calculator={
        <>
          Enter your repayment income in the <In href="/hecs-help-repayment">HECS-HELP repayment calculator</In> to see your 2026-27 repayment.
        </>
      }
      keyFacts={[
        'Repayment income = taxable income + reportable super contributions + reportable fringe benefits + net investment losses + exempt foreign employment income.',
        'The 2026-27 repayment starts at $69,528 and is 15 cents for each dollar above it, up to $129,717.',
        'Personal super contributions you claim as a deduction are added back too, not only salary sacrifice.',
        'Fringe benefits are reported at 1.8868 times their taxable value, once that value is more than $2,000 in the FBT year.',
        'An FBT-exempt electric car is still a reportable fringe benefit.',
      ]}
      source={{ href: ATO_RATES, label: 'ATO, study and training loan repayment thresholds and rates (updated 30 June 2026)' }}
      faqs={[
        {
          q: 'Does salary sacrificing into super reduce my HECS-HELP repayment?',
          a: 'No. Salary sacrificed super is a reportable super contribution, and the ATO adds it to your taxable income to get your repayment income. With a $90,000 salary the 2026-27 repayment is $3,071 with or without a $10,000 sacrifice.',
        },
        {
          q: 'Can salary sacrifice get me under the HECS threshold?',
          a: 'Not through super. If you earn $75,000 and sacrifice $10,000, your taxable income falls to $65,000 but your repayment income stays at $75,000, above the $69,528 threshold for 2026-27. The repayment is still $821.',
        },
        {
          q: 'Does a novated lease affect HECS-HELP?',
          a: 'It depends on the reportable fringe benefits amount. An FBT-exempt electric car paid only from pre-tax salary leaves a large reportable amount, which can raise the repayment. If after-tax employee contributions bring the taxable value of the car benefit to nil, there is nothing to report and nothing is added back.',
        },
        {
          q: 'Why do I have a HECS bill at tax time after salary sacrificing?',
          a: 'Your employer withholds on the pay left after the sacrifice, but the ATO works out the repayment on your wider repayment income. On $90,000 with $10,000 sacrificed, about $1,560 is withheld for the loan over the year and the repayment is $3,071, a gap of about $1,511.',
        },
        {
          q: 'Do ordinary work deductions reduce my HECS-HELP repayment?',
          a: 'Yes. Work-related deductions lower your taxable income and are not added back, so they lower repayment income. In the 15% band, a $1,000 deduction reduces the 2026-27 repayment by $150. Deductible personal super contributions are the exception, because they are added back.',
        },
      ]}
      related={[
        { href: '/hecs-help-repayment', label: 'HECS-HELP repayment calculator' },
        { href: '/guides/help-loan-repayments-explained', label: 'HELP loan repayments explained' },
        { href: '/guides/salary-sacrifice-explained', label: 'Salary sacrifice explained' },
        { href: '/guides/tax-deductions-for-employees', label: 'Tax deductions for employees' },
        { href: '/guides/how-to-read-your-payslip', label: 'How to read your payslip' },
        { href: '/', label: 'Income tax calculator' },
      ]}
      disclaimer={
        <p>
          This guide is general information about the 2026-27 income year. Sources, checked 22 December 2026: ATO{' '}
          <Ext href={ATO_RATES}>repayment thresholds and rates</Ext>, <Ext href={ATO_REPAY}>when you must repay your loan</Ext>,{' '}
          <Ext href={ATO_TESTS}>income tests</Ext>, <Ext href={ATO_SACRIFICE}>salary sacrificing super</Ext>,{' '}
          <Ext href={ATO_SACRIFICE_EMPLOYEES}>salary sacrificing for employees</Ext>,{' '}
          <Ext href={ATO_RFBA}>reportable fringe benefits for employees</Ext>,{' '}
          <Ext href={ATO_FBT_RATES}>FBT rates and thresholds</Ext> and <Ext href={ATO_EV}>electric cars exemption</Ext>. Tax,
          withholding and repayment figures come from our calculator, as described in our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a>. It is not tax advice. See our{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <GuideSection title="Two different incomes: taxable and repayment">
        <p>
          Your income tax is worked out on <B>taxable income</B>. Your compulsory study loan repayment is worked out on{' '}
          <B>repayment income</B>, which the ATO builds by adding five things together:
        </p>
        <SimpleTable
          head={['Part of repayment income', 'Where it comes from']}
          rows={[
            ['Taxable income', 'Pay and other income, after salary sacrifice and deductions'],
            ['Reportable super contributions', 'Salary sacrificed super and personal contributions you deduct'],
            ['Reportable fringe benefits', 'Cars and other benefits, at a grossed-up value'],
            ['Net investment loss', 'Includes net rental losses (negative gearing)'],
            ['Exempt foreign employment income', 'Foreign pay that is exempt from Australian tax'],
          ]}
        />
        <p>
          Salary sacrifice lowers the first line. The second and third lines put the money back, and sometimes more than
          the money. Your employer&rsquo;s normal 12% super guarantee is not part of repayment income.
        </p>
      </GuideSection>

      <GuideSection title="Sacrificing $10,000 into super on $75k, $90k and $110k">
        <SimpleTable
          head={['Salary', 'Income tax and Medicare saved', 'Repayment without sacrifice', 'Repayment with sacrifice', 'What people expect']}
          rows={[
            ['$75,000', '$3,225', '$821', '$821', '$0'],
            ['$90,000', '$3,200', '$3,071', '$3,071', '$1,571'],
            ['$110,000', '$3,200', '$6,071', '$6,071', '$4,571'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Australian resident, full year 2026-27, no other income or deductions, private hospital cover. &ldquo;What people
          expect&rdquo; is the repayment if the sacrifice were not added back.
        </p>
        <p>
          The income tax saving is real. The fund then takes 15% contributions tax, $1,500 here, so the net gain is about
          $1,700. The loan repayment simply does not move. The <In href="/guides/salary-sacrifice-explained">salary
          sacrifice guide</In> covers the $32,500 contributions cap and who gains the most.
        </p>
      </GuideSection>

      <GuideSection title="Why you can end up with a bill at tax time">
        <p>
          Salary sacrificed super is not subject to PAYG withholding, so your employer withholds on the smaller pay. The
          study loan part of the withholding shrinks with it, but the repayment does not. If your pay is even through the
          year, this is the gap:
        </p>
        <SimpleTable
          head={['Salary, with $10,000 sacrificed', 'Withheld for the loan', 'Repayment due', 'Gap']}
          rows={[
            ['$75,000', '$0', '$821', '$821'],
            ['$90,000', '$1,560', '$3,071', '$1,511'],
            ['$110,000', '$4,576', '$6,071', '$1,495'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Withholding uses the ATO&rsquo;s 2026-27 study loan formula (Schedule 8) on 26 equal fortnightly pays, with the
          tax-free threshold claimed.
        </p>
        <p>
          The gap reduces your refund or adds to your bill when you lodge. You can ask your employer to withhold a little
          extra each pay: about <B>$58 a fortnight</B> covers the $90,000 case.
        </p>
      </GuideSection>

      <GuideSection title="Electric cars: the repayment can go up">
        <p>
          An eligible electric car provided through work, often on a <B>novated lease</B>, can be exempt from fringe
          benefits tax (FBT). The ATO is clear that the benefit is still <B>reportable</B>. Your employer works out the
          value the benefit would have had and reports it at a grossed-up rate of <B>1.8868</B>.
        </p>
        <p>
          Take a car with a base value of <B>$60,000</B>, available all year, with a lease that costs <B>$15,000</B> a year,
          all from pre-tax salary:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Value of the benefit: $60,000 × 20% = $12,000.</li>
          <li>Reportable amount: $12,000 × 1.8868 = <B>$22,642</B>.</li>
          <li>Taxable income falls by $15,000, but $22,642 is added back, so repayment income <B>rises by $7,642</B>.</li>
        </ul>
        <SimpleTable
          head={['Salary', 'Repayment income with the car', 'Repayment without the car', 'Repayment with the car']}
          rows={[
            ['$75,000', '$82,642', '$821', '$1,967'],
            ['$90,000', '$97,642', '$3,071', '$4,217'],
            ['$110,000', '$117,642', '$6,071', '$7,217'],
          ]}
        />
        <p>
          That is <B>$1,146 more</B> in each case. The lease still cuts income tax and Medicare by about $4,800 on
          $90,000, and the higher repayment pays down your own debt, so it is a cash flow cost and not an extra tax. It
          can still surprise you: only about $832 would be withheld for the loan on that reduced pay, against $4,217 due.
        </p>
        <Callout>
          <B>The electric car rules may change.</B> A bill before Parliament (Treasury Laws Amendment (Tax Reform No. 4)
          Bill 2026) would scale back the exemption from 1 April 2027. The{' '}
          <Ext href={ATO_NEWS}>ATO&rsquo;s legislation page</Ext> did not show it as law on 11 December 2026. Plug-in
          hybrids already stopped counting as zero or low emissions vehicles from 1 April 2025, apart from some existing
          commitments.
        </Callout>
      </GuideSection>

      <GuideSection title="Petrol and hybrid cars: it depends on how the lease is paid">
        <p>
          A petrol car is not FBT-exempt, so many leases are split. You pay part <B>after tax</B>, and each dollar of that
          employee contribution lowers the taxable value of the benefit. If it reaches nil, there is no reportable amount.
        </p>
        <p>
          With the same $60,000 car and $15,000 cost, paying $12,000 after tax brings the taxable value to $0. Only the
          remaining $3,000 comes from pre-tax salary, and nothing is added back for it. On $90,000 the repayment income is
          $87,000 and the repayment falls from $3,071 to <B>$2,621</B>. So a lease can lower a repayment slightly, but only
          for the pre-tax part and only with no reportable amount.
        </p>
        <p>
          If the car is packaged without after-tax contributions, a reportable amount appears just as with an electric car.
          Ask the lease provider for the <B>reportable fringe benefits amount</B>, not only the tax saving.
        </p>
      </GuideSection>

      <GuideSection title="How to check your own numbers">
        <ol className="list-decimal pl-5 space-y-2">
          <li>Start with your salary, minus everything sacrificed, minus your deductions.</li>
          <li>Add the salary sacrificed super and any personal super contributions you will deduct.</li>
          <li>
            Add the reportable fringe benefits amount from your income statement. It covers the FBT year, 1 April to 31
            March, so a car that starts in April first shows up in the following income year.
          </li>
          <li>Add any net rental or other investment loss.</li>
          <li>
            Put the total into the <In href="/hecs-help-repayment">HECS-HELP repayment calculator</In> and compare it with
            the study loan amounts on your payslips.
          </li>
        </ol>
        <p>
          The same reportable fringe benefits amount counts in{' '}
          <In href="/guides/taxable-income-vs-adjusted-taxable-income">other income tests</In> as well, so check those before you sign a lease. The full repayment table is in <In href="/guides/help-loan-repayments-explained">HELP loan repayments
          explained</In>.
        </p>
      </GuideSection>
    </GuideArticle>
  );
}
