import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/tax-on-a-bonus';
const TITLE = 'Tax on a Bonus in Australia (2026-27): Why It Is Not a Flat Rate';
const DESC =
  'There is no special bonus tax in Australia. A bonus is taxed at your marginal rate when you lodge; the 47% in the ATO withholding schedule is a cap, not a rate. Worked examples for 2026-27.';

const ATO_S5 =
  'https://www.ato.gov.au/tax-rates-and-codes/schedule-5-tax-table-for-back-payments-commissions-bonuses-and-similar-payments';
const ATO_S5_METHOD = `${ATO_S5}/working-out-the-withholding-amount`;
const ATO_S5_EXAMPLES = `${ATO_S5}/withholding-amounts-examples`;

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
      title="Tax on a bonus in Australia"
      headline={TITLE}
      description={DESC}
      badge="Guide · Your pay"
      subtitle="A Christmas or annual bonus is not taxed at a special rate. Here is how your employer works out the tax to withhold, what you actually pay once you lodge, and how much of a $5,000 bonus you keep."
      updated="December 2026"
      quick="A bonus is ordinary income. It is added to your other income for the year and taxed at your marginal rate when you lodge your return, so on a $80,000 salary you keep about $3,400 of a $5,000 bonus. What your employer withholds on payday is only an estimate: for a bonus covering more than one pay period, the ATO's Schedule 5 spreads it across the year and caps the withholding at 47% of the bonus. The 47% is a ceiling, not a tax rate."
      calculator={
        <>
          Run your salary with and without the bonus in the <In href="/">income tax calculator</In> to see what it really costs in tax.
        </>
      }
      keyFacts={[
        'There is no separate bonus tax rate. A bonus is taxed with the rest of your income at your marginal rate.',
        'Withholding on an annual bonus uses ATO Schedule 5, Method A: the bonus is spread over the pay periods in a year to find the extra tax.',
        'Withholding on the bonus can never exceed 47% of the bonus. That is the top rate plus Medicare, used as a cap.',
        'A bonus for work in a single pay period is simply added to that pay and withheld with the normal tax table.',
        'Any difference between what was withheld and the tax you owe is settled when you lodge your return.',
      ]}
      source={{ href: ATO_S5, label: 'ATO, Schedule 5: tax table for back payments, commissions, bonuses and similar payments (published 17 June 2026)' }}
      faqs={[
        {
          q: 'How much tax will I pay on a bonus in Australia?',
          a: 'Your marginal rate, including the 2% Medicare levy. For a resident earning $70,000 to $135,000 in 2026-27 that is 32%, so a $5,000 bonus costs about $1,600 in tax and you keep about $3,400. A HELP debt or the Medicare levy surcharge can take more.',
        },
        {
          q: 'Is a bonus taxed at 47%?',
          a: 'No. The ATO says the amount withheld from an additional payment such as a bonus is limited to a maximum of 47% of the payment. That is a cap on withholding, not the tax rate. Most people have far less withheld, and the final tax depends on your total income for the year.',
        },
        {
          q: 'Why was so much tax taken from my bonus?',
          a: 'If the bonus relates to a single pay period it is added to that pay and withheld with the normal tax table, which assumes you earn that much every period. That can withhold more than the tax you finally owe. The difference comes back as part of your refund when you lodge.',
        },
        {
          q: 'Can I put my bonus into super to pay less tax?',
          a: 'Only if you set up a salary sacrifice arrangement with your employer before you become entitled to the bonus. Sacrificed amounts are taxed at 15% in the fund and count towards the concessional contributions cap. See our salary sacrifice guide.',
        },
        {
          q: 'Does a bonus affect my HELP repayment?',
          a: 'Yes. A bonus counts towards your repayment income, so it can increase your compulsory HELP repayment for the year, and your employer withholds for it as well if you told them about the debt.',
        },
      ]}
      related={[
        { href: '/guides/marginal-vs-effective-tax-rate', label: 'Marginal vs effective tax rate' },
        { href: '/guides/salary-sacrifice-explained', label: 'Salary sacrifice explained' },
        { href: '/guides/how-to-read-your-payslip', label: 'How to read your payslip' },
        { href: '/guides/help-loan-repayments-explained', label: 'HELP loan repayments' },
        { href: '/guides/medicare-levy-and-surcharge', label: 'Medicare levy and surcharge' },
        { href: '/guides/tax-on-redundancy-pay', label: 'Tax on redundancy pay' },
        { href: '/', label: 'Income tax calculator' },
      ]}
      disclaimer={
        <p>
          This guide is general information. Withholding rules come from the ATO pages{' '}
          <Ext href={ATO_S5}>Schedule 5</Ext>, <Ext href={ATO_S5_METHOD}>working out the withholding amount</Ext> and{' '}
          <Ext href={ATO_S5_EXAMPLES}>withholding amounts examples</Ext> (published 17 June 2026, checked 1 December 2026).
          Final tax figures come from our calculator, which applies the 2026-27 resident rates, the low income tax offset
          and the Medicare levy as described in our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a>. It is not tax advice. See our{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <GuideSection title="There is no bonus tax rate">
        <p>
          Australia does not have a separate rate for bonuses. A bonus is part of your assessable income for the year,
          like your salary. When you lodge your tax return, the ATO adds it to everything else you earned and applies the
          normal brackets. In practice that means the bonus is taxed at your <B>marginal rate</B>, the rate on your last
          dollars of income.
        </p>
        <p>
          Two different numbers get mixed up: the tax <B>withheld</B> on payday, which is an estimate worked out by your
          employer, and the tax you <B>owe</B>, which is settled in your return. Most confusion about bonus tax comes from
          treating the first as the second.
        </p>
      </GuideSection>

      <GuideSection title="How much of a $5,000 bonus you keep (2026-27)">
        <SimpleTable
          head={['Salary before the bonus', 'Extra tax and Medicare', 'You keep']}
          rows={[
            ['$60,000', '$1,675', '$3,325'],
            ['$80,000', '$1,600', '$3,400'],
            ['$100,000', '$1,600', '$3,400'],
            ['$140,000', '$1,950', '$3,050'],
            ['$200,000', '$2,350', '$2,650'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Australian resident, full year, private hospital cover, no HELP debt. Worked out with our calculator as the
          difference in take-home pay with and without the bonus.
        </p>
        <p>
          At $60,000 the rate is 33.5% because the low income tax offset is still phasing out. Between about $67,000 and
          $135,000 it is a steady 32%. See{' '}
          <In href="/guides/marginal-vs-effective-tax-rate">marginal vs effective tax rate</In> for the full table.
        </p>
        <Callout>
          Two things can take a bigger share. With a HELP debt, a person on $90,000 keeps about <B>$2,650</B> of a $5,000
          bonus, because 15 cents of each extra dollar goes to the repayment. And without private hospital cover, a bonus
          that lifts a $102,000 salary over the $105,000 threshold triggers the Medicare levy surcharge on the whole
          income: the person keeps about <B>$2,330</B>.
        </Callout>
      </GuideSection>

      <GuideSection title="How your employer works out the tax to withhold">
        <p>
          The ATO&rsquo;s <Ext href={ATO_S5}>Schedule 5</Ext> covers back payments, commissions, bonuses and similar
          payments. Which method applies depends on the period the bonus relates to.
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>A bonus for work in a single pay period</B> (a week, fortnight or month) is not worked out with Schedule 5.
            The ATO says it is added to your other earnings for that pay and withheld with the normal tax table.
          </li>
          <li>
            <B>An annual or Christmas bonus</B>, or any bonus covering more than one pay period, uses <B>Method A</B>.
          </li>
        </ul>
        <p>Method A works like this, in short:</p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Work out the tax on your normal pay for the period (call it X).</li>
          <li>Divide the bonus by the number of pay periods in a year: 52 if weekly, 26 fortnightly, 12 monthly.</li>
          <li>Add that slice to your normal pay and work out the tax on the total (call it Y).</li>
          <li>Multiply the difference, Y minus X, by the same number of pay periods.</li>
          <li>Compare it with 47% of the bonus and withhold the smaller amount.</li>
        </ol>
        <p>
          Spreading the bonus across the year is what keeps the withholding close to your real marginal rate. If you have
          a study loan, the employer runs the same steps for the loan component.
        </p>
      </GuideSection>

      <GuideSection title="The ATO's own example">
        <p>
          In the ATO&rsquo;s first worked example, Jarrod earns <B>$1,400 a week</B> and receives an annual bonus of{' '}
          <B>$900</B>. He also has a HELP debt.
        </p>
        <SimpleTable
          head={['Step', 'Tax', 'HELP']}
          rows={[
            ['Withholding on normal pay of $1,400', '$267', '$10'],
            ['$900 ÷ 52 = $17, so withholding on $1,417', '$272', '$12'],
            ['Difference per week', '$5', '$2'],
            ['Times 52 weeks', '$260', '$104'],
          ]}
        />
        <p>
          Together that is $364 withheld on the bonus, below the 47% cap of $423, so $364 applies. That week Jarrod has
          $641 withheld in total: $267 and $10 on his normal pay plus $260 and $104 on the bonus. The tax part alone is
          about 29% of the bonus, close to his marginal rate, not 47%.
        </p>
        <p className="text-xs text-slate-400">
          Source: <Ext href={ATO_S5_EXAMPLES}>ATO, Schedule 5 withholding amounts examples, Example 1</Ext>. The example uses
          the weekly tax tables effective from 1 July 2026.
        </p>
      </GuideSection>

      <GuideSection title="Why your bonus payslip can look wrong">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>Single-period bonuses</B> are added to that pay and withheld as if you earned that amount every period, which
            usually takes more than your real rate. The extra comes back when you lodge.
          </li>
          <li>
            <B>Annual bonuses</B> spread with Method A are usually close to your marginal rate, but rounding and offsets
            mean the final figure can still differ by a little.
          </li>
          <li>
            <B>Leave paid out when you leave a job</B> is not a bonus. It is withheld under a different schedule; see{' '}
            <In href="/guides/tax-on-unused-annual-leave">tax on unused annual leave</In>.
          </li>
          <li>
            <B>The 47% figure</B> appears in payroll systems as a limit. Seeing it does not mean the bonus was taxed at 47%.
          </li>
          <li>
            <B>Overtime is not a bonus either.</B> It is added to the pay it belongs to and withheld with the normal table;
            see <In href="/guides/tax-on-overtime">tax on overtime</In>.
          </li>
        </ul>
        <p>
          Check each line with <In href="/guides/how-to-read-your-payslip">how to read your payslip</In>, and estimate
          your final position with the <In href="/">income tax calculator</In> by entering your salary plus the bonus.
        </p>
      </GuideSection>

      <GuideSection title="Can you reduce the tax on a bonus?">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>Salary sacrifice into super.</B> If you arrange it with your employer before you become entitled to the
            bonus, it can go into super and be taxed at 15% in the fund instead of your marginal rate. It counts towards the
            concessional contributions cap ($32,500 in 2026-27). See{' '}
            <In href="/guides/salary-sacrifice-explained">salary sacrifice explained</In>.
          </li>
          <li>
            <B>Deductions</B> work at the same marginal rate: a $1,000 deduction saves about $320 for most people on
            $70,000 to $135,000. See <In href="/guides/tax-deductions-for-employees">tax deductions for employees</In>.
          </li>
          <li>
            <B>Private hospital cover</B> matters if the bonus pushes your income for surcharge purposes over $105,000. See{' '}
            <In href="/guides/medicare-levy-and-surcharge">Medicare levy and surcharge</In>.
          </li>
        </ul>
        <p className="text-xs text-slate-400">These are general points, not advice for your situation.</p>
      </GuideSection>
    </GuideArticle>
  );
}
