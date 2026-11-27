// goals.js — one job: the savings goals. Balances are cumulative; the
// month's saving is split across them, so no rupiah is counted twice.
import { GOALS, SAVED, fmt, pct } from './data.js';

// A compact strip for the budget page: the same three goals, one line
// each, so the goals are visible in the budget screenshot too.
export function goalsCompactHTML() {
  const rows = GOALS.map((g) => {
    const p = pct(g.saved, g.target);
    return `<li class="goal">
      <div class="goal-head"><span class="goal-name">${g.name}</span>
      <span class="goal-nums">${fmt(g.saved)} <i>dari</i> ${fmt(g.target)} · ${p.toFixed(0)}%</span></div>
      <div class="bar bar-gold"><span style="width:${p.toFixed(1)}%"></span></div>
    </li>`;
  }).join('');
  return `<ul class="goal-list">${rows}</ul>
  <p class="panel-sub">Selengkapnya di <a href="#/tujuan">Tujuan</a> — ditabung bulan ini ${fmt(SAVED)}.</p>`;
}

export function goalsHTML() {
  const rows = GOALS.map((g) => {
    const p = pct(g.saved, g.target);
    return `<li class="goal">
      <div class="goal-head"><span class="goal-name">${g.name}</span>
      <span class="goal-nums">${fmt(g.saved)} <i>dari</i> ${fmt(g.target)}</span></div>
      <div class="bar bar-gold"><span style="width:${p.toFixed(1)}%"></span></div>
      <div class="goal-foot"><span>${p.toFixed(0)}% tercapai</span>
      <span>+${fmt(g.thisMonth)} bulan ini · ${g.note}</span></div>
    </li>`;
  }).join('');
  return `<ul class="goal-list">${rows}</ul>
  <p class="goals-note">Ditabung bulan ini ${fmt(SAVED)} — dibagi ke tiga tujuan di atas
  (${fmt(3000000)} + ${fmt(1500000)} + ${fmt(900000)}). Saldo tujuan adalah tabungan
  yang terkumpul selama ini, bukan pengeluaran bulan ini.</p>`;
}
