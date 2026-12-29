import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/low-income-super-tax-offset';
const TITLE = 'Low Income Super Tax Offset (LISTO): $500 Now, $810 From 2027';
const DESC =
  'Earn $37,000 or less and the ATO pays up to $500 into your super. From 1 July 2027 it is up to $810 at $45,000. Amounts by salary, the cliff and who misses out.';

const ATO_LISTO =
  'https://ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/how-to-save-more-in-your-super/government-super-contributions/low-income-super-tax-offset';
const ATO_LISTO_LAW =
  'https://www.ato.gov.au/about-ato/new-legislation/in-detail/superannuation/low-income-superannuation-tax-offset-listo';
const ATO_ATI =
  'https://www.ato.gov.au/forms-and-instructions/individual-tax-return-2026-instructions/supporting-information-individual-tax-return-2026/adjusted-taxable-income-for-you-and-your-dependants-2026';
const APH_BD = 'https://www.aph.gov.au/Parliamentary_Business/Bills_Legislation/bd/bd2526/26bd048';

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
      title="Low income super tax offset (LISTO)"
      headline={TITLE}
      description={DESC}
      badge="Guide · Your pay"
      subtitle="If you earn $37,000 or less, the ATO pays back the tax on your super contributions, up to $500 a year. From 1 July 2027 the limit rises to $45,000 and the payment to $810. Here is how much you get at each salary, the cliff at the threshold, and who is left out."
      updated="December 2026"
      quick="The low income super tax offset (LISTO) is a payment of 15% of your before-tax super contributions, up to $500 a year, made by the ATO into your super fund if your adjusted taxable income is $37,000 or less. It refunds the 15% tax your fund pays on those contributions. From 1 July 2027 (the 2027-28 year) the income limit rises to $45,000 and the maximum to $810; this is law. There is no phase-out: one dollar over the limit and you get nothing. Anyone who held a temporary visa during the year, such as a working holiday maker, is not eligible, except New Zealand citizens."
      calculator={
        <>
          Turn on employer super in the <In href="/">income tax calculator</In> to see the 12% paid on top of your salary.
        </>
      }
      keyFacts={[
        'LISTO = 15% of your concessional (before-tax) super contributions, including your employer’s super guarantee, rounded to the cent.',
        '2026-27: adjusted taxable income of $37,000 or less; maximum $500, minimum $10.',
        '2027-28 onwards: limit $45,000 and maximum $810 (Treasury Laws Amendment (Building a Stronger and Fairer Super System) Act; the ATO says it is now law).',
        'No taper: at $37,001 of adjusted taxable income the offset is nil.',
        'You must not have held a temporary resident visa at any time in the year (NZ citizens are eligible), and at least 10% of your income must come from employment or business.',
        'It is paid automatically into your super fund, which must have your TFN.',
      ]}
      source={{ href: ATO_LISTO, label: 'ATO, What is the low income super tax offset? (checked 14 December 2026)' }}
      faqs={[
        {
          q: 'How much LISTO will I get in 2026-27?',
          a: '15% of your before-tax super contributions, capped at $500, if your adjusted taxable income is $37,000 or less. With only the 12% super guarantee, someone on $20,000 gets $360 and anyone on about $27,800 to $37,000 gets the full $500.',
        },
        {
          q: 'Do I need to apply for LISTO?',
          a: 'No. The ATO works it out after the end of the financial year, using your tax return or, if you do not need to lodge, the information it already holds, and pays it to your super fund. Your fund needs your tax file number to accept it.',
        },
        {
          q: 'What changes on 1 July 2027?',
          a: 'The income limit rises from $37,000 to $45,000, the top of the 14% tax bracket in 2027-28, and the maximum payment rises from $500 to $810. With the 12% super guarantee, a worker on $45,000 gets the full $810. The rate stays 15% of concessional contributions.',
        },
        {
          q: 'Does salary sacrifice help me get under the $37,000 limit?',
          a: 'No. LISTO uses adjusted taxable income, which adds reportable employer super contributions (salary sacrifice) back to your taxable income. Salary-sacrificed amounts do count as concessional contributions for working out the 15%.',
        },
        {
          q: 'Can working holiday makers get LISTO?',
          a: 'No. The ATO says you are not eligible if you held a temporary resident visa at any time during the income year. Working holiday makers on 417 or 462 visas hold temporary visas. New Zealand citizens in Australia are eligible.',
        },
        {
          q: 'I became a permanent resident this year. Do I get LISTO?',
          a: 'Not for that income year if you held a temporary visa at any time during it. You can be eligible from the first full financial year in which you held no temporary visa.',
        },
      ]}
      related={[
        { href: '/', label: 'Income tax calculator' },
        { href: '/guides/working-australians-tax-offset', label: 'Working Australians tax offset (2027-28)' },
        { href: '/guides/salary-sacrifice-explained', label: 'Salary sacrifice explained' },
        { href: '/guides/instant-1000-work-deduction', label: 'The $1,000 instant work deduction' },
        { href: '/guides/payday-super', label: 'Payday Super' },
        { href: '/guides/departing-australia-super-dasp', label: 'Claiming your super when you leave (DASP)' },
      ]}
      disclaimer={
        <p>
          This guide is general information. Rules and figures come from the ATO pages{' '}
          <Ext href={ATO_LISTO}>What is the low income super tax offset?</Ext>,{' '}
          <Ext href={ATO_LISTO_LAW}>Low Income Superannuation Tax Offset (LISTO)</Ext> (updated 17 March 2026) and{' '}
          <Ext href={ATO_ATI}>What is adjusted taxable income</Ext> (2026 instructions, updated 30 May 2026), and from the
          Parliamentary Library <Ext href={APH_BD}>Bills Digest</Ext> on the Building a Stronger and Fairer Super System
          Bill 2026. All checked 14 December 2026. The amounts by salary assume the 12% super guarantee and no other income;
          tax figures in the example come from our calculator as described in our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a>. It is not tax or financial
          advice. See our <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <GuideSection title="What LISTO is">
        <p>
          Super contributions made before tax, like your employer&rsquo;s super guarantee and any salary sacrifice, are taxed
          at 15% when they reach your fund. For someone on a low income that can be more than the tax they would pay on the
          same money as salary. The <Ext href={ATO_LISTO}>ATO</Ext> pays LISTO back into your fund to make up for it:{' '}
          <B>15% of your concessional contributions, up to $500</B>. If the result is under $10, the ATO rounds it up to $10.
        </p>
        <p>
          It is called an offset, but it does not reduce the tax on your tax return or increase your refund. The money goes
          into your super account.
        </p>
      </GuideSection>

      <GuideSection title="Who is eligible in 2026-27">
        <p>The ATO lists these conditions, and you must meet all of them:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>You or your employer made <B>concessional contributions</B> to a complying super fund in the year. The super guarantee counts.</li>
          <li>Your <B>adjusted taxable income</B> is <B>$37,000 or less</B>.</li>
          <li>You did <B>not hold a temporary resident visa</B> at any time in the year. New Zealand citizens are eligible.</li>
          <li>At least <B>10% of your total income</B> comes from employment or a business.</li>
        </ul>
        <p>
          Adjusted taxable income is wider than taxable income. The <Ext href={ATO_ATI}>ATO</Ext> adds reportable employer
          super contributions (salary sacrifice), deductible personal super contributions, reportable fringe benefits, net
          investment and rental losses, target foreign income and some tax-free government payments, and takes off child
          support you pay. For most employees with no investments it is simply taxable income plus any salary sacrifice.
          See <In href="/guides/taxable-income-vs-adjusted-taxable-income">how it differs from taxable income, repayment income and surcharge income</In>.
        </p>
      </GuideSection>

      <GuideSection title="How much you get, by salary">
        <SimpleTable
          head={['Salary (no other income)', 'Super guarantee at 12%', 'LISTO 2026-27', 'LISTO 2027-28']}
          rows={[
            ['$15,000', '$1,800', '$270', '$270'],
            ['$20,000', '$2,400', '$360', '$360'],
            ['$25,000', '$3,000', '$450', '$450'],
            ['$30,000', '$3,600', '$500', '$540'],
            ['$35,000', '$4,200', '$500', '$630'],
            ['$37,000', '$4,440', '$500', '$666'],
            ['$40,000', '$4,800', '$0', '$720'],
            ['$45,000', '$5,400', '$0', '$810'],
            ['$45,001', '$5,400', '$0', '$0'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Australian resident with no temporary visa, salary equals adjusted taxable income, only the 12% super guarantee,
          no salary sacrifice. The 2027-28 column uses the same salaries for comparison. Worked out with our LISTO function.
        </p>
        <p>
          In 2026-27 the $500 cap is reached once contributions pass about $3,333, which is a salary of about $27,800 at
          12%. From 2027-28 the higher $810 cap is designed to match the super guarantee on $45,000, so almost everyone under
          the new limit gets the full 15% back.
        </p>
      </GuideSection>

      <GuideSection title="The cliff at the threshold">
        <p>
          LISTO does not phase out. At $37,000 of adjusted taxable income you get up to $500; at <B>$37,001 you get
          nothing</B>. From 2027-28 the same cliff moves to $45,000, where the payment drops from $810 to nil.
        </p>
        <p>
          Deductions lower your taxable income, and so your adjusted taxable income. Salary sacrifice does not, because it
          is added back.
        </p>
        <Callout>
          <B>Example.</B> Sam earns $37,800 in 2026-27 and claims the{' '}
          <In href="/guides/instant-1000-work-deduction">$1,000 instant work deduction</In>. His taxable income falls to
          $36,800, which cuts his income tax and Medicare levy by $185 (from $3,011 to $2,826 with our calculator), and his
          adjusted taxable income is now under $37,000. So the ATO also pays <B>$500</B> of LISTO into his super (15% of
          $4,536 of super guarantee, capped). Without the deduction he would get no LISTO at all.
        </Callout>
        <p className="text-xs text-slate-400">
          Resident, full year, no HELP debt, private hospital cover, no other income, eligible for the standard deduction.
          Claim only deductions you are entitled to: the point of the example is how the threshold works, not a strategy.
        </p>
      </GuideSection>

      <GuideSection title="What changes on 1 July 2027">
        <p>
          The <Ext href={ATO_LISTO_LAW}>ATO</Ext> says the change &ldquo;is now law&rdquo;. From the 2027-28 income year the
          income limit rises from $37,000 to <B>$45,000</B> and the maximum from $500 to <B>$810</B>. According to the{' '}
          <Ext href={APH_BD}>Parliamentary Library</Ext>, the limit is now linked to the top of the lowest tax bracket after
          the tax-free threshold, and the maximum to a formula using that limit, the super guarantee rate and the 15%
          contributions tax, so both should move with those settings in future.
        </p>
        <p>
          It starts on the same day as the 14% tax rate and the new $250 offset for workers. Our guide on the{' '}
          <In href="/guides/working-australians-tax-offset">Working Australians tax offset</In> covers those two. A worker on
          $40,000 who gets nothing from LISTO in 2026-27 will get about $720 from 2027-28.
        </p>
      </GuideSection>

      <GuideSection title="Who misses out">
        <p>
          <B>Working holiday makers</B> and anyone else who held a temporary visa during the year are not eligible, whatever
          their income. Their super can still be claimed when they leave: see{' '}
          <In href="/guides/departing-australia-super-dasp">claiming your super back (DASP)</In>.
        </p>
        <p>
          Also left out: people whose adjusted taxable income is over the limit because of salary sacrifice, fringe benefits
          or investment losses, and people with less than 10% of their income from work or business, such as someone living
          mostly on investment income.
        </p>
      </GuideSection>

      <GuideSection title="How and when it is paid">
        <p>
          You do not apply. After 30 June the ATO checks your eligibility from your tax return, or from the information it
          holds if you do not need to lodge, and pays the offset to your super fund. Your fund must have your <B>tax file
          number</B>, or it cannot accept the payment. If you have more than one fund, check that each has your TFN and
          consider whether you need more than one account.
        </p>
        <p className="text-xs text-slate-400">These are general points, not advice for your situation.</p>
      </GuideSection>
    </GuideArticle>
  );
}
