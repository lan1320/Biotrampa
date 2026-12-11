'use strict';
/* BioTrampa 1.4 - JS clásico (sin módulos) para poder abrir index.html directamente. */
const $ = s => document.querySelector(s);
/* ---------- Íconos (trazos al estilo de Obsidian/Lucide, dibujados aquí: sin internet) ---------- */
const IC = {
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  folderPlus: '<path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  search: '<circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.3-4.3"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  panel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
  sort: '<path d="m3 8 4-4 4 4"/><path d="M7 4v16"/><path d="M11 12h4"/><path d="M11 16h7"/><path d="M11 20h10"/>',
  fold: '<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>',
  updown: '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
  filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z"/>',
  chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  sheet: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  keyboard: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01"/><path d="M10 8h.01"/><path d="M14 8h.01"/><path d="M18 8h.01"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/><path d="M7 16h10"/>',
  cap: '<path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  left: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  right: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 17a5 5 0 0 0 0-10v10z"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', cal: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', overlap: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',
  paw: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  cam: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>', // 1.4.10: título Estaciones
  ind: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>', // 1.4.10: Individuos (barra y visor)
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6"/><path d="M12 17h.01"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  pen: '<path d="M4 20l4-1L19 8l-3-3L5 16l-1 4z"/><path d="m14 7 3 3"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
  trash: '<path d="M5 7h14M7 7l1 13h8l1-13M10 7V4h4v3"/>', erase: '<path d="M20 20H9l-5-5L14 5l6 6-9 9"/><path d="m8 11 6 6"/>', move: '<path d="M12 3v18M3 12h18M12 3 9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5"/>', crop: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/>',
  split: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 3v18"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', // 1.4.45: candidatos en lista
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>', // 1.4.44: mosaico de candidatos
  clip: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 11.5h6M9 15h6"/>',
  play: '<path d="M7 5v14l11-7z"/>', pause: '<path d="M7 5h3v14H7zM14 5h3v14h-3z"/>', expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>', check: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>' // 1.4.32: menús
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ''}</svg>`;
document.querySelectorAll('[data-ic]').forEach(e => { e.innerHTML = icon(e.dataset.ic); });
const ROOT = 'Clasificadas', REG = '.biotrampa.json'; let GH = 'Fantasmas';
const DEF = [], SCI = {}; // 1.4.13: sin especies de ejemplo; solo Fantasmas (GH), que no es una especie
const SEX = ['', 'Macho', 'Hembra', 'Desconocido'], AGE = ['', 'Adulto', 'Juvenil', 'Cría', 'Desconocido'];
const BEH = ['Alimentándose', 'Caminando', 'Corriendo', 'Descansando', 'Mirando a la cámara', 'Olfateando', 'Bebiendo', 'Interacción social'];
const LETTERS = 'ABDEGIJKOQSTVWXYZ'; // F, H, U, N, C, R, M, L y P están reservadas
// Lista de ejemplo para empezar sin escribir todo (mamíferos y aves frecuentes en cámaras trampa del noreste de México)
const NE_LIST = [['Venado cola blanca', 'Odocoileus virginianus'], ['Pecarí de collar', 'Pecari tajacu'], ['Coyote', 'Canis latrans'], ['Zorra gris', 'Urocyon cinereoargenteus'], ['Gato montés', 'Lynx rufus'], ['Puma', 'Puma concolor'],
  ['Oso negro', 'Ursus americanus'], ['Mapache', 'Procyon lotor'], ['Coatí', 'Nasua narica'], ['Cacomixtle', 'Bassariscus astutus'], ['Tlacuache', 'Didelphis virginiana'], ['Armadillo', 'Dasypus novemcinctus'],
  ['Zorrillo de espalda blanca', 'Conepatus leuconotus'], ['Zorrillo listado', 'Mephitis macroura'], ['Tejón', 'Taxidea taxus'], ['Jaguarundi', 'Herpailurus yagouaroundi'], ['Ocelote', 'Leopardus pardalis'],
  ['Liebre cola negra', 'Lepus californicus'], ['Conejo serrano', 'Sylvilagus floridanus'], ['Ardilla de las rocas', 'Otospermophilus variegatus'], ['Guajolote silvestre', 'Meleagris gallopavo'],
  ['Correcaminos', 'Geococcyx californianus'], ['Codorniz cotuí', 'Colinus virginianus'], ['Aves (otras)', ''], ['Ganado', 'Bos taurus'], ['Perro doméstico', 'Canis familiaris'], ['Personas', 'Homo sapiens'], ['Otros animales', ''], ['Sin identificar', '']];
const ls = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
GH = ls('bt_gh', 'Fantasmas');
const S = { mesest: ls('bt_mesest', true), srcs: [], pending: [], proj: null, mapCfg: null, stations: {}, presets: ls('bt_presets', []), revMode: false, rate: [], empty: null, ro: false, busy: false, items: [], view: [], sig: null, cur: null, act: null, multi: new Set(), cats: ls('bt_cats', DEF), keys: ls('bt_keys', {}), sci: Object.assign({}, SCI, ls('bt_sci', {})), offsets: {},
  f: { q: '', st: 'all', cat: 'all', dn: 'all', moon: 'all', src: null, mes: -1 }, reg: {}, hist: [], redo: [], groups: new Map(), sort: ls('bt_sort', 'date'), burst: ls('bt_burst', 10),
  spSort: ls('bt_spsort', 'keys'), created: ls('bt_created', {}), used: ls('bt_used', {}), split: new Set(ls('bt_split', [])), vkeep: ls('bt_vkeep', {}), kf: null, fsci: ls('bt_fsci', {}) }; // fsci (1.4.24): especies cuya carpeta usa el nombre científico
const folder = c => c.trim().replace(/[\\/:*?"<>|.]/g, '').replace(/\s+/g, '_');
const catDir = c => folder(S.fsci[c] && S.sci[c] ? S.sci[c] : c); // carpeta de la especie: nombre común o científico (1.4.24)
function toast(m, ms = 4000, undoBtn = false, strong = false) { // undoBtn: botón "Deshacer" dentro del aviso; strong: primera frase en negrita (errores graves)
  const t = $('#toast'), msg = document.createElement('span');
  t.textContent = '';
  t.hidden = false;
  clearTimeout(toast.t);
  msg.className = 'tmsg';
  // 1.4.41: los progresos (ms 0) llevan barra; si el texto termina en «n/total» se muestra el avance
  const pr = ms ? null : /^([\s\S]*?)\s*(\d+)\/(\d+)$/.exec(m);
  if (pr) m = pr[1];
  const fs = strong && /^([\s\S]*?[.:!?])(\s[\s\S]*)$/.exec(m);
  if (strong) { const b = document.createElement('b');
    b.textContent = fs ? fs[1] : m;
    msg.append(b, fs ? fs[2] : ''); } else msg.textContent = m;
  t.appendChild(msg);
  if (!ms) { const bar = document.createElement('span'), i = document.createElement('i');
    bar.className = 'tprog' + (pr ? '' : ' ind');
    if (pr) { i.style.width = Math.min(100, pr[2] / pr[3] * 100) + '%';
      const c = document.createElement('span');
      c.className = 'tcnt';
      c.textContent = `${(+pr[2]).toLocaleString("es-MX")} de ${(+pr[3]).toLocaleString("es-MX")}`;
      t.appendChild(c); }
    bar.appendChild(i);
    t.appendChild(bar); }
  if (undoBtn && S.hist.length) { const b = document.createElement('button');
    b.textContent = 'Deshacer';
    b.className = 'tundo';
    b.onclick = e => { e.stopPropagation();
      t.hidden = true;
      locked(undo); };
    t.appendChild(b);
    ms = Math.max(ms, 6000); }
  if (ms) toast.t = setTimeout(() => t.hidden = true, ms);
}
$('#toast').onclick = () => $('#toast').hidden = true; // un clic lo cierra (sus botones ya detienen el clic)
/* ---------- Tooltips (1.4.42): uno solo, lee title o data-tip de cualquier elemento ---------- */
const TIPKEY = /^(?:tecla )?((?:(?:Ctrl\/Cmd|Ctrl|Cmd|Shift|Alt)\+)*(?:\S|Esc|Enter|Espacio|Retroceso|Supr|Tab))$/i, MAC = /Mac|iP/.test(navigator.platform);
let tipEl = null, tipT = 0;
const NOTIP = '#grid, #cats, #indbody, #lbcats, #filtbtn, #filtbox, #gfilter'; // 1.4.43: sin tooltip en fotos, especies, individuos y filtros (el title se queda para lectores de pantalla)
function tipShow(el) {
  if (!el.isConnected) return;
  const [a, b] = (el._tt || el.title || el.dataset.tip || '').split('\n'), m = /^(.*?)\s*\(([^()]+)\)$/.exec(a), k = m && TIPKEY.exec(m[2]), tip = $('#tip');
  if (!a) return;
  const txt = k ? m[1] : a, s = document.createElement('span');
  s.textContent = txt;
  tip.textContent = '';
  tip.append(s);
  if (k) { const kb = document.createElement('kbd');
    kb.textContent = MAC ? k[1].replace(/Ctrl\/Cmd\+Shift\+/i, '⇧⌘').replace(/Ctrl\/Cmd\+/i, '⌘').replace(/Shift\+/i, '⇧') : k[1].replace(/Ctrl\/Cmd/i, 'Ctrl');
    tip.append(kb); }
  if (b) { const d = document.createElement('span');
    d.className = 'tsub';
    d.textContent = b;
    tip.append(d); }
  tip.className = b || txt.length > 40 ? 'long' : '';
  tip.hidden = false;
  const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
  tip.style.left = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8)) + 'px';
  tip.style.top = (r.bottom + 8 + h <= innerHeight - 8 ? r.bottom + 8 : Math.max(8, r.top - 8 - h)) + 'px'; }
function tipHide() { clearTimeout(tipT);
  if (tipEl && tipEl._tt != null) { if (!tipEl.hasAttribute('title')) tipEl.title = tipEl._tt;
    tipEl._tt = null; }
  tipEl = null;
  $('#tip').hidden = true; }
const tipTarget = t => { const el = t.closest && t.closest('[title],[data-tip]');
  return el && !el.closest('#toast') ? el : null; };
document.addEventListener('mouseover', e => { if (matchMedia('(hover: none)').matches) return; // en pantallas táctiles no
  if (tipEl && tipEl.contains(e.target)) return; // sigue dentro del mismo elemento (su title está quitado mientras se ve)
  const el = tipTarget(e.target);
  tipHide();
  if (!el) return;
  tipEl = el;
  const off = el.closest(NOTIP);
  if (el.title) { el._tt = el.title; // con el mouse encima se quita el title para que no salga también el del navegador; tipHide lo devuelve
    el.removeAttribute('title'); }
  if (!off) tipT = setTimeout(() => tipShow(el), 400); });
document.addEventListener('focusin', e => { const el = tipTarget(e.target);
  tipHide();
  if (el && e.target.matches(':focus-visible') && !el.closest(NOTIP)) { tipEl = el;
    tipShow(el); } });
for (const ev of ['mousedown', 'focusout', 'scroll', 'wheel']) document.addEventListener(ev, tipHide, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') tipHide(); }, true);
document.documentElement.addEventListener('mouseleave', tipHide);
/* ---------- Animaciones de entrada y salida de ventanas ----------
   Se vigila el atributo "hidden": al mostrarse, la ventana se dibuja invisible (.bt-pre) y se anima desde el cuadro siguiente;
   al ocultarse, la lógica de la app ya la da por cerrada, pero .bt-out la deja verse mientras se desvanece. */
const MOTION = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function animIn(el) { clearTimeout(el._btT);
  el.classList.remove('bt-out');
  el.classList.add('bt-pre');
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('bt-pre'))); }
function animOut(el) { el.classList.remove('bt-pre');
  el.classList.add('bt-out');
  clearTimeout(el._btT);
  el._btT = setTimeout(() => el.classList.remove('bt-out'), 240); }
function watchAnim(els) { if (!MOTION) return;
  const mo = new MutationObserver(ms => { for (const m of ms) { const el = m.target, was = m.oldValue !== null;
      if (was === el.hidden) continue;
      el.hidden ? animOut(el) : animIn(el); } });
  els.forEach(el => { mo.observe(el, { attributes: true, attributeFilter: ['hidden'], attributeOldValue: true });
    el.addEventListener('animationend', e => { if (e.target === el && el.hidden) el.classList.remove('bt-out'); }); }); }
const pad = n => String(n).padStart(2, '0');
const minOf = l => l.reduce((a, b) => b < a ? b : a, Infinity), maxOf = l => l.reduce((a, b) => b > a ? b : a, -Infinity); // 1.4.37: Math.min(...l) falla con más de ~125 000 elementos
const ymd = d => { d = new Date(d); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }; // fecha LOCAL (no UTC)
const hms = d => { d = new Date(d); return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
const norm = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); // sin acentos ni mayúsculas
const relPath = it => [...it.parts, it.name].join('/'); // ruta dentro de la carpeta de su estación
const itKey = it => [it.src ? it.src.label : '', ...(it.origParts || it.parts), it.origName || it.name].join('/'); // 1.4.37: clave estable de la foto (cámara + carpeta y nombre originales): no cambia al moverla
const pathOf = it => (it.src ? it.src.label + '/' : '') + relPath(it); // estación/ruta (única en todo el proyecto)
const srcOf = it => (it.src ? it.src.label : '') + '|' + (it.origParts || it.parts).join('/'); // carpeta de origen (cámara)
/* 1.4.58: una carpeta con subcarpetas <MES>/<Estación> o <Estación>/<MES> (p. ej. 2025/ABRIL/E3 o 2025/E3/ABRIL) se reparte en estaciones y meses; se apaga en Ajustes → Galería */
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const mesC = new Map(), mesIdx = n => { if (!mesC.has(n)) mesC.set(n, MESES.indexOf(norm(n).trim().replace('setiembre', 'septiembre'))); return mesC.get(n); }; // con caché: station() se llama miles de veces
const inMes = it => S.f.mes < 0 || (subOf(it) || {}).mes === S.f.mes, inF = it => (!S.f.src || station(it) === S.f.src) && inMes(it);
const origDirs = it => { const p = it.origParts || it.parts, i = p.indexOf(ROOT); return i < 0 ? p : p.slice(0, i); }; // carpetas de origen (origParts: las clasificadas recuerdan su mes y estación)
const subOf = it => { if (!S.mesest || !it.src) return null; const p = origDirs(it), v = it.src.niv; // n = niveles de carpetas que forman la estación (ahí va su Clasificadas)
  if (v) { const m = v.indexOf('mes'), e = v.indexOf('est'), x = m < 0 ? '' : p[m] || '', mi = mesIdx(x) >= 0 ? mesIdx(x) : /^\d{1,2}$/.test(x) && +x >= 1 && +x <= 12 ? +x - 1 : -1;
    return mi >= 0 || (e >= 0 && p[e]) ? { mes: mi, est: (e >= 0 && p[e]) || it.src.pair || it.src.label, n: Math.min(p.length, Math.max(m, e) + 1) } : null; } // elegido en «¿Cómo están acomodadas las carpetas?»
  if (p.length > 1 && mesIdx(p[0]) >= 0) return { mes: mesIdx(p[0]), est: p[1], n: 2 }; // MES/Estación
  if (p.length > 1 && mesIdx(p[1]) >= 0) return { mes: mesIdx(p[1]), est: p[0], n: 2 }; // Estación/MES
  return p.length === 1 && mesIdx(p[0]) >= 0 ? { mes: mesIdx(p[0]), est: it.src.pair || it.src.label, n: 1 } : null; }; // la carpeta agregada es la estación y dentro están los meses
/* 1.4.59: Clasificadas va dentro de la carpeta de su mes y estación (p. ej. 2025/ABRIL/E3/Clasificadas/Lince/) */
const clsPath = (it, ...rest) => { const u = subOf(it); return [...(u ? origDirs(it).slice(0, u.n) : []), ROOT, ...rest]; };
const inCls = it => it.parts.includes(ROOT);
const station = it => { const u = subOf(it); return u ? u.est : it.src ? (it.src.pair || it.src.label) : '(sin estación)'; }; // cada carpeta agregada es una estación (o la mitad de un par de cámaras)
const camOf = it => { const u = subOf(it); return it.src ? it.src.label + (u ? '/' + u.est : '') : ''; }; // la cámara (carpeta) de la foto
const catsTxt = it => S.blind ? (it.bl ? 'a ciegas: ' + it.bl : 'sin respuesta a ciegas') : (allCats(it).join(' + ') || 'pendiente'); // en la revisión a ciegas no se muestra la clasificación
const allCats = it => it.cat ? [it.cat, ...(it.extras || []).map(x => x.cat)] : [];
const hasCat = (it, c) => it.cat === c || (it.extras || []).some(x => x.cat === c);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Tema ---------- */
// Sin elección guardada se sigue el modo del sistema (y cambia con él); al pulsar el botón se recuerda lo elegido
function setTheme(t, keep = true) { document.documentElement.dataset.theme = t;
  const dark = t === 'dark';
  document.querySelectorAll('.themebtn').forEach(b => { b.innerHTML = '<i class="ic">' + icon(dark ? 'sun' : 'moon') + '</i>';
    b.title = dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    b.setAttribute('aria-label', b.title); });
  if (keep) sv('bt_theme', t); }
const sysDark = matchMedia('(prefers-color-scheme:dark)');
setTheme(ls('bt_theme', sysDark.matches ? 'dark' : 'light'), false);
sysDark.addEventListener('change', e => { if (!ls('bt_theme', null)) setTheme(e.matches ? 'dark' : 'light', false); });
document.querySelectorAll('.themebtn').forEach(b => b.onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

/* ---------- EXIF (JPEG): fecha, modelo, GPS ---------- */
function exif(buf) {
  const v = new DataView(buf), r = {};
  try {
    if (v.getUint16(0) !== 0xFFD8) return r;
    let o = 2;
    while (o < v.byteLength - 10) {
      const m = v.getUint16(o);
      if (m === 0xFFE1 && v.getUint32(o + 4) === 0x45786966) { tiff(v, o + 10, r); break; }
      if ((m & 0xFF00) !== 0xFF00) break;
      o += 2 + v.getUint16(o + 2);
    }
  } catch (e) {}
  return r;
}
function tiff(v, t, r) {
  const le = v.getUint16(t) === 0x4949, u16 = p => v.getUint16(p, le), u32 = p => v.getUint32(p, le);
  const ifd = off => { const m = {}, p = t + off, n = u16(p);
    for (let i = 0; i < n; i++) { const e = p + 2 + i * 12, ty = u16(e + 2), c = u32(e + 4), sz = ([0, 1, 1, 2, 4, 8][ty] || 0) * c;
      m[u16(e)] = { c, o: sz > 4 ? t + u32(e + 8) : e + 8 }; }
    return m; };
  // muchas cámaras rellenan el texto con bytes nulos: se quitan para que no lleguen al CSV
  const str = d => { let s = '';
    for (let i = 0; i < d.c; i++) s += String.fromCharCode(v.getUint8(d.o + i));
    return s.replace(/\0/g, ' ').trim(); };
  const rat = (d, i) => u32(d.o + i * 8) / (u32(d.o + i * 8 + 4) || 1);
  const i0 = ifd(u32(t + 4));
  if (i0[0x110]) r.model = str(i0[0x110]) || undefined;
  if (i0[0x8769]) { const e = ifd(u32(i0[0x8769].o)), d = e[0x9003] || e[0x9004];
    if (d) { const m = str(d).match(/(\d{4}):(\d\d):(\d\d) (\d\d:\d\d:\d\d)/);
      if (m) { r.date = `${m[1]}-${m[2]}-${m[3]}`;
        r.time = m[4]; } } }
  if (i0[0x8825]) { const g = ifd(u32(i0[0x8825].o));
    if (g[2] && g[4]) { const cv = d => rat(d, 0) + rat(d, 1) / 60 + rat(d, 2) / 3600;
      let la = cv(g[2]), lo = cv(g[4]);
      if (g[1] && str(g[1]) === 'S') la = -la; if (g[3] && str(g[3]) === 'W') lo = -lo;
      if (isFinite(la) && isFinite(lo) && (la || lo)) { r.lat = la.toFixed(6); r.lon = lo.toFixed(6); } } }
}
async function loadMeta(it) {
  if (it.meta) return it.meta;
  try {
    const f = await it.h.getFile(); it.size = f.size; it.mod = f.lastModified; if (!it.origMod && !it.cat) it.origMod = f.lastModified;
    const k = 'm|' + tkey(it), c = await tget(k); if (c) return it.meta = c; // 1.4.24: la segunda vez sale de la caché, sin leer la foto
    it.meta = /jpe?g$/i.test(it.name) ? exif(await f.slice(0, 131072).arrayBuffer()) : isVideo(it.name) ? await videoMeta(f) : {};
    tput(k, it.meta); // el EXIF (APP1) mide 64 KB como máximo
  } catch (e) { it.meta = {}; }
  return it.meta;
}
const modOf = it => it.origMod || it.mod; // fecha de modificación ORIGINAL (antes de clasificar)
// Fecha de grabación de videos MP4/MOV: caja "mvhd" (segundos desde 1904, UTC según el estándar)
async function videoMeta(f) {
  const r = {}, look = async (a, b) => { const v = new DataView(await f.slice(a, b).arrayBuffer());
    for (let i = 4; i < v.byteLength - 24; i++) if (v.getUint32(i) === 0x6d766864) { const ver = v.getUint8(i + 4), secs = ver === 1 ? v.getUint32(i + 12) * 4294967296 + v.getUint32(i + 16) : v.getUint32(i + 8);
      return secs; } return 0; };
  try { let secs = await look(0, Math.min(f.size, 4e6)); if (!secs && f.size > 4e6) secs = await look(f.size - 4e6, f.size);
    if (secs > 2082844800 + 946684800) { const d = new Date((secs - 2082844800) * 1000);
      if (isNaN(d)) return r;
      r.date = ymd(d);
      r.time = hms(d);
      r.video = true; } } catch (e) {}
  return r;
}
async function loadAllMeta(list) {
  let i = 0, n = 0; const tot = list.length;
  const worker = async () => { while (i < tot) { const it = list[i++];
      await loadMeta(it);
      if (++n % 40 === 0) toast(`Leyendo fechas de captura… ${n}/${tot}`, 0); } };
  await Promise.all(Array.from({ length: 12 }, worker)); // 1.4.24: 12 lecturas a la vez (antes 4)
}
const needMeta = () => S.sort === 'date' || S.burst || S.f.dn !== 'all' || S.f.st === 'susp';
async function prepare(force) { if (!S.items.length || !(force || needMeta())) return;
  if (S.items.every(i => i.meta)) return;
  await loadAllMeta(S.items);
  $('#toast').hidden = true; }

/* ---------- Hora de captura y corrección del reloj por estación ---------- */
const offOf = it => S.offsets[camOf(it)] || 0; // segundos (corrección de la hora de cada cámara)
const capTs = it => it.meta && it.meta.date ? Date.parse(it.meta.date + 'T' + it.meta.time) : NaN; // hora EXIF (local)
const fixTs = it => capTs(it) + offOf(it) * 1000; // hora corregida
const offTxt = s => s ? (s < 0 ? 'restar ' : 'sumar ') + fmtOff(s).slice(1) : ''; // para CSV (sin + inicial, que Excel tomaría como fórmula)
const fmtOff = s => { if (!s) return '';
  const a = Math.abs(s), h = Math.floor(a / 3600), m = Math.floor(a % 3600 / 60), x = a % 60;
  return (s < 0 ? '−' : '+') + `${pad(h)}:${pad(m)}:${pad(x)}`; };
/* Salida y puesta del sol (sin internet), con la posición GPS de la foto o de su estación.
   La hora de la cámara se interpreta en la zona horaria de esta computadora. */
const RAD = Math.PI / 180;
function sunTimes(ts, lat, lon) {
  const d = new Date(ts), J0 = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12) / 864e5 + 2440587.5;
  const n = Math.round(J0 - 2451545 + 0.0008), Js = n - lon / 360, M = (357.5291 + 0.98560028 * Js) % 360;
  const C = 1.9148 * Math.sin(M * RAD) + 0.02 * Math.sin(2 * M * RAD) + 0.0003 * Math.sin(3 * M * RAD), L = (M + C + 180 + 102.9372) % 360;
  const Jt = 2451545 + Js + 0.0053 * Math.sin(M * RAD) - 0.0069 * Math.sin(2 * L * RAD), dec = Math.asin(Math.sin(L * RAD) * Math.sin(23.4397 * RAD));
  const cw = (Math.sin(-0.833 * RAD) - Math.sin(lat * RAD) * Math.sin(dec)) / (Math.cos(lat * RAD) * Math.cos(dec));
  if (cw < -1 || cw > 1) return null; const w = Math.acos(cw) / RAD / 360, ms = j => (j - 2440587.5) * 864e5;
  return { rise: ms(Jt - w), set: ms(Jt + w) };
}
function coordsOf(it) {
  if (it.meta && it.meta.lat) return [+it.meta.lat, +it.meta.lon];
  const st = S.stations[station(it)];
  if (st && st.lat !== '' && st.lat != null && st.lon !== '' && st.lon != null && isFinite(+st.lat) && isFinite(+st.lon)) return [+st.lat, +st.lon];
  return null;
}
function sunOf(it) { const t = fixTs(it), c = coordsOf(it); if (isNaN(t) || !c) return null; return sunTimes(t, c[0], c[1]); }
// Periodo: crepúsculo = desde 1 h antes hasta 1 h después de la salida o la puesta del sol. Sin GPS: horario fijo aproximado.
function period(it) {
  const t = fixTs(it); if (isNaN(t)) return null; const s = sunOf(it), H = 3600e3;
  if (s) { if (Math.abs(t - s.rise) <= H || Math.abs(t - s.set) <= H) return 'crep'; return t > s.rise && t < s.set ? 'day' : 'night'; }
  const h = new Date(t).getHours(); return h >= 6 && h < 8 || h >= 18 && h < 20 ? 'crep' : h >= 8 && h < 18 ? 'day' : 'night';
}
const PER = { day: 'día', crep: 'crepúsculo', night: 'noche' };
// Fase lunar por fecha (algoritmo astronómico simple; luna nueva de referencia: 6 ene 2000)
function moonOf(ts) {
  const syn = 29.530588853, age = (((ts / 864e5 + 2440587.5 - 2451550.1) % syn) + syn) % syn, ill = Math.round((1 - Math.cos(2 * Math.PI * age / syn)) / 2 * 100);
  const names = ['Luna nueva', 'Creciente', 'Cuarto creciente', 'Gibosa creciente', 'Luna llena', 'Gibosa menguante', 'Cuarto menguante', 'Menguante'];
  return { name: names[Math.floor((age / syn) * 8 + 0.5) % 8], ill, age: +age.toFixed(1) };
}
// Fechas sospechosas: cámara mal configurada (antes de 2005, en el futuro o fuera de las fechas de instalación y retiro)
const badDate = it => { const t = fixTs(it); return !isNaN(t) && (new Date(t).getFullYear() < 2005 || t > Date.now() + 864e5); };
const goodTs = it => !isNaN(capTs(it)) && !badDate(it); // fecha utilizable para análisis
function suspect(it) {
  const t = fixTs(it); if (isNaN(t)) return false; if (badDate(it)) return true;
  const st = S.stations[station(it)];
  if (st) { if (st.start && ymd(t) < st.start) return true;
    if (st.end && ymd(t) > st.end) return true; }
  return false;
}

// Clave de orden: fecha EXIF; si no existe, la fecha de modificación (solo para ordenar, nunca se exporta como captura)
const dkey = it => it.meta && it.meta.date ? it.meta.date + ' ' + it.meta.time : (modOf(it) ? new Date(modOf(it) - new Date().getTimezoneOffset() * 60000).toISOString().replace('T', ' ').slice(0, 19) : '~');
function buildGroups() {
  S.groups = new Map(); if (!S.burst) return; const thr = S.burst * 1000; let cur = [];
  const flush = () => { if (cur.length > 1) cur.forEach(i => S.groups.set(i, cur)); cur = []; };
  // misma ráfaga = misma carpeta de origen (cámara) + mismo modelo + pocos segundos de diferencia
  for (const it of S.view) { const l = cur[cur.length - 1], d = l ? capTs(it) - capTs(l) : NaN;
    if (l && !S.split.has(skey(it)) && d >= 0 && d <= thr && srcOf(l) === srcOf(it) && (!l.meta.model || !it.meta.model || l.meta.model === it.meta.model)) cur.push(it);
    else { flush();
      cur = [it]; } }
  flush();
}
const groupOf = it => S.groups.get(it) || [it];
// Ráfagas separadas a mano: la foto marcada empieza una ráfaga nueva (clave estable aunque la foto se mueva al clasificarla)
const skey = it => (it.src ? it.src.label : '') + '|' + (it.origName || it.name);
function splitBurst(items) { items.forEach(i => S.split.add(skey(i))); sv('bt_split', [...S.split]); S.sig = null; applyFilters(); }

/* ---------- Teclas de especie: 1-9 para las primeras nueve, letras para las demás ---------- */
function keyOf(c) {
  if (c === GH) return 'F'; const i = S.cats.indexOf(c); if (i < 0) return ''; if (i < 9) return String(i + 1);
  if (S.keys[c] && !S.cats.slice(0, 9).includes(c)) return S.keys[c];
  const used = new Set(S.cats.slice(9).map(x => S.keys[x]).filter(Boolean)); let k = 0;
  for (const x of S.cats.slice(9)) { if (S.keys[x]) continue;
    while (k < LETTERS.length && used.has(LETTERS[k])) k++;
    if (x === c) return LETTERS[k] || '';
    k++; }
  return '';
}
const catByKey = k => [GH, ...S.cats].find(c => keyOf(c) === k);

/* ---------- Candado: una sola operación con archivos a la vez ---------- */
// Evita que un doble clic, una tecla mantenida o dos teclas rápidas muevan la misma foto dos veces a la vez.
async function locked(fn) {
  if (S.busy) { toast('Espera: todavía se está moviendo una foto…', 1500); return; }
  S.busy = true; const t = setTimeout(() => toast('Moviendo…', 0), 1500); // solo se avisa si tarda de verdad (disco lento o tarjeta SD)
  try { return await fn(); } finally { clearTimeout(t); S.busy = false; }
}

/* ---------- Deshacer: cada paso guarda [foto, especie anterior, especies adicionales anteriores] ---------- */
const updUndo = () => { $('#undo').disabled = !S.hist.length;
  $('#redo').disabled = !S.redo.length;
  if (S.proj && !S.ro) sv('bt_hist_' + S.proj.id, S.hist.map(op => op.map(([it, c, x]) => [itKey(it), c, x]))); }; // 1.4.38: Deshacer se guarda por proyecto y sobrevive al cerrar
const loadHist = () => { if (!S.proj) return [];
  const by = new Map(S.items.map(i => [itKey(i), i])); // al reabrir, cada paso vuelve a apuntar a sus fotos (las que ya no están se omiten)
  return ls('bt_hist_' + S.proj.id, []).map(op => op.map(([k, c, x]) => by.has(k) ? [by.get(k), c, x] : null).filter(Boolean)).filter(op => op.length); };
function pushHist(ch) { if (S.undoing || !ch.length) return;
  S.hist.push(ch);
  if (S.hist.length > 100) S.hist.shift();
  S.redo = [];
  updUndo(); } // una acción nueva borra lo que se podía rehacer
const snap = it => [it, it.cat, (it.extras || []).map(x => x.cat)];
// Devuelve cada foto al estado guardado y regresa el estado que tenían (para poder rehacer o volver a deshacer)
async function restore(op, word) {
  const valid = c => c === GH || S.cats.includes(c); let skipped = 0; const bad = [], inv = [];
  S.undoing = true;
  try {
    for (const [it, prev, px] of op) {
      const before = snap(it);
      try {
        if (prev) { if (!valid(prev)) { skipped++;
            continue; } if (it.cat !== prev) await classifyOne(it, prev);
          await setExtras(it, (px || []).filter(valid)); }
        else if (it.cat) await unclassifyOne(it);
        inv.push(before); if (op.length > 1) saveReg();
      } catch (e) { bad.push(`${it.name}: ${e.message}`); }
    }
  } finally { S.undoing = false; }
  saveReg(); applyFilters(op.map(x => x[0]));
  if (!$('#lb').hidden && S.view.includes(op[0][0])) show(op[0][0]); else if (S.cur) show(S.cur);
  toast(bad.length ? `No se pudo ${word.toLowerCase()} todo: ${bad[0]}` : skipped ? `${word === 'Deshacer' ? 'Deshecho' : 'Rehecho'}, pero ${skipped} foto(s) no se restauraron porque su categoría ya no existe.` : (word === 'Deshacer' ? 'Deshecho.' : 'Rehecho.'), bad.length ? 8000 : 2500, false, !!bad.length);
  return inv;
}
async function undo() { if (S.blind) return toast('En la revisión a ciegas no se usa Deshacer: vuelve a elegir la especie o pulsa U.', 4000);
  const op = S.hist.pop();
  updUndo();
  if (!op) return toast('No hay nada que deshacer.');
  const inv = await restore(op, 'Deshacer');
  if (inv.length) S.redo.push(inv);
  updUndo(); }
async function redo() { if (S.blind) return;
  const op = S.redo.pop();
  updUndo();
  if (!op) return toast('No hay nada que rehacer.');
  const inv = await restore(op, 'Rehacer');
  if (inv.length) S.hist.push(inv);
  updUndo(); }
$('#undo').onclick = () => locked(undo); $('#redo').onclick = () => locked(redo);

/* ---------- Estaciones y proyectos ----------
   Cada carpeta agregada es UNA estación (todo lo que tiene dentro, con sus subcarpetas, pertenece a ella).
   Las fotos clasificadas se mueven a <carpeta de la estación>/Clasificadas/<Especie>/: nunca salen de su carpeta.
   Cada carpeta guarda su propio registro (.biotrampa.json): nombre de la estación, sus datos, corrección de hora y datos de cada foto.
   El proyecto (grupo de carpetas, nombre y mapa) se recuerda en este navegador. */
async function readJson(dir, name) { try { return JSON.parse(await (await (await dir.getFileHandle(name)).getFile()).text()); } catch (e) { return null; } }
const projName = () => S.proj ? S.proj.name : (S.srcs[0] ? S.srcs[0].label : 'BioTrampa');
async function loadSrcReg(src) {
  src.reg = {}; src.regExists = false; if (!src.h || !src.h.getFileHandle) return;
  let j = await readJson(src.h, REG);
  if (!j) { j = await readJson(src.h, REG + '.tmp');
    if (j) { src.regTmp = true;
      console.info('Registro recuperado de ' + REG + '.tmp en ' + src.name); } } // se cerró mientras se creaba
  if (!j) { // migración desde la versión 0.2 (Clasificadas/.biotrampa.json)
    try { const v1 = await readJson(await src.h.getDirectoryHandle(ROOT), REG);
      if (v1 && v1.files) { j = { files: {} };
        for (const [k, v] of Object.entries(v1.files)) j.files[ROOT + '/' + k] = v; } } catch (e) {}
  } else src.regExists = true;
  if (!j) return;
  src.reg = j.files || {}; if (j.nombre) src.label = String(j.nombre);
  let st = j.estacion || null, off = j.hora || 0; // versiones anteriores: datos por subcarpeta; si solo había una, se adopta
  if (!st && j.stations) { const v = Object.values(j.stations); if (v.length === 1) st = v[0]; }
  if (!off && j.offsets) { const v = Object.values(j.offsets); if (v.length === 1) off = v[0]; }
  src._st = st; src._off = off; src._sub = j.sub || {}; if (Array.isArray(j.niveles)) src.niv = j.niveles; if (j.mapa && !S.mapCfg) S.mapCfg = { b: j.mapa.b || null, m: j.mapa.m || {} };
  if (j.sci) { Object.assign(S.sci, j.sci); sv('bt_sci', S.sci); }
  if (j.par) src.pair = String(j.par); // cámara en par: comparte estación con otra carpeta
}
let regRun = null, regAgain = false;
function saveReg() { // en segundo plano, en orden y sin escrituras simultáneas (registro de cada carpeta y proyecto)
  if (S.ro || !S.srcs.length) return;
  if (regRun) { regAgain = true; return regRun; }
  regRun = (async () => { do { regAgain = false;
      for (const src of S.srcs) await writeReg(src);
      await saveIndFiles();
      await saveProj(); } while (regAgain);
    regRun = null; })();
  return regRun;
}
function regEntry(it) {
  const e = {};
  if (it.cat && inCls(it)) { e.o = it.origParts ? [...it.origParts, it.origName].join('/') : null;
    e.m = it.origMod || null;
    e.c = it.cls || ''; }
  if (it.extras && it.extras.length) { // copias de versiones anteriores (archivo) y, desde la 1.0, especies adicionales solo anotadas (sin archivo)
    const cp = it.extras.filter(x => x.parts).map(x => ({ p: [...x.parts, x.name].join('/'), c: x.cat })), tg = it.extras.filter(x => !x.parts).map(x => x.cat);
    if (cp.length) e.x = cp; if (tg.length) e.xt = tg; }
  if (it.note) e.n = it.note;
  const obs = {};
  for (const c of allCats(it)) { const o = it.obs && it.obs[c];
    if (o && Object.values(o).some(v => v !== '' && v != null)) obs[c] = o; } // también flanco, calidad, rosetas… del individuo
  if (Object.keys(obs).length) e.obs = obs;
  if (it.rev) { e.rv = 1; if (it.revWhy) e.rw = it.revWhy; } if (it.ver) { e.vf = it.ver; if (it.verBy) e.vb = it.verBy; }
  if (it.bl) { e.bl = it.bl; if (it.bb) e.bb = it.bb; if (it.br) e.br = it.br; } // doble revisión a ciegas
  return Object.keys(e).length ? e : null;
}
async function writeReg(src) {
  if (!src.h || !src.h.getFileHandle) return;
  const files = {}; for (const it of S.items) { if (it.src !== src) continue; const e = regEntry(it); if (e) files[relPath(it)] = e; }
  const sci = {}; for (const c of [GH, ...S.cats]) if (S.sci[c]) sci[c] = S.sci[c];
  const st = S.stations[src.pair || src.label], off = S.offsets[src.label] || 0, sub = {}; // 1.4.58: sub = datos y hora de las estaciones de sus subcarpetas
  for (const it of S.items) { const u = it.src === src && subOf(it); if (!u || sub[u.est]) continue; const d = S.stations[u.est], h = S.offsets[camOf(it)];
    if (d || h) sub[u.est] = { estacion: d || null, hora: h || 0 }; }
  if (!Object.keys(files).length && !st && !off && !src.niv && !src.pair && src.label === src.name && !src.regExists) return;
  try {
    const data = JSON.stringify({ version: 3, nota: 'Registro de BioTrampa de esta estación: nombre, datos de la estación, corrección de hora y, por foto, origen, especies adicionales, datos de la observación y marcas de revisión. No lo borres.', nombre: src.label, carpeta: src.name, par: src.pair || null, estacion: st || null, hora: off, niveles: src.niv || null, sub, sci, files }, null, 1);
    if (src.regExists && data === src.regLast) return; // sin cambios en esta estación: no se reescribe (con muchas estaciones, cada clic escribía todos los registros)
    // Chrome escribe en un archivo aparte y lo cambia al cerrar, así que un registro que ya existe nunca queda a medias.
    // Pero crear uno nuevo deja un archivo vacío hasta terminar: la primera vez se escribe en .tmp y luego se renombra.
    const fresh = !src.regExists || !(await exists(src.h, REG).catch(() => false));
    const fh = await src.h.getFileHandle(fresh ? REG + '.tmp' : REG, { create: true }), w = await fh.createWritable();
    await w.write(data); await w.close();
    if (fresh) { if (typeof fh.move === 'function') await fh.move(REG);
      else { const w2 = await (await src.h.getFileHandle(REG, { create: true })).createWritable();
        await w2.write(data);
        await w2.close();
        try { await src.h.removeEntry(REG + '.tmp'); } catch (e) {} } }
    if (src.regTmp && !fresh) { try { await src.h.removeEntry(REG + '.tmp'); } catch (e) {} } src.regTmp = false; // ya recuperado: se borra la copia temporal
    src.regExists = true; src.regLast = data;
  } catch (e) { console.warn('No se pudo guardar el registro de BioTrampa en ' + src.name, e);
    if (!src.regWarned) { src.regWarned = true;
      toast(`No se pudo guardar el registro de «${src.label}» (${e.message}). Sin él se pierde la carpeta de origen de las fotos clasificadas: revisa el espacio libre y el permiso de la carpeta.`, 12000, false, true); } }
}
// IndexedDB: proyectos guardados (identificadores de carpetas que Chrome deja recordar) e imagen del mapa
const idb = (mode, fn) => new Promise((res, rej) => { const r = indexedDB.open('biotrampa', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('h');
  r.onerror = () => rej(r.error);
  r.onsuccess = () => { const tx = r.result.transaction('h', mode), q = fn(tx.objectStore('h'));
    tx.oncomplete = () => { r.result.close();
      res(q && q.result); };
    tx.onerror = () => { r.result.close();
      rej(tx.error); }; }; });
const idbGet = k => idb('readonly', s => s.get(k)).catch(() => null), idbPut = (k, v) => idb('readwrite', s => s.put(v, k)).catch(() => {});
async function saveProj() {
  if (S.ro || !S.proj) return;
  const handles = [...S.srcs.map(s => s.h), ...S.pending.map(p => p.h)].filter(Boolean);
  const prev = (await idbGet('proj:' + S.proj.id)) || {};
  await idbPut('proj:' + S.proj.id, { id: S.proj.id, name: S.proj.name, handles, mapCfg: S.mapCfg || null, last: S.lastSeen || prev.last || null, sp: spState() });
  const list0 = (await idbGet('projects')) || [], list = list0.filter(p => p.id !== S.proj.id), oldE = list0.find(p => p.id === S.proj.id);
  const old = oldE || {}, tot = S.items.length, dn = S.items.filter(i => i.cat).length; // si faltan permisos, se conserva el avance anterior
  const cnt = new Map(); for (const it of S.items) for (const c of allCats(it)) if (c !== GH) cnt.set(c, (cnt.get(c) || 0) + 1);
  const top = S.pending.length && old.top ? old.top : [...cnt].sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]); // especies más vistas, para la pantalla de inicio
  const pics = []; // 3 miniaturas ya guardadas en la caché (primero fotos con animal) para el mosaico del inicio
  for (const it of [...S.items.filter(i => i.cat && i.cat !== GH).reverse(), ...S.items]) { if (pics.length === 3) break;
    if (!it.tk || isVideo(it.name)) continue;
    const b = await tget(it.tk);
    if (b && !pics.includes(b)) pics.push(b); }
  list.unshift({ id: S.proj.id, name: S.proj.name, n: handles.length, t: Date.now(), tot: S.pending.length && old.tot ? old.tot : tot, done: S.pending.length && old.tot ? old.done : dn, top, last: S.lastSeen || old.last || null, pics: pics.length ? pics : old.pics || [] });
  await idbPut('projects', list); await idbPut('lastProj', S.proj.id);
}
const uniqLabel = (l, except) => { let k = 1, x = l;
  while (S.srcs.some(s => s !== except && norm(s.label) === norm(x))) x = `${l} (${++k})`;
  return x; };
// 1.4.13: cada proyecto guarda su propia lista de especies (con teclas, nombres científicos y especies con individuos).
// Los proyectos de antes no la tenían: usan la lista que había al estrenar la 1.4.13 (se guarda una sola vez).
if (!ls('bt_sp_legacy', null)) sv('bt_sp_legacy', { cats: S.cats, sci: S.sci, keys: S.keys, created: S.created, used: S.used });
const spState = () => ({ cats: S.cats, sci: S.sci, keys: S.keys, created: S.created, used: S.used, indSp: S.indSp, fsci: S.fsci });
function setSpecies(p) { // proyecto nuevo: setSpecies({ indSp: [] }) = sin especies (solo Fantasmas) y ninguna marcada para individuos
  S.cats = [...(p.cats || [])];
  S.sci = Object.assign({}, p.sci);
  S.keys = Object.assign({}, p.keys);
  S.created = Object.assign({}, p.created);
  S.used = Object.assign({}, p.used);
  S.indSp = [...(p.indSp || S.indSp || [])];
  S.fsci = Object.assign({}, p.fsci);
  sv('bt_cats', S.cats);
  sv('bt_sci', S.sci);
  sv('bt_keys', S.keys);
  sv('bt_created', S.created);
  sv('bt_used', S.used);
  sv('bt_indsp', S.indSp);
  sv('bt_fsci', S.fsci);
  renderSide();
}
function resetAll() {
  closeLb();
  S.srcs.forEach(dropLock); // 1.4.39: se suelta la nota de «ocupada» de las estaciones que se cierran
  S.srcs = [];
  S.pending = [];
  S.items = [];
  S.multi.clear();
  S.f.src = null;
  S.f.cat = 'all';
  S.empty = null;
  S.rate = [];
  S.stations = {};
  S.offsets = {};
  S.mapCfg = null;
  S.proj = null;
  S.ind = { list: {}, act: 0 };
  S.indDirty = false;
  resetThumbs();
  if (typeof BASEC !== 'undefined') { BASEC.clear();
    for (const m of [fullUrls, refUrls]) { m.forEach(u => URL.revokeObjectURL(u));
      m.clear(); } } // 1.4.37: imágenes de la ficha, comparar e imprimir del proyecto anterior
}
/* 1.4.39: estación ocupada. Al abrir una estación se deja una nota en su carpeta (quién y desde cuándo). Si otra computadora
   la tiene abierta, se avisa antes de abrirla: dos personas a la vez en la misma carpeta (Drive, OneDrive…) se borran los cambios.
   La nota se renueva cada 2 min y caduca a los 10 (por si la otra computadora se apagó sin cerrar BioTrampa). */
const LOCK = '.biotrampa_ocupado.json', LOCK_MS = 10 * 60e3;
const DEV = (() => { let d = ls('bt_dev', ''); if (!d) { d = Math.random().toString(36).slice(2) + Date.now().toString(36); sv('bt_dev', d); } return d; })(); // esta computadora (este navegador)
const lockOf = async h => { const j = await readJson(h, LOCK); return j && j.id !== DEV && Date.now() - (j.latido || 0) < LOCK_MS ? j : null; }; // nota vigente de OTRA computadora, o null
async function writeLock(src) {
  if (S.ro || !src.h || !src.h.getFileHandle) return;
  try { const w = await (await src.h.getFileHandle(LOCK, { create: true })).createWritable();
    await w.write(JSON.stringify({ app: 'BioTrampa', nota: 'Estación abierta en BioTrampa. Se borra sola al cerrar.', id: DEV, nombre: $('#reviewer').value.trim() || 'otra persona', desde: src.lockSince || (src.lockSince = Date.now()), latido: Date.now() }));
    await w.close(); } catch (e) {} }
async function dropLock(src) { try { const j = await readJson(src.h, LOCK); if (j && j.id === DEV) await src.h.removeEntry(LOCK); } catch (e) {} } // solo la nota propia
setInterval(async () => { for (const s of S.srcs) { const o = await lockOf(s.h).catch(() => null);
  if (!o) { writeLock(s); continue; } // se renueva la propia; si otra computadora la tomó, no se pelea por ella
  if (!s.lockWarned) { s.lockWarned = true; toast(`${o.nombre} abrió «${s.label}» en otra computadora. Si las dos clasifican a la vez, una puede borrar los cambios de la otra.`, 15000, false, true); } } }, 120e3);
addEventListener('pagehide', () => S.srcs.forEach(dropLock)); // al cerrar (si no alcanza, la nota caduca sola)
async function loadSource(h) { // lee una carpeta como estación y suma sus fotos
  const src = { h, name: h.name, label: h.name, reg: {} };
  if (!S.ro && h.getFileHandle) { const o = await lockOf(h).catch(() => null);
    if (o && !confirm(`«${h.name}» está abierta en otra computadora por ${o.nombre} desde el ${ymd(o.desde)} a las ${hms(o.desde).slice(0, 5)}.\n\nSi las dos trabajan a la vez en la misma estación, una puede borrar los cambios de la otra.\n\nAceptar: abrirla de todos modos.\nCancelar: esperar (queda en el proyecto para abrirla después).`)) throw Object.assign(new Error(`está ocupada por ${o.nombre}`), { busy: true }); }
  await loadSrcReg(src); await loadIndFile(src); const want = src.label; src.label = uniqLabel(src.label);
  toast(`Leyendo «${src.label}»…`, 0); const before = S.items.length;
  try { await scan(h, [], src); } catch (e) { S.items = S.items.filter(i => i.src !== src);
    throw e; } // sin fotos huérfanas si falla a la mitad
  if (src._st) S.stations[src.pair || src.label] = src._st;
  if (src._off) S.offsets[src.label] = src._off;
  for (const [e, v] of Object.entries(src._sub || {})) { if (v.estacion) S.stations[e] = v.estacion; if (v.hora) S.offsets[src.label + '/' + e] = v.hora; } delete src._sub; // se guardan aunque el reconocimiento esté apagado
  delete src._st;
  delete src._off; // 1.4.37: después de leer (si falla, no queda una estación fantasma)
  attachCopies(src); S.srcs.push(src); writeLock(src);
  if (want !== src.label) toast(`Ya había una estación llamada «${want}»; esta se llamará «${src.label}». Puedes cambiarle el nombre en Proyecto.`, 8000);
  return S.items.length - before;
}
async function sameOrNested(h) { // la misma carpeta, una que la contiene o una que está dentro: contaría fotos dos veces
  for (const s of [...S.srcs, ...S.pending]) { if (!s.h || !s.h.isSameEntry) continue;
    try { if (await s.h.isSameEntry(h)) return `«${s.label || s.h.name}» ya está en el proyecto.`;
      if (s.h.resolve && h.resolve) { if (await h.resolve(s.h)) return `Esa carpeta contiene a la estación «${s.label || s.h.name}». Agrega cada cámara por separado.`;
        if (await s.h.resolve(h)) return `Esa carpeta está dentro de la estación «${s.label || s.h.name}».`; } } catch (e) {} }
  return '';
}
async function addStation() {
  if (S.busy) return toast('Espera a que termine de moverse la foto.');
  if (!window.showDirectoryPicker) { $('#pick').click(); return; }
  const h = await pickFolder(); if (h) return addHandle(h);
}
async function pickFolder() {
  try { return await showDirectoryPicker({ mode: 'readwrite', id: 'biotrampa' }); }
  catch (e) { toast(e.name === 'AbortError' ? 'No se agregó ninguna carpeta (se canceló o no se concedió el permiso de edición).'
    : /system|sistema|blocked|SecurityError|NotAllowed/i.test(e.name + ' ' + e.message) ? 'Chrome no deja usar carpetas del sistema completas (Escritorio, Documentos, Descargas). Elige una subcarpeta, por ejemplo la de la tarjeta de la cámara.' : 'No se pudo abrir la carpeta: ' + e.message, 8000);
    return null; }
}
async function addCamTo(id) { // «Agregar cámara» del inicio: primero se elige la carpeta (Chrome lo pide justo después del clic) y luego se abre el proyecto
  if (!window.showDirectoryPicker) return addStation(); const h = await pickFolder(); if (!h) return;
  await openProject(id); addHandle(h);
}
async function addHandle(h, quiet) { // agrega una carpeta ya elegida (con el selector o arrastrándola) como estación
  const dup = await sameOrNested(h); if (dup) { toast(dup, 7000); return 0; }
  try {
    if (regRun) await regRun; if (S.ro) resetAll(); S.ro = false;
    const isNew = !S.proj;
    if (isNew) { setSpecies({ indSp: [] });
      S.ind = { list: {}, act: 0 }; } // 1.4.13: proyecto nuevo sin las especies ni los individuos del anterior
    if (!S.proj) S.proj = { id: Date.now().toString(36), name: `Muestreo ${ymd(Date.now())}` }; // el nombre se cambia en el asistente o en el menú del proyecto
    const indBefore = new Set(Object.keys(S.ind.list)), n = await loadSource(h);
    if (!n) { const s0 = S.srcs.pop();
      delete S.stations[s0.label];
      delete S.offsets[s0.label];
      if (!S.srcs.length && !S.pending.length) S.proj = null;
      $('#toast').hidden = true;
      renderProjMenu();
      applyFilters();
      toast(`«${h.name}» no tiene fotos ni videos (también se revisaron sus subcarpetas), así que no se agregó. Elige la carpeta de la tarjeta de la cámara.`, 8000);
      return 0; }
    const lbl = S.srcs[S.srcs.length - 1].label; pruneIndFrom(indBefore, S.srcs[S.srcs.length - 1]);
    await saveProj();
    await afterScan(quiet ? '' : `«${lbl}» agregada: ${n} archivo(s). ${S.srcs.length > 1 ? `El proyecto tiene ${S.srcs.length} estaciones.` : 'Agrega las demás cámaras con el «+» de Estaciones o arrastrándolas a la ventana.'}`);
    const after = () => { if (isNew) openWizard(); else if (ls('bt_autost', true)) autoFillStation(lbl); };
    if (!quiet && S.mesest && openNiv(S.srcs[S.srcs.length - 1], after)) return n; // 1.4.58: subcarpetas → primero se acomodan
    after();
    return n;
  } catch (e) { toast(e.busy ? `«${h.name}» no se agregó: ${e.message}. Agrégala cuando la otra persona la cierre.` : 'No se pudo leer la carpeta: ' + e.message, 8000); return 0; }
}
/* 1.4.58: ventana «¿Cómo están acomodadas las carpetas?»: cada nivel de subcarpetas es Mes, Estación o Nada. Se llena con lo reconocido. */
function openNiv(src, then) {
  const L = [[], [], []], ex = [];
  for (const it of S.items) { if (it.src !== src) continue; const p = origDirs(it); if (!p.length) continue;
    p.slice(0, 3).forEach((n, k) => { if (!L[k].includes(n)) L[k].push(n); });
    if (ex.length < 4 && !ex.some(e => e.parts[0] === p[0] && e.parts[1] === p[1])) ex.push({ parts: p, name: it.origName || it.name }); }
  while (L.length && !L[L.length - 1].length) L.pop();
  L.forEach(l => l.sort((a, b) => mesIdx(a) - mesIdx(b) || a.localeCompare(b, undefined, { numeric: true })));
  const auto = L.map(l => l.some(n => mesIdx(n) >= 0) ? 'mes' : 'nada'), ie = L.findIndex((l, k) => auto[k] === 'nada' && l.length > 1);
  if (ie >= 0) auto[ie] = 'est';
  if (!L.length || (then && !auto.some(v => v !== 'nada'))) return false; // sin meses ni varias carpetas no hay nada que acomodar
  let r = src.niv && src.niv.length ? L.map((l, k) => src.niv[k] || 'nada') : auto;
  const T = { mes: 'Mes', est: 'Estación', nada: 'Nada' };
  const draw = () => { const im = r.indexOf('mes'), ie2 = r.indexOf('est'), tmp = { niv: r, label: src.label, pair: src.pair };
    $('#niv_root').textContent = src.label;
    $('#niv_path').innerHTML = `<span class="nivr">${esc(src.name)}</span>` + L.map((l, k) => `<span class="nivs">›</span><div class="nivl"><b>${esc(l[0])}${l.length > 1 ? ` <small>y ${l.length - 1} más</small>` : ''}</b><div class="seg" data-k="${k}">${Object.keys(T).map(v => `<button data-v="${v}" class="${r[k] === v ? 'on' : ''}">${T[v]}</button>`).join('')}</div></div>`).join('');
    const us = S.items.filter(i => i.src === src).map(i => subOf({ ...i, src: tmp })), ne = new Set(us.map(u => u ? u.est : src.label)).size, nm = new Set(us.filter(u => u && u.mes >= 0).map(u => u.mes)).size;
    $('#niv_big').innerHTML = `<div><b>${fmtN(ne)}</b><span>${ne === 1 ? 'estación' : 'estaciones'}${ie2 < 0 ? ' (toda la carpeta)' : ''}</span></div><div><b>${nm || '—'}</b><span>${nm ? 'meses' : 'sin meses'}</span></div><div><b>${fmtN(us.length)}</b><span>fotos</span></div>`;
    $('#niv_rows').innerHTML = '<div class="nivrow h"><span>Carpeta</span><span>Estación</span><span>Mes</span></div>' + ex.map(e => { const u = subOf({ src: tmp, parts: e.parts });
      return `<div class="nivrow"><code>${esc([src.name, ...e.parts, e.name].join('/'))}</code><b>${esc(u ? u.est : src.label)}</b><span>${u && u.mes >= 0 ? MESES[u.mes] : '—'}</span></div>`; }).join(''); };
  $('#niv_path').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = +b.parentNode.dataset.k, v = b.dataset.v;
    if (v !== 'nada') r = r.map(x => x === v ? 'nada' : x); r[k] = v; draw(); };
  const done = async niv => { src.niv = niv; closeOver(); S.f.mes = -1; S.f.src = null;
    const mv = S.items.filter(i => i.src === src && i.cat && !i.tagOnly && inCls(i) && i.parts.join('/') !== clsPath(i, catDir(i.cat), ...(indOf(i) ? [indOf(i)] : [])).join('/')); // 1.4.59: las ya clasificadas pasan a la Clasificadas de su mes y estación
    if (mv.length && !noMove() && confirm(`${mv.length} foto(s) ya clasificada(s) se moverán a la carpeta Clasificadas de su mes y estación. ¿Continuar?`)) {
      const cs = new Set(mv.map(i => catDir(i.cat)));
      if (await locked(() => indFolders(mv))) toast(`${mv.length} foto(s) movidas a la Clasificadas de su mes y estación.`, 5000);
      for (const c of cs) await dropFolder(null, c); refreshCards(mv); }
    saveReg(); applyFilters(); if (then) then(); };
  $('#niv_ok').onclick = () => done(r.slice());
  $('#niv_one').onclick = () => done([]);
  draw(); openOver('#nivdlg'); return true;
}
/* Datos de la estación tomados de sus fotos: primera y última fecha, y promedio del GPS. Solo llena lo que falta. */
async function autoFillStation(lbl, silent) {
  const l = S.items.filter(i => station(i) === lbl); if (!l.length) return false;
  if (l.some(i => !i.meta)) { await loadAllMeta(l.filter(i => !i.meta)); $('#toast').hidden = true; }
  const st = { ...(S.stations[lbl] || {}) }, t = photoDates(lbl), g = photoGps(lbl), ch = [];
  if (t && !st.start && !st.end) { [st.start, st.end] = t; ch.push('fechas'); }
  if (g && !(st.lat && st.lon)) { st.lat = g[0].toFixed(6); st.lon = g[1].toFixed(6); ch.push('GPS'); }
  if (!ch.length) return false;
  S.stations[lbl] = st; saveReg(); if (!$('#sum').hidden) renderSummary();
  if (!silent) toast(`«${lbl}»: se llenaron ${ch.join(' y ')} con sus fotos. Revísalos en Resumen → Estaciones o con … junto a la estación.`, 6000);
  return true;
}
/* Asistente al crear un proyecto: nombre, lista de especies y datos automáticos de las estaciones */
function openWizard() {
  if (!S.proj) return; $('#pj_n').value = S.proj.name; $('#pj_auto').checked = ls('bt_autost', true);
  $('#pj_sp').innerHTML = `<option value="keep">Empezar vacía (solo Fantasmas)</option><option value="ne">Lista de ejemplo (fauna del noreste de México)</option><option value="imp">Importar una lista (.json)…</option>`; // 1.4.37: vuelve la lista de ejemplo (su código seguía)
  openOver('#pjdlg'); setTimeout(() => { $('#pj_n').focus(); $('#pj_n').select(); }, 0);
}
$('#pj_n').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#pj_ok').click(); } });
$('#pj_ok').onclick = async () => {
  const nm = $('#pj_n').value.trim(); if (nm && S.proj) { S.proj.name = nm; renderProjMenu(); }
  sv('bt_autost', $('#pj_auto').checked); $('#autost').checked = $('#pj_auto').checked; const sp = $('#pj_sp').value;
  closeOver(); await saveProj(); renderHome();
  if (sp === 'ne') loadExampleList(true); else if (sp === 'imp') spImport();
  if ($('#pj_auto').checked) { let n = 0;
    for (const s of S.srcs) if (await autoFillStation(s.pair || s.label, true)) n++;
    if (n) toast(`Se llenaron las fechas y el GPS de ${n} estación(es) con sus fotos. Puedes corregirlos en Resumen → Estaciones.`, 6000); }
};
// Arrastrar carpetas a la ventana: cada una se agrega como estación
let dragN = 0;
const isFolderDrag = e => e.dataTransfer && [...e.dataTransfer.items || []].some(i => i.kind === 'file');
addEventListener('dragenter', e => { if (!isFolderDrag(e) || !window.showDirectoryPicker || !$('#impdlg').hidden) return;
  dragN++;
  $('#dropov').hidden = false; });
addEventListener('dragleave', () => { if (--dragN <= 0) { dragN = 0; $('#dropov').hidden = true; } });
addEventListener('dragover', e => { if (isFolderDrag(e)) e.preventDefault(); });
addEventListener('drop', async e => {
  if (!isFolderDrag(e)) return; e.preventDefault(); dragN = 0; $('#dropov').hidden = true;
  if (!$('#impdlg').hidden) return impFiles([...e.dataTransfer.files]); // 1.4.24: en Importar, las imágenes sueltas son referencias
  if (!window.showDirectoryPicker) return toast('Este navegador no permite agregar carpetas arrastrándolas. Usa Chrome o Edge.', 5000);
  if (S.busy) return toast('Espera a que termine de moverse la foto.');
  const hs = (await Promise.all([...e.dataTransfer.items].filter(i => i.kind === 'file' && i.getAsFileSystemHandle).map(i => i.getAsFileSystemHandle().catch(() => null)))).filter(Boolean);
  const dirs = hs.filter(h => h.kind === 'directory');
  if (!dirs.length) return toast('Arrastra carpetas (la de cada cámara), no fotos sueltas.', 5000);
  let ok = 0, tot = 0;
  for (const h of dirs) { let p = 'prompt'; try { p = await h.requestPermission({ mode: 'readwrite' }); } catch (x) {}
    if (p !== 'granted') { toast(`No se concedió el permiso de edición para «${h.name}».`, 5000); continue; }
    const n = await addHandle(h, dirs.length > 1); if (n) { ok++; tot += n; } }
  if (dirs.length > 1) toast(`${ok} de ${dirs.length} carpeta(s) agregada(s) como estación: ${tot} archivo(s).`, 6000);
});
async function openProject(id, open) { // open: abrir en el visor la foto donde te quedaste
  if (S.busy) return toast('Espera a que termine de moverse la foto.');
  const rec = await idbGet('proj:' + id); if (!rec) return toast('No se encontró ese proyecto en este navegador.', 5000);
  if (regRun) await regRun;
  await saveProj();
  resetAll();
  S.ro = false;
  S.proj = { id: rec.id, name: rec.name };
  S.mapCfg = rec.mapCfg || null;
  setSpecies(rec.sp || Object.assign({ indSp: S.indSp }, ls('bt_sp_legacy', {}))); // 1.4.13: la lista de especies de este proyecto
  const lost = [], busy = [];
  for (const h of rec.handles || []) {
    let p = 'prompt';
    try { p = await h.queryPermission({ mode: 'readwrite' });
      if (p !== 'granted') p = await h.requestPermission({ mode: 'readwrite' }); } catch (e) { p = 'prompt'; }
    if (p === 'granted') { try { await loadSource(h); } catch (e) { (e.busy ? busy : lost).push(h.name);
        S.pending.push({ h, label: h.name }); } } else S.pending.push({ h, label: h.name }); // 1.4.37: si no se pudo leer (disco desconectado) se queda en el proyecto para reintentar
  }
  await saveProj();
  await afterScan(`Proyecto «${rec.name}»: ${S.srcs.length} estación(es), ${S.items.length} archivo(s).${S.pending.length ? ` Falta dar permiso a ${S.pending.length}.` : ''}${lost.length ? ` No se encontraron: ${lost.join(', ')} (¿se movieron o borraron?).` : ''}${busy.length ? ` Ocupadas en otra computadora: ${busy.join(', ')}.` : ''}`);
  if (rec.last) continueAt(rec.last, open);
  if (ls('bt_askrev', true)) askWho();
}
// 1.4.40: «¿Quién revisa hoy?» al abrir un proyecto; el nombre es el mismo de Ajustes › Revisión
function askWho() { $('#who_name').value = $('#reviewer').value;
  $('#who_ask').checked = true;
  const box = $('#who_chips');
  box.textContent = '';
  for (const n of ls('bt_revs', [])) { const b = document.createElement('button');
    b.textContent = n;
    b.onclick = () => { $('#who_name').value = n;
      $('#who_ok').click(); };
    box.appendChild(b); }
  openOver('#whodlg');
  $('#who_name').focus(); }
$('#who_ask').onchange = e => { sv('bt_askrev', e.target.checked); // se guarda al momento, aunque se cierre con Esc
  $('#askrev').checked = e.target.checked; };
$('#who_no').onclick = () => closeOver();
$('#who_ok').onclick = () => { const n = $('#who_name').value.trim().replace(/\s+/g, ' ');
  if (n) { $('#reviewer').value = n;
    sv('bt_rev', n);
    sv('bt_revs', [n, ...ls('bt_revs', []).filter(x => x !== n)].slice(0, 6));
    S.srcs.forEach(writeLock); } // la nota de estación ocupada lleva el nombre nuevo
  closeOver(); };
$('#who_name').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault();
    $('#who_ok').click(); } });
function continueAt(last, open) { // vuelve a la estación y la foto donde te quedaste
  const it = S.items.find(i => station(i) === last.st && relPath(i) === last.p) || S.items.find(i => station(i) === last.st && i.origName === last.o);
  if (!it) return; S.lastSeen = last;
  if (S.srcs.length > 1) { S.f.src = it.src.label; applyFilters(); }
  if (open && S.view.includes(it)) return show(it);
  requestAnimationFrame(() => { const head = groupOf(it)[0], card = $(`#grid .card[data-id="${head.id}"]`); if (!card) return;
    card.scrollIntoView({ block: 'center' }); card.classList.add('here'); setTimeout(() => card.classList.remove('here'), 2600); });
  toast(`Seguiste donde te quedaste: ${station(it)} · ${it.origName || it.name}.`, 5000);
}
let lastT = null;
function noteSeen(it) { S.lastSeen = { st: station(it), p: relPath(it), o: it.origName || it.name, n: S.view.indexOf(it) + 1 };
  clearTimeout(lastT);
  lastT = setTimeout(() => saveProj(), 1500); }
async function grantPending(i) { // Chrome pide un clic por carpeta para dar permiso
  const p = S.pending[i]; if (!p) return;
  try { if ((await p.h.requestPermission({ mode: 'readwrite' })) !== 'granted') return toast(`No se concedió el permiso para «${p.label}».`, 5000);
    S.pending.splice(i, 1); const n = await loadSource(p.h); await saveProj(); afterScan(`«${p.label}» lista: ${n} archivo(s).`); }
  catch (e) { if (!S.pending.includes(p)) { S.pending.splice(i, 0, p);
      renderPending();
      renderProjMenu(); } toast(`No se pudo abrir «${p.label}»: ${e.message}`, 7000); }
}
function renderPending() {
  const b = $('#pend'); b.hidden = !S.pending.length; if (!S.pending.length) return;
  b.innerHTML = `<span>Chrome necesita tu permiso para abrir ${S.pending.length === 1 ? 'esta estación' : 'estas estaciones'} del proyecto:</span> ` + (S.pending.length > 1 ? '<button class="main" data-all="1" title="Chrome mostrará un aviso por carpeta, uno tras otro">Dar permiso a todas</button> ' : '') + S.pending.map((p, i) => `<button data-i="${i}" title="Dar permiso para leer y mover fotos en esta carpeta">${esc(p.label)}</button>`).join(' ');
  b.querySelectorAll('button[data-i]').forEach(x => x.onclick = () => grantPending(+x.dataset.i));
  const all = b.querySelector('[data-all]'); if (all) all.onclick = grantAll;
}
async function grantAll() { // Chrome pide confirmar cada carpeta; se piden seguidas. Si Chrome exige otro clic, quedan los botones de las que falten.
  const list = [...S.pending]; let ok = 0, tot = 0;
  for (const p of list) { let r = 'prompt'; try { r = await p.h.requestPermission({ mode: 'readwrite' }); } catch (e) { break; }
    if (r !== 'granted') continue;
    S.pending = S.pending.filter(x => x !== p);
    try { tot += await loadSource(p.h);
      ok++; } catch (e) { S.pending.push(p); } }
  await saveProj();
  await afterScan(ok ? `${ok} estación(es) abiertas: ${tot} archivo(s).${S.pending.length ? ` Faltan ${S.pending.length}: pulsa su botón.` : ''}` : 'Chrome no concedió el permiso. Pulsa el botón de cada estación.');
}
async function renameStation(src) {
  const nn = (prompt(`Nombre de la estación (la carpeta «${src.name}» no se renombra):`, src.label) || '').trim().replace(/\s+/g, ' ');
  if (!nn || nn === src.label) return;
  if (S.srcs.some(s => s !== src && norm(s.label) === norm(nn))) return toast('Ya hay una estación con ese nombre.', 4000);
  const old = src.label; src.label = nn;
  for (const o of [S.stations, S.offsets, S.vkeep]) if (old in o) { o[nn] = o[old]; delete o[old]; } sv('bt_vkeep', S.vkeep);
  for (const k of [...S.split]) if (k.startsWith(old + '|')) { S.split.delete(k);
    S.split.add(nn + k.slice(old.length)); } sv('bt_split', [...S.split]); // ráfagas separadas a mano
  if (S.f.src === old) S.f.src = nn;
  S.sig = null;
  saveReg();
  applyFilters();
  renderProjMenu();
  if (!$('#sum').hidden) renderSummary();
  toast(`Estación renombrada: «${nn}».`, 3000);
}
function removeStation(src) {
  const n = S.items.filter(i => i.src === src).length;
  if (!confirm(`¿Quitar «${src.label}» del proyecto? Sus ${n} archivo(s) no se tocan: solo dejan de mostrarse aquí. Puedes volver a agregarla cuando quieras.`)) return;
  S.items = S.items.filter(i => i.src !== src);
  S.srcs = S.srcs.filter(s => s !== src);
  dropLock(src);
  if (!S.srcs.some(s => (s.pair || s.label) === (src.pair || src.label))) delete S.stations[src.pair || src.label];
  delete S.offsets[src.label];
  if (S.f.src === src.label) S.f.src = null;
  S.multi.clear();
  S.hist = S.hist.map(op => op.filter(x => x[0].src !== src)).filter(op => op.length);
  S.redo = [];
  updUndo();
  if (S.cur && S.cur.src === src) closeLb();
  S.sig = null;
  saveProj();
  applyFilters();
  renderProjMenu();
  toast(`«${src.label}» quitada del proyecto.`, 3000);
}
async function newProject() {
  if (S.srcs.length && !confirm('¿Empezar un proyecto nuevo? El actual queda guardado y lo puedes reabrir desde Proyecto.')) return;
  if (regRun) await regRun;
  await saveProj();
  resetAll();
  setSpecies({ indSp: [] });
  afterScan('');
  renderProjMenu();
  toast('Proyecto nuevo: agrega la carpeta de cada estación.', 4000);
}
async function renderProjMenu() {
  const box = $('#projbox'); if (!box) return; const saved = ((await idbGet('projects')) || []).filter(p => !S.proj || p.id !== S.proj.id);
  $('#projname').textContent = S.proj ? S.proj.name : 'BioTrampa';
  document.title = S.proj ? `BioTrampa · ${S.proj.name}` : 'BioTrampa';
  $('#projbtn').title = S.proj ? `Proyecto «${S.proj.name}»: ${S.srcs.length} estación(es). Clic para ver sus estaciones, renombrarlas o abrir otro proyecto.` : 'Proyectos guardados';
  const dots = (k, v, t) => `<button class="dots" data-${k}="${v}" title="${t}" aria-label="${t}">${icon('more')}</button>`, plus = t => `<i class="ic sm">${icon('plus')}</i><span><b>${t}</b></span>`; // 1.4.32: menú con el estilo de los ⋯
  box.innerHTML = (S.proj ? `<input id="pj_name" class="pjname" value="${esc(S.proj.name)}" title="Nombre del proyecto: clic para cambiarlo" aria-label="Nombre del proyecto">` : '<p class="hint tiny">Agrega la carpeta de cada cámara o estación. El grupo se guarda como un proyecto que puedes reabrir.</p>')
    + `<div class="pjst"><b>Estaciones (${S.srcs.length})</b>${S.srcs.map((s, i) => { const l = S.items.filter(it => it.src === s), d = l.filter(it => it.cat).length, pc = l.length ? Math.round(d / l.length * 100) : 0;
      return `<div class="pjrow"><span class="cn" title="Carpeta: ${esc(s.name)}">${esc(s.label)}${s.label !== s.name ? ` <small>(${esc(s.name)})</small>` : ''}</span>${s.pair ? ` <small>· par: ${esc(s.pair)}</small>` : ''}<span class="pjbar"><i style="width:${pc}%"></i></span><small title="${d} de ${l.length} clasificadas">${pc} %</small>${dots('st', i, 'Opciones de la estación')}</div>`; }).join('')}`
    + S.pending.map((p, i) => `<div class="pjrow"><span class="cn">${esc(p.label)} <small>(sin permiso)</small></span><button class="lnk2" data-gr="${i}">Dar permiso</button></div>`).join('') + '</div>'
    + `<button id="pj_add" class="rich pjadd">${plus('Agregar estación…')}</button>`
    + (S.ro ? '' : `<div class="pjsaved"><b>Otros proyectos</b>${saved.length ? saved.map(p => `<div class="pjrow"><button class="rich pjopen" data-open="${p.id}"><i class="ic sm">${icon('folder')}</i><span><b>${esc(p.name)}</b><small>${p.n} estaciones</small></span></button>${dots('forget', p.id, 'Opciones del proyecto')}</div>`).join('') : '<p class="hint tiny">Ninguno más.</p>'}${S.proj ? `<button id="pj_new" class="rich">${plus('Proyecto nuevo…')}</button>` : ''}</div>`);
  if ($('#pj_name')) $('#pj_name').onchange = e => { const v = e.target.value.trim();
    if (!v) { e.target.value = S.proj.name;
      return; } S.proj.name = v;
    $('#projname').textContent = v;
    document.title = `BioTrampa · ${v}`;
    saveProj();
    updTitle(); };
  $('#pj_add').onclick = () => { closePops(); addStation(); };
  box.querySelectorAll('[data-st]').forEach(b => b.onclick = e => { e.stopPropagation();
    if (closeMenu()) return;
    const s = S.srcs[+b.dataset.st];
    const m = menuAt(b, [['Renombrar', () => renameStation(s)], [s.pair ? 'Par: ' + s.pair : 'Cámaras en par', () => setPair(s), 'Dos carpetas que cuentan como una sola estación'], ['Quitar del proyecto', () => removeStation(s)]]);
    m.classList.add('indmenu');
    richMenu(m, [['pen'], ['overlap', 'Unir con otra estación'], ['x', 'No borra la carpeta']]);
    m.lastChild.classList.add('danger'); });
  box.querySelectorAll('[data-gr]').forEach(b => b.onclick = () => grantPending(+b.dataset.gr));
  box.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { closePops(); openProject(b.dataset.open); });
  box.querySelectorAll('[data-forget]').forEach(b => b.onclick = e => { e.stopPropagation(); if (closeMenu()) return;
    const m = menuAt(b, [['Olvidar', async () => { const id = b.dataset.forget;
      await idbPut('projects', ((await idbGet('projects')) || []).filter(p => p.id !== id));
      try { await idb('readwrite', s => s.delete('proj:' + id)); } catch (e) {} renderProjMenu(); }, 'Solo lo quita de esta lista; no toca ninguna carpeta']]);
    m.classList.add('indmenu');
    richMenu(m, [['x', 'No toca ninguna carpeta']]); });
  if ($('#pj_new')) $('#pj_new').onclick = () => { closePops(); newProject(); };
}
let homeUrls = [];
const fmtN = n => n.toLocaleString('es-MX'), ago = t => { const m = Math.round((Date.now() - t) / 60000);
  return m < 1 ? 'hace un momento' : m < 60 ? `hace ${m} min` : m < 1440 ? `hace ${Math.round(m / 60)} h` : `hace ${Math.round(m / 1440)} día${m < 2160 ? '' : 's'}`; };
async function renderHome() { // inicio: saludo, el último proyecto en grande y los demás como tarjetas (la primera, «Nuevo proyecto»)
  const box = $('#homelist'); if (!box) return; const list = S.ro ? [] : ((await idbGet('projects')) || []);
  const hr = new Date().getHours();
  $('#hgreet').textContent = hr >= 5 && hr < 12 ? 'Buenos días' : hr >= 12 && hr < 19 ? 'Buenas tardes' : 'Buenas noches';
  homeUrls.forEach(u => URL.revokeObjectURL(u)); homeUrls = [];
  const mos = p => '<div class="mos">' + [0, 1, 2].map(i => { const b = p.pics && p.pics[i];
    if (!(b instanceof Blob)) return '<i></i>';
    const u = URL.createObjectURL(b);
    homeUrls.push(u);
    return `<i style="background-image:url('${u}')"></i>`; }).join('') + '</div>';
  const pct = p => p.tot ? Math.round(p.done / p.tot * 100) : 0, nEst = p => `${p.n} ${p.n === 1 ? 'estación' : 'estaciones'}`;
  const forget = async p => { if (!confirm(`¿Quitar «${p.name}» de la lista? Sus carpetas y fotos no se tocan.`)) return;
    await idbPut('projects', ((await idbGet('projects')) || []).filter(x => x.id !== p.id));
    try { await idb('readwrite', s => s.delete('proj:' + p.id)); } catch (e) {} renderHome();
    renderProjMenu(); };
  const [last, ...rest] = list, hl = $('#hlast'); hl.hidden = !last; hl.textContent = '';
  if (last) {
    hl.innerHTML = mos(last) + `<div class="hinfo"><p class="mu"></p><h2></h2><p class="mu"></p><div class="hbar"><i style="width:${pct(last)}%"></i></div><div class="hrow"><button class="main hgo"></button><button class="hadd">Agregar cámara</button><span class="sp"></span><button class="lnk2 hforget" title="Quitar de esta lista (no toca ninguna carpeta)">Olvidar</button></div></div>`;
    const ps = hl.querySelectorAll('.hinfo p');
    ps[0].textContent = 'Seguiste ' + ago(last.t);
    hl.querySelector('h2').textContent = last.name;
    ps[1].textContent = nEst(last) + (last.tot != null ? ` · te faltan ${fmtN(last.tot - last.done)} de ${fmtN(last.tot)} fotos` : '');
    const go = hl.querySelector('.hgo');
    go.innerHTML = esc(last.last && last.last.n ? `Continuar en la foto ${last.last.n}` : pct(last) === 100 ? 'Abrir' : 'Continuar') + '<i class="ic">' + icon('right') + '</i>';
    go.onclick = () => openProject(last.id);
    /* 1.4.12: ya no abre la foto en grande; la galería va a la foto donde te quedaste */ hl.querySelector('.hadd').onclick = () => addCamTo(last.id);
    hl.querySelector('.hforget').onclick = () => forget(last); }
  box.querySelectorAll('.pc').forEach(x => x.remove());
  for (const p of rest) { const c = document.createElement('div'); c.className = 'pc'; c.tabIndex = 0; c.setAttribute('role', 'button');
    c.innerHTML = mos(p) + '<div><h3></h3><p></p></div><div class="hbar"><i></i></div><div class="ft"><span></span><b></b></div><button class="lnk2 hforget" title="Quitar de esta lista (no toca ninguna carpeta)">Olvidar</button>';
    c.querySelector('h3').textContent = p.name;
    c.querySelector('p').textContent = nEst(p) + ' · ' + (p.top && p.top.length ? p.top.join(', ') : 'sin clasificar');
    c.querySelector('.hbar i').style.width = pct(p) + '%';
    c.querySelector('.ft span').textContent = p.tot != null ? `${fmtN(p.done)} de ${fmtN(p.tot)} fotos` : '';
    c.querySelector('.ft b').textContent = pct(p) + '%';
    c.onclick = e => { if (e.target.closest('.hforget')) return forget(p);
      openProject(p.id); };
    c.onkeydown = e => { if (e.key === 'Enter' && e.target === c) openProject(p.id); };
    box.appendChild(c); }
}
$('#open2').onclick = () => { if (S.proj && !S.items.length) resetAll(); addStation(); }; // «Nuevo proyecto»
$('#htour').onclick = () => startTour('main'); $('#hset').onclick = () => openSet();
$('#projbtn').addEventListener('click', () => renderProjMenu());

/* ---------- Escanear ---------- */
function catFor(parts) {
  const i = parts.indexOf(ROOT); if (i < 0 || !parts[i + 1]) return null; const fn = parts[i + 1]; // 1.4.59: también <mes>/<estación>/Clasificadas
  return folder(GH).toLowerCase() === fn.toLowerCase() ? GH : (S.cats.find(c => [folder(c), catDir(c), S.sci[c] ? folder(S.sci[c]) : ''].some(x => x && x.toLowerCase() === fn.toLowerCase())) || fn.replace(/_/g, ' ')); // 1.4.24: también la carpeta con el nombre científico
}
const REFD = 'Referencias de individuos'; // 1.4.15: imágenes de referencia importadas (no son fotos del proyecto)
const isPhoto = n => /\.(jpe?g|png|mp4|mov|m4v|webm|avi)$/i.test(n) && !n.startsWith('._'); // fotos y videos; ._ = archivos ocultos que macOS crea en tarjetas SD
const isVideo = n => /\.(mp4|mov|m4v|webm|avi)$/i.test(n);
function newItem(n, h, dir, parts, src, extra) {
  const r = (src.reg && src.reg[[...parts, n].join('/')]) || null, o = r && r.o ? r.o.split('/') : null, c0 = catFor(parts);
  const cat = c0 && r && r.obs && !r.obs[c0] && Object.keys(r.obs).find(c => !(r.xt || []).includes(c) && !(r.x || []).some(x => x.c === c)) || c0; // 1.4.55: si el nombre de la carpeta no es el de la especie (p. ej. carpeta con nombre científico o «Leopardus sp.» → Leopardus_sp), manda el nombre guardado en sus datos; si no, sus individuos se quedaban sin fotos
  return { name: n, h, dir, parts, src, cat, size: 0, cls: (r && r.c) || '', origMod: (r && r.m) || null, note: (r && r.n) || '', obs: (r && r.obs) || {}, rev: !!(r && r.rv), revWhy: (r && r.rw) || '', ver: (r && r.vf) || '', verBy: (r && r.vb) || '', bl: (r && r.bl) || '', bb: (r && r.bb) || '', br: (r && r.br) || '',
    extras: cat && r && Array.isArray(r.xt) ? r.xt.filter(c => c && c !== cat).map(c => ({ cat: c })) : [], _x: r && r.x,
    origParts: cat ? (o ? o.slice(0, -1) : null) : parts, origName: cat ? (o ? o[o.length - 1] : n) : n, ...extra };
}
async function scan(dir, parts, src) {
  for await (const [name, h] of dir.entries()) {
    if (h.kind === 'directory') { if (!(name === REFD && !parts.length)) await scan(h, parts.concat(name), src); } // 1.4.15: la carpeta de referencias no se lee como fotos
    else if (isPhoto(name)) { S.items.push(newItem(name, h, dir, parts, src));
      if (S.items.length % 200 === 0) toast(`Leyendo «${src.label}»… ${S.items.length} fotos`, 0); }
  }
}
function attachCopies(src) { // las copias de especies adicionales no son fotos nuevas: se unen a su foto principal (dentro de la misma estación)
  const mine = S.items.filter(i => i.src === src), byPath = new Map(mine.map(i => [relPath(i), i])), drop = new Set();
  for (const it of mine) { if (!it._x) continue;
    for (const x of it._x) { const c = byPath.get(x.p);
      if (c && c !== it && !c._x) { it.extras.push({ cat: x.c, h: c.h, dir: c.dir, name: c.name, parts: c.parts });
        drop.add(c); } }
    delete it._x; }
  if (drop.size) S.items = S.items.filter(i => !drop.has(i));
}
async function afterScan(msg) {
  S.items.forEach(i => allCats(i).forEach(c => { if (c !== GH && !S.cats.includes(c)) S.cats.push(c); }));
  syncIndCatalog(); // los «ID del individuo» ya escritos entran al catálogo
  sv('bt_cats', S.cats);
  S.items.sort((a, b) => a.src.label.localeCompare(b.src.label) || a.parts.join('/').localeCompare(b.parts.join('/')) || a.name.localeCompare(b.name, undefined, { numeric: true }));
  S.hist = loadHist(); S.redo = []; S.sig = null; updUndo(); renderPending(); renderProjMenu(); if (!S.items.length) renderHome();
  if (msg) toast(msg, 6000);
  else if (msg !== '') { const nv = S.items.filter(i => isVideo(i.name)).length;
    toast(S.items.length ? `${S.items.length} fotografías encontradas${nv ? ` (incluye ${nv} video${nv > 1 ? 's' : ''})` : ''}.` : 'Las estaciones no contienen fotos ni videos.', 5000); }
  applyFilters();
  if (needMeta()) { await prepare(); applyFilters(); }
  if (ls('bt_autoempty', false) && S.items.length) { await findEmpty(); applyFilters(); } // 1.4.24: opción de Ajustes
}
$('#open').onclick = addStation;
if (!window.showDirectoryPicker) { // alternativa de solo lectura (Firefox, Safari, etc.): cada carpeta elegida se suma como estación
  const inp = Object.assign(document.createElement('input'), { type: 'file', id: 'pick', webkitdirectory: true, hidden: true });
  document.body.appendChild(inp);
  inp.onchange = () => { S.ro = true;
    const first = inp.files[0];
    if (!first) return;
    const name = first.webkitRelativePath.split('/')[0] || 'carpeta';
    const src = { h: null, name, label: uniqLabel(name), reg: {} }; S.srcs.push(src);
    for (const f of inp.files) if (isPhoto(f.name)) { const p = f.webkitRelativePath.split('/').slice(1, -1);
      S.items.push(newItem(f.name, { getFile: async () => f }, null, p, src, { size: f.size })); }
    inp.value = ''; afterScan(`«${src.label}» agregada (solo lectura).`); };
  const w = $('#warn'); w.hidden = false;
  w.innerHTML = '<b>Modo solo lectura: este navegador no permite modificar carpetas.</b>Puedes ver las fotos, etiquetarlas y exportar el CSV, pero las fotos <u>no</u> se moverán a sus carpetas y lo que hagas no se guarda al cerrar. Para usar BioTrampa completo, abre este mismo archivo (index.html) con <b style="display:inline">Google Chrome</b> o <b style="display:inline">Microsoft Edge</b>: clic derecho → Abrir con → Chrome.';
} else { renderHome(); }

/* ---------- Miniaturas (carga perezosa, con límite de concurrencia y caché) ---------- */
const NCPU = navigator.hardwareConcurrency || 4, TMAX = Math.max(2, Math.min(6, NCPU - 1)), NW = Math.max(1, Math.min(3, NCPU - 1)); // miniaturas a la vez y procesos de miniaturas, según los núcleos del equipo
let rzOn = false; // true mientras se arrastra el borde del panel
const q = []; let running = 0, thumbs = new WeakMap(), thumbUrls = [];
function resetThumbs() { thumbUrls.forEach(u => URL.revokeObjectURL(u));
  thumbUrls = [];
  thumbs = new WeakMap();
  pre.forEach(dropPre);
  pre = []; }
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target);
    q.push(e.target);
    pump(); } }), { root: $('#gal'), rootMargin: '300px' });
function nearView(img, g) { const r = img.getBoundingClientRect();
  g = g || $('#gal').getBoundingClientRect();
  return r.bottom > g.top - 400 && r.top < g.bottom + 400; }
function pump() { // primero las miniaturas que se acaban de ver; las que ya quedaron lejos esperan a volver a verse
  if (rzOn) return; // mientras se cambia el ancho del panel no se generan miniaturas (se reanuda al soltar)
  let g = null; // 1.4.12: el borde de la galería se mide una sola vez por tanda, no una vez por miniatura
  while (running < TMAX && q.length) { const img = q.pop();
    if (!img.isConnected) continue;
    if (!nearView(img, g || (g = $('#gal').getBoundingClientRect()))) { io.observe(img);
      continue; }
    running++; thumb(img).finally(() => { running--; pump(); }); } }
function badThumb(img) { img.alt = 'No se pudo leer';
  img.parentNode.classList.add('err');
  img.parentNode.title = 'No se pudo leer la imagen (archivo dañado o no es una foto)'; }
/* Las miniaturas se generan en un hilo aparte para que la galería no se trabe; si el navegador no lo permite, se hacen aquí */
/* 1.4.25: JPG dañado en la cámara: Chrome se rinde en la primera marca de reinicio (RST) rota y rellena de gris. Se arregla una copia en memoria:
   las marcas raras del escaneo pasan a RST si caen donde tocaba una (si no, se anulan) y todas se renumeran en orden. El archivo nunca se toca. */
function fixJpeg(u) {
  let d0 = 0;
  for (let o = 2; o < u.length - 4;) { if (u[o] !== 0xFF) return 0;
    const m = u[o + 1], L = (u[o + 2] << 8) | u[o + 3];
    if (m === 0xDA) { d0 = o + 2 + L;
      break; } o += 2 + L; }
  if (!d0) return 0; const lens = []; let last = d0, k = 0, ch = 0;
  for (let i = d0; i < u.length - 1; i++) if (u[i] === 0xFF) { const m = u[i + 1];
    if (m >= 0xD0 && m <= 0xD7) { lens.push(i - last);
      last = i + 2; } if (m) i++; }
  if (lens.length < 8) return 0; const med = lens.sort((a, b) => a - b)[lens.length >> 1]; last = d0;
  for (let i = d0; i < u.length - 1; i++) { if (u[i] !== 0xFF) continue;
    const m = u[i + 1];
    if (m === 0xFF) continue;
    if (!m) { i++;
      continue; } if (m === 0xD9) break;
    if (!(m >= 0xD0 && m <= 0xD7) && !(i - last > med * .6 && i - last < med * 1.6)) { u[i + 1] = 0; ch++; i++; continue; }
    const w = 0xD0 + (k++ % 8); if (m !== w) { u[i + 1] = w; ch++; } last = i + 2; i++; }
  return ch;
}
const WCODE = `${fixJpeg}
self.onmessage = async e => { const { id, file, w, fit } = e.data; let fx = null; try {
  const dec = async o => { try { return await createImageBitmap(file, o); } catch (err) { const u = new Uint8Array(await file.arrayBuffer()); if (!fixJpeg(u)) throw err; fx = new Blob([u], { type: 'image/jpeg' }); return createImageBitmap(fx, o); } };
  let bmp;
  if (fit) { bmp = await dec(); const k = Math.min(1, fit[0] / bmp.width, fit[1] / bmp.height); if (k > .85) { bmp.close(); return self.postMessage({ id, same: true, fx }); }
    const b2 = await createImageBitmap(bmp, { resizeWidth: Math.round(bmp.width * k), resizeHeight: Math.round(bmp.height * k), resizeQuality: 'high' }); bmp.close(); bmp = b2; }
  else bmp = await dec({ resizeWidth: w, resizeQuality: 'medium' });
  const c = new OffscreenCanvas(bmp.width, bmp.height); c.getContext('2d').drawImage(bmp, 0, 0); bmp.close();
  self.postMessage({ id, fx, b: await c.convertToBlob({ type: 'image/jpeg', quality: fit ? .92 : .72 }) });
} catch (err) { self.postMessage({ id, err: String(err && err.message || err) }); } };`;
let wOk = typeof OffscreenCanvas !== 'undefined', wId = 0; const wWait = new Map(), WK = {};
function worker(kind) { // 'thumb' o 'view': dos hilos para que las miniaturas no retrasen el visor
  if (WK[kind] || !wOk) return WK[kind] || null;
  try { const wk = new Worker(URL.createObjectURL(new Blob([WCODE], { type: 'text/javascript' })));
    wk.onmessage = e => { const r = wWait.get(e.data.id);
      if (!r) return;
      wWait.delete(e.data.id);
      e.data.err ? r[1](new Error(e.data.err)) : r[0](e.data); };
    wk.onerror = () => { wOk = false; for (const k in WK) delete WK[k]; wWait.forEach(r => r[1](new Error('worker'))); wWait.clear(); };
    WK[kind] = wk; } catch (e) { wOk = false; }
  return WK[kind] || null;
}
let wRR = 0;
const wJob = (kind, msg) => { const wk = worker(kind === 'thumb' ? 'thumb' + (wRR++ % NW) : kind);
  if (!wk) return Promise.reject(new Error('worker'));
  return new Promise((res, rej) => { const id = ++wId;
    wWait.set(id, [res, rej]);
    wk.postMessage({ id, ...msg }); }); };
function thumbBlob(f) { return wJob('thumb', { file: f, w: 280 }).then(d => d.b).catch(e => e.message === 'worker' ? thumbBlobMain(f) : Promise.reject(e)); }
/* Versión del tamaño de la pantalla para el visor: se dibuja al instante; la foto completa se carga solo al hacer zoom o con la lupa */
function fitSize() { const r = $('.imgwrap').getBoundingClientRect(), d = Math.max(1, devicePixelRatio || 1);
  return [Math.ceil(Math.max(r.width, 600) * d), Math.ceil(Math.max(r.height, 400) * d)]; }
async function screenUrl(f) { try { const d = await wJob('view', { file: f, fit: fitSize() });
    return [d.b ? URL.createObjectURL(d.b) : null, d.fx]; } catch (e) { return [null]; } } // [versión de pantalla, copia reparada si estaba dañada]
async function thumbBlobMain(f) {
  const bmp = await createImageBitmap(f, { resizeWidth: 280, resizeQuality: 'low' });
  const c = document.createElement('canvas');
  c.width = bmp.width;
  c.height = bmp.height;
  c.getContext('2d').drawImage(bmp, 0, 0);
  bmp.close();
  return new Promise((r, j) => c.toBlob(b => b ? r(b) : j(new Error('miniatura')), 'image/jpeg', .7));
}
/* Caché de miniaturas en el navegador (IndexedDB): la segunda vez que abres una carpeta, o al volver a abrir el proyecto, salen al instante.
   Se guardan con el nombre original, el tamaño y la fecha de la foto: si la foto cambia, se vuelve a generar. Nunca se escribe nada en tus carpetas. */
let tdbP = null;
function tdb() { return tdbP || (tdbP = new Promise(res => { try { const r = indexedDB.open('bt_thumbs', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('t');
  r.onsuccess = () => { const d = r.result;
    try { const c = d.transaction('t').objectStore('t').count();
      c.onsuccess = () => { if (c.result > 40000) try { let n = c.result - 30000;
          const q = d.transaction('t', 'readwrite').objectStore('t').openCursor();
          q.onsuccess = () => { const cur = q.result;
            if (cur && n-- > 0) { cur.delete();
              cur.continue(); } }; } catch (e) {} }; } catch (e) {} res(d); };
  r.onerror = r.onblocked = () => res(null); } catch (e) { res(null); } })); } // 1.4.38: se quitan 10 000, no todas. shortcut: se quitan por orden de nombre, no las más viejas; si molesta, guardar la fecha de uso
async function tget(k) { const d = await tdb();
  if (!d) return null;
  return new Promise(res => { try { const q = d.transaction('t').objectStore('t').get(k);
      q.onsuccess = () => res(q.result || null);
      q.onerror = () => res(null); } catch (e) { res(null); } }); }
function tput(k, b) { tdb().then(d => { if (d) try { d.transaction('t', 'readwrite').objectStore('t').put(b, k); } catch (e) {} }); }
const tkey = it => it.tk || (it.tk = [it.src.label, ...(it.origParts || it.parts), it.origName || it.name, it.size, it.mod].join('|'));
/* Miniatura que la propia cámara guarda dentro de la foto (EXIF): se lee en milisegundos y sirve de vista previa mientras se genera la buena */
async function exifThumb(f) {
  try { const dv = new DataView(await f.slice(0, 65536).arrayBuffer()); if (dv.getUint16(0) !== 0xFFD8) return null;
    for (let o = 2; o + 4 < dv.byteLength;) { const m = dv.getUint16(o), len = dv.getUint16(o + 2);
      if (m === 0xFFE1 && dv.getUint32(o + 4) === 0x45786966) { const t = o + 10, le = dv.getUint16(t) === 0x4949, g16 = p => dv.getUint16(p, le), g32 = p => dv.getUint32(p, le);
        const i0 = t + g32(t + 4), i1o = g32(i0 + 2 + g16(i0) * 12); if (!i1o) return null; const i1 = t + i1o; let off = 0, ln = 0;
        for (let k = 0, n = g16(i1); k < n; k++) { const e = i1 + 2 + k * 12, tag = g16(e);
          if (tag === 0x201) off = g32(e + 8);
          if (tag === 0x202) ln = g32(e + 8); }
        return off && ln && t + off + ln <= dv.byteLength ? new Blob([dv.buffer.slice(t + off, t + off + ln)], { type: 'image/jpeg' }) : null; }
      if ((m & 0xFF00) !== 0xFF00 || m === 0xFFDA) return null; o += 2 + len; }
  } catch (e) {} return null; }
async function thumb(img) {
  const it = S.items[img.dataset.id]; if (!it || !img.isConnected) return;
  const c0 = thumbs.get(it); if (c0) { if (c0 === 'err') badThumb(img); else img.src = c0; return; }
  try {
    const f = await it.h.getFile(); it.size = f.size; it.mod = f.lastModified;
    let url;
    if (!isVideo(it.name)) { const k = tkey(it); let b = await tget(k);
      if (!b) { const lo = await exifThumb(f);
        if (lo && img.isConnected && !img.src) { const u = URL.createObjectURL(lo);
          thumbUrls.push(u);
          img.src = u;
          img.classList.add('lo'); }
        b = await thumbBlob(f); tput(k, b); }
      url = URL.createObjectURL(b);
      thumbs.set(it, url);
      thumbUrls.push(url);
      if (img.isConnected) { img.src = url;
        img.classList.remove('lo'); } return; }
    const bmp = await videoFrame(f, false, Object.values(it.obs || {}).map(o => o && o.vt).find(v => v != null)), c = document.createElement('canvas'); // 1.4.54: la miniatura es el frame guardado
    c.width = bmp.width;
    c.height = bmp.height;
    c.getContext('2d').drawImage(bmp, 0, 0);
    bmp.close();
    url = await new Promise(r => c.toBlob(b => r(URL.createObjectURL(b)), 'image/jpeg', .7)); // video
    thumbs.set(it, url); thumbUrls.push(url); if (img.isConnected) img.src = url;
  } catch (e) { thumbs.set(it, 'err');
    badThumb(img);
    if (isVideo(it.name)) { img.parentNode.classList.add('novid');
      img.parentNode.title = 'Video sin vista previa (el navegador no puede leer este formato)'; } }
}
function videoFrame(f, full, at) { // un cuadro del video como miniatura (full: a tamaño real, para identificar; at: segundo elegido)
  return new Promise((res, rej) => { const v = document.createElement('video'), url = URL.createObjectURL(f), end = e => { URL.revokeObjectURL(url);
      clearTimeout(t);
      e ? rej(e) : 0; };
    const t = setTimeout(() => end(new Error('tiempo agotado')), 8000); v.muted = true; v.preload = 'auto'; v.src = url;
    v.onloadedmetadata = () => { v.currentTime = at != null ? Math.min(at, v.duration || 0) : Math.min(1, (v.duration || 2) / 2); };
    v.onseeked = () => { const w = full ? v.videoWidth || 1280 : 280, h = Math.round(w * (v.videoHeight || 3) / (v.videoWidth || 4)), c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      c.getContext('2d').drawImage(v, 0, 0, w, h);
      end();
      createImageBitmap(c).then(b => { b.dur = v.duration;
        b.at = v.currentTime;
        res(b); }, rej); };
    v.onerror = () => end(new Error('formato no compatible')); });
}

/* ---------- Filtros y galería ---------- */
// Texto donde busca la lupa: ruta, nombre original, nota, especies, comportamiento, ID del individuo y motivo de revisión
const searchText = it => norm([pathOf(it), it.origName, it.note, it.revWhy, ...allCats(it), ...Object.values(it.obs || {}).flatMap(o => [o.beh, o.id])].filter(Boolean).join(' | '));
const moonCls = it => { if (!it.meta || !it.meta.date) return null;
  const il = moonOf(fixTs(it)).ill;
  return il < 25 ? 'dark' : il > 75 ? 'full' : 'mid'; };
function applyFilters(changed) { // changed: fotos que cambiaron (solo se actualizan sus tarjetas)
  const { q, st, cat, dn, src, moon } = S.f, ql = norm(q).trim();
  S.items.forEach((it, i) => it.id = i);
  S.view = S.items.filter(it => (!ql || searchText(it).includes(ql))
    && (st === 'all' || (st === 'pending' ? !it.cat : st === 'done' ? !!it.cat : st === 'rev' ? it.rev : st === 'unver' ? (!!it.cat && !it.ver) : st === 'susp' ? suspect(it) : st === 'empty' ? !!(S.empty && S.empty.has(it) && !it.cat) : true))
    && (cat === 'all' || (cat === '__pending' ? !it.cat : cat === '__done' ? !!it.cat : hasCat(it, cat)))
    && (dn === 'all' || period(it) === dn) && (moon === 'all' || moonCls(it) === moon) && inF(it));
  // siempre agrupadas por estación
  if (S.sort === 'date' || S.burst) S.view.sort((a, b) => { const sa = station(a), sb = station(b);
    if (sa !== sb) return sa.localeCompare(sb);
    const x = dkey(a), y = dkey(b);
    return x < y ? -1 : x > y ? 1 : a.id - b.id; });
  buildGroups();
  // Si las tarjetas visibles no cambian, solo se actualizan sus etiquetas (rápido con miles de fotos)
  const sig = S.view.map(i => { const g = S.groups.get(i); return g && g[0] !== i ? '' : i.id + (g ? 'x' + g.length : ''); }).join(',');
  if (sig === S.sig && $('#grid').children.length) refreshCards(changed); else { S.sig = sig; renderGrid(); }
  renderSide(); updTitle(); renderChips();
  if (!$('#pind').hidden && (!changed || changed.some(i => allCats(i).some(indOn) || Object.keys(i.obs || {}).some(indOn)))) renderIndPane(); // 1.4.37: solo si cambió una foto de especie con individuos
}
/* Encabezado de la galería: estación (o proyecto), número de fotos y fechas */
function updTitle() {
  const cl = S.f.cat === '__pending' ? 'Pendientes' : S.f.cat === '__done' ? 'Clasificadas' : S.f.cat !== 'all' ? S.f.cat : '';
  const mn = S.f.mes >= 0 ? MESES[S.f.mes][0].toUpperCase() + MESES[S.f.mes].slice(1) : '';
  $('#vtitle').textContent = [mn, S.f.src].filter(Boolean).join(' · ') || (S.stCount && S.stCount.size === 1 ? [...S.stCount.keys()][0] : S.srcs.length === 1 ? S.srcs[0].pair || S.srcs[0].label : S.srcs.length ? 'Todas las estaciones' : projName());
  let a = Infinity, b = -Infinity; for (const it of S.view) if (goodTs(it)) { const x = fixTs(it); if (x < a) a = x; if (x > b) b = x; }
  const M = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], d1 = new Date(a), d2 = new Date(b), sy = d1.getFullYear() === d2.getFullYear();
  const range = a <= b ? `${d1.getDate()} ${M[d1.getMonth()]}${sy ? '' : ' ' + d1.getFullYear()} – ${d2.getDate()} ${M[d2.getMonth()]} ${d2.getFullYear()}` : '';
  $('#vsub').textContent = [cl, `${fmtN(S.view.length)} ${S.view.length === 1 ? 'foto' : 'fotos'}`, range].filter(Boolean).join(' · ');
}
/* Pestañas de filtro (Todas, Pendientes, Clasificadas, Marcadas, Probablemente vacías) con su número de fotos */
const FT = { all: () => true, pending: i => !i.cat, done: i => !!i.cat, rev: i => i.rev, empty: i => !!(S.empty && S.empty.has(i) && !i.cat) };
function renderChips() {
  const base = S.items.filter(inF);
  $('#ftabs').querySelectorAll('button[data-st]').forEach(b => { const k = b.dataset.st, on = S.f.st === k;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', on);
    b.querySelector('b').textContent = k === 'empty' && !S.empty ? '' : fmtN(base.filter(FT[k]).length); });
  const sp = !S.f.cat.startsWith('__') && S.f.cat !== 'all';
  $('#catchip').hidden = !sp;
  if (sp) $('#catchip span').textContent = S.f.cat; // 1.4.32: la especie elegida se ve y se quita con ✕
  $('#viewbtn').textContent = `${S.burst ? 'Ráfagas agrupadas' : 'Sin agrupar ráfagas'} · ${S.sort === 'date' ? 'por fecha de captura' : 'por nombre de archivo'}`;
}
$('#catchip').onclick = () => { S.f.cat = 'all'; applyFilters(); };
$('#ftabs').addEventListener('click', async e => { const b = e.target.closest('button[data-st]');
  if (!b) return;
  const k = b.dataset.st, again = S.f.st === k;
  S.f.st = k;
  if (k === 'all') S.f.cat = 'all'; // 1.4.32: «Todas» vuelve a todas las especies
  $('#st').value = 'all';
  if (k === 'empty' && !again) await findEmpty(); updFilt(); applyFilters(); $('#gal').scrollTop = 0; });
function cardState(d, it) {
  const isDone = i => S.blind ? !!i.bl : !!i.cat, g = S.groups.get(it), done = g ? g.every(isDone) : isDone(it), per = period(it);
  d.className = 'card ' + (done ? ((S.blind ? it.bl : it.cat) === GH ? 'done fant' : 'done') : '') + (S.multi.has(it) ? ' sel' : '') + (S.kf === it ? ' kf' : '') + (thumbs.get(it) === 'err' ? ' err' : '') + (per === 'night' ? ' night' : per === 'crep' ? ' crep' : '') + (it.note ? ' noted' : '') + (it.rev ? ' flag' : '') + (it.ver ? ' ver' : '') + (isVideo(it.name) ? ' vid' : '');
  if (!d.classList.contains('err')) d.title = (S.srcs.length > 1 ? station(it) + ' · ' : '') + it.name + (g ? ` (ráfaga de ${g.length})` : '') + (done ? '' : ' (pendiente)') + (per ? ' · ' + PER[per] : '') + (it.rev ? ' · marcada para revisar' : '') + (it.ver ? ' · verificada' : '') + (it.note ? ' · nota: ' + it.note : '');
  const t = d.querySelector('.tag'); t.title = done ? 'Clic para quitar la clasificación' : 'Pendiente';
  t.textContent = done ? (S.blind ? it.bl : allCats(it).join(' + ') + (it.tagOnly ? ' (sin mover)' : '')) : '';
  const ids = S.blind ? [] : [...new Set(allCats(it).map(c => it.obs && it.obs[c] && it.obs[c].id).filter(Boolean))], it2 = d.querySelector('.itag'); // 1.4.28: individuo ya identificado
  if (it2) { it2.textContent = ids.join(' + '); it2.title = ids.length ? 'Individuo: ' + ids.join(', ') : ''; }
}
function refreshCards(only) { // only: actualizar solo las tarjetas de esas fotos (rápido con miles)
  const ds = only ? [...new Set(only.map(i => groupOf(i)[0]))].map(h => $(`#grid .card[data-id="${h.id}"]`)).filter(Boolean) : $('#grid').querySelectorAll('.card');
  for (const d of ds) cardState(d, S.items[d.dataset.id]); renderMulti(); updHeads(); }
function updHeads() { // conteos de los títulos de estación en la galería
  const hs = $('#grid').querySelectorAll('.ghead');
  if (!hs.length) return;
  const stN = new Map();
  for (const it of S.view) { const v = stN.get(station(it)) || [0, 0];
    v[0]++;
    if (it.cat) v[1]++;
    stN.set(station(it), v); }
  hs.forEach(hd => { const [n, dn] = stN.get(hd.dataset.src) || [0, 0];
    hd.children[1].textContent = `${n} ${n === 1 ? 'archivo' : 'archivos'} · ${dn} ${dn === 1 ? 'clasificado' : 'clasificados'}`; }); }
function renderGrid() {
  const g = $('#grid');
  g.textContent = '';
  $('#empty').hidden = S.items.length > 0;
  document.body.classList.toggle('home', !S.items.length); // sin fotos: pantalla de inicio (sin barra lateral)
  /* Las tarjetas van en bloques de 60: el navegador solo acomoda los bloques visibles, así que cambiar el ancho
     del panel o de la ventana no obliga a recalcular miles de miniaturas a la vez */
  const gs = getComputedStyle($('#gal')), frag = document.createDocumentFragment(), CH = 60, th = TH.v, gw = Math.max(200, $('#gal').clientWidth - parseFloat(gs.paddingLeft) - parseFloat(gs.paddingRight));
  const cols = Math.max(1, Math.floor((gw + 16) / (th + 16))), cw = (gw - 16 * (cols - 1)) / cols, estH = Math.ceil(CH / cols) * (cw * .75 + 16) - 16; // 1.4.12: misma medida que el CSS (huecos de 16 px), para que la galería no dé saltos al subir y bajar
  let chunk = null, nIn = 0, lastSt = null; const heads = S.srcs.length > 1 && !S.f.src, stN = new Map();
  if (heads) for (const it of S.view) { const v = stN.get(station(it)) || [0, 0]; v[0]++; if (it.cat) v[1]++; stN.set(station(it), v); }
  for (const it of S.view) {
    const gr = S.groups.get(it); if (gr && gr[0] !== it) continue;
    if (heads && station(it) !== lastSt) { lastSt = station(it);
      const [n, dn] = stN.get(lastSt), hd = document.createElement('div');
      hd.className = 'ghead';
      hd.dataset.src = lastSt;
      hd.innerHTML = '<b></b><span></span><button class="lnk2">Ver solo esta estación</button>';
      hd.children[0].textContent = lastSt;
      hd.children[1].textContent = `${n} ${n === 1 ? 'archivo' : 'archivos'} · ${dn} ${dn === 1 ? 'clasificado' : 'clasificados'}`;
      frag.appendChild(hd);
      chunk = null; }
    if (!chunk || nIn === CH) { chunk = document.createElement('div');
      chunk.className = 'gchunk';
      chunk.style.containIntrinsicSize = `auto ${Math.round(estH)}px`;
      frag.appendChild(chunk);
      nIn = 0; }
    nIn++;
    const d = document.createElement('div'); d.dataset.id = it.id;
    d.innerHTML = '<img alt="" decoding="async" draggable="false"><span class="tag"></span><span class="itag"></span><span class="nm"></span>' + (gr ? '<span class="cnt"></span>' : '');
    d.querySelector('.nm').textContent = it.name; if (gr) d.querySelector('.cnt').textContent = gr.length;
    cardState(d, it);
    const img = d.querySelector('img'); img.dataset.id = it.id; io.observe(img);
    chunk.appendChild(d);
  }
  g.appendChild(frag); renderMulti(); renderGFilter();
}
function renderGFilter() { // aviso arriba de la galería cuando se ve una sola estación
  const b = $('#gfilter'); const on = !!S.f.src && S.srcs.length > 1; b.hidden = !on; if (!on) return;
  const n = S.items.filter(i => station(i) === S.f.src).length;
  b.innerHTML = 'Solo la estación <b></b> <span></span> <button class="lnk2">Ver todas las estaciones</button>';
  b.querySelector('b').textContent = S.f.src;
  b.querySelector('span').textContent = `(${n} ${n === 1 ? 'archivo' : 'archivos'})`;
  b.querySelector('button').onclick = () => { S.f.src = null; applyFilters(); };
}
$('#grid').onclick = e => {
  const hd = e.target.closest('.ghead');
  if (hd) { if (e.target.closest('button')) { S.f.src = hd.dataset.src;
      applyFilters();
      $('#gal').scrollTop = 0; } return; }
  const c = e.target.closest('.card'); if (!c) return; const it = S.items[c.dataset.id];
  const g = groupOf(it);
  if (e.shiftKey && S.anchor && S.view.includes(S.anchor)) { // Shift+clic: selecciona todas las fotos entre la anterior y esta
    const a = S.view.indexOf(S.anchor), b = S.view.indexOf(it);
    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) S.multi.add(S.view[i]);
    g.forEach(i => S.multi.add(i));
    refreshCards();
    return; }
  S.anchor = it; setKf(it, false);
  if (e.target.closest('.tag') && g.every(i => S.blind ? i.bl : i.cat) && !e.ctrlKey && !e.metaKey && !S.multi.size) { locked(() => unclassify(g, g.length > 1));
    return; }
  if (e.ctrlKey || e.metaKey || S.multi.size) { const has = S.multi.has(it);
    g.forEach(i => has ? S.multi.delete(i) : S.multi.add(i));
    c.classList.toggle('sel');
    renderMulti(); }
  else show(it);
};
/* 1.4.12: seleccionar varias fotos manteniendo el clic (como en la galería del teléfono).
   Mantener el clic quieto sobre una foto la selecciona; al arrastrar se seleccionan todas las fotos entre la primera y la que está debajo
   del ratón. Si empiezas sobre una foto ya seleccionada, arrastrar las quita. Cerca del borde de arriba o de abajo la galería se desplaza sola. */
let gsel = null, gselNoClick = false;
$('#grid').addEventListener('pointerdown', e => {
  if (e.button !== 0 || e.shiftKey || e.ctrlKey || e.metaKey || e.pointerType === 'touch') return;
  const c = e.target.closest('.card'); if (!c || e.target.closest('.tag')) return; const it = groupOf(S.items[c.dataset.id])[0];
  gsel = { it, x: e.clientX, y: e.clientY, px: e.clientX, py: e.clientY, on: false, add: !S.multi.has(it), base: new Set(S.multi), heads: null, a: -1, b: -1, vy: 0, raf: 0, t: setTimeout(gselStart, 450) };
});
function gselStart() { if (!gsel || gsel.on) return;
  clearTimeout(gsel.t);
  gsel.on = true;
  gsel.heads = S.view.filter(i => groupOf(i)[0] === i);
  gsel.a = gsel.heads.indexOf(gsel.it);
  document.body.classList.add('gsel'); S.anchor = gsel.it; gselTo(gsel.it); }
function gselTo(it) {
  const h = gsel.heads, b = h.indexOf(it); if (gsel.a < 0 || b < 0 || b === gsel.b) return; const ob = gsel.b < 0 ? b : gsel.b; gsel.b = b;
  const lo = Math.min(gsel.a, b, ob), hi = Math.max(gsel.a, b, ob), r0 = Math.min(gsel.a, b), r1 = Math.max(gsel.a, b), ch = [];
  for (let i = lo; i <= hi; i++) { const inR = i >= r0 && i <= r1;
    for (const x of groupOf(h[i])) { if (inR ? gsel.add : gsel.base.has(x)) S.multi.add(x);
      else S.multi.delete(x); } ch.push(h[i]); }
  refreshCards(ch); // solo las tarjetas que cambiaron (rápido con miles)
}
function gselHit() { const el = document.elementFromPoint(gsel.px, gsel.py), c = el && el.closest('#grid .card');
  if (c) gselTo(groupOf(S.items[c.dataset.id])[0]); }
function gselScroll() { if (!gsel || !gsel.vy) { if (gsel) gsel.raf = 0;
    return; } $('#gal').scrollTop += gsel.vy;
  gselHit();
  gsel.raf = requestAnimationFrame(gselScroll); }
addEventListener('pointermove', e => {
  if (!gsel) return; gsel.px = e.clientX; gsel.py = e.clientY;
  if (!gsel.on) { if (Math.hypot(e.clientX - gsel.x, e.clientY - gsel.y) < 8) return; gselStart(); }
  e.preventDefault(); gselHit();
  const r = $('#gal').getBoundingClientRect(), m = 60;
  gsel.vy = e.clientY < r.top + m ? -Math.ceil((r.top + m - e.clientY) / 3) : e.clientY > r.bottom - m ? Math.ceil((e.clientY - r.bottom + m) / 3) : 0;
  if (gsel.vy && !gsel.raf) gsel.raf = requestAnimationFrame(gselScroll);
});
function gselEnd() { if (!gsel) return; const g = gsel; gsel = null; clearTimeout(g.t); cancelAnimationFrame(g.raf);
  if (!g.on) return; document.body.classList.remove('gsel'); gselNoClick = true; setTimeout(() => gselNoClick = false, 0); renderMulti(); }
addEventListener('pointerup', gselEnd); addEventListener('pointercancel', gselEnd); addEventListener('blur', gselEnd);
$('#grid').addEventListener('click', e => { if (gselNoClick) { e.stopPropagation();
    e.preventDefault(); } }, true); // soltar no abre la foto
// Clic derecho en una miniatura: clasificar sin abrir el visor (la ráfaga completa o la selección)
$('#grid').oncontextmenu = e => {
  const c = e.target.closest('.card'); if (!c || !S.srcs.length) return; e.preventDefault(); const it = S.items[c.dataset.id];
  spMenu(e.clientX, e.clientY, S.multi.has(it) ? [...S.multi] : groupOf(it), it);
};
function spMenu(x, y, items, it) { // menú de especies para clasificar sin abrir el visor (miniatura o tira de la ráfaga)
  closeMenu();
  const m = document.createElement('div');
  m.id = 'cmenu';
  m.className = 'spmenu';
  const g = groupOf(it), whole = items.length === g.length && items.every(i => g.includes(i));
  const head = document.createElement('div');
  head.className = 'cmh';
  head.textContent = items.length > 1 ? `${items.length} fotos` : (it.origName || it.name);
  m.appendChild(head);
  const add = (t, f, cls, to = m) => { const b = document.createElement('button');
    b.innerHTML = t;
    if (cls) b.className = cls;
    b.onclick = () => { closeMenu();
      f(); };
    to.appendChild(b);
    return b; };
  const act = (ic, t, f, k) => add(`<i class="ic sm">${icon(ic)}</i><span>${esc(t)}</span>${k ? `<kbd>${k}</kbd>` : ''}`, f, 'act'); // 1.4.32: acciones arriba, siempre visibles
  if (items.some(i => i.cat)) act('undo', 'Quitar la clasificación', () => locked(() => unclassify(items, whole)));
  const allRev = items.every(i => i.rev);
  act('bookmark', allRev ? 'Quitar la marca de revisión' : 'Marcar para revisar', () => { items.forEach(i => { i.rev = !allRev;
      if (allRev) i.revWhy = ''; });
    saveReg();
    refreshCards();
    renderChips();
    if (S.cur) show(S.cur);
    toast(allRev ? 'Marca de revisión quitada.' : `${items.length} foto(s) marcada(s) para revisar.`, 2500); });
  if (g.length > 1) act('split', items.length === 1 && g[0] !== it ? 'Separar la ráfaga desde esta foto' : 'Separar esta ráfaga en fotos sueltas', () => splitBurst(items.length === 1 && g[0] !== it ? [it] : g.slice(1)));
  act('expand', 'Abrir en grande', () => show(it), 'Enter');
  m.appendChild(document.createElement('hr'));
  const sps = [...S.cats, GH], list = document.createElement('div');
  list.className = 'splist'; // las especies se desplazan solas: con muchas, las acciones no se pierden
  if (sps.length > 10) { const q = document.createElement('input');
    q.type = 'search';
    q.className = 'spq';
    q.placeholder = 'Escribe para buscar';
    q.setAttribute('aria-label', 'Buscar especie');
    m.appendChild(q);
    q.onclick = e => e.stopPropagation();
    q.oninput = () => { const v = norm(q.value).trim();
      list.querySelectorAll('button').forEach(b => b.hidden = !!v && !norm(b.dataset.cat).includes(v) && !norm(S.sci[b.dataset.cat]).includes(v)); };
    q.onkeydown = e => { if (e.key === 'Escape') return;
      e.stopPropagation();
      if (e.key === 'Enter') { const b = [...list.children].find(b => !b.hidden);
        if (b) b.click(); } };
    setTimeout(() => q.focus({ preventScroll: true })); }
  m.appendChild(list);
  for (const sp of sps) { const k = keyOf(sp);
    add(`<kbd>${esc(k || '')}</kbd>${esc(sp)}`, () => locked(() => classify(items, sp, whole)), sp === GH ? 'gh' : '', list).dataset.cat = sp; }
  document.body.appendChild(m);
  m.style.left = Math.max(8, Math.min(x, innerWidth - m.offsetWidth - 8)) + 'px';
  m.style.top = Math.max(8, Math.min(y, innerHeight - m.offsetHeight - 8)) + 'px';
}
/* Galería con teclado: flechas para moverse, Enter para abrir, teclas de especie para clasificar la foto marcada (o la selección) */
function setKf(it, scroll = true) {
  const prev = S.kf;
  S.kf = it;
  for (const x of [prev, it]) { if (!x) continue;
    const h = groupOf(x)[0], d = $(`#grid .card[data-id="${h.id}"]`);
    if (d) d.classList.toggle('kf', S.kf === x || S.kf === h); }
  if (it && scroll) { const d = $(`#grid .card[data-id="${groupOf(it)[0].id}"]`); if (d) d.scrollIntoView({ block: 'nearest' }); }
}
function gridMove(key) {
  const heads = S.view.filter(i => groupOf(i)[0] === i);
  if (!heads.length) return;
  const cur = S.kf ? groupOf(S.kf)[0] : null;
  let i = heads.indexOf(cur);
  if (i < 0) return setKf(heads[0]);
  const card = $(`#grid .card[data-id="${cur.id}"]`), gc = card && card.parentElement, cols = gc ? getComputedStyle(gc).gridTemplateColumns.split(' ').length : 1;
  i += key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : key === 'ArrowDown' ? cols : -cols;
  setKf(heads[Math.max(0, Math.min(heads.length - 1, i))]);
}
function catBtn(c) {
  const d = document.createElement('div');
  d.className = 'cat' + (c === GH ? ' gh' : '') + (S.f.cat === c ? ' on' : '');
  d.dataset.cat = c;
  d.tabIndex = 0;
  d.setAttribute('role', 'button');
  if (c !== GH && S.spSort === 'keys') d.classList.add('mv'); // arrastrar solo en el orden de las teclas
  d.innerHTML = '<kbd></kbd><span class="cn"></span><b></b><button class="dots" title="Opciones: renombrar, eliminar, tecla, nombre científico" aria-label="Opciones">' + icon('more') + '</button>'; // 1.4.24: ícono centrado en vez de «…» (que queda abajo, en la línea del texto)
  d.children[0].textContent = keyOf(c);
  d.children[1].textContent = c;
  d.title = (S.sci[c] ? S.sci[c] + ' · ' : '') + 'Clic: ver sus fotos (otro clic: ver todas)' + (c !== GH && S.spSort === 'keys' ? ' · Arrastra para cambiar el orden y la tecla' : '') + ' · Clic derecho o …: más opciones';
  d.children[2].textContent = (S.counts && S.counts.get(c)) || 0; return d;
}
// 1.4.40: recordatorio de respaldo al pie de la barra lateral (fecha y fotos clasificadas del último respaldo, por proyecto)
const bakKey = () => S.proj ? S.proj.id : projName();
const bakLast = () => ls('bt_bak', {})[bakKey()];
function bakLine() { const l = bakLast(), mode = ls('bt_bakrem', '500'), n = S.items.filter(i => i.cat).length;
  $('#bakln').hidden = !S.srcs.length;
  if (!S.srcs.length) return;
  const d = l ? Math.floor((Date.now() - l.t) / 864e5) : 0;
  $('#baktxt').textContent = !l ? 'Sin respaldo todavía' : d < 1 ? 'Respaldo hoy' : `Respaldo hace ${d} día${d === 1 ? '' : 's'}`;
  $('#bakgo').hidden = mode === 'never' || n <= (l ? l.n : 0) || (mode === 'week' ? l && Date.now() - l.t < 7 * 864e5 : n - (l ? l.n : 0) < +mode); }
function bakMark() { if (!S.srcs.length) return;
  const b = ls('bt_bak', {});
  b[bakKey()] = { t: Date.now(), n: S.items.filter(i => i.cat).length };
  sv('bt_bak', b);
  bakLine(); }
$('#bakgo').onclick = () => saveBackup();
$('#bakrem').value = ls('bt_bakrem', '500');
$('#bakrem').onchange = e => { sv('bt_bakrem', e.target.value);
  bakLine(); };
function renderSide() {
  // conteos de especies y estaciones en una sola pasada (rápido con miles de fotos)
  S.counts = new Map(); S.stCount = new Map();
  for (const it of S.items) { if (!inMes(it)) continue; const st = station(it), v = S.stCount.get(st) || [0, 0]; v[1]++; if (it.cat) v[0]++; S.stCount.set(st, v);
    if (!S.f.src || st === S.f.src) for (const c of allCats(it)) S.counts.set(c, (S.counts.get(c) || 0) + 1); } // con una estación elegida, las especies y el avance son de esa estación
  const box = $('#cats'); box.textContent = '';
  [...sortedCats(), GH].forEach(c => box.appendChild(catBtn(c))); // Fantasmas al final: no es una especie
  $('#sortlbl').textContent = S.spSort === 'keys' ? '' : SPSORT[S.spSort];
  const base = S.items.filter(inF), done = base.filter(i => i.cat).length, n = base.length;
  $('#bar').style.width = n ? (done / n * 100) + '%' : '0';
  $('.progl span').textContent = S.f.src ? 'Avance de la estación' : 'Avance del proyecto';
  $('#progtxt').textContent = n ? `${fmtN(done)} de ${fmtN(n)}` : '';
  $('.prog').title = n ? `${n - done} pendientes · ${done} clasificadas · ${Math.floor(done / n * 100)} %${S.f.src ? ` en «${S.f.src}»` : ''}` : '';
  $('#reveta').textContent = n ? eta(n - done).replace(/^ · /, '') : (S.srcs.length ? 'Las estaciones no tienen fotos ni videos' : '');
  bakLine();
  if (S.revMode) { const cl = S.items.filter(i => i.cat), v = cl.filter(i => i.ver).length;
    $('#revcnt').hidden = false;
    $('#revcnt').textContent = `Revisor: ${v} verificadas · ${cl.length - v} por verificar`; } else $('#revcnt').hidden = true;
  const ns = S.stCount.size;
  $('#projsub').textContent = ns ? `${ns} ${ns === 1 ? 'estación' : 'estaciones'} · ${fmtN(S.items.length)} fotos` : ''; // 1.4.10: debajo del nombre del proyecto
  renderStations(); renderKeys();
}
/* Orden de la lista de especies del panel. Las teclas no cambian: cada especie conserva la suya. */
const SPSORT = { keys: 'Orden de las teclas (arrastrar para cambiar)', az: 'Alfabético (A-Z)', za: 'Alfabético (Z-A)', new: 'Más recientes primero', old: 'Orden de creación', most: 'Más fotos primero', least: 'Menos fotos primero', used: 'Usadas recientemente' };
function sortedCats() {
  const l = [...S.cats], n = c => (S.counts && S.counts.get(c)) || 0, cr = c => S.created[c] || (S.cats.indexOf(c) + 1), u = c => S.used[c] || 0;
  const by = { az: (a, b) => a.localeCompare(b, 'es'), za: (a, b) => b.localeCompare(a, 'es'), new: (a, b) => cr(b) - cr(a), old: (a, b) => cr(a) - cr(b), most: (a, b) => n(b) - n(a) || a.localeCompare(b, 'es'), least: (a, b) => n(a) - n(b) || a.localeCompare(b, 'es'), used: (a, b) => u(b) - u(a) || S.cats.indexOf(a) - S.cats.indexOf(b) }[S.spSort];
  return by ? l.sort(by) : l;
}
function menuAt(btn, ops) { // menú pequeño debajo de un botón: [[texto, función, título, marcado]]
  closeMenu(); const m = document.createElement('div'); m.id = 'cmenu';
  ops.forEach(o => { if (!o) { m.appendChild(document.createElement('hr'));
      return; } const [t, f, ti, chk] = o, b = document.createElement('button');
    b.textContent = t;
    if (ti) b.title = ti;
    if (chk !== undefined) b.className = chk ? 'chk' : 'unchk';
    b.onclick = () => { closeMenu();
      f(); };
    m.appendChild(b); });
  document.body.appendChild(m);
  const r = btn.getBoundingClientRect(), side = btn.closest('aside:not(#obs)'), x = side ? side.getBoundingClientRect().right + 8 : r.left, y = side ? r.top - 6 : r.bottom + 4; // 1.4.24: los de la barra izquierda salen a su lado
  m.style.left = Math.max(8, Math.min(x, innerWidth - m.offsetWidth - 8)) + 'px';
  m.style.top = Math.max(8, Math.min(y, innerHeight - m.offsetHeight - 8)) + 'px';
  return m;
}
// «…» de Especies: importar, exportar, ordenar y plegar
// 1.4.24: ⋯ de Especies con el mismo estilo que Individuos: lo frecuente arriba, ordenar e importar en submenús
$('#spmore').onclick = e => { e.stopPropagation(); if (closeMenu()) return; spListMenu(e.currentTarget); };
function spListMenu(btn, back) { // ⋯ de Especies (spMenu es el menú de clasificar con clic derecho)
  const old = swapMenu(back), m = menuAt(btn, [['Nueva especie', () => openNewSp()], ['Ordenar la lista'], null, ['Importar'], ['Exportar la lista', () => spExport()]]);
  m.classList.add('indmenu');
  richMenu(m, [['plus', 'Con su tecla y nombre científico'], ['sort', SPSORT[S.spSort].replace(/ \(.*/, ''), 1, () => spSortMenu(btn)], ['download', '', 1, () => spImpMenu(btn)], ['share', 'Nombres, científicos y teclas, para compartirla']]);
  place(m, old); }
function spSortMenu(btn) { const old = swapMenu(1), ks = Object.keys(SPSORT), m = menuAt(btn, [['Volver'], null, ...ks.map(k => [SPSORT[k], null, '', S.spSort === k])]);
  m.classList.add('indmenu');
  richMenu(m, [['chevL', '', 0, () => spListMenu(btn, 1)]]);
  const bs = [...m.querySelectorAll(':scope > button')].slice(1);
  bs.forEach((b, i) => b.onclick = () => { const k = ks[i];
    S.spSort = k;
    sv('bt_spsort', k);
    renderSide();
    bs.forEach((x, j) => x.className = j === i ? 'chk' : 'unchk');
    if (k !== 'keys') toast('Las teclas de cada especie no cambian; solo cambia cómo se ve la lista. Para cambiar teclas vuelve a «Orden de las teclas» y arrastra.', 5000); });
  place(m, old); }
function spImpMenu(btn) { const old = swapMenu(1), m = menuAt(btn, [['Volver'], null, ['Lista de especies (.json)…', spImport], ['Lista de ejemplo', () => loadExampleList(false)]]);
  m.classList.add('indmenu');
  richMenu(m, [['chevL', '', 0, () => spListMenu(btn, 1)], ['sheet', 'Exportada por BioTrampa'], ['paw', `Fauna del noreste de México · ${NE_LIST.length} especies`]]);
  place(m, old); }
function renderStations() { // avance por estación (primer nivel de carpetas)
  const m = S.stCount, mc = new Map(); // 1.4.58: meses (de las subcarpetas) con [clasificadas, total]
  for (const it of S.items) { const u = subOf(it); if (!u || u.mes < 0) continue; const v = mc.get(u.mes) || [0, 0]; v[1]++; if (it.cat) v[0]++; mc.set(u.mes, v); }
  if (S.f.mes >= 0 && !mc.has(S.f.mes)) S.f.mes = -1;
  $('#meses').hidden = !mc.size; $('#meses').innerHTML = [...mc].sort((a, b) => a[0] - b[0]).map(([i, [d, t]]) =>
    `<button class="${i === S.f.mes ? 'on' : ''}${d < t ? ' pend' : ''}" data-mes="${i}" title="${MESES[i]}: ${d} de ${t} clasificadas · otro clic: todo el año">${MESES[i].slice(0, 3)}</button>`).join('');
  const box = $('#stations'); box.textContent = '';
  for (const [s, [d, t]] of [...m].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }))) { // 1.4.58: E3 antes que E10
    const b = document.createElement('button'); b.className = 'stn' + (S.f.src === s ? ' on' : ''); b.dataset.src = s;
    b.innerHTML = '<span class="cn"></span><b></b><span class="dots sdots" title="Datos de la estación (coordenadas, fechas, cámara)">' + icon('more') + '</span>';
    b.children[0].textContent = s;
    b.children[1].textContent = `${fmtN(d)} / ${fmtN(t)}`;
    const st = S.stations[s];
    b.title = `${d} clasificadas de ${t} · Clic: ver solo esta estación · … o clic derecho: datos de la estación` + (st && st.start ? `\nInstalada ${st.start}${st.end ? ', retirada ' + st.end : ''}` : '\nSin datos de instalación');
    box.appendChild(b);
  }
}
$('#stations').onclick = e => { const b = e.target.closest('.stn');
  if (!b) return;
  if (e.target.closest('.sdots')) { e.stopPropagation();
    return openStation(b.dataset.src); } if (!$('#lb').hidden) closeLb();
  S.f.src = S.f.src === b.dataset.src ? null : b.dataset.src;
  applyFilters();
  $('#gal').scrollTop = 0; };
$('#meses').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (!$('#lb').hidden) closeLb();
  S.f.mes = S.f.mes === +b.dataset.mes ? -1 : +b.dataset.mes; applyFilters(); $('#gal').scrollTop = 0; };
$('#stations').oncontextmenu = e => { const b = e.target.closest('.stn'); if (!b) return; e.preventDefault(); openStation(b.dataset.src); };
$('aside').onclick = e => {
  const d = e.target.closest('.dots'); if (d) { e.stopPropagation(); catMenu(d, d.closest('.cat').dataset.cat); return; }
  const b = e.target.closest('.cat');
  if (!b || b.dataset.cat === undefined) return;
  if (!$('#lb').hidden) closeLb();
  S.f.cat = S.f.cat === b.dataset.cat ? 'all' : b.dataset.cat;
  applyFilters();
  $('#gal').scrollTop = 0; // 1.4.16: Individuos no son filtros; otro clic en lo mismo: ver todas
};
$('aside').oncontextmenu = e => { const b = e.target.closest('.cat'), c = b && b.dataset.cat;
  if (c && (c === GH || S.cats.includes(c))) { e.preventDefault(); e.stopPropagation(); catMenu(b, c); } };
$('aside').onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('cat')) { e.preventDefault();
    e.target.click(); } };
// arrastrar para reordenar especies (el orden decide las teclas 1-9)
// Arrastre con eventos del ratón (más fiable que el arrastrar-y-soltar nativo del navegador)
let dragCat = null, dragStart = null, dropAt = null, noClick = false;
$('#cats').addEventListener('pointerdown', e => {
  const d = e.target.closest('.cat');
  if (!d || e.button !== 0 || e.target.closest('.dots') || d.dataset.cat === GH || !d.classList.contains('mv')) return;
  dragStart = { cat: d.dataset.cat, y: e.clientY, id: e.pointerId };
});
addEventListener('pointermove', e => {
  if (!dragStart) return;
  if (!dragCat) { if (Math.abs(e.clientY - dragStart.y) < 6) return;
    dragCat = dragStart.cat;
    document.body.classList.add('drag');
    const el = $(`#cats .cat[data-cat="${CSS.escape(dragCat)}"]`);
    if (el) el.classList.add('dragging'); }
  e.preventDefault();
  const rows = [...document.querySelectorAll('#cats .cat.mv')]; let target = null, after = false;
  for (const r of rows) { const b = r.getBoundingClientRect(); if (e.clientY < b.top + b.height / 2) { target = r; break; } }
  if (!target && rows.length) { target = rows[rows.length - 1]; after = true; }
  document.querySelectorAll('#cats .dropb,#cats .dropa').forEach(x => x.classList.remove('dropb', 'dropa'));
  if (target) target.classList.add(after ? 'dropa' : 'dropb');
  dropAt = target ? { cat: target.dataset.cat, after } : null;
  const sb = $('#sfiles'), as = sb.getBoundingClientRect();
  if (e.clientY < as.top + 30) sb.scrollTop -= 10;
  else if (e.clientY > as.bottom - 30) sb.scrollTop += 10; // desplaza el panel al acercarse al borde
});
function catDragEnd(commit) {
  const c = dragCat, t = dropAt; dragStart = null;
  if (!c) return;
  dragCat = null; dropAt = null; noClick = true; setTimeout(() => noClick = false, 0); if (!rzOn) document.body.classList.remove('drag');
  document.querySelectorAll('#cats .dragging,#cats .dropb,#cats .dropa').forEach(x => x.classList.remove('dragging', 'dropb', 'dropa'));
  if (!commit) return renderSide();
  if (t && t.cat !== c) { S.cats.splice(S.cats.indexOf(c), 1);
    S.cats.splice(S.cats.indexOf(t.cat) + (t.after ? 1 : 0), 0, c);
    sv('bt_cats', S.cats);
    toast(`"${c}" ahora usa la tecla ${keyOf(c) || '—'}.`, 2500);
    if (S.cur) show(S.cur); }
  renderSide();
}
addEventListener('pointerup', () => catDragEnd(true));
addEventListener('pointercancel', () => catDragEnd(false));
addEventListener('blur', () => catDragEnd(false));
addEventListener('pointermove', e => { if (dragCat && e.buttons === 0) catDragEnd(false); }, true);
$('#cats').addEventListener('click', e => { if (noClick) { e.stopPropagation();
    e.preventDefault(); } }, true); // soltar no cuenta como clic
function closeMenu() { const m = $('#cmenu');
  if (!m) return false;
  m.id = ''; // pierde el id al instante: un menú nuevo puede abrirse mientras este se desvanece
  if (!MOTION) { m.remove();
    return true; } m.classList.add('bt-out');
  m.addEventListener('animationend', () => m.remove());
  setTimeout(() => m.remove(), 200);
  return true; }
// 1.4.32: los <select> de Filtrar y Galería se ven como renglones con submenú; el select sigue guardando el valor
document.querySelectorAll('#filtbox label[data-ico], #viewbox label[data-ico]').forEach(l => {
  const s = l.querySelector('select'), b = document.createElement('button'); b.className = 'rich'; b.title = s.title || l.title;
  b.innerHTML = `<i class="ic sm">${icon(l.dataset.ico)}</i><span><b></b><small></small></span><i class="ic sm">${icon('chevR')}</i>`;
  b.querySelector('b').textContent = l.firstChild.textContent.trim();
  const upd = () => { b.querySelector('small').textContent = s.selectedOptions[0]?.text || '';
    b.classList.toggle('act', l.closest('#filtbox') && s.selectedIndex > 0); };
  upd();
  s.addEventListener('change', upd);
  l.closest('.pop').firstElementChild.addEventListener('click', upd); // al abrir: el valor pudo cambiar desde el código
  b.onclick = e => { e.stopPropagation();
    if (closeMenu()) return;
    const m = menuAt(b, [...s.options].map((o, i) => [o.text, () => { s.value = o.value;
      s.dispatchEvent(new Event('change', { bubbles: true })); }, '', i === s.selectedIndex]));
    m.addEventListener('click', e => e.stopPropagation());
    const r = b.closest('.popbox').getBoundingClientRect();
    m.style.left = (r.right + 8 + m.offsetWidth < innerWidth ? r.right + 8 : Math.max(8, r.left - m.offsetWidth - 8)) + 'px';
    m.style.top = Math.max(8, Math.min(b.getBoundingClientRect().top - 6, innerHeight - m.offsetHeight - 8)) + 'px'; };
  l.hidden = true; l.after(b);
});
// 1.4.32: Exportar con submenús (camtrapR, historia, doble revisión y respaldo)
$('#expbox').addEventListener('click', e => { const b = e.target.closest('[data-sub],[data-back]');
  if (!b) return;
  const sub = b.dataset.sub ? $('#' + b.dataset.sub) : null;
  expSub(sub); });
const expSub = sub => { $('#expbox').classList.toggle('insub', !!sub);
  $('#expbox').querySelectorAll('.xsub').forEach(x => x.hidden = x !== sub); };
$('#export').addEventListener('click', () => expSub(null));
function closePops(except) { let c = false;
  document.querySelectorAll('.popbox').forEach(p => { if (p !== except && !p.hidden) { p.hidden = true;
      p.previousElementSibling.setAttribute('aria-expanded', false);
      c = true; } });
  return c; }
document.querySelectorAll('.pop > button').forEach(b => b.onclick = e => { e.stopPropagation();
  closeMenu();
  const box = b.nextElementSibling;
  closePops(box);
  box.hidden = !box.hidden;
  b.setAttribute('aria-expanded', !box.hidden); });
document.querySelectorAll('.popbox').forEach(p => p.onclick = e => { e.stopPropagation();
  closeMenu(); }); // 1.4.32: un clic dentro cierra el ⋯ abierto (Proyecto)
document.addEventListener('click', () => { closeMenu(); closePops(); });
function catMenu(btn, c) { // 1.4.24: editar (nombre, científico y carpeta), tecla, individuos y eliminar
  const k = S.cats.indexOf(c) >= 9, ind = c !== GH, ops = [['Editar especie', () => openNewSp(null, c)], ...(k ? [['Cambiar tecla', () => setKey(c)]] : []), ...(ind ? [['Identificar por individuo']] : []), null, ['Eliminar', () => locked(() => deleteCat(c))]];
  const m = menuAt(btn, ops);
  m.classList.add('indmenu');
  richMenu(m, [['pen'], ...(k ? [['keyboard']] : []), ...(ind ? [['ind']] : []), ['trash']]);
  const bs = m.querySelectorAll(':scope > button'); bs[bs.length - 1].classList.add('danger');
  if (ind) { const b = bs[k ? 2 : 1], sw = document.createElement('span');
    sw.className = 'sw' + (indOn(c) ? ' on' : '');
    b.appendChild(sw);
    b.onclick = () => { toggleIndSp(c);
      sw.classList.toggle('on', indOn(c)); }; } // no cierra el menú
}
function setKey(c) {
  const v = (prompt(`Letra para "${c}". Disponibles: ${LETTERS.split('').join(' ')}`, keyOf(c)) || '').trim().toUpperCase(); if (!v) return;
  if (!LETTERS.includes(v) || v.length !== 1) return toast('Esa letra no está disponible (F, H, U, N, C, R, M y L ya tienen función).');
  const other = [GH, ...S.cats].find(x => x !== c && keyOf(x) === v);
  if (other) { delete S.keys[other];
    if (S.cats.indexOf(other) >= 9) S.keys[other] = keyOf(c); }
  S.keys[c] = v; sv('bt_keys', S.keys); renderSide(); if (S.cur) show(S.cur); toast(`"${c}" ahora usa la tecla ${v}.`);
}
$('#sort').value = S.sort; $('#burst').value = String(S.burst);
$('#evint').value = String(evMin());
$('#evint').onchange = e => { sv('bt_ev', +e.target.value);
  e.target.blur();
  if (!$('#sum').hidden) renderSummary();
  toast(+e.target.value ? `Eventos independientes: fotos de la misma especie y estación separadas por menos de ${e.target.value} min cuentan como un evento.` : 'Cada foto contará como un evento.', 5000); };
$('#sort').onchange = async e => { S.sort = e.target.value; sv('bt_sort', S.sort); e.target.blur(); await prepare(); applyFilters(); };
$('#burst').onchange = async e => { S.burst = +e.target.value; sv('bt_burst', S.burst); e.target.blur();
  if (S.burst && S.sort !== 'date') { S.sort = 'date'; $('#sort').value = 'date'; sv('bt_sort', 'date'); }
  await prepare(); applyFilters(); };
function updFilt() { const n = (S.f.st === 'unver' || S.f.st === 'susp' ? 1 : 0) + (S.f.dn !== 'all' ? 1 : 0) + (S.f.moon !== 'all' ? 1 : 0);
  const b = $('#filtbtn'), c = b.querySelector('.fcount');
  c.textContent = n;
  c.hidden = !n;
  b.classList.toggle('act', n > 0);
  b.title = n ? `Filtros (${n} activo${n > 1 ? 's' : ''})` : 'Filtros: mostrar (pendientes, para revisar, sospechosas…), día/crepúsculo/noche y fase lunar'; }
$('#fclear').onclick = () => { S.f.q = '';
  S.f.st = 'all';
  S.f.dn = 'all';
  S.f.moon = 'all';
  $('#q').value = '';
  $('#st').value = 'all';
  $('#dn').value = 'all';
  $('#moonf').value = 'all';
  updFilt();
  applyFilters();
  closePops(); };
$('#dn').onchange = async e => { S.f.dn = e.target.value; e.target.blur(); updFilt(); await prepare(); applyFilters(); };
$('#moonf').onchange = async e => { S.f.moon = e.target.value;
  e.target.blur();
  updFilt();
  if (S.f.moon !== 'all') await prepare(true);
  applyFilters(); };
let qT = null;
$('#q').oninput = e => { clearTimeout(qT);
  qT = setTimeout(() => { S.f.q = e.target.value;
    updFilt();
    applyFilters(); }, 120); };
$('#q').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault();
    if (S.view[0]) show(S.view[0]); } else if (e.key === 'Escape') { e.stopPropagation();
    $('#q').blur(); } };
$('#st').onchange = async e => { S.f.st = e.target.value;
  e.target.blur();
  updFilt();
  if (S.f.st === 'empty') await findEmpty();
  if (S.f.st === 'susp') await prepare();
  applyFilters(); };
// Al abrir el embudo, cada opción muestra cuántas fotos hay (con la estación elegida)
$('#filtbtn').addEventListener('click', () => { if ($('#filtbox').hidden) return;
  const base = S.f.src ? S.items.filter(i => station(i) === S.f.src) : S.items, has = base.some(i => i.meta);
  const cnt = { all: base.length, pending: base.filter(i => !i.cat).length, done: base.filter(i => i.cat).length, rev: base.filter(i => i.rev).length, unver: base.filter(i => i.cat && !i.ver).length, susp: has ? base.filter(suspect).length : null, empty: S.empty ? base.filter(i => S.empty.has(i) && !i.cat).length : null };
  $('#st').querySelectorAll('option').forEach(o => { const t = o.textContent.replace(/ \(\d+\)$/, '');
    o.textContent = cnt[o.value] == null || o.value === 'all' ? t : `${t} (${cnt[o.value]})`; });
  const pc = { all: base.length }; if (has) for (const i of base) { const p = period(i); if (p) pc[p] = (pc[p] || 0) + 1; }
  $('#dn').querySelectorAll('option').forEach(o => { const t = o.textContent.replace(/ \(\d+\)$/, '');
    o.textContent = has || o.value === 'all' ? `${t} (${pc[o.value] || 0})` : t; }); });
/* Tamaño de las miniaturas: Ctrl (o Cmd) + rueda del ratón sobre la galería; en el trackpad, el gesto de pellizcar. Se recuerda. */
const TH = { v: Math.max(200, Math.min(360, +ls('bt_size', 200) || 200)), min: 200, max: 360 };
$('#grid').style.setProperty('--th', TH.v + 'px');
$('#gal').addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault();
  const v = Math.max(TH.min, Math.min(TH.max, Math.round(TH.v * (e.deltaY < 0 ? 1.08 : 1 / 1.08))));
  if (v === TH.v) return toast(`Miniaturas al ${v === TH.max ? 'máximo' : 'mínimo'}.`, 700);
  TH.v = v;
  $('#grid').style.setProperty('--th', v + 'px');
  sv('bt_size', v);
  toast(`Miniaturas: ${v} px (Ctrl + rueda)`, 700); }, { passive: false });
$('#autohide').checked = ls('bt_autohide', true); $('#autohide').onchange = e => sv('bt_autohide', e.target.checked);
function addSpecies(raw) { // crea una especie; devuelve su nombre o null (si ya existe, devuelve la existente)
  const v = (raw || '').trim().replace(/\s+/g, ' ');
  if (!v) return null;
  if (!folder(v)) { toast('Escribe un nombre válido (sin \\ / : * ? " < > |).');
    return null; }
  if (v.toLowerCase() === GH.toLowerCase()) return GH;
  const ex = S.cats.find(c => folder(c).toLowerCase() === folder(v).toLowerCase());
  if (ex) return ex;
  S.cats.push(v); S.created[v] = Date.now(); sv('bt_created', S.created); sv('bt_cats', S.cats); renderSide(); return v;
}
$('#addlink').onclick = () => openNewSp(null); // misma ventana que en el visor (sin clasificar ninguna foto)
/* Secciones plegables de la barra (se recuerda) */
const folds = ls('bt_fold', {});
const indSync = () => { const c = $('.fsec[data-fold=ind]').classList.contains('closed');
  $('#pind').hidden = c;
  if (!c && typeof renderIndPane === 'function') renderIndPane(); }; // Individuos solo se calcula desplegado
document.querySelectorAll('.fsec').forEach(sec => { const k = sec.dataset.fold; sec.classList.toggle('closed', folds[k] ?? false);
  const h = sec.querySelector('h2.fold'), tg = () => { sec.classList.toggle('closed');
    folds[k] = sec.classList.contains('closed');
    sv('bt_fold', folds);
    indSync(); };
  h.onclick = tg; h.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tg(); } }; });
indSync();
$('#setbtn').onclick = () => openSet();
function setSec(id) { if (id) sv('bt_setsec', id);
  let cur = ls('bt_setsec', 'cls');
  if (!document.querySelector(`#setdlg .setsec[data-sec="${cur}"]`)) cur = 'cls';
  document.querySelectorAll('#setdlg .setsec').forEach(x => x.hidden = x.dataset.sec !== cur);
  document.querySelectorAll('#setside [data-sec]').forEach(b => b.classList.toggle('on', b.dataset.sec === cur)); } // 1.4.24: Ajustes con barra lateral, una sección a la vez
document.querySelectorAll('#setside [data-sec]').forEach(b => b.onclick = () => setSec(b.dataset.sec)); setSec();
// Ajustes que se guardan en este navegador; "Restablecer" vuelve a los valores de fábrica (no toca fotos, especies ni proyectos)
$('#mesest').checked = S.mesest; $('#mesest').onchange = e => { sv('bt_mesest', S.mesest = e.target.checked); S.f.mes = -1; S.f.src = null; applyFilters(); };
$('#autost').checked = ls('bt_autost', true); $('#autost').onchange = e => sv('bt_autost', e.target.checked);
// 1.4.24: botones de segmento en Ajustes (velocidad de ráfagas y tema)
const segSet = (id, v) => $('#' + id).querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === String(v)));
segSet('bspeed', ls('bt_bspeed', 330));
$('#bspeed').onclick = e => { const b = e.target.closest('button');
  if (!b) return;
  sv('bt_bspeed', +b.dataset.v);
  segSet('bspeed', b.dataset.v); };
segSet('settheme', ls('bt_theme', null) || 'sys');
$('#settheme').onclick = e => { const b = e.target.closest('button');
  if (!b) return;
  const v = b.dataset.v;
  if (v === 'sys') { try { localStorage.removeItem('bt_theme'); } catch (x) {} setTheme(sysDark.matches ? 'dark' : 'light', false); } else setTheme(v);
  segSet('settheme', v); };
$('#thsize').value = TH.v;
$('#thsize').oninput = e => { TH.v = +e.target.value;
  $('#grid').style.setProperty('--th', TH.v + 'px');
  sv('bt_size', TH.v); };
function openSet() { segSet('settheme', ls('bt_theme', null) || 'sys');
  $('#thsize').value = TH.v;
  segSet('setsort', S.sort);
  $('#setburst').value = String(S.burst);
  segSet('setlupe', lupeR);
  $('#setfocus').checked = focusOn;
  $('#setgap').value = String(ls('bt_gap', 7));
  renderAskN();
  renderMqSet();
  const bl = bakLast();
  $('#bakrem').value = ls('bt_bakrem', '500'); // por si cambió al restaurar un respaldo
  $('#baklast').textContent = 'Último respaldo: ' + (bl ? ymd(bl.t) : 'nunca');
  openOver('#setdlg'); }
// 1.4.24: opciones nuevas de Ajustes (cada una guarda su valor en el navegador)
const setOpt = (id, k, def, fn) => { const e = $('#' + id);
  e.checked = ls(k, def);
  e.onchange = () => { sv(k, e.checked);
    fn && fn(e.checked); }; };
const cardOpts = () => { document.body.classList.toggle('nonight', !ls('bt_shownight', true));
  document.body.classList.toggle('allnames', ls('bt_showname', false));
  document.body.classList.toggle('nonote', !ls('bt_shownote', true)); };
setOpt('onlypend', 'bt_onlypend', false);
setOpt('vkeepall', 'bt_vkeepall', false);
setOpt('clsnd', 'bt_clsnd', false);
setOpt('autoempty', 'bt_autoempty', false);
setOpt('askrev', 'bt_askrev', true);
setOpt('obsalways', 'bt_obsalways', false, on => { if (on) { sv('bt_obs', true); obsTemp = null; if (S.cur) renderObs(S.cur); } });
for (const k of ['shownight', 'showname', 'shownote']) setOpt(k, 'bt_' + k, k !== 'showname', cardOpts); cardOpts();
$('#setsort').onclick = e => { const b = e.target.closest('button');
  if (!b) return;
  $('#sort').value = b.dataset.v;
  $('#sort').onchange({ target: $('#sort') });
  segSet('setsort', b.dataset.v); };
$('#setburst').onchange = e => { $('#burst').value = e.target.value;
  $('#burst').onchange({ target: $('#burst') });
  segSet('setsort', S.sort); };
$('#setlupe').onclick = e => { const b = e.target.closest('button');
  if (!b) return;
  $('#lupesz').value = b.dataset.v;
  $('#lupesz').oninput({ target: $('#lupesz') });
  segSet('setlupe', b.dataset.v); };
$('#setfocus').onchange = e => setFocus(e.target.checked);
$('#setgap').onchange = e => sv('bt_gap', +e.target.value);
segSet('csvsep', ls('bt_csvsep', ','));
$('#csvsep').onclick = e => { const b = e.target.closest('button');
  if (!b) return;
  sv('bt_csvsep', b.dataset.v);
  segSet('csvsep', b.dataset.v); };
function renderAskN() { const box = $('#askn'), l = ls('bt_askn', []); box.textContent = '';
  for (const c of l) { const b = document.createElement('button');
    b.className = 'on';
    b.textContent = c + ' ×';
    b.title = 'Quitar';
    b.onclick = () => { sv('bt_askn', ls('bt_askn', []).filter(x => x !== c));
      renderAskN(); };
    box.appendChild(b); }
  const sel = document.createElement('select');
  sel.innerHTML = '<option value="">+ Especie</option>' + S.cats.filter(c => c !== GH && !l.includes(c)).map(c => `<option>${esc(c)}</option>`).join('');
  sel.onchange = () => { if (sel.value) { sv('bt_askn', [...l, sel.value]);
      renderAskN(); } };
  box.appendChild(sel); }
let actx = null;
function clickSound() { try { actx = actx || new AudioContext();
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
    o.frequency.value = 880;
    g.gain.setValueAtTime(.12, t);
    g.gain.exponentialRampToValueAtTime(.001, t + .08);
    o.connect(g).connect(actx.destination);
    o.start(t);
    o.stop(t + .09); } catch (e) {} } // el tema pudo cambiar con el botón de arriba
$('#bloop').checked = ls('bt_bloop', false); $('#bloop').onchange = e => sv('bt_bloop', e.target.checked);
$('#setreset').onclick = () => { if (!confirm('¿Volver a los ajustes de fábrica? No se tocan fotos, especies, proyectos ni datos de estaciones.')) return;
  ['bt_adv', 'bt_autost', 'bt_bspeed', 'bt_bloop', 'bt_ev', 'bt_sort', 'bt_burst', 'bt_obs', 'bt_focus', 'bt_size', 'bt_autohide', 'bt_spsort', 'bt_lupesz',
    'bt_onlypend', 'bt_vkeepall', 'bt_clsnd', 'bt_autoempty', 'bt_obsalways', 'bt_shownight', 'bt_showname', 'bt_shownote', 'bt_csvsep', 'bt_gap', 'bt_askn', 'bt_theme', 'bt_side', 'bt_sw', 'bt_pri', 'bt_trc', 'bt_trok', 'bt_bakrem', 'bt_xcoord', 'bt_askrev'].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
  try { localStorage.removeItem('bt_confirm'); } catch (e) {} toast('Ajustes restablecidos. Se recarga la página…', 2000);
  setTimeout(() => location.reload(), 900); };


/* ---------- Tabla de atajos (en Opciones y con la tecla ?) ---------- */
let keySig = '';
function renderKeys(force) {
  const sig = [GH, ...S.cats].map(c => c + keyOf(c)).join('|'); if (!force && sig === keySig) return; keySig = sig;
  const rows = [['', 'En el visor'], ['← →', 'Foto anterior / siguiente'], ['Espacio', 'Siguiente foto pendiente'], ['Shift+Espacio', 'Pendiente anterior'],
    ['1-9 y letras', 'Clasificar en la especie (ver lista)'], ['Shift+tecla', 'Añadir o quitar una especie adicional (se anota; la foto no se copia)'],
    ['F', GH], ['U', 'Desmarcar'], ['R', 'Repetir especie y datos de la foto anterior'], ['M', 'Marcar o desmarcar para revisar'], ['↑ ↓', 'Más / menos individuos'], ['N', 'Escribir una nota'],
    ['C (mantener)', 'Ver la foto anterior de la misma cámara'], ['P', 'Reproducir la ráfaga (fotos seguidas de la misma cámara)'], ['/', 'Buscar o crear especie (cuando la lista está a la derecha)'], ['L', 'Lupa'], ['H', 'Solo foto'], ['+ − 0', 'Zoom (también rueda del ratón y doble clic)'],
    [', .', 'Video: cuadro anterior / siguiente'], ['Enter', 'Verificar la foto (modo revisor)'], ['Retroceso', 'Rechazar la clasificación y marcarla para revisar (modo revisor)'], ['Esc', 'Volver a la galería'],
    ['', 'En la galería'], ['Flechas', 'Moverse entre las miniaturas'], ['Enter', 'Abrir la miniatura marcada'], ['1-9, letras y F', 'Clasificar la miniatura marcada (o las seleccionadas)'], ['Ctrl/Cmd+A', 'Seleccionar todas las visibles'], ['Ctrl/Cmd + rueda', 'Cambiar el tamaño de las miniaturas (en el trackpad, pellizcar)'],
    ['Ctrl/Cmd+clic', 'Seleccionar varias miniaturas'], ['Shift+clic', 'Seleccionar todas entre la anterior y esta'], ['Clic derecho', 'Clasificar, marcar o separar una ráfaga sin abrir el visor'],
    ['', 'En todas partes'], ['Ctrl/Cmd+Z', 'Deshacer'], ['Ctrl/Cmd+Shift+Z', 'Rehacer'], ['?', 'Esta ayuda']];
  const sp = [GH, ...S.cats].map(c => [keyOf(c) || '—', c]);
  // 1.4.32: un grupo por sección (barra a la izquierda); al imprimir salen todos
  const G = [];
  for (const [k, v] of rows) if (!k) G.push([v, []]);
  else G[G.length - 1][1].push([k, v]);
  G.push(['Teclas de especies', sp]);
  const KI = { 'En el visor': ['image', 'Moverse y clasificar'], 'En la galería': ['panel', 'Selección y flechas'], 'En todas partes': ['keyboard', 'Deshacer y ayuda'], 'Teclas de especies': ['paw', `${sp.length} especie${sp.length === 1 ? '' : 's'}`] };
  $('.keytable').innerHTML = G.map(([t, l], i) => `<section class="ksec" data-k="${i}"><h3>${esc(t)}</h3><table><tbody>${l.map(([k, v]) => `<tr><td>${esc(v)}</td><td><kbd>${esc(k)}</kbd></td></tr>`).join('')}</tbody></table></section>`).join('')
    + '<p class="hint tiny">Ctrl/Cmd/Alt + tecla nunca clasifican. Para cambiar cuáles especies usan 1-9, arrástralas en el panel (con el orden «Orden de las teclas»).</p>';
  $('#keynav').innerHTML = G.map(([t], i) => `<button data-k="${i}"><i class="ic sm">${icon(KI[t][0])}</i><span><b>${esc(t)}</b><small>${esc(KI[t][1])}</small></span></button>`).join('');
  const go = i => document.querySelectorAll('#help [data-k]').forEach(e => e.classList.toggle('on', e.dataset.k === i));
  $('#keynav').querySelectorAll('button').forEach(b => b.onclick = () => go(b.dataset.k)); go('0');
}
const openOver = id => { const o = $(id);
  if (o.hidden) o._ret = document.activeElement;
  o.hidden = false; }, closeOver = all => { // cierra solo la ventana de arriba (p. ej. Editar estación sin cerrar el Resumen); all = true cierra todas
  const open = [...document.querySelectorAll('.over')].filter(o => !o.hidden);
  if (!open.length) return false;
  (all === true ? open : open.slice(-1)).forEach(o => { o.hidden = true;
    if (o.contains(document.activeElement)) document.activeElement.blur();
    const r = o._ret;
    o._ret = null;
    if (r && r.isConnected && r !== document.body && !r.closest('[hidden]')) r.focus({ preventScroll: true }); });
  return true; };
['#ns_name', '#ns_sci'].forEach(id => $(id).addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault();
    $('#ns_ok').click(); } }));
$('#ns_cancel').onclick = () => closeOver();
$('#helpbtn').onclick = () => { renderKeys(true); openOver('#help'); };
$('#helpprint').onclick = () => { document.body.classList.add('printhelp');
  print();
  setTimeout(() => document.body.classList.remove('printhelp'), 500); };
document.querySelectorAll('.pclose').forEach(b => b.onclick = () => closeOver());
document.querySelectorAll('.over').forEach(o => o.onclick = e => { if (e.target === o) closeOver(); });

/* ---------- Visor ---------- */
let bigUrl = null, pre = []; // pre = fotos precargadas [{it, url}]
$('#big').onerror = () => { if ($('#big').getAttribute('src')) $('#lbmsg').textContent = 'No se puede mostrar: el archivo está dañado o no es una foto.'; };
async function urlFor(it) { // { url: foto completa, surl: versión de pantalla (o null) }, ya decodificada para no trabar la pantalla
  const p = pre.find(x => x.it === it && x.h === it.h);
  if (p) { pre = pre.filter(x => x !== p);
    await p.ready;
    if (p.url) return { url: p.url, surl: p.surl, fx: p.fx }; }
  const f = await it.h.getFile(), [surl, fx] = await screenUrl(f), url = URL.createObjectURL(fx || f), im = new Image();
  im.src = surl || url;
  await im.decode().catch(() => {});
  return { url, surl, fx: !!fx };
}
function dropPre(o) { if (o.url) URL.revokeObjectURL(o.url); if (o.surl) URL.revokeObjectURL(o.surl); }
function useFull() { // cambia a la foto completa (zoom, lupa o ventana más grande) sin congelar: primero la decodifica
  const im = $('#big'); if (!bigSUrl || !bigUrl || cmpUrl || im.getAttribute('src') !== bigSUrl || fullLoading) return;
  const want = bigUrl, d = new Image(); fullLoading = true; d.src = want;
  d.decode().catch(() => {}).then(() => { fullLoading = false;
    if (bigUrl === want && im.getAttribute('src') === bigSUrl && !cmpUrl) im.src = want; });
}
let bigSUrl = null, fullLoading = false;
function preload(list) { // precarga la foto siguiente y la anterior para que el visor cambie al instante
  for (const it of list) { if (!it || pre.some(x => x.it === it)) continue;
    const e = { it, h: it.h, url: null, surl: null, im: null }; pre.push(e); while (pre.length > 3) dropPre(pre.shift());
    e.ready = it.h.getFile().then(async f => { const [s, fx] = await screenUrl(f);
      e.surl = s;
      e.fx = !!fx;
      e.url = URL.createObjectURL(fx || f);
      e.im = new Image();
      e.im.src = e.surl || e.url;
      return e.im.decode().catch(() => {}); }).catch(() => { pre = pre.filter(x => x !== e); }); }
}
async function jpegCut(it) { // un JPG completo termina con la marca FF D9; si falta al final, el archivo está cortado (tarjeta retirada a mitad de escritura, copia incompleta…)
  if (!/\.jpe?g$/i.test(it.name)) return false;
  try { const f = await it.h.getFile();
    if (f.size < 4) return true;
    const b = new Uint8Array(await f.slice(Math.max(0, f.size - 4096)).arrayBuffer());
    for (let i = b.length - 2; i >= 0; i--) if (b[i] === 0xFF && b[i + 1] === 0xD9) return false;
    return true; } catch (e) { return false; }
}
function setViewer(on) { // la galería y el visor comparten el área de trabajo
  const was = document.body.classList.contains('viewer');
  if (on && !was && innerWidth > 760 && $('#autohide').checked && !document.body.classList.contains('noside')) { S.sideAuto = true;
    setSide(false, false); } // la foto ocupa todo: la barra lateral sobra
  else if (!on && was && S.sideAuto) { S.sideAuto = false; setSide(true, false); }
  document.body.classList.toggle('viewer', on);
}
async function show(it) {
  const same = S.cur === it, prevSt = S.cur ? station(S.cur) : null;
  S.cur = it;
  if (!same) obsTemp = null;
  closePops();
  $('#lb').hidden = false;
  endCompare();
  setViewer(true);
  if (!same) noteSeen(it);
  if (!same) { $('#lbmsg').textContent = '';
    $('.imgwrap').classList.add('ld');
    V.z = 1;
    V.x = V.y = 0;
    const vk = S.vkeep[station(it)];
    if (vk) { V.b = vk[0];
      V.c = vk[1]; } else if (prevSt && S.vkeep[prevSt]) { V.b = V.c = 1; } $('#bri').value = briPos(V.b);
    $('#con').value = V.c;
    $('#vkeep').checked = !!vk;
    applyV();
    S.act = it.cat;
    S.shownAt = performance.now(); }
  if (!hasCat(it, S.act)) S.act = it.cat;
  $('#lb').classList.toggle('focus', focusOn);
  const i = S.view.indexOf(it), g = groupOf(it);
  const pv = S.view.filter(x => S.blind ? !x.bl : S.revMode ? x.cat && !x.ver : !x.cat), pi = pv.indexOf(it);
  const pend = S.revMode ? (pi >= 0 ? `por verificar ${pi + 1} de ${pv.length}` : `${pv.length} por verificar`) : pi >= 0 ? `pendiente ${pi + 1} de ${pv.length}` : `${pv.length} pendiente${pv.length === 1 ? '' : 's'} en esta vista`;
  $('#lbtitle').innerHTML = `<b>${esc(it.name)}</b> · ${i + 1} de ${S.view.length}`; // 1.4.22: solo nombre y posición
  $('#lbtitle').title = g.length > 1 ? `Ráfaga de ${g.length}: se clasifican juntas` : '';
  $('#vtM').classList.toggle('on', !!it.rev);
  const bb = $('#lbburst'); bb.hidden = g.length < 2; if (g.length > 1) bb.textContent = `Ráfaga · ${g.indexOf(it) + 1} de ${g.length}`;
  $('#fbar').textContent = [it.origName || it.name, catsTxt(it), pi >= 0 ? `pendiente ${pi + 1} de ${pv.length}` : `${pv.length} pendientes`].join(' · ');
  const vid = isVideo(it.name), tu = !same && thumbs.get(it);
  $('#big').hidden = vid && !(tu && tu !== 'err');
  $('#bigv').hidden = !vid || !same;
  if (vid) setLupe(false, true); // 1.4.31: el video sale cuando ya tiene su primer cuadro; mientras, su miniatura (antes un recuadro negro)
  if (tu && tu !== 'err') { $('#big').src = tu; $('.imgwrap').classList.remove('ld'); } // 1.4.24: miniatura mientras carga la grande
  if (!same || !(vid ? $('#bigv').getAttribute('src') : $('#big').getAttribute('src'))) {
    try { const u = vid ? { url: URL.createObjectURL(await it.h.getFile()), surl: null } : await urlFor(it), url = u.url;
      if (S.cur !== it) { URL.revokeObjectURL(url); if (u.surl) URL.revokeObjectURL(u.surl); return; }
      if (bigUrl) URL.revokeObjectURL(bigUrl);
      if (bigSUrl) URL.revokeObjectURL(bigSUrl);
      bigUrl = url;
      bigSUrl = u.surl;
      fullLoading = false;
      if (vid) { const v = $('#bigv');
        v.controls = false;
        v.onloadeddata = v.onerror = () => { if (S.cur !== it) return;
          $('#big').hidden = true;
          $('#big').removeAttribute('src');
          v.hidden = false; };
        v.src = url;
        $('#lbmsg').textContent = /\.avi$/i.test(it.name) ? 'Chrome no reproduce videos AVI; puedes clasificarlo igual.' : ''; }
      else { $('#bigv').removeAttribute('src');
        $('#big').src = bigSUrl || bigUrl;
        $('#lbmsg').textContent = '';
        if (u.fx) toast('Foto dañada en la cámara: se muestra reparada. Las líneas son del daño; el archivo no se modifica.', 4000);
        jpegCut(it).then(cut => { if (cut && S.cur === it && !$('#lbmsg').textContent) $('#lbmsg').textContent = 'Esta foto parece incompleta (el archivo termina antes de tiempo): se muestra solo la parte que se pudo leer.'; });
        if (V.z > 1 || lupeOn) useFull();
        if (!burstPlay && !matchMedia('(prefers-reduced-motion: reduce)').matches) $('#big').animate([{ opacity: .55 }, { opacity: 1 }], { duration: 150, easing: 'ease-out' }); } }
    catch (e) { $('#big').removeAttribute('src'); $('#lbmsg').textContent = 'No se pudo leer: ' + e.message; }
    $('.imgwrap').classList.remove('ld');
  }
  preload([S.view[i + 1], S.view[i - 1]].filter(x => x && !isVideo(x.name)));
  renderPresets(it); if (!ls('bt_tour2', false) && $('#tour').hidden) setTimeout(() => startTour('viewer'), 400);
  const m = await loadMeta(it); if (S.cur !== it) return;
  const fm = x => x || 'desconocido', off = offOf(it), per = period(it), sun = sunOf(it), moon = m.date ? moonOf(fixTs(it)) : null;
  const orig = it.origParts ? [...(it.origParts.length ? it.origParts : ['(raíz)']), it.origName].join('/') : '';
  const cap = m.date ? m.date + ' ' + m.time + (off ? ` → corregida ${ymd(fixTs(it))} ${hms(fixTs(it))} (${fmtOff(off)})` : '') + (per ? ' · ' + PER[per] : '') + (m.video ? ' (metadatos del video)' : '') : 'desconocida';
  // línea corta siempre visible; el resto en "Detalles"
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], ft = new Date(fixTs(it));
  const short = [m.date ? `${ft.getDate()} ${MES[ft.getMonth()]} ${ft.getFullYear()} · ${pad(ft.getHours())}:${pad(ft.getMinutes())}${off ? ' (corregida)' : ''}` : 'Sin fecha de captura', per ? PER[per] : '', it.rev ? '⚑ para revisar' : '', it.ver ? '✓ verificada' + (it.verBy ? ' por ' + it.verBy : '') : ''].filter(Boolean);
  $('#info').textContent = short.join(' · ');
  if (suspect(it)) { const b = document.createElement('button');
    b.className = 'warnlink';
    b.textContent = '⚠ fecha sospechosa: corregir la hora de esta cámara…';
    b.title = 'La fecha es anterior a 2005, está en el futuro o cae fuera de las fechas de la estación';
    b.onclick = () => $('#fixtime').click();
    $('#info').append(' · ', b); }
  $('#det').innerHTML = '';
  [['Captura', cap], ['Modificado', modOf(it) ? new Date(modOf(it)).toLocaleString() : 'desconocido'], ['Cámara', fm(m.model)], ['GPS', m.lat ? m.lat + ', ' + m.lon : 'desconocido'], ['Sol', sun ? `sale ${hms(sun.rise).slice(0, 5)}, se pone ${hms(sun.set).slice(0, 5)}` : (m.date ? 'sin GPS (día/noche aproximado)' : 'desconocido')], ['Luna', moon ? `${moon.name} (${moon.ill} % iluminada)` : 'desconocida'], ['Carpeta', it.parts.join('/') || '(raíz)'], ...(it.cat && orig ? [['Origen', orig]] : [])]
    .forEach(([k, v]) => { const d = document.createElement('div');
      d.className = 'm';
      d.innerHTML = '<dt></dt><dd></dd>';
      d.children[0].textContent = k;
      d.children[1].textContent = v;
      $('#det').appendChild(d); });
  renderObs(it);
  // Fila de especies con su tecla, siempre a la vista; las que no caben en 2 renglones pasan a «Más especies» (tecla /)
  const row = $('#lbcats'), list = $('#lbslist'), more = $('#lbmore'), add = $('#lbadd');
  list.textContent = '';
  if (!same) $('#lbq').value = '';
  row.textContent = ''; // «Más especies» vive al final de la fila: el buscador se limpia antes de vaciarla (1.4.25)
  catCnt = new Map();
  for (const x of S.items) if (station(x) === station(it)) for (const c of allCats(x)) catCnt.set(c, (catCnt.get(c) || 0) + 1);
  const mk = c => { const b = document.createElement('button'), k = keyOf(c), extra = (it.extras || []).some(x => x.cat === c);
    b.innerHTML = '<kbd></kbd><span></span>'; b.children[0].textContent = k || ''; b.children[1].textContent = c; b.dataset.cat = c;
    b.className = (c === GH ? 'gh ' : '') + ((S.blind ? it.bl === c : it.cat === c) ? 'on' : extra && !S.blind ? 'on2' : '');
    b.title = c + (S.sci[c] ? ` (${S.sci[c]})` : '') + (k ? ` · tecla ${k}` : '') + ' · ' + (it.cat === c ? 'Especie principal. Clic para quitar la clasificación (U)' : extra ? 'Especie adicional. Clic para quitarla' : 'Clic: clasificar · Shift+clic: añadir como especie adicional');
    b.onclick = e => { closePops();
      if (S.blind) return it.bl === c ? unclassifyCur() : classifyCur(c);
      if (it.cat === c) unclassifyCur();
      else if (extra || e.shiftKey) toggleExtraCur(c);
      else classifyCur(c); };
    return b; };
  for (const c of [...S.cats, GH]) { row.appendChild(mk(c)); const r = mk(c); r.classList.add('srow'); list.appendChild(r); }
  row.appendChild(add); row.appendChild(more); fitCats();
}
let catCnt = new Map();
function fitCats() { // 1.4.24: una sola fila, máx. 9 especies + agregar + buscar; se esconden primero las menos usadas en esta estación (nunca Fantasmas ni las de esta foto)
  const row = $('#lbcats'), more = $('#lbmore'), btns = [...row.querySelectorAll(':scope > button[data-cat]')];
  if (!btns.length) return; // el buscador también vive dentro de la fila
  btns.forEach(b => b.hidden = false);
  const label = () => { const n = btns.filter(b => b.hidden).length;
    $('#lbmorebtn').innerHTML = `<i class="ic sm">${icon('search')}</i>${n ? `<span>${n}</span>` : ''}<kbd>/</kbd>`;
    $('#lbmorebtn').title = (n ? `Buscar entre las ${n} especies que no caben` : 'Buscar o crear especie') + ' (tecla /)'; };
  const order = btns.filter(b => b.dataset.cat !== GH && !/\bon2?\b/.test(b.className)).sort((a, b) => (catCnt.get(a.dataset.cat) || 0) - (catCnt.get(b.dataset.cat) || 0) || S.cats.indexOf(b.dataset.cat) - S.cats.indexOf(a.dataset.cat));
  label(); const h = btns[0].offsetHeight;
  for (const b of order) { if (btns.filter(x => !x.hidden).length <= 9 && more.offsetTop - row.offsetTop < h * .5) break;
    b.hidden = true;
    label(); } // la fila baja al encogerse: se mide cada vez
  $('#lbslist').querySelectorAll('.srow').forEach(r => r.classList.toggle('vis', !row.querySelector(`:scope > button[data-cat="${CSS.escape(r.dataset.cat)}"]`).hidden));
  filterLbq();
}
function openNewSp(it, c) { // 1.4.24: con c, la misma ventana edita la especie; en ambas se elige si la carpeta usa el nombre común o el científico
  const ed = c != null, n = ed ? S.items.filter(i => hasCat(i, c)).length : 0; let fs = ed && !!S.fsci[c];
  $('#h_ns').textContent = ed ? 'Editar especie' : 'Especie nueva';
  $('#ns_ok').textContent = ed ? 'Guardar' : 'Aceptar';
  $('#ns_dirw').hidden = c === GH;
  $('#ns_name').value = ed ? c : '';
  $('#ns_sci').value = ed ? S.sci[c] || '' : '';
  $('#ns_hint').textContent = ed ? '' : it ? 'La foto que estás viendo se clasificará en esta especie.' : 'Se añade a la lista con la siguiente tecla libre.';
  const val = () => [$('#ns_name').value.trim().replace(/\s+/g, ' '), $('#ns_sci').value.trim().replace(/\s+/g, ' ')];
  const upd = () => { const [nm, sci] = val(), d = folder(fs && sci ? sci : nm);
    $('#ns_dir').querySelectorAll('button').forEach(b => b.classList.toggle('on', !!b.dataset.v === (fs && !!sci)));
    $('#ns_dir [data-v="1"]').disabled = !sci;
    $('#ns_dir [data-v=""]').textContent = nm || 'Nombre común';
    $('#ns_dir [data-v="1"]').textContent = sci || 'Nombre científico'; // 1.4.32: se ve el nombre que tendrá la carpeta
    $('#ns_path').textContent = d ? `Clasificadas/${d}/` + (ed && n && !noMove() && d.toLowerCase() !== catDir(c).toLowerCase() ? ` · se moverán ${n} foto(s)` : '') : ''; };
  $('#ns_dir').querySelectorAll('button').forEach(b => b.onclick = () => { fs = !!b.dataset.v;
    upd(); });
  $('#ns_name').oninput = $('#ns_sci').oninput = upd;
  upd();
  openOver('#nsdlg'); setTimeout(() => $('#ns_name').focus(), 0);
  $('#ns_ok').onclick = () => { const [name, sci] = val(), useSci = fs && !!sci && c !== GH;
    if (!name) { toast('Escribe el nombre de la especie.', 2500); return $('#ns_name').focus(); }
    if (ed) { if (name !== c && (!folder(name) || [GH, ...S.cats].some(x => x !== c && folder(x).toLowerCase() === folder(name).toLowerCase()))) { toast(folder(name) ? 'Ya existe una especie con ese nombre de carpeta.' : 'Escribe un nombre válido (sin \\ / : * ? " < > |).', 3000);
        return $('#ns_name').focus(); }
      const from = catDir(c), to = folder(useSci ? sci : name);
      if (n && !noMove() && from.toLowerCase() !== to.toLowerCase() && !confirm(`Se moverán ${n} fotografía(s) de "${from}" a "${to}". ¿Continuar?`)) return;
      closeOver(); return locked(() => editSp(c, name, sci, useSci)); }
    const had = S.cats.length, v = addSpecies(name); if (!v) return $('#ns_name').focus();
    if (sci && v !== GH && !S.sci[v]) { S.sci[v] = sci; sv('bt_sci', S.sci); }
    if (useSci && S.cats.length > had) { S.fsci[v] = true; sv('bt_fsci', S.fsci); } saveReg();
    closeOver();
    if (S.cats.length > had) toast(`"${v}" creada con la tecla ${keyOf(v) || '(ninguna libre)'}.`, 2500);
    else toast(`"${v}" ya existía; se usó esa especie.`, 2500);
    if (it && S.cur === it) classifyCur(v); else renderSide(); };
}
async function editSp(c, nn, sci, fs) { // nombre, nombre científico y carpeta; cada paso usa los movimientos de siempre (sin perder ni duplicar fotos)
  let at = catDir(c);
  if (nn !== c) { if (S.fsci[c]) { delete S.fsci[c];
      await refolder(c, at);
      at = catDir(c); } await renameCat(c, nn, true);
    if (!S.cats.includes(nn) && GH !== nn) return;
    c = nn;
    at = folder(nn); }
  if (sci) S.sci[c] = sci;
  else delete S.sci[c];
  if (fs) S.fsci[c] = true;
  else delete S.fsci[c];
  sv('bt_sci', S.sci);
  sv('bt_fsci', S.fsci);
  await refolder(c, at);
  saveReg();
  applyFilters();
  if (S.cur) show(S.cur);
  toast(`«${c}» guardada · carpeta Clasificadas/${catDir(c)}/`, 3000);
}
async function refolder(c, from) { // mueve las fotos de c a la carpeta que le toca y borra la anterior solo si quedó vacía
  const to = catDir(c); if (noMove() || from.toLowerCase() === to.toLowerCase()) return; const bad = [];
  for (const it of S.items.filter(i => hasCat(i, c))) { try { if (it.cat === c) await indFolder(it);
      for (const x of it.extras.filter(y => y.cat === c && y.h && y.parts.join('/') !== clsPath(it, to).join('/'))) await relocate(x, await subdir(it.src.h, clsPath(it, to)), clsPath(it, to), x.name);
      saveReg(); } catch (e) { bad.push(`${it.name}: ${e.message}`); } }
  await dropFolder(c, from); if (bad.length) toast(`Fallaron ${bad.length}: ${bad[0]}`, 9000);
}
function filterLbq() { // sin texto: las especies que no caben en la fila; con texto: todas las que coinciden (nombre o nombre científico)
  const raw = $('#lbq').value.trim(), q = norm(raw); let n = 0;
  $('#lbslist').querySelectorAll('.srow').forEach(r => { const ok = q ? norm(r.dataset.cat).includes(q) || norm(S.sci[r.dataset.cat]).includes(q) : !r.classList.contains('vis');
    r.hidden = !ok;
    r.classList.remove('act');
    if (ok) n++; });
  const f = $('#lbslist .srow:not([hidden])'); if (f) f.classList.add('act');
  const none = $('#lbsnone'); none.hidden = n > 0;
  if (!n) { none.textContent = raw ? 'Ninguna coincide. ' : 'Todas tus especies están en la fila. Escribe para crear una nueva.';
    if (raw) { const b = document.createElement('button');
      b.textContent = `Crear «${raw}» (Enter)`;
      b.onclick = () => newSpFromSearch();
      none.appendChild(b); } } }
function newSpFromSearch() { const raw = $('#lbq').value.trim();
  if (!raw || !S.cur) return;
  $('#lbq').value = '';
  closePops();
  $('#lbq').blur();
  openNewSp(S.cur);
  $('#ns_name').value = raw; }
$('#lbq').oninput = filterLbq;
$('#lbq').onkeydown = e => { e.stopPropagation();
  const rows = [...$('#lbslist').querySelectorAll('.srow:not([hidden])')], i = rows.findIndex(r => r.classList.contains('act'));
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault();
    if (!rows.length) return;
    const nx = rows[(i + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length];
    rows.forEach(r => r.classList.remove('act'));
    nx.classList.add('act');
    nx.scrollIntoView({ block: 'nearest' }); }
  else if (e.key === 'Enter') { e.preventDefault();
    const r = rows[i] || rows[0];
    if (r) { $('#lbq').value = '';
      $('#lbq').blur();
      r.click(); } else newSpFromSearch(); }
  else if (e.key === 'Escape') { $('#lbq').value = ''; $('#lbq').blur(); closePops(); } };
$('#lbadd').onclick = () => { closePops(); openNewSp(S.cur); };
$('#lbmorebtn').addEventListener('click', () => { if (!$('#lbside').hidden) { filterLbq(); setTimeout(() => $('#lbq').focus(), 0); } });
new ResizeObserver(() => { if (!$('#lb').hidden) fitCats(); }).observe($('.lbstage')); // la ventana, la barra lateral o el panel Observación cambian el ancho
// Reproducir la ráfaga (tecla P): pasa sus fotos a unas 3 por segundo y vuelve a la primera
let burstPlay = null;
function burstSeq(it) { const g = groupOf(it); if (g.length > 1) return g;
  if (!goodTs(it)) return [it];
  const same = S.view.filter(x => srcOf(x) === srcOf(it) && goodTs(x) && !isVideo(x.name)).sort((a, b) => fixTs(a) - fixTs(b)); // sin agrupar ráfagas: fotos seguidas de la misma cámara (≤ 10 s)
  let i = same.indexOf(it), a = i, b = i;
  while (a > 0 && fixTs(same[a]) - fixTs(same[a - 1]) <= 10000) a--;
  while (b < same.length - 1 && fixTs(same[b + 1]) - fixTs(same[b]) <= 10000) b++;
  return same.slice(a, b + 1); }
function stopBurst() { if (!burstPlay) return;
  clearTimeout(burstPlay.t);
  const f = burstPlay.first;
  burstPlay = null;
  $('#lb').classList.remove('playing');
  if (S.cur !== f && !$('#lb').hidden) show(f); }
let burstPrep = false;
async function playBurst() {
  if (burstPlay) return stopBurst(); const it = S.cur; if (!it || burstPrep) return;
  if (groupOf(it).length < 2) { // sin agrupar ráfagas hace falta la fecha de las fotos vecinas de la misma cámara, que solo se lee al verlas: se leen ahora (±20 fotos)
    const same = S.view.filter(x => srcOf(x) === srcOf(it) && !isVideo(x.name)), i = same.indexOf(it), near = same.slice(Math.max(0, i - 20), i + 21).filter(x => !x.meta);
    if (near.length) { burstPrep = true;
      try { await Promise.all(near.map(x => loadMeta(x).catch(() => null))); } finally { burstPrep = false; } if (S.cur !== it || burstPlay || $('#lb').hidden) return; } }
  const seq = burstSeq(it);
  if (seq.length < 2) return toast('Esta foto no tiene fotos seguidas de la misma cámara para reproducir.', 3000);
  const ms = +ls('bt_bspeed', 330), loop = ls('bt_bloop', false);
  preload(seq.slice(0, 3));
  burstPlay = { first: it, i: 0, seq };
  $('#lb').classList.add('playing');
  toast(`Reproduciendo la ráfaga (${seq.length} fotos)${loop ? ' en bucle' : ''}… P o cualquier tecla para detener.`, 2500);
  const tick = () => { if (!burstPlay) return;
    const bp = burstPlay;
    if (bp.i >= bp.seq.length) { if (!loop) return stopBurst();
      bp.i = 0; } show(bp.seq[bp.i]);
    preload([bp.seq[bp.i + 1] || bp.seq[0], bp.seq[bp.i + 2]].filter(Boolean));
    bp.i++;
    bp.t = setTimeout(tick, ms); };
  tick();
}
function closeLb() { if (burstPlay) { clearTimeout(burstPlay.t); burstPlay = null; $('#lb').classList.remove('playing'); }
  const was = S.cur; $('#lb').hidden = true; S.cur = null; setViewer(false); endCompare(); setLupe(false, true); $('#bigv').pause();
  if (was && S.view.includes(was)) { setKf(was); } $('#gal').focus({ preventScroll: true });
  const old = [bigUrl, bigSUrl].filter(Boolean); bigUrl = null; bigSUrl = null;
  setTimeout(() => { if ($('#lb').hidden) { $('#big').removeAttribute('src');
      $('#bigv').removeAttribute('src'); } old.forEach(u => URL.revokeObjectURL(u)); }, MOTION ? 220 : 0); } // la foto se queda mientras el visor se desvanece
const step = d => { const i = S.view.indexOf(S.cur) + d; if (S.view[i]) show(S.view[i]); };
function stepPending(d) { // siguiente/anterior foto pendiente (sin especie); en modo revisor: siguiente clasificada sin verificar
  const ok = S.blind ? x => !x.bl : S.revMode ? x => x.cat && !x.ver : x => !x.cat;
  const i = S.view.indexOf(S.cur); for (let k = i + d; k >= 0 && k < S.view.length; k += d) if (ok(S.view[k])) return show(S.view[k]);
  toast(S.revMode ? 'No hay más fotos clasificadas sin verificar en esa dirección.' : d > 0 ? 'No hay más fotos pendientes hacia adelante.' : 'No hay fotos pendientes hacia atrás.', 2500);
}
$('#lbclose').onclick = e => { e.stopPropagation(); closeLb(); }; $('#prev').onclick = () => step(-1); $('#next').onclick = () => step(1);
// Barra de herramientas del visor: los mismos atajos, a la vista
$('#vtools').onclick = e => { const b = e.target.closest('button[data-vt]'); if (!b || !S.cur) return; const k = b.dataset.vt;
  if (k === 'C') { cmpUrl ? endCompare() : startCompare(); } else if (k === 'R') repeatPrev();
  else if (k === 'M') toggleRev();
  else if (k === 'L') setLupe(!lupeOn);
  else if (k === 'P') playBurst();
  else if (k === 'H') setFocus(true);
  b.blur(); };
// Solo foto: la barra con la especie y el avance aparece al mover el ratón
let fbT = null;
$('#lb').addEventListener('pointermove', () => { if (!focusOn) return;
  $('#lb').classList.add('mv');
  clearTimeout(fbT);
  fbT = setTimeout(() => $('#lb').classList.remove('mv'), 1500); });

/* ---------- Datos de la observación: individuos, sexo, edad, comportamiento y nota ---------- */
function obsOf(it, c) { it.obs = it.obs || {}; return it.obs[c] = it.obs[c] || {}; }
let obsTemp = null; // null = automático; true/false = lo que el usuario eligió para esta foto (botón Datos o tecla N)
const hasData = it => !!it.note || Object.values(it.obs || {}).some(o => o.sex || o.age || o.beh || o.id || o.fl || o.q);
$('#obsbtn').onclick = () => { const on = $('#obs').hidden;
  sv('bt_obs', on);
  obsTemp = on;
  if (S.cur) renderObs(S.cur); }; // el botón siempre abre o cierra
const SEXIC = { Macho: '<circle cx="10" cy="14" r="5"/><path d="M14 10l6-6M15 4h5v5"/>', Hembra: '<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>', Desconocido: '<path d="M9 9a3 3 0 1 1 4 2.8c-.6.3-1 .9-1 1.6V15"/><circle cx="12" cy="19" r=".6" fill="currentColor"/>' };
function renderObs(it) {
  const box = $('#obsf'), cnt = $('#cnt'), nb = $('#obsn'), cats = allCats(it);
  box.textContent = '';
  cnt.textContent = '';
  nb.textContent = '';
  const open = obsTemp ?? (ls('bt_obsalways', false) || null) ?? ls('bt_obs', null) ?? (S.items.some(hasData) || hasData(it) || indOn(it.cat)); // lo último que eligió el usuario manda; si nunca eligió: abierto si el proyecto ya usa datos de observación o si la especie se identifica por individuo
  $('#obs').hidden = !open; $('#obsbtn').classList.toggle('on', open); $('#obsbtn').setAttribute('aria-expanded', open);
  $('#obsbtn').title = 'Observación: sexo, edad, comportamiento, nota y datos de la foto' + (hasData(it) ? ' (esta foto tiene datos)' : '');
  $('#obsbtn').classList.toggle('has', hasData(it));
  const ic = [S.act, ...cats].find(indOn), io = ic && it.obs && it.obs[ic];
  $('#idbtn').hidden = !ic;
  $('#idbtn').onclick = () => openIdent(it, ic); // botón de huella: directo a Identificar individuo
  $('#idbtn').lastChild.textContent = io && io.id ? io.id : io && io.ns ? 'No se sabe' : 'Individuo';
  const mk = (tag, props, kids = []) => { const e = Object.assign(document.createElement(tag), props);
    kids.forEach(k => e.appendChild(k));
    return e; };
  const sec = (lbl, ...kids) => mk('div', { className: 'osec' }, [mk('p', { className: 'ok', textContent: lbl }), ...kids]);
  if (cats.length) {
    const o = obsOf(it, S.act || it.cat);
    const name = cats.length > 1 ? mk('span', { className: 'chips' }, cats.map(c => { const b = mk('button', { textContent: c, className: c === S.act ? 'on' : '', title: 'Elegir a qué especie se aplican los datos' });
      b.onclick = () => { S.act = c;
        renderObs(it); };
      return b; })) : mk('span', { className: 'oname', textContent: cats[0] });
    const minus = mk('button', { textContent: '−', title: 'Menos individuos (↓)' }), plus = mk('button', { textContent: '+', title: 'Más individuos (↑)' });
    minus.onclick = () => countStep(-1); plus.onclick = () => countStep(1);
    cnt.append(sec('Especie', name), sec('Individuos', mk('span', { className: 'ocount' }, [minus, mk('b', { textContent: o.n || '—' }), plus])));
    const opts = (list, key, cls, fill) => mk('div', { className: 'oopts ' + cls }, list.filter(Boolean).map(v => { const b = mk('button', { title: v, className: o[key] === v ? 'on' : '' });
      fill(b, v); // un clic elige; otro clic en el mismo lo quita
      b.onclick = () => { o[key] = o[key] === v ? '' : v; if (!o[key]) delete o[key]; saveReg(); renderObs(it); }; return b; }));
    box.appendChild(sec('Sexo', opts(SEX, 'sex', 'c3', (b, v) => { b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">${SEXIC[v]}</svg>`;
      b.setAttribute('aria-label', v); })));
    box.appendChild(sec('Edad', opts(AGE, 'age', 'c4', (b, v) => { b.textContent = v === 'Desconocido' ? 'No sé' : v; })));
    const vals = new Set(BEH);
    S.items.forEach(i => Object.values(i.obs || {}).forEach(x => x.beh && vals.add(x.beh))); // los comportamientos que ya escribiste también salen como botón
    const chips = mk('div', { className: 'ochips' }, [...vals].map(v => { const b = mk('button', { textContent: v, className: o.beh === v ? 'on' : '' });
      b.onclick = () => { o.beh = o.beh === v ? '' : v;
        if (!o.beh) delete o.beh;
        saveReg();
        renderObs(it); };
      return b; }));
    const add = mk('button', { textContent: '+ Otro', className: 'add', title: 'Escribir otro comportamiento' });
    add.onclick = () => { const inp = mk('input', { placeholder: 'escribe y Enter…', className: 'obeh' });
      add.replaceWith(inp);
      inp.focus();
      const done = ok => { const v = inp.value.trim(); if (ok && v) { o.beh = v; saveReg(); } renderObs(it); };
      inp.onkeydown = e => { if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault();
          e.stopPropagation();
          done(e.key === 'Enter'); } };
      inp.onblur = () => done(true); };
    chips.appendChild(add); box.appendChild(sec('Comportamiento', chips));
  }
  const note = mk('textarea', { id: 'note', value: it.note || '', placeholder: 'Escribe algo sobre esta foto…', rows: 2 });
  note.onchange = () => { it.note = note.value.trim();
    saveReg();
    refreshCards(); };
  note.onkeydown = e => { if ((e.key === 'Enter' && !e.shiftKey) || e.key === 'Escape') { e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Escape') note.value = it.note || '';
      note.blur(); } };
  nb.appendChild(sec('Nota (N)', note));
  if (it.rev) { const rw = mk('input', { value: it.revWhy || '', placeholder: 'p. ej. ¿ocelote o tigrillo?' });
    rw.onchange = () => { it.revWhy = rw.value.trim();
      saveReg(); }; // sale en el CSV
    rw.onkeydown = e => { if (e.key === 'Enter' || e.key === 'Escape') { e.stopPropagation();
        rw.blur(); } };
    nb.appendChild(sec('Motivo de la revisión', rw)); }
  $('#presetbtn').hidden = !cats.length; $('#presetbtn').onclick = () => savePreset(it);
}
function countStep(d) {
  const it = S.cur; if (!it) return; if (!it.cat) return toast('Primero asigna una especie.', 2000);
  const o = obsOf(it, S.act || it.cat), v = (o.n || 0) + d; o.n = v >= 1 ? Math.min(v, 999) : undefined; if (!o.n) delete o.n;
  saveReg(); renderObs(it);
}

/* ---------- Datos rápidos, repetir, revisar y verificar ---------- */
function renderPresets(it) {
  const box = $('#presets'); box.textContent = ''; box.hidden = !S.presets.length; if (!S.presets.length) return;
  const l = document.createElement('span'); l.textContent = 'Datos rápidos:'; box.appendChild(l);
  S.presets.forEach((p, i) => { const b = document.createElement('button');
    b.textContent = p.name;
    b.title = 'Aplicar a esta foto · clic derecho: eliminar';
    b.onclick = () => applyData(S.cur, p, 'Dato rápido');
    b.oncontextmenu = e => { e.preventDefault();
      if (confirm(`¿Eliminar el dato rápido "${p.name}"?`)) { S.presets.splice(i, 1);
        sv('bt_presets', S.presets);
        renderPresets(S.cur); } };
    box.appendChild(b); });
}
const cleanObs = o => { const r = {};
  for (const [c, v] of Object.entries(o || {})) { const x = {};
    for (const k of ['n', 'sex', 'age', 'beh']) if (v[k]) x[k] = v[k];
    if (Object.keys(x).length) r[c] = x; } return r; };
function savePreset(it) {
  if (!it || !it.cat) return; const o = (it.obs && it.obs[it.cat]) || {};
  const def = [allCats(it).join(' + '), o.n ? o.n + ' ind.' : '', o.sex, o.age, o.beh].filter(Boolean).join(' · ');
  const name = prompt('Nombre del dato rápido (se aplicará con un clic):', def); if (!name || !name.trim()) return;
  S.presets.push({ name: name.trim(), cat: it.cat, extras: (it.extras || []).map(x => x.cat), obs: cleanObs(it.obs) });
  sv('bt_presets', S.presets);
  renderPresets(it);
  toast(`Dato rápido "${name.trim()}" guardado; aparece debajo de los botones de especie.`, 4000);
}
// Aplica especie(s) y datos a la foto actual (dato rápido o repetir la foto anterior)
function applyData(it, d, label) {
  if (!it || !d || !d.cat) return; if (S.blind) return toast('En la revisión a ciegas no se usan datos rápidos ni «Repetir».', 3000);
  const valid = c => c === GH || S.cats.includes(c); if (!valid(d.cat)) return toast(`La especie "${d.cat}" ya no existe.`, 4000);
  return locked(async () => {
    const s = snap(it), idx = S.view.indexOf(it), nxt = S.view[idx + 1] || S.view[idx - 1];
    try { if (it.cat !== d.cat) await classifyOne(it, d.cat); await setExtras(it, (d.extras || []).filter(valid));
      for (const [c, v] of Object.entries(cleanObs(d.obs))) if (hasCat(it, c)) { const keep = Object.assign({}, it.obs && it.obs[c]);
        for (const k of ['n', 'sex', 'age', 'beh']) delete keep[k];
        it.obs[c] = Object.assign(keep, v); } } // conserva lo del individuo (código, lado, zonas, rosetas…)
    catch (e) { console.warn(e); return toast(`No se pudo aplicar: ${e.message}`, 8000); }
    pushHist([s]); saveReg(); S.rate.push([Date.now(), 1]); applyFilters([it]);
    if ($('#adv').checked && nxt && S.view.includes(nxt)) show(nxt); else if (S.view.includes(it)) show(it); else closeLb();
    const o = cleanObs(d.obs)[d.cat] || {}, det = [o.n ? o.n + ' ind.' : '', o.sex, o.age, o.beh].filter(Boolean).join(', ');
    toast(`${label}: ${allCats(it).join(' + ')}${det ? ` (${det})` : ''} aplicado a ${it.name}.`, 3500, true);
  });
}
function repeatPrev() {
  const it = S.cur; if (!it) return; const i = S.view.indexOf(it); let p = null;
  for (let k = i - 1; k >= 0; k--) if (S.view[k].cat) { p = S.view[k]; break; }
  if (!p) return toast('No hay una foto clasificada antes de esta para copiar sus datos.', 3000);
  applyData(it, { cat: p.cat, extras: (p.extras || []).map(x => x.cat), obs: p.obs }, 'Repetido de ' + p.name);
}
function toggleRev() {
  const it = S.cur; if (!it) return; it.rev = !it.rev; if (!it.rev) it.revWhy = ''; saveReg(); refreshCards(); renderChips(); show(it);
  toast(it.rev ? 'Marcada para revisar. Escribe el motivo en Observación; todas las marcadas están en la pestaña Marcadas de la galería.' : 'Marca de revisión quitada.', 3500);
}
function rejectCur() { // modo revisor: la clasificación no convence; se marca para revisar con el motivo y se pasa a la siguiente
  const it = S.cur; if (!it || !it.cat) return toast('Solo se rechazan fotos ya clasificadas.', 2500);
  const why = prompt(`¿Por qué no es "${allCats(it).join(' + ')}"? (queda marcada para revisar con este motivo)`, '');
  if (why === null) return;
  const who = $('#reviewer').value.trim();
  it.rev = true;
  it.revWhy = `Rechazada${who ? ' por ' + who : ''}: ${why.trim() || 'sin motivo'}`;
  it.ver = '';
  it.verBy = '';
  saveReg(); refreshCards(); renderChips(); renderSide(); toast('Rechazada y marcada para revisar.', 2500); stepPending(1);
}
$('#burstbtn').onclick = () => { closePops();
  playBurst(); };
$('#lbburst').onclick = () => playBurst();
$('#repbtn').onclick = () => { closePops();
  repeatPrev(); };
$('#reviewer').value = ls('bt_rev', ''); $('#reviewer').oninput = e => sv('bt_rev', e.target.value.trim());
function setRevMode(on) { S.revMode = on;
  $('#revmode .sw').classList.toggle('on', on);
  $('#revmode').setAttribute('aria-checked', on);
  document.body.classList.toggle('revmode', on);
  toast(on ? 'Modo revisor: Espacio va a la siguiente foto clasificada sin verificar; Enter la verifica y Retroceso la rechaza.' : 'Modo revisor desactivado.', 5000);
  renderSide();
  if (S.cur) show(S.cur); }
$('#revmode').onclick = () => { closePops(); setRevMode(!S.revMode); };
function verifyCur() {
  const it = S.cur; if (!it) return; if (!it.cat) return toast('Solo se verifican fotos ya clasificadas.', 2500);
  if (it.ver) { it.ver = '';
    it.verBy = '';
    Object.values(it.obs || {}).forEach(o => delete o.iv);
    saveReg();
    refreshCards();
    show(it);
    return toast('Verificación quitada.', 2500); }
  let who = $('#reviewer').value.trim();
  if (!who) { who = (prompt('¿Quién revisa? (se guarda en el registro y en el CSV)') || '').trim();
    if (who) { $('#reviewer').value = who;
      sv('bt_rev', who); } }
  it.ver = ymd(Date.now());
  it.verBy = who;
  for (const c of allCats(it)) { const o = it.obs && it.obs[c];
    if (o && o.id) { o.iv = who || 'sí';
      delete o.dud; } } saveReg();
  refreshCards();
  renderSide();
  toast(`Verificada${who ? ' por ' + who : ''}.`, 2000);
  stepPending(1);
}
// Lupa: amplía la zona bajo el cursor sin hacer zoom a toda la foto
let lupeOn = false;
function setLupe(on, quiet) { lupeOn = on && !(S.cur && isVideo(S.cur.name));
  $('#lupechk').checked = lupeOn;
  $('#lupe').hidden = true;
  wrap.classList.toggle('lupe', lupeOn);
  if (!quiet) toast(lupeOn ? 'Lupa activada: pasa el ratón sobre la foto (L para quitarla). Su tamaño se cambia en el menú Imagen.' : 'Lupa desactivada.', 2500); }
$('#lupechk').onchange = e => { setLupe(e.target.checked); e.target.blur(); };
let lupeR = +ls('bt_lupesz', 110); $('#lupesz').value = lupeR; document.documentElement.style.setProperty('--lz', lupeR * 2 + 'px');
$('#lupesz').oninput = e => { lupeR = +e.target.value;
  sv('bt_lupesz', lupeR);
  document.documentElement.style.setProperty('--lz', lupeR * 2 + 'px'); };
document.querySelector('.imgwrap').addEventListener('pointermove', e => {
  const L = $('#lupe'), im = $('#big'); if (!lupeOn || im.hidden || !im.getAttribute('src')) { L.hidden = true; return; }
  const r = im.getBoundingClientRect(), w = wrap.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, Z = 3, R = lupeR;
  if (x < 0 || y < 0 || x > r.width || y > r.height) { L.hidden = true; return; }
  L.hidden = false; L.style.left = (e.clientX - w.left - R) + 'px'; L.style.top = (e.clientY - w.top - R) + 'px';
  useFull();
  L.style.backgroundImage = `url("${cmpUrl ? im.src : bigUrl || im.src}")`;
  L.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
  L.style.backgroundPosition = `${-(x * Z - R)}px ${-(y * Z - R)}px`;
  L.style.filter = im.style.filter;
});
document.querySelector('.imgwrap').addEventListener('pointerleave', () => { $('#lupe').hidden = true; });
// Tiempo estimado según el ritmo de esta sesión
function eta(pend) {
  const now = Date.now(), r = S.rate.filter(x => now - x[0] < 20 * 60e3); if (!pend || r.length < 3) return '';
  const photos = r.slice(1).reduce((a, x) => a + x[1], 0), secs = (r[r.length - 1][0] - r[0][0]) / 1000 / photos;
  if (!isFinite(secs) || secs <= 0) return '';
  const min = Math.round(pend * secs / 60);
  return ` · ≈ ${min < 1 ? 'menos de 1 min' : min > 90 ? (min / 60).toFixed(1) + ' h' : min + ' min'} restantes a tu ritmo`;
}

/* ---------- Fotos probablemente vacías (sin IA): se comparan con el fondo típico de su cámara ---------- */
// Para cada cámara (y por separado día a color / noche infrarroja) se calcula el "fondo" como la mediana de sus fotos
// en baja resolución. Una foto casi igual a ese fondo probablemente no tiene animal. Es solo una sugerencia: tú confirmas.
const EMPTY_FRAC = 0.008; // fracción mínima de la imagen que debe cambiar para considerar que hay algo
async function smallGray(it) {
  if (it.sg) return it.sg;
  const W = 48, H = 36, bmp = await createImageBitmap(await it.h.getFile(), { resizeWidth: W, resizeHeight: H, resizeQuality: 'medium' });
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(bmp, 0, 0); bmp.close();
  const d = x.getImageData(0, 0, W, H).data, g = new Float32Array(W * H); let col = 0;
  for (let i = 0; i < W * H; i++) { const r = d[i * 4], gg = d[i * 4 + 1], b = d[i * 4 + 2];
    g[i] = 0.299 * r + 0.587 * gg + 0.114 * b;
    col += Math.abs(r - gg) + Math.abs(gg - b); }
  let m = 0;
  for (const v of g) m += v;
  m /= g.length;
  let sd = 0;
  for (const v of g) sd += (v - m) ** 2;
  sd = Math.sqrt(sd / g.length) || 1;
  for (let i = 0; i < g.length; i++) g[i] = (g[i] - m) / sd; // normalizada: no importan los cambios de brillo
  return it.sg = { g, ir: col / (W * H) < 8 };
}
async function findEmpty() {
  const list = S.items.filter(i => !isVideo(i.name)); let n = 0; const groups = new Map();
  let next = 0; const one = async () => { while (next < list.length) { const it = list[next++]; // 4 a la vez
    try { const sg = await smallGray(it), k = srcOf(it) + (sg.ir ? '|noche' : '|día');
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(it); } catch (e) {}
    if (++n % 25 === 0) toast(`Buscando fotos probablemente vacías… ${n}/${list.length}`, 0); } };
  await Promise.all([one(), one(), one(), one()]);
  S.empty = new Set(); let used = 0, few = 0;
  for (const g of groups.values()) {
    if (g.length < 5) { few += g.length;
      continue; } used += g.length;
    const L = g[0].sg.g.length, bg = new Float32Array(L), tmp = new Float32Array(g.length);
    for (let p = 0; p < L; p++) { for (let i = 0; i < g.length; i++) tmp[i] = g[i].sg.g[p];
      const srt = Array.from(tmp).sort((a, b) => a - b);
      bg[p] = srt[srt.length >> 1]; }
    for (const it of g) { let ch = 0;
      const v = it.sg.g;
      for (let p = 0; p < L; p++) if (Math.abs(v[p] - bg[p]) > 0.9) ch++;
      it.chg = ch / L;
      if (it.chg < EMPTY_FRAC) S.empty.add(it); }
  }
  for (const it of list) delete it.sg; // 1.4.37: ~7 KB por foto; con decenas de miles llenaba la memoria
  $('#toast').hidden = true;
  const pend = [...S.empty].filter(i => !i.cat).length;
  toastAct(`${pend} foto(s) pendiente(s) probablemente vacía(s) entre ${used} analizadas.${few ? ` ${few} foto(s) no se analizaron: su cámara tiene menos de 5 fotos (de día o de noche).` : ''} Revísalas antes de mandarlas a ${GH}.`, pend ? 'Revisarlas una por una' : '', () => {
    S.f.st = 'empty';
    $('#st').value = 'all';
    updFilt();
    applyFilters();
    const f = S.view.find(i => !i.cat);
    if (f) { show(f);
      toast(`Pulsa F si está vacía (${GH}) o Espacio para pasar a la siguiente.`, 5000); } }, 12000);
}

/* ---------- Comparar con la foto anterior de la misma cámara (mantener C) ---------- */
let cmpUrl = null, cmpWant = false;
async function startCompare() {
  const it = S.cur; if (!it || cmpUrl) return; cmpWant = true;
  const same = S.items.filter(x => srcOf(x) === srcOf(it)).sort((a, b) => a.origName.localeCompare(b.origName, undefined, { numeric: true }));
  const prev = same[same.indexOf(it) - 1]; if (!prev) return toast('No hay una foto anterior de esta cámara.', 2000);
  try { const f = await prev.h.getFile();
    if (!cmpWant || S.cur !== it) return;
    cmpUrl = URL.createObjectURL(f);
    $('#big').src = cmpUrl;
    const m = $('#cmpmsg');
    m.textContent = 'Anterior: ' + prev.origName;
    m.hidden = false; } catch (e) { cmpUrl = null; } // 1.4.37: si se soltó C antes de cargar, no se queda pegada
}
function endCompare() { cmpWant = false;
  if (!cmpUrl) return;
  URL.revokeObjectURL(cmpUrl);
  cmpUrl = null;
  $('#cmpmsg').hidden = true;
  if (bigUrl) { $('#big').src = bigSUrl || bigUrl;
    if (V.z > 1 || lupeOn) useFull(); } }

/* ---------- Teclado ---------- */
// 1.4.27: con el video enfocado (tras tocar sus controles), las flechas lo adelantaban en vez de pasar a la siguiente foto
window.addEventListener('keydown', e => { const v = $('#bigv');
  if (document.activeElement !== v || $('#lb').hidden || !/^Arrow(Left|Right)$/.test(e.key) || e.ctrlKey || e.metaKey || e.altKey) return;
  e.preventDefault();
  e.stopPropagation();
  v.blur();
  step(e.key === 'ArrowRight' ? 1 : -1); }, true);
document.addEventListener('keydown', e => {
  if (!$('#tour').hidden) { if (e.key === 'Escape') endTour();
    else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault();
      tourGo(1); } else if (e.key === 'ArrowLeft') tourGo(-1);
    return; }
  if (e.key === 'Escape' && (closeMenu() || closePops() || closeOver())) { if (document.activeElement && document.activeElement.closest && document.activeElement.closest('.popbox')) document.activeElement.blur();
    return; }
  const typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName), ctl = (e.ctrlKey || e.metaKey) && !e.altKey, anyOver = [...document.querySelectorAll('.over')].some(o => !o.hidden), lk = e.key.toLowerCase();
  if (ctl && !typing && (lk === 'z' || lk === 'y')) { e.preventDefault();
    if (!e.repeat) locked(lk === 'y' || e.shiftKey ? redo : undo);
    return; }
  if (ctl && !typing && lk === 'a' && $('#lb').hidden && !anyOver && S.view.length) { e.preventDefault(); selectAll(); return; }
  if (typing || e.ctrlKey || e.metaKey || e.altKey) return; // Cmd+F, Ctrl+1, etc. son del navegador: nunca clasifican
  if (e.key === '?') { e.preventDefault(); renderKeys(true); openOver('#help'); return; }
  if (anyOver) return;
  if ($('#lb').hidden) return galleryKey(e);
  if (burstPlay) { e.preventDefault();
    if (e.key.toUpperCase() === 'P' || e.key === 'Escape') { stopBurst();
      return; } stopBurst();
    return; } // cualquier tecla detiene la ráfaga
  if (e.key === '/') { e.preventDefault();
    if ($('#lbside').hidden) $('#lbmorebtn').click();
    else $('#lbq').focus();
    return; } // buscar o crear especie
  const k = e.key.length === 1 ? e.key.toUpperCase() : e.key, dg = /^(Digit|Numpad)([1-9])$/.exec(e.code);
  if (e.key === ' ' && !$('#bigv').hidden) { e.preventDefault();
    if (e.repeat) return;
    const v = $('#bigv');
    if (v.paused) v.play().catch(() => {});
    else v.pause();
    return; } // 1.4.30: espacio pausa o reproduce el video
  if ((e.key === ',' || e.key === '.') && !$('#bigv').hidden) { e.preventDefault();
    const v = $('#bigv');
    v.pause();
    v.currentTime = Math.max(0, v.currentTime + (e.key === '.' ? 1 : -1) / 30);
    return; } // video: cuadro a cuadro
  if (e.key === 'Escape') { if (focusOn) setFocus(false); else closeLb(); }
  else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
  else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); countStep(e.key === 'ArrowUp' ? 1 : -1); }
  else if (e.key === '+' || e.key === '=') zoomTo(V.z * 1.3, 0, 0);
  else if (e.key === '-') zoomTo(V.z / 1.3, 0, 0);
  else if (e.key === '0' && !e.shiftKey) zoomTo(1, 0, 0);
  else if (e.repeat) { if (e.key === ' ') e.preventDefault(); return; } // mantener una tecla no repite acciones
  else if (e.key === ' ') { e.preventDefault(); stepPending(e.shiftKey ? -1 : 1); }
  else if (performance.now() - (S.shownAt || 0) < 120) return; // recién cambió la foto: no clasificar algo que aún no se ve
  else if (e.key === 'Enter' && S.revMode) { e.preventDefault(); verifyCur(); }
  else if (e.key === 'Backspace' && S.revMode) { e.preventDefault(); rejectCur(); }
  else if (k === 'M') toggleRev();
  else if (k === 'R') repeatPrev();
  else if (k === 'L') setLupe(!lupeOn);
  else if (k === 'H') setFocus(!focusOn);
  else if (k === 'U') unclassifyCur();
  else if (k === 'N') { e.preventDefault();
    if ($('#obs').hidden) { obsTemp = true;
      renderObs(S.cur); } const n = $('#note');
    if (n) n.focus(); }
  else if (k === 'C') startCompare();
  else if (k === 'P') playBurst();
  else { const c = dg ? S.cats[dg[2] - 1] : (/^[A-Z]$/.test(k) ? catByKey(k) : null); if (!c) return;
    if (e.shiftKey) toggleExtraCur(c); else classifyCur(c); }
});
function galleryKey(e) { // teclas en la galería (con el visor cerrado)
  if (!S.items.length) return; const btn = document.activeElement && document.activeElement.tagName === 'BUTTON';
  if (/^Arrow/.test(e.key)) { if (!S.view.length || (btn && !document.activeElement.closest('#grid'))) return;
    e.preventDefault();
    gridMove(e.key);
    return; }
  if (e.key === 'Enter') { if (btn) return; if (S.kf && S.view.includes(S.kf)) { e.preventDefault(); show(S.kf); } return; }
  if (e.key === 'Escape') { if (S.multi.size) { S.multi.clear(); refreshCards(); } return; }
  if (e.repeat || e.key === ' ') return;
  const items = S.multi.size ? [...S.multi] : S.kf && S.view.includes(S.kf) ? groupOf(S.kf) : null; if (!items) return;
  const k = e.key.length === 1 ? e.key.toUpperCase() : e.key, dg = /^(Digit|Numpad)([1-9])$/.exec(e.code), whole = !S.multi.size;
  const heads = S.view.filter(i => groupOf(i)[0] === i), nx = S.kf ? heads[heads.indexOf(groupOf(S.kf)[0]) + 1] : null;
  const ans = i => S.blind ? i.bl : i.cat; // 1.4.37: en una ráfaga, igual que el visor: no se tocan las fotos que ya tienen otra especie
  if (k === 'U') { e.preventDefault(); return locked(() => unclassify(whole ? items.filter(i => ans(i) === ans(S.kf)) : items, whole)); }
  if (k === 'M') { e.preventDefault();
    const all = items.every(i => i.rev);
    items.forEach(i => { i.rev = !all;
      if (all) i.revWhy = ''; });
    saveReg();
    refreshCards();
    renderChips();
    return toast(all ? 'Marca de revisión quitada.' : `${items.length} foto(s) marcada(s) para revisar.`, 2000); }
  if (e.shiftKey) return;
  const c = dg ? S.cats[dg[2] - 1] : (/^[A-Z]$/.test(k) ? catByKey(k) : null); if (!c) return; e.preventDefault();
  locked(async () => { await classify(whole ? items.filter(i => i === S.kf || !ans(i)) : items, c, whole);
    if (whole && $('#adv').checked && nx && S.view.includes(nx)) setKf(nx);
    else if (S.kf && !S.view.includes(S.kf) && nx && S.view.includes(nx)) setKf(nx); });
}
function selectAll() { S.view.forEach(i => S.multi.add(i));
  refreshCards();
  toast(`${S.multi.size} fotos seleccionadas. Pulsa la tecla de una especie o usa la barra de abajo. Esc cancela.`, 3500); }
$('#selall').onclick = () => { closePops(); selectAll(); };
document.addEventListener('keyup', e => { if (e.key.toLowerCase() === 'c') endCompare(); });
addEventListener('blur', endCompare);

/* ---------- Modo solo foto (oculta todo salvo la imagen) ---------- */
let focusOn = ls('bt_focus', false);
function setFocus(on) { focusOn = on;
  $('#lb').classList.toggle('focus', on);
  sv('bt_focus', on);
  setTimeout(() => { applyV();
    if (on && !$('#lb').hidden) useFull(); }, 0); } // a pantalla completa se usa la foto con toda su resolución
$('#focus').onclick = () => { closePops(); setFocus(true); }; $('#unfocus').onclick = () => setFocus(false);

/* ---------- Zoom, brillo y contraste del visor ---------- */
const V = { z: 1, x: 0, y: 0, b: 1, c: 1 };
function applyV() {
  const im = $('#big').hidden ? $('#bigv') : $('#big'), mx = Math.max(0, (V.z - 1) * im.clientWidth / 2), my = Math.max(0, (V.z - 1) * im.clientHeight / 2);
  V.x = Math.max(-mx, Math.min(mx, V.x)); V.y = Math.max(-my, Math.min(my, V.y));
  im.style.transform = `translate(${V.x}px,${V.y}px) scale(${V.z})`;
  im.style.filter = V.b == 1 && V.c == 1 ? '' : `brightness(${V.b}) contrast(${V.c})`;
  im.style.cursor = V.z > 1 ? 'grab' : 'default';
  if (V.z > 1) useFull();
}
function zoomTo(z, cx, cy) { z = Math.max(1, Math.min(8, z));
  const k = z / V.z;
  V.x = cx - (cx - V.x) * k;
  V.y = cy - (cy - V.y) * k;
  V.z = z;
  if (z === 1) V.x = V.y = 0;
  applyV(); }
const wrap = document.querySelector('.imgwrap'), big = $('#big'); let drag = null;
const rel = e => { const r = wrap.getBoundingClientRect();
  return [e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)]; };
wrap.addEventListener('wheel', e => { e.preventDefault();
  const [cx, cy] = rel(e);
  zoomTo(V.z * (e.deltaY < 0 ? 1.2 : 1 / 1.2), cx, cy); }, { passive: false });
big.ondragstart = e => e.preventDefault();
// 1.4.28: la barra del video solo sale al tocarlo (tapaba al animal y los datos de la cámara); otro toque fuera de la barra la esconde
$('#bigv').onclick = e => { const v = e.currentTarget;
  if (!v.controls) { e.preventDefault();
    v.controls = true; } else if (e.offsetY < v.clientHeight - 60) { e.preventDefault();
    v.controls = false; } else return;
  if (v.paused && v.readyState >= 2) v.currentTime = v.currentTime; }; // 1.4.31: al poner o quitar la barra, Chrome a veces deja el video pausado en negro: se vuelve a pintar el cuadro
big.onpointerdown = e => { if (V.z <= 1 || e.button !== 0) return;
  e.preventDefault();
  big.setPointerCapture(e.pointerId);
  drag = { x: e.clientX - V.x, y: e.clientY - V.y };
  big.style.cursor = 'grabbing'; };
big.onpointermove = e => { if (drag && !(e.buttons & 1)) { drag = null;
    applyV(); } if (drag) { // 1.4.36: sin botón apretado no arrastra (con clic derecho o Ctrl+clic el arrastre se quedaba pegado al cursor)
   V.x = e.clientX - drag.x; V.y = e.clientY - drag.y; applyV(); } };
big.onpointerup = big.onpointercancel = () => { drag = null; applyV(); };
big.ondblclick = e => { if (V.z > 1) zoomTo(1, 0, 0); else { const [cx, cy] = rel(e); zoomTo(3, cx, cy); } };
$('#zin').onclick = () => zoomTo(V.z * 1.3, 0, 0); $('#zout').onclick = () => zoomTo(V.z / 1.3, 0, 0);
// 1.4.60: el control de brillo va de -1 a 1 (normal al centro) y el brillo real es 3^valor: de 1/3 a 3
function briPos(b) { return Math.log(b) / Math.log(3); }
$('#bri').oninput = e => { V.b = +(3 ** e.target.value).toFixed(2); applyV(); }; $('#con').oninput = e => { V.c = +e.target.value; applyV(); };
$('#bri').onchange = $('#con').onchange = e => { e.target.blur(); keepV(); };
$('#vreset').onclick = () => { V.b = V.c = 1; $('#bri').value = 0; $('#con').value = 1; zoomTo(1, 0, 0); keepV(); };
// Recordar brillo y contraste por estación (las fotos infrarrojas de una cámara suelen necesitar el mismo ajuste)
function keepV() { if (!S.cur || !($('#vkeep').checked || ls('bt_vkeepall', false))) return;
  S.vkeep[station(S.cur)] = [V.b, V.c];
  sv('bt_vkeep', S.vkeep); }
$('#vkeep').onchange = e => { if (!S.cur) return;
  const st = station(S.cur);
  if (e.target.checked) S.vkeep[st] = [V.b, V.c];
  else delete S.vkeep[st];
  sv('bt_vkeep', S.vkeep);
  toast(e.target.checked ? `El brillo y el contraste se aplicarán a todas las fotos de «${st}».` : `«${st}» ya no recuerda el brillo.`, 3500); };
// Ajuste automático: lleva el brillo medio de la foto a un valor cómodo y estira el contraste si la foto es plana
$('#vauto').onclick = () => { const im = $('#big'); if (im.hidden || !im.naturalWidth) return;
  try { const c = document.createElement('canvas'), W = 96, H = Math.max(1, Math.round(96 * im.naturalHeight / im.naturalWidth));
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');
    x.drawImage(im, 0, 0, W, H);
    const d = x.getImageData(0, 0, W, H).data;
    let s = 0, s2 = 0;
    const n = W * H;
    for (let i = 0; i < d.length; i += 4) { const l = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      s += l;
      s2 += l * l; }
    const m = s / n, sd = Math.sqrt(Math.max(0, s2 / n - m * m));
    V.b = +Math.max(0.5, Math.min(3, 0.45 / Math.max(0.05, m))).toFixed(2);
    V.c = +Math.max(1, Math.min(1.8, 0.2 / Math.max(0.05, sd))).toFixed(2);
    if (V.c < 1) V.c = 1;
    $('#bri').value = briPos(V.b);
    $('#con').value = V.c;
    applyV();
    keepV();
    toast(`Ajuste automático: brillo ${V.b}, contraste ${V.c}.`, 2000); } catch (e) { toast('No se pudo calcular el ajuste de esta foto.', 2500); } };
big.addEventListener('load', applyV);

/* ---------- Corregir la hora de la cámara (se escribe la hora real de una foto) ---------- */
$('#fixtime').onclick = async () => { closePops();
  const it = S.cur; if (!it) return; const m = await loadMeta(it), st = camOf(it);
  if (!m.date) return toast('Esta foto no tiene fecha EXIF; elige una foto de la misma cámara que sí la tenga.', 6000);
  const cur = fixTs(it), v = prompt(`Estación "${st}".\nHora en la foto (EXIF): ${m.date} ${m.time}\n\nEscribe la hora REAL en que se tomó esta foto (AAAA-MM-DD HH:MM:SS).\nDéjalo vacío para quitar la corrección.`, `${ymd(cur)} ${hms(cur)}`);
  if (v === null) return;
  if (!v.trim()) { delete S.offsets[st]; saveReg(); applyFilters(); show(it); return toast(`Corrección de hora quitada en "${st}".`); }
  const mm = v.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (!mm) return toast('Formato no válido. Ejemplo: 2026-03-10 06:15:00', 6000);
  const real = new Date(+mm[1], mm[2] - 1, +mm[3], +mm[4], +mm[5], +(mm[6] || 0)).getTime(), off = Math.round((real - capTs(it)) / 1000);
  const n = S.items.filter(i => camOf(i) === st).length;
  const ex = S.items.find(i => camOf(i) === st && i !== it && !isNaN(capTs(i))), f2 = t => `${ymd(t)} ${hms(t)}`;
  if (!confirm(`La cámara de "${st}" va ${fmtOff(off) || '+00:00:00'} respecto a la hora real.\n\nEjemplos:\n· ${it.origName || it.name}: ${f2(capTs(it))} → ${f2(real)}${ex ? `\n· ${ex.origName || ex.name}: ${f2(capTs(ex))} → ${f2(capTs(ex) + off * 1000)}` : ''}\n\nSe aplicará a sus ${n} fotos en el CSV y el resumen (las fotos no se modifican). ¿Continuar?`)) return;
  if (off) S.offsets[st] = off;
  else delete S.offsets[st];
  saveReg();
  applyFilters();
  show(it);
  toast(`Hora corregida en "${st}": ${fmtOff(off) || 'sin desfase'}.`, 5000);
};

/* ---------- Clasificar y mover físicamente ---------- */
function classifyCur(cat) { const cur = S.cur;
  if (!cur) return;
  const g = groupOf(cur);
  return locked(() => classify(g.length > 1 ? g.filter(i => i === cur || !(S.blind ? i.bl : i.cat)) : [cur], cat, g.length > 1)); }
function unclassifyCur() { const cur = S.cur;
  if (S.blind) return cur && cur.bl ? locked(() => unclassify([cur])) : undefined;
  if (!cur || !cur.cat) return;
  const g = groupOf(cur).filter(i => i.cat === cur.cat);
  return locked(() => unclassify(g, g.length > 1)); }
async function subdir(dir, names) { for (const n of names) dir = await dir.getDirectoryHandle(n, { create: true }); return dir; }
async function exists(dir, n) { try { await dir.getFileHandle(n);
    return true; } catch (e) { if (e.name === 'NotFoundError' || e.name === 'TypeMismatchError') return e.name === 'TypeMismatchError';
    throw e; } }
async function uniqueName(dir, n) {
  if (!(await exists(dir, n))) return n;
  const p = n.lastIndexOf('.'), base = p > 0 ? n.slice(0, p) : n, ext = p > 0 ? n.slice(p) : '';
  for (let k = 1; k < 10000; k++) { const c = `${base}_${k}${ext}`; if (!(await exists(dir, c))) return c; }
  throw new Error('No se encontró un nombre libre');
}
const PROTECTED = 'el archivo está protegido (solo lectura, bloqueado o tarjeta protegida); no se movió';
// Mueve el archivo de `it` (foto o copia) a destDir con el nombre baseName (o baseName_1…). Nunca sobrescribe, duplica ni pierde.
async function relocate(it, destDir, destParts, baseName) {
  const srcDir = it.dir, srcName = it.name, h = it.h; // copia local: otra operación no puede cambiarlos a mitad
  const f0 = await h.getFile(), size = f0.size;
  if (!it.origMod && !it.cat) it.origMod = f0.lastModified;
  const name = await uniqueName(destDir, baseName); // move() sobrescribe si el nombre existe: por eso se busca uno libre antes
  let moveErr = null;
  if (typeof h.move === 'function') {
    try { await h.move(destDir, name); } catch (e) { moveErr = e; }
    const [src, dst] = await Promise.all([exists(srcDir, srcName), exists(destDir, name)]);
    if (src) it.h = await srcDir.getFileHandle(srcName); // tras un move() fallido el identificador puede quedar apuntando al destino
    if (src && dst) { // el navegador copió pero no pudo borrar el original
      if (moveErr || (await (await destDir.getFileHandle(name)).getFile()).size === size) { try { await destDir.removeEntry(name); } catch (e) {} }
      throw new Error(PROTECTED);
    }
    if (dst) { const nh = await destDir.getFileHandle(name), chk = await nh.getFile();
      if (chk.size !== size) throw new Error(`la foto movida no coincide en tamaño; revisa ${destParts.join('/')}/${name}`);
      Object.assign(it, { h: nh, dir: destDir, name, parts: destParts, mod: chk.lastModified }); return; }
    if (!src) throw new Error('no se encontró la foto en su carpeta (¿se movió o borró fuera de BioTrampa?)');
    if (moveErr) console.info('move() no disponible, se copia:', moveErr.name);
  }
  // Alternativa (navegadores sin move): copiar, verificar y borrar el original; si algo falla, se deshace la copia
  const nh = await destDir.getFileHandle(name, { create: true });
  try { const w = await nh.createWritable();
    await w.write(f0);
    await w.close();
    if ((await nh.getFile()).size !== size) throw new Error('la copia no coincide con el original; el original no se tocó'); }
  catch (e) { try { await destDir.removeEntry(name); } catch (x) {} throw e; }
  try { await srcDir.removeEntry(srcName); } catch (e) { try { await destDir.removeEntry(name); } catch (x) {} throw new Error(PROTECTED); }
  Object.assign(it, { h: nh, dir: destDir, name, parts: destParts, mod: (await nh.getFile()).lastModified });
}
const subCache = new WeakMap(); // carpeta de la estación → { 'Clasificadas/Coyote': carpeta }: evita pedirle al disco la misma carpeta en cada foto
async function moveItem(it, cat) { const ps = clsPath(it, catDir(cat)), key = ps.join('/');
  let m = subCache.get(it.src.h);
  if (!m) subCache.set(it.src.h, m = new Map()); // Clasificadas/ dentro de la carpeta de SU estación
  for (let intento = 0; ; intento++) {
    try { let d = m.get(key);
      if (!d) m.set(key, d = await subdir(it.src.h, ps));
      return await relocate(it, d, ps, it.name); }
    catch (e) { m.delete(key);
      if (intento || (e.name !== 'NotFoundError' && e.name !== 'InvalidStateError')) throw e; } // la carpeta cambió fuera de BioTrampa: se vuelve a pedir una vez
  } }
/* 1.4.14: las fotos con individuo van a una subcarpeta: Clasificadas/<Especie>/<Individuo>/ (p. ej. Clasificadas/Jaguar/JAG-001/).
   Al quitar el individuo vuelven a Clasificadas/<Especie>/. La subcarpeta vacía se borra (solo si de verdad está vacía). */
const indOf = it => { const o = it.cat && it.cat !== GH && it.obs && it.obs[it.cat]; return o && o.id ? folder(o.id) : ''; };
async function dropEmptyInd(src, ps) { if (ps.indexOf(ROOT) < 0 || ps.length !== ps.indexOf(ROOT) + 3) return; // solo …/Clasificadas/<Especie>/<Individuo>
  try { let d = src.h;
    for (const n of ps.slice(0, -1)) d = await d.getDirectoryHandle(n);
    await d.removeEntry(ps[ps.length - 1]); } catch (e) {} } // sin «recursive»: si tiene algo dentro, no se borra
async function indFolder(it) {
  if (!it.cat || it.tagOnly || noMove() || !inCls(it)) return;
  const want = clsPath(it, catDir(it.cat), ...(indOf(it) ? [indOf(it)] : [])), old = it.parts; if (old.join('/') === want.join('/')) return;
  await relocate(it, await subdir(it.src.h, want), want, it.name); await dropEmptyInd(it.src, old);
}
async function indFolders(items) { // tras asignar, quitar o unir individuos
  const bad = []; for (const it of new Set(items)) { try { await indFolder(it); } catch (e) { bad.push(`${it.name}: ${e.message}`); } }
  saveReg(); if (bad.length) toast(`No se pudo mover a la carpeta del individuo: ${bad[0]}`, 8000); return !bad.length;
}
async function moveBack(it) { // devuelve la foto a su carpeta y nombre originales (o a la principal si no se conocen); nunca se borra una foto
  const parts = it.origParts || [], name = it.origName || it.name; let last;
  for (const ps of parts.length ? [parts, []] : [[]]) {
    try { await relocate(it, await subdir(it.src.h, ps), ps, name); return; }
    catch (e) { last = e; if (e.message === PROTECTED) break; }
  }
  throw last;
}
/* Especies adicionales (desde la 1.0): la foto se queda en la carpeta de su especie principal y la otra especie solo se ANOTA
   en el registro y en el CSV. No se crean copias. Las copias hechas por versiones anteriores se siguen reconociendo y,
   al quitar esa especie, se borra solo la copia (nunca la foto principal). */
async function addCopy(it, cat) { if (!hasCat(it, cat)) it.extras.push({ cat }); }
async function dropCopy(it, x) { // copia de una versión anterior: se borra SOLO si la foto principal sigue existiendo con el mismo tamaño
  if (x.h) { const main = await it.h.getFile(), cp = await x.h.getFile().catch(() => null);
    if (cp) { if (cp.size !== main.size) throw new Error(`la copia en ${x.parts.join('/')} no coincide con la foto; no se borró`);
      await x.dir.removeEntry(x.name); } }
  it.extras = it.extras.filter(y => y !== x);
}
async function setExtras(it, cats) {
  for (const x of [...(it.extras || [])]) if (!cats.includes(x.cat)) await dropCopy(it, x);
  for (const c of cats) if (c !== it.cat && !hasCat(it, c)) await addCopy(it, c);
}
async function classifyOne(it, cat) {
  await loadMeta(it);
  const x = (it.extras || []).find(y => y.cat === cat); if (x) await dropCopy(it, x); // pasa de adicional a principal
  const old = it.parts;
  if (noMove()) it.tagOnly = true;
  else { await moveItem(it, cat);
    it.tagOnly = false;
    await dropEmptyInd(it.src, old); }
  if (it.cat && it.obs && it.obs[it.cat] && !(it.obs[cat] && Object.keys(it.obs[cat]).length)) { it.obs[cat] = it.obs[it.cat];
    delete it.obs[it.cat]; } // los datos pasan a la nueva especie
  it.cat = cat; it.cls = ymd(Date.now()); if (indOf(it)) await indFolder(it); // 1.4.14: con individuo, a su subcarpeta
}
async function unclassifyOne(it) {
  for (const x of [...(it.extras || [])]) await dropCopy(it, x);
  const old = it.parts; if (!noMove() && inCls(it)) { await moveBack(it); await dropEmptyInd(it.src, old); }
  it.cat = null; it.tagOnly = false; it.cls = '';
}
function toggleExtraCur(cat) {
  const it = S.cur; if (!it) return; if (S.blind) return toast('En la revisión a ciegas solo se elige la especie principal.', 3000);
  if (!it.cat) return classifyCur(cat); // sin especie todavía: se clasifica normalmente
  if (it.cat === cat) return toast(`"${cat}" ya es la especie principal de esta foto.`, 2500);
  return locked(async () => {
    const s = snap(it), had = (it.extras || []).find(x => x.cat === cat);
    try { if (had) await dropCopy(it, had); else await addCopy(it, cat); }
    catch (e) { console.warn(e); return toast(`No se pudo ${had ? 'quitar' : 'añadir'} "${cat}": ${e.message}`, 8000); }
    if (!had) { S.act = cat; }
    pushHist([s]); saveReg(); applyFilters([it]); show(it);
    toast(had ? `"${cat}" quitada de esta foto${had.h ? ' (se borró la copia de la versión anterior)' : ''}.` : `"${cat}" anotada como especie adicional. La foto se queda en ${folder(it.cat)}; en el CSV sale una fila por especie.`, 3500, true);
  });
}
async function classify(items, cat, silent) {
  if (!S.srcs.length) return;
  if (S.blind && !S.blindOff) return blindSet(items, cat);
  const touched = [...items, ...S.multi]; // tarjetas a actualizar (también las seleccionadas)
  items = items.filter(i => i.cat !== cat); if (!items.length) return;
  if (items.length >= 5 && !silent && !confirm(`¿Clasificar ${items.length} fotografías como "${cat}"${noMove() ? '' : ' y moverlas a su carpeta'}?`)) return; // con pocas fotos no se pregunta: se puede deshacer
    const cur = S.cur, idx = S.view.indexOf(cur), ix = items.map(i => S.view.indexOf(i)).concat(idx).filter(i => i >= 0), pend = x => !x.cat && !items.includes(x), nxt = cur ? ((ls('bt_onlypend', false) && (S.view.slice(maxOf(ix) + 1).find(pend) || S.view.slice(0, minOf(ix)).reverse().find(pend))) || S.view[maxOf(ix) + 1] || S.view[minOf(ix) - 1]) : null; // 1.4.24: «solo pendientes» salta las ya clasificadas
  let ok = 0; const bad = [], ch = [], stB = new Map();
  for (const it of items) { const st = station(it);
    if (!stB.has(st)) stB.set(st, S.items.filter(i => station(i) === st && !i.cat).length); }
  for (const it of items) {
    const s = snap(it);
    try { await classifyOne(it, cat);
      ok++;
      ch.push(s);
      if (items.length > 1) saveReg(); } // en lotes se guarda el registro sobre la marcha: si se cierra a mitad, no se pierde el origen de las ya movidas
    catch (e) { bad.push(`${it.name}: ${e.name === 'NotAllowedError' ? 'sin permiso de escritura (vuelve a abrir la carpeta y concede el permiso)' : e.message}`); }
  }
  pushHist(ch); if (ch.length) { saveReg(); if (!S.undoing) { S.used[cat] = Date.now(); sv('bt_used', S.used); } }
  S.multi.clear(); applyFilters(touched);
  const askN = ok && !S.undoing && cur && items.includes(cur) && ls('bt_askn', []).includes(cat);
  if (ok && !S.undoing && ls('bt_clsnd', false)) clickSound(); // 1.4.24: también con ráfagas (se anota en la foto abierta)
  if (askN) { obsTemp = true; renderObs(cur); } // se abren sus datos para anotar cuántos hay (el aviso de «clasificada» llega después)
  if (S.cur) { if ((askN || !$('#adv').checked) && S.view.includes(cur)) show(cur);
    else if (ok && nxt && S.view.includes(nxt) && nxt !== cur) show(nxt);
    else if (S.view.includes(cur)) show(cur);
    else closeLb(); }
  if (ok && !S.undoing) S.rate.push([Date.now(), ok]);
  toast(bad.length ? `${ok ? ok + ' movida(s). ' : ''}Fallaron ${bad.length}: ${bad[0]}` : `${ok} fotografía(s) → ${cat}${items.every(i => i.tagOnly) ? ' (solo etiquetada, sin mover)' : ''}`, bad.length ? 9000 : 2500, !bad.length && !S.undoing);
  if (bad.length) console.warn(bad);
  if (!bad.length && !S.undoing) for (const [st, before] of stB) { if (!before || S.items.some(i => station(i) === st && !i.cat)) continue;
    stationDone(st);
    break; }
}
function stationDone(st) { // aviso al terminar de clasificar una estación, con botón para ir a la siguiente que tenga pendientes
  const l = S.items.filter(i => station(i) === st), sp = new Set(l.flatMap(i => allCats(i)).filter(c => c !== GH));
  const next = S.srcs.map(s => s.label).find(x => x !== st && S.items.some(i => station(i) === x && !i.cat));
  toastAct(`«${st}» terminada: ${l.length} ${l.length === 1 ? 'archivo' : 'archivos'}, ${sp.size} ${sp.size === 1 ? 'especie' : 'especies'}.${next ? '' : ' ¡Ya no quedan pendientes en el proyecto!'}`, next ? `Ir a ${next}` : '', () => {
    S.f.src = next;
    applyFilters();
    const first = S.view.find(i => !i.cat);
    if (!$('#lb').hidden && first) show(first);
    else { closeLb();
      $('#gal').scrollTop = 0; } }, 12000);
}
function toastAct(m, label, fn, ms = 8000) { toast(m, ms);
  if (!label) return;
  const t = $('#toast'), b = document.createElement('button');
  b.textContent = label;
  b.className = 'tundo';
  b.onclick = e => { e.stopPropagation();
    t.hidden = true;
    fn(); };
  t.appendChild(b); }
function renderMulti() {
  const m = $('#multi'); m.hidden = !S.multi.size; if (m.hidden) return;
  $('#mcount').textContent = S.multi.size + ' seleccionadas:'; const b = $('#mbtns'); b.textContent = '';
  const u = document.createElement('button');
  u.textContent = 'Desmarcar';
  u.onclick = () => locked(() => unclassify([...S.multi]));
  b.appendChild(u);
  [GH, ...S.cats].forEach(c => { const x = document.createElement('button');
    x.textContent = c;
    x.onclick = () => locked(() => classify([...S.multi], c));
    b.appendChild(x); });
}
$('#mclear').title = 'Cancelar la selección'; $('#mclear').onclick = () => { S.multi.clear(); refreshCards(); };

/* ---------- Desmarcar, renombrar y eliminar categorías (todas, incluida Fantasmas) ---------- */
async function dropFolder(c, fn = catDir(c)) { // solo borra la carpeta si está vacía (removeEntry sin recursivo falla si tiene archivos)
  let any = false;
  for (const src of S.srcs) { const bases = new Set(['', ...S.items.filter(i => i.src === src).map(i => clsPath(i).slice(0, -1).join('/'))]); // 1.4.59: y las de cada mes y estación
    for (const b of bases) { try { let r = src.h;
        for (const n of [...(b ? b.split('/') : []), ROOT]) r = await r.getDirectoryHandle(n);
        await r.removeEntry(fn);
        any = true; } catch (e) {} } } return any;
}
async function unclassify(items, silent) {
  if (S.blind && !S.blindOff) return blindSet(items, null);
  const touched = [...items, ...S.multi];
  items = items.filter(i => i.cat);
  if (!items.length || !S.srcs.length) return;
  if (items.length >= 5 && !silent && !confirm(`¿Quitar la clasificación de ${items.length} fotografías${S.ro ? '' : ' y devolverlas a su carpeta original'}?`)) return;
  const cur = S.cur, idx = S.view.indexOf(cur), nxt = cur ? (S.view[idx + 1] || S.view[idx - 1]) : null;
  let ok = 0;
  const bad = [], ch = [];
  for (const it of items) { const s = snap(it);
    try { await unclassifyOne(it);
      ok++;
      ch.push(s);
      if (items.length > 1) saveReg(); } catch (e) { bad.push(`${it.name}: ${e.message}`); } }
  pushHist(ch); if (ch.length) saveReg();
  S.multi.clear(); applyFilters(touched);
  if (S.cur) { if (S.view.includes(cur)) show(cur); else if (nxt && S.view.includes(nxt)) show(nxt); else closeLb(); }
  toast(bad.length ? `Fallaron ${bad.length}: ${bad[0]}` : `${ok} fotografía(s) desmarcada(s)${S.ro ? '' : ' y devuelta(s) a su carpeta'}.`, bad.length ? 9000 : 3000, !bad.length && !S.undoing);
}
async function renameCat(old, given, asked) { // given/asked (1.4.24): nombre que viene de Editar especie, que ya pidió confirmación
  const nn = (given ?? prompt(`Nuevo nombre para "${old}":`, old) ?? '').trim().replace(/\s+/g, ' ');
  if (!nn || nn === old) return;
  if (!folder(nn)) return toast('Escribe un nombre válido (sin \\ / : * ? " < > |).');
  if ([GH, ...S.cats].some(c => c !== old && folder(c).toLowerCase() === folder(nn).toLowerCase())) return toast('Ya existe una categoría con ese nombre de carpeta.');
  const its = S.items.filter(i => hasCat(i, old)), same = folder(nn).toLowerCase() === folder(old).toLowerCase();
  if (its.length && !noMove() && !same && !asked && !confirm(`Se moverán ${its.length} fotografía(s) de "${folder(old)}" a "${folder(nn)}". ¿Continuar?`)) return;
  let ok = 0; const bad = [];
  for (const it of its) { try {
    if (it.cat === old) { const op = it.parts;
      if (!noMove() && !same && inCls(it)) { await moveItem(it, nn);
        await dropEmptyInd(it.src, op); } it.cat = nn; }
    for (const x of it.extras.filter(y => y.cat === old)) { if (!noMove() && !same && x.h) { const fn = folder(nn);
        await relocate(x, await subdir(it.src.h, clsPath(it, fn)), clsPath(it, fn), x.name); } x.cat = nn; }
    if (it.obs && it.obs[old]) { it.obs[nn] = it.obs[old]; delete it.obs[old]; }
    if (!same && it.cat === nn && indOf(it)) await indFolder(it); // 1.4.14: sigue en la subcarpeta de su individuo
    ok++; saveReg(); } catch (e) { bad.push(`${it.name}: ${e.message}`); } }
  const left = S.items.some(x => hasCat(x, old));
  if (old === GH) { if (!left) { GH = nn; sv('bt_gh', nn); } else if (ok && !S.cats.includes(nn)) S.cats.push(nn); }
  else { if (!S.cats.includes(nn) && (ok || !its.length)) S.cats.splice(S.cats.indexOf(old) + 1, 0, nn);
    if (!left) S.cats.splice(S.cats.indexOf(old), 1); }
  if (S.sci[old] && !left) { S.sci[nn] = S.sci[old]; delete S.sci[old]; sv('bt_sci', S.sci); }
  if (S.keys[old] && !left) { S.keys[nn] = S.keys[old]; delete S.keys[old]; sv('bt_keys', S.keys); }
  if (!left) { if (!noMove() && !same) await dropFolder(old); if (S.f.cat === old) S.f.cat = nn; }
  saveReg(); sv('bt_cats', S.cats); S.multi.clear(); applyFilters(); if (S.cur) show(S.cur);
  toast(bad.length ? `Fallaron ${bad.length}; "${old}" se conserva con esas fotos. ${bad[0]}` : `Renombrada a "${nn}"${(same || noMove()) && !S.ro ? ' (las carpetas en disco conservan su nombre)' : ''}.`, bad.length ? 9000 : 3000);
}
async function deleteCat(c) {
  const main = S.items.filter(i => i.cat === c), extra = S.items.filter(i => i.cat !== c && hasCat(i, c));
  if (main.length || extra.length) {
    if (!confirm(`"${c}" tiene ${main.length} fotografía(s)${extra.length ? ` y está anotada como especie adicional en ${extra.length}` : ''}. No se borrará ninguna foto: las fotos volverán a su carpeta original como pendientes${extra.length ? ', la anotación adicional se quita (y las copias de versiones anteriores, si las hay)' : ''} y la categoría se eliminará. ¿Continuar?`)) return;
    let bad = 0;
    for (const it of main) { try { await unclassifyOne(it); saveReg(); } catch (e) { bad++; } }
    for (const it of extra) { try { for (const x of it.extras.filter(y => y.cat === c)) await dropCopy(it, x); } catch (e) { bad++; } }
    saveReg();
    if (bad) { applyFilters(); return toast(`No se pudieron devolver ${bad} fotografía(s); la categoría se conserva.`, 8000); }
  } else if (!confirm(`¿Eliminar la categoría "${c}"? Si su carpeta está vacía, también se borrará del disco.`)) return;
  const gone = S.ro ? false : await dropFolder(c);
  if (c !== GH) { S.cats = S.cats.filter(x => x !== c);
    sv('bt_cats', S.cats);
    S.indSp = S.indSp.filter(x => norm(x) !== norm(c));
    sv('bt_indsp', S.indSp); } // 1.4.27: tampoco queda marcada para individuos // Fantasmas se conserva como botón y su carpeta se recrea al usarla
  if (S.f.cat === c) S.f.cat = 'all'; S.multi.clear(); applyFilters(); if (S.cur) show(S.cur);
  toast(c === GH ? 'Carpeta de Fantasmas limpiada; el botón se conserva y la carpeta se recreará cuando la uses.' : `Categoría eliminada${gone ? ' y su carpeta vacía borrada' : ''}.`, 5000);
}

/* ---------- Exportar CSV (UTF-8 con BOM para Excel): una fila por especie ---------- */
const COLS = ['Proyecto', 'Estación', 'ID cámara', 'Nombre del archivo', 'Nombre original', 'Tipo de archivo', 'Especie o categoría', 'Nombre científico', 'Tipo', 'Número de individuos', 'Sexo', 'Edad', 'Comportamiento', 'ID del individuo', 'Nota',
  'Fecha de captura (EXIF)', 'Hora de captura (EXIF)', 'Corrección de hora', 'Fecha corregida', 'Hora corregida', 'Periodo (día, crepúsculo, noche)', 'Salida del sol', 'Puesta del sol', 'Fase lunar', 'Iluminación lunar (%)', 'Fecha sospechosa',
  'Fecha de modificación del archivo', 'Latitud', 'Longitud', 'Modelo de cámara', 'Estación (carpeta)', 'Carpeta de origen', 'Carpeta de destino', 'Fecha de clasificación', 'Estado', 'Para revisar', 'Motivo de revisión', 'Verificada', 'Verificada por',
  'Flanco', 'Calidad de la foto', 'Foto de referencia', 'Identificación dudosa', 'No se puede identificar', 'Identificado por', 'Fecha de identificación', 'Identificación verificada por', 'Cámara (carpeta)', 'Respuesta a ciegas', 'Revisor a ciegas', 'Rosetas que coinciden'];
const cesc = v => { v = v == null ? '' : String(v).replace(/\0/g, '');
  if (/^[=+@\t\r]/.test(v) || /^-(?!\d)/.test(v)) v = "'" + v; // evita que Excel lo tome como fórmula
  return /[",\n\r;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
const csvBlob = rows => new Blob([csvText(rows)], { type: 'text/csv;charset=utf-8' }); // 1.4.24: separador elegido en Ajustes (csvText, en Resumen)
function download(blob, name) { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
async function exportMainCsv() {
  if (!S.items.length) return toast('Abre una carpeta primero.');
  const list = S.items.filter(i => i.cat || $('#expPend').checked);
  if (!list.length) return toast('No hay fotografías clasificadas para exportar.');
  const rows = [COLS], seen = new Set();
  for (const [n, it] of list.entries()) {
    if (n % 25 === 0) toast(`Preparando registro… ${n}/${list.length}`, 0);
    const k = pathOf(it); if (seen.has(k)) continue; seen.add(k);
    const m = await loadMeta(it), mod = modOf(it), off = offOf(it), ft = fixTs(it), per = period(it), sun = sunOf(it), moon = m.date ? moonOf(ft) : null;
    const origin = it.origParts ? [it.src.name, ...it.origParts].join('/') : '';
    const row = (cat, typ, dest) => { const o = (it.obs && it.obs[cat]) || {};
      return [projName(), station(it), it.src.pair ? camOf(it) : (S.stations[station(it)] || {}).cam || '', it.name, it.origParts ? it.origName : '', isVideo(it.name) ? 'Video' : 'Foto', cat || '', cat ? S.sci[cat] || '' : '', typ, o.n || '', o.sex || '', o.age || '', o.beh || '', o.id || '', it.note || '',
        m.date, m.time, offTxt(off), m.date ? ymd(ft) : '', m.date ? hms(ft) : '', per ? PER[per] : '', sun ? hms(sun.rise).slice(0, 5) : '', sun ? hms(sun.set).slice(0, 5) : '', moon ? moon.name : '', moon ? moon.ill : '', suspect(it) ? 'Sí' : '',
        mod ? ymd(mod) : '', xco(m.lat), xco(m.lon), m.model, station(it), origin, dest, it.cls, it.cat ? (it.tagOnly ? 'Etiquetada (sin mover)' : 'Clasificada') : 'Pendiente', it.rev ? 'Sí' : '', it.rev ? it.revWhy || '' : '', it.ver || '', it.verBy || '',
        FL[o.fl] || '', QL[o.q] || '', o.ref ? 'Sí' : '', o.dud ? 'Sí' : '', o.ns ? 'Sí' : '', o.ib || '', o.if || '', o.iv || '', camOf(it), it.bl || '', it.bb || '', o.rc || '']; };
    rows.push(row(it.cat, it.cat ? 'Principal' : '', it.cat ? (inCls(it) ? it.parts.join('/') : '') : ''));
    for (const x of it.extras || []) rows.push(row(x.cat, x.parts ? 'Adicional (copia)' : 'Adicional', x.parts ? x.parts.join('/') : ''));
  }
  const r = rows.slice(1), iD = COLS.indexOf('Fecha de captura (EXIF)'), iL = COLS.indexOf('Latitud'), noC = xcMode() === 'none';
  const msg = `Registro exportado: ${r.length} filas (${seen.size} fotos). Sin fecha EXIF: ${r.filter(x => !x[iD]).length}.${noC ? ' Sin coordenadas.' : ` Sin GPS: ${r.filter(x => !x[iL]).length}.`}`;
  download(csvBlob(noC ? rows.map(x => x.filter((_, j) => j !== iL && j !== iL + 1)) : rows), `biotrampa_registro_${ymd(Date.now())}.csv`);
  toast(msg, 8000);
}

/* ---------- Resumen: avance y resultados de toda la carpeta ---------- */
let sumData = null;
async function openSummary() {
  if (!S.items.length) return toast('Abre una carpeta primero.');
  await prepare(true); renderSummary(); openOver('#sum');
}
$('#sumbtn').onclick = openSummary;
/* ---------- Estaciones: datos, días-trampa (esfuerzo) y editor ---------- */
const DAY = 864e5;
function photoGps(name) { const g = S.items.filter(i => station(i) === name && i.meta && i.meta.lat);
  if (!g.length) return null;
  return [g.reduce((a, i) => a + +i.meta.lat, 0) / g.length, g.reduce((a, i) => a + +i.meta.lon, 0) / g.length]; } // promedio del GPS de sus fotos
function photoDates(name) { const t = S.items.filter(i => station(i) === name && goodTs(i)).map(fixTs);
  if (!t.length) return null;
  let a = t[0], b = t[0];
  for (const x of t) { if (x < a) a = x;
    if (x > b) b = x; } return [ymd(a), ymd(b)]; } // primera y última foto
const isoDay = t => new Date(t).toISOString().slice(0, 10); // fecha AAAA-MM-DD de un Date.parse('AAAA-MM-DD') (medianoche UTC)
const dayList = (a, b) => { const r = [];
  for (let t = Date.parse(a), e = Date.parse(b); t <= e && r.length < 20000; t += DAY) r.push(isoDay(t));
  return r; }; // días de a a b, inclusive
function downSet(name) { const r = new Set(), st = S.stations[name];
  for (const p of (st && st.down) || []) if (p.a && p.b) dayList(p.a, p.b).forEach(d => r.add(d));
  return r; } // días en que la cámara no funcionó
const offsOf = s => { const cs = S.srcs.filter(x => (x.pair || x.label) === s);
  return cs.map(x => S.offsets[x.label] ? (cs.length > 1 ? x.label + ': ' : '') + fmtOff(S.offsets[x.label]) : '').filter(Boolean).join(', '); }; // corrección de hora de sus cámaras
function trapDays(name) { // días-trampa: de la instalación al retiro (inclusive) menos los días sin funcionar; sin fechas, se estima con la primera y la última foto
  const st = S.stations[name]; let start, end, est = false;
  if (st && st.start && st.end) { start = st.start; end = st.end; }
  else { const t = photoDates(name);
    if (!t) return { days: 0, est: true, down: 0 };
    start = st && st.start || t[0];
    end = st && st.end || t[1];
    est = true; }
  const dn = downSet(name), all = dayList(start, end), down = all.filter(d => dn.has(d)).length;
  return { days: all.length - down, est, start, end, down };
}
function stCoords(name) { const st = S.stations[name];
  if (st && st.lat !== '' && st.lat != null && isFinite(+st.lat) && isFinite(+st.lon) && st.lon !== '') return [+st.lat, +st.lon, false];
  const g = photoGps(name); return g ? [g[0], g[1], true] : null; }
let stEditing = null, stFromSum = false;
async function openStation(name) {
  if (!S.srcs.length) return; stEditing = name; stFromSum = !$('#sum').hidden; await prepare(true); const st = S.stations[name] || {};
  $('#stdlgt').textContent = name;
  const td = trapDays(name);
  $('#st_td').innerHTML = !td.days ? '' : `${fmtN(td.days)}<small>días-trampa${td.est ? ' (estimados con las fotos)' : ''}${td.down ? ` · ${td.down} sin funcionar` : ''}</small>`; // 1.4.32
  for (const [id, k] of [['st_lat', 'lat'], ['st_lon', 'lon'], ['st_start', 'start'], ['st_end', 'end'], ['st_cam', 'cam'], ['st_h', 'h'], ['st_bait', 'bait'], ['st_notes', 'notes']]) $('#' + id).value = st[k] == null ? '' : st[k];
  renderDownList(st.down || []);
  openOver('#stdlg'); $('#st_lat').focus();
}
$('#st_niv').onclick = () => { const it = S.items.find(i => station(i) === stEditing), src = it ? it.src : S.srcs.find(s => (s.pair || s.label) === stEditing);
  if (!src || !openNiv(src)) toast('Esta estación no tiene subcarpetas que acomodar.', 4000); };
$('#st_gps').onclick = () => { const g = photoGps(stEditing); if (!g) return toast('Las fotos de esta estación no tienen GPS.', 3000);
  $('#st_lat').value = g[0].toFixed(6); $('#st_lon').value = g[1].toFixed(6); };
$('#st_dates').onclick = () => { const t = photoDates(stEditing); if (!t) return toast('Las fotos de esta estación no tienen fecha.', 3000);
  [$('#st_start').value, $('#st_end').value] = t; };
$('#st_save').onclick = () => {
  const v = id => $('#' + id).value.trim(), lat = v('st_lat'), lon = v('st_lon');
  if (lat && (!isFinite(+lat) || Math.abs(+lat) > 90)) return toast('Latitud no válida (entre -90 y 90, en grados decimales).', 4000);
  if (lon && (!isFinite(+lon) || Math.abs(+lon) > 180)) return toast('Longitud no válida (entre -180 y 180, en grados decimales).', 4000);
  if (v('st_start') && v('st_end') && v('st_end') < v('st_start')) return toast('La fecha de retiro es anterior a la de instalación.', 4000);
  const down = readDownList(); if (!down) return; // readDownList avisa si un periodo no es válido
  const st = { lat, lon, start: v('st_start'), end: v('st_end'), cam: v('st_cam'), h: v('st_h'), bait: v('st_bait'), notes: v('st_notes') };
  if (down.length) st.down = down;
  if (Object.values(st).some(Boolean)) S.stations[stEditing] = st; else delete S.stations[stEditing];
  saveReg(); closeOver(); applyFilters(); toast(`Datos de la estación "${stEditing}" guardados.`, 3000); if (stFromSum) openSummary();
};

/* ---------- Eventos independientes ---------- */
function evMin() { return +ls('bt_ev', 30); } // minutos entre eventos independientes (0 = cada foto cuenta)
function buildEvents(items) { // por especie y estación: fotos separadas por menos de N minutos forman un evento; individuos = máximo visto en una sola foto (1 si no se anotó)
  const G = new Map(), gap = evMin() * 60000, out = [], nOf = (it, c) => (it.obs && it.obs[c] && +it.obs[c].n) || 1;
  for (const it of items) for (const c of allCats(it)) { if (c === GH) continue;
    const k = c + '\u0001' + station(it);
    if (!G.has(k)) G.set(k, []);
    G.get(k).push(it); }
  for (const [k, l] of G) { const [c, st] = k.split('\u0001'); let ev = null;
    for (const it of l.filter(goodTs).sort((a, b) => fixTs(a) - fixTs(b))) { const t = fixTs(it), n = nOf(it, c);
      if (ev && gap && t - ev.last <= gap) { ev.last = t;
        ev.n = Math.max(ev.n, n);
        ev.photos++; } else { ev = { c, st, t, last: t, n, photos: 1, it };
        out.push(ev); } }
    for (const it of l.filter(i => !goodTs(i))) out.push({ c, st, t: NaN, last: NaN, n: nOf(it, c), photos: 1, it, nodate: true }); }
  return out;
}

/* 1.4.24: el Resumen muestra una sección a la vez, elegida en su barra lateral (al imprimir salen todas) */
function sumSec(id) { if (id) sv('bt_sumsec', id);
  const ds = [...document.querySelectorAll('#sumbody details.ssec')], ids = ds.map(d => d.id);
  let cur = ls('bt_sumsec', 'ss-tab');
  if (!ids.includes(cur)) cur = 'ss-tab';
  ds.forEach(d => { d.open = true;
    d.classList.toggle('on', d.id === cur); });
  document.querySelectorAll('#sumside [data-sec]').forEach(b => { b.hidden = !ids.includes(b.dataset.sec);
    b.classList.toggle('on', b.dataset.sec === cur); });
  if (id) $('#summain').scrollTop = 0; }
document.querySelectorAll('#sumside [data-sec]').forEach(b => b.onclick = () => sumSec(b.dataset.sec));
/* ---------- Resumen ---------- */
const sumF = { only: false };
const SUMM = [['f', 'Fotos'], ['e', 'Eventos'], ['i', 'Individuos'], ['r', 'Abundancia relativa']];
function renderSummary() {
  const filtered = S.view.length < S.items.length, only = sumF.only && filtered, its = only ? S.view : S.items;
  const stations = [...new Set(its.map(station))].sort(), cats = S.cats.filter(c => its.some(i => hasCat(i, c)));
  const evs = buildEvents(its), done = its.filter(i => i.cat).length, ghN = its.filter(i => hasCat(i, GH)).length;
  const ts = its.filter(goodTs).map(fixTs), first = ts.length ? minOf(ts) : null, last = ts.length ? maxOf(ts) : null;
  const td = Object.fromEntries(stations.map(s => [s, trapDays(s)])), tdTot = stations.reduce((a, s) => a + td[s].days, 0);
  const M = { f: {}, e: {}, i: {} }; for (const c of cats) { M.f[c] = {}; M.e[c] = {}; M.i[c] = {}; }
  for (const it of its) for (const c of allCats(it)) if (M.f[c]) { const s = station(it); M.f[c][s] = (M.f[c][s] || 0) + 1; }
  for (const e of evs) if (M.e[e.c]) { M.e[e.c][e.st] = (M.e[e.c][e.st] || 0) + 1; M.i[e.c][e.st] = (M.i[e.c][e.st] || 0) + e.n; }
  const tot = (m, c) => Object.values(M[m][c]).reduce((a, b) => a + b, 0), colTot = (m, s) => cats.reduce((a, c) => a + (M[m][c][s] || 0), 0);
  const val = (m, c, s) => { // c = null: todas las especies; s = null: todas las estaciones
    if (m === 'r') { const ev = c ? (s ? M.e[c][s] || 0 : tot('e', c)) : (s ? colTot('e', s) : evs.length);
      const d = s ? td[s].days : tdTot;
      return d ? ev / d * 100 : null; }
    return c ? (s ? M[m][c][s] || 0 : tot(m, c)) : (s ? colTot(m, s) : cats.reduce((a, x) => a + tot(m, x), 0)); };
  sumData = { stations, cats, val, td, tdTot, evs, its };
  const fmt = (m, v) => m === 'r' ? (v == null ? '<span class="mu">—</span>' : v.toFixed(1)) : (v ? v : '<span class="mu">—</span>');
  const hmax = {};
  for (const m of ['f', 'e', 'i', 'r']) hmax[m] = Math.max(0, ...cats.flatMap(c => stations.map(s => val(m, c, s) || 0))); // 1.4.24: mapa de calor (más oscuro = más)
  const hc = (m, v) => { const a = v && hmax[m] ? v / hmax[m] : 0;
    return `<td class="h${a > .55 ? ' hd' : ''}" style="--a:${Math.round(8 + a * 82)}%">${fmt(m, v)}</td>`; };
  const tdLbl = s => `<br><small class="mu">${td[s].days} d${td[s].est ? '*' : ''}</small>`;
  const spLbl = c => `${esc(c)}${S.sci[c] ? `<br><i class="mu">${esc(S.sci[c])}</i>` : ''}`;
  const rot = ls('bt_sumrot', false), sel = ls('bt_summ', 'e'), folds = ls('bt_sumfold', {});
  const table = m => { const R = m === 'r';
    if (!rot) return `<table class="st heat"><thead><tr><th>Especie</th>${stations.map(s => `<th>${esc(s)}${R ? tdLbl(s) : ''}</th>`).join('')}<th>Total${R ? `<br><small class="mu">${tdTot} d</small>` : ''}</th></tr></thead><tbody>`
      + cats.map(c => `<tr><td>${spLbl(c)}</td>${stations.map(s => hc(m, val(m, c, s))).join('')}<td>${fmt(m, val(m, c, null))}</td></tr>`).join('')
      + `<tr class="tot"><td>Todas las especies</td>${stations.map(s => `<td>${fmt(m, val(m, null, s))}</td>`).join('')}<td>${fmt(m, val(m, null, null))}</td></tr></tbody></table>`;
    return `<table class="st heat"><thead><tr><th>Estación</th>${cats.map(c => `<th>${esc(c)}</th>`).join('')}<th>Todas</th></tr></thead><tbody>`
      + stations.map(s => `<tr><td>${esc(s)}${R ? tdLbl(s) : ''}</td>${cats.map(c => hc(m, val(m, c, s))).join('')}<td>${fmt(m, val(m, null, s))}</td></tr>`).join('')
      + `<tr class="tot"><td>Total${R ? `<br><small class="mu">${tdTot} d</small>` : ''}</td>${cats.map(c => `<td>${fmt(m, val(m, c, null))}</td>`).join('')}<td>${fmt(m, val(m, null, null))}</td></tr></tbody></table>`; };
  const nodate = evs.filter(e => e.nodate).length, ev = evMin();
  const warn = { susp: its.filter(suspect).length, nodate: its.filter(i => isNaN(capTs(i))).length, rev: its.filter(i => i.rev).length, nost: stations.filter(s => !(S.stations[s] && S.stations[s].start && S.stations[s].end)).length };
  const sec = (id, title, tip, body) => `<details class="ssec" id="${id}"${folds[id] ? '' : ' open'}><summary title="${esc(tip)}">${title}</summary><p class="ssub">${esc(tip)}</p>${body}</details>`; // 1.4.24: la explicación va bajo el título
  const pct = its.length ? Math.floor(done / its.length * 100) : 0;
  let h = '';
  const w = [];
  if (warn.susp) w.push(`<button class="lnk2" data-show="susp"><b>${warn.susp}</b> foto(s) con fecha sospechosa (cámara mal configurada o fuera de las fechas de la estación): verlas</button>`);
  if (warn.nodate) w.push(`<b>${warn.nodate}</b> sin fecha de captura${nodate ? ` (${nodate} evento(s) sin fecha cuentan por separado)` : ''}`);
  if (warn.rev) w.push(`<button class="lnk2" data-show="rev"><b>${warn.rev}</b> marcada(s) para revisar: verlas</button>`);
  if (warn.nost) w.push(`<button class="lnk2" data-go="ss-st"><b>${warn.nost}</b> estación(es) sin fechas de instalación y retiro (los días-trampa se estiman con las fotos): completarlas</button>`);
  // 1.4.24: cifras en una línea, avisos en un botón y «solo filtradas» como interruptor junto a la tabla
  const top = `<div class="sumtop"><p class="sumstats">${cats.length} especies · ${evs.length} eventos · ${tdTot} días-trampa · ${pct} % clasificado<br><small>${esc(projName())}${only ? ' (solo las fotos filtradas)' : ''} · ${its.length} fotos · ${its.length - done} pendientes · ${stations.length} estación(es)${first ? ` · ${ymd(first)} a ${ymd(last)}` : ''}</small></p>${w.length ? `<button class="avisos noprint" id="sumwarnb"><i class="ic sm">${icon('help')}</i>${w.length} aviso${w.length > 1 ? 's' : ''}</button>` : ''}</div>`
    + (w.length ? `<div class="warnbox noprint" id="sumwarn" hidden>${w.map(x => `<div>${x}</div>`).join('')}</div>` : '');
  h += sec('ss-tab', 'Especies y estaciones', 'Fotos, eventos independientes, individuos y abundancia relativa de cada especie en cada estación',
    top + `<div class="mbar noprint"><div class="seg" id="mseg">${SUMM.map(([k, t]) => `<button data-m="${k}" class="${k === sel ? 'on' : ''}">${t}</button>`).join('')}</div><span class="sp"></span><label class="swl"><input type="checkbox" class="swi" id="mrot"${rot ? ' checked' : ''}> Girar tabla</label><label class="swl" title="${filtered ? 'Usa solo las fotos que dejan ver los filtros (embudo, especie o estación)' : 'Activa un filtro (embudo, especie o estación) para resumir solo una parte'}"><input type="checkbox" class="swi" id="sumonly"${only ? ' checked' : ''}${filtered ? '' : ' disabled'}> Solo filtradas${filtered ? ` (${S.view.length})` : ''}</label></div>`
    + `<div id="mtabs">${SUMM.map(([k, t]) => `<div class="mt" data-m="${k}"${k === sel ? '' : ' hidden'}><p class="ptitle">${t}${k === 'r' ? ' (eventos por cada 100 días-trampa)' : ''}</p><div class="tw">${table(k)}</div></div>`).join('')}</div>`
    + `<p class="hint tiny">${ev ? `<b>Evento</b>: fotos de la misma especie en la misma estación separadas por menos de ${ev} min` : '<b>Evento</b>: cada foto cuenta por separado'} (se cambia en Ajustes). ${esc(GH)} (disparos sin fauna): ${ghN} foto(s)${its.length ? `, ${Math.round(ghN / its.length * 100)} %` : ''}. <b>Individuos</b>: el máximo visto en una sola foto de cada evento; si no se anotó, cuenta 1. <b>Abundancia relativa</b>: eventos por cada 100 días-trampa.${stations.some(s => td[s].est) ? ' * días-trampa estimados con la primera y la última foto.' : ''}</p>`);
  h += sec('ss-act', 'Horas de actividad', 'Eventos independientes por hora del día (hora corregida)', `<div class="chips noprint" id="sumsp"><button data-c="" class="on">Todas</button>${cats.map(c => `<button data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div><div id="actchart"></div>`);
  const stRows = stations.map((s, i) => { const l = S.items.filter(it => station(it) === s), c = stCoords(s), st = S.stations[s] || {}, dc = l.filter(it => it.cat).length;
    const inp = (k, type, ph) => `<input class="sti${(k === 'start' || k === 'end') && !st[k] ? ' miss' : ''}" id="si-${i}-${k}" data-st="${esc(s)}" data-k="${k}" type="${type}" value="${esc(st[k] == null ? '' : st[k])}"${ph ? ` placeholder="${esc(ph)}"` : ''}>`;
    return `<tr><td><b>${esc(s)}</b></td><td class="stprog">${dc} de ${l.length}<span><i style="width:${l.length ? Math.round(dc / l.length * 100) : 0}%"></i></span></td><td>${inp('start', 'date')}</td><td>${inp('end', 'date')}</td><td>${td[s].days ? td[s].days + (td[s].est ? '*' : '') : '—'}</td>`
      + `<td>${inp('lat', 'text', c && c[2] ? c[0].toFixed(5) + ' (GPS)' : '')}</td><td>${inp('lon', 'text', c && c[2] ? c[1].toFixed(5) + ' (GPS)' : '')}</td><td>${inp('cam', 'text', '')}</td><td>${esc(offsOf(s)) || '—'}</td>`
      + `<td><button class="stedit ib sm" data-st="${esc(s)}" title="Altura, cebo y notas" aria-label="Altura, cebo y notas">${icon('more')}</button></td></tr>`; }).join('');
  h += sec('ss-st', 'Estaciones', 'Fechas, coordenadas y cámara de cada estación. Se escriben directamente en la tabla y se guardan solas.',
    (warn.nost ? `<button class="warnrow noprint" onclick="document.getElementById('st_alld').click()"><i class="ic sm">${icon('help')}</i><span><b>${warn.nost} estación(es)</b> sin fechas de instalación y retiro: los días-trampa se estiman con las fotos</span><b>Usar las fechas de las fotos</b></button>` : '')
    + `<div class="stbtns noprint"><button id="st_alld" title="Para las estaciones sin fechas, usa la primera y la última foto">Fechas de las fotos donde falten</button><button id="st_allg" title="Para las estaciones sin coordenadas, usa el promedio del GPS de sus fotos">GPS de las fotos donde falte</button><button id="st_imp" title="Cargar un CSV con columnas: estación, latitud, longitud, instalación, retiro, cámara, altura, cebo, notas">Importar estaciones (CSV)</button><button id="st_tpl" class="lnk2">Descargar plantilla</button></div>`
    + `<div class="tw"><table class="st sttab"><thead><tr><th>Estación</th><th>Clasificadas</th><th>Instalación</th><th>Retiro</th><th>Días-trampa</th><th>Latitud</th><th>Longitud</th><th>Cámara</th><th>Corrección de hora</th><th></th></tr></thead><tbody>${stRows}</tbody></table></div>`
    + `<p class="hint tiny">Los cambios se guardan solos. Con las fechas de instalación y retiro se calculan los días-trampa; nada de esto modifica las fotos.</p>`);
  h += extraSummary(); // funcionamiento de las cámaras, acumulación, traslape e individuos
  const sc = $('#summain').scrollTop;
  $('#sumbody').innerHTML = h;
  $('#summain').scrollTop = sc;
  sumSec();
  if ($('#sumwarnb')) $('#sumwarnb').onclick = () => { $('#sumwarn').hidden = !$('#sumwarn').hidden; };
  $('#sumsp').onclick = e => { const b = e.target.closest('button');
    if (!b) return;
    $('#sumsp').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    drawActivity(b.dataset.c); };
  drawActivity('');
  bindExtraSummary(); // 1.4.24: especie con botones
  document.querySelectorAll('#sumbody details.ssec').forEach(d => d.ontoggle = () => { const f = ls('bt_sumfold', {});
    f[d.id] = !d.open;
    sv('bt_sumfold', f); });
  document.querySelectorAll('#sumbody [data-go]').forEach(b => b.onclick = () => sumSec(b.dataset.go));
  document.querySelectorAll('#sumbody [data-show]').forEach(b => b.onclick = () => { closeOver(true);
    closeLb();
    S.f.st = b.dataset.show;
    $('#st').value = S.f.st === 'susp' ? 'susp' : 'all';
    updFilt();
    applyFilters();
    $('#gal').scrollTop = 0; });
  $('#mseg').onclick = e => { const b = e.target.closest('button');
    if (!b) return;
    sv('bt_summ', b.dataset.m);
    document.querySelectorAll('#mseg button').forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('#mtabs .mt').forEach(x => x.hidden = x.dataset.m !== b.dataset.m); };
  $('#mrot').onchange = e => { sv('bt_sumrot', e.target.checked); renderSummary(); };
  $('#sumonly').onchange = e => { sumF.only = e.target.checked; renderSummary(); };
  document.querySelectorAll('.stedit').forEach(b => b.onclick = () => openStation(b.dataset.st));
  $('#st_alld').onclick = () => { let n = 0;
    for (const s of stations) { const st = S.stations[s] || {};
      if (st.start && st.end) continue;
      const t = photoDates(s);
      if (!t) continue;
    S.stations[s] = { ...st, start: st.start || t[0], end: st.end || t[1] };
    n++; } saveReg();
    renderSummary();
    toast(n ? `Fechas completadas en ${n} estación(es) con la primera y la última foto.` : 'No hay estaciones sin fechas (o sus fotos no tienen fecha).', 4000); };
  $('#st_allg').onclick = () => { let n = 0;
    for (const s of stations) { const st = S.stations[s] || {};
      if (st.lat && st.lon) continue;
      const g = photoGps(s);
      if (!g) continue;
    S.stations[s] = { ...st, lat: g[0].toFixed(6), lon: g[1].toFixed(6) };
    n++; } saveReg();
    renderSummary();
    toast(n ? `Coordenadas completadas en ${n} estación(es) con el GPS de sus fotos.` : 'No hay estaciones sin coordenadas con fotos que tengan GPS.', 4000); };
  $('#st_imp').onclick = () => $('#filest').click();
  $('#st_tpl').onclick = () => download(csvBlob([ST_COLS, ...stations.map(s => { const st = S.stations[s] || {};
    return [s, st.lat || '', st.lon || '', st.start || '', st.end || '', st.cam || '', st.h || '', st.bait || '', st.notes || '']; })]), 'biotrampa_estaciones.csv');
}
const ST_COLS = ['Estación', 'Latitud', 'Longitud', 'Instalación', 'Retiro', 'Cámara', 'Altura (cm)', 'Cebo', 'Notas'];
// Edición directa en la tabla de estaciones: se valida, se guarda y se vuelve a calcular sin perder el lugar
$('#sumbody').addEventListener('change', e => {
  const t = e.target; if (!t.classList || !t.classList.contains('sti')) return;
  const s = t.dataset.st, k = t.dataset.k, v = t.value.trim(), st = { ...(S.stations[s] || {}) };
  if ((k === 'lat' && v && (!isFinite(+v) || Math.abs(+v) > 90)) || (k === 'lon' && v && (!isFinite(+v) || Math.abs(+v) > 180))) { t.value = st[k] || '';
    return toast(k === 'lat' ? 'Latitud no válida (entre -90 y 90, en grados decimales).' : 'Longitud no válida (entre -180 y 180, en grados decimales).', 4000); }
  const nst = { ...st, [k]: v };
  if (nst.start && nst.end && nst.end < nst.start) { t.value = st[k] || '';
    return toast('La fecha de retiro es anterior a la de instalación.', 4000); }
  if (Object.values(nst).some(Boolean)) S.stations[s] = nst; else delete S.stations[s];
  saveReg();
  setTimeout(() => { const id = document.activeElement && document.activeElement.id;
    renderSummary();
    if (id && document.getElementById(id)) document.getElementById(id).focus(); }, 0);
});
// Importar estaciones desde un CSV (de Excel o de la libreta de campo); solo se actualizan las estaciones que existen en la carpeta
const parseDay = v => { v = (v || '').trim(); let m, y, mo, d;
  if ((m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) [y, mo, d] = [+m[1], +m[2], +m[3]];
  else if ((m = v.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})$/))) [y, mo, d] = [+(m[3].length === 2 ? '20' + m[3] : m[3]), +m[2], +m[1]];
  else return '';
  const t = new Date(y, mo - 1, d);
  return t.getMonth() === mo - 1 && t.getDate() === d ? `${y}-${pad(mo)}-${pad(d)}` : ''; }; // 1.4.37: una fecha imposible (mes 13, 31 de abril) va a «Datos no válidos»
$('#filest').onchange = async e => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  const rows = parseCsv(await f.text());
  if (rows.length < 2) return toast('El archivo no tiene filas de estaciones.', 4000);
  const H = rows[0].map(norm), col = (...ks) => H.findIndex(h => ks.some(k => h.startsWith(k)));
  const ix = { s: col('estacion', 'station', 'sitio', 'camara trampa'), lat: col('lat'), lon: col('lon', 'long'), start: col('instal', 'inicio', 'start', 'fecha de instal'), end: col('retiro', 'fin', 'end', 'fecha de retiro'), cam: col('camara', 'camera', 'modelo'), h: col('altura', 'height'), bait: col('cebo', 'bait', 'atrayente'), notes: col('nota', 'comentario', 'notes', 'observ') };
  if (ix.s < 0) return toast('No encontré la columna "Estación" en el CSV. Descarga la plantilla para ver el formato.', 6000);
  if (ix.cam === ix.s) ix.cam = -1;
  const known = new Map([...new Set(S.items.map(station))].map(s => [norm(s), s])); let ok = 0; const miss = [], bad = [];
  for (const r of rows.slice(1)) { const name = (r[ix.s] || '').trim();
    if (!name) continue;
    const s = known.get(norm(name));
    if (!s) { miss.push(name);
      continue; }
    const g = k => ix[k] >= 0 ? (r[ix[k]] || '').trim() : undefined, st = { ...(S.stations[s] || {}) };
    for (const k of ['lat', 'lon']) { const v = g(k);
      if (v === undefined || v === '') continue;
      const n = +v.replace(',', '.');
      if (isFinite(n) && Math.abs(n) <= (k === 'lat' ? 90 : 180)) st[k] = String(n);
      else bad.push(`${name}: ${k === 'lat' ? 'latitud' : 'longitud'} "${v}"`); }
    for (const k of ['start', 'end']) { const v = g(k);
      if (!v) continue;
      const d = parseDay(v);
      if (d) st[k] = d;
      else bad.push(`${name}: fecha "${v}"`); }
    for (const k of ['cam', 'h', 'notes']) { const v = g(k); if (v) st[k] = v; }
    const b = g('bait'); if (b) st.bait = /^(s|y|1|true)/i.test(norm(b)) ? 'Sí' : /^(n|0|false)/i.test(norm(b)) ? 'No' : st.bait;
    if (st.start && st.end && st.end < st.start) { bad.push(`${name}: retiro antes de la instalación`); continue; }
    S.stations[s] = st; ok++; }
  saveReg(); if (!$('#sum').hidden) renderSummary(); applyFilters();
  toast(`Estaciones importadas: ${ok}.${miss.length ? ` No están en esta carpeta: ${miss.slice(0, 5).join(', ')}${miss.length > 5 ? '…' : ''}.` : ''}${bad.length ? ` Datos no válidos (se ignoraron): ${bad.slice(0, 3).join('; ')}${bad.length > 3 ? '…' : ''}.` : ''}`, 10000);
};
function drawActivity(c) {
  const l = sumData.evs.filter(e => (c ? e.c === c : true) && !isNaN(e.t)), hrs = new Array(24).fill(0), per = { day: 0, crep: 0, night: 0 };
  l.forEach(e => { hrs[new Date(e.t).getHours()]++;
    const p = period(e.it);
    if (p) per[p]++; });
  const mx = Math.max(1, ...hrs), W = 720, H = 200, bw = W / 24;
  const hf = ts => { const d = new Date(ts); return d.getHours() + d.getMinutes() / 60; }, suns = l.map(e => sunOf(e.it)).filter(Boolean);
  const rise = suns.length ? suns.reduce((a, s) => a + hf(s.rise), 0) / suns.length : 6, set = suns.length ? suns.reduce((a, s) => a + hf(s.set), 0) / suns.length : 19, hm = x => `${pad(Math.floor(x))}:${pad(Math.round(x % 1 * 60) % 60)}`;
  let s = `<svg viewBox="0 0 ${W} ${H + 34}" role="img" aria-label="Eventos por hora del día"><rect x="0" y="0" width="${bw * rise}" height="${H}" class="nightbg"/><rect x="${bw * set}" y="0" width="${bw * (24 - set)}" height="${H}" class="nightbg"/>`;
  hrs.forEach((v, i) => { const bh = v / mx * (H - 18);
    s += `<rect x="${i * bw + 3}" y="${H - bh}" width="${bw - 6}" height="${bh}" rx="3" class="bar"><title>${pad(i)}:00–${pad(i)}:59 · ${v} evento(s)</title></rect>${v ? `<text x="${i * bw + bw / 2}" y="${H - bh - 4}" class="v">${v}</text>` : ''}`; });
  for (let i = 0; i < 24; i += 3) s += `<text x="${i * bw}" y="${H + 16}" class="ax"${i ? '' : ' style="text-anchor:start"'}>${pad(i)}:00</text>`;
  const t = l.length || 1;
  s += `<line x1="0" y1="${H}" x2="${W}" y2="${H}" class="base"/></svg><p class="hint tiny">${l.length} evento(s) con fecha${l.length ? ` · <b>más activa ${pad(hrs.indexOf(mx))}:00</b>` : ''} · <b>día ${Math.round(per.day / t * 100)} %</b> · <b>crepúsculo ${Math.round(per.crep / t * 100)} %</b> · <b>noche ${Math.round(per.night / t * 100)} %</b>. `
    + (suns.length ? `Zona sombreada: noche, entre la puesta (${hm(set)}) y la salida del sol (${hm(rise)}) promedio de estos registros.` : 'Zona sombreada: noche aproximada (19:00 a 6:00); escribe las coordenadas de las estaciones para usar la salida y puesta del sol reales.') + '</p>';
  $('#actchart').innerHTML = s;
}
// Tablas del resumen: un CSV por tabla dentro de un .zip
const csvText = rows => '﻿' + rows.map(r => r.map(cesc).join(ls('bt_csvsep', ','))).join('\r\n') + '\r\n';
$('#sumcsv').onclick = () => { if (!sumData) return;
  const { stations, cats, val, td, tdTot, evs } = sumData, nm = { f: 'fotos', e: 'eventos', i: 'individuos', r: 'abundancia_relativa' };
  const f2 = (m, v) => m === 'r' ? (v == null ? '' : v.toFixed(2)) : v;
  const files = SUMM.map(([m, t]) => [`${nm[m]}.csv`, csvText([[t + (m === 'r' ? ' (eventos por 100 días-trampa)' : '') + ` · eventos separados por ${evMin()} min`], ['Especie', 'Nombre científico', ...stations, 'Total'], ...cats.map(c => [c, S.sci[c] || '', ...stations.map(s => f2(m, val(m, c, s))), f2(m, val(m, c, null))]), ['Todas las especies', '', ...stations.map(s => f2(m, val(m, null, s))), f2(m, val(m, null, null))], ...(m === 'r' ? [['Días-trampa', '', ...stations.map(s => td[s].days + (td[s].est ? ' (estimado)' : '')), tdTot]] : [])])]);
  files.push(['lista_de_eventos.csv', csvText([['Estación', 'Especie', 'Nombre científico', 'Inicio', 'Fin', 'Fotos', 'Individuos (máximo en una foto)'], ...evs.slice().sort((a, b) => a.st.localeCompare(b.st) || a.c.localeCompare(b.c) || (a.t || 0) - (b.t || 0)).map(e => [e.st, e.c, S.sci[e.c] || '', isNaN(e.t) ? 'sin fecha' : `${ymd(e.t)} ${hms(e.t)}`, isNaN(e.last) ? '' : `${ymd(e.last)} ${hms(e.last)}`, e.photos, e.n])])]);
  const hr = Array.from({ length: 24 }, (_, h) => [`${pad(h)}:00`, ...cats.map(c => evs.filter(e => e.c === c && !isNaN(e.t) && new Date(e.t).getHours() === h).length), evs.filter(e => !isNaN(e.t) && new Date(e.t).getHours() === h).length]);
  files.push(['actividad_por_hora.csv', csvText([['Hora', ...cats, 'Todas'], ...hr])]);
  files.push(['estaciones.csv', csvText([[...ST_COLS, 'Días-trampa', 'Corrección de hora'], ...stations.map(s => { const st = S.stations[s] || {};
    return [s, st.lat || '', st.lon || '', st.start || '', st.end || '', st.cam || '', st.h || '', st.bait || '', st.notes || '', td[s].days + (td[s].est ? ' (estimado)' : ''), offTxt(S.offsets[s])]; })])]);
  download(zipStore(files), `biotrampa_resumen_${ymd(Date.now())}.zip`);
  toast(`Tablas guardadas: ${files.length} archivos CSV en un .zip.`, 4000); };

/* ---------- Menú Exportar ---------- */
const xRun = f => () => { closePops(); f(); };
$('#x_csv').onclick = xRun(exportMainCsv);
$('#x_rt').onclick = xRun(exportRecordTable);
$('#x_dp').onclick = xRun(exportCamtrapDP);
$('#x_merge').onclick = xRun(() => $('#filecsv').click());
$('#x_kml').onclick = xRun(exportKml);
// 1.4.40: coordenadas completas, redondeadas (2 o 1 decimal) o sin ellas en el registro, camtrapR y Camtrap DP
const xcMode = () => ls('bt_xcoord', 'full');
const xco = v => { const m = xcMode();
  return m === 'none' ? '' : v === '' || v == null || m === 'full' || !isFinite(+v) ? v : (+v).toFixed(+m); };
const xcPrev = () => { $('#xcoordpv').textContent = xcMode() === 'none' ? 'Ejemplo: E01 · Jaguar · 2025-03-14 · (sin latitud ni longitud)' : `Ejemplo: E01 · Jaguar · 2025-03-14 · ${xco('19.432608')}, ${xco('-99.133209')}`; };
$('#xcoord').value = xcMode();
xcPrev();
$('#xcoord').onchange = e => { sv('bt_xcoord', e.target.value);
  xcPrev(); };
// Antes de exportar para análisis: avisar si faltan datos de estaciones que esos formatos necesitan
async function missingOk(what, need) {
  await prepare(true); const sts = [...new Set(S.items.map(station))], miss = [];
  for (const s of sts) { const st = S.stations[s] || {}, f = [];
    if (need.includes('fechas') && !(st.start && st.end)) f.push('fechas de instalación y retiro');
    if (need.includes('gps') && !stCoords(s)) f.push('coordenadas');
    if (f.length) miss.push(`· ${s}: sin ${f.join(' ni ')}`); }
  if (!miss.length) return true;
  return confirm(`${what}: a ${miss.length} estación(es) les faltan datos.\n${miss.slice(0, 8).join('\n')}${miss.length > 8 ? '\n…' : ''}\n\nSin fechas se estiman con la primera y la última foto. Puedes completarlas en Resumen → Estaciones.\n\n¿Exportar de todos modos?`);
}
async function exportKml() { // estaciones para Google Earth (sin internet: solo el archivo)
  if (!S.items.length) return toast('Abre una carpeta primero.'); await prepare(true);
  const sts = [...new Set(S.items.map(station))].sort(), pts = sts.map(s => ({ s, c: stCoords(s) })).filter(p => p.c), x = v => esc(v).replace(/'/g, '&apos;');
  if (!pts.length) return toast('Ninguna estación tiene coordenadas: escríbelas en Resumen → Estaciones o usa el GPS de sus fotos.', 6000);
  const pl = pts.map(({ s, c }) => { const sp = S.cats.filter(k => S.items.some(i => station(i) === s && hasCat(i, k))), td = trapDays(s);
    return `<Placemark><name>${x(s)}</name><description>${x(`${sp.length} especie(s): ${sp.join(', ') || '—'}. ${td.days} días-trampa${td.start ? ` (${td.start} a ${td.end})` : ''}.`)}</description><Point><coordinates>${c[1].toFixed(6)},${c[0].toFixed(6)},0</coordinates></Point></Placemark>`; }).join('\n');
  download(new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${x(projName())}</name>\n${pl}\n</Document></kml>\n`], { type: 'application/vnd.google-earth.kml+xml' }), `estaciones_${depId(projName())}.kml`);
  toast(`KML con ${pts.length} estación(es)${pts.length < sts.length ? `; ${sts.length - pts.length} sin coordenadas no se incluyeron` : ''}. Ábrelo con Google Earth o QGIS.`, 6000);
}
$('#x_dh').onclick = () => { const sp = $('#x_sp').value, occ = +$('#x_occ').value; closePops(); exportDetHist(sp, occ); };
$('#export').addEventListener('click', () => { const cur = $('#x_sp').value, cats = S.cats.filter(c => S.items.some(i => hasCat(i, c)));
  $('#x_sp').innerHTML = cats.length ? cats.map(c => `<option${c === cur ? ' selected' : ''}>${esc(c)}</option>`).join('') : '<option value="">(sin especies clasificadas)</option>'; });
/* ---------- Exportes para análisis (sin servidor) ---------- */
const isoLocal = ts => { const d = new Date(ts), o = -d.getTimezoneOffset(), sg = o >= 0 ? '+' : '-', a = Math.abs(o);
  return `${ymd(d)}T${hms(d)}${sg}${pad(Math.floor(a / 60))}:${pad(a % 60)}`; };
const plainCsv = rows => rows.map(r => r.map(v => { v = v == null ? '' : String(v);
  return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(',')).join('\r\n') + '\r\n';
const depId = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9_-]+/g, '_');
const CRC = (() => { const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0; } return t; })();
function zipStore(files) { // .zip sin compresión, hecho a mano (sin librerías)
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
  for (const [name, text] of files) { const nb = enc.encode(name), data = typeof text === 'string' ? enc.encode(text) : text;
    let c = 0xFFFFFFFF; // 1.4.15: también imágenes (Uint8Array)
    for (const x of data) c = CRC[(c ^ x) & 255] ^ (c >>> 8); c = (c ^ 0xFFFFFFFF) >>> 0;
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true);
    h.setUint16(4, 20, true);
    h.setUint16(6, 0x0800, true);
    h.setUint32(14, c, true);
    h.setUint32(18, data.length, true);
    h.setUint32(22, data.length, true);
    h.setUint16(26, nb.length, true);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true);
    ch.setUint16(4, 20, true);
    ch.setUint16(6, 20, true);
    ch.setUint16(8, 0x0800, true);
    ch.setUint32(16, c, true);
    ch.setUint32(20, data.length, true);
    ch.setUint32(24, data.length, true);
    ch.setUint16(28, nb.length, true);
    ch.setUint32(42, off, true);
    parts.push(h.buffer, nb, data); cen.push(ch.buffer, nb); off += 30 + nb.length + data.length; }
  const cs = cen.reduce((a, x) => a + (x.byteLength || x.length), 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true);
  e.setUint16(8, files.length, true);
  e.setUint16(10, files.length, true);
  e.setUint32(12, cs, true);
  e.setUint32(16, off, true);
  return new Blob([...parts, ...cen, e.buffer], { type: 'application/zip' });
}
const LIFE = { 'Adulto': 'adult', 'Juvenil': 'subadult', 'Cría': 'juvenile' }, SEXV = { 'Macho': 'male', 'Hembra': 'female' };
async function exportCamtrapDP() {
  if (!S.items.length) return toast('Abre una carpeta primero.');
  if (!(await missingOk('Camtrap DP', ['fechas', 'gps']))) return;
  const stations = [...new Set(S.items.map(station))].sort(), BASE = 'https://raw.githubusercontent.com/tdwg/camtrap-dp/1.0/';
  const dep = [['deploymentID', 'locationID', 'locationName', 'latitude', 'longitude', 'deploymentStart', 'deploymentEnd', 'cameraID', 'cameraModel', 'cameraHeight', 'baitUse', 'deploymentComments']];
  for (const s of stations) { const st = S.stations[s] || {}, c = stCoords(s), t = trapDays(s);
    dep.push([depId(s), depId(s), s, c ? xco(c[0].toFixed(6)) : '', c ? xco(c[1].toFixed(6)) : '', t.start ? isoLocal(Date.parse(t.start + 'T00:00:00')) : '', t.end ? isoLocal(Date.parse(t.end + 'T23:59:59')) : '', st.cam || '', st.cam || '', st.h ? (+st.h / 100).toFixed(2) : '', st.bait === 'Sí' ? 'true' : st.bait === 'No' ? 'false' : '', [st.notes, t.est ? 'Fechas estimadas con la primera y la última foto' : ''].filter(Boolean).join('. ')]); }
  const med = [['mediaID', 'deploymentID', 'captureMethod', 'timestamp', 'filePath', 'filePublic', 'fileName', 'fileMediatype', 'mediaComments']];
  const obs = [['observationID', 'deploymentID', 'mediaID', 'eventStart', 'eventEnd', 'observationLevel', 'observationType', 'scientificName', 'count', 'lifeStage', 'sex', 'behavior', 'individualID', 'classificationMethod', 'classifiedBy', 'classificationTimestamp', 'observationComments']];
  let nm = 0, no = 0, notime = 0; const taxa = new Map();
  for (const it of S.items) { const id = 'm' + (++nm), dId = depId(station(it)), t = isNaN(capTs(it)) ? '' : isoLocal(fixTs(it));
    if (!t) notime++;
    const ext = it.name.split('.').pop().toLowerCase(), mt = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', mp4: 'video/mp4', m4v: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm', avi: 'video/x-msvideo' }[ext] || '';
    med.push([id, dId, 'activityDetection', t, pathOf(it), 'false', it.name, mt, it.note || '']);
    for (const c of allCats(it)) { const o = (it.obs && it.obs[c]) || {}, sci = S.sci[c] || '', type = c === GH ? 'blank' : sci ? 'animal' : /sin identificar/i.test(c) ? 'unknown' : 'animal';
      if (sci) taxa.set(sci, c);
      obs.push(['o' + (++no), dId, id, t, t, 'media', type, c === GH ? '' : sci, c === GH ? '' : o.n || '', LIFE[o.age] || '', SEXV[o.sex] || '', o.beh || '', o.id || '', 'human', it.verBy || '', it.cls ? isoLocal(Date.parse(it.cls + 'T12:00:00')) : '', c === GH ? '' : c]); } }
  const pkg = { profile: BASE + 'camtrap-dp-profile.json', name: depId(projName()).toLowerCase(), title: projName(), created: new Date().toISOString(), contributors: [{ title: $('#reviewer').value || 'BioTrampa', role: 'contributor' }],
    project: { title: projName(), samplingDesign: 'opportunistic', captureMethod: ['activityDetection'], individualAnimals: S.items.some(i => Object.values(i.obs || {}).some(o => o.id)), observationLevel: ['media'] },
    taxonomic: [...taxa].map(([sci, c]) => ({ scientificName: sci, vernacularNames: { spa: c } })),
    resources: [['deployments', 'deployments-table-schema.json'], ['media', 'media-table-schema.json'], ['observations', 'observations-table-schema.json']].map(([n, sc]) => ({ name: n, path: n + '.csv', profile: 'tabular-data-resource', format: 'csv', mediatype: 'text/csv', encoding: 'utf-8', schema: BASE + sc })) };
  download(zipStore([['datapackage.json', JSON.stringify(pkg, null, 2)], ['deployments.csv', plainCsv(dep)], ['media.csv', plainCsv(med)], ['observations.csv', plainCsv(obs)]]), `camtrapdp_${depId(projName())}_${ymd(Date.now())}.zip`);
  const miss = dep.slice(1).filter(r => (!r[3] && xcMode() !== 'none') || !r[5] || !r[6]).length;
  toast(`Camtrap DP exportado: ${stations.length} estaciones, ${nm} archivos, ${no} observaciones.${miss ? ` Ojo: ${miss} estación(es) sin coordenadas o fechas (complétalas con Editar).` : ''}${notime ? ` ${notime} archivo(s) sin fecha.` : ''}`, 9000);
}
async function exportRecordTable() {
  if (!S.items.length) return toast('Abre una carpeta primero.');
  await prepare(true);
  const rows = [['Station', 'Camera', 'Species', 'ScientificName', 'DateTimeOriginal', 'Date', 'Time', 'Directory', 'FileName', 'Individuals', 'Period']];
  for (const it of S.items) { if (isNaN(capTs(it))) continue; const t = fixTs(it), p = period(it);
    for (const c of allCats(it)) { if (c === GH) continue;
      const o = (it.obs && it.obs[c]) || {};
      rows.push([station(it), camOf(it), c, S.sci[c] || '', `${ymd(t)} ${hms(t)}`, ymd(t), hms(t), [it.src.name, ...it.parts].join('/'), it.name, o.n || '', p ? PER[p] : '']); } }
  download(csvBlob(rows), `registros_camtrapR_${ymd(Date.now())}.csv`);
  toast(`Tabla de registros: ${rows.length - 1} registros (solo fotos con fecha).`, 5000);
}
async function exportDetHist(sp, occ) {
  if (!sp) return toast('No hay especies para exportar.', 3000); if (!(await missingOk('Historia de detección', ['fechas']))) return;
  const stations = [...new Set(S.items.map(station))].sort(), td = Object.fromEntries(stations.map(s => [s, trapDays(s)])), ok = stations.filter(s => td[s].start && td[s].end);
  if (!ok.length) return toast('Se necesitan fechas (de instalación y retiro o de las fotos) para la historia de detección.', 5000);
  const t0 = Math.min(...ok.map(s => Date.parse(td[s].start))), t1 = Math.max(...ok.map(s => Date.parse(td[s].end))), nOcc = Math.ceil((Math.round((t1 - t0) / DAY) + 1) / occ);
  const head = ['Estación', ...Array.from({ length: nOcc }, (_, k) => `O${k + 1} (${isoDay(t0 + k * occ * DAY)})`)], rows = [head];
  for (const s of stations) { if (!td[s].start) { rows.push([s, ...new Array(nOcc).fill('NA')]); continue; }
    const a = Date.parse(td[s].start), b = Date.parse(td[s].end), dn = downSet(s), det = new Set(S.items.filter(i => station(i) === s && hasCat(i, sp) && goodTs(i) && !suspect(i)).map(i => Math.floor((Date.parse(ymd(fixTs(i))) - t0) / DAY / occ)));
    rows.push([s, ...Array.from({ length: nOcc }, (_, k) => { let op = 0;
      for (let j = 0; j < occ; j++) { const t = t0 + (k * occ + j) * DAY;
        if (t >= a && t <= b && !dn.has(isoDay(t))) op++; } return op ? (det.has(k) ? 1 : 0) : 'NA'; })]); } // NA: la cámara no funcionó en toda la ocasión
  download(csvBlob(rows), `historia_deteccion_${depId(sp)}_${occ}d_${ymd(Date.now())}.csv`);
  toast(`Historia de detección de ${sp}: ${stations.length} estaciones × ${nOcc} ocasiones de ${occ} día(s).`, 6000);
}
// Unir CSV exportados por varias personas (sin filas repetidas)
function parseCsv(t) { t = t.replace(/^﻿/, '');
  const rows = [];
  let r = [], f = '', q = false;
  const l1 = t.split('\n')[0], D = (l1.split(';').length > l1.split(',').length) ? ';' : ','; // Excel en español separa con ;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { f += '"';
          i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true;
    else if (ch === D) { r.push(f);
      f = ''; } else if (ch === '\n') { r.push(f.replace(/\r$/, ''));
      rows.push(r);
      r = [];
      f = ''; } else f += ch; }
  if (f || r.length) { r.push(f.replace(/\r$/, '')); rows.push(r); } return rows.filter(x => x.length > 1 || x[0]); }
$('#filecsv').onchange = async e => {
  const files = [...e.target.files]; e.target.value = ''; if (files.length < 1) return;
  const head = [], data = [], per = [];
  for (const f of files) { const rows = parseCsv(await f.text());
    if (!rows.length) continue;
    const h = rows[0];
    h.forEach(c => { if (!head.includes(c)) head.push(c); });
    const sc = h.indexOf('Especie o categoría'), sps = new Set();
    for (const r of rows.slice(1)) { const o = { 'Archivo de origen': f.name };
      h.forEach((c, i) => o[c] = r[i] || '');
      data.push(o);
      if (sc >= 0 && r[sc]) sps.add(r[sc]); }
    per.push({ n: f.name, rows: rows.length - 1, sps }); }
  // Vista previa: filas por archivo y especies que se escriben casi igual (p. ej. "Zorra gris" y "zorra Gris") para que se unifiquen antes
  const all = new Map();
  per.forEach(p => p.sps.forEach(s => { const k = norm(s).replace(/\s+/g, ' ').trim();
    if (!all.has(k)) all.set(k, new Set());
    all.get(k).add(s); }));
  const near = [...all.values()].filter(v => v.size > 1).map(v => [...v].join(' / ')), only = [...all.entries()].filter(([k]) => per.filter(p => [...p.sps].some(s => norm(s).replace(/\s+/g, ' ').trim() === k)).length === 1 && per.length > 1).map(([, v]) => [...v][0]);
  if (!confirm(`Se unirán ${files.length} archivo(s):\n${per.map(p => `· ${p.n}: ${p.rows} fila(s)`).join('\n')}${near.length ? `\n\nEspecies escritas distinto (quedarán separadas): ${near.slice(0, 6).join('; ')}` : ''}${only.length ? `\n\nEspecies que solo aparecen en un archivo: ${only.slice(0, 8).join(', ')}${only.length > 8 ? '…' : ''}` : ''}\n\n¿Continuar?`)) return;
  const KEY = ['Nombre original', 'Carpeta de origen', 'Fecha de captura (EXIF)', 'Hora de captura (EXIF)', 'Especie o categoría'], seen = new Set(), out = [[...head, 'Archivo de origen']];
  let dup = 0;
  for (const o of data) { const k = KEY.every(c => head.includes(c)) ? KEY.map(c => o[c]).join('|') : head.map(c => o[c]).join('|');
    if (seen.has(k)) { dup++;
      continue; } seen.add(k);
    out.push([...head.map(c => o[c] || ''), o['Archivo de origen']]); }
  download(csvBlob(out), `biotrampa_registros_unidos_${ymd(Date.now())}.csv`);
  toast(`Registros unidos: ${out.length - 1} filas de ${files.length} archivo(s); ${dup} fila(s) repetida(s) omitida(s).`, 8000);
};

/* ---------- Lista de especies compartible ---------- */
const spExport = () => { download(new Blob([JSON.stringify({ app: 'BioTrampa', tipo: 'lista de especies', fantasmas: GH, especies: S.cats.map(c => ({ nombre: c, cientifico: S.sci[c] || '', tecla: keyOf(c) })) }, null, 2)], { type: 'application/json' }), 'biotrampa_especies.json');
  toast('Lista de especies exportada. Compártela para que todos usen los mismos nombres.', 4000); };
const spImport = () => $('#fileimp').click();
function loadExampleList(quiet) { // se agregan las que falten, al final; las que ya tienes conservan su lugar y su tecla
  if (!quiet && !confirm(`Se agregarán las especies de la lista de ejemplo que no tengas (${NE_LIST.length} en total, con su nombre científico). Las que ya tienes se conservan con sus teclas. ¿Continuar?`)) return;
  let n = 0;
  for (const [c, sci] of NE_LIST) { const ex = S.cats.find(x => folder(x).toLowerCase() === folder(c).toLowerCase());
    if (!ex) { S.cats.push(c);
      S.created[c] = Date.now() + n;
      n++; } if (sci && !S.sci[ex || c]) S.sci[ex || c] = sci; }
  sv('bt_cats', S.cats); sv('bt_sci', S.sci); sv('bt_created', S.created); saveReg(); renderSide(); if (S.cur) show(S.cur);
  toast(n ? `Lista de ejemplo: ${n} especie(s) nuevas. Ahora tienes ${S.cats.length}. Las de la décima en adelante usan letras.` : 'Ya tenías todas las especies de la lista de ejemplo.', 6000);
}
$('#fileimp').onchange = async e => { const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  let j;
  try { j = JSON.parse(await f.text()); } catch (x) { return toast('El archivo no es una lista de especies válida.', 4000); }
  const list = (j.especies || []).filter(x => x && x.nombre && folder(x.nombre));
  if (!list.length) return toast('El archivo no tiene especies.', 4000);
  if (!confirm(`Se cargarán ${list.length} especies en el orden del archivo (con sus nombres científicos y teclas). Las especies que ya tienes y no están en la lista se conservan al final. ¿Continuar?`)) return;
  const names = list.map(x => x.nombre.trim()), rest = S.cats.filter(c => !names.some(n => folder(n).toLowerCase() === folder(c).toLowerCase()));
  S.cats = [...names.filter(n => n.toLowerCase() !== GH.toLowerCase()), ...rest];
  for (const x of list) { if (x.cientifico) S.sci[x.nombre.trim()] = x.cientifico;
    if (x.tecla && /^[A-Z]$/.test(x.tecla) && LETTERS.includes(x.tecla)) S.keys[x.nombre.trim()] = x.tecla; }
  sv('bt_cats', S.cats);
  sv('bt_sci', S.sci);
  sv('bt_keys', S.keys);
  saveReg();
  renderSide();
  if (S.cur) show(S.cur);
  toast(`Lista cargada: ${S.cats.length} especies.`, 4000); };

// Imprimir el resumen con portada y gráficas; en la ventana de impresión se puede elegir «Guardar como PDF»
/* 1.4.33: el Resumen impreso es un anexo para entregar con un reporte: método, tablas numeradas, una figura, sin colores */
function sumReport() { const { stations, cats, val, td, tdTot, evs, its } = sumData, ev = evMin(), es = n => n.toLocaleString('es-MX', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 });
  const D = t => new Date(t).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }), pts = its.filter(goodTs).map(fixTs), sp = cats.filter(c => val('e', c, null)).sort((a, b) => val('e', b, null) - val('e', a, null));
  const nm = c => S.sci[c] ? `<i>${esc(S.sci[c])}</i>` : esc(c);
  let nt = 0;
  const tab = (cap, body, note = '') => `<p class="rtc"><b>Tabla ${++nt}.</b> ${cap}</p><table class="rtb">${body}</table>${note ? `<p class="rfn">${note}</p>` : ''}`;
  let h = `<p class="rkick">Anexo</p><h1>Resultados del monitoreo con cámaras trampa</h1><p class="rmeta">${esc(projName())}${pts.length ? ` · ${D(minOf(pts))} al ${D(maxOf(pts))}` : ''}</p>
  <h2>Método</h2><p>Se instalaron ${stations.length} estaciones de fototrampeo que funcionaron un total de ${es(tdTot)} días-trampa. ${ev ? `Se consideraron independientes los registros de una misma especie en una misma estación separados por al menos ${ev} minutos.` : 'Cada fotografía se consideró un registro independiente.'} El índice de abundancia relativa (IAR) se calculó como el número de eventos independientes por cada 100 días-trampa, y la ocupación naive como la proporción de estaciones con al menos un registro de la especie.</p>
  <h2>Resultados</h2><p>Se obtuvieron ${es(its.length)} fotografías, de las cuales ${es(evs.length)} corresponden a eventos independientes de ${sp.length} especie(s).</p>`;
  h += tab('Especies registradas, eventos independientes, índice de abundancia relativa (IAR, eventos/100 días-trampa) y ocupación naive.', `<tr><th class="l">Especie</th><th class="l">Nombre común</th><th>Eventos</th><th>IAR</th><th>Ocupación naive</th></tr>`
    + sp.map(c => `<tr><td class="l">${nm(c)}</td><td class="l">${esc(c)}</td><td>${val('e', c, null)}</td><td>${val('r', c, null) == null ? '—' : val('r', c, null).toFixed(2)}</td><td>${(stations.filter(s => val('e', c, s)).length / stations.length).toFixed(2)}</td></tr>`).join(''));
  const wide = stations.length > 10; // shortcut: con más de 10 estaciones la tabla se gira (estaciones en filas) para que quepa en la hoja
  h += tab('Eventos independientes por especie y estación.', wide
    ? `<tr><th class="l">Estación</th>${sp.map(c => `<th>${nm(c)}</th>`).join('')}<th>Total</th></tr>${stations.map(s => `<tr><td class="l">${esc(s)}</td>${sp.map(c => `<td>${val('e', c, s) || '—'}</td>`).join('')}<td>${val('e', null, s)}</td></tr>`).join('')}<tr class="tot"><td class="l">Total</td>${sp.map(c => `<td>${val('e', c, null)}</td>`).join('')}<td>${evs.length}</td></tr>`
    : `<tr><th class="l">Especie</th>${stations.map(s => `<th>${esc(s)}</th>`).join('')}<th>Total</th></tr>${sp.map(c => `<tr><td class="l">${nm(c)}</td>${stations.map(s => `<td>${val('e', c, s) || '—'}</td>`).join('')}<td>${val('e', c, null)}</td></tr>`).join('')}<tr class="tot"><td class="l">Total</td>${stations.map(s => `<td>${val('e', null, s)}</td>`).join('')}<td>${evs.length}</td></tr>`);
  const hr = new Array(24).fill(0), dated = evs.filter(e => !e.nodate);
  dated.forEach(e => hr[new Date(e.t).getHours()]++);
  const mx = Math.max(1, ...hr);
  if (dated.length) h += `<svg class="rfig" viewBox="0 0 480 130" role="img" aria-label="Eventos por hora">${hr.map((v, i) => `<rect x="${30 + i * 18.5}" y="${110 - v / mx * 100}" width="14" height="${v / mx * 100}"><title>${pad(i)}:00 · ${v}</title></rect>`).join('')}<line x1="28" x2="476" y1="110" y2="110"/><text x="24" y="14" text-anchor="end">${mx}</text><text x="24" y="110" text-anchor="end">0</text>${[0, 6, 12, 18, 23].map(i => `<text x="${37 + i * 18.5}" y="124" text-anchor="middle">${pad(i)}:00</text>`).join('')}</svg><p class="rtc"><b>Figura 1.</b> Distribución horaria de los eventos independientes de todas las especies (n = ${es(dated.length)}).</p>`;
  let est = 0, gps = 0;
  const row = s => { const st = S.stations[s] || {}, c = stCoords(s);
    if (td[s].est) est++;
    if (c && c[2]) gps++;
    const g = c && c[2] ? '†' : '';
    return `<tr><td class="l">${esc(s)}</td><td>${esc(st.start || '—')}</td><td>${esc(st.end || '—')}</td><td>${td[s].days || '—'}${td[s].est ? '*' : ''}</td><td>${c ? c[0].toFixed(5) + g : '—'}</td><td>${c ? c[1].toFixed(5) + g : '—'}</td><td class="l">${esc(st.cam || '—')}</td></tr>`; };
  const rows = stations.map(row).join('');
  h += tab('Estaciones de muestreo: periodo de operación, esfuerzo y ubicación (grados decimales).', `<tr><th class="l">Estación</th><th>Instalación</th><th>Retiro</th><th>Días-trampa</th><th>Latitud</th><th>Longitud</th><th class="l">Cámara</th></tr>${rows}<tr class="tot"><td class="l">Total</td><td></td><td></td><td>${es(tdTot)}</td><td></td><td></td><td></td></tr>`,
    [est ? '* Días-trampa estimados con la primera y la última fotografía.' : '', gps ? '† Coordenadas tomadas del GPS de las fotografías.' : ''].filter(Boolean).join(' '));
  const by = new Map();
  for (const it of its) for (const c of allCats(it)) { const o = it.obs && it.obs[c];
    if (!o || !o.id) continue;
    const r = by.get(o.id) || { c, n: 0, st: new Set(), d: new Set() };
    r.n++;
    r.st.add(station(it));
    if (goodTs(it)) r.d.add(ymd(fixTs(it)));
    by.set(o.id, r); }
  if (by.size) { const ids = [...by.keys()].sort();
    h += `<p>Se identificaron ${ids.length} individuo(s) en ${es(ids.reduce((a, k) => a + by.get(k).n, 0))} fotografías; ${ids.filter(k => by.get(k).d.size >= 2).length} se registraron en dos días o más.</p>` + tab('Individuos identificados por su patrón de marcas.', `<tr><th class="l">Individuo</th><th class="l">Especie</th><th class="l">Sexo</th><th>Fotos</th><th>Estaciones</th><th>Días con registro</th></tr>`
      + ids.map(k => { const r = by.get(k), d = S.ind.list[k] || {};
        return `<tr><td class="l">${esc(k)}${d.nombre ? ` «${esc(d.nombre)}»` : ''}</td><td class="l">${nm(r.c)}</td><td class="l">${esc(d.sexo || 'Sin dato')}</td><td>${r.n}</td><td>${r.st.size}</td><td>${r.d.size}</td></tr>`; }).join('')); }
  return h; }
$('#sumprint').onclick = () => { const box = $('#printrep');
  box.innerHTML = sumReport();
  let st = $('#rep_css');
  if (!st) { st = document.createElement('style');
    st.id = 'rep_css';
    document.head.appendChild(st); }
  const q = JSON.stringify, m = 'font:8pt "Plus Jakarta Sans",sans-serif;color:#5e635f'; // encabezado y pie en cada hoja (Chrome 131 o más nuevo)
  st.textContent = `@page{size:letter;margin:20mm 18mm 18mm;@top-left{content:${q(projName())};${m}}@top-right{content:"Resultados de fototrampeo";${m}}@bottom-left{content:${q('Generado con BioTrampa el ' + new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }))};${m}}@bottom-right{content:"Página " counter(page) " de " counter(pages);${m}}}`;
  document.body.classList.add('printrep');
  print();
  setTimeout(() => { document.body.classList.remove('printrep');
    box.innerHTML = '';
    st.textContent = ''; }, 500); };
renderSide();

/* ---------- Tutorial guiado ---------- */
const TOUR = {
  main: [
    [null, 'Bienvenida a BioTrampa', 'Un recorrido corto por la pantalla. Avanza con Siguiente o la flecha →; sal con Esc. Hay más recorridos (clasificar rápido, el visor, resumen y exportar) en el botón <b>Tutorial</b>.'],
    ['#open2', 'Nuevo proyecto', 'Elige la carpeta de <b>una cámara o estación</b>: todo lo que tenga dentro es de esa estación. También puedes <b>arrastrar las carpetas</b> a la ventana. Chrome pide permiso para editar: es necesario para mover las fotos a <b>Clasificadas/Especie</b>, dentro de su propia carpeta.'],
    ['#hlast', 'Tu último proyecto', '<b>Continuar</b> lleva la galería a la foto donde te quedaste. <b>Agregar cámara</b> suma otra estación a ese proyecto. Tus demás proyectos están abajo, con su avance.'],
    ['#projbtn', 'Proyecto', 'Clic en el nombre para ver sus estaciones (renombrar, cámaras en par, quitar) o abrir otro proyecto.'],
    ['#stbox', 'Estaciones', 'Clic en una para ver solo sus fotos; el <b>+</b> agrega otra cámara. Con <b>…</b> o clic derecho escribes sus datos: coordenadas, fechas de instalación y retiro (para los días-trampa), cámara, altura y cebo.'],
    ['#cats', 'Especies', 'Cada una con su tecla. Clic para ver sus fotos. Con el orden «Orden de las teclas» puedes <b>arrastrar</b> para cambiar cuáles usan 1-9. Con <b>…</b> o clic derecho: renombrar, nombre científico, tecla o eliminar. El <b>…</b> del título importa, exporta u ordena la lista.'],
    ['.sfoot', 'Avance y herramientas', 'Cuántas fotos llevas y el tiempo restante a tu ritmo. Abajo: tutorial, <b>atajos de teclado</b> (también con ?), modo oscuro y <b>ajustes</b>.'],
    ['#vhead', 'Buscar, filtrar, resumen y exportar', 'Busca por nombre, especie, nota o ID. <b>Filtrar</b> tiene la hora (día, crepúsculo, noche), la fase lunar y otros estados. <b>Resumen</b> y <b>Exportar</b> están a la derecha.'],
    ['#ftabs', 'Pestañas', 'Todas, pendientes, clasificadas, marcadas para revisar, con cuántas hay. A la derecha cambias el orden y las ráfagas.'],
    ['#gal', 'Galería', 'Clic en una foto para abrirla. Con el teclado: <b>flechas</b> para moverte, <b>Enter</b> para abrir y la <b>tecla de la especie</b> para clasificar sin abrirla. Clic derecho: clasificar, marcar o separar una ráfaga. El tamaño se cambia con <b>Ctrl + rueda</b>.'],
    [null, '¡Listo!', 'Al abrir una foto por primera vez verás el recorrido del visor. Si te pierdes, pulsa <b>?</b> para ver los atajos.']],
  classify: [
    [null, 'Clasificar rápido', 'Tres maneras de clasificar miles de fotos sin perder tiempo.'],
    ['#gal', '1. Desde la galería', 'Muévete con las <b>flechas</b> y pulsa la <b>tecla de la especie</b> (1-9, letras, F para Fantasmas). Ctrl/Cmd+A selecciona todas las visibles y una tecla las clasifica juntas.'],
    ['#ftabs', '2. Solo lo que falta', 'Abre la pestaña <b>Pendientes</b>. En el visor, <b>Espacio</b> salta a la siguiente pendiente.'],
    ['#viewbtn', '3. Ráfagas', 'Con las ráfagas agrupadas, las fotos seguidas de la misma cámara se clasifican juntas. Clic derecho en una miniatura separa una ráfaga mal agrupada.']], // 1.4.12: se quitó el paso de «Probablemente vacías»
  viewer: [
    [null, 'El visor', 'Aquí clasificas una foto a la vez. <b>‹ Galería</b> o Esc te regresan.'],
    ['#lbcats', 'Clasificar', 'Clic en la especie o su tecla. La foto se mueve a <b>Clasificadas/Especie</b>. <b>Shift+tecla</b> anota una especie adicional (la foto no se copia). <b>Espacio</b>: siguiente pendiente.'],
    ['#lbmore', 'Más especies', 'Si tu lista no cabe, aquí están las demás (tecla <b>/</b>): escribe, elige con las flechas y Enter clasifica. Si no existe, la <b>creas</b> desde aquí.'],
    ['#vtools', 'Comparar y marcar', '<b>Comparar</b> con la foto anterior de la cámara (mantén C) y <b>marcar</b> para revisar (M). Deshacer está a la izquierda.'],
    ['#imgbtn', 'Imagen', 'Zoom, brillo y contraste, <b>ajuste automático</b> para fotos oscuras o infrarrojas, <b>recordarlo para toda la estación</b> y la lupa (L).'],
    ['#morebtn', 'Más opciones', 'Reproducir la ráfaga (P), solo foto (H), modo revisor (Enter verifica, Retroceso rechaza) y corregir la hora de la cámara.'],
    ['#obsbtn', 'Observación', 'Individuos (↑ ↓), sexo, edad, comportamiento, ID del individuo, nota (N) y los datos de la foto. <b>R</b> repite los datos de la foto anterior; <b>Guardar como dato rápido</b> crea un botón para repetir la combinación.']],
  results: [
    ['#sumbtn', 'Resumen', 'Especies, eventos independientes, días-trampa y abundancia relativa por estación, horas de actividad y la tabla de estaciones (las fechas y coordenadas se escriben ahí mismo). Se imprime o se guarda en PDF con portada.'],
    ['#export', 'Exportar', 'El <b>registro completo</b> para Excel, la tabla para <b>camtrapR</b>, <b>Camtrap DP</b> (GBIF, Agouti), <b>historias de detección</b> para modelos de ocupación, las estaciones para <b>Google Earth</b> (KML) y <b>unir registros</b> de varias personas.'],
    ['#setbtn', 'Ajustes', 'Eventos independientes (30 min por defecto), datos del proyecto que se copian al CSV e incluir pendientes al exportar.']]
};
let tour = null;
function startTour(kind) {
  closeOver(true);
  closePops();
  const steps = TOUR[kind].filter(([sel]) => { if (!sel) return true;
    const el = $(sel);
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && !el.closest('[hidden]'); });
  tour = { kind, steps, i: 0 }; $('#tournocb').checked = false; $('#tour').hidden = false; tourShow();
}
function tourRect(el) { /* parte visible del elemento, recortada a su panel con scroll y a la ventana */
  const r = el.getBoundingClientRect(), sc = el.closest('aside,#gal'), c = sc && sc !== el ? sc.getBoundingClientRect() : { top: 0, bottom: innerHeight, left: 0, right: innerWidth };
  const top = Math.max(r.top, c.top, 0), bottom = Math.min(r.bottom, c.bottom, innerHeight);
  return { left: r.left, right: r.right, width: r.width, top, bottom: Math.max(top, bottom), height: Math.max(0, bottom - top) };
}
function tourShow(scroll = true) {
  const [sel, title, txt] = tour.steps[tour.i], hole = $('#tourhole'), box = $('#tourbox');
  if (sel && scroll) $(sel).scrollIntoView({ block: 'nearest', inline: 'nearest' });
  $('#tourtxt').innerHTML = `<h3>${title}</h3><p>${txt}</p>`; $('#tourn').textContent = `${tour.i + 1} de ${tour.steps.length}`;
  $('#tournomore').hidden = tour.i > 0 || !(tour.kind === 'main' || tour.kind === 'viewer');
  $('#tourprev').disabled = tour.i === 0; $('#tournext').textContent = tour.i === tour.steps.length - 1 ? 'Terminar' : 'Siguiente';
  if (sel) { const r = tourRect($(sel)), m = 6;
    Object.assign(hole.style, { left: r.left - m + 'px', top: r.top - m + 'px', width: r.width + 2 * m + 'px', height: Math.min(r.height, innerHeight - 20) + 2 * m + 'px', display: 'block' });
    const bw = Math.min(380, innerWidth - 24), below = r.bottom + 16 + 200 < innerHeight, left = Math.max(12, Math.min(r.left, innerWidth - bw - 12));
    Object.assign(box.style, { left: left + 'px', top: (below ? r.bottom + 14 : Math.max(12, r.top - 14 - box.offsetHeight)) + 'px', transform: 'none', width: bw + 'px' }); }
  else { hole.style.display = 'none';
    Object.assign(box.style, { left: '50%', top: '30%', transform: 'translateX(-50%)', width: Math.min(440, innerWidth - 24) + 'px' }); }
  if (sel && !(r => r.bottom + 16 + 200 < innerHeight)(tourRect($(sel)))) requestAnimationFrame(() => { const r = tourRect($(sel));
    box.style.top = Math.max(12, r.top - 14 - box.offsetHeight) + 'px'; });
}
function tourGo(d) { if (!tour) return;
  const n = tour.i + d;
  if (n < 0) return;
  if (n >= tour.steps.length) return endTour(true);
  tour.i = n;
  tourShow(); }
function endTour(done) { if (!tour) return;
  // 1.4.40: si se salta sin marcar «No volver a mostrar», el recorrido automático vuelve a salir la próxima vez
  if ((done === true || $('#tournocb').checked) && (tour.kind === 'main' || tour.kind === 'viewer')) sv(tour.kind === 'main' ? 'bt_tour1' : 'bt_tour2', true);
  $('#tour').hidden = true;
  tour = null; }
$('#tournext').onclick = () => tourGo(1); $('#tourprev').onclick = () => tourGo(-1); $('#tourskip').onclick = () => endTour();
$('#tourreset').onclick = () => { ['bt_tour1', 'bt_tour2'].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
  toast('Los recorridos volverán a abrirse solos.', 2500); };
document.querySelectorAll('#tourmenu [data-tour]').forEach(b => b.onclick = () => { closePops();
  const k = b.dataset.tour;
  if (k === 'viewer' && $('#lb').hidden) { const f = S.view[0];
    if (!f) return toast('Agrega una estación para ver el visor.', 3000);
    show(f);
    setTimeout(() => startTour('viewer'), 450); } else startTour(k); });
addEventListener('resize', () => { if (tour) tourShow(false); });
/* Durante el tutorial se puede desplazar el panel lateral o la galería con la rueda o el trackpad */
$('#tour').addEventListener('wheel', e => {
  if (!tour) return; e.preventDefault();
  let el = document.elementsFromPoint(e.clientX, e.clientY).find(x => !x.closest('#tour'));
  while (el && el !== document.body) { const cs = getComputedStyle(el);
    if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight) break;
    el = el.parentElement; }
  if (!el || el === document.body) { const s = tour.steps[tour.i][0]; el = s && $(s) ? $(s).closest('aside,#gal') : $('aside'); }
  if (el) el.scrollBy({ top: e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY, left: e.deltaX });
}, { passive: false });
document.addEventListener('scroll', () => { if (tour) requestAnimationFrame(() => tour && tourShow(false)); }, true);
if (!ls('bt_tour1', false)) setTimeout(() => { if ($('#tour').hidden) startTour('main'); }, 700);

/* ---------- Mover o solo etiquetar ---------- */
const noMove = () => S.ro; // las fotos siempre se mueven, salvo en modo solo lectura
$('#adv').checked = ls('bt_adv', true);
$('#adv').onchange = e => { sv('bt_adv', e.target.checked);
  e.target.blur();
  toast(e.target.checked ? 'Al clasificar pasarás a la siguiente foto.' : 'Al clasificar te quedarás en la misma foto.', 4000); };
// Chrome pregunta antes de salir si se está moviendo una foto o guardando el registro (el registro podría quedar sin el origen de esa foto), o si hay etiquetas sin guardar (solo lectura)
addEventListener('beforeunload', e => { if (S.busy || regRun || S.items.some(i => i.tagOnly)) { e.preventDefault();
    e.returnValue = ''; } });

/* 1.4.12: con el ratón no queda el borde morado en el último botón pulsado; vuelve al usar Tab (teclado) */
addEventListener('pointerdown', () => document.body.classList.add('mouse'), true);
addEventListener('keydown', e => { if (e.key === 'Tab') document.body.classList.remove('mouse'); }, true);
/* ---------- Panel lateral: ocultar/mostrar y cambiar ancho (arrastrando el borde) ---------- */
const root = $('aside'), rz = $('#rz'); // --sw vive en el panel: cambiarlo no recalcula los estilos de toda la página
root.style.setProperty('--sw', ls('bt_sw', 280) + 'px');
function setSide(on, keep = true) { if (keep) S.sideAuto = false;
  /* lo que tú decides con el botón se respeta */ document.body.classList.toggle('noside', !on);
  $('#side').setAttribute('aria-expanded', on);
  if (keep) sv('bt_side', on);
  if (!$('#lb').hidden) setTimeout(useFull, 0); }
setSide(innerWidth > 760 && ls('bt_side', true), false);
$('#side').onclick = () => setSide(document.body.classList.contains('noside')); $('#side2').onclick = () => setSide(true);
let wide = innerWidth > 760; // al estrechar la ventana el panel se pliega solo (sin cambiar la preferencia guardada)
addEventListener('resize', () => { const w = innerWidth > 760; if (w !== wide) { wide = w; setSide(w && ls('bt_side', true), false); } });
const swNow = () => parseInt(getComputedStyle(root).getPropertyValue('--sw')) || 280;
/* Cambiar el ancho del panel: un cambio por cuadro como máximo; la galería se mantiene anclada a la foto que estabas viendo
   (sin saltos hacia arriba o abajo) y, mientras dura el arrastre, no se generan miniaturas ni se procesan efectos de las tarjetas. */
let rzAnchor = null;
function galAnchor() { // la primera tarjeta visible arriba de la galería (sin recorrer las miles de tarjetas)
  const g = $('#gal').getBoundingClientRect();
  for (const dy of [12, 40, 80, 140]) for (const dx of [20, 80, 160]) { const el = document.elementFromPoint(g.left + dx, g.top + dy), c = el && el.closest && el.closest('#grid .card');
    if (c) return { c, off: c.getBoundingClientRect().top - g.top }; }
  return null; }
rz.onpointerdown = e => { if (e.button !== 0) return;
  e.preventDefault();
  try { rz.setPointerCapture(e.pointerId); } catch (x) {} rzOn = true;
  rzAnchor = galAnchor();
  document.body.classList.add('drag', 'rzdrag');
  rz.classList.add('on'); };
let rzX = null; rz.onpointermove = e => { if (!rz.hasPointerCapture(e.pointerId)) return; const go = rzX === null; rzX = e.clientX;
  if (go) requestAnimationFrame(() => { const v = Math.max(220, Math.min(520, Math.round(rzX - root.getBoundingClientRect().left)));
    rzX = null;
    if (v === swNow()) return;
    root.style.setProperty('--sw', v + 'px');
    if (rzAnchor && rzAnchor.c.isConnected) { const gal = $('#gal'), d = rzAnchor.c.getBoundingClientRect().top - gal.getBoundingClientRect().top - rzAnchor.off;
      if (Math.abs(d) >= 1) gal.scrollTop += d; } }); };
/* El arrastre SIEMPRE termina: al soltar, si el navegador pierde el ratón (soltar fuera de la ventana, cambiar de ventana, un menú del sistema, Esc)
   o si llega un movimiento sin el botón apretado. Antes, si se perdía el «soltar», la galería se quedaba sin responder a los clics. */
function rzEnd() { document.body.classList.remove('rzdrag');
  if (!dragCat) document.body.classList.remove('drag');
  rz.classList.remove('on');
  if (!rzOn) return;
  rzOn = false;
  rzAnchor = null;
  rzX = null;
  sv('bt_sw', swNow());
  pump(); }
rz.onpointerup = rz.onpointercancel = rz.onlostpointercapture = rzEnd;
addEventListener('pointerup', rzEnd, true);
addEventListener('pointercancel', rzEnd, true);
addEventListener('blur', rzEnd);
addEventListener('contextmenu', rzEnd, true);
document.addEventListener('visibilitychange', rzEnd); document.addEventListener('mouseleave', e => { if (rzOn && !e.buttons) rzEnd(); });
addEventListener('pointermove', e => { if (rzOn && e.buttons === 0) rzEnd(); }, true);
addEventListener('keydown', e => { if (rzOn && e.key === 'Escape') rzEnd(); }, true);
addEventListener('pointerdown', e => { if (e.target !== rz && (rzOn || document.body.classList.contains('rzdrag'))) rzEnd(); }, true); // último recurso: cualquier clic destraba
rz.ondblclick = () => { root.style.setProperty('--sw', '280px'); sv('bt_sw', 280); };
addEventListener('resize', () => { if (!$('#lb').hidden) useFull(); });
watchAnim(document.querySelectorAll('#lb, .over, .popbox, #toast, #multi'));
// Estado inicial de la pantalla (sin proyecto abierto)
setViewer(false); updTitle(); renderChips();

/* ---------- Prueba (abre index.html#test y mira la consola) ----------
   Mueve una foto FALSA a Clasificadas/Coyote y la devuelve, dentro del almacenamiento privado del navegador. No toca tus carpetas. */
async function selfCheck() {
  const root = await navigator.storage.getDirectory(), n = 'bt_prueba', fail = [];
  try { await root.removeEntry(n, { recursive: true }); } catch (e) {}
  try {
    const top = await root.getDirectoryHandle(n, { create: true }), d = await top.getDirectoryHandle('DCIM', { create: true });
    const fh = await d.getFileHandle('IMG_1.JPG', { create: true }), w = await fh.createWritable();
    await w.write(new Uint8Array(1234));
    await w.close();
    const it = newItem('IMG_1.JPG', fh, d, ['DCIM'], { h: top, name: n, label: n, reg: {} });
    await moveItem(it, 'Coyote');
    if (it.parts.join('/') !== ROOT + '/Coyote' || (await it.h.getFile()).size !== 1234 || await exists(d, 'IMG_1.JPG')) fail.push('clasificar (mover a Clasificadas/Coyote)');
    await moveBack(it);
    if (it.parts.join('/') !== 'DCIM' || it.name !== 'IMG_1.JPG' || (await it.h.getFile()).size !== 1234) fail.push('desmarcar (volver a DCIM)');
    { // mismo nombre en dos carpetas: no se pisan en Clasificadas/Coyote y cada una vuelve a la suya
      const d2 = await d.getDirectoryHandle('B', { create: true }), f2 = await d2.getFileHandle('IMG_1.JPG', { create: true }), w2 = await f2.createWritable();
      await w2.write(new Uint8Array(999));
      await w2.close();
      const it2 = newItem('IMG_1.JPG', f2, d2, ['DCIM', 'B'], it.src);
      await moveItem(it, 'Coyote'); await moveItem(it2, 'Coyote');
      if (it2.name !== 'IMG_1_1.JPG' || (await it.h.getFile()).size !== 1234 || (await it2.h.getFile()).size !== 999) fail.push('nombres repetidos en Clasificadas');
      await moveBack(it2); await moveBack(it);
      if (it.parts.join('/') !== 'DCIM' || it2.parts.join('/') !== 'DCIM/B' || it2.name !== 'IMG_1.JPG' || (await it2.h.getFile()).size !== 999) fail.push('nombres repetidos: volver cada una a su carpeta'); }
    { // 1.4.39: nota de estación ocupada: la de otra computadora avisa; la propia y la vieja (más de 10 min) no
      const put = async j => { const w = await (await top.getFileHandle(LOCK, { create: true })).createWritable(); await w.write(JSON.stringify(j)); await w.close(); };
      await put({ id: 'otra', nombre: 'Ana', desde: Date.now(), latido: Date.now() }); const a = await lockOf(top);
      await put({ id: DEV, latido: Date.now() }); const b = await lockOf(top);
      await put({ id: 'otra', latido: Date.now() - LOCK_MS - 1000 }); const c = await lockOf(top);
      if (!a || a.nombre !== 'Ana' || b || c) fail.push('aviso de estación ocupada'); }
    { // fila de especies del visor: de 40 especies falsas caben máx. 9 en 1 renglón y el resto se cuenta en «Más especies»
      const lb = $('#lb'), row = $('#lbcats'), more = $('#lbmore'), mp = more.parentNode, mn = more.nextSibling, was = lb.hidden, keep = [...row.childNodes];
      lb.hidden = false;
      row.textContent = '';
      for (let i = 0; i < 40; i++) { const b = document.createElement('button');
        b.dataset.cat = 'x' + i;
        b.innerHTML = `<kbd>1</kbd><span>Especie de prueba ${i}</span>`;
        row.appendChild(b); }
      row.appendChild(more);
      fitCats();
      const vis = [...row.querySelectorAll(':scope > button')].filter(b => !b.hidden), lines = new Set([...vis, more].map(b => b.offsetTop)).size;
      if (lines > 1 || vis.length > 9 || !$('#lbmorebtn').textContent.startsWith(String(40 - vis.length))) fail.push(`fila de especies (${lines} renglones, ${$('#lbmorebtn').textContent})`);
      row.textContent = ''; keep.forEach(k => row.appendChild(k)); mp.insertBefore(more, mn); lb.hidden = was; }
  } catch (e) { fail.push('error: ' + e.message); }
  try { await root.removeEntry(n, { recursive: true }); } catch (e) {}
  console[fail.length ? 'error' : 'info']('selfCheck: ' + (fail.length ? 'FALLA ' + fail.join('; ') : 'todo bien (mover y devolver)'));
  return fail;
}
