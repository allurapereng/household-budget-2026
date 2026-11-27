// bills.js — one job: the bills. Paid November bills add up to the
// Utilities actual; the rest are what is still to come.
import { BILLS, fmt } from './data.js';

const STATUS_LABEL = { paid: 'Lunas', soon: 'Segera', upcoming: 'Belum jatuh tempo' };

export function billsHTML() {
  const rows = BILLS.map(
    (b) => `<tr><td>${b.name}</td><td class="num">${fmt(b.amount)}</td><td>${b.due}</td>
    <td><span class="tag tag-${b.status}">${STATUS_LABEL[b.status]}</span></td></tr>`,
  ).join('');
  const paid = BILLS.filter((b) => b.status === 'paid').reduce((s, b) => s + b.amount, 0);
  const coming = BILLS.filter((b) => b.status !== 'paid').reduce((s, b) => s + b.amount, 0);
  return `<table class="bills">
      <thead><tr><th>Tagihan</th><th class="num">Jumlah</th><th>Jatuh tempo</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="bills-note">Sudah dibayar bulan ini <b>${fmt(paid)}</b> — sama dengan pengeluaran
    listrik, air &amp; internet bulan ini. Masih akan datang <b>${fmt(coming)}</b>.</p>`;
}
