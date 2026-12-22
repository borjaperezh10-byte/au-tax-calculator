import type { Metadata } from 'next';
import MoneyKitCard from '@/components/MoneyKitCard';
import NextSteps from '@/components/NextSteps';
import SpecifiedWorkTools from '@/components/SpecifiedWorkTools';

export const metadata: Metadata = {
  title: '88 Days Calculator: 88 vs 120 Days (417 and 462)',
  description:
    'Count your 88 or 179 days of specified work, and check if you can finish and lodge by 28 February 2027, before the second visa needs 120 days.',
  alternates: { canonical: '/88-days-calculator' },
  openGraph: {
    images: ['/opengraph-image'],
    url: '/88-days-calculator',
    title: '88 Days Calculator — Specified Work Tracker (417 & 462)',
    description:
      'Log your farm, construction, hospitality or recovery work and see how many of your 88 or 179 specified work days you have done.',
  },
  authors: [{ name: 'Borja Pérez', url: 'https://www.auincometax.com/about' }],
};

const OFFICIAL_417 =
  'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/work-holiday-417/specified-work';
const OFFICIAL_462 =
  'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/work-holiday-462/specified-462-work';
const OFFICIAL_THIRD_417 =
  'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/work-holiday-417/third-working-holiday-417';

const OFFICIAL_CHANGES =
  'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/changes-to-whm-visa-application-rules-subclasses-417-462';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Do I need 88 or 120 days for a second working holiday visa?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '88 days if you complete them and lodge a valid application by 28 February 2027. From 1 March 2027 a second visa (417 or 462) needs 120 days and an invitation. Eligible days worked before 1 March 2027 count towards the 120. UK passport holders are exempt from the invitation process and the specified work requirement.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do weekends count towards my 88 days?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'If you work full-time, yes: the 88 days are calendar days, so weekends and normal rest days inside your period of full-time work count. If you work part-time, Home Affairs counts the proportion of full-time work over the calendar period instead.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I do my 88 days faster by working more hours?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Overtime does not create extra days, you can never count more than one day per calendar day, and the requirement cannot be completed in less than three calendar months (six for the 179 days).',
      },
    },
    {
      '@type': 'Question',
      name: 'Does part-time work count towards specified work?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, as a proportion of full-time. In the official example, working 5 days a fortnight for 122 calendar days counts as half, which is 61 days.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do UK citizens still need to do 88 days?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. UK passport holders who apply for a second or third Working Holiday visa (subclass 417) from 1 July 2024 do not need to complete specified work. This exemption does not apply to the subclass 462.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does volunteer work count towards the 88 days?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Specified work must normally be paid under Australian law and awards. The exception is volunteer recovery work in declared bushfire or natural disaster areas, where each day actually worked counts as one day.',
      },
    },
  ],
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: '88 Days Calculator: Specified Work Tracker',
  url: 'https://www.auincometax.com/88-days-calculator',
  description:
    'Free tracker for the 88 or 179 days of specified work behind a second or third Working Holiday (417) or Work and Holiday (462) visa.',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any',
  inLanguage: 'en-AU',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'AUD' },
  publisher: { '@type': 'Organization', name: 'AU Income Tax Calculator', url: 'https://www.auincometax.com' },
};

export default function EightyEightDaysPage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3">
            🇦🇺 Visas 417 &amp; 462
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            88 Days Calculator: Specified Work Tracker
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Log your jobs and see how many of your 88 days (second visa) or 179 days (third visa) of
            specified work you have done — counted the way the Department of Home Affairs describes it.
          </p>
          <p className="text-xs text-slate-400 mt-3">
            Rules last checked against Home Affairs: 9 November 2026; the 2027 changes: 22 December 2026. By{' '}
            <a href="/about" className="text-blue-500 hover:underline">Borja Pérez</a>.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-12">
        {/* Quick answer (direct answer first, for search and AI assistants) */}
