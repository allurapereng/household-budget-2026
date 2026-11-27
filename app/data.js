// Satu Atap — the household ledger. One source of truth for every figure the
// site shows: income, spending by category, bills, goals and the four-month
// trend. Every number below is hand-checked so it adds up: the category
// actuals sum to the month's spending, the transactions sum to their
// category, and income minus spending minus saving equals what is left.
// Nothing here is fetched; the site reads only this file.

export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  city: 'Yogyakarta',
  month: 'November 2026',
  dayOfMonth: 27,
  daysInMonth: 30,
  members: [
    { name: 'Budi', age: 58, role: 'pensiun' },
    { name: 'Sari', age: 55, role: 'pengatur rumah' },
    { name: 'Agus', age: 30, role: 'gaji' },
    { name: 'Dewi', age: 28, role: 'freelance' },
    { name: 'Nara', age: 7, role: 'anak' },
  ],
  story:
    'Keluarga Santoso — Yogyakarta. Budi, Sari, Agus, Dewi, dan Nara (7) — tiga generasi, satu atap, satu anggaran. Setiap rupiah ada tugasnya.',
};

// Income for November 2026. 14.000.000 + 6.250.000 + 4.500.000 = 24.750.000.
export const INCOME = [
  { source: 'Gaji Agus', who: 'Agus', amount: 14000000, note: 'gajian tanggal 25' },
  { source: 'Freelance Dewi', who: 'Dewi', amount: 6250000, note: '3 proyek selesai' },
  { source: 'Pensiun Budi', who: 'Budi', amount: 4500000, note: 'masuk tanggal 1' },
];

// Spending by category, November 2026. Actuals sum to 15.920.000.
export const CATEGORIES = [
  { id: 'housing', name: 'Rumah', actual: 4800000, budget: 4800000 },
  { id: 'groceries', name: 'Belanja harian', actual: 3600000, budget: 3500000 },
  { id: 'utilities', name: 'Listrik, air & internet', actual: 1450000, budget: 1500000 },
  { id: 'transport', name: 'Transport', actual: 1850000, budget: 1800000 },
  { id: 'dining', name: 'Makan di luar', actual: 1200000, budget: 1500000 },
  { id: 'health', name: 'Kesehatan', actual: 650000, budget: 700000 },
  { id: 'education', name: 'Pendidikan', actual: 900000, budget: 900000 },
  { id: 'entertainment', name: 'Hiburan', actual: 470000, budget: 600000 },
  { id: 'personal', name: 'Pribadi', actual: 500000, budget: 500000 },
  { id: 'other', name: 'Lain-lain', actual: 500000, budget: 500000 },
];

// Saved in November 2026. 24.750.000 - 15.920.000 - 5.400.000 = 3.430.000 left.
export const SAVED = 5400000;

// Every expense of 1–27 November 2026, 32 rows. The rows of each category
// add up to that category's actual above — no rounding, no estimates.
export const TRANSACTIONS = [
  { day: 1, name: 'Sewa rumah — November', category: 'housing', amount: 4800000, by: 'Budi' },
  { day: 1, name: 'SPP Nara', category: 'education', amount: 600000, by: 'Agus' },
  { day: 2, name: 'Pasar tradisional', category: 'groceries', amount: 650000, by: 'Sari' },
  { day: 3, name: 'Bensin motor', category: 'transport', amount: 350000, by: 'Agus' },
  { day: 4, name: 'Makan malam keluarga', category: 'dining', amount: 320000, by: 'Dewi' },
  { day: 5, name: 'Listrik PLN', category: 'utilities', amount: 485000, by: 'Budi' },
  { day: 5, name: 'Supermarket', category: 'groceries', amount: 580000, by: 'Sari' },
  { day: 6, name: 'Langganan streaming', category: 'entertainment', amount: 150000, by: 'Dewi' },
  { day: 7, name: 'Berobat & obat Nara', category: 'health', amount: 400000, by: 'Sari' },
  { day: 8, name: 'Bensin motor', category: 'transport', amount: 320000, by: 'Agus' },
  { day: 9, name: 'Pasar tradisional', category: 'groceries', amount: 720000, by: 'Sari' },
  { day: 9, name: 'Potong rambut', category: 'personal', amount: 120000, by: 'Agus' },
  { day: 10, name: 'Air PDAM', category: 'utilities', amount: 120000, by: 'Budi' },
  { day: 11, name: 'Warung makan', category: 'dining', amount: 280000, by: 'Agus' },
  { day: 12, name: 'Buku & alat tulis', category: 'education', amount: 300000, by: 'Sari' },
  { day: 12, name: 'Hadiah ulang tahun', category: 'other', amount: 200000, by: 'Dewi' },
  { day: 13, name: 'Supermarket', category: 'groceries', amount: 610000, by: 'Sari' },
  { day: 14, name: 'Bensin motor', category: 'transport', amount: 380000, by: 'Agus' },
  { day: 15, name: 'Internet rumah', category: 'utilities', amount: 350000, by: 'Agus' },
  { day: 16, name: 'Pakaian & perawatan', category: 'personal', amount: 230000, by: 'Dewi' },
  { day: 17, name: 'Servis motor', category: 'transport', amount: 450000, by: 'Agus' },
  { day: 18, name: 'Makan siang bersama', category: 'dining', amount: 350000, by: 'Budi' },
  { day: 19, name: 'Pasar tradisional', category: 'groceries', amount: 540000, by: 'Sari' },
  { day: 19, name: 'Arisan & sumbangan', category: 'other', amount: 180000, by: 'Sari' },
  { day: 20, name: 'Iuran RT & kebersihan', category: 'utilities', amount: 495000, by: 'Budi' },
  { day: 21, name: 'Vitamin & apotek', category: 'health', amount: 250000, by: 'Sari' },
  { day: 22, name: 'Ojek online', category: 'transport', amount: 350000, by: 'Dewi' },
  { day: 23, name: 'Rekreasi keluarga', category: 'entertainment', amount: 320000, by: 'Agus' },
  { day: 24, name: 'Supermarket', category: 'groceries', amount: 500000, by: 'Sari' },
  { day: 25, name: 'Jajan & kopi', category: 'dining', amount: 250000, by: 'Dewi' },
  { day: 26, name: 'Keperluan pribadi', category: 'personal', amount: 150000, by: 'Sari' },
  { day: 27, name: 'Lain-lain', category: 'other', amount: 120000, by: 'Budi' },
];

