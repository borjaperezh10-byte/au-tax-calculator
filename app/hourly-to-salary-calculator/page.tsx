import type { Metadata } from 'next';
import HourlyPayCalculator from '@/components/HourlyPayCalculator';
import Infographic from '@/components/Infographic';
import { calcHourlyPay, CASUAL_DEFAULT_WEEKS, fmtAUD, HOURLY_PAGES } from '@/lib/tax';
import { socialMeta } from '@/lib/site';

const PATH = '/hourly-to-salary-calculator';
const TITLE = 'Hourly to Salary Calculator Australia 2026–27 (After Tax)';
const DESC =
  'Turn an hourly rate into weekly, fortnightly, monthly and yearly take-home pay for 2026-27. Permanent or casual, with the 25% loading, HELP and super.';

const FWO_WAGE =
  'https://www.fairwork.gov.au/newsroom/media-releases/2026-media-releases/july-2026/20260701-minimum-wage-increase-media-release';
const FWO_CASUAL = 'https://www.fairwork.gov.au/starting-employment/types-of-employees/casual-employees';
const FWO_NES =
  'https://www.fairwork.gov.au/tools-and-resources/fact-sheets/minimum-workplace-entitlements/introduction-to-the-national-employment-standards';
const ATO_RATES = 'https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...socialMeta(TITLE, DESC, PATH),
  alternates: { canonical: PATH },
  authors: [{ name: 'Borja Pérez', url: 'https://www.auincometax.com/about' }],
};

const money = (n: number) => '$' + n.toFixed(2);
const resident = { residency: 'resident', hecs: false } as const;
const permanent = (rate: number, hoursPerWeek = 38) =>
  calcHourlyPay({ ...resident, rate, hoursPerWeek, weeksPaid: 52, casual: false });
const casual = (rate: number, hoursPerWeek = 38) =>
  calcHourlyPay({ ...resident, rate, hoursPerWeek, weeksPaid: CASUAL_DEFAULT_WEEKS, casual: true, loadingIncluded: true });

const p30 = permanent(30);
const c30 = casual(30);
const c3750 = casual(37.5);

// Leave a permanent full-timer is paid for: 20 days annual + 10 days sick and carer's, out of 260 weekdays.
const LEAVE_VALUE = (260 / 230 - 1) * 100;

const FAQS = [
  {
    q: 'How do I convert an hourly rate to a yearly salary in Australia?',
    a: `Multiply the rate by your weekly hours and by 52. Full time is 38 hours, so $30 an hour is $30 × 38 × 52 = ${fmtAUD(p30.annual.grossIncome)} a year before tax. If you are casual, use the weeks you expect to work instead of 52, because time off is not paid.`,
  },
  {
    q: 'How much is $30 an hour after tax in 2026-27?',
    a: `For an Australian resident in a permanent 38-hour job, about ${fmtAUD(p30.netWeek)} a week or ${fmtAUD(p30.annual.netIncome)} a year after income tax and the Medicare levy. That is ${money(p30.netHour)} for each hour.`,
  },
  {
    q: 'Is casual pay taxed at a higher rate?',
    a: 'No. The casual loading is ordinary income and is taxed with the same rates as any other wage. Casual pay can have more tax withheld in a busy week, and the difference is settled in your tax return.',
  },
  {
    q: 'Does the 25% casual loading count for super?',
    a: 'Yes. Casual loading on ordinary hours is part of qualifying earnings, so the 12% super guarantee is worked out on the loaded rate.',
  },
  {
    q: 'What is the minimum hourly rate in 2026-27?',
    a: 'The national minimum wage from 1 July 2026 is $26.44 an hour, or $33.05 for casuals with the 25% loading included. Awards often set higher rates, and juniors, apprentices and trainees can have lower ones.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Hourly to Salary Calculator Australia 2026-27',
  url: 'https://www.auincometax.com' + PATH,
  description: DESC,
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Any',
  inLanguage: 'en-AU',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'AUD' },
  publisher: { '@type': 'Organization', name: 'AU Income Tax Calculator', url: 'https://www.auincometax.com' },
};

