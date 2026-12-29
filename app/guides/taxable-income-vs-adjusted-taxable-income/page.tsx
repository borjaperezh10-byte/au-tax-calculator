import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/taxable-income-vs-adjusted-taxable-income';
const TITLE = 'Taxable Income vs Adjusted Taxable Income (2026-27)';
const DESC =
  'Taxable income sets your tax. Repayment income, surcharge income and adjusted taxable income add super and fringe benefits back. What each one decides in 2026-27.';

const ATO_TAXABLE =
  'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/income-you-must-declare/taxable-assessable-and-exempt-income';
const ATO_TESTS = 'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/income-tests';
const ATO_MYTAX =
  'https://www.ato.gov.au/individuals-and-families/your-tax-return/instructions-to-complete-your-tax-return/mytax-instructions/2026/other-mytax-instructions-including-spouse-details-and-income-tests/income-tests';
const ATO_ATI =
  'https://www.ato.gov.au/forms-and-instructions/individual-tax-return-2026-instructions/supporting-information-individual-tax-return-2026/adjusted-taxable-income-for-you-and-your-dependants-2026';
const ATO_REBATE =
  'https://www.ato.gov.au/forms-and-instructions/individual-tax-return-2026-instructions/supporting-information-individual-tax-return-2026/rebate-income-2026';
const ATO_MLS =
  'https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy-surcharge/medicare-levy-surcharge-income-thresholds-and-rates';
const ATO_M2 =
  'https://www.ato.gov.au/forms-and-instructions/individual-tax-return-2026-instructions/medicare-levy-questions-m1-m2-individual-tax-return-2026/m2-medicare-levy-surcharge-2026';
const ATO_REPAY =
  'https://www.ato.gov.au/individuals-and-families/study-and-training-support-loans/when-must-you-repay-your-loan';
const ATO_HELP =
  'https://www.ato.gov.au/tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds';
const ATO_FBT = 'https://www.ato.gov.au/tax-rates-and-codes/fringe-benefits-tax-rates-and-thresholds';
const ATO_RESC =
  'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/setting-up-super-for-your-business/identify-reportable-employer-super-contributions';
