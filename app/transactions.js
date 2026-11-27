// transactions.js — one job: the expense list and the add-transaction form.
// The 32 rows of November come from data.js; rows the household adds are
// kept in localStorage and merged in, and every total on the page is
// recomputed from the merged list, so the form really works.
import { TRANSACTIONS, CATEGORIES, fmt } from './data.js';

const STORE_KEY = 'satu-atap-transactions-v1';

export function loadExtra() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const rows = raw ? JSON.parse(raw) : [];
    return Array.isArray(rows) ? rows.filter((r) => r && r.name && r.category && Number(r.amount) > 0) : [];
  } catch {
    return [];
  }
}

export function saveExtra(rows) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(rows));
  } catch {
    // Private mode or storage off: the form still adds the row for this visit.
  }
}

export function allTransactions() {
  return [...TRANSACTIONS, ...loadExtra()];
}

export function categoryName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.name : id;
}

export function transactionRowsHTML(rows) {
  return rows
    .map(
      (r) => `<tr><td>${r.day} Nov</td><td>${escapeHTML(r.name)}</td>
      <td>${categoryName(r.category)}</td><td>${escapeHTML(r.by || '—')}</td>
      <td class="num">−${fmt(r.amount)}</td></tr>`,
    )
    .join('');
}

export function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

export function transactionsHTML() {
  const rows = allTransactions();
  const total = rows.reduce((s, r) => s + r.amount, 0);
  const options = CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  return `<div class="tx-head">
      <div><b>${rows.length} pengeluaran</b> · 1–27 November 2026</div>
      <div>Total <b>${fmt(total)}</b></div>
    </div>
    <label class="filter-row">Saring kategori
      <select id="tx-filter"><option value="">Semua kategori</option>${options}</select>
    </label>
    <table class="tx">
      <thead><tr><th>Tanggal</th><th>Pengeluaran</th><th>Kategori</th><th>Oleh</th><th class="num">Jumlah</th></tr></thead>
      <tbody id="tx-body">${transactionRowsHTML(rows)}</tbody>
    </table>
    <form id="tx-form" class="tx-form">
      <label>Tanggal <input type="number" name="day" min="1" max="30" value="27" required></label>
      <label>Nama <input type="text" name="name" maxlength="60" placeholder="cth. Belanja pasar" required></label>
      <label>Kategori <select name="category">${options}</select></label>
      <label>Jumlah (Rp) <input type="number" name="amount" min="1000" step="1000" placeholder="50000" required></label>
      <label>Oleh <input type="text" name="by" maxlength="20" placeholder="cth. Sari"></label>
      <button type="submit">Simpan pengeluaran</button>
      <p class="form-note">Disimpan di peramban ini; total dan amplop dihitung ulang dari daftar yang baru.</p>
    </form>`;
}

// Wire the filter and the form. Adding a row recomputes the totals shown.
export function initTransactions() {
  const filter = document.getElementById('tx-filter');
  const body = document.getElementById('tx-body');
  const form = document.getElementById('tx-form');
  if (!body) return;
  const render = () => {
    const rows = allTransactions().filter((r) => !filter || !filter.value || r.category === filter.value);
    body.innerHTML = transactionRowsHTML(rows);
  };
  if (filter) filter.addEventListener('change', render);
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const row = {
        day: Number(data.get('day')),
        name: String(data.get('name')).trim(),
        category: String(data.get('category')),
        amount: Number(data.get('amount')),
        by: String(data.get('by') || '').trim() || '—',
      };
      if (!row.name || !(row.amount > 0) || row.day < 1 || row.day > 30) return;
      const extra = loadExtra();
      extra.push(row);
      saveExtra(extra);
      form.reset();
      const dayInput = form.querySelector('input[name="day"]');
      if (dayInput) dayInput.value = '27';
      render();
    });
  }
}
