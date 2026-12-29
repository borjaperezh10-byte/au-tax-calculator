import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from '../lib/tax.ts';

const net = (s: number, ded = 0, sac = 0) =>
  Math.round(calculate(s, true, false, true, ded, sac).netIncome);

test('base and scenarios apply Medicare to taxable income', () => {
  assert.equal(net(80_000), 63_880);
  assert.equal(net(80_000, 1_000), 64_200);
  assert.equal(net(80_000, 0, 5_000), 60_480);
  assert.equal(net(50_000, 1_000), 44_065);
  assert.equal(net(30_000, 1_000), 28_981);
  assert.equal(net(140_000, 0, 5_000), 101_280);
});

test('MLS: salary sacrifice counts for the tier but is not charged', async () => {
  const { calcMLS } = await import('../lib/tax.ts');
  const mls = (s: number, ded = 0, sac = 0) => calculate(s, true, false, false, ded, sac).medicareLevySurcharge;
  assert.equal(mls(110_000), 1_100);
  // Income for MLS purposes stays at 110,000 (tier 1); 1% is charged on the 100,000 of taxable income.
  assert.equal(mls(110_000, 0, 10_000), 1_000);
  // 130,000 is tier 2 even though taxable income (120,000) alone would be tier 1.
  assert.equal(mls(130_000, 0, 10_000), 1_500);
  // A deduction lowers both amounts: 104,000 is under the threshold.
  assert.equal(mls(106_000, 2_000), 0);
  assert.equal(mls(105_000), 0);
  // ATO example (Tom): taxable income 90,000 plus reportable fringe benefits 27,000 = 1,170.
  assert.equal(calcMLS(117_000, 'resident', false), 1_170);
});

test('tax cuts: resident scale matches the ATO base amounts for 2025-26 and 2026-27', async () => {
  const { calcResidentIncomeTax } = await import('../lib/tax.ts');
  const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.005, `${a} vs ${b}`);
  near(calcResidentIncomeTax(45_000, 0.16), 4_288);
  near(calcResidentIncomeTax(135_000, 0.16), 31_288);
  near(calcResidentIncomeTax(190_000, 0.16), 51_638);
  near(calcResidentIncomeTax(45_000), 4_020);
  near(calcResidentIncomeTax(135_000), 31_020);
  near(calcResidentIncomeTax(190_000), 51_370);
});

test('tax cuts: savings match the Budget 2026-27 explainer cameos', async () => {
  const { compareTaxCuts } = await import('../lib/tax.ts');
  // [salary, 2027-28 less 2026-27 without the deduction, value of the $1,000 deduction in 2027-28]
  const cameos = [[30_000, 368, 240], [49_296, 518, 335], [50_000, 518, 335], [74_100, 518, 320], [90_000, 518, 320], [200_000, 518, 470]];
  for (const [salary, step, deduction] of cameos) {
    const [, y27, y28] = compareTaxCuts({ salary, workExpenses: 0, help: false });
    assert.equal(Math.round(y28.saving.rate + y28.saving.wato - y27.saving.rate), step);
    assert.equal(Math.round(y28.saving.deduction), deduction);
  }
});

test('tax cuts: 2026-27 agrees with the main calculator', async () => {
  const { compareTaxCuts } = await import('../lib/tax.ts');
  for (const salary of [20_000, 31_000, 50_000, 80_000, 140_000, 250_000]) {
    const main = calculate(salary, true, true, true, 1_000);
    const y = compareTaxCuts({ salary, workExpenses: 0, help: true })[1];
    assert.ok(Math.abs(y.takeHome - main.netIncome) < 0.005, `${salary}`);
  }
});