<section className="border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 rounded-lg p-5 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 space-y-3">
<p>
<strong className="text-slate-900 dark:text-white">Quick answer:</strong> To qualify for a second Working Holiday visa you need 88 days of specified work in an eligible regional area, and 179 days for a third. The days are calendar days, full-time work counts every day and part-time counts as a proportion, and you cannot finish in less than three calendar months (six for 179 days).
</p>
<p>
For a second visa, the 88 days apply if you finish them and lodge by 28 February 2027. From 1 March 2027 it takes 120 days and an invitation (417 and 462, except UK passport holders). <a href="#transition-check" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Check whether you make the cutoff</a> or read <a href="/guides/next-year-regional-work-guarantee" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">the Next Year Regional Work Guarantee guide</a>.
</p>
<details>
<summary className="cursor-pointer py-2 text-sm font-semibold text-blue-700 dark:text-blue-300">Postcodes, pay, UK passports and the source</summary>
<ul className="list-disc pl-5 space-y-1 text-[14px]">
<li>Your postcode must be on the eligible list for your visa and industry.</li>
<li>The work must normally be paid under Australian law and awards.</li>
<li>The tracker leaves out jobs whose industry or postcode does not count for your visa, and shows the earliest end date the 3 or 6 calendar month minimum allows.</li>
<li>UK passport holders applying for a second or third 417 visa from 1 July 2024 do not need specified work.</li>
<li>
Source: <a href={OFFICIAL_417} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">Home Affairs, specified work (417)</a>.
</li>
</ul>
</details>
</section>

