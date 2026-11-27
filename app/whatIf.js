// whatIf.js — one job: the "what if" calculator. A cut to eating out lowers
// spending and raises saving by the same rupiah; the rates are computed
// live from the ledger, never typed as text. Cutting Rp 500.000 moves the
// saving rate from 21,8% to 23,8% — that is the arithmetic, not a slogan.
import { totals, fmt, pct } from './data.js';

export const DINING_ACTUAL = 1200000;

export function whatIf(cut) {
  const t = totals();
  const safeCut = Math.max(0, Math.min(DINING_ACTUAL, Math.round(cut)));
  const spent = t.spent - safeCut;
  const saved = t.saved + safeCut;
  return {
    cut: safeCut,
    spent,
    saved,
    left: t.left,
    savedPct: pct(saved, t.income),
    baseSavedPct: pct(t.saved, t.income),
  };
}

export function whatIfHTML() {
  const t = totals();
  return `<section class="panel whatif" aria-label="Seandainya">
    <h2>Seandainya…</h2>
    <p class="panel-sub">Potong makan di luar bulan ini — angkanya dihitung langsung dari buku kas.</p>
    <p class="whatif-try">Coba bayangkan rumah tanggamu sendiri — geser potongannya, lihat tabunganmu ikut berubah.</p>
    <label class="slider-row">Potong <output id="cut-out" for="cut">Rp 500.000</output>
      <input id="cut" type="range" min="0" max="1200000" step="50000" value="500000">
    </label>
    <dl class="whatif-out">
      <div><dt>Terpakai jadi</dt><dd id="wi-spent">${fmt(t.spent - 500000)}</dd></div>
      <div><dt>Ditabung jadi</dt><dd id="wi-saved">${fmt(t.saved + 500000)}</dd></div>
      <div><dt>Tabungan jadi</dt><dd id="wi-rate">23,8% <span>dari 21,8%</span></dd></div>
      <div><dt>Sisa</dt><dd id="wi-left">${fmt(t.left)} <span>tetap</span></dd></div>
    </dl>
  </section>`;
}

// Wire the slider: every move recomputes the four numbers from the ledger.
export function initWhatIf() {
  const slider = document.getElementById('cut');
  if (!slider) return;
  const render = () => {
    const r = whatIf(Number(slider.value));
    document.getElementById('cut-out').textContent = fmt(r.cut);
    document.getElementById('wi-spent').textContent = fmt(r.spent);
    document.getElementById('wi-saved').textContent = fmt(r.saved);
    document.getElementById('wi-rate').innerHTML =
      r.savedPct.toFixed(1).replace('.', ',') + '% <span>dari ' +
      r.baseSavedPct.toFixed(1).replace('.', ',') + '%</span>';
    document.getElementById('wi-left').innerHTML = fmt(r.left) + ' <span>tetap</span>';
  };
  slider.addEventListener('input', render);
  render();
}