test('tax cuts: standard deduction, WATO and HELP rules', async () => {
  const { compareTaxCuts } = await import('../lib/tax.ts');
  const at = (salary: number, workExpenses: number, help = false) => compareTaxCuts({ salary, workExpenses, help });
  // Own expenses below $1,000: only the gap is new. Above it: own claim, no gain.
  assert.equal(Math.round(at(80_000, 300)[1].saving.deduction), 224);
  const big = at(80_000, 1_500)[1];
  assert.equal(big.deduction, 1_500);
  assert.equal(big.usesStandardDeduction, false);
  assert.equal(big.saving.deduction, 0);
  assert.equal(at(400, 0)[1].deduction, 400);
  // Effective tax-free threshold with LITO and WATO in the Budget explainer: $24,985
  const taxAt = (taxable: number) => at(taxable + 1_000, 0)[2].incomeTax;
  assert.equal(taxAt(24_985), 0);
  assert.ok(taxAt(24_995) > 0);
  // Never a negative tax or a refund of the offset
  assert.equal(at(20_000, 0)[2].saving.total, at(20_000, 0)[0].totalTax);
  // HELP 2025-26 (ATO Table 2) and 2026-27 (Table 1), on taxable income
  assert.deepEqual(at(101_000, 1_000, true).map(y => y.help), [4_950, 4_571, 4_571]);
  assert.equal(at(0, 0, true)[2].takeHome, 0);
});

test('LISTO: 15% of concessional contributions, capped, with a cliff at the threshold', async () => {
  const { calcLISTO } = await import('../lib/tax.ts');
  // ATO example (Julie): ATI $31,000, contributions $3,360 -> $500 maximum
  assert.equal(calcLISTO(31_000, 3_360), 500);
  assert.equal(calcLISTO(20_000, 2_400), 360);
  assert.equal(calcLISTO(37_000, 4_440), 500);
  assert.equal(calcLISTO(37_001, 4_440), 0);
  assert.equal(calcLISTO(5_000, 50), 10);
  assert.equal(calcLISTO(45_000, 5_400, '2027-28'), 810);
  assert.equal(calcLISTO(45_001, 5_400, '2027-28'), 0);
});

test('genuine redundancy and ETP tax match ATO Schedule 11 (2026-27)', async () => {
  const { genuineRedundancyTaxFreeLimit, splitGenuineRedundancy, calcEtpTax } = await import('../lib/tax.ts');
  assert.equal(genuineRedundancyTaxFreeLimit(0), 13_598);
  assert.equal(genuineRedundancyTaxFreeLimit(10), 81_608);
  assert.deepEqual(splitGenuineRedundancy(70_000, 3), { taxFree: 34_001, etp: 35_999 });
  // ATO Schedule 11 example 1: $45,000 redundancy ETP under preservation age -> $14,400
  assert.equal(calcEtpTax(45_000, { reachedPreservationAge: false, excluded: true }), 14_400);
  // ATO Schedule 11 example 3: $120,000, whole-of-income cap reduced to $80,000 -> $44,400
  assert.equal(calcEtpTax(120_000, { reachedPreservationAge: false, excluded: false, otherTaxableIncome: 100_000 }), 44_400);
  assert.equal(Math.round(calcEtpTax(10_000, { reachedPreservationAge: true, excluded: true })), 1_700);
});

test('Medicare levy shade-in ends at the ATO threshold of $35,013', async () => {
  const { calcMedicareLevy } = await import('../lib/tax.ts');
  assert.equal(calcMedicareLevy(28_011, 'resident'), 0);
  assert.equal(Math.round(calcMedicareLevy(35_013, 'resident') * 100), 70_020);
  assert.equal(Math.round(calcMedicareLevy(35_014, 'resident') * 100), 70_028);
  assert.equal(calcMedicareLevy(80_000, 'working-holiday'), 0);
});

