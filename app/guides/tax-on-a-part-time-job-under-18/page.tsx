import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/tax-on-a-part-time-job-under-18';
const TITLE = 'Tax on a Part-Time Job Under 18 in Australia (2026-27)';
const DESC =
  'Under 18 with a casual or summer job? Wages are taxed at adult rates, so a resident pays no income tax up to $22,866 in 2026-27. Withholding, refunds, super.';

const ATO_MINORS =
  'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/income-you-must-declare/your-income-if-you-are-under-18-years-old';
const ATO_MINOR_RATES = 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-if-you-re-under-18-years-old';
const ATO_RATES = 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents';
const ATO_LITO =
  'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/tax-offsets/low-income-tax-offset';
const ATO_SUPER =
  'https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/super-from-your-employer';
const ATO_NLA =
  'https://www.ato.gov.au/individuals-and-families/your-tax-return/how-to-lodge-your-tax-return/lodge-a-non-lodgment-advice';
const ATO_TFN = 'https://www.ato.gov.au/individuals-and-families/tax-file-number/apply-for-a-tfn/australian-residents-tfn-application';
const ATO_TFN_EMPLOYER =
  'https://www.ato.gov.au/businesses-and-organisations/hiring-and-paying-your-workers/payg-withholding/payments-you-need-to-withhold-from/payments-to-employees/tax-file-number-and-withholding-declarations';
