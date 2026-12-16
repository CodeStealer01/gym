'use strict';
/* =========================================================
   Gym · app de entrenos de Alejandro
   Datos guardados solo en este dispositivo (localStorage).
   ========================================================= */

// ---------- Rutina ----------
const ROUTINE = [
  { k: 'L', name: 'Lunes', title: 'Pecho.', groups: 'Pecho · Hombro · Tríceps · Abdomen', ex: [
    { name: 'PB inclinado', g: 'Pecho', range: [6, 10], variants: [
      { name: 'Smith', kind: 'barra' }, { name: 'Mancuernas', kind: 'mancuerna' }, { name: 'Barra', kind: 'barra' }] },
    { name: 'Contractora', g: 'Pecho', range: [10, 15], kind: 'maquina' },
    { name: 'Press militar', g: 'Hombro', range: [6, 10], variants: [
      { name: 'Smith', kind: 'barra' }, { name: 'Mancuernas', kind: 'mancuerna' }] },
    { name: 'Elevaciones laterales', g: 'Hombro', range: [12, 15], kind: 'mancuerna', sets: 4 },
    { name: 'Extensión sobre cabeza a dos brazos', g: 'Tríceps', range: [10, 15], kind: 'maquina' },
    { name: 'Crunch', g: 'Abdomen', range: [10, 15], variants: [
      { name: 'Polea', title: 'Crunch en polea', kind: 'maquina' }, { name: 'Máquina', title: 'Crunch en máquina', kind: 'maquina' }] }] },
  { k: 'M', name: 'Martes', title: 'Espalda.', groups: 'Espalda · Bíceps · Braquial', ex: [
    { name: 'Remo inclinado', g: 'Espalda', range: [6, 10], variants: [
      { name: 'Barra', title: 'Remo con barra', kind: 'barra' }, { name: 'Smith', title: 'Remo en Smith', kind: 'barra' }, { name: 'Mancuernas', title: 'Remo con mancuernas', kind: 'mancuerna' }] },
    { name: 'Jalón agarre largo', g: 'Espalda', range: [8, 12], kind: 'maquina' },
    { name: 'Jalón agarre corto', g: 'Espalda', range: [8, 12], kind: 'maquina' },
    { name: 'Remo sentado unilateral', g: 'Espalda', range: [8, 12], kind: 'maquina' },
    { name: 'Barra Z o curl', g: 'Bíceps', range: [8, 12], variants: [
      { name: 'Barra Z', title: 'Barra Z agarre prono', kind: 'barra' }, { name: 'Curl sentado', title: 'Curl de bíceps sentado', kind: 'mancuerna' }] },
    { name: 'Encogimientos con mancuernas', g: 'Espalda', range: [10, 15], kind: 'mancuerna' }] },
  { k: 'X', name: 'Miércoles', title: 'Pierna.', groups: 'Cuádriceps · Femoral · Glúteo', ex: [
    { name: 'Sentadilla', g: 'Pierna', range: [6, 10], kind: 'barra' },
    { name: 'Jaca', g: 'Pierna', range: [8, 12], kind: 'maquina' },
    { name: 'Extensión de cuádriceps', g: 'Pierna', range: [10, 15], kind: 'maquina' },
    { name: 'Femoral tumbado', g: 'Pierna', range: [10, 15], kind: 'maquina' },
    { name: 'Abductores', g: 'Pierna', range: [12, 15], kind: 'maquina' }] },
  { k: 'J', name: 'Jueves', title: 'Brazo.', groups: 'Brazo · Abdomen', ex: [
    { name: 'Curl de bíceps sentado', g: 'Bíceps', range: [8, 12], kind: 'mancuerna' },
    { name: 'Curl bayesian', g: 'Bíceps', range: [10, 15], kind: 'maquina' },
    { name: 'Barra Z frontal', g: 'Bíceps', range: [8, 12], kind: 'barra' },
    { name: 'Extensión tríceps sobre cabeza (cuerda)', g: 'Tríceps', range: [10, 15], kind: 'maquina' },
    { name: 'Extensión de tríceps cuerda', g: 'Tríceps', range: [10, 15], kind: 'maquina' },
    { name: 'Crunch', g: 'Abdomen', range: [10, 15], variants: [
      { name: 'Polea', title: 'Crunch en polea', kind: 'maquina' }, { name: 'Máquina', title: 'Crunch en máquina', kind: 'maquina' }] },
    { name: 'Elevaciones de piernas colgado', g: 'Abdomen', range: [10, 15], kind: 'mancuerna', bw: true }] },
  { k: 'V', name: 'Viernes', title: 'Torso.', groups: 'Pecho · Hombro · Espalda', ex: [
    { name: 'PB plano', g: 'Pecho', range: [6, 10], variants: [
      { name: 'Barra', kind: 'barra' }, { name: 'Mancuernas', kind: 'mancuerna' }, { name: 'Smith', kind: 'barra' }] },
    { name: 'Contractora', g: 'Pecho', range: [10, 15], kind: 'maquina' },
    { name: 'Contractora de hombro', g: 'Hombro', range: [10, 15], kind: 'maquina' },
    { name: 'Elevaciones laterales', g: 'Hombro', range: [12, 15], kind: 'mancuerna', sets: 4 },
    { name: 'Jalón al pecho', g: 'Espalda', range: [8, 12], kind: 'maquina' },
    { name: 'Remo sentado', g: 'Espalda', range: [8, 12], kind: 'maquina' }] }
];
const GROUP_ORDER = ['Pecho', 'Hombro', 'Tríceps', 'Espalda', 'Bíceps', 'Pierna', 'Abdomen'];
const STEP = { barra: 2.5, mancuerna: 2, maquina: 2.5 }; // salto recomendado al subir
const KG_STEP = 1;                                       // botones −/+
const SETS = 3; // series por defecto (un ejercicio puede tener las suyas con sets: N)
const setsOf = (e) => e.sets || SETS;
const restFor = (lo) => lo <= 6 ? 150 : lo <= 8 ? 120 : 90;

// ---------- Utilidades ----------
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const WD = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const $ = (sel, el) => (el || document).querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
const wfmt = (e, w) => e.bw && !w ? 'PC' : fmt(w); // PC = peso corporal
const parseKg = (t) => { const v = parseFloat(String(t).replace(',', '.')); return isFinite(v) && v >= 0 ? v : null; };
const clock = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const shortDate = (s) => { const [y, m, d] = s.split('-').map(Number); return d + ' ' + MONTHS[m - 1]; };

