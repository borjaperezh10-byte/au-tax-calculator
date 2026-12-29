import type { Metadata } from 'next';
import { socialMeta } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Changelog — AU Income Tax Calculator',
  description:
    'History of updates, corrections, and improvements to auincometax.com — the free Australian income tax calculator for 2026-27.',
  ...socialMeta('Changelog — AU Income Tax Calculator', 'History of updates, corrections, and improvements to auincometax.com — the free Australian income tax calculator for 2026-27.', '/changelog'),
  alternates: { canonical: 'https://www.auincometax.com/changelog' },
};

const ENTRIES = [
  {
    date: '29 December 2026',
    version: '2.33',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: taxable income vs adjusted taxable income. What repayment income, income for the Medicare levy surcharge, adjusted taxable income and rebate income add back, which one decides each threshold in 2026-27, and three worked examples. Linked from five guides and the home page.',
    ],
  },
  {
    date: '29 December 2026',
    version: '2.32',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'Weekly and fortnightly tax tables: type your exact pay to see the tax withheld and net pay, with the same ATO formulas as the table.',
      'Weekly tax table: new section comparing the tax on $1,500 a week for residents, second jobs, HECS-HELP debts, foreign residents and working holiday makers.',
    ],
  },
  {
    date: '29 December 2026',
    version: '2.31',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'DASP guide: new calculator for the tax on a Departing Australia Superannuation Payment, from your fund statement or estimated from your wages, and a table that follows the super from $10,000 to $60,000 of wages through the 15% contributions tax and the DASP tax. Rates checked again with the ATO; they have not changed.',
    ],
  },
  {
    date: '29 December 2026',
    version: '2.30',
    label: 'Fix',
    labelColor: 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300',
    changes: [
      'Correction, income tax calculator: with salary sacrifice and no private hospital cover, the Medicare levy surcharge was charged on salary sacrificed to super as well. The sacrificed amount decides the tier, but the ATO charges the rate only on taxable income plus reportable fringe benefits. On $110,000 with $10,000 sacrificed the surcharge is $1,000, not $1,100. Results without salary sacrifice do not change.',
      'Correction, glossary: the concessional contributions cap for 2026-27 is $32,500 (it said $30,000), HECS-HELP repayments use marginal rates since 2025-26 (it described the old system), and study loans are indexed by the lower of CPI and WPI.',
      'Super guarantee wording updated from ordinary time earnings to qualifying earnings on the home page, the working holiday calculator, the glossary and the second job guide.',
    ],
  },
  {
    date: '23 December 2026',
    version: '2.29',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'Guides: every guide now links to the matching calculator or tax table near the top. No figures or tax rules changed.',
      'More links to the guides on the low income super tax offset, sole traders, part-time jobs under 18 and redundancy pay.',
    ],
  },
  {
    date: '23 December 2026',
    version: '2.28',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: tax on overtime. Overtime has no special rate: it is withheld with the normal table on the total pay (or with Schedule 5 when it is a back payment), and the extra tax withheld is compared with the real cost at five salaries for 2026-27. Also why overtime outside ordinary hours earns no super while public holiday penalties do. Linked from the bonus, qualifying earnings, marginal rate and minimum wage guides and the home page guide hub.',
    ],
  },
  {
    date: '22 December 2026',
    version: '2.27',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'Hourly to salary calculator: new layout with your take-home pay beside the form, quick buttons for common rates and the legal minimum. The figures are calculated as before.',
      'Tax cuts calculator: quick salary and expense buttons, and take-home pay for each year.',
      'Guides page: search box, topic filters and two columns.',
      'Payday Super guide: a small calculator for the 12% super on one pay and the date your fund must receive it.',
      'Guides on wide screens: an index of the page and the matching calculator beside the text.',
    ],
  },
  {
    date: '22 December 2026',
    version: '2.26',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'Easier to use on phones: the salary field is on the first screen of the home page, the header no longer cuts off, small grey text has more contrast and buttons are larger.',
      'The main calculator always shows weekly, fortnightly and monthly take-home pay, and links under each result open the next calculator with your salary filled in.',
      '88 days calculator: a shorter summary, dates written out in words and an optional ABN. Salary pages: the HECS-HELP comparison now fits on a phone.',
      'The cookie banner is off while the site shows no ads. No advertising cookies are set.',
    ],
  },
  {
    date: '22 December 2026',
    version: '2.25',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'Six one-page infographics, each on its own page: tax brackets for 2026-27 and 2027-28, fortnightly pay after tax, HECS-HELP repayments, qualifying earnings for Payday Super, hourly rates after tax, and 88 or 120 days for a second working holiday visa. The pay and tax figures come from the same code as our calculators.',
    ],
  },
  {
    date: '22 December 2026',
    version: '2.24',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New free widgets for other websites (/free-tax-calculator-widget): a 2026-27 income tax calculator and a working holiday tax calculator that anyone can embed with one block of HTML. No ads or cookies inside. The terms of use and the privacy policy now cover them.',
    ],
  },
  {
    date: '22 December 2026',
    version: '2.23',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New tax cuts calculator (/tax-cuts-calculator): the same salary under the 2025-26, 2026-27 and 2027-28 rules, with the saving split between the lower rate (16% to 15% to 14%), the $1,000 standard work deduction and the $250 Working Australians tax offset, plus HELP repayments. Checked against the Budget 2026-27 examples and linked from the tax brackets page, the two related guides, the home page hub and the menu.',
    ],
  },
  {
    date: '22 December 2026',
    version: '2.22',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New hourly to salary calculator (/hourly-to-salary-calculator): take-home pay per hour, week, fortnight, month and year for permanent and casual staff, with the 25% casual loading shown separately, unpaid weeks for casuals, working holiday and foreign resident rates, HELP and 12% super.',
      'New pages for $25, $28, $30, $32, $35, $40, $45 and $50 an hour: 38 and 20 hours a week, permanent and casual, and what each rate means against the minimum wage, the HELP threshold or the median hourly rate. Linked from the minimum wage guide.',
      'Salary pages: two new sections. One compares the salary with the ABS median and percentiles and shows what is left after housing for one person and for a family of four; the other shows take-home pay with and without a HELP debt.',
    ],
  },
  {
    date: '22 December 2026',
    version: '2.21',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: does salary sacrifice reduce HECS-HELP? Super contributions are added back to repayment income, so the 2026-27 repayment does not change; the withholding gap at tax time, and how reportable fringe benefits from an electric or petrol car change the repayment, with figures for $75,000, $90,000 and $110,000.',
      'New guide: sole trader (ABN) tax and super. How much of the profit goes to tax from $30,000 to $150,000, with and without a job or HELP debt, the small business income tax offset, GST at $75,000, PAYG instalments and the notice of intent for deductible super. Both guides are linked from the guides index, the home page hub and related pages.',
    ],
  },
  {
    date: '22 December 2026',
    version: '2.20',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      '88 days calculator: new 2027 transition check. Enter the days you have, your weekly hours and the date you plan to lodge, and it estimates whether you complete 88 days by 28 February 2027 or how many more you need for the 120 days that apply from 1 March 2027.',
      'Next Year Regional Work Guarantee guide: Home Affairs now says the 120 days are calendar days, not shifts. Links added to the new check, the DASP guide and the working holiday calculator.',
    ],
  },
  {
    date: '22 December 2026',
    version: '2.19',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: tax on a part-time job when you are under 18. Wages are taxed at adult rates (excepted income), so a resident pays no income tax on up to $22,866 in 2026-27; weekly withholding with and without the tax-free threshold, a summer job refund example, two jobs at once, and the rule that under-18s only get the super guarantee in a week with more than 30 hours. Linked from the second job and minimum wage guides and the home page guide hub.',
    ],
  },
  {
    date: '18 December 2026',
    version: '2.18',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New Payday Super calculator (/payday-super-calculator): qualifying earnings for one pay, the 12% super guarantee (with the 2026-27 maximum contributions base of $270,830) and the date the fund must receive it, counting business days with state-wide public holidays as the ATO requires.',
      'New guide: qualifying earnings (QE) explained, with a line-by-line comparison with ordinary time earnings, three worked fortnightly payslips and the new super guarantee charge.',
      'Payday Super guide: link to the calculator near the top and a shorter qualifying earnings section that points to the new guide.',
    ],
  },
  {
    date: '18 December 2026',
    version: '2.17',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: the low income super tax offset (LISTO). Who is eligible in 2026-27 (adjusted taxable income of $37,000 or less, no temporary visa during the year), how much is paid into super at each salary, the cliff at the threshold, and the change from 1 July 2027, now law, that raises the limit to $45,000 and the maximum to $810. The Working Australians tax offset guide and the home page guide hub now link to it.',
    ],
  },
  {
    date: '17 December 2026',
    version: '2.16',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New fortnightly tax table (/fortnightly-tax-table) and weekly tax table (/weekly-tax-table) for 2026-27: tax withheld, Medicare levy, HECS-HELP, net pay and 12% super for each pay, worked out with the ATO withholding formulas (Schedules 1, 8 and 15) and checked against the ATO sample data. Options for the tax-free threshold, Medicare levy exemption, HELP debt, foreign residents and working holiday makers.',
      'Links to the new tables from the tax brackets page, the payslip and second job guides, the home page hub and the menu.',
    ],
  },
  {
    date: '17 December 2026',
    version: '2.15',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'Home page: a permanent hub of calculators and guides in four groups (tax changes, pay and leave, super and HECS-HELP, working holiday and leaving Australia), so new guides no longer lose their home page link when the featured guide changes.',
      'Footer: a "Popular guides" column on every page.',
      'Working holiday pages: clearer links to the TFN guide and to the 6-month limit with one employer from the working holiday calculator, the 88 days calculator, the working holiday maker tax guide and the Next Year Regional Work Guarantee guide.',
      'Sitemap: each page now reports the date its content last changed, instead of one shared date.',
    ],
  },
  {
    date: '16 December 2026',
    version: '2.14',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: tax on redundancy pay. The 2026-27 tax-free limit for a genuine redundancy ($13,598 plus $6,801 for each complete year of service) with a table by years of service, what counts as the redundancy payment, how the excess is taxed as an employment termination payment (32% or 17% up to the $270,000 cap), and three examples, including why the same payment costs far more tax when the redundancy is not genuine.',
    ],
  },
  {
    date: '15 December 2026',
    version: '2.13',
    label: 'Fix',
    labelColor: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300',
    changes: [
      'Medicare levy: the top of the low-income shade-in range is now $35,013, as published by the ATO, instead of $35,014. The calculator, home page, methodology, glossary and marginal rate guide use the corrected figure. The change only affects a taxable income of exactly $35,014, by a few cents. We also now say where the thresholds come from: they are the ATO’s latest published figures (2025-26), used as the 2026-27 estimate until the ATO publishes the new ones.',
    ],
  },
  {
    date: '10 December 2026',
    version: '2.12',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: tax on unused annual leave when you leave a job. Why the payout is taxed at your marginal rate after a resignation, when 32% applies (genuine redundancy, invalidity, early retirement and leave accrued before 18 August 1993), how ATO Schedule 7 works out the withholding, two examples of withholding against final tax for 2026-27, and working holiday makers (Schedule 15).',
    ],
  },
  {
    date: '8 December 2026',
    version: '2.11',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: the Working Australians tax offset and the 14% rate. From 1 July 2027 the rate on $18,201 to $45,000 falls from 15% to 14% and residents with work income get a new offset of up to $250. Both are law. Includes how much less tax you pay in 2027-28 at each income, who misses out (most working holiday makers) and the negative gearing and capital gains tax changes that also start on 1 July 2027.',
    ],
  },
  {
    date: '1 December 2026',
    version: '2.10',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: tax on a bonus. Why there is no special bonus rate, how employers withhold on a bonus under ATO Schedule 5 (Method A and the 47% cap), the ATO worked example, and how much of a $5,000 bonus you keep at different salaries in 2026-27.',
      'Next Year Regional Work Guarantee guide: registration opened on 1 December 2026. Added how to register in ImmiAccount (four forms, AUD 25 non-refundable fee, one registration per category), random monthly selections from 18 January 2027, the 23:59 AEDT deadline on 28 February 2027, and what happens if your first visa expires before 120 days.',
    ],
  },
  {
    date: '30 November 2026',
    version: '2.9',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: lodging your tax return before you leave Australia. Who can lodge early on paper, who must wait until July (including anyone with a HELP debt), the part-year tax-free threshold for residents who leave, refunds for working holiday makers and a checklist before you fly.',
      'Marginal vs effective tax rate guide: the marginal rate at every income level from $0, and what it means for a bonus, a HELP debt, a deduction and the Medicare levy surcharge threshold.',
      'Tax on a second job guide: a worked example with a HELP debt ($85,000 job plus a $15,000 casual job), a checklist before you start and common mistakes.',
      'Medicare levy and surcharge guide: surcharge examples by income tier, Lifetime Health Cover loading and common mistakes.',
      'Tax deductions for employees guide: the 2026-27 record-keeping changes (the $300 no-receipt allowance, the $150 laundry limit and the award transport exemption end on 1 July 2026), three examples comparing the $1,000 standard deduction with itemised claims, and common mistakes.',
    ],
  },
  {
    date: '30 November 2026',
    version: '2.8',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'Salary pages: the 17 pages that only repeated the same template with different figures (for example $45,000 or $200,000) have been retired and now redirect to the salary table, which still lists every amount from $30,000 to $300,000. The eight salary pages with worked examples stay.',
      'About page: new section on how each page is checked (one calculation file, sources linked on every guide, changes recorded here, no paid links).',
      'Tax brackets page: new table of weekly, fortnightly and monthly tax for common salaries in 2026-27, with why a payslip can differ slightly (the ATO withholding tables) and links to the ATO fortnightly tax table and tax withheld calculator.',
    ],
  },
  {
    date: '23 November 2026',
    version: '2.7',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'Next Year Regional Work Guarantee guide updated with the Home Affairs details: the second visa needs 120 days of specified work from 1 March 2027 (88 until then), and the process covers both the 417 and 462 visas. The 88 days tracker and guides now say the same.',
      'Tax return deadline guide: new table of late lodgement penalties by 28-day period, how to ask the ATO to remove a penalty, and what to do if you have missed the date.',
    ],
  },
  {
    date: '18 November 2026',
    version: '2.6',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'New guide: the Next Year Regional Work Guarantee for second and third working holiday visas (announced 17 November 2026), with the key dates and what has not been published yet. The 88 days tracker, the 88 days guide and the third visa guide now flag the change.',
      'New guide: what the 2026-27 national minimum wage leaves after tax ($869.80 a week full-time), with part-time, casual and working holiday examples.',
      'Tax return deadline guide: the late lodgement penalty now shows dollar amounts ($364 per penalty unit from 1 July 2026, up to $1,820).',
      'A cookie banner now asks for consent before any Google AdSense script loads.',
    ],
  },
  {
    date: '16 November 2026',
    version: '2.5',
    label: 'Update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'Privacy policy updated to match the services the site actually uses: Cloudflare Web Analytics is now listed, Google Analytics is removed, cookies are described as used only by Google AdSense advertising (after consent where the law requires it), and contact is by email.',
    ],
  },
  {
    date: '13 November 2026',
    version: '2.4',
    label: 'Fix',
    labelColor: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300',
    changes: [
      'Medicare levy is now applied to taxable income after deductions and salary sacrifice, instead of gross salary. The Medicare Levy Surcharge uses income for surcharge purposes (taxable income plus salary sacrifice). Scenario figures on the salary pages (work deduction and salary sacrifice) are updated: for example at $80,000 a $1,000 deduction now adds $320 to take-home pay (was $300) and a $5,000 salary sacrifice lowers it by $3,400 (was $3,500). Base take-home pay with no deduction or sacrifice is unchanged.',
      'Footer and header wording clarified: HELP thresholds are the ATO published 2026–27 figures; the Medicare low-income thresholds ($28,011 and $35,014) are marked as estimates until confirmed.',
    ],
  },
  {
    date: 'November 2026',
    version: '2.3',
    label: 'Fix',
    labelColor: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300',
    changes: [
      'Resident tax rates: several pages said the 19% rate on $18,201–$45,000 was cut to 15% for 2026-27 and quoted a saving of up to $804 a year. The ATO table shows the rate was already 16% in 2025-26, so the 2026-27 cut is from 16% to 15% and the saving is up to $268 a year. The homepage, the homepage FAQ, the tax brackets page, the methodology page, the glossary and the bracket tables now say this. The calculator itself already used the correct 2026-27 figures.',
    ],
  },
  {
    date: 'October 2026',
    version: '2.2',
    label: 'Fix',
    labelColor: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300',
    changes: [
      'HECS/HELP: the homepage FAQ, the homepage quick-facts panel, the glossary and the About page still described the old system (first threshold about $58,518, rates from 1% to 10% on the whole income). They now show the ATO 2026-27 table: nil up to $69,528, 15c for each $1 above that up to $129,717, then $9,028 plus 17c for each $1 up to $186,050, and a flat 10% of total repayment income above $186,050.',
      'The calculator and the HECS-HELP page already used these figures. The 2026-27 thresholds are no longer estimates: they were checked against the ATO table (page updated 30 June 2026).',
      'The HECS notes in v2.0 and v1.3 below are superseded by this entry: the repayment has been marginal since 1 July 2025, except for the flat 10% top band.',
    ],
  },
  {
    date: 'October 2026',
    version: '2.1',
    label: 'Fix',
    labelColor: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300',
    changes: [
      'Salary pages: the comparison with typical earnings used an unsourced figure of $90,000. It now uses the ABS average full-time adult ordinary time earnings for May 2026 ($2,083.70 a week, about $108,352 a year) and says "average", because the ABS figure is a mean, not a median.',
      'Methodology: added the ABS Average Weekly Earnings release to the list of primary sources.',
    ],
  },
  {
    date: 'July 2026',
    version: '2.0',
    label: 'Major update',
    labelColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
    changes: [
      'Updated all resident, non-resident, and working holiday maker tax rates for 2026-27.',
      'Updated the resident rate on $18,201–$45,000 to 15% from 1 July 2026 (see the November 2026 correction above for the 2025-26 comparison).',
      'Checked working holiday maker rates for 2026-27 against ATO Schedule 15: 15% to $45,000, then 30%, 37% and 45% (the 30% rate has applied since 2024-25).',
      'Updated Superannuation Guarantee rate to 12% (effective 1 July 2025).',
      'Added Working Holiday Maker dedicated page and calculator.',
      'Added salary sacrifice input (pre-tax super contributions).',
      'Updated HECS/HELP repayment thresholds (estimated from 2024-25 + CPI indexation — pending ATO confirmation of final 2026-27 figures).',
      'Added Medicare Levy Surcharge (MLS) thresholds for 2026-27.',
      'Added Methodology, About, Tax Disclaimer, Glossary, Changelog, and Contact pages.',
      'Improved accessibility: skip-to-content link, ARIA labels, live region for calculator results.',
      'Updated structured data (JSON-LD) for homepage, tax brackets, and working holiday maker pages.',
    ],
  },
  {
    date: 'October 2025',
    version: '1.3',
    label: 'Fix',
    labelColor: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300',
    changes: [
      'Fixed HECS/HELP repayment calculation: repayment is now correctly applied to total repayment income (not marginal). Previously overstated for some income bands.',
      'Corrected LITO phase-out formula: second phase-out step now starts correctly at $45,001.',
    ],
  },
  {
    date: 'July 2025',
    version: '1.2',
    label: 'Update',
    labelColor: 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300',
    changes: [
      'Added non-resident tax residency option.',
      'Added salary pages for 25 common income amounts.',
      'Added tax brackets reference page.',
      'Added sitemap.xml and robots.txt.',
    ],
  },
  {
    date: 'July 2024',
    version: '1.0',
    label: 'Launch',
    labelColor: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300',
    changes: [
      'Initial launch of auincometax.com for the 2024-25 financial year.',
      'Resident income tax, Medicare Levy, HECS/HELP, and employer super calculations.',
      'Weekly, fortnightly, monthly, and annual period toggles.',
    ],
  },
];

export default function ChangelogPage() {
  return (
    <main className="min-h-screen">
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Changelog</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Updates, corrections, and improvements to auincometax.com.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-700" aria-hidden="true" />

          <div className="space-y-10">
            {ENTRIES.map(({ date, version, label, labelColor, changes }) => (
              <div key={version} className="relative pl-8">
                {/* Timeline dot */}
                <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-white dark:bg-slate-900 border-2 border-blue-500" aria-hidden="true" />

                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">v{version}</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${labelColor}`}>{label}</span>
                  <span className="text-xs text-slate-400">{date}</span>
                </div>

                <ul className="space-y-2">
                  {changes.map((change, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                      <span className="text-slate-400 flex-shrink-0 mt-0.5">–</span>
                      {change}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-xs text-slate-400 text-center">
          Found an error? <a href="/contact" className="text-blue-500 hover:underline">Contact us</a> with the correct ATO source.
        </div>
      </div>
    </main>
  );
}
