import type { Metadata } from 'next';
import GuideArticle, { B, Callout, Ext, GuideSection, In, SimpleTable } from '@/components/GuideArticle';

const PATH = '/guides/tax-on-redundancy-pay';
const TITLE = 'Tax on Redundancy Pay in Australia: Tax-Free Limit (2026-27)';
const DESC =
  'A genuine redundancy payment is tax-free up to $13,598 plus $6,801 per year of service in 2026-27. The rest is taxed at 32% or 17%. Limits by year and examples.';

const ATO_S11 = 'https://www.ato.gov.au/tax-rates-and-codes/payg-withholding-schedule-11-tax-table-for-employment-termination-payments';
const ATO_KEY =
  'https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/employment-termination-payments';
const ATO_GR =
  'https://www.ato.gov.au/businesses-and-organisations/hiring-and-paying-your-workers/engaging-a-worker/when-a-worker-leaves-your-business/taxation-of-termination-payments/redundancy-and-early-retirement';
const ATO_ETP_TAXED =
  'https://www.ato.gov.au/individuals-and-families/jobs-and-employment-types/working-as-an-employee/leaving-your-job/how-etp-components-are-taxed';
const ATO_LEAVING = 'https://www.ato.gov.au/api/public/content/0-cf313bca-075b-488d-add7-de18930c23c7';
const ATO_S15 = 'https://www.ato.gov.au/tax-rates-and-codes/schedule-15-tax-table-for-working-holiday-makers';
const FWO_RED = 'https://www.fairwork.gov.au/ending-employment/redundancy/redundancy-pay';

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
      title="Tax on redundancy pay"
      headline={TITLE}
      description={DESC}
      badge="Guide · Your pay"
      subtitle="If your job is made redundant, part of your payout can be tax-free. Here is how the 2026-27 tax-free limit works, how the rest is taxed, and why the same payment can cost far more tax when the redundancy is not genuine."
      updated="December 2026"
      quick="A genuine redundancy payment is tax-free up to a limit: in 2026-27 that is $13,598 plus $6,801 for each complete year of service. Anything above the limit is an employment termination payment (ETP), taxed at 32% if you are under your preservation age (60 for most people) or 17% if you are 60 or over, up to the $270,000 ETP cap. Unused annual and long service leave are not part of the redundancy payment and are taxed separately."
      calculator={
        <>
          For the tax on your normal salary this year, use the <In href="/">income tax calculator</In>; the redundancy payment has its own rates.
        </>
      }
      keyFacts={[
        'Tax-free limit for 2026-27: $13,598 plus $6,801 for each complete year of service (it was $13,100 plus $6,552 in 2025-26).',
        'The part above the limit is an ETP: 32% under preservation age, 17% at or over it, up to the 2026-27 ETP cap of $270,000; 47% above the cap.',
        'Those rates include the 2% Medicare levy. No tax is withheld from the tax-free part.',
        'A redundancy is only genuine if you are dismissed because your job no longer exists and you are under age pension age (67 for anyone born from 1 January 1957).',
        'If it is not genuine, the whole payment is an ETP and the cap can be as low as $180,000 minus your other taxable income for the year.',
      ]}
      source={{ href: ATO_S11, label: 'ATO, Schedule 11: tax table for employment termination payments (for payments from 1 July 2026, updated 17 June 2026)' }}
      faqs={[
        {
          q: 'How much of my redundancy pay is tax-free in 2026-27?',
          a: 'For a genuine redundancy, $13,598 plus $6,801 for each complete year of service with the employer. With 5 complete years that is $47,603; with 10 years, $81,608. Payments up to that amount are tax-free and nothing is withheld from them.',
        },
        {
          q: 'What tax rate applies to redundancy pay above the tax-free limit?',
          a: 'The excess is an employment termination payment. The ATO taxes it at 32% if you are under your preservation age and 17% if you have reached it, both including the Medicare levy, up to the ETP cap of $270,000 in 2026-27. Any amount over the cap is taxed at 47%.',
        },
        {
          q: 'Is payment in lieu of notice part of the tax-free amount?',
          a: 'In a genuine redundancy, yes. The ATO lists payment in lieu of notice, severance pay of a number of weeks for each year of service and a gratuity or golden handshake as parts of a genuine redundancy payment. Wages owed, unused annual leave, long service leave and payments in lieu of super are not.',
        },
        {
          q: 'How is unused annual leave taxed after a redundancy?',
          a: 'Separately from the redundancy payment. In a genuine redundancy the ATO sets withholding on unused annual leave and leave loading at 32%, and the amount is reported as lump sum A. It does not use up your tax-free limit.',
        },
        {
          q: 'What if I take voluntary redundancy?',
          a: 'Volunteering does not by itself stop a redundancy being genuine. The ATO says an employer can call for expressions of interest before choosing who to dismiss. What matters is that the employer decided the job no longer exists and ended your employment. A resignation you were pushed into, for example by being offered a lower-paid role, is generally not genuine.',
        },
        {
          q: 'Do working holiday makers get the tax-free amount?',
          a: 'ATO Schedule 15 says employers withhold from the taxable component of a termination payment to a working holiday maker and do not withhold from the tax-free component. Few working holiday makers qualify in practice, because Fair Work redundancy pay needs at least one year of continuous service and an employer with 15 or more employees.',
        },
      ]}
      related={[
        { href: '/guides/tax-on-unused-annual-leave', label: 'Tax on unused annual leave' },
        { href: '/', label: 'Income tax calculator' },
        { href: '/guides/tax-on-a-bonus', label: 'Tax on a bonus' },
        { href: '/guides/marginal-vs-effective-tax-rate', label: 'Marginal vs effective tax rate' },
        { href: '/guides/how-to-read-your-payslip', label: 'How to read your payslip' },
        { href: '/guides/tax-return-deadline-and-refunds', label: 'Tax return deadline and refunds' },
      ]}
      disclaimer={
        <p>
          This guide is general information. Figures come from the ATO <Ext href={ATO_S11}>Schedule 11</Ext> (payments
          from 1 July 2026, updated 17 June 2026), <Ext href={ATO_KEY}>key super rates and thresholds: employment
          termination payments</Ext> (updated 17 April 2026), <Ext href={ATO_ETP_TAXED}>how ETP components are taxed</Ext>{' '}
          (updated 5 June 2026), <Ext href={ATO_GR}>redundancy and early retirement</Ext> (updated 24 July 2025) and{' '}
          <Ext href={ATO_S15}>Schedule 15</Ext>; redundancy pay scales from the Fair Work Ombudsman page on{' '}
          <Ext href={FWO_RED}>redundancy pay</Ext>. All checked 14 December 2026. The examples apply those rates; see our{' '}
          <a href="/methodology" className="text-blue-500 hover:underline">methodology</a> for how we use ATO figures. It
          is not tax advice. See our <a href="/tax-disclaimer" className="text-blue-500 hover:underline">full disclaimer</a>.
        </p>
      }
    >
      <GuideSection title="When a redundancy is genuine">
        <p>
          The tax-free amount only applies to a <B>genuine redundancy</B> (or an approved early retirement scheme). The{' '}
          <Ext href={ATO_GR}>ATO</Ext> says that happens when your employer decides your job no longer exists and ends your
          employment. In practice:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>You are <B>dismissed</B>. The employer can ask for volunteers first, but leaving on your own initiative is not a redundancy.</li>
          <li>You are under <B>age pension age</B> on the day you are dismissed: 67 for anyone born on or after 1 January 1957.</li>
          <li>It is not a dismissal at your normal retirement age, the end of a fixed-term contract, or for misconduct or poor performance.</li>
          <li>A forced resignation, such as being offered only a lower-paid role or a package without the usual benefits, is generally not genuine.</li>
        </ul>
        <p>
          Ask your employer to confirm in writing whether the payment is being treated as a genuine redundancy. It decides how
          your payout is reported and withheld.
        </p>
      </GuideSection>

      <GuideSection title="What counts as the redundancy payment">
        <p>
          The ATO&rsquo;s <Ext href={ATO_LEAVING}>leaving your job</Ext> pages list what is part of a genuine redundancy
          payment and what is not:
        </p>
        <SimpleTable
          head={['Included in the redundancy payment', 'Not included (taxed under other rules)']}
          rows={[
            ['Severance pay: a number of weeks of pay for each year of service', 'Salary, wages or allowances owed for work done'],
            ['Payment in lieu of notice', 'Unused annual leave and leave loading'],
            ['A gratuity or golden handshake', 'Unused long service leave'],
            ['', 'Payments made in lieu of super'],
          ]}
        />
        <p>
          How much severance you are owed is set by the National Employment Standards, your award or agreement, or your
          contract. Under the NES the <Ext href={FWO_RED}>Fair Work Ombudsman</Ext> scale starts at 4 weeks of base pay for 1
          to 2 years of service and peaks at 16 weeks for 9 to 10 years. Employers with fewer than 15 employees usually do not
          have to pay it, and you need at least a year of continuous service.
        </p>
      </GuideSection>

      <GuideSection title="The 2026-27 tax-free limit by years of service">
        <p>
          The tax-free limit is <B>$13,598 plus $6,801 for each complete year of service</B> (
          <Ext href={ATO_KEY}>ATO</Ext>). Part years do not count. Both amounts are indexed every 1 July.
        </p>
        <SimpleTable
          head={['Complete years of service', 'Tax-free limit, 2026-27']}
          rows={[
            ['1', '$20,399'],
            ['2', '$27,200'],
            ['3', '$34,001'],
            ['5', '$47,603'],
            ['8', '$68,006'],
            ['10', '$81,608'],
            ['15', '$115,613'],
            ['20', '$149,618'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Worked out as $13,598 + ($6,801 × years). For payments made in 2025-26 the figures were $13,100 + $6,552 per year.
        </p>
        <p>
          For most people the NES scale stays well inside the limit. With 8 years of service, NES redundancy pay is 14 weeks;
          on a $90,000 salary that is about $24,200, far below the $68,006 tax-free limit. The limit starts to matter when an
          employer pays more than the minimum, or adds notice pay and a bonus to the package.
        </p>
      </GuideSection>

      <GuideSection title="How the part above the limit is taxed">
        <p>
          Anything above the tax-free limit becomes the taxable component of an <B>employment termination payment</B>. The
          ATO&rsquo;s <Ext href={ATO_S11}>Schedule 11</Ext> sets these rates for 2026-27, which already include the 2%
          Medicare levy:
        </p>
        <SimpleTable
          head={['Type of payment', 'Under preservation age', 'At or over preservation age', 'Above the cap']}
          rows={[
            ['Genuine redundancy excess, early retirement, invalidity', '32% up to $270,000', '17% up to $270,000', '47%'],
            ['Golden handshake, gratuity, non-genuine redundancy', '32% up to the smaller cap', '17% up to the smaller cap', '47%'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Preservation age is 60 for anyone born after 30 June 1964. The &ldquo;smaller cap&rdquo; is the lower of the
          $270,000 ETP cap and the $180,000 whole-of-income cap, which is reduced by your other taxable income for the year.
          Without a TFN, 47% is withheld (45% for a foreign resident).
        </p>
        <p>
          The genuine redundancy excess is an <B>excluded</B> payment, so only the $270,000 ETP cap applies. That is why the
          same dollars can be taxed very differently when the redundancy is not genuine, as the examples show.
        </p>
      </GuideSection>

      <GuideSection title="Three examples for 2026-27">
        <p>
          <B>Priya, 38, six complete years.</B> Her job is made redundant. She gets $40,000 of severance and $6,000 in lieu of
          notice, plus $5,000 of unused annual leave. Her tax-free limit is $54,404, so the whole $46,000 redundancy payment is
          tax-free. The leave is handled separately: $1,600 (32%) is withheld from it.
        </p>
        <p>
          <B>Daniel, 45, three complete years.</B> His employer pays a generous $70,000 genuine redundancy package (severance
          and notice). His tax-free limit is $34,001. The remaining $35,999 is an ETP taxed at 32%: <B>$11,520</B>. He keeps
          about $58,480. If Daniel were 61, the rate would be 17% and the tax about $6,120.
        </p>
        <p>
          <B>The same $70,000, but not genuine.</B> Suppose it was a golden handshake on a resignation, and Daniel had already
          earned $150,000 of salary that year. Nothing is tax-free. His whole-of-income cap is $180,000 − $150,000 = $30,000, so
          $30,000 is taxed at 32% and $40,000 at 47%: <B>$28,400</B> in tax. He keeps $41,600.
        </p>
        <SimpleTable
          head={['Scenario', 'Tax-free', 'Taxable ETP', 'Tax', 'You keep']}
          rows={[
            ['Priya: genuine, 6 years, $46,000', '$46,000', '$0', '$0', '$46,000'],
            ['Daniel: genuine, 3 years, $70,000', '$34,001', '$35,999', '$11,520', '$58,480'],
            ['Daniel: not genuine, $150,000 other income', '$0', '$70,000', '$28,400', '$41,600'],
          ]}
        />
        <p className="text-xs text-slate-400">
          Under preservation age, TFN given, 2026-27 rates from ATO Schedule 11, rounded to the dollar. Unused leave is not
          included in the table. Your employer&rsquo;s payroll applies the rules to your own details.
        </p>
        <Callout>
          The tax-free part and the taxable ETP are shown on an <B>ETP payment summary</B>, separate from your income
          statement for salary. When you lodge, the ETP goes in its own section of your tax return. Use the{' '}
          <In href="/">income tax calculator</In> for your salary for the rest of the year; the redundancy payment is taxed
          under its own rates, as above.
        </Callout>
      </GuideSection>

      <GuideSection title="Unused leave in a redundancy">
        <p>
          Unused annual leave, leave loading and long service leave are paid out on top of the redundancy payment and do not
          use up the tax-free limit. In a genuine redundancy the ATO sets withholding on annual leave and loading at 32%. Our
          guide on <In href="/guides/tax-on-unused-annual-leave">tax on unused annual leave</In> explains how that compares
          with a resignation, where the payout is taxed at your marginal rate.
        </p>
        <p>
          The ATO&rsquo;s pages also cover the <B>12-month rule</B>: a termination payment is generally expected within 12
          months of your job ending. If yours will be paid later, ask your employer how it will be treated.
        </p>
      </GuideSection>

      <GuideSection title="Before you sign: a short checklist">
        <ul className="list-disc pl-5 space-y-2">
          <li>Ask for a written breakdown: severance, notice, any gratuity, unused annual leave, long service leave and wages owed.</li>
          <li>Confirm whether the employer treats it as a genuine redundancy, and how many complete years of service it counts.</li>
          <li>Check the severance against the Fair Work NES scale and your award, agreement or contract.</li>
          <li>Make sure your employer has your TFN, so the ETP is not withheld at 47%.</li>
          <li>Keep the ETP payment summary for your tax return.</li>
        </ul>
        <p className="text-xs text-slate-400">These are general points, not advice for your situation.</p>
      </GuideSection>
    </GuideArticle>
  );
}