<SpecifiedWorkTools />

        <NextSteps
          title="Check next"
          steps={[
            { href: '/working-holiday-maker', kicker: 'Tax', title: 'Your take-home pay', blurb: 'Working holiday makers pay 15% on the first $45,000. See your own figure.' },
            { href: '/guides/specified-work-evidence', kicker: 'Evidence', title: 'What to keep for your visa', blurb: 'Payslips, bank statements, references and volunteer letters.' },
            { href: '/guides/next-year-regional-work-guarantee', kicker: 'From 1 March 2027', title: 'The 120 days and the invitation', blurb: 'Registration, selection rounds and who is exempt.' },
          ]}
        />

        <MoneyKitCard />

        {/* 88 vs 120 days */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">88 or 120 days: which rule applies to you</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 text-left">
                  <th className="px-3 py-2 font-semibold text-slate-600 dark:text-slate-300">Second visa (417 or 462)</th>
                  <th className="px-3 py-2 font-semibold text-slate-600 dark:text-slate-300">Lodged by 28 February 2027</th>
                  <th className="px-3 py-2 font-semibold text-slate-600 dark:text-slate-300">From 1 March 2027</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                {[
                  ['Specified work', '3 months (88 days), completed before you lodge', '4 months (120 days)'],
                  ['Invitation', 'Not needed: apply directly', 'Needed: register, then wait to be invited'],
                  ['Days worked before 1 March 2027', 'Count', 'Count towards the 120'],
                  ['UK passport holders', 'No specified work on the 417', 'Exempt from the invitation and specified work'],
                ].map(([label, before, after]) => (
                  <tr key={label} className="border-t border-slate-200 dark:border-slate-700">
                    <td className="px-3 py-2 font-medium">{label}</td>
                    <td className="px-3 py-2">{before}</td>
                    <td className="px-3 py-2">{after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-3">
            Source: Home Affairs,{' '}
            <a href={OFFICIAL_CHANGES} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">changes to Working Holiday Maker visa application rules</a>{' '}
            (updated 18 December 2026, checked 22 December 2026). The third visa stays at 179 days, but it also needs
            an invitation from 1 March 2027.
          </p>
          <h3 className="font-bold text-slate-900 dark:text-white mt-6 mb-2">How the 2027 transition check works</h3>
          <ul className="space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] list-disc pl-5">
            <li>It starts from the days you have already counted and adds one day per calendar day from tomorrow.</li>
            <li>
              If you work fewer hours than a full-timer in the same job, each day counts in proportion: 19 hours a week
              where full-time is 38 adds half a day per calendar day. Home Affairs counts the proportion of full-time
              work but gives examples, not a formula, so this is an estimate.
            </li>
            <li>
              With your first day of specified work, it also applies the minimum of three calendar months for the 88 days.
              For the 120 days it assumes the same logic with four; Home Affairs has not spelled that out.
            </li>
            <li>It assumes you keep the same hours, with no unpaid days, at an eligible postcode.</li>
          </ul>
        </section>

        <p className="text-sm text-slate-500 dark:text-slate-400 bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
          <strong className="text-amber-800 dark:text-amber-200">This is an estimate, not a decision.</strong>{' '}
          Only the Department of Home Affairs decides whether your work counts. This tracker is general
          information, not migration advice. Always check your situation against the official{' '}
          <a href={OFFICIAL_417} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">subclass 417</a>{' '}
          or{' '}
          <a href={OFFICIAL_462} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">subclass 462</a>{' '}
          specified work pages before you apply.
        </p>

        {/* How days are counted */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">How the 88 days are counted</h2>
          <ul className="space-y-3 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] list-disc pl-5">
            <li>
              <strong className="text-slate-900 dark:text-white">They are calendar days.</strong> Three months
              means 88 days and six months means 179, including weekends or equivalent rest days.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Full-time counts every calendar day</strong> of
              your period of work. &ldquo;Full-time&rdquo; is the normal hours for that job in that industry —
              not a fixed number. Home Affairs&rsquo; own examples accept 5 to 9 hour days and 12-hour shifts.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Part-time counts as a proportion.</strong> In the
              official example, 5 days a fortnight for 122 calendar days counts as half: 61 days.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">One day per calendar day, maximum.</strong>{' '}
              Overtime and second jobs on the same day never create extra days.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Unpaid days don&rsquo;t count</strong> — for
              example, days you were stood down without pay because of bad weather. Paid public holidays and paid
              leave do count.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">You can split it up.</strong> The days don&rsquo;t
              have to be continuous or with one employer, but you can&rsquo;t finish in less than three calendar
              months (six for 179 days).
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Piece rates count</strong>, full-time or
              part-time, even when hours vary with weather or crop ripening. Keep your piecework agreement.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">The work must be paid</strong> under Australian
              law and awards. The exception is volunteer recovery work in declared bushfire or natural disaster
              areas, where each day you actually worked counts as one day.
            </li>
          </ul>
        </section>

        {/* What work counts where */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">What work counts, and where</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
            The postcode where you physically worked must be on the eligible list for your visa and industry.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 text-left">
                  <th className="px-3 py-2 font-semibold text-slate-600 dark:text-slate-300">Industry</th>
                  <th className="px-3 py-2 font-semibold text-slate-600 dark:text-slate-300">Subclass 417</th>
                  <th className="px-3 py-2 font-semibold text-slate-600 dark:text-slate-300">Subclass 462</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                {[
                  ['Plant and animal cultivation; construction', 'Regional Australia', 'Northern or regional Australia'],
                  ['Fishing and pearling; tree farming and felling', 'Regional Australia', 'Northern Australia only'],
                  ['Mining', 'Regional Australia', 'Does not count'],
                  ['Tourism and hospitality', 'Northern, Remote or Very Remote Australia, plus postcodes 4406, 4416, 4498 and 7215', 'Same as 417'],
                  ['Bushfire recovery (work after 31 July 2019)', 'Declared bushfire areas', 'Same as 417'],
                  ['Natural disaster recovery (work after 31 December 2021)', 'Declared disaster areas', 'Same as 417'],
                  ['Critical COVID-19 work in healthcare (after 31 January 2020)', 'Anywhere in Australia', 'Same as 417'],
                ].map(([industry, a, b]) => (
                  <tr key={industry} className="border-t border-slate-200 dark:border-slate-700">
                    <td className="px-3 py-2 font-medium">{industry}</td>
                    <td className="px-3 py-2">{a}</td>
                    <td className="px-3 py-2">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-3">
            Source: Department of Home Affairs —{' '}
            <a href={OFFICIAL_417} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">specified work (subclass 417)</a>{' '}
            and{' '}
            <a href={OFFICIAL_462} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">specified subclass 462 work</a>.
            The calculator above checks your postcode against those tables (the 417 page was last updated by Home
Affairs on 4 November 2026 and the 462 page on 5 November 2026; we checked every table on 9 November 2026). They change from time to time, so confirm on the
            official page before you apply.
          </p>
        </section>

        {/* Third visa and UK */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Third visa, bridging visas and UK passports</h2>
          <ul className="space-y-3 text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] list-disc pl-5">
            <li>For a third visa you need 179 days, and the work must be from 1 July 2019 onwards.</li>
            <li>
              Work done on a bridging visa only counts if you applied for your second visa while your first one was
              still valid.
            </li>
            <li>
              UK passport holders applying for a second or third subclass 417 visa from 1 July 2024 don&rsquo;t need
              specified work. This doesn&rsquo;t apply to the subclass 462.
            </li>
          </ul>
        </section>

        {/* Evidence */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">What evidence to keep</h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] mb-3">
            For second and third visas, Home Affairs lists evidence such as payslips, Australian bank statements
            covering the period, piecework agreements (showing the piece rate and how it is measured), group
            certificates, payment summaries, tax returns, employer references and a signed agreement covering
            lawful deductions. On the subclass 462 pages, payslips and bank statements are grouped as
            &ldquo;evidence of payment&rdquo;. Your evidence should cover every period you worked, and the
            Department may contact your employers.
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[15px]">
            For volunteer bushfire or flood recovery, keep a signed letter from the coordinator with your passport
            details, tasks, postcodes and number of days. See the{' '}
            <a href={OFFICIAL_THIRD_417} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">third Working Holiday visa page</a>{' '}
            for the current list.
          </p>
        </section>

        {/* Guides */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Specified work guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              ['/guides/next-year-regional-work-guarantee', 'The 2027 invitation process', 'Registration, selection rounds and the 120 days.'],
              ['/guides/how-88-days-are-counted', 'How the 88 days are counted', 'Weekends, part-time, rain days and rosters, with examples.'],
              ['/guides/specified-work-postcodes', 'Does my postcode count?', 'Check any postcode by industry and visa.'],
              ['/guides/specified-work-evidence', 'Evidence to keep', 'Payslips, bank statements, references and volunteer letters.'],
              ['/guides/417-vs-462-specified-work', '417 vs 462', 'Which industries count where on each visa.'],
              ['/guides/third-working-holiday-visa-179-days', 'Third visa: 179 days', 'The six-month rule, 1 July 2019 and bridging visas.'],
              ['/guides/uk-working-holiday-specified-work-exemption', 'UK citizens and the 88 days', 'The exemption for UK passport holders from July 2024.'],
              ['/guides/working-holiday-6-month-employer-limit', 'The 6-month rule with one employer', 'When your 6 months end and which sectors are exempt.'],
              ['/guides/backpacker-tfn-working-holiday', 'Get a TFN before farm work', 'Apply online for free; without a TFN 45% can be withheld.'],
            ].map(([href, title, blurb]) => (
              <a key={href} href={href} className="block border border-slate-200 dark:border-slate-700 rounded-xl p-4 hover:border-blue-400 transition-colors">
                <p className="font-semibold text-slate-900 dark:text-white text-sm">{title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{blurb}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Related */}
        <section className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Doing farm work this year?</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Working holiday makers pay 15% tax on the first $45,000. See exactly what you&rsquo;ll take home with
            the{' '}
            <a href="/working-holiday-maker" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              Working Holiday Maker tax calculator
            </a>{' '}
            and the{' '}
            <a href="/guides/working-holiday-maker-tax" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              WHM tax guide
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