const ATO_DIV293 =
  'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/caps-limits-and-tax-on-super-contributions/division-293-tax-on-concessional-contributions-by-high-income-earners';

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
      title="Taxable income vs adjusted taxable income"
      headline={TITLE}
      description={DESC}
      badge="Guide · The basics"
      subtitle="The ATO uses several versions of your income. Here is what goes into each one and what it decides."
      updated="December 2026"
      quick="Taxable income is your assessable income minus deductions, and it sets your income tax. For HELP repayments, the Medicare levy surcharge and some offsets, the ATO uses a wider figure that adds back salary sacrificed super, reportable fringe benefits and investment losses."
      keyFacts={[
        'Income tax and the 2% Medicare levy: taxable income.',
        'HELP repayments: repayment income, from $69,528.',
        'Medicare levy surcharge: income for MLS purposes, above $105,000 (single).',
        'Low income super offset: adjusted taxable income, up to $37,000.',
      ]}
      source={{ href: ATO_TESTS, label: 'ATO, Income tests, updated 8 June 2026' }}
      faqs={[
        {
          q: 'What is taxable income in Australia?',
          a: 'It is your assessable income (pay, interest, rent, business income and so on) minus the deductions you can claim. An employee on $78,000 who salary sacrifices $6,000 and gets the $1,000 standard deduction has a taxable income of $71,000.',
        },
        {
          q: 'Is adjusted taxable income the same as repayment income?',
          a: 'No, but they are close. Both add reportable super contributions, reportable fringe benefits and net investment losses to taxable income. Adjusted taxable income also adds some tax-free pensions, takes off child support you pay, and counts only 53% of fringe benefits from certain hospitals and charities.',
        },
        {
          q: 'Does Australia have an adjusted gross income (AGI)?',
          a: 'No. Adjusted gross income is a line on the United States tax return. The Australian return works with total income, deductions and taxable income, and then separate income tests.',
        },
        {
          q: 'Does salary sacrifice lower my adjusted taxable income?',
          a: 'Not when it goes into super. The sacrificed amount leaves your taxable income but is added back as a reportable employer super contribution, so the total does not change.',
        },
        {
          q: 'Does the $1,000 standard deduction lower these incomes too?',
          a: 'Yes. It reduces taxable income, and nothing adds it back. For an eligible resident on $70,000 with no other claims, taxable income and repayment income both fall to $69,000, below the $69,528 HELP threshold.',
        },
        {
          q: 'Is my employer’s 12% super part of any of these?',
          a: 'No. The compulsory super guarantee is not assessable income and is not a reportable contribution. Only extra amounts you can influence, such as salary sacrifice, are added back. Division 293 for incomes near $250,000 is the exception: it counts all concessional contributions.',
        },
      ]}
      related={[
        { href: '/', label: 'Income tax calculator' },
        { href: '/hecs-help-repayment', label: 'HECS-HELP repayment calculator' },
        { href: '/guides/medicare-levy-and-surcharge', label: 'Medicare levy and surcharge' },
        { href: '/guides/does-salary-sacrifice-reduce-hecs', label: 'Does salary sacrifice reduce HECS?' },
        { href: '/guides/low-income-super-tax-offset', label: 'Low income super tax offset (LISTO)' },
        { href: '/guides/instant-1000-work-deduction', label: 'The $1,000 instant work deduction' },
      ]}
      disclaimer={
        <p>
          This guide is general information about the 2026-27 income year. Sources, checked 28 December 2026: ATO{' '}
          <Ext href={ATO_TAXABLE}>taxable, assessable and exempt income</Ext> (updated 8 June 2026),{' '}
          <Ext href={ATO_TESTS}>income tests</Ext> (8 June 2026), <Ext href={ATO_ATI}>adjusted taxable income</Ext> and{' '}
          <Ext href={ATO_REBATE}>rebate income</Ext> (2026 instructions, 30 May 2026),{' '}
          <Ext href={ATO_MLS}>MLS income, thresholds and rates</Ext> (22 June 2026),{' '}
          <Ext href={ATO_REPAY}>when you must repay your loan</Ext> (13 October 2026),{' '}
          <Ext href={ATO_HELP}>repayment thresholds</Ext> (30 June 2026) and{' '}
          <Ext href={ATO_FBT}>fringe benefits tax rates</Ext> (20 May 2026). The ATO has not published its 2027 return
          instructions, so the lists of add-backs come from the 2026 ones. Calculations follow our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a>. It is not tax advice. See our{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <Callout>
        <B>Income tax calculator.</B> Enter your salary, deductions and salary sacrifice to{' '}
        <In href="/">see your taxable income and tax for 2026-27</In>.
      </Callout>

      <GuideSection title="From gross pay to taxable income">
        <p>
          Start with everything the tax system counts. The ATO calls it <B>assessable income</B>: salary and wages, bank
          interest, dividends, rent, business income and most capital gains. Take off your <B>allowable deductions</B> and
          you have your <Ext href={ATO_TAXABLE}>taxable income</Ext>, the figure the tax brackets apply to.
        </p>
        <p>Two things often confuse people about their own number:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>Salary sacrifice is already out.</B> Money your employer sends to super before tax never reaches your
            assessable income, so it is not something you deduct in the return.
          </li>
          <li>
            <B>Offsets come later.</B> The low income tax offset cuts the tax, not the income. Your taxable income is the
            same with or without it.
          </li>
        </ul>
        <p>
          From 2026-27, eligible residents with work income also get a{' '}
          <In href="/guides/instant-1000-work-deduction">$1,000 standard deduction</In>, reduced by the work expenses they
          claim themselves.
        </p>
      </GuideSection>

      <GuideSection title="Which income decides what in 2026-27">
        <SimpleTable
          head={['What is being worked out', 'Income used', 'Where it starts or stops']}
          rows={[
            ['Income tax (resident)', 'Taxable income', 'Tax starts above $18,200'],
            ['Medicare levy (2%)', 'Taxable income', 'Nil up to $28,011 (latest ATO figure, for 2025-26)'],
            ['Low income tax offset', 'Taxable income', 'Full $700 to $37,500, nil from $66,667'],
            ['HELP and other study loans', 'Repayment income', 'Nothing due up to $69,528'],
            ['Medicare levy surcharge', 'Income for MLS purposes', 'Above $105,000 single, $210,000 family'],
            ['Private health insurance rebate', 'Income for MLS purposes', 'Rebate drops at the same $105,000'],
            ['Low income super tax offset', 'Adjusted taxable income', '$37,000 or less'],
            ['Seniors and pensioners tax offset', 'Rebate income', 'Depends on your situation'],
            ['Division 293 tax on super', 'A version of MLS income, plus concessional contributions', 'Above $250,000'],
          ]}
        />
        <p>
          Some of these have a hard edge, so a few dollars matter. Others, like HELP since 2025-26, only charge the part
          above the threshold. The Division 293 rules are on the <Ext href={ATO_DIV293}>ATO&rsquo;s own page</Ext>.
        </p>
      </GuideSection>

      <GuideSection title="What each income adds back">
        <p>
          All four start from taxable income, without any assessable First Home Super Saver amount. Then the ATO adds or
          subtracts:
        </p>
        <SimpleTable
          head={['Item', 'Repayment income', 'MLS income', 'Adjusted taxable income', 'Rebate income']}
          rows={[
            ['Salary sacrificed super', 'Added', 'Added', 'Added', 'Added'],
            ['Personal super you deduct', 'Added', 'Added', 'Added', 'Added'],
            ['Reportable fringe benefits', 'Added', 'Added', 'Added*', 'Added*'],
            ['Net rental and investment losses', 'Added', 'Added', 'Added', 'Added'],
            ['Exempt foreign employment income', 'Added', 'Added**', 'Added***', 'No'],
            ['Some tax-free government pensions', 'No', 'No', 'Added', 'No'],
            ['Child support you pay', 'No', 'No', 'Taken off', 'No'],
          ]}
        />
        <p className="text-xs text-slate-400">
          * Only 53% if your employer is exempt from fringe benefits tax under section 57A, such as many public and
          not-for-profit hospitals and charities. ** If your taxable income is $1 or more. *** As part of target foreign
          income. MLS income also includes some family trust amounts.
        </p>
        <p>
          For most employees with no salary sacrifice, fringe benefits, investment losses or foreign pay, all of these equal
          taxable income and you can ignore the differences.
        </p>
      </GuideSection>

      <GuideSection title="Example 1: a HELP repayment that looks too big">
        <p>
          Nadia earns <B>$78,000</B>, sacrifices <B>$6,000</B> into super and gets the $1,000 standard deduction. Her
          employer also gave her benefits with a taxable value of $2,500, which is reported at the grossed-up amount of
          $2,500 × 1.8868 = <B>$4,717</B>.
        </p>
        <SimpleTable
          head={['Step', 'Amount']}
          rows={[
            ['Salary', '$78,000'],
            ['Less salary sacrifice and standard deduction', '−$7,000'],
            ['Taxable income', '$71,000'],
            ['Plus reportable super contributions', '+$6,000'],
            ['Plus reportable fringe benefits', '+$4,717'],
            ['Repayment income', '$81,717'],
          ]}
        />
        <p>
          On her taxable income she might expect a HELP repayment of $221. The real one is 15% of $81,717 − $69,528, which
          is <B>$1,828</B>. Her income for MLS purposes is the same $81,717, below $105,000, so she pays no surcharge.
        </p>
        <p>
          If Nadia worked for a public hospital covered by the 53% rule, her adjusted taxable income would be about $79,500,
          but her repayment income would still be $81,717. For study loans the ATO counts the full amount,{' '}
          <Ext href={ATO_REPAY}>whatever your employer&rsquo;s exempt status</Ext>.
        </p>
      </GuideSection>

      <GuideSection title="Example 2: over the surcharge line without knowing">
        <p>
          Marco is single with no private hospital cover. He earns <B>$112,000</B>, sacrifices <B>$10,000</B> and gets the
          $1,000 deduction, so his taxable income is $101,000. That looks safe, but his income for MLS purposes is{' '}
          <B>$111,000</B>, in the 1% tier.
        </p>
        <p>
          The amount he pays uses a different base again. The ATO applies the rate to{' '}
          <Ext href={ATO_M2}>taxable income plus reportable fringe benefits</Ext>, not to the sacrificed super. So Marco pays
          1% of $101,000, which is <B>$1,010</B>, not $1,110. Sacrificing did not get him out of the surcharge, but it did
          make it smaller. More in the <In href="/guides/medicare-levy-and-surcharge">Medicare levy and surcharge guide</In>.
        </p>
      </GuideSection>

      <GuideSection title="Example 3: a low income offset lost to salary sacrifice">
        <p>
          Jo earns <B>$40,000</B>, sacrifices <B>$3,000</B> and gets the $1,000 deduction. Taxable income is $36,000, under
          the $37,000 limit for the <In href="/guides/low-income-super-tax-offset">low income super tax offset</In>. The
          test uses adjusted taxable income, though, and that is <B>$39,000</B>. Jo gets no super offset, where a $36,000
          adjusted taxable income would have brought the full $500.
        </p>
        <p>
          The low income <B>tax</B> offset is different: it uses taxable income, so Jo still gets the full $700 there. The
          names are almost the same and the tests are not.
        </p>
      </GuideSection>

      <GuideSection title="Where to find each figure">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>Taxable income:</B> on your notice of assessment, and at the end of your return in myTax.
          </li>
          <li>
            <B>Reportable super contributions:</B> on your income statement. They cover{' '}
            <Ext href={ATO_RESC}>extra contributions you can influence</Ext>. The 12% super guarantee is not included; if
            your employer reported it there by mistake, ask them to fix it before you lodge.
          </li>
          <li>
            <B>Reportable fringe benefits:</B> also on the income statement, but only when their taxable value is more than
            $2,000 in the FBT year (1 April to 31 March). The smallest amount you can see is{' '}
            <Ext href={ATO_FBT}>$3,773</Ext>.
          </li>
          <li>
            <B>Net investment and rental losses:</B> <Ext href={ATO_MYTAX}>myTax works them out</Ext> from the rest of your
            return.
          </li>
        </ul>
        <p>
          Services Australia also uses an adjusted taxable income for family payments. Its rules are similar, but check its
          own definition before you give it an income estimate.
        </p>
      </GuideSection>

      <GuideSection title="If you are on a working holiday or other temporary visa">
        <p>
          On a 417 or 462 visa your <B>taxable income</B> is what matters for your return: 15% on the first $45,000 and 30%
          up to $135,000, with no tax-free threshold. The low income super tax offset is closed to temporary visa holders
          (New Zealand citizens are the exception), and the standard deduction needs you to be a{' '}
          <In href="/guides/working-holiday-tax-residency">resident for tax purposes</In>. Use the{' '}
          <In href="/working-holiday-maker">working holiday tax calculator</In> for your own figures.
        </p>
      </GuideSection>
    </GuideArticle>
  );
}
