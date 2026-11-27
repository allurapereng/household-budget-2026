// main.js — one job: the router and the dashboard. Hash routes switch the
// five views; each view is rendered by the module that owns it. The donut
// and the 50/30/20 split are drawn here because they belong to the
// dashboard page, from the same ledger as everything else.
import { HOUSEHOLD, CATEGORIES, INCOME, totals, fiftyThirtyTwenty, fmt, fmtShort, pct } from './data.js';
import { envelopesHTML } from './envelopes.js';
import { paceHTML } from './paceCheck.js';
import { whatIfHTML, initWhatIf } from './whatIf.js';
import { goalsHTML, goalsCompactHTML } from './goals.js';
import { trendsHTML } from './trends.js';
import { transactionsHTML, initTransactions } from './transactions.js';
import { billsHTML } from './bills.js';

const DONUT_COLORS = ['#1d3a5f', '#c25e3a', '#c9a227', '#4a6b8a', '#d98a4b', '#8a5a7a', '#3a7ca5', '#b4552d', '#8a7a5c', '#9c8a70'];

function donutSVG() {
  const t = totals();
  const r = 62;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const arcs = CATEGORIES.map((c, i) => {
    const len = (c.actual / t.spent) * circ;
    const el = `<circle cx="80" cy="80" r="${r}" fill="none" stroke="${DONUT_COLORS[i]}" stroke-width="26"
      stroke-dasharray="${len.toFixed(1)} ${(circ - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += len;
    return el;
  }).join('');
  const legend = CATEGORIES.map((c, i) => `<li><span><i class="sw" style="background:${DONUT_COLORS[i]}"></i>${c.name}</span>
    <span class="amt">${fmtShort(c.actual)} · ${pct(c.actual, t.spent).toFixed(0)}%</span></li>`).join('');
  return `<div class="donut-wrap">
    <svg width="160" height="160" viewBox="0 0 160 160" role="img" aria-label="Donat pengeluaran per kategori">
      <g transform="rotate(-90 80 80)">${arcs}</g>
      <text x="80" y="76" text-anchor="middle" font-size="15" font-weight="700" fill="#1d3a5f">${fmtShort(t.spent)}</text>
      <text x="80" y="94" text-anchor="middle" font-size="11" fill="#7a6f5d">terpakai</text>
    </svg>
    <ul class="donut-legend">${legend}</ul>
  </div>`;
}

function splitHTML() {
  const s = fiftyThirtyTwenty();
  const row = (cls, label, amount, p) =>
    `<li><span><i class="sw ${cls}"></i>${label}</span><span>${fmt(amount)} · ${p.toFixed(1).replace('.', ',')}%</span></li>`;
  return `<div class="split-bar" role="img" aria-label="Pembagian 50/30/20">
      <span class="split-needs" style="width:${s.needsPct.toFixed(1)}%"></span>
      <span class="split-wants" style="width:${s.wantsPct.toFixed(1)}%"></span>
      <span class="split-savings" style="width:${s.savingsPct.toFixed(1)}%"></span>
      <span class="split-left" style="width:${s.unassignedPct.toFixed(1)}%"></span>
    </div>
    <ul class="split-legend">
      ${row('split-needs', 'Kebutuhan (target 50%)', s.needs, s.needsPct)}
      ${row('split-wants', 'Keinginan (target 30%)', s.wants, s.wantsPct)}
      ${row('split-savings', 'Tabungan (target 20%)', s.savings, s.savingsPct)}
      ${row('split-left', 'Belum dialokasikan', s.unassigned, s.unassignedPct)}
    </ul>
    <p class="panel-sub">Kebutuhan di atas 50% karena sewa rumah besar; keinginan jauh di bawah 30% —
    itulah yang membuat tabungan tembus 21,8%.</p>`;
}

function cardsHTML() {
  const t = totals();
  return `<section class="cards" aria-label="Ringkasan bulan ini">
    <div class="card"><div class="label">Pemasukan</div><div class="big">${fmt(t.income)}</div>
      <div class="sub">Agus ${fmtShort(14000000)} + Dewi ${fmtShort(6250000)} + Budi ${fmtShort(4500000)}</div></div>
    <div class="card"><div class="label">Terpakai</div><div class="big">${fmt(t.spent)}</div>
      <div class="sub">32 pengeluaran · 1–27 Nov · ${fmt(t.budget)} anggaran</div></div>
    <div class="card"><div class="label">Ditabung</div><div class="big">${fmt(t.saved)}</div>
      <div class="sub">21,8% dari pemasukan · ke 3 tujuan</div></div>
    <div class="card"><div class="label">Sisa</div><div class="big">${fmt(t.left)}</div>
      <div class="sub">Masuk − keluar − tabungan · 3 hari lagi</div></div>
  </section>`;
}

function dashboardHTML() {
  return `<p class="story">${HOUSEHOLD.story}</p>
  ${cardsHTML()}
  <div class="dash-grid">
    ${whatIfHTML()}
    <section class="panel" aria-label="Tren empat bulan">
      <h2>Tren 4 bulan</h2>
      <p class="panel-sub">Masuk, keluar, dan tabungan Agustus–November 2026.</p>
      ${trendsHTML()}
    </section>
    <section class="panel" aria-label="Ke mana uang pergi">
      <h2>Ke mana uang pergi</h2>
      <p class="panel-sub">Pengeluaran November per kategori.</p>
      ${donutSVG()}
    </section>
  </div>
  <div class="foot-strip">Tagihan segera: <b>Langganan streaming ${fmt(150000)}</b> — jatuh tempo 28 Nov.
  &nbsp;·&nbsp; Belanja harian sudah <b>lebih ${fmt(100000)}</b> dari anggaran, transport <b>lebih ${fmt(50000)}</b> —
  keduanya terlihat di <a href="#/anggaran">Anggaran</a>.</div>`;
}

function budgetHTML() {
  return `<h1>Anggaran — amplop tiap kategori</h1>
  <p class="lede">Setiap kategori punya amplopnya sendiri. Dua amplop sudah lebih dari anggaran
  (belanja harian dan transport); sisanya masih aman. Hari ke-27 dari 30.</p>
  <div class="cols">
    <section class="panel">${envelopesHTML()}</section>
    <div class="stack">
      <section class="panel">${paceHTML()}</section>
      <section class="panel"><h2>50 / 30 / 20 — dari buku kas</h2>${splitHTML()}</section>
      <section class="panel"><h2>Tujuan tabungan</h2>${goalsCompactHTML()}</section>
    </div>
  </div>
  <div class="cols" style="margin-top:12px">
    <section class="panel"><h2>Tujuan tabungan</h2>${goalsHTML()}</section>
    <section class="panel"><h2>Pemasukan bulan ini</h2>
      <table><thead><tr><th>Sumber</th><th class="num">Jumlah</th></tr></thead><tbody>
      ${INCOME.map((r) => `<tr><td>${r.source} <span style="color:var(--muted)">· ${r.note}</span></td><td class="num">${fmt(r.amount)}</td></tr>`).join('')}
      </tbody></table>
      <p class="bills-note">Total pemasukan <b>${fmt(totals().income)}</b> dari tiga sumber — pensiun,
      gaji, dan freelance — sesuai cerita tiga generasi satu atap.</p>
    </section>
  </div>`;
}

function goalsViewHTML() {
  return `<h1>Tujuan tabungan</h1>
  <p class="lede">Tiga tujuan Keluarga Santoso. Saldo adalah tabungan yang terkumpul selama ini;
  bulan ini ${fmt(totals().saved)} ditabung dan dibagi ke ketiganya.</p>
  <div class="cols">
    <section class="panel">${goalsHTML()}</section>
    <section class="panel"><h2>Kenapa bisa menabung 21,8%?</h2>
      <p>Keinginan hanya ${fmt(2670000)} (10,8% dari pemasukan) — jauh di bawah patokan 30%.
      Selisihnya dialihkan ke tabungan: dana darurat ${fmt(3000000)}, pendidikan Nara
      ${fmt(1500000)}, renovasi rumah ${fmt(900000)}.</p>
      <p>Target berikutnya: dana darurat penuh ${fmt(25000000)} — kurang ${fmt(12500000)},
      sekitar 4 bulan lagi dengan laju bulan ini.</p></section>
  </div>`;
}

const ROUTES = {
  '': () => dashboardHTML(),
  transaksi: () => `<h1>Transaksi — 1–27 November 2026</h1>
    <p class="lede">Semua pengeluaran bulan ini, per kategori. Tambah pengeluaran baru lewat formulir —
    total dan amplop dihitung ulang.</p>
    <div class="cols-wide"><section class="panel">${transactionsHTML()}</section>
    <section class="panel"><h2>Tambah pengeluaran</h2><div id="tx-form-slot"></div></section></div>`,
  anggaran: () => budgetHTML(),
  tagihan: () => `<h1>Tagihan</h1>
    <p class="lede">Yang sudah dibayar, yang segera jatuh tempo, dan yang akan datang.
    Empat tagihan November yang lunas jumlahnya sama dengan pengeluaran listrik, air &amp; internet.</p>
    <section class="panel">${billsHTML()}</section>`,
  tujuan: () => goalsViewHTML(),
};

function render() {
  const route = location.hash.replace(/^#\/?/, '').split('/')[0];
  const app = document.getElementById('app');
  const view = ROUTES[route] || ROUTES[''];
  // The transaction form lives in the aside slot: move it there after render.
  app.innerHTML = view();
  if (route === 'transaksi') {
    const form = app.querySelector('.tx-form');
    const slot = document.getElementById('tx-form-slot');
    if (form && slot) slot.appendChild(form);
    initTransactions();
  }
  if (route === '') initWhatIf();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', (a.dataset.route || '') === route);
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