// ---------- Datos ----------
const DB_KEY = 'gym.v1';
function loadDb() {
  try { const d = JSON.parse(localStorage.getItem(DB_KEY)); if (d && Array.isArray(d.sessions)) return Object.assign({ variants: {}, theme: 'light', group: 0, pid: null }, d); } catch (e) {}
  return { sessions: [], variants: {}, theme: 'light', group: 0, pid: null };
}
let db = loadDb();
function persist() { try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) { toast('No se ha podido guardar en el dispositivo'); } }
// Ejercicios renombrados: pasa su historial al nombre nuevo
(function migrate() {
  const MAP = { 'extension-unilateral-sobre-cabeza': 'extension-sobre-cabeza-a-dos-brazos' }; let ch = false;
  const KEYMAP = { 'curl-de-biceps-sentado@1': 'barra-z-o-curl~curl-sentado@1', // curl del martes
    'remo-con-mancuernas-en-banco@1': 'remo-inclinado~mancuernas@1' };
  db.sessions.forEach((s) => { Object.keys(s.sets).forEach((k) => { const p = k.split('@'); const nk = KEYMAP[k] || (MAP[p[0]] ? MAP[p[0]] + '@' + p[1] : null); if (nk) {
    s.sets[nk] = (s.sets[nk] || []).concat(s.sets[k]); delete s.sets[k]; ch = true; } }); });
  if (MAP[db.pid]) { db.pid = MAP[db.pid]; ch = true; }
  // Corrección puntual: curl bayesian del jueves 3 dic
  db.fixes = db.fixes || {};
  if (!db.fixes['2026-12-03-bayesian']) {
    const fs = db.sessions.find((x) => x.date === '2026-12-03' && x.day === 3);
    if (fs && fs.sets['curl-bayesian@3']) fs.sets['curl-bayesian@3'] = [{ w: 11.3, r: 9 }, { w: 11.3, r: 9 }, { w: 11.3, r: 8 }];
    db.fixes['2026-12-03-bayesian'] = true; ch = true;
  }
  db.notes = db.notes || {}; db.over = db.over || {};
  if (!db.fixes['notas-v1']) {
    const N0 = { 'extension-triceps-sobre-cabeza-cuerda': 'Polea en el 8', 'curl-bayesian': 'Polea en el 7',
      'crunch~polea': 'Técnica estricta: cadera quieta, solo se dobla la columna' };
    for (const k in N0) if (!db.notes[k]) db.notes[k] = N0[k];
    db.over['crunch~polea'] = { w: 27, since: '2026-12-10', msg: 'Reinicio con buena técnica: empieza en 27 kg.' };
    db.fixes['notas-v1'] = true; ch = true;
  }
  // Remo del martes 8 dic: fue en Smith, no en barra libre
  if (!db.fixes['remo-smith-1208']) {
    db.sessions.forEach((x) => { if (x.date === '2026-12-08' && x.sets['remo-inclinado~barra@1']) {
      x.sets['remo-inclinado~smith@1'] = (x.sets['remo-inclinado~smith@1'] || []).concat(x.sets['remo-inclinado~barra@1']); delete x.sets['remo-inclinado~barra@1']; } });
    db.fixes['remo-smith-1208'] = true; ch = true;
  }
  if (ch) persist();
})();

const TODAY = () => iso(new Date());
function sessionFor(day, create) {
  const date = TODAY();
  let s = db.sessions.find((x) => x.date === date && x.day === day);
  if (!s && create) { s = { date: date, day: day, sets: {} }; db.sessions.push(s); }
  return s || null;
}
function exAt(day, i) {
  const e = ROUTINE[day].ex[i], vkey = day + '-' + i;
  const vi = e.variants ? Math.min(db.variants[vkey] || 0, e.variants.length - 1) : 0;
  const kind = e.variants ? e.variants[vi].kind : e.kind;
  const pid = slug(e.name) + (e.variants ? '~' + slug(e.variants[vi].name) : '');
  const v = e.variants ? e.variants[vi] : null, title = v && v.title ? v.title : e.name;
  return Object.assign({}, e, { i: i, vi: vi, vkey: vkey, kind: kind, pid: pid, lkey: pid + '@' + day, title: title,
    label: v ? (v.title || e.name + ' · ' + v.name) : e.name });
}
function todaySets(day, e) { const s = sessionFor(day, false); return (s && s.sets[e.lkey]) || []; }
// Última vez: mismo día de la semana; si no hay, cualquier otro día con ese ejercicio.
function lastFor(day, e) {
  const date = TODAY();
  const past = db.sessions.filter((s) => s.date < date).sort((a, b) => b.date.localeCompare(a.date));
  for (const s of past) if (s.day === day && s.sets[e.lkey] && s.sets[e.lkey].length) return { sets: s.sets[e.lkey], other: null, date: s.date };
  for (const s of past) for (const k in s.sets) if (k.split('@')[0] === e.pid && s.sets[k].length) return { sets: s.sets[k], other: ROUTINE[s.day].name, date: s.date };
  return null;
}
function reco(day, e) {
  const last = lastFor(day, e), hi = e.range[1], ov = db.over && db.over[e.pid];
  if (ov && (!last || last.date <= ov.since)) return { big: fmt(ov.w), start: ov.w, up: false, last: last, msg: ov.msg };
  if (!last) return { big: '—', start: null, up: false, last: null, msg: e.bw ? 'Primera vez: deja 0 kg si es a peso corporal y apunta las repeticiones.' : 'Primera vez: apunta el peso que hagas y la app empezará a recomendar.' };
  const w = Math.max.apply(null, last.sets.map((s) => s.w)), reps = last.sets.map((s) => s.r);
  const from = last.other ? ' (del ' + last.other.toLowerCase() + ')' : '';
  if (e.bw && !w) { const N0 = setsOf(e), up0 = last.sets.length >= N0 && reps.every((r) => r >= hi);
    return up0 ? { big: 'PC+', start: 0, up: true, last: last, msg: 'Hiciste ' + hi + ' en las ' + N0 + ' series' + from + '. Prueba a añadir algo de peso.' }
      : { big: 'PC', start: 0, up: false, last: last, msg: 'Peso corporal. Busca 1 rep más (' + reps.join(' · ') + ')' + from + '.' }; }
  const N = setsOf(e), up = last.sets.length >= N && reps.every((r) => r >= hi);
  if (up && e.kind === 'maquina') return { big: fmt(w) + '+', start: w, up: true, last: last, msg: 'Hiciste ' + hi + ' en las ' + N + ' series' + from + '. Sube a la siguiente placa.' };
  if (up) return { big: fmt(w + STEP[e.kind]), start: w + STEP[e.kind], up: true, last: last, msg: 'Hiciste ' + hi + ' en las ' + N + ' series' + from + ': +' + fmt(STEP[e.kind]) + ' kg.' };
  return { big: fmt(w), start: w, up: false, last: last, msg: 'Mismo peso. Busca 1 rep más (' + reps.join(' · ') + ')' + from + '.' };
}
function nextOf(e, sets) {
  const hi = e.range[1], w = Math.max.apply(null, sets.map((s) => s.w)), up = sets.length >= setsOf(e) && sets.every((s) => s.r >= hi);
  if (e.bw && !w) return { to: up ? 'PC+' : 'PC', up: up };
  if (!up) return { to: fmt(w), up: false };
  return { to: e.kind === 'maquina' ? fmt(w) + '+' : fmt(w + STEP[e.kind]), up: true };
}

