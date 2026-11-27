// trends.js — one job: the four-month trend, August to November 2026.
// Bars are drawn from the numbers; each month's leftover is income minus
// spending minus saving, the same rule as November.
import { TRENDS, fmtShort } from './data.js';

export function trendsHTML() {
  const max = Math.max(...TRENDS.flatMap((m) => [m.income, m.spent, m.saved]));
  const rows = TRENDS.map((m) => {
    const left = m.income - m.spent - m.saved;
    const bar = (v, cls) =>
      `<div class="trend-bar ${cls}" style="height:${Math.max(4, Math.round((v / max) * 120))}px" title="${fmtShort(v)}"></div>`;
    // Under the bars only the leftover is printed, large: at contact-sheet
    // size (768x480) three small lines per month turned into texture. The
    // exact Masuk/Keluar figures stay on the bars' tooltips and, for
    // November, on the hero cards. "Rp" is dropped here — space is tight
    // and every other figure on the page carries it.
    const leftShort = fmtShort(left).replace(/^Rp /, '');
    return `<div class="trend-col">
      <div class="trend-bars">${bar(m.income, 'b-inc')}${bar(m.spent, 'b-spent')}${bar(m.saved, 'b-saved')}</div>
      <div class="trend-month">${m.month}</div>
      <div class="trend-nums">Sisa <b>${leftShort}</b></div>
    </div>`;
  }).join('');
  return `<div class="trend">${rows}</div>
  <p class="legend"><span><i class="sw b-inc"></i>Masuk</span>
  <span><i class="sw b-spent"></i>Keluar</span>
  <span><i class="sw b-saved"></i>Ditabung</span></p>`;
}
