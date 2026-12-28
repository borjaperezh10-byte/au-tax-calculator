/* Permanent guide hub on the home page. Unlike FEATURED_GUIDE, these links stay when a new
 * guide is published, so no guide loses its link from the home page. When you publish a guide
 * that fits one of these groups, add it here (keep each group to about 4 to 6 links). */

export interface HubLink {
  href: string;
  label: string;
}

export interface HubGroup {
  title: string;
  links: HubLink[];
}

export const HOME_HUB: HubGroup[] = [
  {
    title: 'Tax changes 2026-27 and 2027-28',
    links: [
      { href: '/tax-cuts-calculator', label: 'Tax cuts calculator (2026-27 vs 2027-28)' },
      { href: '/tax-brackets', label: 'Tax brackets 2026-27' },
      { href: '/guides/working-australians-tax-offset', label: 'The $250 offset and the 14% rate (2027-28)' },
      { href: '/guides/instant-1000-work-deduction', label: 'The $1,000 instant work deduction' },
      { href: '/guides/marginal-vs-effective-tax-rate', label: 'Marginal vs effective tax rate' },
      { href: '/guides/taxable-income-vs-adjusted-taxable-income', label: 'Taxable vs adjusted taxable income' },
    ],
  },
  {
    title: 'Pay, wages and leave',
    links: [
      { href: '/salary-table', label: 'Salary and tax table' },
      { href: '/fortnightly-tax-table', label: 'Fortnightly tax table' },
      { href: '/weekly-tax-table', label: 'Weekly tax table' },
      { href: '/hourly-to-salary-calculator', label: 'Hourly to salary calculator' },
      { href: '/guides/minimum-wage-after-tax', label: 'Minimum wage after tax' },
      { href: '/guides/tax-on-a-bonus', label: 'Tax on a bonus' },
      { href: '/guides/tax-on-overtime', label: 'Is overtime taxed more?' },
      { href: '/guides/tax-on-unused-annual-leave', label: 'Tax on unused annual leave' },
      { href: '/guides/tax-on-redundancy-pay', label: 'Tax on redundancy pay' },
      { href: '/guides/tax-on-a-second-job', label: 'Tax on a second job' },
      { href: '/guides/tax-on-a-part-time-job-under-18', label: 'Tax on a job when you are under 18' },
      { href: '/guides/sole-trader-abn-tax-and-super-guide', label: 'Sole trader (ABN) tax and super' },
    ],
  },
  {
    title: 'Super and HECS-HELP',
    links: [
      { href: '/hecs-help-repayment', label: 'HECS-HELP repayment calculator' },
      { href: '/guides/help-loan-repayments-explained', label: 'HELP loan repayments explained' },
      { href: '/payday-super-calculator', label: 'Payday Super calculator' },
      { href: '/guides/payday-super', label: 'Payday Super: what changes for you' },
      { href: '/guides/qualifying-earnings-payday-super', label: 'Qualifying earnings (QE) explained' },
      { href: '/guides/salary-sacrifice-explained', label: 'Salary sacrifice explained' },
      { href: '/guides/does-salary-sacrifice-reduce-hecs', label: 'Does salary sacrifice reduce HECS?' },
      { href: '/guides/low-income-super-tax-offset', label: 'Low income super tax offset (LISTO)' },
    ],
  },
  {
    title: 'Working holiday and leaving Australia',
    links: [
      { href: '/working-holiday-maker', label: 'Working holiday tax calculator' },
      { href: '/88-days-calculator', label: '88 days calculator' },
      { href: '/guides/next-year-regional-work-guarantee', label: '2nd and 3rd visa changes (2027)' },
      { href: '/guides/backpacker-tfn-working-holiday', label: 'Get a TFN on a working holiday visa' },
      { href: '/guides/lodge-tax-return-before-leaving-australia', label: 'Lodge your tax return before you leave' },
      { href: '/guides/departing-australia-super-dasp', label: 'Claim your super when you leave (DASP)' },
    ],
  },
];