// ---------- Estado ----------
const wd = new Date().getDay(), todayIdx = wd >= 1 && wd <= 5 ? wd - 1 : -1;
const S = { screen: 'home', intro: true, day: todayIdx >= 0 ? todayIdx : 0, cur: 0, dw: null, kgText: '', dr: 0,
  rest: null, menu: false, sel: -1, pys: null, shown: 0, editLast: false, editToday: false };
let restTimer = null, introTimer = null, rafNum = null, rafMorph = null;

// ---------- Tema ----------
function applyTheme(animate) {
  const dark = db.theme === 'dark';
  document.documentElement.classList.toggle('dark', dark);
  const c = dark ? '#0E0F13' : '#FFFFFF';
  $('#themeColor').setAttribute('content', c);
  $('#statusBar').setAttribute('content', dark ? 'black' : 'default');
}

// ---------- Iconos ----------
const ICON = {
  chart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17c3-1 4-7 7-7s3 4 6 4 3-6 5-8"/><path d="M3 21h18"/></svg>',
  moon: '<svg class="moon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  sun: '<svg class="sun" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  swap: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4L3 8l4 4"/><path d="M3 8h14"/><path d="M17 20l4-4-4-4"/><path d="M21 16H7"/></svg>',
  chev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="transition:transform .3s var(--ease)" id="chev"><path d="M6 9l6 6 6-6"/></svg>'
};

// ---------- Pantallas ----------
function homeHTML() {
  const day = ROUTINE[S.day], n = day.ex.length, now = new Date();
  const all = day.ex.map((_, i) => exAt(S.day, i));
  const doneCount = all.filter((e) => todaySets(S.day, e).length >= setsOf(e)).length;
  const firstPending = all.find((e) => todaySets(S.day, e).length < setsOf(e));
  const isToday = S.day === todayIdx;
  const list = all.map((e) => {
    const r = reco(S.day, e), done = todaySets(S.day, e).length >= setsOf(e);
    const right = done ? '<span class="mut" style="font-weight:800">✓ hecho</span>'
      : '<span style="font-weight:800;white-space:nowrap;color:' + (r.up ? 'var(--acc)' : 'var(--ink)') + '">' + esc(r.big) + (r.up ? ' ↑' : '') + '</span>';
    return '<button class="row" data-act="open" data-i="' + e.i + '"><span>' + esc(e.label) + '</span>' + right + '</button>';
  }).join('');
  const footTitle = !firstPending ? 'Ver resumen →' : doneCount ? 'Seguir entreno →' : 'Empezar entreno →';
  const footSub = !firstPending ? 'Has terminado el ' + day.name.toLowerCase() : (doneCount ? 'Sigue con: ' : 'Empieza por: ') + firstPending.label;
  return '<section class="scr' + (S.intro ? ' intro' : '') + '" id="home">' +
    '<div style="height:300px;display:flex;flex-direction:column;flex:none">' +
      '<div class="top f0" style="padding-right:8px"><span>' + WD[now.getDay()] + ' ' + now.getDate() + ' ' + MONTHS[now.getMonth()] + '</span>' +
        '<span style="display:flex"><button class="ico" data-act="prog" aria-label="Ver progreso">' + ICON.chart + '</button>' +
        '<button class="ico" data-act="theme" aria-label="Cambiar tema">' + ICON.moon + ICON.sun + '</button></span></div>' +
      '<h1 class="h1 ttl"><span class="mask"><span class="t1">' + (isToday ? 'Hoy:' : esc(day.name) + ':') + '</span></span><span class="mask"><span class="t2">' + esc(day.title) + '</span></span></h1>' +
      '<div class="pad f1" style="margin-top:auto;padding-bottom:14px;display:flex;align-items:flex-end;gap:10px">' +
        '<div class="big" style="font-size:128px;line-height:.8">' + n + '</div>' +
        '<div class="side">ejercicios · ' + all.reduce((a, e) => a + setsOf(e), 0) + ' series<br>' + esc(day.groups) + '</div></div>' +
    '</div>' +
    '<div class="f0" style="margin:0 20px;height:2px;background:var(--ink);flex:none"></div>' +
    '<div class="week f0" style="flex:none">' + ROUTINE.map((d, i) =>
      '<button class="' + (i === S.day ? 'on ' : '') + (i === todayIdx ? 'today' : '') + '" data-act="day" data-i="' + i + '" aria-label="' + d.name + '">' + d.k + '</button>').join('') + '</div>' +
    '<div class="pad f2 mut" style="padding-top:8px;font-size:12px;font-weight:500">' + (doneCount ? doneCount + ' de ' + n + ' ejercicios hechos hoy' : 'Toca un ejercicio para ir directo') + '</div>' +
    '<div class="f2" style="margin:16px 20px 0"><div class="label" style="display:flex;justify-content:space-between;padding-bottom:8px"><span>EJERCICIO</span><span>HOY · KG</span></div>' + list + '<div class="rule"></div></div>' +
    '<div style="height:16px;flex:none"></div>' +
    '<button class="foot f3" data-act="start"><b>' + footTitle + '</b><span>' + esc(footSub) + '</span></button>' +
  '</section>';
}

