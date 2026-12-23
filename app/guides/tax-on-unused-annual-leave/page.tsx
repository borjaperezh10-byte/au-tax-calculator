import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/tax-on-unused-annual-leave';
const TITLE = 'Tax on Unused Annual Leave When You Leave a Job (2026-27)';
const DESC =
  'Unused annual leave paid out when you resign is taxed at your marginal rate, not a special rate. When 32% applies, how ATO Schedule 7 withholds it and examples.';

const ATO_S7 =
  'https://www.ato.gov.au/tax-rates-and-codes/payg-withholding-schedule-7-tax-table-for-unused-leave-payments-on-termination-of-employment';
const ATO_ACCRUED =
  'https://www.ato.gov.au/businesses-and-organisations/hiring-and-paying-your-workers/engaging-a-worker/when-a-worker-leaves-your-business/taxation-of-termination-payments/accrued-leave';
const ATO_ETP =
  'https://www.ato.gov.au/individuals-and-families/jobs-and-employment-types/working-as-an-employee/leaving-your-job/employment-termination-payments-for-employees';
const ATO_S15 = 'https://www.ato.gov.au/tax-rates-and-codes/schedule-15-tax-table-for-working-holiday-makers';
const ATO_UAL =
  'https://www.ato.gov.au/forms-and-instructions/employment-termination-payments-withholding-from-unused-leave-payments/unused-annual-leave';