// ATO Schedule 1 (LI 2026/18) sample data: [earnings, scale 1, 2, 3, 5, 6]
const WEEKLY_SAMPLES = [
  [116, 17, 0, 35, 0, 0], [187, 28, 0, 56, 0, 0], [188, 28, 0, 56, 0, 0],
  [361, 64, 0, 108, 0, 0], [362, 65, 0, 109, 0, 0], [370, 66, 1, 111, 1, 1],
  [514, 92, 23, 154, 23, 23], [538, 100, 27, 161, 27, 27], [672, 143, 60, 202, 47, 47],
  [721, 159, 68, 216, 54, 54], [907, 219, 108, 272, 90, 90], [931, 227, 116, 279, 97, 98],
  [932, 227, 116, 280, 97, 98], [1134, 292, 181, 340, 158, 170], [1282, 339, 229, 385, 203, 216],
  [1845, 519, 409, 553, 372, 391], [2246, 647, 537, 674, 492, 515], [2491, 743, 616, 747, 566, 591],
  [2596, 784, 649, 779, 597, 623], [2899, 902, 768, 891, 710, 739], [3302, 1059, 925, 1040, 859, 892],
  [3303, 1060, 925, 1041, 859, 892], [3652, 1224, 1061, 1170, 988, 1025], [3653, 1224, 1062, 1170, 989, 1025],
] as const;
const FORTNIGHTLY_SAMPLES = [
  [232, 34, 0, 70, 0, 0], [724, 130, 0, 218, 0, 0], [740, 132, 2, 222, 2, 2],
  [1076, 200, 54, 322, 54, 54], [1344, 286, 120, 404, 94, 94], [1862, 454, 232, 558, 194, 196],
  [2268, 584, 362, 680, 316, 340], [3690, 1038, 818, 1106, 744, 782], [4492, 1294, 1074, 1348, 984, 1030],
  [5306, 1612, 1344, 1600, 1238, 1290], [6606, 2120, 1850, 2082, 1718, 1784], [7306, 2448, 2124, 2340, 1978, 2050],
] as const;

test('PAYG withholding matches ATO Schedule 1 sample data (2026-27)', async () => {
  const { calcScaleWithholding } = await import('../lib/tax.ts');
  const scales = [1, 2, 3, 5, 6] as const;
  for (const [period, rows] of [['weekly', WEEKLY_SAMPLES], ['fortnightly', FORTNIGHTLY_SAMPLES]] as const) {
    for (const [gross, ...expected] of rows) {
      scales.forEach((scale, i) => {
        assert.equal(calcScaleWithholding(gross, period, scale), expected[i], `${period} ${gross} scale ${scale}`);
      });
    }
  }
});

test('HELP component and WHM withholding match ATO Schedules 8 and 15 examples', async () => {
  const { calcStslWithholding, calcWhmWithholding, calcWithholdingRow, payTableAmounts } = await import('../lib/tax.ts');
  assert.equal(calcStslWithholding(2_608.36, 'weekly', true), 193);
  assert.equal(calcStslWithholding(4_409.75, 'fortnightly', true), 260);
  assert.equal(calcStslWithholding(1_336, 'weekly', true), 0);
  assert.equal(calcWhmWithholding(680.7), 102);
  assert.equal(calcWhmWithholding(2_825.75), 424);
  const row = calcWithholdingRow(3_000, 'fortnightly', { residency: 'resident', taxFreeThreshold: true, medicare: true, help: false });
  assert.equal(row.taxWithheld, 598); // x = 1,500.99: 0.32x − 181.7319 = 298.58 → 299 × 2
  assert.equal(row.net, 2_402);
  assert.equal(row.super, 360);
  assert.equal(payTableAmounts('fortnightly').length, 67);
  assert.equal(payTableAmounts('weekly').length, 71);
});

