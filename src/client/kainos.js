// Kainoraščio skirtukai. Be JavaScript matomi visi skyriai iš eilės.
import { $, $$, intoRow } from './app.js';
const box = $('[data-tabs]'), tabs = $$('[data-tab]', box), panels = $$('[data-panel]');
box.hidden = false; box.setAttribute('role', 'tablist'); box.setAttribute('aria-label', 'Kainos pagal baldą');
const set = (id, focus) => {
  tabs.forEach(t => { const on = t.dataset.tab === id; t.setAttribute('role', 'tab'); t.setAttribute('aria-selected', on); t.setAttribute('aria-controls', `k-${t.dataset.tab}`); t.tabIndex = on ? 0 : -1; if (on) intoRow(t); if (on && focus) t.focus(); });
  panels.forEach(p => { p.hidden = p.dataset.panel !== id; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', `t-${p.dataset.panel}`); });
};
box.addEventListener('click', e => { const t = e.target.closest('[data-tab]'); if (t) { set(t.dataset.tab); history.replaceState(null, '', `#k-${t.dataset.tab}`); } });
box.addEventListener('keydown', e => { const i = tabs.indexOf(document.activeElement), n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]; if (n !== undefined && i > -1) { e.preventDefault(); set(tabs[(n + tabs.length) % tabs.length].dataset.tab, true); } });
const from = location.hash.replace('#k-', '');
set(tabs.some(t => t.dataset.tab === from) ? from : tabs[0].dataset.tab);