function exHTML() {
  const day = ROUTINE[S.day], n = day.ex.length, e = exAt(S.day, S.cur), r = reco(S.day, e), sets = todaySets(S.day, e);
  const last = r.last ? r.last.sets : [];
  const ts = e.title.length > 22 ? 32 : e.title.length > 13 ? 38 : 46;
  const rows = [];
  for (let k = 0; k < Math.max(setsOf(e), sets.length); k++) {
    rows.push('<div class="grid3" style="padding:10px 0;border-top:1px solid var(--ink);font-weight:' + (k === sets.length ? 900 : 500) + '"><span>' + (k + 1) + '</span><span>' +
      (sets[k] ? wfmt(e, sets[k].w) + ' × ' + sets[k].r : '—') + '</span><span class="mut" style="font-weight:500">' + (last[k] ? wfmt(e, last[k].w) + ' × ' + last[k].r : '—') + '</span></div>');
  }
  const done = sets.length >= setsOf(e);
  const nextI = (S.cur + 1) % n;
  return '<section class="scr" id="ex">' +
    '<div class="top"><button class="link" data-act="home">← Inicio</button><span>' + day.name + ' · ' + (S.cur + 1) + ' / ' + n + '</span></div>' +
    '<h1 class="h1" style="font-size:' + ts + 'px;letter-spacing:-1.5px">' + esc(e.title) + '.</h1>' + noteHTML(e) +
    (e.variants ? '<div class="seg">' + e.variants.map((v, vi) => '<button class="' + (vi === e.vi ? 'on' : '') + '" data-act="variant" data-i="' + vi + '">' + esc(v.name) + '</button>').join('') + '</div>' : '') +
    (r.start == null
      ? '<div class="pad" style="padding-top:18px;display:flex;align-items:flex-end;gap:10px"><div class="big" style="font-size:72px;letter-spacing:-2px;margin-left:-3px">1ª vez</div><div class="side">' + e.range[0] + '–' + e.range[1] + ' reps</div></div>'
      : '<div class="pad" style="padding-top:10px;display:flex;align-items:flex-end;gap:10px"><div class="big" style="font-size:120px">' + esc(r.big) + '</div>' +
      '<div class="side">' + (e.bw && !r.start ? 'peso corporal' : 'kg hoy') + '<br>' + e.range[0] + '–' + e.range[1] + ' reps</div></div>') +
    '<div class="pad mut" style="padding-top:' + (/,/.test(r.big) ? 30 : 12) + 'px;font-size:13px;font-weight:500">' + esc(r.msg) + '</div>' +
    '<div class="rule" style="margin:14px 20px 0;font-size:15px;font-weight:500"><div class="grid3 label" style="padding:8px 0"><span>SERIE</span><span>HOY</span><span>' + (r.last ? 'ÚLTIMA · ' + shortDate(r.last.date).toUpperCase() : 'ÚLTIMA') + '</span></div>' + rows.join('') + '<div class="rule"></div></div>' +
    (!S.editLast && !S.editToday && (r.last || sets.length) ? '<div class="pad" style="display:flex;flex-wrap:wrap;column-gap:16px">' +
      (sets.length ? '<button class="link mut" data-act="editToday">Editar series de hoy</button>' : '') +
      (r.last ? '<button class="link mut" data-act="editLast">Editar última sesión</button>' : '') +
      (sets.length ? '<button class="link mut" data-act="undo" style="margin-left:auto">Deshacer</button>' : '') + '</div>' : '<div style="height:14px"></div>') +
    (S.editLast && r.last ? editSetsHTML('EDITAR · ' + shortDate(r.last.date).toUpperCase() + (r.last.other ? ' · ' + r.last.other.toUpperCase() : ''), r.last.sets, 'saveLast')
      : S.editToday && sets.length ? editSetsHTML('EDITAR SERIES DE HOY', sets, 'saveToday') : stepHTML()) +
    '<div class="pad" style="margin-top:auto;padding-top:16px;padding-bottom:16px;display:flex;justify-content:flex-end"><button class="accbtn" data-act="pick">' + ICON.swap + 'Elegir otro ejercicio</button></div>' +
    '<button class="foot" data-act="save"><b>' + (done ? 'Siguiente ejercicio →' : 'Guardar serie ' + (sets.length + 1) + ' →') + '</b><span>Después: ' + esc(exAt(S.day, nextI).label) + '</span></button>' +
  '</section>';
}

function noteHTML(e) {
  const t = (db.notes && db.notes[e.pid]) || '';
  if (S.editNote) return '<div class="pad" style="padding-top:6px;display:flex;gap:8px;align-items:center"><div class="step" style="flex:1;height:40px">' +
    '<input id="note" maxlength="80" enterkeyhint="done" autocomplete="off" placeholder="Ej.: polea en el 8, asiento en 4" aria-label="Nota del ejercicio" value="' + esc(t) + '" style="height:36px;font-size:15px;font-weight:600;text-align:left;padding:0 10px"></div>' +
    '<button class="link mut" data-act="noteCancel">Cancelar</button><button class="link" style="color:var(--acc)" data-act="noteSave">Guardar</button></div>';
  return '<div class="pad" style="padding-top:4px"><button class="link ' + (t ? '' : 'mut') + '" data-act="noteEdit" style="font-size:14px;font-weight:' + (t ? 700 : 500) + ';text-align:left;' + (t ? 'color:var(--acc)' : '') + '">' +
    (t ? '✎ ' + esc(t) : '+ Añadir nota') + '</button></div>';
}
function stepHTML() {
  return '<div class="pad" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px">' +
      '<div style="display:flex;flex-direction:column;gap:4px"><span class="label">KG</span><div class="step">' +
        '<button data-act="kgm" aria-label="Menos peso">−</button>' +
        '<input id="kg" inputmode="decimal" enterkeyhint="done" autocomplete="off" placeholder="kg" aria-label="Peso en kg" value="' + esc(S.kgText) + '">' +
        '<button data-act="kgp" aria-label="Más peso">+</button></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:4px"><span class="label">REPS</span><div class="step">' +
        '<button data-act="repm" aria-label="Menos repeticiones">−</button><span class="val" id="reps">' + S.dr + '</span>' +
        '<button data-act="repp" aria-label="Más repeticiones">+</button></div></div>' +
    '</div>';
}
function editSetsHTML(title, list, saveAct) {
  return '<div class="pad"><div class="label" style="padding-bottom:8px">' + esc(title) + '</div>' +
    list.map((q, k) => '<div style="display:flex;align-items:center;gap:10px;padding:6px 0;border-top:1px solid var(--ink)"><span style="width:22px;font-weight:800">' + (k + 1) + '</span>' +
      '<div class="step" style="flex:1;height:44px"><input class="ekg" data-k="' + k + '" inputmode="decimal" aria-label="Kg serie ' + (k + 1) + '" value="' + fmt(q.w) + '" style="height:40px"></div><span class="mut">kg ×</span>' +
      '<div class="step" style="width:76px;height:44px"><input class="erp" data-k="' + k + '" inputmode="numeric" aria-label="Reps serie ' + (k + 1) + '" value="' + q.r + '" style="height:40px"></div></div>').join('') +
    '<div style="display:flex;gap:10px;padding-top:12px;border-top:2px solid var(--ink)"><button class="ghost" style="flex:1;height:44px" data-act="cancelLast">Cancelar</button>' +
    '<button class="accbtn" style="flex:1;justify-content:center" data-act="' + saveAct + '">Guardar cambios</button></div></div>';
}

function restHTML() {
  const R = S.rest, e = exAt(S.day, S.cur);
  return '<section class="scr" id="rest">' +
    '<div class="top"><span>' + esc(R.from) + '</span><span>Serie ' + R.set + ' guardada</span></div>' +
    '<h1 class="h1">Descansa.</h1>' +
    '<div class="pad" style="margin-top:44px"><div class="big" id="clock" style="font-size:150px;line-height:.85;letter-spacing:-3px;margin-left:-8px">' + clock(R.total) + '</div>' +
      '<div style="margin-top:22px;height:8px;background:var(--soft)" aria-hidden="true"><div id="bar" style="height:8px;background:var(--acc);width:100%;transition:width .25s linear,background-color .6s"></div></div>' +
      '<div class="mut" style="margin-top:8px;display:flex;justify-content:space-between;font-size:12px;font-weight:500"><span id="total">de ' + clock(R.total) + '</span><span>según el rango del ejercicio</span></div></div>' +
    '<div style="margin:36px 20px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:2px solid var(--ink);border-bottom:2px solid var(--ink)">' +
      '<button style="height:56px;border:none;border-right:1px solid var(--ink);background:none;font-size:16px;font-weight:800" data-act="restm">−15 s</button>' +
      '<button style="height:56px;border:none;background:none;font-size:16px;font-weight:800" data-act="restp">+15 s</button></div>' +
    '<div class="pad" style="margin-top:28px"><div class="label" style="margin-bottom:6px">SIGUIENTE</div><div style="font-size:28px;font-weight:900;letter-spacing:-1px">' +
      esc(S.dw != null ? (e.bw && !S.dw ? 'Peso corporal' : fmt(S.dw) + ' kg') : '—') + ' × ' + e.range[0] + '–' + e.range[1] + '</div><div class="mut" style="font-size:13px;font-weight:500;margin-top:4px">' + esc(e.label) + '</div></div>' +
    '<button class="foot" data-act="skip"><b>Saltar descanso →</b><span>Al llegar a 0 vuelves solo al ejercicio</span></button>' +
  '</section>';
}