// Bills. The four November bills paid add up to the Utilities actual
// (485.000 + 120.000 + 350.000 + 495.000 = 1.450.000).
export const BILLS = [
  { name: 'Listrik PLN', amount: 485000, due: '5 Nov', status: 'paid' },
  { name: 'Air PDAM', amount: 120000, due: '10 Nov', status: 'paid' },
  { name: 'Internet rumah', amount: 350000, due: '15 Nov', status: 'paid' },
  { name: 'Iuran RT & kebersihan', amount: 495000, due: '20 Nov', status: 'paid' },
  { name: 'Langganan streaming', amount: 150000, due: '28 Nov', status: 'soon' },
  { name: 'Sewa rumah — Desember', amount: 4800000, due: '1 Des', status: 'upcoming' },
  { name: 'SPP Nara — Desember', amount: 600000, due: '5 Des', status: 'upcoming' },
];

// Savings goals, cumulative balances. November's Rp 5.400.000 of saving was
// split across them (3.000.000 + 1.500.000 + 900.000) — the same rupiah is
// never counted twice.
export const GOALS = [
  { name: 'Dana darurat', saved: 12500000, target: 25000000, thisMonth: 3000000, note: '6 bulan pengeluaran' },
  { name: 'Pendidikan Nara', saved: 8400000, target: 20000000, thisMonth: 1500000, note: 'untuk sekolah lanjutan' },
  { name: 'Renovasi rumah', saved: 6750000, target: 15000000, thisMonth: 900000, note: 'atap & dapur' },
];

// Four months, August–November 2026. Each month's left is income minus
// spending minus saving, the same rule as November.
export const TRENDS = [
  { month: 'Agu', income: 24100000, spent: 16300000, saved: 4600000 },
  { month: 'Sep', income: 24400000, spent: 15700000, saved: 5100000 },
  { month: 'Okt', income: 24600000, spent: 16100000, saved: 5000000 },
  { month: 'Nov', income: 24750000, spent: 15920000, saved: 5400000 },
];

// Display helpers shared by the views. Amounts are always shown in full
// rupiah; the short form (jt) is only used where space is tight.
export function fmt(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

export function fmtShort(n) {
  const jt = n / 1000000;
  const s = jt % 1 === 0 ? String(jt) : jt.toFixed(2).replace('.', ',').replace(/,0$/, '');
  return 'Rp ' + s + ' jt';
}

export function pct(part, whole) {
  return (part / whole) * 100;
}

// The month's headline figures, computed from the tables above, never typed.
export function totals() {
  const income = INCOME.reduce((s, r) => s + r.amount, 0);
  const spent = CATEGORIES.reduce((s, c) => s + c.actual, 0);
  const budget = CATEGORIES.reduce((s, c) => s + c.budget, 0);
  const left = income - spent - SAVED;
  return { income, spent, budget, saved: SAVED, left };
}

// The 50/30/20 split, computed from the ledger: needs are the must-pay
// categories, wants the flexible ones, savings the month's saving.
export function fiftyThirtyTwenty() {
  const t = totals();
  const needsIds = ['housing', 'groceries', 'utilities', 'transport', 'health', 'education'];
  const wantsIds = ['dining', 'entertainment', 'personal', 'other'];
  const byId = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.actual]));
  const needs = needsIds.reduce((s, id) => s + byId[id], 0);
  const wants = wantsIds.reduce((s, id) => s + byId[id], 0);
  const unassigned = t.left;
  return {
    needs,
    wants,
    savings: t.saved,
    unassigned,
    needsPct: pct(needs, t.income),
    wantsPct: pct(wants, t.income),
    savingsPct: pct(t.saved, t.income),
    unassignedPct: pct(unassigned, t.income),
  };
}
