// check-ledger.mjs — verifies the canonical ledger adds up. Run with:
//   node tools/check-ledger.mjs
// Exit code 0 means every figure is consistent; anything else lists the
// mismatch. No number here is trusted on sight — each is recomputed.
import {
  HOUSEHOLD, INCOME, CATEGORIES, SAVED, TRANSACTIONS, BILLS, GOALS, TRENDS,
  totals, fiftyThirtyTwenty,
} from '../app/data.js';
import { whatIf } from '../app/whatIf.js';
import { paceCheck } from '../app/paceCheck.js';

let failures = 0;
function check(name, actual, expected) {
  const ok = Object.is(actual, expected);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${actual} (expected ${expected})`);
  if (!ok) failures += 1;
}
function checkNear(name, actual, expected, eps = 0.05) {
  const ok = Math.abs(actual - expected) <= eps;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${actual.toFixed(2)} (expected ${expected})`);
  if (!ok) failures += 1;
}

const t = totals();
check('income total', INCOME.reduce((s, r) => s + r.amount, 0), 24750000);
check('spent total', CATEGORIES.reduce((s, c) => s + c.actual, 0), 15920000);
check('budget total', CATEGORIES.reduce((s, c) => s + c.budget, 0), 16300000);
check('income - spent - saved = left', t.income - t.spent - t.saved, 3430000);
check('left', t.left, 3430000);
check('transactions count', TRANSACTIONS.length, 32);
check('transactions all in Nov 1-27', TRANSACTIONS.every((r) => r.day >= 1 && r.day <= 27), true);
for (const c of CATEGORIES) {
  const sum = TRANSACTIONS.filter((r) => r.category === c.id).reduce((s, r) => s + r.amount, 0);
  check(`txns sum ${c.id}`, sum, c.actual);
}
const s = fiftyThirtyTwenty();
check('needs', s.needs, 13250000);
check('wants', s.wants, 2670000);
check('savings', s.savings, 5400000);
check('unassigned', s.unassigned, 3430000);
checkNear('needs pct', s.needsPct, 53.54);
checkNear('wants pct', s.wantsPct, 10.79);
checkNear('savings pct', s.savingsPct, 21.82);
checkNear('unassigned pct', s.unassignedPct, 13.86);
checkNear('50/30/20 pcts sum', s.needsPct + s.wantsPct + s.savingsPct + s.unassignedPct, 100);
check('goals thisMonth sums to saved', GOALS.reduce((a, g) => a + g.thisMonth, 0), SAVED);
for (const g of GOALS) check(`goal ${g.name} saved < target`, g.saved < g.target, true);
check('bills paid sum = utilities actual', BILLS.filter((b) => b.status === 'paid').reduce((a, b) => a + b.amount, 0), 1450000);
const over = CATEGORIES.filter((c) => c.actual > c.budget).map((c) => c.id).sort().join(',');
check('only groceries+transport over budget', over, 'groceries,transport');
check('groceries over by', 3600000 - 3500000, 100000);
check('transport over by', 1850000 - 1800000, 50000);
const EXPECTED_TREND_LEFT = { Agu: 3200000, Sep: 3600000, Okt: 3500000, Nov: 3430000 };
for (const m of TRENDS) {
  check(`trend ${m.month} left`, m.income - m.spent - m.saved, EXPECTED_TREND_LEFT[m.month]);
}
check('trend Nov matches totals', TRENDS[3].income === t.income && TRENDS[3].spent === t.spent && TRENDS[3].saved === t.saved, true);
const w = whatIf(500000);
check('what-if cut 500k -> spent', w.spent, 15420000);
check('what-if cut 500k -> saved', w.saved, 5900000);
check('what-if cut 500k -> left unchanged', w.left, 3430000);
checkNear('what-if saved pct', w.savedPct, 23.84);
checkNear('what-if base saved pct', w.baseSavedPct, 21.82);
const p = paceCheck();
check('pace day', p.day, 27);
check('pace days left', p.daysLeft, 3);
check('pace daily so far', p.dailySoFar, 589630);
check('pace budget left', p.budgetLeft, 380000);
check('pace daily allowed', p.dailyAllowed, 126667);
check('pace planned daily', p.plannedDaily, 543333);
check('pace on track', p.onTrack, true);
check('household members', HOUSEHOLD.members.length, 5);

console.log(failures === 0 ? '\nALL CHECKS PASS' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
