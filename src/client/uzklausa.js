// Užklausos forma. Sėkmė rodoma TIK gavus patvirtintą serverio atsakymą { ok: true }.
import CFG from '../config.js';
import { $, $$, DATA, T, store, info, esc } from './app.js';
const form = $('[data-form]'), res = $('[data-result]'), box = $('[data-summary]'), sub = $('[data-sub]'); const t0 = Date.now(); const q = new URLSearchParams(location.search);
const MB = 1048576, LIM = { n: 5, each: 10, all: 20 };
const live = /^(https:\/\/|api\/)/.test(CFG.formEndpoint || ''); $('[data-demo]').hidden = live;

/* ---- Kontekstas iš nuorodos: ?tipas=&kas= , ?projektas= , ?stalas= ---- */
let extra = null;
const tick = id => { const i = $(`[name="tipai[]"][value="${id}"]`); if (i) i.checked = true; };
const want = new Set();
if (DATA.baldas[q.get('tipas')]) { tick(q.get('tipas')); if (q.get('kas')) want.add(`${q.get('tipas')}:${q.get('kas')}`); }
if (DATA.projektas[q.get('projektas')]) { extra = 'projektas:' + q.get('projektas'); tick(DATA.projektas[q.get('projektas')].c); }
if (T.decode(q.get('stalas'))) { extra = 'stalas:' + T.encode(T.decode(q.get('stalas'))); tick('stalai'); }

const subs = () => {
  const on = new Set([...want, ...$$('input:checked', sub).map(i => i.value)]); want.clear();
  const l = $$('[name="tipai[]"]:checked').flatMap(i => (DATA.baldas[i.value]?.types || []).map(([k, t]) => [`${i.value}:${k}`, t]));
  sub.hidden = !l.length; sub.innerHTML = l.map(([v, t]) => `<label><input type="checkbox" name="detales[]" value="${v}"${on.has(v) ? ' checked' : ''}><span>${esc(t)}</span></label>`).join('');
};
$('[data-types]').addEventListener('change', subs); subs();

if (q.get('matmenys')) $('#matmenys').value = q.get('matmenys').slice(0, 200);

/* ---- Santrauka ---- */
const off = new Set(); const older = q.get('vietoj') ? 'stalas:' + q.get('vietoj') : ''; if (older && older !== extra) off.add(older);
const keys = () => [...new Set([...(extra ? [extra] : []), ...store.items()])];
const line = k => { const i = info(k); const kind = { stalas: 'Konfigūracija', baldas: 'Baldų grupė', projektas: 'Patikęs pavyzdys', mediena: 'Mediena' }[i.t]; return `${kind}: ${i.t === 'stalas' ? i.detail : `${i.title}${i.t === 'mediena' ? (i.fin ? `, ${i.detail.toLowerCase()}` : '') : ''}`}${i.price ? ` (pavyzdinė kaina ${T.eur(i.price)})` : ''}`; };
const summary = () => { const l = keys(); box.innerHTML = l.length ? `<div class="sum-b"><h2>Prie užklausos pridėta</h2><ul>${l.map(k => `<li><label class="check"><input type="checkbox" data-k="${esc(k)}"${off.has(k) ? '' : ' checked'}><span>${esc(line(k))}${k === older && k !== extra ? ' – ankstesnis variantas' : ''}</span></label></li>`).join('')}</ul></div>` : ''; };
box.addEventListener('change', e => { const k = e.target.dataset.k; if (k) e.target.checked ? off.delete(k) : off.add(k); });
document.addEventListener('ab:projektas', summary); summary();
const sent = () => keys().filter(k => !off.has(k)); const chosen = () => sent().map(line);

/* ---- Tikrinimas ---- */
const err = (id, msg) => { const w = $(`[data-f="${id}"]`), e = $(`#${id}-e`), i = $(`#${id}`); w.classList.toggle('is-err', !!msg); e.textContent = msg || ''; e.hidden = !msg; if (msg) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); const d = new Set((i.getAttribute('aria-describedby') || '').split(' ').filter(Boolean)); msg ? d.add(`${id}-e`) : d.delete(`${id}-e`); d.size ? i.setAttribute('aria-describedby', [...d].join(' ')) : i.removeAttribute('aria-describedby'); return msg ? i : null; };
const val = id => $(`#${id}`).value.trim();
const phoneOk = v => /^\+?[0-9 ()-]{6,20}$/.test(v) && v.replace(/\D/g, '').length >= 6; const mailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const files = () => { const l = [...$('#failai').files]; $('[data-files]').innerHTML = l.map(f => `<li>${esc(f.name)}, ${f.size < MB ? Math.max(1, Math.round(f.size / 1024)) + ' KB' : (f.size / MB).toFixed(1).replace('.', ',') + ' MB'}</li>`).join('');
  const bad = l.find(f => !/\.(jpe?g|png|pdf)$/i.test(f.name)), big = l.find(f => f.size > LIM.each * MB);
  return err('failai', bad ? `Failo „${bad.name}“ pridėti negalima. Tinka JPG, PNG ir PDF.` : big ? `Failas „${big.name}“ didesnis nei ${LIM.each} MB. Pridėkite mažesnį.` : l.length > LIM.n ? `Galima pridėti iki ${LIM.n} failų.` : l.reduce((s, f) => s + f.size, 0) > LIM.all * MB ? `Visi failai kartu turi būti ne didesni nei ${LIM.all} MB.` : ''); };