test('Payday Super: qualifying earnings, cap and ATO due-date example', async () => {
  const { calcQualifyingEarnings, paydaySuperDueDate, MAX_CONTRIBUTION_BASE_2627 } = await import('../lib/tax.ts');
  const base = { ordinary: 3_000, loadings: 0, leave: 0, commissionsBonuses: 0, salarySacrifice: 0, overtime: 0, reimbursements: 0, unusedLeaveOnTermination: 0, qeYearToDate: 0 };
  assert.equal(calcQualifyingEarnings(base).superGuarantee, 360);
  const r = calcQualifyingEarnings({ ...base, loadings: 250, overtime: 400, reimbursements: 80, salarySacrifice: 200 });
  assert.equal(r.qualifyingEarnings, 3_250);
  assert.equal(r.excluded, 480);
  assert.equal(r.superGuarantee, 390);
  assert.equal(r.totalToFund, 590);
  // ATO maximum contributions base example: $100,000 bonus, only $64,580 below the cap
  const capped = calcQualifyingEarnings({ ...base, ordinary: 0, commissionsBonuses: 100_000, qeYearToDate: MAX_CONTRIBUTION_BASE_2627 - 64_580 });
  assert.equal(capped.qeForSg, 64_580);
  assert.equal(capped.superGuarantee, 7_749.6);
  assert.ok(capped.capReached);
  // ATO payment deadlines, example 1 (Hannah): NT Picnic Day is not a business day
  assert.equal(paydaySuperDueDate('2026-07-09', true), '2026-08-07');
  assert.equal(paydaySuperDueDate('2026-07-30', false), '2026-08-11');
  // Christmas: paid Thu 24 Dec 2026, 25 and 28 Dec and 1 Jan are not business days
  assert.equal(paydaySuperDueDate('2026-12-24', false), '2027-01-07');
});

// ---- /admin dashboard helpers (lib/admin-metrics.ts) ----
import {
  aggregateClusters,
  bandDistribution,
  beforeAfter,
  clusterOf,
  compareKeyed,
  isExternalReferrer,
  pathOf,
  positionBand,
} from '../lib/admin-metrics.ts';

test('admin: position bands', () => {
  assert.equal(positionBand(1), '1-3');
  assert.equal(positionBand(3.4), '1-3');
  assert.equal(positionBand(3.5), '4-10');
  assert.equal(positionBand(10.4), '4-10');
  assert.equal(positionBand(11), '11-30');
  assert.equal(positionBand(31), '31+');
  const d = bandDistribution([
    { key: 'a', clicks: 1, impressions: 10, position: 2 },
    { key: 'b', clicks: 0, impressions: 5, position: 8 },
    { key: 'c', clicks: 0, impressions: 7, position: 9 },
    { key: 'd', clicks: 0, impressions: 3, position: 45 },
  ]);
  assert.deepEqual(d['4-10'], { queries: 2, impressions: 12, clicks: 0 });
  assert.equal(d['31+'].queries, 1);
  assert.equal(d['11-30'].queries, 0);
});

test('admin: URL clusters and paths', () => {
  assert.equal(pathOf('https://www.auincometax.com/guides/tax-on-a-bonus/'), '/guides/tax-on-a-bonus');
  assert.equal(pathOf('https://www.auincometax.com'), '/');
  assert.equal(pathOf('/salary/90000?x=1'), '/salary/90000');
  assert.equal(clusterOf('https://www.auincometax.com/salary/90000'), 'Salary pages');
  assert.equal(clusterOf('/hourly/30'), 'Hourly pages');
  assert.equal(clusterOf('/guides'), 'Guides');
  assert.equal(clusterOf('https://www.auincometax.com/'), 'Calculators and tables');
  assert.equal(clusterOf('/fortnightly-tax-table'), 'Calculators and tables');
  assert.equal(clusterOf('/privacy-policy'), 'Other');
  const c = aggregateClusters([
    { key: 'https://www.auincometax.com/guides/a', clicks: 2, impressions: 10, position: 10 },
    { key: 'https://www.auincometax.com/guides/b', clicks: 0, impressions: 30, position: 20 },
  ]);
  assert.equal(c.Guides.pages, 2);
  assert.equal(c.Guides.impressions, 40);
  assert.equal(c.Guides.position, 17.5);
});

test('admin: 7-day movers', () => {
  const m = compareKeyed(
    [
      { key: 'up', clicks: 1, impressions: 20, position: 8 },
      { key: 'new', clicks: 0, impressions: 6, position: 30 },
      { key: 'tiny', clicks: 0, impressions: 1, position: 5 },
    ],
    [
      { key: 'up', clicks: 0, impressions: 10, position: 12 },
      { key: 'gone', clicks: 0, impressions: 4, position: 50 },
    ],
    3,
  );
  const by = Object.fromEntries(m.map((x) => [x.key, x]));
  assert.equal(by.up.positionGain, 4);
  assert.equal(by.up.impressionsDelta, 10);
  assert.equal(by.new.prev, null);
  assert.equal(by.gone.cur, null);
  assert.equal(by.tiny, undefined);
});