const P = 'text-slate-600 dark:text-slate-300 leading-relaxed text-[15px]';
const H2 = 'text-xl font-bold text-slate-900 dark:text-white mb-3';
const LINK = 'text-blue-600 dark:text-blue-400 hover:underline';
const EXT = { target: '_blank', rel: 'noopener noreferrer', className: LINK } as const;
const TD = 'px-3 py-2';
const NUM = `${TD} font-mono tabular-nums text-right`;

export default function HourlyToSalaryPage() {
  return (
    <main className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-3">
            Hourly pay · FY 2026–27
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
            Hourly to Salary After Tax Calculator
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            What an hourly rate is worth per week, fortnight, month and year once tax is out, for
            permanent and casual jobs.
          </p>
          <p className="text-xs text-slate-400 mt-3">
            Wage rules checked with the Fair Work Ombudsman on 22 December 2026. By{' '}
            <a href="/about" className="text-blue-500 hover:underline">Borja Pérez</a>.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8 space-y-12">
        <section className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-xl p-5 text-[15px] text-blue-900 dark:text-blue-200 leading-relaxed">
          <p>
            <strong>Quick answer:</strong> yearly pay is the hourly rate × 38 hours × 52 weeks. At $30 an hour
            that is {fmtAUD(p30.annual.grossIncome)} before tax and <strong>{fmtAUD(p30.annual.netIncome)}</strong> after
            it, or {fmtAUD(p30.netWeek)} a week. A casual on the same $30 who takes four unpaid weeks off
            keeps {fmtAUD(c30.annual.netIncome)}.
          </p>
        </section>

        <HourlyPayCalculator />

        <section>
          <h2 className={H2}>Hourly rates after tax, 2026–27</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800 text-left">
                  <th className={`${TD} font-semibold`}>Rate</th>
                  <th className={`${TD} font-semibold text-right`}>Gross a year (38 h)</th>
                  <th className={`${TD} font-semibold text-right`}>Net a week (38 h)</th>
                  <th className={`${TD} font-semibold text-right`}>Net a year (38 h)</th>
                  <th className={`${TD} font-semibold text-right`}>Net a week (20 h)</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                {HOURLY_PAGES.map(rate => {
                  const full = permanent(rate);
                  return (
                    <tr key={rate} className="border-t border-slate-200 dark:border-slate-700">
                      <td className={TD}><a href={`/hourly/${rate}`} className={LINK}>${rate} an hour</a></td>
                      <td className={NUM}>{fmtAUD(full.annual.grossIncome)}</td>
                      <td className={NUM}>{fmtAUD(full.netWeek)}</td>
                      <td className={NUM}>{fmtAUD(full.annual.netIncome)}</td>
                      <td className={NUM}>{fmtAUD(permanent(rate, 20).netWeek)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Australian resident, permanent job paid 52 weeks, tax-free threshold claimed, no HELP debt, no deductions.
          </p>
        </section>

        <Infographic
          file="hourly-rate-after-tax-australia-2026-27"
          alt="Weekly take-home pay in Australia for 38 hours in 2026–27: $25 an hour is $833, $30 is $960, $35 is $1,087, $40 is $1,216, $45 is $1,345 and $50 is $1,474, with the 12% super paid on top of each."
          caption="Hourly rates from $25 to $50 as weekly take-home pay, with the 12% super on top."
        />

        <section>
          <h2 className={H2}>Casual or permanent: is the 25% loading worth it?</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              Compare the base rate, not the rate on the ad. A casual job at $37.50 is a $30 job plus the 25%
              loading. The loading pays you for what you give up: a permanent full-timer gets{' '}
              <a href={FWO_NES} {...EXT}>4 weeks of annual leave and 10 days of sick and carer&rsquo;s leave</a> a
              year with pay, plus paid public holidays.
            </p>
            <p>
              Those 30 days of leave are worth about {LEAVE_VALUE.toFixed(0)}% on top of the base rate if you use them all
              (260 paid weekdays for 230 worked, before public holidays). The rest of the loading covers public holidays and
              things that are harder to price: no notice of termination, no redundancy pay and less certain hours.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800 text-left">
                    <th className={`${TD} font-semibold`}>38 hours a week</th>
                    <th className={`${TD} font-semibold text-right`}>Weeks paid</th>
                    <th className={`${TD} font-semibold text-right`}>Gross a year</th>
                    <th className={`${TD} font-semibold text-right`}>Net a year</th>
                  </tr>
                </thead>
                <tbody>
                  {([
                    ['Permanent, $30.00', 52, p30],
                    ['Casual, $30.00 all-in', 48, c30],
                    ['Casual, $30.00 + 25% = $37.50', 48, c3750],
                  ] as const).map(([label, weeks, r]) => (
                    <tr key={label} className="border-t border-slate-200 dark:border-slate-700">
                      <td className={TD}>{label}</td>
                      <td className={NUM}>{weeks}</td>
                      <td className={NUM}>{fmtAUD(r.annual.grossIncome)}</td>
                      <td className={NUM}>{fmtAUD(r.annual.netIncome)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              The middle row is the trap. $30 all-in means a base of $24.00, which is under the national minimum
              wage for adults of $26.44. The <a href={FWO_WAGE} {...EXT}>casual minimum is $33.05</a>.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>How the calculator works</h2>
          <div className={`space-y-4 ${P}`}>
            <p>
              It multiplies rate, hours and paid weeks to get the yearly gross, applies the 2026-27 tax for your status
              and divides the result by the weeks and hours you were paid for. Residents get the low income tax offset and pay the
              Medicare levy. Working holiday makers pay 15% on the first $45,000, with no offset and no levy. The full
              method is on our <a href="/methodology" className={LINK}>methodology page</a>.
            </p>
            <p>
              Your payslip can differ by a few dollars because employers withhold tax with ATO tables for each pay. For that
              figure, use the <a href="/weekly-tax-table" className={LINK}>weekly</a> or{' '}
              <a href="/fortnightly-tax-table" className={LINK}>fortnightly tax table</a>. If your hours change a lot
              during the year, enter your average.
            </p>
            <p>
              The calculator does not know your award. Penalty rates, overtime and allowances change the result, and so does a{' '}
              <a href="/guides/tax-on-a-second-job" className={LINK}>second job</a>.
            </p>
          </div>
        </section>

        <section>
          <h2 className={H2}>Frequently asked questions</h2>
          <div className="space-y-5">
            {FAQS.map(f => (
              <div key={f.q}>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{f.q}</h3>
                <p className={P}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={H2}>Related pages</h2>
          <div className="flex flex-wrap gap-2">
            {[
              ['/guides/minimum-wage-after-tax', 'Minimum wage after tax'],
              ['/working-holiday-maker', 'Working holiday tax calculator'],
              ['/payday-super-calculator', 'Payday Super calculator'],
              ['/salary-table', 'Salary and tax table'],
              ['/', 'Income tax calculator'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-400"
              >
                {label}
              </a>
            ))}
          </div>
        </section>

        <section className="text-xs text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-700 pt-6">
          <p>
            Sources: Fair Work Ombudsman, <a href={FWO_WAGE} {...EXT}>minimum wage increase</a> (1 July 2026),{' '}
            <a href={FWO_CASUAL} {...EXT}>casual employees</a> and{' '}
            <a href={FWO_NES} {...EXT}>National Employment Standards</a>; ATO,{' '}
            <a href={ATO_RATES} {...EXT}>resident tax rates 2026-27</a>. Fair Work pages checked 22 December 2026.
          </p>
          <p className="mt-2">
            General information only. It is not tax, legal or workplace advice. See our{' '}
            <a href="/tax-disclaimer" className={LINK}>tax disclaimer</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
