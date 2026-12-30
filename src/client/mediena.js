// Medienos palyginimas: dvi pusės, kiekvienoje pasirenkama rūšis.
import { $, $$, DATA, T, store, openPhotos, big } from './app.js';
const [hashW] = location.hash.slice(1).split('-');
$$('[data-sm]').forEach(sm => {
  const s = sm.dataset.sm; const box = $('.sm__i', sm);
  const val = n => $(`input[name="${n}-${s}"]:checked`, sm).value;
  if (s === 'a' && DATA.mediena[hashW]) $(`input[name="w-a"][value="${hashW}"]`, sm).checked = true;
  const render = () => {
    const w = val('w'), d = DATA.mediena[w];
    // nepasirinktų rūšių nuotraukos įkeliamos tik pasirinkus
    const t = $(`template[data-w="${w}"]`, box); if (t) { t.replaceWith(t.content); box.getBoundingClientRect(); }
    $$('picture', box).forEach(p => { const id = $('img', p).dataset.w; const was = p.classList.contains('on'); if (id === w) { p.classList.remove('was'); p.classList.add('on'); } else { p.classList.toggle('was', was); p.classList.remove('on'); } });
    $('[data-sm-info]', sm).innerHTML = [['Raštas', d.look], ['Kur naudojama', d.work], ['Kas svarbu', d.mind]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
    const save = $('[data-add]', sm); save.dataset.add = `mediena:${w}`; save.setAttribute('aria-label', `Išsaugoti: ${d.t}`);
    const on = store.has(save.dataset.add); save.setAttribute('aria-pressed', on); $('[data-label]', save).textContent = on ? 'Išsaugota' : 'Išsaugoti';
    $('[data-sm-table]', sm).href = `stalo-konfiguratorius.html#${T.encode({ ...T.DEFAULT, wood: w })}`;
  };
  sm.addEventListener('change', render); render();
  $('[data-sm-zoom]', sm).addEventListener('click', e => openPhotos([big($('picture.on', sm))], 0, e.currentTarget));
});