const ATO_LI_2026_18 = 'https://www.ato.gov.au/law/view/pdf/ldt/li2026-018.pdf';
const FWO_MIN_WAGES = 'https://www.fairwork.gov.au/pay-and-wages/minimum-wages';
const APH_YOUNG_WORKERS = 'https://www.aph.gov.au/Parliamentary_Business/Committees/Senate/Economics/SuperAmendFairWork2026';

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
      title="Tax on a part-time job when you are under 18"
      headline={TITLE}
      description={DESC}
      badge="Guide · Your pay"
      subtitle="A casual job after school or a summer job over the holidays: how much tax comes out of your pay, why you usually get it all back, and when you get super."
      updated="December 2026"
      quick="Wages from a job are taxed at the normal adult rates even if you are under 18. The higher rates for minors only apply to unearned income such as interest or trust distributions. An Australian resident with only job income pays no income tax on up to $22,866 in 2026-27, thanks to the $18,200 tax-free threshold and the $700 low income tax offset. Any tax your employer withholds below that comes back when you lodge a tax return. Employers only have to pay super for under-18s in a week when they work more than 30 hours."
      calculator={
        <>
          Enter your expected yearly wages in the <In href="/">income tax calculator</In> to see the tax for the year.
        </>
      }
      keyFacts={[
        'The ATO treats wages as excepted income: a minor pays the same rates as an adult on them.',
        'Residents pay no income tax on job income up to $22,866 in 2026-27 ($18,200 threshold plus the $700 low income tax offset).',
        'Claim the tax-free threshold with one employer only. On $350 a week or less, nothing is withheld if you claim it.',
        'Tax withheld from your pay is refunded when you lodge if your income is below the point where tax starts.',
        'Super guarantee is only due for a week in which a worker under 18 works more than 30 hours.',
        'A TFN is free at any age. Online applications with myID need you to be at least 15.',
      ]}
      source={{
        href: ATO_MINORS,
        label: 'ATO, Your income if you are under 18 years old (last updated 8 June 2026)',
      }}
      faqs={[
        {
          q: 'Do you pay tax on a part-time job if you are under 18 in Australia?',
          a: 'Only if you earn enough. Wages are taxed at adult rates, so an Australian resident with only job income pays no income tax on up to $22,866 in 2026-27 and no Medicare levy up to the low-income threshold ($28,011 in 2025-26, the latest the ATO has published). Your employer may still withhold some tax from each pay; it is refunded when you lodge.',
        },
        {
          q: 'Is the tax-free threshold different for teenagers?',
          a: 'No. The ATO says that if you only earn excepted income, such as wages, and you are an Australian resident, the first $18,200 is tax free, the same as for adults. The special minors rates, which tax most unearned income above $416 heavily (2025-26 figures), do not apply to wages.',
        },
        {
          q: 'Should I tick the tax-free threshold on my TFN declaration?',
          a: 'Yes for your main job, if you are an Australian resident. On weekly pay of $350 or less nothing is then withheld. If you have a second job, claim it there as well only if your total income from all jobs will be $18,200 or less; otherwise you may owe tax at the end of the year.',
        },
        {
          q: 'Do I need to lodge a tax return if I am under 18?',
          a: 'If tax was withheld from your pay, lodge a return to get it back. If you earned less than $18,200 and no tax was withheld, the ATO says you usually do not need to lodge and can send a non-lodgment advice instead.',
        },
        {
          q: 'Do under-18s get super from their employer?',
          a: 'Only for a week in which they work more than 30 hours. Then the employer pays 12% of that week’s qualifying earnings into super. A bill to remove the 30-hour test is before the Senate but it is not law.',
        },
        {
          q: 'How do I get a tax file number as a teenager?',
          a: 'It is free at any age. From 15 you can apply online with a myID at Strong identity strength. Otherwise fill in the online form and finish at a participating Australia Post outlet within 30 days, or use the paper form. The ATO says to allow 28 days.',
        },
      ]}
      related={[
        { href: '/weekly-tax-table', label: 'Weekly tax table 2026-27' },
        { href: '/guides/tax-on-a-second-job', label: 'Tax on a second job' },
        { href: '/guides/minimum-wage-after-tax', label: 'Minimum wage after tax' },
        { href: '/guides/tax-return-deadline-and-refunds', label: 'Tax return deadline and refunds' },
        { href: '/guides/payday-super', label: 'Payday Super: what changes for you' },
        { href: '/', label: 'Income tax calculator' },
      ]}
      disclaimer={
        <p>
          This guide is general information about the 2026-27 income year for Australian residents. Sources, checked 22
          December 2026: ATO <Ext href={ATO_MINORS}>your income if you are under 18</Ext> (updated 8 June 2026),{' '}
          <Ext href={ATO_MINOR_RATES}>tax rates if you are under 18</Ext> (2025-26 rates, updated 1 June 2026),{' '}
          <Ext href={ATO_RATES}>resident tax rates</Ext> (updated 13 August 2026),{' '}
          <Ext href={ATO_LITO}>low income tax offset</Ext> (updated 1 December 2026),{' '}
          <Ext href={ATO_SUPER}>super from your employer</Ext> (updated 1 July 2026),{' '}
          <Ext href={ATO_NLA}>non-lodgment advice</Ext> (updated 31 August 2026),{' '}
          <Ext href={ATO_TFN}>TFN applications for residents</Ext> (updated 22 June 2026),{' '}
          <Ext href={ATO_TFN_EMPLOYER}>TFN declarations for employers</Ext> (updated 11 June 2025) and the withholding schedules
          in <Ext href={ATO_LI_2026_18}>LI 2026/18</Ext> (from 1 July 2026). Withholding and tax figures come from our
          calculator, as described in our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a>. It is not tax advice. See our{' '}
          <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <GuideSection title="Wages are taxed at adult rates">
        <p>
          For tax, you are a minor if you are under 18 on 30 June of the income year. Minors have special, much higher
          rates, but only on income that is not <B>excepted income</B>. The ATO names part-time employment income as
          excepted income, so the wages from your job are taxed at the same rates as anyone else&rsquo;s.
        </p>
        <p>
          The heavy rates hit unearned income instead: for 2025-26 a resident minor pays nothing on the first $416, then
          66% of the excess, and once it passes $1,307 the whole amount is taxed at 45%. That matters for a large bank
          interest balance or a family trust distribution, not for a pay packet. The ATO has not yet published the
          2026-27 version of that table.
        </p>
        <p>
          If you work full time and plan to keep working rather than study full time, the ATO may treat you as an{' '}
          <B>excepted person</B>, and then all your income is taxed at adult rates.
        </p>
      </GuideSection>

      <GuideSection title="How much you can earn before paying tax (2026-27)">
        <p>
          A resident gets the <B>$18,200 tax-free threshold</B>. Income above it is taxed at 15% up to $45,000. On top of
          that, the <B>low income tax offset</B> takes up to $700 off the tax bill, in full while taxable income is
          $37,500 or less. Together they mean a resident pays no income tax until about <B>$22,866</B>.
        </p>
        <SimpleTable
          head={['Job income for the year', 'Income tax after LITO', 'Medicare levy', 'Total']}
          rows={[
            ['$6,000', '$0', '$0', '$0'],
            ['$12,000', '$0', '$0', '$0'],
            ['$18,200', '$0', '$0', '$0'],
            ['$22,866', '$0', '$0', '$0'],
            ['$25,000', '$320', '$0', '$320'],
            ['$30,000', '$1,070', '$199', '$1,269'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Australian resident for the whole year, wages only, no deductions, no HELP debt. Worked out with our calculator
          (lib/tax.ts) using the 2026-27 rates and offset. The Medicare levy uses the 2025-26 low-income thresholds
          ($28,011 to $35,013), the latest the ATO has published, as an estimate for 2026-27.
        </p>
      </GuideSection>

      <GuideSection title="What comes out of each pay">
        <p>
          Your employer withholds tax from each pay using the ATO tables, based on the TFN declaration you fill in when
          you start. The key question on that form is whether you <B>claim the tax-free threshold</B>. For your main job,
          as a resident, the answer is normally yes.
        </p>
        <SimpleTable
          head={['Weekly pay', 'Withheld, threshold claimed', 'Withheld, threshold not claimed']}
          rows={[
            ['$150', '$0', '$22'],
            ['$250', '$0', '$41'],
            ['$350', '$0', '$62'],
            ['$400', '$6', '$72'],
            ['$500', '$21', '$90'],
            ['$700', '$65', '$152'],
            ['$900', '$106', '$217'],
          ]}
        />
        <p className="text-xs text-slate-400">
          2026-27 weekly withholding (Schedule 1, scales 2 and 1, Medicare levy included), worked out with the ATO
          formulas in our <In href="/weekly-tax-table">weekly tax table</In>. No HELP debt.
        </p>
        <p>
          The tables assume you earn the same amount every week of the year. A summer job breaks that assumption: you
          earn a lot for a few weeks and little the rest of the year, so the tax withheld in the busy weeks is usually
          more than you will owe.
        </p>
      </GuideSection>

      <GuideSection title="Example: a summer job and the refund">
        <p>
          Mia is 16, an Australian resident and has claimed the tax-free threshold. She works <B>8 weeks</B> over the
          summer holidays at <B>$900 a week</B>, then keeps a weekend shift worth <B>$150 a week</B> for the other 44 weeks.
        </p>
        <SimpleTable
          head={['', 'Amount']}
          rows={[
            ['Income for the year (8 × $900 + 44 × $150)', '$13,800'],
            ['Tax withheld (8 × $106; nothing on $150 weeks)', '$848'],
            ['Tax she owes for the year', '$0'],
            ['Refund when she lodges', '$848'],
          ]}
        />
        <p>
          Her income is under $18,200, so she owes nothing, but she only gets the $848 back if she{' '}
          <B>lodges a tax return</B> after 30 June. If the same weekly pay had run all year ($900 × 52 = $46,800), the
          withholding would have been much closer to her real tax.
        </p>
        <Callout>
          Earning $500 a week all year ($26,000) is different. About $1,092 is withheld and the tax for the year is
          $470, so the refund is about $622. Above $22,866 a teenager pays real tax, like any adult.
        </Callout>
      </GuideSection>

      <GuideSection title="Two jobs at once">
        <p>
          Claim the tax-free threshold with <B>one</B> employer only, normally the one that pays more. The exception is
          when your total from all jobs will be $18,200 or less: then you can claim it with every payer. Otherwise each
          job withholds as if you had the whole $18,200 to yourself, and you can owe tax at the end of the year.
        </p>
        <p>
          Example: $300 a week from a café and $250 a week from a supermarket is $28,600 a year. With the threshold
          claimed at both, nothing is withheld, but the tax and Medicare levy for the year come to about <B>$919</B>,
          a bill at tax time. With the threshold claimed only at the café, about $2,132 is withheld and the refund is
          about $1,213. More detail in <In href="/guides/tax-on-a-second-job">tax on a second job</In>.
        </p>
      </GuideSection>

      <GuideSection title="Super if you are under 18">
        <p>
          The ATO says that if you are under 18 you are only eligible for the super guarantee if you{' '}
          <B>work more than 30 hours in a week</B>. The test is week by week. A casual on 20 hours a week gets no
          employer super; in a summer week of 32 hours the employer must pay 12% of that week&rsquo;s qualifying
          earnings, which is <B>$76.80</B> on 32 hours at $20 an hour ($640).
        </p>
        <p>
          Since 1 July 2026 that super has to reach your fund within 7 business days of payday. See{' '}
          <In href="/guides/payday-super">Payday Super</In> and check due dates with the{' '}
          <In href="/payday-super-calculator">Payday Super calculator</In>.
        </p>
        <p>
          A bill to remove the 30-hour test for under-18s, the{' '}
          <Ext href={APH_YOUNG_WORKERS}>Superannuation Legislation Amendment (Fair Super for Young Workers) Bill 2026</Ext>,
          is before the Senate. The Senate Economics Legislation Committee presented its report on 26 November 2026. It is{' '}
          <B>proposed, not law</B>, so the 30-hour rule still applies.
        </p>
      </GuideSection>

      <GuideSection title="TFN, pay rates and lodging your return">
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <B>Tax file number.</B> Free at any age. From 15 you can apply online with a myID at Strong identity strength;
            otherwise use the online form and finish at a participating Australia Post outlet within 30 days, or post the
            paper form. Allow 28 days. If you have not given your employer a TFN declaration while you are under 18,{' '}
            <Ext href={ATO_TFN_EMPLOYER}>nothing is withheld</Ext> on pay of up to $350 a week ($700 a fortnight or $1,517 a
            month). Above that, with no TFN and no application under way, the employer must withhold at the top rate.
          </li>
          <li>
            <B>Junior pay rates.</B> Many awards pay a percentage of the adult rate under 21. Check yours with the{' '}
            <Ext href={FWO_MIN_WAGES}>Fair Work Ombudsman</Ext>; our{' '}
            <In href="/guides/minimum-wage-after-tax">minimum wage after tax</In> guide covers the adult rate.
          </li>
          <li>
            <B>Lodging.</B> If tax was withheld, lodge a return from 1 July to get it back; the usual deadline is 31
            October. If you earned under $18,200 and nothing was withheld, the ATO says you can lodge a{' '}
            <Ext href={ATO_NLA}>non-lodgment advice</Ext> instead. See{' '}
            <In href="/guides/tax-return-deadline-and-refunds">tax return deadline and refunds</In>.
          </li>
          <li>
            <B>Your own estimate.</B> Enter your expected yearly wages in the <In href="/">income tax calculator</In>.
          </li>
        </ul>
      </GuideSection>
    </GuideArticle>
  );
}