$('#failai').addEventListener('change', files);
const check = () => { const p = val('telefonas'), m = val('pastas'); const none = !p && !m;
  return [files(), err('vardas', val('vardas').length < 2 ? 'Įrašykite vardą.' : ''), err('telefonas', none ? 'Įrašykite telefono numerį arba el. paštą.' : p && !phoneOk(p) ? 'Įrašykite teisingą telefono numerį, pvz., +370 600 00000.' : ''), err('pastas', m && !mailOk(m) ? 'Įrašykite teisingą el. pašto adresą, pvz., vardas@pastas.lt.' : ''), err('sutikimas', $('#sutikimas').checked ? '' : 'Pažymėkite, kad sutinkate su duomenų naudojimu.')].find(Boolean); };
form.addEventListener('input', e => { const id = e.target.id; if ($(`#${id}-e`) && !$(`#${id}-e`).hidden && id !== 'failai') { err(id, ''); if (id === 'pastas') err('telefonas', ''); } });

const asText = () => { const one = n => $$(`[name="${n}"]:checked`).map(i => i.nextElementSibling.textContent); const b = $('#biudzetas'); return [`Vardas: ${val('vardas')}`, val('telefonas') && `Telefonas: ${val('telefonas')}`, val('pastas') && `El. paštas: ${val('pastas')}`, one('tipai[]').length && `Baldai: ${one('tipai[]').join(', ')}`, one('detales[]').length && `Tiksliau: ${one('detales[]').join(', ')}`, val('matmenys') && `Matmenys: ${val('matmenys')}`, b.value && `Biudžetas: ${b.selectedOptions[0].textContent}`, val('laikas') && `Kada reikia: ${val('laikas')}`, ...chosen(), val('zinute') && `\n${val('zinute')}`].filter(Boolean).join('\n'); };
const say = (html, ok) => { res.classList.toggle('ok', !!ok); res.innerHTML = html; res.hidden = false; res.focus(); const c = $('[data-copy]', res); if (c) c.onclick = async () => { try { await navigator.clipboard.writeText(asText()); c.textContent = 'Nukopijuota'; } catch { const t = document.createElement('textarea'); t.value = asText(); t.rows = 6; t.readOnly = true; t.style.width = '100%'; t.setAttribute('aria-label', 'Užklausos tekstas'); c.replaceWith(t); t.select(); } }; };
const copy = '<button class="btn btn--sm" type="button" data-copy>Kopijuoti užklausos tekstą</button>';
let busy = false;
form.addEventListener('submit', async e => {
  e.preventDefault(); if (busy) return; res.hidden = true; const bad = check(); if (bad) { bad.focus(); return; }
  if ($('#website').value) return;
  if (!live) { say(`<p><strong>Užklausa neišsiųsta.</strong> Svetainė demonstracinė, todėl užklausos nesiunčiamos. Įvesti duomenys liko formoje.</p>${copy}`); return; }
  const data = new FormData(form); data.set('elapsed_ms', Date.now() - t0); data.set('projektas', chosen().join('\n')); data.set('puslapis', location.pathname);
  const btn = $('[type=submit]', form), label = btn.textContent; busy = true; btn.disabled = true; btn.textContent = 'Siunčiama…'; form.setAttribute('aria-busy', 'true');
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 45000);
  try {
    const r = await fetch(CFG.formEndpoint, { method: 'POST', body: data, signal: ctl.signal, headers: { Accept: 'application/json' } }); const b = await r.json().catch(() => null);
    if (r.ok && b?.ok === true) { form.reset(); subs(); files(); const done = sent(); extra = null; store.removeAll(done); say('<p><strong>Užklausa išsiųsta.</strong> Atsakysime jūsų nurodytu telefonu arba el. paštu.</p>', true); return; }
    let first; if (b?.errors) for (const [k, v] of Object.entries(b.errors)) if ($(`#${k}-e`)) first = err(k, String(v)) && (first || $(`#${k}`));
    const why = r.status === 429 ? 'Per trumpą laiką išsiųsta per daug užklausų. Pabandykite po kelių minučių.' : b?.error || 'Bandykite dar kartą arba paskambinkite.';
    say(`<p><strong>Išsiųsti nepavyko.</strong> ${esc(why)} Įvesti duomenys liko formoje.</p>${copy}`); first?.focus();
  } catch (x) { say(`<p><strong>Išsiųsti nepavyko.</strong> ${x.name === 'AbortError' ? 'Atsakymo negavome laiku. Bandykite dar kartą arba paskambinkite.' : 'Patikrinkite interneto ryšį.'} Įvesti duomenys liko formoje.</p>${copy}`); }
  finally { clearTimeout(timer); busy = false; btn.disabled = false; btn.textContent = label; form.removeAttribute('aria-busy'); }
});
