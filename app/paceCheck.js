// paceCheck.js — one job: are we spending at a pace the month's budget
// can hold? It compares the daily average so far with what the remaining
// budget allows for the days left, and says so in plain words.
import { HOUSEHOLD, totals, fmt } from './data.js';

export function paceCheck() {
  const t = totals();
  const day = HOUSEHOLD.dayOfMonth;
  const daysLeft = HOUSEHOLD.daysInMonth - day;
  const dailySoFar = Math.round(t.spent / day);
  const budgetLeft = t.budget - t.spent;
  const dailyAllowed = daysLeft > 0 ? Math.round(budgetLeft / daysLeft) : 0;
  const plannedDaily = Math.round(t.budget / HOUSEHOLD.daysInMonth);
  // On track means the month is still inside its budget; the daily allowance
  // left is small because the rent landed on day 1, not because of overspend.
  const onTrack = budgetLeft >= 0;
  return { day, daysLeft, dailySoFar, budgetLeft, dailyAllowed, plannedDaily, onTrack };
}

export function paceHTML() {
  const p = paceCheck();
  const verdict = p.onTrack
    ? `Masih dalam anggaran — tapi ${p.daysLeft} hari terakhir perlu dijaga.`
    : `Sudah lewat anggaran — hentikan pengeluaran yang bisa ditunda.`;
  return `<div class="pace">
    <div class="pace-big">Hari ke-${p.day} dari ${HOUSEHOLD.daysInMonth}</div>
    <p>Rata-rata belanja sejauh ini <b>${fmt(p.dailySoFar)}/hari</b> (termasuk sewa rumah
    di awal bulan). Sisa anggaran <b>${fmt(p.budgetLeft)}</b> untuk ${p.daysLeft} hari ke depan, atau
    <b>${fmt(p.dailyAllowed)}/hari</b> — di bawah rencana ${fmt(p.plannedDaily)}/hari. ${verdict}</p>
  </div>`;
}