test('admin: before/after a milestone', () => {
  const rows = ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04'].map((date, i) => ({
    date,
    clicks: i,
    impressions: 10,
    position: 20 - i,
  }));
  const r = beforeAfter(rows, '2026-12-03', 2, '2026-12-04');
  assert.equal(r.before.clicks, 1);
  assert.equal(r.after.clicks, 5);
  assert.equal(r.before.position, 19.5);
  assert.equal(r.complete, true);
  const partial = beforeAfter(rows, '2026-12-04', 14, '2026-12-04');
  assert.equal(partial.complete, false);
  assert.equal(partial.afterDays, 1);
});

test('admin: external referrers', () => {
  assert.equal(isExternalReferrer('www.google.com'), false);
  assert.equal(isExternalReferrer('google.com.au'), false);
  assert.equal(isExternalReferrer('www.auincometax.com'), false);
  assert.equal(isExternalReferrer(''), false);
  assert.equal(isExternalReferrer('www.reddit.com'), true);
  assert.equal(isExternalReferrer('bing.com'), true);
});

// ---- 2027 transition check (lib/transition-check.ts) ----
import { checkTransition, type TransitionInput } from '../lib/transition-check.ts';

const TODAY = '2026-12-22'; // 68 days before 28 February 2027
const base: TransitionInput = {
  daysDone: 45, hoursPerWeek: 38, fullTimeHours: 38, lodgeDate: '2027-02-28', firstDay: '', visaExpiry: '',
};
const check = (patch: Partial<TransitionInput>, today = TODAY) => checkTransition({ ...base, ...patch }, today);

test('transition: full-time worker makes the 88-day cutoff', () => {
  const r = check({});
  assert.equal(r?.verdict, 'on-track');
  assert.equal(r?.finish88, '2027-02-03'); // 43 more days
  assert.equal(r?.remaining120, 75);
  assert.equal(r?.daysByCutoff, 113);
});

test('transition: exactly 88 on 28 February is in, one day short is out', () => {
  assert.equal(check({ daysDone: 20 })?.finish88, '2027-02-28');
  assert.equal(check({ daysDone: 20 })?.verdict, 'on-track');
  assert.equal(check({ daysDone: 19 })?.verdict, 'needs-120');
  assert.equal(check({ daysDone: 19 })?.daysByCutoff, 87);
});

test('transition: Home Affairs example, 88 days done need 32 more for 120', () => {
  const r = check({ daysDone: 88, lodgeDate: '2027-03-01' });
  assert.equal(r?.verdict, 'move-date');
  assert.equal(r?.remaining88, 0);
  assert.equal(r?.remaining120, 32);
});

test('transition: planned date before the days are complete', () => {
  assert.equal(check({ lodgeDate: '2027-02-02' })?.verdict, 'move-date');
  assert.equal(check({ lodgeDate: '2027-02-03' })?.verdict, 'on-track');
});

test('transition: part-time counts in proportion and overtime adds nothing', () => {
  const half = check({ hoursPerWeek: 19 });
  assert.equal(half?.daysByCutoff, 79);
  assert.equal(half?.verdict, 'needs-120');
  assert.equal(check({ hoursPerWeek: 60 })?.finish88, check({})?.finish88);
});

test('transition: three calendar month minimum', () => {
  const held = check({ daysDone: 20, firstDay: '2026-12-03' });
  assert.equal(held?.finish88, '2027-03-02');
  assert.equal(held?.verdict, 'needs-120');
  assert.equal(held?.heldByMinimumPeriod, true);
  assert.equal(check({ daysDone: 22, firstDay: '2026-12-01' })?.verdict, 'on-track');
});