function pickHTML() {
  const day = ROUTINE[S.day];
  const list = day.ex.map((_, i) => {
    const e = exAt(S.day, i), c = todaySets(S.day, e).length, r = reco(S.day, e);
    const N = setsOf(e), tag = i === S.cur ? 'AHORA' : c >= N ? 'HECHO' : '→';
    const st = i === S.cur ? 'background:var(--acc);color:var(--on)' : c >= N ? 'background:var(--ink);color:var(--bg)' : '';
    return '<button data-act="open" data-i="' + i + '" style="width:100%;display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:62px;padding:0;border:none;border-bottom:1px solid var(--ink);background:none;text-align:left">' +
      '<span style="display:flex;flex-direction:column;gap:2px"><span style="font-size:17px;font-weight:800">' + esc(e.label) + '</span><span class="mut" style="font-size:12px;font-weight:500">' + c + ' de ' + N + ' · ' + esc(r.big) + (/^PC|^—/.test(r.big) ? '' : ' kg') + '</span></span>' +
      '<span class="tag" style="' + st + '">' + tag + '</span></button>';
  }).join('');
  return '<section class="scr" id="pick">' +
    '<div class="top"><span>' + day.name + '</span><button class="link" data-act="back">Cerrar</button></div>' +
    '<h1 class="h1">Elegir<br>ejercicio.</h1>' +
    '<div class="pad mut" style="padding-top:12px;font-size:13px;font-weight:500">En el orden que quieras, según cómo esté la sala.</div>' +
    '<div class="rule" style="margin:20px 20px 0">' + list + '</div>' +
    '<div class="pad" style="margin-top:auto;padding-top:20px;padding-bottom:calc(22px + var(--sab))"><button class="ghost" data-act="finish">Terminar entreno</button></div>' +
  '</section>';
}

function endHTML() {
  const day = ROUTINE[S.day];
  let sets = 0, vol = 0, ups = 0; const rows = [];
  day.ex.forEach((_, i) => {
    const e = exAt(S.day, i), lg = todaySets(S.day, e);
    sets += lg.length; lg.forEach((q) => { vol += q.w * q.r; });
    if (lg.length >= setsOf(e)) { const nx = nextOf(e, lg); if (nx.up) ups++;
      rows.push('<div style="display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid var(--ink)"><span>' + esc(e.label) + '</span><span style="white-space:nowrap">' +
        wfmt(e, Math.max.apply(null, lg.map((q) => q.w))) + ' → <b style="color:' + (nx.up ? 'var(--acc)' : 'var(--ink)') + '">' + nx.to + '</b></span></div>'); }
  });
  return '<section class="scr" id="end">' +
    '<div class="top"><span>' + day.name + '</span><span>Resumen</span></div>' +
    '<h1 class="h1">' + (sets ? 'Hecho.' : 'Nada aún.') + '</h1>' +
    '<div class="pad" style="padding-top:22px;display:flex;align-items:flex-end;gap:10px"><div class="big" style="font-size:128px;line-height:.85">' + ups + '↑</div><div class="side" style="padding-bottom:8px">ejercicios suben<br>peso la próxima</div></div>' +
    '<div style="margin:20px 20px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:2px solid var(--ink);border-bottom:2px solid var(--ink)">' +
      '<div style="padding:12px 0;border-right:1px solid var(--ink);display:flex;flex-direction:column;gap:2px"><span class="label">SERIES</span><span style="font-size:28px;font-weight:900">' + sets + '</span></div>' +
      '<div style="padding:12px 0 12px 14px;display:flex;flex-direction:column;gap:2px"><span class="label">VOLUMEN</span><span style="font-size:28px;font-weight:900">' + Math.round(vol).toLocaleString('es-ES') + ' kg</span></div></div>' +
    '<div style="margin:20px 20px 0;font-size:15px;font-weight:500"><div class="label" style="display:flex;justify-content:space-between;padding-bottom:8px"><span>PRÓXIMA SEMANA</span><span>KG</span></div>' +
      (rows.length ? rows.join('') : '<div class="mut" style="padding:10px 0;border-top:1px solid var(--ink);font-size:13px">Aparecen aquí los ejercicios con todas sus series hechas.</div>') + '<div class="rule"></div></div>' +
    '<div style="height:16px;flex:none"></div>' +
    '<button class="foot" data-act="home"><b>Volver al inicio →</b><span>Todo queda guardado en este iPhone</span></button>' +
  '</section>';
}

