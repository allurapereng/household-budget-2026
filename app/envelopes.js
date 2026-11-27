// envelopes.js — one job: the envelope status of every budget category.
// An envelope is over when its actual spending passes its budget, nearly
// full past 90%, and safe below that. All figures come from data.js.
import { CATEGORIES, fmt, pct } from './data.js';

export function envelopeStatus(c) {
  const used = pct(c.actual, c.budget);
  const remaining = c.budget - c.actual;
  const status = c.actual > c.budget ? 'over' : used >= 90 ? 'tight' : 'safe';
  return { used, remaining, status };
}

export function envelopeRows() {
  return CATEGORIES.map((c) => ({ ...c, ...envelopeStatus(c) }));
}

// One envelope row: name, spent vs budget, a bar, and what is left or over.
export function envelopeRowHTML(c) {
  const e = envelopeStatus(c);
  const note =
    e.status === 'over'
      ? `Lebih ${fmt(-e.remaining)} dari anggaran`
      : e.status === 'tight'
        ? `Sisa ${fmt(e.remaining)} — hampir habis`
        : `Sisa ${fmt(e.remaining)}`;
  return `<li class="env env-${e.status}">
    <div class="env-head"><span class="env-name">${c.name}</span>
    <span class="env-nums">${fmt(c.actual)} <i>dari</i> ${fmt(c.budget)}</span></div>
    <div class="bar"><span style="width:${Math.min(100, e.used).toFixed(1)}%"></span></div>
    <div class="env-foot"><span>${e.used.toFixed(1).replace('.', ',')}% terpakai</span><span>${note}</span></div>
  </li>`;
}

export function envelopesHTML() {
  return `<ul class="env-list">${CATEGORIES.map(envelopeRowHTML).join('')}</ul>`;
}