test('transition: visa expiry, no hours, after the cutoff and bad input', () => {
  assert.equal(check({ visaExpiry: '2027-02-10' })?.expiresBefore120, true);
  assert.equal(check({ visaExpiry: '2027-02-10' })?.expiresBefore88, false);
  assert.equal(check({ hoursPerWeek: 0 })?.finish88, null);
  assert.equal(check({ hoursPerWeek: 0 })?.verdict, 'needs-120');
  assert.equal(check({ daysDone: 100, lodgeDate: '2027-03-10' }, '2027-03-01')?.verdict, 'needs-120');
  assert.equal(check({ lodgeDate: '2026-12-21' }), null);
  assert.equal(check({ fullTimeHours: 0 }), null);
});

test('hourly pay: permanent full time matches the salary calculator', async () => {
  const { calcHourlyPay } = await import('../lib/tax.ts');
  const r = calcHourlyPay({ rate: 30, hoursPerWeek: 38, weeksPaid: 52, casual: false, residency: 'resident', hecs: false });
  assert.equal(r.annual.grossIncome, 59_280);
  // By hand: tax 4,020 + 30% x 14,280 = 8,304; LITO 325 - 1.5% x 14,280 = 110.80; levy 1,185.60
  assert.equal(r.annual.netIncome.toFixed(2), '49901.20');
  assert.equal(r.netWeek.toFixed(2), '959.64');
  assert.equal(r.netHour.toFixed(2), '25.25');
  assert.equal(r.superYear.toFixed(2), '7113.60');
  assert.equal(r.loadingPerHour, 0);
});

test('hourly pay: casual loading added on top or taken out of the rate', async () => {
  const { calcHourlyPay, MIN_WAGE_HOURLY_2627, MIN_WAGE_CASUAL_HOURLY_2627 } = await import('../lib/tax.ts');
  const base = { hoursPerWeek: 38, weeksPaid: 48, casual: true, residency: 'resident' as const, hecs: false };
  const onTop = calcHourlyPay({ ...base, rate: 28 });
  const included = calcHourlyPay({ ...base, rate: 35, loadingIncluded: true });
  assert.equal(onTop.paidRate, 35);
  assert.equal(included.baseRate, 28);
  assert.equal(included.loadingPerHour, 7);
  assert.equal(onTop.annual.netIncome, included.annual.netIncome);
  assert.equal(onTop.annual.grossIncome, 63_840);
  // Fair Work: the casual minimum is the minimum wage plus 25%
  assert.equal((MIN_WAGE_HOURLY_2627 * 1.25).toFixed(2), MIN_WAGE_CASUAL_HOURLY_2627.toFixed(2));
});

test('hourly pay: working holiday rates, super cap and empty inputs', async () => {
  const { calcHourlyPay } = await import('../lib/tax.ts');
  const base = { casual: false, residency: 'resident' as const, hecs: false };
  const whm = calcHourlyPay({ ...base, rate: 30, hoursPerWeek: 38, weeksPaid: 26, residency: 'working-holiday' });
  assert.equal(whm.annual.netIncome.toFixed(2), (29_640 * 0.85).toFixed(2));
  assert.equal(calcHourlyPay({ ...base, rate: 200, hoursPerWeek: 38, weeksPaid: 52 }).superYear, 270_830 * 0.12);
  const empty = calcHourlyPay({ ...base, rate: 0, hoursPerWeek: 0, weeksPaid: 0 });
  assert.equal(empty.netHour, 0);
  assert.equal(empty.netWeek, 0);
});

test('earnings percentile: ABS points are exact and the ends return null', async () => {
  const { approxEarningsPercentile } = await import('../lib/tax.ts');
  assert.equal(approxEarningsPercentile(1_425 * 52), 50);
  assert.equal(approxEarningsPercentile(3_000 * 52), 90);
  assert.equal(Math.round(approxEarningsPercentile(90_000)!), 61);
  assert.equal(approxEarningsPercentile(20_000), null);
  assert.equal(approxEarningsPercentile(200_000), null);
});

