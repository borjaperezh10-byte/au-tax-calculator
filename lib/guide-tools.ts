/* The calculator that fits each guide, shown beside the text on wide screens. Guides that are
 * not listed get the income tax calculator. */

export interface GuideTool {
  href: string;
  label: string;
}

const INCOME_TAX: GuideTool = { href: '/', label: 'Income tax calculator' };
const DAYS: GuideTool = { href: '/88-days-calculator', label: '88 days calculator' };
const WORKING_HOLIDAY: GuideTool = { href: '/working-holiday-maker', label: 'Working holiday tax calculator' };
const HECS: GuideTool = { href: '/hecs-help-repayment', label: 'HECS-HELP repayment calculator' };
const PAYDAY: GuideTool = { href: '/payday-super-calculator', label: 'Payday Super calculator' };
const TAX_CUTS: GuideTool = { href: '/tax-cuts-calculator', label: 'Tax cuts calculator' };
const HOURLY: GuideTool = { href: '/hourly-to-salary-calculator', label: 'Hourly to salary calculator' };

const TOOLS: Record<string, GuideTool> = {
  '417-vs-462-specified-work': DAYS,
  'how-88-days-are-counted': DAYS,
  'next-year-regional-work-guarantee': DAYS,
  'specified-work-evidence': DAYS,
  'specified-work-postcodes': DAYS,
  'third-working-holiday-visa-179-days': DAYS,
  'uk-working-holiday-specified-work-exemption': DAYS,
  'working-holiday-6-month-employer-limit': DAYS,
  'backpacker-tfn-working-holiday': WORKING_HOLIDAY,
  'departing-australia-super-dasp': WORKING_HOLIDAY,
  'lodge-tax-return-before-leaving-australia': WORKING_HOLIDAY,
  'working-holiday-maker-tax': WORKING_HOLIDAY,
  'working-holiday-tax-residency': WORKING_HOLIDAY,
  'does-salary-sacrifice-reduce-hecs': HECS,
  'help-loan-repayments-explained': HECS,
  'payday-super': PAYDAY,
  'qualifying-earnings-payday-super': PAYDAY,
  'instant-1000-work-deduction': TAX_CUTS,
  'working-australians-tax-offset': TAX_CUTS,
  'minimum-wage-after-tax': HOURLY,
  'tax-on-a-part-time-job-under-18': HOURLY,
};

export function guideTool(slug: string): GuideTool {
  return TOOLS[slug] ?? INCOME_TAX;
}

/** Guides read by working holiday makers, where the Money Kit is relevant. */
export function isWorkingHolidayGuide(slug: string): boolean {
  const tool = TOOLS[slug];
  return tool === DAYS || tool === WORKING_HOLIDAY;
}
