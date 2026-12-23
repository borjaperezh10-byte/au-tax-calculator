import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/sole-trader-abn-tax-and-super-guide';
const TITLE = 'Sole Trader Tax in Australia: How Much to Set Aside (2026-27)';
const DESC =
  'How much tax to set aside from ABN income in 2026-27, from 3% to 26% of profit, plus the $75,000 GST threshold, PAYG instalments and super for sole traders.';

const BIZ = 'https://www.ato.gov.au/businesses-and-organisations';
const DEDUCTIONS = `${BIZ}/income-deductions-and-concessions`;
const ATO_STRUCTURES = `${BIZ}/starting-registering-or-closing-a-business/starting-your-own-business/business-structures-key-tax-obligations`;
const ATO_RETURN = `${BIZ}/preparing-lodging-and-paying/reports-and-returns/income-tax-return`;
const ATO_NO_ABN = `${BIZ}/preparing-lodging-and-paying/business-activity-statements-bas/pay-as-you-go-payg-withholding`;
const ATO_GST = `${BIZ}/gst-excise-and-indirect-taxes/gst/registering-for-gst`;
const ATO_RIDE = `${DEDUCTIONS}/sharing-economy-and-tax/ride-sourcing/registrations`;
const ATO_PAYGI = `${DEDUCTIONS}/payg-instalments/starting-payg-instalments`;
const ATO_SBITO = `${DEDUCTIONS}/income-and-deductions-for-business/concessions-offsets-and-rebates/small-business-income-tax-offset`;
const ATO_PSI = `${DEDUCTIONS}/personal-services-income/income-that-is-psi`;
const ATO_IAWO = `${BIZ}/small-business-newsroom/20000-instant-asset-writeoff-iawo-here-to-stay`;
const ATO_SUPER_SELF = `${BIZ}/super-for-employers/work-out-if-you-have-to-pay-super/super-for-sole-traders-and-partnerships`;
const ATO_CONTRACTORS = `${BIZ}/small-business-newsroom/contractors-when-to-pay-super-under-payday-super`;
const ATO_STANDARD =
  'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/deductions-you-can-claim/work-related-deductions/standard-deduction-for-work-related-expenses';
const ATO_PERSONAL_SUPER =
  'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/how-to-save-more-in-your-super/personal-super-contributions';