const FWO_LEAVE = 'https://www.fairwork.gov.au/leave/annual-leave/payment-for-annual-leave';
const FWO_FINAL = 'https://www.fairwork.gov.au/ending-employment/notice-and-final-pay/final-pay';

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
      title="Tax on unused annual leave when you leave a job"
      headline={TITLE}
      description={DESC}
      badge="Guide · Your pay"
      subtitle="Your final pay usually includes the annual leave you never took. Here is how that payout is taxed, why your employer may withhold more or less than you finally owe, and what changes after a redundancy or on a working holiday visa."
      updated="December 2026"
      quick="If you resign or are dismissed, unused annual leave you built up after 17 August 1993 is added to your income and taxed at your marginal rate when you lodge, like extra salary. Your employer withholds tax on it with ATO Schedule 7, which spreads the payout over a year of your normal pay. After a genuine redundancy, invalidity or an early retirement scheme, the ATO sets withholding at a flat 32%. Working holiday makers have it withheld under their own table, Schedule 15."
      calculator={
        <>
          Enter your expected income for the whole year in the <In href="/">income tax calculator</In> to see your real tax rate.
        </>
      }
      keyFacts={[
        'Your employer must pay out unused annual leave when your job ends, including leave loading if you would have received it while on leave (Fair Work Ombudsman).',
        'Resignation, dismissal or retirement: leave accrued after 17 August 1993 is taxed at your marginal rate and appears in your gross payments.',
        'Genuine redundancy, invalidity or early retirement scheme: annual leave and leave loading are withheld at 32% and reported as lump sum A.',
        'Schedule 7 applies to payments made from 1 July 2026. A post-1993 payout under $300 is withheld at the lesser of the table amount and 32%.',
        'Working holiday makers: Schedule 15 applies to all payments, including unused leave on termination.',
      ]}
      source={{ href: ATO_S7, label: 'ATO, Schedule 7: tax table for unused leave payments on termination of employment (published 17 June 2026)' }}
      faqs={[
        {
          q: 'How much tax will I pay on my annual leave payout?',
          a: 'Your marginal rate for the year, including the 2% Medicare levy, unless the leave was accrued before 18 August 1993 or you left because of a genuine redundancy, invalidity or early retirement scheme. For a resident whose income for the year ends up between about $67,000 and $135,000, that is 32%: about $1,280 on a $4,000 payout.',
        },
        {
          q: 'Why was so much tax taken from my leave payout?',
          a: 'Schedule 7 assumes you keep earning your normal pay for a full year. If you stop working or earn less for the rest of the financial year, your real marginal rate will be lower than the rate used for withholding, and the difference comes back as part of your refund when you lodge.',
        },
        {
          q: 'Is unused sick leave paid out when I leave?',
          a: 'No. The Fair Work Ombudsman says sick and carer’s leave is not paid out when employment ends. Annual leave, leave loading where it applies and long service leave you are entitled to are paid out.',
        },
        {
          q: 'Is unused annual leave part of an employment termination payment (ETP)?',
          a: 'No. The ATO says lump sum payments for unused annual leave and long service leave are not part of an ETP. They are taxed under their own rules, and a genuine redundancy payment is a separate amount again.',
        },
        {
          q: 'Does an annual leave payout affect my HELP repayment?',
          a: 'Schedule 7 tells employers not to withhold for study and training support loans on the payout itself. But leave accrued after 17 August 1993 on a normal termination is part of your gross pay for the year, so it counts in your taxable income and can raise the HELP repayment worked out when you lodge.',
        },
        {
          q: 'I am a working holiday maker leaving Australia. How is my leave taxed?',
          a: 'Your employer withholds on it with Schedule 15, the working holiday maker table: 15% while your income from the year stays at or below $45,000 in 2026-27, if you have given your TFN and the employer is registered. The final tax is settled in your tax return.',
        },
      ]}
      related={[
        { href: '/', label: 'Income tax calculator' },
        { href: '/guides/tax-on-a-bonus', label: 'Tax on a bonus' },
        { href: '/guides/how-to-read-your-payslip', label: 'How to read your payslip' },
        { href: '/guides/lodge-tax-return-before-leaving-australia', label: 'Lodging your return before leaving Australia' },
        { href: '/guides/working-holiday-maker-tax', label: 'Working holiday maker tax' },
        { href: '/guides/marginal-vs-effective-tax-rate', label: 'Marginal vs effective tax rate' },
      ]}
      disclaimer={
        <p>
          This guide is general information. Withholding rules come from the ATO{' '}
          <Ext href={ATO_S7}>Schedule 7</Ext> (published 17 June 2026, for payments from 1 July 2026),{' '}
          <Ext href={ATO_ACCRUED}>accrued leave</Ext> (updated 24 July 2025),{' '}
          <Ext href={ATO_UAL}>unused annual leave</Ext> (updated 1 May 2020) and{' '}
          <Ext href={ATO_S15}>Schedule 15</Ext>; payout rules from the Fair Work Ombudsman pages on{' '}
          <Ext href={FWO_LEAVE}>payment for annual leave</Ext> and <Ext href={FWO_FINAL}>final pay</Ext>. All checked 7
          December 2026. Final tax figures come from our calculator, which applies the 2026-27 resident rates, the low
          income tax offset and the Medicare levy as described in our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a>. It is not tax advice. See our{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <GuideSection title="What your final pay includes">
        <p>
          The <Ext href={FWO_LEAVE}>Fair Work Ombudsman</Ext> says employers must pay for any unused annual leave when
          employment ends, even if an award, agreement or contract says otherwise. The payment must equal what you would
          have received if you had taken the leave, so <B>leave loading</B> and other loadings that would have applied are
          included.
        </p>
        <p>
          Your <Ext href={FWO_FINAL}>final pay</Ext> can also include outstanding wages, long service leave you are
          entitled to and redundancy pay. <B>Sick and carer&rsquo;s leave is not paid out.</B> If no award or contract
          sets the date, Fair Work&rsquo;s best practice is to pay on your last day or the next scheduled payday.
        </p>
      </GuideSection>

      <GuideSection title="How the payout is taxed: it depends on why you left">
        <SimpleTable
          head={['Why the job ended', 'Annual leave and loading accrued after 17 Aug 1993', 'Accrued before 18 Aug 1993', 'On your tax return']}
          rows={[
            ['Resignation, dismissal, end of contract, retirement', 'Marginal rate (Schedule 7 method)', '32% withheld', 'Post-1993 part: gross payments. Pre-1993 part: lump sum A'],
            ['Genuine redundancy, invalidity, early retirement scheme', '32% withheld', '32% withheld', 'Lump sum A'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Source: <Ext href={ATO_S7}>ATO Schedule 7</Ext>. The rates for leave accrued before 18 August 1993 matter mainly
          to people who have been with the same employer for more than 33 years.
        </p>
        <p>
          For almost everyone who resigns, the payout is simply extra income for the year. It is taxed with your salary at
          your <In href="/guides/marginal-vs-effective-tax-rate">marginal rate</In>, plus the Medicare levy, and there is
          no special leave tax.
        </p>
        <p>
          A <B>genuine redundancy</B>, invalidity or early retirement scheme gets concessional treatment: the ATO sets
          withholding on annual leave and leave loading at a flat 32% and the amount goes in lump sum A. For it to count,
          the ATO says the termination must happen before your normal retirement age and before age pension age, with no
          arrangement to employ you again (<Ext href={ATO_UAL}>ATO, unused annual leave</Ext>). Any redundancy payment itself is taxed
          separately: see our guide on <In href="/guides/tax-on-redundancy-pay">tax on redundancy pay</In> for the 2026-27
          tax-free limit and how the rest is taxed as an <Ext href={ATO_ETP}>employment termination payment</Ext>.
        </p>
      </GuideSection>

      <GuideSection title="How your employer works out the withholding">
        <p>
          For leave accrued after 17 August 1993 on a normal termination,{' '}
          <Ext href={ATO_S7}>Schedule 7</Ext> uses the same idea as the bonus method: spread the payout over a year of
          your normal pay.
        </p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Work out the tax withheld on your normal gross pay for one pay period.</li>
          <li>Divide the payout by the number of pay periods in a year (52, 26 or 12) and ignore cents.</li>
          <li>Add that slice to your normal pay and work out the tax withheld on the total.</li>
          <li>Take the difference and multiply it by the same number of pay periods.</li>
        </ol>
        <p>
          The ATO&rsquo;s worked example uses Norman, who earns <B>$1,155 a week</B> and retires on 31 December 2026. The
          part of his leave taxed at marginal rates comes to $14,859:
        </p>
        <SimpleTable
          head={['Step', 'Amount']}
          rows={[
            ['Withholding on normal weekly pay of $1,155', '$188'],
            ['$14,859 ÷ 52 = $285.75, cents ignored', '$285'],
            ['Withholding on $1,155 + $285 = $1,440', '$279'],
            ['Difference per week', '$91'],
            ['Times 52 weeks', '$4,732'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Source: <Ext href={ATO_S7}>ATO Schedule 7, worked example</Ext>, using the weekly tax table effective from 1 July
          2026. In the ATO example the payout is long service leave; annual leave accrued after 17 August 1993 uses the same
          steps. The example also has $6,420 of older leave withheld at 32%.
        </p>
        <p>
          The withholding is about <B>32% of the payout</B>, close to Norman&rsquo;s marginal rate at his normal salary.
          Two special cases: if the post-1993 amount is <B>under $300</B>, the employer withholds the lesser of the table
          amount and 32%. And if you never gave your employer your TFN, Schedule 7 says to withhold <B>47%</B> (45% for a
          foreign resident).
        </p>
      </GuideSection>

      <GuideSection title="Withholding is not your final tax: two examples">
        <p>
          Mia earns <B>$70,000 a year</B>, resigns at the end of December 2026 after six months ($35,000 of salary) and is
          paid <B>$4,000</B> for unused annual leave. Her employer withholds at about her normal marginal rate, roughly
          32%, or about $1,280. What she finally pays on the $4,000 depends on the rest of her year:
        </p>
        <SimpleTable
          head={['Rest of 2026-27', 'Income for the year', 'Extra tax and Medicare from the $4,000', 'Rate on the payout']}
          rows={[
            ['Does not work again before 30 June', '$39,000', '$756', '18.9%'],
            ['Starts a new $70,000 job straight away', '$74,000', '$1,280', '32.0%'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Australian resident, full year, no HELP debt, private hospital cover, no deductions. Worked out with our
          calculator as the difference in income tax and Medicare levy with and without the $4,000. In the first row the
          payout also lifts her income out of the Medicare levy shade-in range and reduces her low income tax offset.
        </p>
        <Callout>
          If Mia stops working, around <B>$500</B> of what was withheld on her payout should come back when she lodges,
          because her real rate on it is 18.9%, not 32%. If she moves straight to a new job, the withholding was about
          right. Check your own numbers with the <In href="/">income tax calculator</In> by entering your expected income
          for the whole financial year.
        </Callout>
      </GuideSection>

      <GuideSection title="Working holiday makers">
        <p>
          The ATO says employers must use <Ext href={ATO_S15}>Schedule 15</Ext> for <B>all payments</B> to working holiday
          makers, including unused leave on termination. With a TFN and a registered employer, that means 15% on income up
          to $45,000 in 2026-27 and 30% above it, with no tax-free threshold. On a $3,000 payout that is $450 while your
          income stays under $45,000.
        </p>
        <p>
          Your leave payout is in your income statement and goes in your tax return like the rest of your pay. If you are
          leaving Australia, read{' '}
          <In href="/guides/lodge-tax-return-before-leaving-australia">lodging your tax return before you leave</In> and{' '}
          <In href="/guides/departing-australia-super-dasp">claiming your super back (DASP)</In>. Our{' '}
          <a href="/leaving-australia-money-kit" className="text-blue-500 hover:underline">Leaving Australia Money Kit</a>{' '}
          puts the steps in one checklist.
        </p>
      </GuideSection>

      <GuideSection title="Before your last day: a short checklist">
        <ul className="list-disc pl-5 space-y-2">
          <li>Check your leave balance on your latest payslip and ask how leave loading will be paid.</li>
          <li>Make sure your employer has your TFN, so the payout is not withheld at 47%.</li>
          <li>On a redundancy, ask your employer to confirm in writing whether it is treated as a genuine redundancy.</li>
          <li>After the final pay, check that the payout appears in your income statement in myGov.</li>
          <li>Keep your final payslip: it shows the gross payout and the tax withheld separately.</li>
        </ul>
        <p className="text-xs text-slate-400">These are general points, not advice for your situation.</p>
      </GuideSection>
    </GuideArticle>
  );
}