// ---------- Progreso ----------
function progCatalog() {
  const map = new Map();
  ROUTINE.forEach((d, di) => d.ex.forEach((e, i) => {
    const vs = e.variants ? e.variants.map((v, vi) => vi) : [0];
    vs.forEach((vi) => {
      const pid = slug(e.name) + (e.variants ? '~' + slug(e.variants[vi].name) : '');
      const v = e.variants ? e.variants[vi] : null;
      if (!map.has(pid)) map.set(pid, { pid: pid, g: e.g, name: e.name, short: v ? (v.title || e.name + ' · ' + v.name) : e.name });
    });
  }));
  return GROUP_ORDER.map((g) => ({ name: g, ex: Array.from(map.values()).filter((x) => x.g === g) }));
}
const CATALOG = progCatalog();
function pointsFor(pid) {
  const pts = [];
  db.sessions.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach((s) => {
    for (const k in s.sets) if (k.split('@')[0] === pid && s.sets[k].length) {
      const sets = s.sets[k], w = Math.max.apply(null, sets.map((q) => q.w));
      pts.push({ date: s.date, w: w, reps: sets.map((q) => q.r) });
    }
  });
  return pts.slice(-8);
}
function progEx() {
  const grp = CATALOG[db.group] || CATALOG[0];
  return grp.ex.find((x) => x.pid === db.pid) || grp.ex[0];
}
function progHTML() {
  const grp = CATALOG[db.group] || CATALOG[0], ex = progEx(), ts = ex.short.length > 13 ? 38 : 46;
  return '<section class="scr" id="prog">' +
    '<div class="top"><button class="link" data-act="home">← Inicio</button><span id="pcount"></span></div>' +
    '<h1 class="h1" id="pname" style="font-size:' + ts + 'px;letter-spacing:-1.5px;min-height:85px">' + esc(ex.short) + '.</h1>' +
    '<div class="pad" style="display:flex;align-items:flex-end;gap:10px"><div class="big" id="pnum" style="font-size:120px">+0</div><div class="side">kg desde<br>el principio</div></div>' +
    '<div class="pad" id="pinfo" style="padding-top:24px;min-height:42px;font-size:13px;font-weight:800"></div>' +
    '<div class="chart" id="chart"></div>' +
    '<div class="pad mut" style="margin-top:6px;display:flex;justify-content:space-between;font-size:11px;font-weight:500"><span id="pfirst"></span><span id="plast"></span></div>' +
    '<div class="pad label" style="margin-top:16px">GRUPO</div>' +
    '<div style="position:relative;margin:8px 20px 0" id="gwrap">' +
      '<button data-act="menu" aria-expanded="false" style="width:100%;height:48px;padding:0 14px;border:2px solid var(--ink);background:var(--ink);color:var(--bg);display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:900"><span>' + esc(grp.name) + '</span>' + ICON.chev + '</button></div>' +
    '<div style="margin:10px 20px 0;display:flex;flex-wrap:wrap;gap:6px">' + grp.ex.map((x) =>
      '<button class="chip' + (x.pid === ex.pid ? ' on' : '') + '" data-act="pex" data-pid="' + x.pid + '">' + esc(x.short) + '</button>').join('') + '</div>' +
    '<div class="pad" style="margin-top:auto;padding-top:28px;padding-bottom:calc(20px + var(--sab));display:flex;gap:16px">' +
      '<button class="link mut" data-act="export">Exportar copia</button><button class="link mut" data-act="import">Importar copia</button>' +
      '<input type="file" id="importFile" accept="application/json,.json" class="hidden"></div>' +
  '</section>';
}
const CH = { H: 220, TOP: 34, BOT: 206 };
function chartGeom(pts) {
  const el = $('#chart'), W = el.clientWidth, n = pts.length;
  const ws = pts.map((p) => p.w), mn = Math.min.apply(null, ws), mx = Math.max.apply(null, ws);
  const xs = pts.map((_, i) => n === 1 ? W / 2 : 12 + (W - 24) * i / (n - 1));
  const ys = ws.map((w) => CH.BOT - 18 - (CH.BOT - 18 - CH.TOP) * (w - mn) / ((mx - mn) || 1));
  return { W: W, xs: xs, ys: ys };
}
function curve(xs, ys) {
  const n = xs.length, t = 0.18; let d = 'M' + xs[0].toFixed(1) + ',' + ys[0].toFixed(1);
  for (let i = 0; i < n - 1; i++) { const p0 = i ? i - 1 : 0, p3 = i + 2 < n ? i + 2 : n - 1;
    d += ' C' + (xs[i] + (xs[i + 1] - xs[p0]) * t).toFixed(1) + ',' + (ys[i] + (ys[i + 1] - ys[p0]) * t).toFixed(1) + ' ' +
      (xs[i + 1] - (xs[p3] - xs[i]) * t).toFixed(1) + ',' + (ys[i + 1] - (ys[p3] - ys[i]) * t).toFixed(1) + ' ' + xs[i + 1].toFixed(1) + ',' + ys[i + 1].toFixed(1); }
  return d;
}
function countTo(to, ms, from) {
  cancelAnimationFrame(rafNum);
  const el = $('#pnum'); if (!el) return;
  const a = from != null ? from : S.shown, t0 = performance.now();
  const tick = (now) => { const p = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - p, 3);
    S.shown = a + (to - a) * e; const g = Math.round(S.shown * 10) / 10; el.textContent = (g >= 0 ? '+' : '') + fmt(g);
    if (p < 1) rafNum = requestAnimationFrame(tick); };
  rafNum = requestAnimationFrame(tick);
}
function setInfo(pts, k) {
  const p = pts[k];
  $('#pinfo').textContent = p ? 'SESIÓN ' + (k + 1) + ' · ' + shortDate(p.date).toUpperCase() + ' · ' + fmt(p.w) + ' kg · ' + p.reps.join(' · ') : '';
}
function drawChart(mode) { // mode: 'enter' | 'morph'
  const pts = pointsFor(progEx().pid), el = $('#chart');
  $('#pcount').textContent = pts.length ? pts.length + (pts.length === 1 ? ' sesión' : ' sesiones') : 'Sin datos aún';
  $('#pfirst').textContent = pts.length ? shortDate(pts[0].date) + ' · ' + fmt(pts[0].w) + ' kg' : '';
  $('#plast').textContent = pts.length > 1 ? shortDate(pts[pts.length - 1].date) + ' · ' + fmt(pts[pts.length - 1].w) + ' kg' : '';
  const gain = pts.length ? pts[pts.length - 1].w - pts[0].w : 0;
  S.sel = -1;
  if (pts.length < 2) {
    el.className = 'chart'; el.innerHTML = '<div class="mut" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 30px;font-size:14px;font-weight:500">' +
      (pts.length ? 'Una sesión registrada. La línea aparece a partir de la segunda.' : 'Aún no hay series de este ejercicio. Entrena y aquí verás tu progreso.') + '</div>';
    el.onpointerdown = el.onpointermove = el.onpointerleave = el.onpointerup = null;
    setInfo(pts, pts.length - 1); countTo(gain, 600); S.pys = null; return;
  }
  const g = chartGeom(pts), n = pts.length;
  const canMorph = mode === 'morph' && S.pys && S.pys.length === n;
  const fromYs = canMorph ? S.pys.slice() : g.ys;
  const dly = (i) => mode === 'enter' || !canMorph ? Math.round(150 + 1700 * Math.pow(i / (n - 1), 0.8)) : 0;
  let best = -Infinity; const prs = [];
  pts.forEach((p, i) => { if (i > 0 && p.w > best) prs.push(i); best = Math.max(best, p.w); });
  el.className = 'chart' + (canMorph ? '' : ' draw');
  el.innerHTML = '<svg width="' + g.W + '" height="' + CH.H + '" viewBox="0 0 ' + g.W + ' ' + CH.H + '" aria-hidden="true">' +
      '<defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" stroke-width="1.2"/></pattern></defs>' +
      '<path class="area" fill="url(#hatch)" opacity=".18"/><path class="line" pathLength="1" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '<div class="vline"></div>' +
    pts.map((_, i) => '<div class="dot' + (i === n - 1 ? ' on' : '') + '" style="animation-delay:' + dly(i) + 'ms"></div>').join('') +
    '<div class="pulse"></div>' +
    prs.map((i) => '<div class="pr" data-i="' + i + '" style="animation-delay:' + (dly(i) + 250) + 'ms">PR</div>').join('');
  const place = (ys) => {
    const d = curve(g.xs, ys);
    el.querySelector('.line').setAttribute('d', d);
    el.querySelector('.area').setAttribute('d', d + ' L' + g.xs[n - 1].toFixed(1) + ',' + CH.H + ' L' + g.xs[0].toFixed(1) + ',' + CH.H + ' Z');
    el.querySelectorAll('.dot').forEach((dt, i) => { dt.style.left = g.xs[i] + 'px'; dt.style.top = ys[i] + 'px'; });
    const pu = el.querySelector('.pulse'); pu.style.left = g.xs[n - 1] + 'px'; pu.style.top = ys[n - 1] + 'px';
    el.querySelectorAll('.pr').forEach((pr) => { const i = +pr.dataset.i; pr.style.left = g.xs[i] + 'px'; pr.style.top = (ys[i] - 12) + 'px'; });
  };
  cancelAnimationFrame(rafMorph);
  if (canMorph) {
    const t0 = performance.now();
    const tick = (now) => { const p = Math.min(1, (now - t0) / 900), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      const ys = fromYs.map((y, i) => y + (g.ys[i] - y) * e); S.pys = ys; place(ys); if (p < 1) rafMorph = requestAnimationFrame(tick); };
    place(fromYs); rafMorph = requestAnimationFrame(tick); countTo(gain, 900);
  } else { S.pys = g.ys; place(g.ys); countTo(gain, 1800, 0); }
  setInfo(pts, n - 1);
  const scrub = (ev) => {
    const r = el.getBoundingClientRect(), x = ev.clientX - r.left;
    let k = 0, bd = Infinity; g.xs.forEach((xx, i) => { const dd = Math.abs(xx - x); if (dd < bd) { bd = dd; k = i; } });
    if (k === S.sel) return; S.sel = k;
    el.querySelectorAll('.dot').forEach((dt, i) => dt.classList.toggle('on', i === k));
    const vl = el.querySelector('.vline'); vl.style.left = g.xs[k] + 'px'; vl.style.opacity = 1;
    setInfo(pts, k);
  };
  const unscrub = () => { S.sel = -1; el.querySelectorAll('.dot').forEach((dt, i) => dt.classList.toggle('on', i === n - 1)); const vl = el.querySelector('.vline'); if (vl) vl.style.opacity = 0; setInfo(pts, n - 1); };
  el.onpointerdown = scrub; el.onpointermove = scrub; el.onpointerleave = unscrub; el.onpointerup = (ev) => { if (ev.pointerType !== 'mouse') unscrub(); };
}

