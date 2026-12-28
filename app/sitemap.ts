import type { MetadataRoute } from 'next';
import { HOURLY_PAGES, SALARY_PAGES_INDEXED } from '@/lib/tax';

const BASE_URL = 'https://www.auincometax.com';

type Freq = 'weekly' | 'monthly' | 'yearly';

/**
 * Every indexable page with the date its content last changed (YYYY-MM-DD).
 *
 * Keep these dates truthful: when you change what a page says (figures, sections, new
 * internal links in the body), set its date to the day the change is published. Do not
 * bump dates for lint fixes, metadata-only edits or the shared header and footer.
 * The dates were rebuilt from the git history on 17 December 2026.
 */
const PAGES: { path: string; updated: string; freq: Freq; priority: number }[] = [
  { path: '/', updated: '2027-01-02', freq: 'monthly', priority: 1.0 },

  // Calculators and tools
  { path: '/tax-cuts-calculator', updated: '2026-12-22', freq: 'monthly', priority: 0.9 },
  { path: '/working-holiday-maker', updated: '2026-12-22', freq: 'monthly', priority: 0.9 },
  { path: '/88-days-calculator', updated: '2026-12-22', freq: 'monthly', priority: 0.9 },
  { path: '/payday-super-calculator', updated: '2026-12-18', freq: 'monthly', priority: 0.9 },
  { path: '/hourly-to-salary-calculator', updated: '2026-12-22', freq: 'monthly', priority: 0.9 },
  { path: '/hecs-help-repayment', updated: '2026-12-22', freq: 'yearly', priority: 0.9 },
  { path: '/free-tax-calculator-widget', updated: '2026-12-22', freq: 'monthly', priority: 0.7 },
  { path: '/leaving-australia-money-kit', updated: '2026-12-22', freq: 'monthly', priority: 0.8 },

  // Reference tables
  { path: '/tax-brackets', updated: '2026-12-22', freq: 'monthly', priority: 0.9 },
  { path: '/fortnightly-tax-table', updated: '2026-12-22', freq: 'yearly', priority: 0.9 },
  { path: '/weekly-tax-table', updated: '2026-12-17', freq: 'yearly', priority: 0.9 },
  { path: '/salary-table', updated: '2026-11-30', freq: 'yearly', priority: 0.8 },
  { path: '/glossary', updated: '2026-12-15', freq: 'monthly', priority: 0.8 },
  { path: '/methodology', updated: '2026-12-22', freq: 'monthly', priority: 0.8 },

  // Guides hub
  { path: '/guides', updated: '2027-01-02', freq: 'weekly', priority: 0.9 },

  // Guides: the basics and your pay
  { path: '/guides/how-australian-income-tax-works', updated: '2027-01-02', freq: 'monthly', priority: 0.8 },
  { path: '/guides/marginal-vs-effective-tax-rate', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/taxable-income-vs-adjusted-taxable-income', updated: '2027-01-02', freq: 'monthly', priority: 0.8 },
  { path: '/guides/working-australians-tax-offset', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/medicare-levy-and-surcharge', updated: '2027-01-02', freq: 'monthly', priority: 0.8 },
  { path: '/guides/how-to-read-your-payslip', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/salary-sacrifice-explained', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/does-salary-sacrifice-reduce-hecs', updated: '2027-01-02', freq: 'monthly', priority: 0.8 },
  { path: '/guides/tax-on-a-second-job', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/tax-on-a-part-time-job-under-18', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/qualifying-earnings-payday-super', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/payday-super', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/low-income-super-tax-offset', updated: '2027-01-02', freq: 'monthly', priority: 0.8 },
  { path: '/guides/tax-on-a-bonus', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/tax-on-overtime', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/tax-on-unused-annual-leave', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/tax-on-redundancy-pay', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/minimum-wage-after-tax', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/help-loan-repayments-explained', updated: '2027-01-02', freq: 'monthly', priority: 0.8 },

  // Guides: tax time
  { path: '/guides/tax-return-deadline-and-refunds', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/lodge-tax-return-before-leaving-australia', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/sole-trader-abn-tax-and-super-guide', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/instant-1000-work-deduction', updated: '2026-12-22', freq: 'monthly', priority: 0.8 },
  { path: '/guides/tax-deductions-for-employees', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },

  // Guides: working holiday makers
  { path: '/guides/next-year-regional-work-guarantee', updated: '2026-12-23', freq: 'weekly', priority: 0.8 },
  { path: '/guides/working-holiday-maker-tax', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/working-holiday-tax-residency', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/backpacker-tfn-working-holiday', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/how-88-days-are-counted', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/specified-work-postcodes', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/specified-work-evidence', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/417-vs-462-specified-work', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/third-working-holiday-visa-179-days', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/uk-working-holiday-specified-work-exemption', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/working-holiday-6-month-employer-limit', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },
  { path: '/guides/departing-australia-super-dasp', updated: '2026-12-23', freq: 'monthly', priority: 0.8 },

  // Site pages
  { path: '/about', updated: '2026-11-30', freq: 'yearly', priority: 0.7 },
  { path: '/contact', updated: '2026-11-05', freq: 'yearly', priority: 0.6 },
  { path: '/changelog', updated: '2026-12-22', freq: 'weekly', priority: 0.5 },
  { path: '/privacy-policy', updated: '2026-11-16', freq: 'yearly', priority: 0.4 },
  { path: '/terms-of-use', updated: '2026-11-05', freq: 'yearly', priority: 0.4 },
  { path: '/tax-disclaimer', updated: '2026-11-05', freq: 'yearly', priority: 0.4 },
];

/** Salary pages share one template; their content last changed on 22 December 2026. */
const SALARY_PAGES_UPDATED = '2026-12-22';

/** Hourly rate pages (/hourly/NN). */
const HOURLY_PAGES_UPDATED = '2026-12-22';

const date = (d: string) => new Date(`${d}T00:00:00Z`);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.map(p => ({
    url: p.path === '/' ? BASE_URL : `${BASE_URL}${p.path}`,
    lastModified: date(p.updated),
    changeFrequency: p.freq,
    priority: p.priority,
  }));

  const salaryUrls = SALARY_PAGES_INDEXED.map(salary => ({
    url: `${BASE_URL}/salary/${salary}`,
    lastModified: date(SALARY_PAGES_UPDATED),
    changeFrequency: 'yearly' as const,
    priority: 0.7,
  }));

  const hourlyUrls = HOURLY_PAGES.map(rate => ({
    url: `${BASE_URL}/hourly/${rate}`,
    lastModified: date(HOURLY_PAGES_UPDATED),
    changeFrequency: 'yearly' as const,
    priority: 0.7,
  }));

  return [...pages, ...salaryUrls, ...hourlyUrls];
}
