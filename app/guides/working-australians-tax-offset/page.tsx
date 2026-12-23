import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/working-australians-tax-offset';
const TITLE = 'Working Australians Tax Offset and the 14% Rate (2027-28)';
const DESC =
  'From 1 July 2027 the 15% rate falls to 14% and a new $250 Working Australians tax offset starts. Both are law. Who gets them and how much you save, by income.';

const ATO_WATO =
  'https://www.ato.gov.au/about-ato/new-legislation/in-detail/individuals/working-australians-tax-offset';
const ATO_CUTS =
  'https://www.ato.gov.au/about-ato/new-legislation/in-detail/individuals/personal-income-tax-new-tax-cuts-for-every-australian-taxpayer';
const ATO_RATES = 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents';
const ATO_PROPERTY =
  'https://www.ato.gov.au/about-ato/new-legislation/in-detail/individuals/tax-reform-boosting-home-ownership-reforming-negative-gearing-and-capital-gains-tax';
const BUDGET_EXPLAINER = 'https://budget.gov.au/content/factsheets/download/tax-explainers-new-tax-cuts-workers.pdf';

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
      title="The Working Australians tax offset and the 14% rate"
      headline={TITLE}
      description={DESC}
      badge="Guide · The basics"
      subtitle="Two tax cuts for workers start on 1 July 2027 and both are already law. Here is what each one does, who misses out and how much less tax you pay in 2027-28 than in 2026-27."
      updated="December 2026"
      quick="From 1 July 2027 the rate on income between $18,201 and $45,000 falls from 15% to 14%, which saves up to $268 a year. On top of that, Australian residents with work income get the new Working Australians tax offset (WATO) of up to $250. Together, a resident earning $50,000 or more from work pays $518 less income tax in 2027-28 than in 2026-27. Both measures are law, and the offset comes through your tax return, not your payslip."
      keyFacts={[
        'Resident rate on $18,201 to $45,000: 16% in 2025-26, 15% in 2026-27 and 14% from 1 July 2027. The 30%, 37% and 45% rates do not change.',
        'The Working Australians tax offset (WATO) is worth up to $250 a year from the 2027-28 income year.',
        'WATO is for Australian residents for tax purposes whose net labour income is above the tax-free threshold.',
        'It is non-refundable: it can cut your tax to nil but is never paid out, carried forward or transferred.',
        'With both cuts, a worker earning $50,000 or more pays $518 less income tax in 2027-28 than in 2026-27.',
      ]}
      source={{ href: ATO_WATO, label: 'ATO, Working Australians tax offset (published 23 July 2026)' }}
      faqs={[
        {
          q: 'What is the Working Australians tax offset?',
          a: 'A permanent tax offset of up to $250 a year for Australian residents with income from work, starting in the 2027-28 income year (from 1 July 2027). It was announced in the 2026-27 Budget and the ATO says it is now law. You get it when you lodge your tax return for 2027-28.',
        },
        {
          q: 'Do I need to apply for the WATO?',
          a: 'The ATO has not published claiming instructions yet. The Budget explainer says the offset applies automatically after you lodge your tax return, so you should not need a separate application. You do need to lodge a return to receive it.',
        },
        {
          q: 'How much will I save from the 2027 tax cuts?',
          a: 'For a resident whose only income is from work: $518 a year at $50,000 or more, $468 at $40,000, $368 at $30,000 and $318 at $25,000, compared with 2026-27. Below about $23,200 you already pay no income tax in 2026-27, so there is nothing left to cut.',
        },
        {
          q: 'Do working holiday makers get the WATO?',
          a: 'Only if they are Australian residents for tax purposes, which most working holiday makers are not. The ATO page limits the offset to residents. Working holiday makers are taxed under a separate schedule, and the ATO has not yet published its 2027-28 working holiday maker rates.',
        },
        {
          q: 'Will my take-home pay go up on 1 July 2027?',
          a: 'The 14% rate should flow into the ATO withholding tables for 2027-28, as earlier rate cuts did, so most people will see a small rise in each pay. The $250 offset is different: it is worked out on your tax return, so it shows up as a bigger refund or a smaller bill when you lodge.',
        },
        {
          q: 'Does the WATO apply to investment income?',
          a: 'No. The ATO says it is based on net labour income, meaning labour amounts less labour deductions. The Budget explainer says sole traders can get it too. Interest, dividends, rent and capital gains do not count towards it.',
        },
      ]}
      related={[
        { href: '/', label: 'Income tax calculator (2026-27)' },
        { href: '/tax-cuts-calculator', label: 'Tax cuts calculator (2026-27 vs 2027-28)' },
        { href: '/tax-brackets', label: 'Tax brackets 2026-27' },
        { href: '/guides/how-australian-income-tax-works', label: 'How Australian income tax works' },
        { href: '/guides/instant-1000-work-deduction', label: 'The $1,000 instant work deduction' },
        { href: '/guides/marginal-vs-effective-tax-rate', label: 'Marginal vs effective tax rate' },
        { href: '/guides/working-holiday-tax-residency', label: 'Are working holiday makers tax residents?' },
      ]}
      disclaimer={
        <p>
          This guide is general information. Sources: ATO,{' '}
          <Ext href={ATO_WATO}>Working Australians tax offset</Ext> (published 23 July 2026);{' '}
          <Ext href={ATO_CUTS}>Personal income tax: new tax cuts for every Australian taxpayer</Ext> (updated 13 May 2026);{' '}
          <Ext href={ATO_RATES}>Tax rates: Australian residents</Ext> (updated 13 August 2026);{' '}
          <Ext href={ATO_PROPERTY}>Tax reform: negative gearing and capital gains tax</Ext> (updated 4 December 2026); and
          the Budget 2026-27 explainer <Ext href={BUDGET_EXPLAINER}>New tax cuts for Australian workers</Ext>. All checked
          7 December 2026. The 2026-27 figures come from our calculator, as described in our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a>; the 2027-28 figures apply the
          14% rate and the $250 offset to the same calculation. It is not tax advice. See our{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <Callout>
        <B>Tax cuts calculator.</B> Enter your salary to see what the 14% rate and the $250 offset save you.{' '}
        <In href="/tax-cuts-calculator">Compare your tax in 2025-26, 2026-27 and 2027-28</In>.
      </Callout>

      <GuideSection title="Two cuts, one date: 1 July 2027">
        <p>
          Two separate measures start in the same income year. The first is the last step of the legislated cuts to the
          lowest tax rate. The second is a new offset announced in the May 2026 Budget. The ATO lists both as law.
        </p>
        <SimpleTable
          head={['Measure', 'What changes', 'Who gets it', 'How you get it']}
          rows={[
            ['14% rate', '15% → 14% on taxable income from $18,201 to $45,000', 'Australian residents', 'Lower withholding through the year'],
            ['WATO', 'New offset of up to $250 a year', 'Residents with net labour income above $18,200', 'When you lodge your 2027-28 tax return'],
          ]}
        />
        <p>
          Nothing else in the resident scale moves. The tax-free threshold stays at $18,200, and the 30%, 37% and 45%
          rates keep their current thresholds of $45,000, $135,000 and $190,000.
        </p>
      </GuideSection>

      <GuideSection title="The lowest rate, from 16% to 14%">
        <p>
          The rate on the slice of income between $18,201 and $45,000 has been cut in two steps. Each point is worth 1% of
          the $26,800 band, so up to <B>$268 a year</B>.
        </p>
        <SimpleTable
          head={['Income year', 'Rate on $18,201 to $45,000', 'Tax on the first $45,000']}
          rows={[
            ['2025-26', '16%', '$4,288'],
            ['2026-27', '15%', '$4,020'],
            ['2027-28', '14%', '$3,752'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Resident rates before offsets and the Medicare levy. 2025-26 and 2026-27 from the{' '}
          <Ext href={ATO_RATES}>ATO resident tax rates</Ext>; 2027-28 applies 14% to the same band, as set out on the{' '}
          <Ext href={ATO_CUTS}>ATO new tax cuts page</Ext>.
        </p>
        <p>
          Anyone with a taxable income of $45,000 or more gets the full $268. Below that the saving is 1% of the income
          above $18,200: about $118 at $30,000, for example.
        </p>
      </GuideSection>

      <GuideSection title="How the $250 offset works">
        <p>
          The <Ext href={ATO_WATO}>ATO&rsquo;s page</Ext> sets out the rules in a few lines:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>Who:</B> individuals who are Australian residents for tax purposes in the income year and whose{' '}
            <B>net labour income</B> (labour amounts less labour deductions) is above the tax-free threshold.
          </li>
          <li>
            <B>How much:</B> up to $250. You get the full amount if the income tax payable on your net labour income is
            above $250.
          </li>
          <li>
            <B>Non-refundable:</B> it can reduce your tax to nil, but any unused part is not refunded, carried forward or
            transferred to anyone else.
          </li>
          <li>
            <B>When:</B> from the 2027-28 income year, so the first claim is in the tax return you lodge from July 2028.
          </li>
        </ul>
        <p>
          The Budget explainer adds that the offset applies automatically once you lodge, that sole traders can get it,
          and that 97% of eligible workers are expected to receive the full $250. Because it is an offset, $250 is $250
          whatever your marginal rate, unlike a deduction, which is worth more to higher earners.
        </p>
        <Callout>
          Together with the low income tax offset (LITO, up to $700), the new offset raises the point where a resident
          starts paying income tax. The Budget explainer puts it at <B>$19,985</B> without LITO and <B>$24,985</B> for
          people who get the full LITO. Our own calculation with the 14% rate gives the same figures.
        </Callout>
      </GuideSection>

      <GuideSection title="How much less tax in 2027-28, by income">
        <SimpleTable
          head={['Income from work', 'Income tax 2026-27', 'Income tax 2027-28', 'You save']}
          rows={[
            ['$22,000', '$0', '$0', '$0'],
            ['$25,000', '$320', '$2', '$318'],
            ['$30,000', '$1,070', '$702', '$368'],
            ['$40,000', '$2,695', '$2,227', '$468'],
            ['$50,000', '$5,270', '$4,752', '$518'],
            ['$70,000', '$11,520', '$11,002', '$518'],
            ['$90,000', '$17,520', '$17,002', '$518'],
            ['$120,000', '$26,520', '$26,002', '$518'],
            ['$150,000', '$36,570', '$36,052', '$518'],
            ['$200,000', '$55,870', '$55,352', '$518'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Australian resident for the full year, income only from salary or wages, no deductions. Income tax after the
          low income tax offset and, for 2027-28, the WATO. The Medicare levy (2%), HELP repayments and the Medicare levy
          surcharge are left out because these measures do not change them. 2026-27 figures from our calculator
          (lib/tax.ts); 2027-28 applies 14% on $18,201 to $45,000 and the $250 offset, limited to the tax left after LITO.
        </p>
        <p>
          The differences match the Budget explainer&rsquo;s own cameos: $368 more saved at $30,000 and $518 at $50,000 to
          $200,000 between 2026-27 and 2027-28. At $25,000 the saving is lower because the offsets have already wiped out
          most of the tax: you cannot save more tax than you pay.
        </p>
        <p>
          To see your 2026-27 take-home pay, use the <In href="/">income tax calculator</In>. For 2027-28,
          use the <In href="/tax-cuts-calculator">tax cuts calculator</In>, which also counts the $1,000 deduction.
        </p>
      </GuideSection>

      <GuideSection title="Worked example: $70,000 a year">
        <SimpleTable
          head={['Step', '2026-27', '2027-28']}
          rows={[
            ['Tax on the first $45,000', '$4,020', '$3,752'],
            ['Tax on $45,001 to $70,000 at 30%', '$7,500', '$7,500'],
            ['Low income tax offset', '$0', '$0'],
            ['Working Australians tax offset', 'n/a', '−$250'],
            ['Income tax', '$11,520', '$11,002'],
          ]}
        />
        <p>
          At $70,000 the low income tax offset has already phased out (it reaches nil at $66,667), so the saving is the
          $268 rate cut plus the $250 offset: <B>$518</B>, or about $10 a week. The 2% Medicare levy of $1,400 is the
          same in both years.
        </p>
        <p>
          If you also use the <In href="/guides/instant-1000-work-deduction">$1,000 instant work deduction</In>, it lowers
          your taxable income in both years, so it does not change the $518 difference. For a person on $70,000 it is
          worth about $300 in income tax on its own.
        </p>
      </GuideSection>

      <GuideSection title="Who misses out">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>Most working holiday makers.</B> The WATO is for Australian residents for tax purposes, and most 417 and
            462 visa holders are not residents. See{' '}
            <In href="/guides/working-holiday-tax-residency">are working holiday makers tax residents?</In> The 14% cut is
            a change to the resident scale; working holiday makers are taxed under a separate schedule (15% on the first
            $45,000 in 2026-27), and the ATO has not published 2027-28 working holiday maker rates yet.
          </li>
          <li>
            <B>Foreign residents.</B> They pay no tax-free rate and are not eligible for the offset.
          </li>
          <li>
            <B>People with no work income.</B> Retirees living on super, investment or rental income are not eligible,
            because the offset is based on net labour income.
          </li>
          <li>
            <B>Low earners who already pay no tax.</B> The offset is non-refundable, so nobody gets a $250 payment.
          </li>
        </ul>
        <p>
          Low earners do gain from another change on the same day: the{' '}
          <In href="/guides/low-income-super-tax-offset">low income super tax offset</In> rises to up to $810 a year, paid
          into super, for adjusted taxable income up to $45,000.
        </p>
      </GuideSection>

      <GuideSection title="Also now law from 1 July 2027: property and capital gains">
        <p>
          The Budget changes to negative gearing and capital gains tax are also law: the Treasury Laws Amendment (Tax
          Reform No. 3) Act 2026, the latest bill in the package, received Royal Assent on 2 December 2026. The{' '}
          <Ext href={ATO_PROPERTY}>ATO&rsquo;s summary</Ext> (updated 4 December 2026) says:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            From 1 July 2027, <B>negative gearing</B> on residential property is limited to new builds. Properties held
            before 7:30pm AEST on 12 May 2026 are not affected.
          </li>
          <li>
            From 1 July 2027, the <B>50% capital gains tax discount</B> for individuals, trusts and partnerships is replaced
            by cost base indexation and a 30% minimum tax on capital gains. It applies only to gains that accrue after 1
            July 2027.
          </li>
        </ul>
        <p>
          These changes matter if you own or plan to buy an investment property or shares. They do not change the tax on
          a salary, and our calculator covers salary and wages only. Check the ATO page, or a registered tax agent, for
          how they apply to you.
        </p>
      </GuideSection>
    </GuideArticle>
  );
}