const ATO_CAPS = 'https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/contributions-caps';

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
      title="Sole trader tax and super: a practical guide for ABN income"
      headline={TITLE}
      description={DESC}
      badge="Guide · ABN income"
      subtitle="Nobody withholds tax from your invoices. Here is how much of your profit goes to tax at each income level in 2026-27, when GST and PAYG instalments start, and how super works when you pay it yourself."
      updated="December 2026"
      quick="As a sole trader you pay tax on your profit at the normal individual rates, plus the 2% Medicare levy. For a resident with only ABN income in 2026-27 that is about 9% of a $45,000 profit, 14% of $60,000, 19% of $80,000 and 22% of $100,000. If you also have a job, set aside closer to 30% of the profit, because it sits on top of your wages. Keep GST separate: you must register once your GST turnover is $75,000 or more, or from your first trip if you drive ride-share."
      calculator={
        <>
          Enter your expected profit, plus any wages, in the <In href="/">income tax calculator</In> to estimate your tax for the year.
        </>
      }
      keyFacts={[
        'Tax is on profit (income minus business expenses), not on what you invoice.',
        'A sole trader must lodge a tax return even if income is below the $18,200 tax-free threshold.',
        'GST registration is required at a GST turnover of $75,000 or more, within 21 days. Ride-sourcing drivers must register at any turnover.',
        'PAYG instalments start automatically when instalment income is $4,000 or more, tax payable is $1,000 or more and notional tax is $500 or more.',
        'The small business income tax offset is 16% of the tax on your business income, up to $1,000 a year.',
        'You do not have to pay super guarantee for yourself. Personal contributions can be tax deductible.',
      ]}
      source={{ href: ATO_STRUCTURES, label: 'ATO, business structures: key tax obligations (updated 16 December 2026)' }}
      faqs={[
        {
          q: 'How much tax should I set aside as a sole trader in Australia?',
          a: 'It depends on your profit for the year. For a resident with only ABN income in 2026-27, tax and Medicare come to about 14% of a $60,000 profit, 19% of $80,000 and 23% of $120,000. If you also earn wages, about 30% of the profit is closer, and a HELP debt adds more.',
        },
        {
          q: 'Do sole traders get the tax-free threshold?',
          a: 'Yes. Australian residents pay no income tax on the first $18,200 of total taxable income. It is one threshold for all your income, so if your wages already use it, your ABN profit is taxed from the first dollar.',
        },
        {
          q: 'Do I need to register for GST with an ABN?',
          a: 'Only when your GST turnover is $75,000 or more, and then within 21 days. The exception is taxi and ride-sourcing drivers, who must register whatever they earn. Turnover is your total business income, not your profit.',
        },
        {
          q: 'Can a sole trader claim the $1,000 instant tax deduction?',
          a: 'Not against ABN income. The ATO says the standard deduction does not apply if you only earn other types of income such as business income. If you also have wages it can apply to the wages, and you still claim your real business expenses separately.',
        },
        {
          q: 'Do sole traders have to pay themselves super?',
          a: 'No. The ATO says a self-employed sole trader does not have to pay super guarantee for themselves. You can make personal contributions and, with a valid notice of intent acknowledged by your fund, claim a deduction for them.',
        },
        {
          q: 'Do I have to lodge a tax return if I earned very little on my ABN?',
          a: 'Yes. The ATO says a sole trader must lodge a tax return even if their income is below the tax-free threshold. If you lodge it yourself, it is due by 31 October.',
        },
      ]}
      related={[
        { href: '/', label: 'Income tax calculator' },
        { href: '/tax-brackets', label: 'Tax brackets 2026-27' },
        { href: '/guides/tax-on-a-second-job', label: 'Tax on a second job' },
        { href: '/guides/instant-1000-work-deduction', label: 'The $1,000 instant work deduction' },
        { href: '/guides/does-salary-sacrifice-reduce-hecs', label: 'Super contributions and HECS-HELP' },
        { href: '/guides/tax-return-deadline-and-refunds', label: 'Tax return deadline and refunds' },
      ]}
      disclaimer={
        <p>
          This guide is general information about the 2026-27 income year. Sources, checked 22 December 2026: ATO{' '}
          <Ext href={ATO_STRUCTURES}>business structures</Ext>, <Ext href={ATO_RETURN}>income tax return</Ext>,{' '}
          <Ext href={ATO_GST}>registering for GST</Ext>, <Ext href={ATO_RIDE}>ride-sourcing registrations</Ext>,{' '}
          <Ext href={ATO_PAYGI}>starting PAYG instalments</Ext>,{' '}
          <Ext href={ATO_SBITO}>small business income tax offset</Ext>, <Ext href={ATO_PSI}>personal services income</Ext>,{' '}
          <Ext href={ATO_STANDARD}>standard deduction</Ext>, <Ext href={ATO_PERSONAL_SUPER}>personal super contributions</Ext>{' '}
          and <Ext href={ATO_CAPS}>contributions caps</Ext>. Tax figures use the rates in our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a> plus the small business offset.
          It is not tax advice. See our{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <GuideSection title="How ABN income is taxed">
        <p>
          A sole trader is not a separate taxpayer. You use your own tax file number, and your business profit goes in your
          individual tax return with everything else you earn. The same <In href="/tax-brackets">resident tax brackets</In>{' '}
          and the same 2% Medicare levy apply.
        </p>
        <p>
          The difference is that customers do not withhold tax when they pay you, as long as you quote your ABN. If you do
          not, a business customer must <Ext href={ATO_NO_ABN}>withhold 47%</Ext> of the invoice. Money you take out of the
          business for yourself is not a wage and is not deductible: you are taxed on the profit, not on what you draw.
        </p>
      </GuideSection>

      <GuideSection title="How much to set aside from your profit (2026-27)">
        <SimpleTable
          head={['Profit for the year', 'Tax and Medicare', 'Share of profit', 'Share with a HELP debt']}
          rows={[
            ['$30,000', '$986', '3.3%', '3.3%'],
            ['$45,000', '$3,952', '8.8%', '8.8%'],
            ['$60,000', '$8,620', '14.4%', '14.4%'],
            ['$80,000', '$15,120', '18.9%', '20.9%'],
            ['$100,000', '$21,520', '21.5%', '26.1%'],
            ['$120,000', '$27,920', '23.3%', '29.6%'],
            ['$150,000', '$38,570', '25.7%', '34.0%'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Australian resident, full year, no other income, private hospital cover. Includes the low income tax offset and
          the small business income tax offset. The Medicare levy low-income thresholds are the 2025-26 ones, the latest the
          ATO has published.
        </p>
        <p>
          Apply the share to <B>profit</B>, after expenses and without GST. For example, you expect an $80,000 profit and
          send an invoice for $2,200 including GST. The $200 of GST is not yours. With no expenses on that job, 18.9% of the
          other $2,000 is about <B>$378</B> to put aside for tax.
        </p>
        <p>
          <B>If you also have a job,</B> the profit sits on top of your wages and the table above is too low. Adding $20,000
          of profit costs:
        </p>
        <SimpleTable
          head={['Wages', 'Extra tax on $20,000 of profit', 'Share', 'Extra HELP repayment, if you have a debt']}
          rows={[
            ['$50,000', '$6,123', '30.6%', '$71'],
            ['$70,000', '$5,777', '28.9%', '$3,000'],
            ['$90,000', '$5,716', '28.6%', '$3,000'],
          ]}
        />
      </GuideSection>

      <GuideSection title="The small business income tax offset">
        <p>
          The tables include an offset many new sole traders have not heard of. It is <B>16%</B> of the tax that relates to
          your net small business income, up to <B>$1,000</B> a year, for businesses with turnover under $5 million. The ATO
          works it out from your return.
        </p>
        <Callout>
          <B>Contractors, check this one.</B> If more than 50% of a payment is for your own skills or effort, it is{' '}
          <Ext href={ATO_PSI}>personal services income (PSI)</Ext>. PSI does not count for the offset unless you are a
          personal services business, and the PSI rules also limit some deductions. Without the offset, add up to $1,000 to
          the tax in the tables.
        </Callout>
      </GuideSection>

      <GuideSection title="GST: the $75,000 threshold">
        <p>
          You must register for GST when your GST turnover is <B>$75,000 or more</B>, and you have 21 days to do it.
          Turnover is total business income, not profit, so you can cross it with a modest profit.
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>Ride-share and taxi drivers</B> must register whatever they earn, <Ext href={ATO_RIDE}>before the first
            trip</Ext>.
          </li>
          <li>
            <B>Other platform work</B>, where you do not carry passengers, follows the normal $75,000 rule.
          </li>
          <li>
            <B>Once registered</B>, you add 10% to taxable sales, claim the GST on business purchases and report both on a
            business activity statement. One eleventh of a GST-inclusive price is GST.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="PAYG instalments: why the second year hurts">
        <p>
          In your first year you usually pay nothing until you lodge. After that return, the ATO moves you into{' '}
          <B>PAYG instalments</B>, prepayments of the next year&rsquo;s tax, if all three of these are true:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>instalment income of $4,000 or more in your latest return;</li>
          <li>tax payable of $1,000 or more on your latest assessment;</li>
          <li>estimated (notional) tax of $500 or more.</li>
        </ul>
        <p>
          So the bill for year one and the first instalments for year two can land close together. Quarterly instalments are
          generally due on <B>28 October, 28 February, 28 April and 28 July</B>. They are credited in your return, and you
          can vary them if your income drops. If you vary too far, and pay less than 85% of the tax finally due, interest may
          apply. You can also enter voluntarily in your first year to spread the cost.
        </p>
      </GuideSection>

      <GuideSection title="Business expenses and the $1,000 deduction">
        <p>
          The new <In href="/guides/instant-1000-work-deduction">$1,000 instant work deduction</In> is for wages and similar
          labour income. It does not apply if business income is all you earn. With a job and an ABN, you can get it against
          the wages and claim real business expenses against the business income, with records.
        </p>
        <p>
          For equipment, the <Ext href={ATO_IAWO}>$20,000 instant asset write-off</Ext> has been permanent since 1 July 2026
          for businesses with turnover under $10 million. An eligible asset costing less than $20,000 can be deducted in the
          year you first use it or have it ready to use. Only the business share counts.
        </p>
      </GuideSection>

      <GuideSection title="Super: nobody pays it for you">
        <p>
          You <Ext href={ATO_SUPER_SELF}>do not have to pay super guarantee for yourself</Ext>. If you do contribute, you can
          claim a tax deduction for it. On a profit of $80,000, a <B>$5,000</B> contribution works like this:
        </p>
        <SimpleTable
          head={['', 'Amount']}
          rows={[
            ['Tax and Medicare on $80,000', '$15,120'],
            ['Tax and Medicare after a $5,000 deduction', '$13,520'],
            ['Tax saved', '$1,600'],
            ['15% contributions tax in the fund', '$750'],
            ['Net tax saving', '$850'],
          ]}
        />
        <p>The deduction depends on paperwork, in this order:</p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Make the contribution from your own money. It must reach the fund by 30 June to count for that year.</li>
          <li>
            Give the fund a <B>notice of intent to claim a deduction</B>. The deadline is the day you lodge your return or
            the end of the following income year, whichever comes first.
          </li>
          <li>Wait for the fund&rsquo;s written acknowledgement.</li>
          <li>Only then claim the deduction in your return.</li>
        </ol>
        <p>
          Deductible contributions count towards the <B>$32,500</B> concessional cap for 2026-27, together with any super an
          employer pays. The money stays in super until you can legally access it. And it will not lower a study loan
          repayment, because deductible contributions are added back: see{' '}
          <In href="/guides/does-salary-sacrifice-reduce-hecs">does salary sacrifice reduce HECS-HELP</In>.
        </p>
        <Callout>
          <B>Some contractors are owed super.</B> The ATO says contractors paid mainly for their labour are generally treated
          as employees for super, even with an ABN and invoices. Since 1 July 2026 that super must reach the fund within{' '}
          <Ext href={ATO_CONTRACTORS}>7 business days of the invoice being paid</Ext>. The{' '}
          <In href="/payday-super-calculator">Payday Super calculator</In> shows the date.
        </Callout>
      </GuideSection>

      <GuideSection title="A simple routine for every payment">
        <ol className="list-decimal pl-5 space-y-2">
          <li>If you are registered, move the GST (one eleventh of the total) to a separate account.</li>
          <li>Move your tax percentage of what is left after expenses to the same account.</li>
          <li>Decide on super separately, and pay it well before 30 June.</li>
          <li>Recheck your expected profit each quarter with the <In href="/">income tax calculator</In>.</li>
        </ol>
        <p>
          The calculator does not include the small business offset, so its result can be up to $1,000 higher than your real
          tax.
        </p>
      </GuideSection>
    </GuideArticle>
  );
}