// ---------- Navegación ----------
const SCREENS = { home: homeHTML, ex: exHTML, rest: restHTML, pick: pickHTML, end: endHTML, prog: progHTML };
function render(animate) {
  const app = $('#app');
  app.innerHTML = SCREENS[S.screen]();
  const sec = app.firstElementChild;
  if (animate && !(S.screen === 'home' && S.intro)) sec.classList.add('enter');
  if (S.screen === 'prog') drawChart('enter');
  if (S.screen === 'rest') tickRest();
}
function go(screen) {
  if (screen !== 'rest') stopRest();
  S.menu = false; S.screen = screen; render(true); window.scrollTo(0, 0);
}
function openEx(i) {
  const e = exAt(S.day, i), r = reco(S.day, e), sets = todaySets(S.day, e);
  S.cur = i; S.editLast = false; S.editToday = false; S.editNote = false;
  let w = sets.length ? sets[sets.length - 1].w : r.start; if (w == null && e.bw) w = 0;
  S.dw = w; S.kgText = w != null ? fmt(w) : '';
  S.dr = sets.length ? sets[sets.length - 1].r : e.range[0];
  go('ex');
}
function nextPending(from) {
  const n = ROUTINE[S.day].ex.length;
  for (let k = 1; k <= n; k++) { const j = (from + k) % n; { const x = exAt(S.day, j); if (todaySets(S.day, x).length < setsOf(x)) return j; } }
  return -1;
}
function toast(msg) {
  const old = $('.toast'); if (old) old.remove();
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('#app').appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

// ---------- Descanso ----------
function startRest(total, set, from) {
  S.rest = { end: Date.now() + total * 1000, total: total, set: set, from: from };
  go('rest');
  stopRest(); restTimer = setInterval(tickRest, 250);
}
function tickRest() {
  if (!S.rest) return;
  const left = Math.max(0, Math.ceil((S.rest.end - Date.now()) / 1000));
  const c = $('#clock'), b = $('#bar'), t = $('#total');
  if (c) c.textContent = clock(left);
  if (b) b.style.width = (100 * left / S.rest.total).toFixed(1) + '%';
  if (t) t.textContent = 'de ' + clock(S.rest.total);
  if (left <= 0 && S.screen === 'rest') { try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {} S.rest = null; go('ex'); }
}
function stopRest() { clearInterval(restTimer); restTimer = null; }
document.addEventListener('visibilitychange', () => { if (!document.hidden) tickRest(); });

// ---------- Acciones ----------
const A = {
  theme() { db.theme = db.theme === 'dark' ? 'light' : 'dark'; persist(); applyTheme(true); },
  prog() { go('prog'); },
  day(d) { S.day = +d.i; S.intro = false; render(false); },
  open(d) { openEx(+d.i); },
  start() { const j = nextPending(-1); if (j < 0) go('end'); else openEx(j); },
  home() { go('home'); }, pick() { go('pick'); }, back() { go('ex'); }, finish() { go('end'); },
  variant(d) { const e = exAt(S.day, S.cur); db.variants[e.vkey] = +d.i; persist(); openEx(S.cur); },
  kgm() { const w = Math.max(0, (S.dw || 0) - KG_STEP); S.dw = Math.round(w * 2) / 2; S.kgText = fmt(S.dw); $('#kg').value = S.kgText; },
  kgp() { const w = (S.dw || 0) + KG_STEP; S.dw = Math.round(w * 2) / 2; S.kgText = fmt(S.dw); $('#kg').value = S.kgText; },
  repm() { S.dr = Math.max(1, S.dr - 1); $('#reps').textContent = S.dr; },
  repp() { S.dr = Math.min(50, S.dr + 1); $('#reps').textContent = S.dr; },
  undo() { const e = exAt(S.day, S.cur), s = sessionFor(S.day, false); if (!s || !s.sets[e.lkey]) return;
    s.sets[e.lkey].pop(); if (!s.sets[e.lkey].length) delete s.sets[e.lkey]; persist(); openEx(S.cur); },
  save() {
    const e = exAt(S.day, S.cur), had = todaySets(S.day, e).length;
    if (had >= setsOf(e)) { const j = nextPending(S.cur); if (j < 0) go('end'); else openEx(j); return; }
    if (!(S.dw > 0 || (e.bw && S.dw === 0))) { toast('Pon el peso que has movido'); const k = $('#kg'); if (k) k.focus(); return; }
    const s = sessionFor(S.day, true); (s.sets[e.lkey] = s.sets[e.lkey] || []).push({ w: S.dw, r: S.dr }); persist();
    if (had + 1 >= setsOf(e)) {
      const j = nextPending(S.cur);
      if (j < 0) { go('end'); return; }
      const total = restFor(e.range[0]);
      const ne = exAt(S.day, j), nr = reco(S.day, ne);
      S.cur = j; S.dw = nr.start != null ? nr.start : (ne.bw ? 0 : null); S.kgText = S.dw != null ? fmt(S.dw) : ''; S.dr = ne.range[0];
      startRest(total, had + 1, e.label); return;
    }
    startRest(restFor(e.range[0]), had + 1, e.label);
  },
  restm() { if (!S.rest) return; S.rest.end = Math.max(Date.now() + 1000, S.rest.end - 15000); tickRest(); },
  restp() { if (!S.rest) return; S.rest.end += 15000; S.rest.total = Math.max(S.rest.total, Math.ceil((S.rest.end - Date.now()) / 1000)); tickRest(); },
  skip() { S.rest = null; go('ex'); },
  noteEdit() { S.editNote = true; render(false); const n = $('#note'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } },
  noteCancel() { S.editNote = false; render(false); },
  noteSave() {
    const e = exAt(S.day, S.cur), v = ($('#note').value || '').trim().slice(0, 80);
    if (v) db.notes[e.pid] = v; else delete db.notes[e.pid];
    persist(); S.editNote = false; render(false); toast(v ? 'Nota guardada' : 'Nota borrada');
  },
  editLast() { S.editLast = true; S.editToday = false; render(false); },
  editToday() { S.editToday = true; S.editLast = false; render(false); },
  cancelLast() { S.editLast = false; S.editToday = false; render(false); },
  saveToday() {
    const e = exAt(S.day, S.cur), list = todaySets(S.day, e); if (!list.length) return;
    if (!applyEdits(e, list)) return;
    const lastSet = list[list.length - 1]; S.dw = lastSet.w; S.kgText = fmt(lastSet.w); S.dr = lastSet.r;
    S.editToday = false; render(false); toast('Series de hoy corregidas');
  },
  saveLast() {
    const e = exAt(S.day, S.cur), r = reco(S.day, e); if (!r.last) return;
    if (!applyEdits(e, r.last.sets)) return;
    const keep = todaySets(S.day, e).length > 0; S.editLast = false;
    if (!keep) { const nr = reco(S.day, e); S.dw = nr.start; S.kgText = nr.start != null ? fmt(nr.start) : ''; }
    render(false); toast('Última sesión corregida');
  },
  menu() {
    const wrap = $('#gwrap'), btn = wrap.querySelector('button'), open = !S.menu; S.menu = open;
    btn.setAttribute('aria-expanded', String(open)); $('#chev').style.transform = open ? 'rotate(180deg)' : 'none';
    const m = wrap.querySelector('.menu'); if (m) m.remove();
    if (open) wrap.insertAdjacentHTML('beforeend', '<div class="menu">' + CATALOG.map((g, gi) =>
      '<button data-act="group" data-i="' + gi + '"><span>' + g.name + '</span><span style="color:var(--acc);opacity:' + (gi === db.group ? 1 : 0) + '">●</span></button>').join('') + '</div>');
  },
  group(d) {
    const gi = +d.i; S.menu = false;
    if (gi === db.group) { A.menu(); S.menu = false; return; }
    db.group = gi; db.pid = CATALOG[gi].ex[0].pid; persist(); swapProg();
  },
  pex(d) { if (d.pid === progEx().pid) return; db.pid = d.pid; persist(); swapProg(); },
  export() {
    const blob = new Blob([JSON.stringify(db, null, 1)], { type: 'application/json' }), name = 'gym-copia-' + TODAY() + '.json';
    const file = new File([blob], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: 'Copia Gym' }).catch(() => {}); return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  },
  import() { $('#importFile').click(); }
};
function applyEdits(e, list) { // lee el editor y guarda; false si hay números mal
  const kgs = document.querySelectorAll('.ekg'), rps = document.querySelectorAll('.erp'); let bad = false;
  const upd = list.map((q, k) => { const w = parseKg(kgs[k].value), rp = parseInt(rps[k].value, 10);
    if (!(w > 0 || (e.bw && w === 0)) || !(rp > 0)) bad = true; return { w: w, r: rp }; });
  if (bad) { toast('Revisa los números: peso y reps tienen que ser mayores que 0'); return false; }
  upd.forEach((u, k) => { list[k].w = u.w; list[k].r = u.r; }); persist(); return true;
}
function swapProg() { // rehace la parte de abajo sin reiniciar la pantalla, y deforma la curva
  const grp = CATALOG[db.group], ex = progEx(), ts = ex.short.length > 13 ? 38 : 46;
  const name = $('#pname'); name.textContent = ex.short + '.'; name.style.fontSize = ts + 'px';
  const wrap = $('#gwrap'); wrap.querySelector('button span').textContent = grp.name; const m = wrap.querySelector('.menu'); if (m) m.remove();
  $('#chev').style.transform = 'none';
  wrap.nextElementSibling.innerHTML = grp.ex.map((x) => '<button class="chip' + (x.pid === ex.pid ? ' on' : '') + '" data-act="pex" data-pid="' + x.pid + '">' + esc(x.short) + '</button>').join('');
  drawChart('morph');
}