test('embed widget: same yearly tax as the main calculator, spread over the pays', async () => {
  const { calcEmbedPay } = await import('../lib/tax.ts');
  const base = { hoursPerWeek: 38, weeksPaid: 52, residency: 'resident', hecs: true } as const;
  const year = calcEmbedPay({ ...base, amount: 80_000, per: 'annual' });
  const main = calculate(80_000, 'resident', true, true);
  assert.equal(year.period.net, main.netIncome);
  assert.equal(Math.round(year.year.hecs), 1_571); // 15% of 80,000 − 69,528
  assert.equal(year.year.super, 9_600);
  const fortnight = calcEmbedPay({ ...base, amount: 80_000 / 26, per: 'fortnightly' });
  assert.ok(Math.abs(fortnight.period.net * 26 - main.netIncome) < 0.01);
});

test('embed widget: working holiday pay by the hour uses the weeks worked', async () => {
  const { calcEmbedPay } = await import('../lib/tax.ts');
  const whm = { amount: 30, per: 'hour', hoursPerWeek: 38, residency: 'working-holiday', hecs: false } as const;
  const half = calcEmbedPay({ ...whm, weeksPaid: 26 }); // $29,640, all at 15%
  assert.equal(half.shownPer, 'weekly');
  assert.ok(Math.abs(half.period.net - 969) < 0.01);
  const full = calcEmbedPay({ ...whm, weeksPaid: 52 }); // $59,280: 6,750 + 30% of 14,280
  assert.ok(Math.abs(full.year.tax - 11_034) < 0.01);
  assert.deepEqual(calcEmbedPay({ ...whm, weeksPaid: 0 }).period, { gross: 0, net: 0, tax: 0, hecs: 0, super: 0 });
});

test('withholding: $1,500 a week and a pay between two table rows', async () => {
  const { calcWithholdingRow } = await import('../lib/tax.ts');
  const resident = { residency: 'resident', taxFreeThreshold: true, medicare: true, help: false } as const;
  const week = (gross: number, o: object = {}) => calcWithholdingRow(gross, 'weekly', { ...resident, ...o });
  assert.equal(week(1_500).taxWithheld, 299);
  assert.equal(week(1_500, { help: true }).help, 25);
  assert.equal(week(1_500, { taxFreeThreshold: false }).taxWithheld, 409);
  assert.equal(week(1_500, { residency: 'foreign', taxFreeThreshold: false, medicare: false }).taxWithheld, 450);
  assert.equal(week(1_500, { residency: 'whm', taxFreeThreshold: false, medicare: false }).taxWithheld, 225);
  assert.equal(week(1_127).net, 948);
  assert.equal(week(0).taxWithheld, 0);
});

test('DASP: ATO rates by component and visa', async () => {
  const { calcDasp, superFromWages } = await import('../lib/tax.ts');
  assert.deepEqual(calcDasp({ taxFree: 0, taxed: 4_800, untaxed: 0, whm: true }), { payment: 4_800, tax: 3_120, net: 1_680 });
  assert.deepEqual(calcDasp({ taxFree: 0, taxed: 4_800, untaxed: 0, whm: false }), { payment: 4_800, tax: 1_680, net: 3_120 });
  assert.deepEqual(calcDasp({ taxFree: 1_000, taxed: 4_000, untaxed: 0, whm: true }), { payment: 5_000, tax: 2_600, net: 2_400 });
  assert.equal(calcDasp({ taxFree: 0, taxed: 0, untaxed: 1_000, whm: false }).tax, 450);
  assert.equal(calcDasp({ taxFree: 0, taxed: 0, untaxed: 1_000, whm: true }).tax, 650);
  assert.deepEqual(calcDasp({ taxFree: -5, taxed: NaN, untaxed: 0, whm: true }), { payment: 0, tax: 0, net: 0 });
  // $40,000 of wages: $4,800 paid in, $720 contributions tax, $4,080 left
  assert.deepEqual(superFromWages(40_000), { contributions: 4_800, balance: 4_080 });
});
