import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/tax-on-overtime';
const TITLE = 'Is Overtime Taxed More in Australia? Tax on Overtime (2026-27)';
const DESC =
  'Overtime is not taxed at a higher rate: it is added to that pay and withheld with the normal ATO table, close to your marginal rate. 2026-27 examples and super.';

const ATO_LI_2026_18 = 'https://www.ato.gov.au/law/view/pdf/ldt/li2026-018.pdf';
const ATO_S5 =
  'https://www.ato.gov.au/tax-rates-and-codes/schedule-5-tax-table-for-back-payments-commissions-bonuses-and-similar-payments';
const ATO_RATES = 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents';
const ATO_LITO =
  'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/tax-offsets/low-income-tax-offset';
const ATO_QE =
  'https://www.ato.gov.au/businesses-and-organisations/super-for-employers/payday-super/paying-super-on-payday/what-payments-are-qualifying-earnings';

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
      title="Is overtime taxed more in Australia?"
      headline={TITLE}
      description={DESC}
      badge="Guide · Your pay"
      subtitle="Extra shifts over Christmas or a busy month of overtime: what your employer withholds, what you really pay once you lodge, and why overtime usually earns you no super."
      updated="December 2026"
      quick="No. Overtime is ordinary income, taxed at your marginal rate like the rest of your pay. Your employer adds it to that pay and withholds with the normal ATO tax table, and for most people the extra withheld is close to the real tax: on a $67,600 salary, $600 of overtime has $192 withheld and costs $192 in tax for the year (32%). The share looks higher only when your income sits where the low income tax offset phases out or near a bracket edge. Overtime outside your ordinary hours is usually not qualifying earnings, so it earns no 12% super."
      keyFacts={[
        'There is no overtime tax rate. Overtime is added to your other income and taxed at your marginal rate.',
        'Overtime paid in a pay period, or one period late, is withheld with the normal tax table on the total pay for that period (ATO Schedule 5 rules).',
        'Only overtime that should have been paid in an earlier period is a back payment, withheld with Schedule 5 Method A.',
        'For a resident on about $67,000 to $135,000 the extra withheld on overtime is almost exactly the 32% it costs (30% plus Medicare levy).',
        'Overtime outside ordinary hours set by an award or agreement is not qualifying earnings, so no super guarantee is due on it.',
      ]}
      source={{
        href: ATO_LI_2026_18,
        label: 'ATO, Taxation Administration (Withholding Schedules) Instrument 2026 (LI 2026/18), Schedules 1 and 5, from 1 July 2026',
      }}
      faqs={[
        {
          q: 'Is overtime taxed at a higher rate in Australia?',
          a: 'No. Overtime is taxed at your marginal rate with the rest of your income. For a resident earning between about $67,000 and $135,000 in 2026-27 that is 32% including the Medicare levy, so $600 of overtime costs $192 in tax and you keep $408.',
        },
        {
          q: 'Why was so much tax taken out of my overtime pay?',
          a: 'The tax table treats the whole pay as if you earned it every period. A big week can put that annualised figure in a higher bracket, so more is withheld than your final tax. On $130,000 a year, $1,000 of overtime in one fortnight has $376 withheld but costs $320. The difference comes back when you lodge.',
        },
        {
          q: 'Do I get super on overtime?',
          a: 'Usually not. The ATO says overtime is not ordinary time earnings when your ordinary hours are clearly set in an award or agreement, so it is not qualifying earnings for the 12% super guarantee. If your ordinary hours are not clearly set, all hours you work count and super is due on them.',
        },
        {
          q: 'Is working on a public holiday overtime?',
          a: 'Not necessarily. Public holiday penalty rates paid for ordinary hours are shift penalties, which the ATO lists as qualifying earnings, so super is due on them. Hours beyond your ordinary hours on that day are overtime.',
        },
        {
          q: 'How is overtime taxed on a working holiday visa?',
          a: 'With a registered employer, working holiday makers have a flat 15% withheld from every dollar up to $45,000 in the income year, overtime included. $600 of overtime has $90 withheld.',
        },
        {
          q: 'Should I refuse overtime because of tax?',
          a: 'Tax never takes all of the extra pay. Even at the top rate plus Medicare levy you keep 53 cents of each dollar. Withholding is only an estimate, and any overpayment comes back in your refund.',
        },
      ]}
      related={[
        { href: '/fortnightly-tax-table', label: 'Fortnightly tax table 2026-27' },
        { href: '/guides/marginal-vs-effective-tax-rate', label: 'Marginal vs effective tax rate' },
        { href: '/guides/tax-on-a-bonus', label: 'Tax on a bonus' },
        { href: '/guides/qualifying-earnings-payday-super', label: 'Qualifying earnings (QE) explained' },
        { href: '/guides/how-to-read-your-payslip', label: 'How to read your payslip' },
        { href: '/', label: 'Income tax calculator' },
      ]}
      disclaimer={
        <p>
          This guide is general information about the 2026-27 income year. Sources, checked 21 December 2026: the ATO
          withholding schedules in <Ext href={ATO_LI_2026_18}>LI 2026/18</Ext> (Schedule 1 formulas and Schedule 5 rules
          for back payments, from 1 July 2026), ATO <Ext href={ATO_RATES}>resident tax rates</Ext> (updated 13 August
          2026), <Ext href={ATO_LITO}>low income tax offset</Ext> (updated 1 December 2026) and{' '}
          <Ext href={ATO_QE}>what payments are qualifying earnings</Ext> (updated 2 September 2026). Withholding and tax
          figures come from our calculator, as described in our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a>. It is not tax advice. See our{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <GuideSection title="There is no overtime tax rate">
        <p>
          Overtime is part of your salary and wages for the year. When you lodge, the ATO adds it to everything else you
          earned and applies the normal brackets, so it is taxed at your <B>marginal rate</B>: the rate on your last
          dollars of income. In 2026-27 that is 30% from $45,001 to $135,000, plus the 2% Medicare levy.
        </p>
        <p>
          The belief that overtime is taxed more comes from payslips. The tax <B>withheld</B> on a pay with overtime is
          an estimate based on that one pay, and it can look high. The tax you <B>owe</B> is settled in your return.
        </p>
      </GuideSection>

      <GuideSection title="How your employer withholds tax on overtime">
        <p>
          The ATO&rsquo;s withholding instrument for 2026-27 sets the rule. Overtime paid in the period you worked it is
          simply part of that pay. Overtime paid <B>one pay period late</B> is also treated as part of the normal pay
          cycle, not as a back payment. In both cases the employer works out the tax on the <B>total pay</B> for the
          period with the normal tax table (Schedule 1).
        </p>
        <p>
          Only overtime that should have been paid in an <B>earlier</B> period, for example after a payroll error, is a
          back payment. Then <Ext href={ATO_S5}>Schedule 5</Ext> Method A applies: the amount is spread over the year to
          find the extra tax, capped at 47% of the payment.
        </p>
      </GuideSection>

      <GuideSection title="Extra tax withheld vs extra tax owed (2026-27)">
        <SimpleTable
          head={['Normal fortnightly pay', 'Overtime', 'Extra withheld that pay', 'Extra tax for the year']}
          rows={[
            ['$1,600 ($41,600 a year)', '$400', '$110', '$88'],
            ['$2,000 ($52,000 a year)', '$600', '$194', '$201'],
            ['$2,600 ($67,600 a year)', '$600', '$192', '$192'],
            ['$3,400 ($88,400 a year)', '$1,000', '$320', '$320'],
            ['$5,000 ($130,000 a year)', '$1,000', '$376', '$320'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Australian resident, tax-free threshold claimed, full year, no HELP debt, private hospital cover. Withholding
          from the Schedule 1 formulas (as in our <In href="/fortnightly-tax-table">fortnightly tax table</In>); tax for
          the year is the difference in tax and Medicare levy with and without the overtime, from our calculator.
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>$67,600 and $88,400:</B> withholding matches the real cost, 32 cents in the dollar.
          </li>
          <li>
            <B>$52,000:</B> the real cost is 33.5%, slightly more than withheld, because each extra dollar also trims the
            low income tax offset by 1.5 cents.
          </li>
          <li>
            <B>$41,600:</B> withholding takes 27.5% but the real cost is 22% (15% tax, 2% Medicare, 5% lost offset). The
            difference comes back at tax time.
          </li>
          <li>
            <B>$130,000:</B> a $6,000 fortnight looks like $156,000 a year to the table, in the 37% bracket, so it
            withholds 37.6%. The real cost is 32% because the year&rsquo;s income stays under $135,000.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="Example: a summer of overtime">
        <p>
          Sam earns <B>$2,000 a fortnight</B> and works <B>$600 of overtime</B> in 10 fortnights over the summer. Their
          income for the year is $58,000.
        </p>
        <SimpleTable
          head={['', 'Amount']}
          rows={[
            ['Tax withheld over the year (10 × $470 + 16 × $276)', '$9,116'],
            ['Tax and Medicare levy for the year', '$8,950'],
            ['Refund when Sam lodges', '$166'],
          ]}
        />
        <p>
          The overtime added $6,000 to Sam&rsquo;s pay and about $2,010 to the tax, which is the 33.5% marginal cost at
          that income. Sam keeps about <B>$3,990</B> of the overtime. Check your own year with the{' '}
          <In href="/">income tax calculator</In> by entering your salary plus the overtime you expect.
        </p>
        <Callout>
          A HELP debt adds a separate repayment. The study loan part of withholding can switch on with a big pay: on
          $2,600 a fortnight it is $0, on $3,200 it is $80. Your real repayment is worked out on your income for the
          year; see <In href="/guides/help-loan-repayments-explained">HELP loan repayments</In>.
        </Callout>
      </GuideSection>

      <GuideSection title="Overtime paid late: the back payment rule">
        <p>
          Say overtime worth <B>$1,200</B> should have been paid weeks ago and turns up in one fortnightly pay of $2,600.
          Because it relates to earlier periods, it is a back payment and the employer uses Schedule 5 Method A:
        </p>
        <SimpleTable
          head={['Step', 'Amount']}
          rows={[
            ['Withholding on normal pay of $2,600', '$470'],
            ['$1,200 ÷ 26 = $46, so withholding on $2,646', '$484'],
            ['Difference ($14) × 26', '$364'],
            ['47% cap on $1,200', '$564'],
            ['Withheld on the back payment (the lower)', '$364'],
          ]}
        />
        <p>
          Had the $1,200 simply been added to that pay, $384 would have been withheld. Either way the final tax is the
          same 32% marginal cost, $384, settled when you lodge.
        </p>
      </GuideSection>

      <GuideSection title="Super on overtime and public holiday shifts">
        <p>
          Since 1 July 2026 the 12% super guarantee is paid on <B>qualifying earnings</B>. The ATO says overtime is not
          ordinary time earnings, and so not qualifying earnings, when your <B>ordinary hours are clearly set</B> in an
          award or agreement. On $600 of overtime that means no super, $72 less than if it were ordinary pay. If your
          ordinary hours are not clearly set, all the hours you work are ordinary hours and super is due on all of them.
        </p>
        <p>
          Public holiday work is different. Penalty rates for ordinary hours worked on Christmas Day or Boxing Day are{' '}
          <B>shift penalties</B>, which the ATO lists as qualifying earnings. Only the hours beyond your ordinary hours are
          overtime. The full list is in <In href="/guides/qualifying-earnings-payday-super">qualifying earnings explained</In>,
          and the <In href="/payday-super-calculator">Payday Super calculator</In> shows when the super must reach your
          fund.
        </p>
      </GuideSection>

      <GuideSection title="Working holiday makers and second jobs">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>Working holiday visa.</B> With a registered employer the rate is a flat 15% on every dollar up to $45,000
            in the income year, overtime included: $600 of overtime has $90 withheld. Above $45,000 the rate rises to 30%.
            See <In href="/guides/working-holiday-maker-tax">working holiday maker tax</In>.
          </li>
          <li>
            <B>Extra shifts at a second employer</B> are not overtime. They are withheld with that job&rsquo;s own table,
            usually without the tax-free threshold. See <In href="/guides/tax-on-a-second-job">tax on a second job</In>.
          </li>
          <li>
            <B>A bonus for overtime work</B> follows the overtime rule for super: no super guarantee. For tax, see{' '}
            <In href="/guides/tax-on-a-bonus">tax on a bonus</In>.
          </li>
        </ul>
        <p className="text-xs text-slate-400">These are general points, not advice for your situation.</p>
      </GuideSection>
    </GuideArticle>
  );
}