document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-act]'); if (!el) return;
  const f = A[el.dataset.act]; if (f) { ev.preventDefault(); f(el.dataset); }
});
document.addEventListener('input', (ev) => {
  if (ev.target.id !== 'kg') return;
  const t = ev.target.value.replace(/[^0-9.,]/g, ''); if (t !== ev.target.value) ev.target.value = t;
  S.kgText = t; const w = parseKg(t); if (w != null) S.dw = w;
});
document.addEventListener('focusin', (ev) => { if (ev.target.id === 'kg') setTimeout(() => { try { ev.target.select(); } catch (e) {} }, 0); });
document.addEventListener('focusout', (ev) => { if (ev.target.id === 'kg') { S.kgText = S.dw != null ? fmt(S.dw) : ''; ev.target.value = S.kgText; } });
document.addEventListener('keydown', (ev) => { if (ev.target.id === 'kg' && ev.key === 'Enter') ev.target.blur(); if (ev.target.id === 'note' && ev.key === 'Enter') A.noteSave(); });
document.addEventListener('change', (ev) => {
  if (ev.target.id !== 'importFile' || !ev.target.files[0]) return;
  const rd = new FileReader();
  rd.onload = () => {
    try { const d = JSON.parse(rd.result); if (!d || !Array.isArray(d.sessions)) throw new Error('formato');
      if (!confirm('Esto sustituye los datos de este iPhone por los de la copia (' + d.sessions.length + ' sesiones). ¿Seguir?')) return;
      db = Object.assign({ variants: {}, theme: 'light', group: 0, pid: null }, d); persist(); applyTheme(); toast('Copia importada'); go('prog');
    } catch (e) { toast('Ese archivo no es una copia válida'); }
  };
  rd.readAsText(ev.target.files[0]);
});

// ---------- Arranque ----------
applyTheme(false);
render(false);
introTimer = setTimeout(() => { S.intro = false; const h = $('#home'); if (h) h.classList.remove('intro'); }, 3400);
document.addEventListener('pointerdown', function skipIntro() { // un toque salta la intro
  if (!S.intro) return; S.intro = false; clearTimeout(introTimer); const h = $('#home');
  if (h) { h.classList.remove('intro'); h.classList.add('enter'); }
}, { capture: true });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
