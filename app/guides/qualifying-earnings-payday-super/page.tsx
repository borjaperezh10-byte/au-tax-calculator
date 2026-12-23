import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';
import Infographic from '@/components/Infographic';

const PATH = '/guides/qualifying-earnings-payday-super';
const TITLE = 'Qualifying Earnings (QE) for Payday Super (2026-27)';
const DESC =
  'What counts as qualifying earnings for Payday Super from 1 July 2026: overtime, bonuses, leave, salary sacrifice, with 3 worked fortnightly payslips and late-payment rules.';

const ATO_QE =
  'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/paying-super-on-payday/what-payments-are-qualifying-earnings';
const ATO_ABOUT =
  'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/about-payday-super';
const ATO_DEADLINES =
  'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/paying-super-on-payday/payment-deadlines-for-payday-super';
const ATO_MCB =
  'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/paying-super-on-payday/what-payments-are-qualifying-earnings/maximum-contributions-base';
const ATO_SGC =
  'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/missed-or-late-payday-super-payments/the-new-super-guarantee-charge';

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
      title="Qualifying Earnings (QE) Explained: What Counts for Payday Super in 2026–27"
      headline={TITLE}
      description={DESC}
      badge="Guide · Super"
      subtitle="Since 1 July 2026 the 12% super guarantee is worked out on qualifying earnings, payday by payday. Here is every common payment, line by line, with three worked fortnightly payslips."
      updated="December 2026"
      quick="Qualifying earnings (QE) are the payments the 12% super guarantee is calculated on from 1 July 2026. They are ordinary time earnings plus all commissions and any salary sacrificed to super. Ordinary pay, casual loading, shift penalties, paid leave, bonuses and payment in lieu of notice count; overtime, reimbursements, parental leave pay and unused leave paid out when you leave do not. Super on each payday must reach the fund within 7 business days."
      keyFacts={[
        'QE replaced ordinary time earnings (OTE) as the super guarantee base on 1 July 2026; the rate is still 12%.',
        'All commissions are QE, and salary sacrificed to super counts as QE and does not reduce the 12%.',
        'Overtime outside the ordinary hours set by an award or agreement is not QE.',
        'The 2026-27 cap (maximum contributions base) is $270,830 of QE per employer for the year.',
        'Late super now means an ATO-assessed super guarantee charge, which is tax deductible.',
      ]}
      source={{ href: ATO_QE, label: 'ATO, what payments are qualifying earnings (updated 2 September 2026)' }}
      faqs={[
        {
          q: 'What is the difference between OTE and qualifying earnings?',
          a: 'Qualifying earnings are ordinary time earnings plus all commissions, salary sacrificed to super and some payments under the expanded definition of employee. For most employees the ATO says the super amount does not change, because everything included up to 30 June 2026 is still included.',
        },
        {
          q: 'Do I get super on overtime under Payday Super?',
          a: 'Usually not. Overtime is not qualifying earnings when your ordinary hours are clearly set in an award or agreement. If they are not, all hours worked are treated as ordinary hours and super is due on them.',
        },
        {
          q: 'Is super paid on a bonus?',
          a: 'Yes for performance, Christmas, sign-on and referral bonuses. A bonus paid only for work done outside ordinary hours, such as overtime, is not qualifying earnings.',
        },
        {
          q: 'Is super paid on unused annual leave when I leave a job?',
          a: 'No. Unused annual leave, leave loading and long service leave paid out on termination are not qualifying earnings, whatever the reason you leave. Payment in lieu of notice is qualifying earnings.',
        },
        {
          q: 'What happens if my employer pays super late?',
          a: 'If the fund does not receive the super within 7 business days after payday (20 for a new employee), the ATO assesses the employer for the super guarantee charge: the shortfall, interest compounding daily and an administrative uplift of up to 60%. The money goes to your fund through the ATO.',
        },
      ]}
      related={[
        { href: '/payday-super-calculator', label: 'Payday Super calculator' },
        { href: '/guides/payday-super', label: 'Payday Super: what changes for you' },
        { href: '/guides/salary-sacrifice-explained', label: 'Salary sacrifice explained' },
        { href: '/guides/how-to-read-your-payslip', label: 'How to read your payslip' },
        { href: '/fortnightly-tax-table', label: 'Fortnightly tax table' },
      ]}
      disclaimer={
        <p>
          This guide is general information based on the ATO pages linked in the text, checked on 17 December 2026.
          The examples are ours, calculated with the same rules as our{' '}
          <a href="/payday-super-calculator" className="text-blue-500 hover:underline">Payday Super calculator</a>.
          It is not tax, legal or payroll advice, and an award or agreement can require more super than the
          minimum. See our <a href="/methodology" className="text-blue-500 hover:underline">methodology</a> and{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <Callout>
        <B>Check a pay in seconds.</B> Enter the parts of one pay into the{' '}
        <In href="/payday-super-calculator">Payday Super calculator</In> to see its qualifying earnings, the 12%
        super guarantee and the date the fund must receive it.
      </Callout>

      <GuideSection title="From OTE to qualifying earnings">
        <p>
          Until 30 June 2026 the super guarantee was 12% of <B>ordinary time earnings</B> (OTE), paid every quarter.
          From 1 July 2026 it is 12% of <B>qualifying earnings</B> (QE), paid with each payday. The ATO describes QE as
          bringing together OTE and the other payments that were already counted for the super guarantee: all
          commissions, amounts salary sacrificed to super, and some payments to people covered by the expanded
          definition of employee.
        </p>
        <p>
          So for most people the base did not shrink or grow. Salary sacrifice, for example, has not reduced the super
          guarantee since 1 January 2020, and QE keeps that rule. What really changed is timing: each payday now has its
          own super amount and its own deadline, 7 business days later.
        </p>
      </GuideSection>

      <GuideSection title="Line by line: OTE before, QE now">
        <SimpleTable
          head={['Payment', 'Before 1 July 2026', 'Qualifying earnings from 1 July 2026']}
          rows={[
            ['Base pay for ordinary hours', 'OTE', 'Yes'],
            ['Casual loading, shift and public holiday penalties', 'OTE', 'Yes'],
            ['Overtime outside ordinary hours', 'Not OTE', 'No (unless ordinary hours are not clearly set)'],
            ['Performance, Christmas, sign-on and referral bonuses', 'OTE', 'Yes'],
            ['Bonus paid only for overtime work', 'Not OTE', 'No'],
            ['Commissions', 'OTE if for ordinary hours', 'Yes, all commissions'],
            ['Task allowances (skills, adverse conditions)', 'OTE', 'Yes'],
            ['Expense allowances expected to be spent, reimbursements', 'Not OTE', 'No'],
            ['Annual, sick and personal leave taken, and leave loading', 'OTE (loading unless linked to lost overtime)', 'Yes (same exception for loading)'],
            ['Long service leave taken', 'OTE', 'Yes, unless paid by a portable scheme'],
            ['Leave cashed out while still employed', 'OTE', 'Yes'],
            ['Unused annual and long service leave paid on termination', 'Not OTE', 'No'],
            ['Payment in lieu of notice', 'OTE', 'Yes'],
            ['Salary sacrificed to super', 'Counted in the SG base since 2020', 'Yes'],
            ['Salary sacrificed to other benefits (e.g. novated lease)', 'Not counted', 'No'],
            ['Employer or government paid parental leave', 'Not OTE', 'No'],
            ['Back pay for ordinary hours', 'OTE', 'Yes (back pay for overtime is not)'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Source: <Ext href={ATO_QE}>ATO, what payments are qualifying earnings</Ext> (updated 2 September 2026) and{' '}
          <Ext href={ATO_ABOUT}>ATO, about Payday Super</Ext>, checked 17 December 2026. The &ldquo;before&rdquo; column is our
          summary of the ordinary time earnings rules; the ATO&rsquo;s tables are common examples, not a complete list.
        </p>
        <p>
          How overtime itself is taxed, and why the tax withheld on a big overtime pay can look high, is covered in{' '}
          <In href="/guides/tax-on-overtime">tax on overtime</In>.
        </p>
      </GuideSection>

      <Infographic
        file="payday-super-qualifying-earnings-2026-27"
        alt="What counts as qualifying earnings for the 12% super guarantee: ordinary pay, casual loading, commissions, bonuses, leave taken and salary sacrificed to super. Overtime, reimbursements, unused leave paid out, redundancy pay and parental leave do not count. Super is due within 7 business days of payday."
        caption="Qualifying earnings at a glance. Super must reach the fund within 7 business days of payday."
      />

      <GuideSection title="Example 1: casual hospitality worker">
        <p>
          A casual in a café is paid fortnightly: <B>$1,600</B> for ordinary hours, <B>$550</B> of casual loading and
          Sunday penalties, <B>$300</B> for overtime beyond the hours set in the award, and a <B>$45</B> reimbursement for
          a food safety course.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Qualifying earnings: $1,600 + $550 = <B>$2,150</B></li>
          <li>Left out: $300 overtime + $45 reimbursement = $345</li>
          <li>Super guarantee: 12% of $2,150 = <B>$258</B></li>
        </ul>
        <p>
          Under the old OTE rules the base would have been the same $2,150. The difference is that the $258 must now
          reach the fund within 7 business days of this payday.
        </p>
      </GuideSection>

      <GuideSection title="Example 2: sales role with commission and salary sacrifice">
        <p>
          An employee earns <B>$2,800</B> base pay for the fortnight plus a <B>$1,200</B> commission, and salary
          sacrifices <B>$300</B> of it to super.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Qualifying earnings: $2,800 + $1,200 = <B>$4,000</B> (the $300 sacrificed stays in)</li>
          <li>Super guarantee: 12% of $4,000 = <B>$480</B></li>
          <li>Total the fund should receive: $480 + $300 sacrificed = <B>$780</B></li>
        </ul>
        <p>
          The sacrificed $300 does not count towards the employer&rsquo;s 12%. If only $480 in total arrived, the employer
          would be $300 short. For the tax side, see <In href="/guides/salary-sacrifice-explained">salary sacrifice explained</In>.
        </p>
      </GuideSection>

      <GuideSection title="Example 3: final pay when leaving a job">
        <p>
          On the last fortnight an employee is paid <B>$2,400</B> for ordinary hours, <B>$4,800</B> in lieu of two
          fortnights&rsquo; notice and <B>$3,600</B> of unused annual leave.
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Qualifying earnings: $2,400 + $4,800 = <B>$7,200</B></li>
          <li>Left out: $3,600 unused annual leave paid on termination</li>
          <li>Super guarantee: 12% of $7,200 = <B>$864</B></li>
        </ul>
        <p>
          The unused leave is still taxed: see <In href="/guides/tax-on-unused-annual-leave">tax on unused annual leave</In>.
          A genuine redundancy payment is not qualifying earnings either; see{' '}
          <In href="/guides/tax-on-redundancy-pay">tax on redundancy pay</In>.
        </p>
      </GuideSection>

      <GuideSection title="The yearly cap and the payday deadline">
        <p>
          QE has a ceiling. The 2026-27 <Ext href={ATO_MCB}>maximum contributions base</Ext> is <B>$270,830</B> of QE per
          employer for the financial year. In the ATO&rsquo;s example, an employee on $18,750 a month who gets a $100,000
          bonus in May only has $64,580 of it below the cap, so super is $7,749.60 on the bonus, and none is due for the
          rest of the year.
        </p>
        <p>
          The super on each payday must be received by the fund within <B>7 business days</B>, or 20 for the first
          contribution for a new or rehired employee or to a new fund. Business days skip weekends and any public
          holiday that covers a whole state or territory, anywhere in Australia. Pay on Thursday 24 December 2026 and the
          deadline is Thursday 7 January 2027. Source: <Ext href={ATO_DEADLINES}>ATO, payment deadlines for Payday Super</Ext>.
        </p>
      </GuideSection>

      <GuideSection title="If super is paid late: the new super guarantee charge">
        <p>
          When a contribution misses its deadline, the employer no longer lodges a quarterly statement. The ATO assesses
          the <B>super guarantee charge</B> (SGC) for that payday. From 1 July 2026 it has four parts:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><B>The shortfall</B> for each employee, after any late contributions.</li>
          <li><B>Notional earnings</B>: interest on the shortfall at the general interest charge rate, compounding daily.</li>
          <li><B>An administrative uplift</B> of up to 60% of the shortfall and notional earnings. It falls to as little as 0% when the employer discloses within 30 days and has had no ATO assessment in the previous two years.</li>
          <li><B>A choice loading</B> of 25% where the employee&rsquo;s choice of fund was not followed, capped at $1,200 per employee per notice period.</li>
        </ul>
        <p>
          For paydays from 1 July 2026 the SGC is tax deductible for the employer, unlike before. Interest charged for
          paying the SGC itself late, and late payment penalties, are not. The SGC is paid to the ATO, which passes the
          super to the employee&rsquo;s fund. Source: <Ext href={ATO_SGC}>ATO, the new super guarantee charge</Ext> (updated
          11 December 2026).
        </p>
        <p>
          As an employee, you can track this yourself: compare each payslip with your fund&rsquo;s transaction list. The{' '}
          <In href="/guides/payday-super">Payday Super guide</In> explains what to check.
        </p>
      </GuideSection>
    </GuideArticle>
  );
}
