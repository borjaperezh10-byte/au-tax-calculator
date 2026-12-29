// Dated site changes shown as markers on the /admin charts, so the effect of each
// change on Google Search and on visits can be read before and after it.
//
// Add one entry for every published guide, tool, notable update or technical change
// (the weekly content skill does this in the same PR as the piece). Dates are the day
// the change went live in production (YYYY-MM-DD). `url` is the site path the change
// is about; leave it out for site-wide changes.

export type MilestoneType = 'guide' | 'tool' | 'update' | 'tech';

export type Milestone = {
  date: string;
  label: string;
  type: MilestoneType;
  url?: string;
};

export const MILESTONE_COLORS: Record<MilestoneType, string> = {
  guide: '#16a34a',
  tool: '#9333ea',
  update: '#d97706',
  tech: '#64748b',
};

export const MILESTONE_NAMES: Record<MilestoneType, string> = {
  guide: 'New guide',
  tool: 'New tool',
  update: 'Update',
  tech: 'Technical',
};

export const SEO_MILESTONES: Milestone[] = [
  { date: '2026-11-05', label: 'Payday Super guide', type: 'guide', url: '/guides/payday-super' },
  { date: '2026-11-05', label: 'HELP loan repayments guide', type: 'guide', url: '/guides/help-loan-repayments-explained' },
  { date: '2026-11-09', label: '88 days tracker: minimum period, excluded days, CSV', type: 'update', url: '/88-days-calculator' },
  { date: '2026-11-09', label: 'DASP guide expanded', type: 'update', url: '/guides/departing-australia-super-dasp' },
  { date: '2026-11-16', label: 'Grouped header menu; privacy policy lists Cloudflare', type: 'tech' },
  { date: '2026-11-17', label: 'Regional Work Guarantee guide', type: 'guide', url: '/guides/next-year-regional-work-guarantee' },
  { date: '2026-11-17', label: 'Minimum wage after tax guide', type: 'guide', url: '/guides/minimum-wage-after-tax' },
  { date: '2026-11-17', label: 'Own consent banner; AdSense only after consent', type: 'tech' },
  { date: '2026-11-30', label: 'Weekly, fortnightly and monthly table on tax brackets', type: 'update', url: '/tax-brackets' },
  { date: '2026-11-30', label: '17 template salary pages retired (redirect to salary table)', type: 'tech', url: '/salary-table' },
  { date: '2026-11-30', label: '4 guides expanded with 2026-27 examples', type: 'update' },
  { date: '2026-11-30', label: 'Lodge before leaving Australia guide', type: 'guide', url: '/guides/lodge-tax-return-before-leaving-australia' },
  { date: '2026-12-01', label: 'Tax on a bonus guide', type: 'guide', url: '/guides/tax-on-a-bonus' },
  { date: '2026-12-08', label: 'Working Australians tax offset guide', type: 'guide', url: '/guides/working-australians-tax-offset' },
  { date: '2026-12-10', label: 'Tax on unused annual leave guide', type: 'guide', url: '/guides/tax-on-unused-annual-leave' },
  { date: '2026-12-15', label: 'Medicare levy shade-in update', type: 'update', url: '/guides/marginal-vs-effective-tax-rate' },
  { date: '2026-12-16', label: 'Tax on redundancy pay guide', type: 'guide', url: '/guides/tax-on-redundancy-pay' },
  { date: '2026-12-17', label: 'Home page guide hub, Popular guides footer, real sitemap dates', type: 'tech', url: '/' },
  { date: '2026-12-17', label: 'Fortnightly and weekly tax tables', type: 'tool', url: '/fortnightly-tax-table' },
  { date: '2026-12-18', label: 'Low income super tax offset (LISTO) guide', type: 'guide', url: '/guides/low-income-super-tax-offset' },
  { date: '2026-12-22', label: 'Tax on a part-time job under 18 guide', type: 'guide', url: '/guides/tax-on-a-part-time-job-under-18' },
  { date: '2026-12-22', label: '88 vs 120 days transition check', type: 'tool', url: '/88-days-calculator' },
  { date: '2026-12-22', label: 'Salary sacrifice and HECS guide', type: 'guide', url: '/guides/does-salary-sacrifice-reduce-hecs' },
  { date: '2026-12-22', label: 'Sole trader tax and super guide', type: 'guide', url: '/guides/sole-trader-abn-tax-and-super-guide' },
  { date: '2026-12-22', label: 'Tax cuts calculator 2026-28', type: 'tool', url: '/tax-cuts-calculator' },
  { date: '2026-12-22', label: 'Hourly to salary calculator and 8 hourly rate pages', type: 'tool', url: '/hourly-to-salary-calculator' },
  { date: '2026-12-22', label: 'Free calculator widgets for other sites', type: 'tool', url: '/free-tax-calculator-widget' },
  { date: '2026-12-22', label: 'Salary pages: good salary and HELP comparison', type: 'update' },
  { date: '2026-12-22', label: 'Infographics on 6 pages', type: 'update' },
  { date: '2026-12-22', label: 'Mobile UX update: home, 88 days and salary pages', type: 'update' },
  { date: '2026-12-22', label: 'Guides search and index, new hourly calculator layout', type: 'update' },
  { date: '2026-12-23', label: 'Tax on overtime guide', type: 'guide', url: '/guides/tax-on-overtime' },
  { date: '2026-12-23', label: 'Calculator links near the top of 33 guides', type: 'update' },
  { date: '2026-12-29', label: 'Medicare levy surcharge base and glossary corrections', type: 'update', url: '/guides/medicare-levy-and-surcharge' },
  { date: '2026-12-29', label: 'DASP tax calculator in the super guide', type: 'tool', url: '/guides/departing-australia-super-dasp' },
  { date: '2026-12-29', label: 'Weekly and fortnightly tables: any exact pay', type: 'tool', url: '/weekly-tax-table' },
  { date: '2026-12-29', label: 'Taxable income vs adjusted taxable income guide', type: 'guide', url: '/guides/taxable-income-vs-adjusted-taxable-income' },
];

/** Milestones whose date falls inside [start, end] (inclusive, YYYY-MM-DD), oldest first. */
export function milestonesBetween(start: string, end: string, list: Milestone[] = SEO_MILESTONES): Milestone[] {
  return list.filter((m) => m.date >= start && m.date <= end).sort((a, b) => a.date.localeCompare(b.date));
}
