/* Türkçe en 60 días: la app. El contenido del curso está en data.js. */
{
/* ---------- datos ---------- */
const W = DATA.weeks, ITEMS = {}, LESSONS = [];
W.forEach(w => w.lessons.forEach((l, li) => {
  l.id = w.n + '-' + (li + 1); l.w = w.n; l.k = li + 1; LESSONS.push(l);
  l.list = l.items.map((s, i) => {
    let star = s[0] === '*'; if (star) s = s.slice(1);
    const [tr, es, pr, note] = s.split('|');
    const it = {id: l.id + '-' + (i + 1), tr, es, pr: pr || '', note: note || '', star, w: w.n, l: l.id};
    ITEMS[it.id] = it; return it;
  });
}));
const ALL = Object.values(ITEMS);
const LEVELS = [[0,'Turist','turista'],[100,'Yolcu','pasajero'],[250,'Gezgin','trotamundos'],[500,'Misafir','huésped'],[850,'Komşu','vecino'],[1300,'Arkadaş','amigo'],[1900,'Kardeş','hermano'],[2600,'Hemşehri','paisano'],[3500,'İstanbullu','estambulita'],[4600,'Türkçe Ustası','maestro del turco'],[6000,'Efsane','leyenda']];
const SPK = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
document.querySelector('#show .spk').innerHTML = SPK;

/* ---------- estado ---------- */
const KEY = 'turkce60_v1', DAY = 864e5;
const fresh = () => ({v:1, name:'Martín', nu:0, epoch:0, xp:0, days:{}, done:{}, scenes:{}, cards:{}, best:{}, ach:{}, revs:0, u:0,
  set:{goal:30, rate:0.85, voice:'', auto:true, sound:true, listen:false, rev:true}});
let S = fresh();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); S.set = Object.assign(fresh().set, S.set); } catch (e) {}
let dirty = false;
function save() { S.u = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} dirty = true; schedulePush(); }

/* ---------- utilidades ---------- */
const $ = s => document.querySelector(s), app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const dkey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dayStart = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const lower = s => s.toLocaleLowerCase('tr');
const clean = s => s.replace(/…/g, ' ').replace(/[?!.,¡¿;:()]/g, '').replace(/\s+/g, ' ').trim();
const norm = s => lower(clean(s)).replace(/[’`]/g, "'");
const deacc = s => s.replace(/ç/g,'c').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ü/g,'u').replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u');
const speakable = s => String(s || '').replace(/…/g, '').replace(/\s+/g, ' ').trim();
function lev(a, b) { const m = a.length, n = b.length, d = Array.from({length: m + 1}, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return d[m][n]; }
function seeded(n) { const k = dkey(); let h = 0; for (const c of k) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % n; }
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600); }
function confetti() { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const cs = ['#d50a17', '#173a86', '#0b8782', '#f2b632'];
  for (let i = 0; i < 60; i++) { const c = document.createElement('i'); c.className = 'conf'; c.style.left = Math.random() * 100 + 'vw'; c.style.background = pick(cs); c.style.animationDelay = Math.random() * .6 + 's'; document.body.appendChild(c); setTimeout(() => c.remove(), 3200); } }

/* ---------- sonido ---------- */
let actx;
function beep(ok) { if (!S.set.sound) return; try { actx = actx || new AudioContext(); const o = actx.createOscillator(), g = actx.createGain(); o.connect(g); g.connect(actx.destination);
  const t = actx.currentTime; o.type = 'sine'; o.frequency.setValueAtTime(ok ? 660 : 220, t); if (ok) o.frequency.setValueAtTime(880, t + .09);
  g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.start(t); o.stop(t + .32); } catch (e) {} }

/* ---------- voz ---------- */
let voices = [];
function loadVoices() { try { voices = speechSynthesis.getVoices().filter(v => /^tr/i.test(v.lang)); } catch (e) { voices = []; } }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (cur.v === 'ajustes') render(); }; }
const engine = () => 'browser';
function speak(text) {
  text = speakable(text); if (!text) return;
  if (!('speechSynthesis' in window)) { toast('Este navegador no tiene voz. Probá con Chrome o Edge.'); return; }
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'tr-TR'; u.rate = S.set.rate;
  const v = voices.find(v => v.name === S.set.voice) || voices.find(v => /natural|online/i.test(v.name)) || voices[0]; if (v) u.voice = v;
  speechSynthesis.speak(u);
}
let navId = 0;
function later(t) { const id = navId, v = t; setTimeout(() => { if (id === navId) speak(v); }, 200); }
const spk = (t, cls = '') => `<button class="spk ${cls}" data-act="say" data-t="${esc(t)}" aria-label="Escuchar">${SPK}</button>`;

/* ---------- XP, racha, niveles, logros ---------- */
function addXP(n) { S.xp += n; const k = dkey(); S.days[k] = (S.days[k] || 0) + n; checkAch(); save(); header(); }
function streak() { let n = 0, d = new Date(); const g = S.set.goal; if ((S.days[dkey(d)] || 0) < g) d.setDate(d.getDate() - 1);
  while ((S.days[dkey(d)] || 0) >= g) { n++; d.setDate(d.getDate() - 1); } return n; }
function level() { let i = 0; while (i + 1 < LEVELS.length && S.xp >= LEVELS[i + 1][0]) i++; const nx = LEVELS[i + 1];
  return {i, name: LEVELS[i][1], es: LEVELS[i][2], pct: nx ? (S.xp - LEVELS[i][0]) / (nx[0] - LEVELS[i][0]) : 1, next: nx}; }
const nDone = () => Object.keys(S.done).length;
const ACH = [
  ['ilk', 'İlk adım', 'Completá tu primera lección', () => nDone() >= 1],
  ['hafta', 'Primera semana', 'Terminá las 5 lecciones de la semana 1', () => weekDone(1)],
  ['yari', 'Mitad del camino', '20 lecciones completas', () => nDone() >= 20],
  ['mezun', 'Mezun', 'Graduado: las 40 lecciones', () => nDone() >= 40],
  ['r3', 'Constante', 'Racha de 3 días', () => streak() >= 3],
  ['r7', 'Una semana sin parar', 'Racha de 7 días', () => streak() >= 7],
  ['r30', 'Imparable', 'Racha de 30 días', () => streak() >= 30],
  ['t100', 'Cien tarjetas', '100 repasos de flashcards', () => S.revs >= 100],
  ['t1000', 'Memoria de hierro', '1000 repasos', () => S.revs >= 1000],
  ['sahne', 'Actor', 'Completá tu primera escena', () => Object.keys(S.scenes).length >= 1],
  ['sahne8', 'Listo para viajar', 'Las 8 escenas completas', () => Object.keys(S.scenes).length >= 8],
  ['hiz', 'Velocista', '15 aciertos en Contrarreloj', () => (S.best.speed || 0) >= 15],
  ['sayi', 'Contador', '10 números seguidos sin error', () => (S.best.num || 0) >= 10],
  ['uyum', 'Armónico', '15 sufijos seguidos sin error', () => (S.best.harm || 0) >= 15],
  ['fil', 'Memoria de elefante', 'Parejas en menos de 30 segundos', () => S.best.match && S.best.match < 30],
  ['lv5', 'Komşu', 'Llegá al nivel 5', () => level().i >= 4]
];
function checkAch() { ACH.forEach(([k, n]) => { if (!S.ach[k] && ACH.find(a => a[0] === k)[3]()) { S.ach[k] = Date.now(); setTimeout(() => toast('Logro desbloqueado: ' + n), 400); } }); }
function header() { $('#cStreak').textContent = streak() + (streak() === 1 ? ' día' : ' días'); $('#cXp').textContent = S.xp + ' XP';
  const L = level(); $('#cLv').textContent = 'Nivel ' + (L.i + 1) + ' · ' + L.name; const n = dueCards().length, b = $('#due'); b.hidden = !n; b.textContent = n; }

/* ---------- repetición espaciada (SM-2 con pasos de aprendizaje) ---------- */
const MIN = 6e4, MAXI = 60;
function dueCards() { const now = Date.now(); return Object.entries(S.cards).filter(([id, c]) => ITEMS[id.split(':')[0]] && c.d <= now).sort((a, b) => a[1].d - b[1].d).map(e => e[0]); }
function sched(c0, g) {
  const c = Object.assign({}, c0), now = Date.now();
  if (!c.i) {
    if (g === 1) { c.s = 0; c.d = now + MIN; }
    else if (g === 2) { c.d = now + (c.s ? 10 : 6) * MIN; }
    else if (g === 3 && !c.s) { c.s = 1; c.d = now + 10 * MIN; }
    else { c.i = g === 4 ? Math.max(4, c.li || 0) : Math.max(1, Math.round((c.li || 0) * .5)); c.d = dayStart(now) + c.i * DAY; }
  } else {
    if (g === 1) { c.l = (c.l || 0) + 1; c.e = Math.max(1.3, c.e - .2); c.li = c.i; c.i = 0; c.s = 0; c.d = now + 10 * MIN; }
    else { if (g === 2) { c.e = Math.max(1.3, c.e - .15); c.i = Math.max(c.i + 1, Math.round(c.i * 1.2)); }
      if (g === 3) c.i = Math.max(c.i + 1, Math.round(c.i * c.e));
      if (g === 4) { c.e += .15; c.i = Math.max(c.i + 2, Math.round(c.i * c.e * 1.3)); }
      c.i = Math.min(MAXI, c.i); if (c.i > 4) c.i = Math.round(c.i * (.95 + Math.random() * .1)); c.d = dayStart(now) + c.i * DAY; }
  }
  c.r = (c.r || 0) + 1; c.t = now; return c;
}
function ivlLabel(c) { const ms = c.d - Date.now(); if (!c.i) return ms < 3600e3 ? Math.max(1, Math.round(ms / MIN)) + ' min' : 'mañana'; return c.i === 1 ? '1 día' : c.i < 30 ? c.i + ' días' : Math.round(c.i / 30 * 10) / 10 + ' meses'; }
function addCards(items, wrong) {
  const t = dayStart() + DAY;
  items.forEach(it => {
    if (!S.cards[it.id]) S.cards[it.id] = wrong.has(it.id) ? {i:0, s:0, e:2.5, d:Date.now(), r:0, t:0} : {i:1, s:0, e:2.5, d:t, r:0, t:0};
    if (it.star && S.set.rev && !S.cards[it.id + ':r']) S.cards[it.id + ':r'] = {i:0, s:0, e:2.5, d:t, r:0, t:0};
  });
}

/* ---------- navegación ---------- */
let cur = {v: 'inicio'}, keyH = null;
function route() {
  navId++; const h = (location.hash || '#inicio').slice(1); let m; keyH = null; try { speechSynthesis.cancel(); } catch (e) {}
  if ((m = h.match(/^semana-(\d)$/))) cur = {v: 'semana', w: +m[1]};
  else if ((m = h.match(/^leccion-(\d)-(\d)$/))) cur = {v: 'leccion', id: m[1] + '-' + m[2]};
  else if ((m = h.match(/^escena-(\d)$/))) cur = {v: 'escena', w: +m[1]};
  else if ((m = h.match(/^juego-([a-z]+)$/))) cur = {v: 'juego', g: m[1]};
  else cur = {v: h};
  if (!V[cur.v]) cur = {v: 'inicio'};
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.v === ({semana:'curso', leccion:'curso', escena:'curso', juego:'juegos'}[cur.v] || cur.v)));
  V[cur.v](); header(); window.scrollTo(0, 0);
}
const render = () => V[cur.v]();
addEventListener('hashchange', route);

/* ---------- vistas ---------- */
const weekDone = n => W[n - 1].lessons.every(l => S.done[l.id]);
const weekPct = n => W[n - 1].lessons.filter(l => S.done[l.id]).length / 5;
const nextLesson = () => LESSONS.find(l => !S.done[l.id]);
function pool() { const p = ALL.filter(it => S.done[it.l]); return p.length >= 8 ? p : ALL.filter(it => it.w === 1); }
const SKY = `<svg class="sky" viewBox="0 0 800 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#2a52ad">
<rect x="0" y="112" width="800" height="18"/><path d="M60 112v-30a40 40 0 0 1 80 0v30z"/><circle cx="100" cy="64" r="3"/><rect x="40" y="40" width="6" height="72"/><path d="M40 40l3-14 3 14z"/><rect x="154" y="40" width="6" height="72"/><path d="M154 40l3-14 3 14z"/>
<path d="M300 112V90a62 62 0 0 1 124 0v22z"/><path d="M272 112v-16a24 24 0 0 1 48 0v16zM404 112v-16a24 24 0 0 1 48 0v16z"/><rect x="250" y="18" width="7" height="94"/><path d="M250 18l3.5-16 3.5 16z"/><rect x="467" y="18" width="7" height="94"/><path d="M467 18l3.5-16 3.5 16z"/><rect x="230" y="40" width="6" height="72"/><path d="M230 40l3-14 3 14z"/><rect x="488" y="40" width="6" height="72"/><path d="M488 40l3-14 3 14z"/>
<rect x="590" y="50" width="34" height="62"/><path d="M584 52h46l-23-34z"/><rect x="604" y="6" width="6" height="14"/>
<path d="M660 112c20-12 40-12 60 0s40 12 80 0v18H660z" opacity=".6"/></g><circle cx="720" cy="34" r="16" fill="#f2b632"/><circle cx="728" cy="30" r="14" fill="#173a86"/></svg>`;

const V = {};
V.inicio = () => {
  const L = level(), nl = nextLesson(), due = dueCards().length, today = S.days[dkey()] || 0, g = S.set.goal;
  const wotd = pool()[seeded(pool().length)], fact = DATA.facts[seeded(DATA.facts.length)];
  const curW = nl ? nl.w : 8;
  app.innerHTML = `
  <section class="hero"><div><h1>Merhaba, ${esc(S.name)}!</h1><p>${nl ? `Semana ${nl.w}: ${esc(W[nl.w-1].t)}. ${esc(W[nl.w-1].goal)}` : 'Terminaste el curso. Seguí repasando para llegar fresco al viaje.'}</p></div>${SKY}</section>
  <div class="cta">
   ${nl ? `<button class="pri" data-go="#leccion-${nl.id}">Continuar: lección ${nl.w}.${nl.k} · ${esc(nl.t)}</button>` : `<button class="pri" data-go="#juegos">Jugar un rato</button>`}
   <button class="sec" data-go="#repaso">${due ? `Repasar ${due} tarjeta${due > 1 ? 's' : ''}` : 'Sin repasos pendientes'}</button>
  </div>
  ${installCard()}${syncAd()}
  <div class="grid">
   <div class="card stat"><b>${streak()}</b><span>días de racha (meta: ${g} XP por día)</span><div class="bar" style="margin-top:10px"><i style="width:${Math.min(100, today / g * 100)}%"></i></div><span class="sm">Hoy: ${today} / ${g} XP</span></div>
   <div class="card stat"><b>${esc(L.name)}</b><span>Nivel ${L.i + 1}: '${esc(L.es)}'</span><div class="bar" style="margin-top:10px"><i style="width:${L.pct * 100}%"></i></div><span class="sm">${L.next ? `${L.next[0] - S.xp} XP para ${esc(L.next[1])}` : 'Nivel máximo'}</span></div>
   <div class="card stat"><b>${nDone()} / 40</b><span>lecciones completas</span><div class="bar" style="margin-top:10px"><i style="width:${nDone() / 40 * 100}%"></i></div><span class="sm">${Object.keys(S.cards).length} tarjetas en tu mazo</span></div>
  </div>
  <h2 style="margin-top:28px">Tu viaje de 8 semanas</h2>
  <div class="weeks">${W.map(w => `<a class="wk ${w.n === curW && nl ? 'cur' : ''}" href="#semana-${w.n}"><small>Semana ${w.n}${weekDone(w.n) ? ' · completa' : ''}</small><b>${esc(w.t)}</b><div class="bar"><i style="width:${weekPct(w.n) * 100}%"></i></div></a>`).join('')}</div>
  <div class="grid" style="margin-top:24px">
   <div class="card"><div class="q">Palabra del día</div><div class="row" style="flex-wrap:nowrap"><div style="flex:1"><div class="tr" style="font-size:30px">${esc(wotd.tr)}</div><div>${esc(wotd.es)}</div><div class="pr">[${esc(wotd.pr)}]</div></div>${spk(wotd.tr)}</div></div>
   <div class="card"><div class="q">¿Sabías que…?</div><p style="margin:0">${esc(fact)}</p></div>
  </div>
  <h2 style="margin-top:28px">Logros</h2>
  <div class="ach">${ACH.map(a => `<span class="${S.ach[a[0]] ? 'on' : ''}" title="${esc(a[2])}">${esc(a[1])}</span>`).join('')}</div>`;
};

V.curso = () => {
  app.innerHTML = `<h1>El curso</h1>
  <p class="mut">Ritmo sugerido: <b>una lección por día, cinco días por semana</b>, más 10–15 minutos diarios de repaso de tarjetas. El fin de semana, la escena de la semana y algún juego. En 8 semanas llegás con unas 550 palabras y frases de supervivencia.</p>
  <div class="list">${W.map(w => `<a class="li ${weekDone(w.n) ? 'ok' : ''}" href="#semana-${w.n}"><span class="n">${w.n}</span><span class="t"><b>${esc(w.t)}</b><small>${esc(w.goal)}</small></span><span class="mut sm">${Math.round(weekPct(w.n) * 5)}/5</span></a>`).join('')}</div>`;
};

V.semana = () => {
  const w = W[cur.w - 1];
  app.innerHTML = `<p><a href="#curso">← Curso</a></p><h1>Semana ${w.n}: ${esc(w.t)}</h1><p class="mut">${esc(w.goal)}</p>
  <div class="list">${w.lessons.map(l => `<a class="li ${S.done[l.id] ? 'ok' : ''}" href="#leccion-${l.id}"><span class="n">${S.done[l.id] ? '✓' : l.k}</span><span class="t"><b>${esc(l.t)}</b><small>${l.list.length} palabras y frases</small></span></a>`).join('')}
   <a class="li ${S.scenes[w.n] ? 'ok' : ''}" href="#escena-${w.n}"><span class="n">${S.scenes[w.n] ? '✓' : '★'}</span><span class="t"><b>Escena: ${esc(w.scene.t)}</b><small>Diálogo de práctica con ${esc(w.scene.who)}${weekDone(w.n) ? '' : '. Conviene hacerla después de las 5 lecciones'}</small></span></a></div>
  <h2 style="margin-top:28px">Mini gramática</h2><div class="gram">${w.gram}</div>
  <div class="row" style="margin-top:20px">${w.n > 1 ? `<button class="ghost" data-go="#semana-${w.n - 1}">← Semana ${w.n - 1}</button>` : ''}${w.n < 8 ? `<button class="ghost" data-go="#semana-${w.n + 1}">Semana ${w.n + 1} →</button>` : ''}</div>`;
};

/* ---------- lección ---------- */
let LS = null;
function makeQuiz(l) {
  const items = l.list, wk = W[l.w - 1].lessons.flatMap(x => x.list);
  return shuffle(items).slice(0, 12).map(it => {
    const c = clean(it.tr), words = c.split(' ').length, ell = it.tr.includes('…');
    const types = ['tr2es', 'es2tr', 'listen'];
    if (!ell && words >= 3 && words <= 7) types.push('build', 'build');
    if (!ell && words <= 2 && c.length <= 16) types.push('type', 'type');
    return mkQ(pick(types), it, items, wk);
  });
}
function mkQ(type, it, items, wk) {
  const field = type === 'es2tr' ? 'tr' : 'es';
  const others = shuffle(items.filter(x => x.id !== it.id)).concat(shuffle(wk.filter(x => x.id !== it.id)));
  const opts = [it[field]];
  for (const o of others) { if (opts.length >= 4) break; if (!opts.includes(o[field])) opts.push(o[field]); }
  return {type, it, opts: shuffle(opts), ans: it[field], toks: shuffle(clean(it.tr).split(' '))};
}
V.leccion = () => {
  const l = LESSONS.find(x => x.id === cur.id);
  if (!LS || LS.id !== l.id) LS = {id: l.id, l, step: 'intro', i: 0, q: [], qi: 0, wrong: new Set(), ok: 0, fb: null};
  const s = LS, total = l.list.length + 12;
  const done = s.step === 'intro' ? 0 : s.step === 'learn' ? s.i : s.step === 'quiz' ? l.list.length + Math.min(12, s.qi) : total;
  const top = `<div class="prog"><button class="x" data-go="#semana-${l.w}" aria-label="Salir">✕</button><div class="bar"><i style="width:${done / total * 100}%"></i></div></div>`;
  if (s.step === 'intro') {
    app.innerHTML = `<div class="stage">${top}<p class="mut">Semana ${l.w} · Lección ${l.k}</p><h1>${esc(l.t)}</h1><p style="font-size:18px">${esc(l.intro)}</p>
     ${l.k === 1 ? `<details style="margin:16px 0"><summary>Mini gramática de la semana</summary><div>${W[l.w-1].gram}</div></details>` : ''}
     <p class="mut">${l.list.length} palabras y frases · primero las conocés, después las practicás.</p>
     ${!voices.length && engine() === 'browser' ? voiceWarn() : ''}
     <button class="pri" style="width:100%;min-height:56px" data-act="lStart">Empezar</button></div>`;
    keyH = e => { if (e.key === 'Enter') act.lStart(); };
  } else if (s.step === 'learn') {
    const it = l.list[s.i];
    app.innerHTML = `<div class="stage">${top}<div class="q">Nueva ${it.tr.includes(' ') ? 'frase' : 'palabra'} · ${s.i + 1} de ${l.list.length}${it.star ? ' · <span style="color:var(--red)">★ supervivencia</span>' : ''}</div>
     <div class="flash">${spk(it.tr, 'lg')}<div class="tr" style="margin-top:14px">${esc(it.tr)}</div><div class="pr">[${esc(it.pr)}]</div><div class="es">${esc(it.es)}</div>${it.note ? `<div class="note">${esc(it.note)}</div>` : ''}</div>
     <div class="row"><button class="ghost" data-act="lPrev" ${s.i ? '' : 'disabled'} style="flex:1">← Anterior</button><button class="pri" data-act="lNext" style="flex:2">${s.i + 1 < l.list.length ? 'Siguiente' : 'A practicar'}</button></div>
     <p class="mut sm" style="text-align:center">Repetila en voz alta antes de seguir. Teclas: Enter siguiente, R repetir audio.</p></div>`;
    if (S.set.auto) later(it.tr);
    keyH = e => { if (e.key === 'Enter' || e.key === 'ArrowRight') act.lNext(); else if (e.key === 'ArrowLeft') act.lPrev(); else if (e.key === 'r') speak(it.tr); };
  } else if (s.step === 'quiz') { renderQ(top); }
  else {
    const first = !S.done[l.id] || s.firstTime;
    app.innerHTML = `<div class="stage" style="text-align:center">${top}<h1>Harika!</h1><p style="font-size:18px">Terminaste <b>${esc(l.t)}</b>.</p>
     <div class="grid" style="margin:20px 0"><div class="card stat"><b>${s.ok}</b><span>respuestas correctas</span></div><div class="card stat"><b>+${s.xp}</b><span>XP ganados</span></div><div class="card stat"><b>${l.list.length}</b><span>${first ? 'tarjetas nuevas en tu mazo' : 'tarjetas repasadas'}</span></div></div>
     <p class="mut">Las tarjetas de esta lección aparecen mañana en <b>Repasar</b>. Las que fallaste, hoy mismo.</p>
     <div class="cta">${nextLesson() ? `<button class="pri" data-go="#leccion-${nextLesson().id}">Siguiente lección</button>` : ''}<button class="sec" data-go="#semana-${l.w}">Volver a la semana</button></div></div>`;
    keyH = null;
  }
};
function voiceWarn() { return `<div class="warn">No encontramos una voz turca en este dispositivo, así que el audio puede no sonar o sonar con acento raro. <b>En Android:</b> Ajustes → buscá <b>Texto a voz</b> → Motor preferido: Google → ⚙ → <b>Instalar datos de voz</b> → Türkçe. Después cerrá y abrí la app. <b>En la compu:</b> usá Microsoft Edge, que trae voces turcas muy buenas. Mientras tanto, guiate por la pronunciación escrita. <a href="#ajustes">Ajustes de voz</a></div>`; }
function renderQ(top) {
  const s = LS, q = s.q[s.qi], it = q.it; let body = '';
  if (q.type === 'tr2es') body = `<div class="q">¿Qué significa?</div><div class="flash">${spk(it.tr, 'sm')}<div class="tr" style="margin-top:8px">${esc(it.tr)}</div></div>${optsHTML(q)}`;
  if (q.type === 'es2tr') body = `<div class="q">¿Cómo se dice en turco?</div><div class="flash"><div class="tr" style="color:var(--ink)">${esc(it.es)}</div></div>${optsHTML(q)}`;
  if (q.type === 'listen') body = `<div class="q">Escuchá y elegí el significado</div><div class="flash">${spk(it.tr, 'lg')}<p class="mut sm" style="margin-bottom:0">Tocá para volver a escuchar (R)</p></div>${optsHTML(q)}`;
  if (q.type === 'type') body = `<div class="q">Escribilo en turco</div><div class="flash"><div class="tr" style="color:var(--ink)">${esc(it.es)}</div></div>
    <form data-form="type"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Escribí en turco…" ${s.fb ? 'disabled' : ''}>${keysHTML()}${s.fb ? '' : '<button class="pri" style="width:100%">Comprobar</button>'}</form>`;
  if (q.type === 'build') { q.sel = q.sel || [];
    body = `<div class="q">Armá la frase en turco</div><div class="flash" style="padding:18px"><div class="tr" style="color:var(--ink);font-size:24px">${esc(it.es)}</div></div>
    <div class="slot">${q.sel.map((k, j) => `<button class="tok" data-act="unTok" data-j="${j}">${esc(q.toks[k])}</button>`).join('')}</div>
    <div class="row">${q.toks.map((t, k) => `<button class="tok ${q.sel.includes(k) ? 'used' : ''}" data-act="tok" data-k="${k}">${esc(t)}</button>`).join('')}</div>
    ${s.fb ? '' : `<button class="pri" style="width:100%;margin-top:16px" data-act="chkBuild" ${q.sel.length === q.toks.length ? '' : 'disabled'}>Comprobar</button>`}`; }
  app.innerHTML = `<div class="stage">${top}${body}${s.fb ? fbHTML(s.fb, it) : ''}</div>`;
  if (q.type === 'listen' && !s.fb) later(it.tr);
  if (q.type === 'type' && !s.fb) $('#ans').focus();
  keyH = e => {
    if (s.fb) { if (e.key === 'Enter') { e.preventDefault(); act.qNext(); } return; }
    if (e.target.tagName === 'INPUT') return;
    if (q.opts && /^[1-4]$/.test(e.key) && (q.type === 'tr2es' || q.type === 'es2tr' || q.type === 'listen')) answer(q.opts[+e.key - 1]);
    if (e.key === 'r') speak(it.tr);
  };
}
const optsHTML = q => `<div class="opts">${q.opts.map((o, k) => { const f = LS.fb; const cls = f ? (o === q.ans ? 'good' : o === f.pick ? 'bad' : '') : '';
  return `<button class="opt ${cls}" data-act="opt" data-k="${k}" ${f ? 'disabled' : ''}><kbd>${k + 1}</kbd>${esc(o)}</button>`; }).join('')}</div>`;
const keysHTML = () => `<div class="keys">${['ç','ğ','ı','İ','ö','ş','ü'].map(c => `<button type="button" data-act="key" data-c="${c}">${c}</button>`).join('')}</div>`;
const fbHTML = (f, it) => `<div class="fb ${f.ok ? 'good' : 'bad'}"><div class="m"><b>${f.ok ? pick(['¡Muy bien!', 'Aferin! (¡bravo!)', '¡Exacto!', 'Süper!']) : 'Respuesta correcta:'}</b>${f.msg ? `<div class="sm">${esc(f.msg)}</div>` : ''}<div><b style="color:var(--pri)">${esc(it.tr)}</b> = ${esc(it.es)} <span class="mut sm">[${esc(it.pr)}]</span></div></div>${spk(it.tr, 'sm')}<button class="${f.ok ? 'sec' : 'pri'}" data-act="qNext" autofocus>Continuar</button></div>`;
function answer(pickTxt, ok, msg) {
  const s = LS, q = s.q[s.qi]; if (s.fb) return;
  if (ok === undefined) ok = pickTxt === q.ans;
  s.fb = {ok, pick: pickTxt, msg};
  if (ok) { s.ok++; s.xp += 2; addXP(2); } else { s.wrong.add(q.it.id); s.rq = s.rq || {}; s.rq[q.it.id] = (s.rq[q.it.id] || 0) + 1; if (s.rq[q.it.id] <= 2) s.q.push(mkQ(q.type === 'type' || q.type === 'build' ? 'tr2es' : q.type, q.it, s.l.list, W[s.l.w - 1].lessons.flatMap(x => x.list))); }
  beep(ok); if (ok && q.type !== 'listen') speak(q.it.tr);
  render();
}
function checkTyped(v, it) {
  const a = norm(v), b = norm(it.tr);
  if (!a) return null;
  if (a === b) return [true];
  if (deacc(a) === deacc(b)) return [true, 'Casi perfecto: ojo con las letras especiales (ç ş ğ ı ö ü).'];
  if (b.length > 5 && lev(a, b) <= 1) return [true, 'Un pequeño error de tipeo: fijate la ortografía.'];
  return [false, 'Escribiste: ' + v];
}

/* ---------- repaso SRS ---------- */
let RS = null;
V.repaso = () => {
  const due = dueCards();
  if (!RS || RS.ended) RS = {q: due, i: 0, show: false, n: 0, again: 0, ended: false};
  const total = Object.keys(S.cards).length;
  if (RS.i >= RS.q.length) {
    const more = dueCards(); if (more.length && RS.n) { RS.q = more; RS.i = 0; return V.repaso(); }
    RS.ended = RS.n > 0;
    const soon = Object.values(S.cards).filter(c => c.d > Date.now() && c.d < Date.now() + 3600e3).length;
    const fc = Array.from({length: 7}, (_, k) => { const a = dayStart() + (k + 1) * DAY; return Object.values(S.cards).filter(c => c.d >= a && c.d < a + DAY).length; });
    const mx = Math.max(1, ...fc), mature = Object.values(S.cards).filter(c => c.i >= 21).length, young = Object.values(S.cards).filter(c => c.i > 0 && c.i < 21).length;
    app.innerHTML = `<h1>${RS.n ? '¡Repaso terminado!' : 'Repasar'}</h1>
     ${RS.n ? `<p style="font-size:18px">Repasaste <b>${RS.n}</b> tarjetas hoy en esta sesión. Volvé mañana: la constancia es lo que hace funcionar la repetición espaciada.</p>` : total ? '<p style="font-size:18px">No hay tarjetas pendientes ahora. ¡Estás al día!</p>' : '<p style="font-size:18px">Tu mazo está vacío. Cada lección que completes agrega sus tarjetas acá.</p>'}
     ${soon ? `<p class="mut">${soon} tarjeta${soon > 1 ? 's' : ''} en aprendizaje vuelve${soon > 1 ? 'n' : ''} dentro de la próxima hora.</p>` : ''}
     <div class="grid" style="margin:18px 0"><div class="card stat"><b>${total}</b><span>tarjetas en el mazo</span></div><div class="card stat"><b>${young}</b><span>en memoria corta (menos de 21 días)</span></div><div class="card stat"><b>${mature}</b><span>maduras (21 días o más)</span></div></div>
     <div class="card"><div class="q">Tarjetas de los próximos 7 días</div><div class="fc">${fc.map((n, k) => { const d = new Date(dayStart() + (k + 1) * DAY); return `<div><span>${n}</span><i style="height:${n / mx * 60}px"></i><span>${['dom','lun','mar','mié','jue','vie','sáb'][d.getDay()]}</span></div>`; }).join('')}</div></div>
     <details style="margin-top:18px"><summary>¿Cómo funciona?</summary><p>Esto es repetición espaciada, el mismo método de Anki. Cada tarjeta vuelve justo cuando estás por olvidarla: si la sabés bien, el intervalo crece (1 día, 3, 8, 20…); si la olvidás, vuelve a empezar. Sé honesto con los botones: <b>Otra vez</b> si no te acordabas, <b>Difícil</b> si te costó, <b>Bien</b> si salió, <b>Fácil</b> si fue instantáneo.</p><p>Las frases marcadas con ★ también aparecen al revés (español → turco), porque en el viaje vas a necesitar decirlas, no solo entenderlas.</p></details>
     <div class="cta">${nextLesson() ? `<button class="pri" data-go="#leccion-${nextLesson().id}">Seguir con el curso</button>` : ''}<button class="sec" data-go="#juegos">Practicar con juegos</button></div>`;
    keyH = null; return;
  }
  const id = RS.q[RS.i], c = S.cards[id], rev = id.endsWith(':r'), it = ITEMS[id.split(':')[0]], listen = S.set.listen && !rev;
  const front = rev ? `<div class="q">¿Cómo se dice en turco?</div><div class="tr" style="color:var(--ink)">${esc(it.es)}</div>`
    : listen ? `<div class="q">Escuchá: ¿qué significa?</div>${spk(it.tr, 'lg')}` : `<div class="q">¿Qué significa?</div><div class="tr">${esc(it.tr)}</div>`;
  const back = `<hr style="border:0;border-top:2px solid var(--line);margin:18px 0">${rev || listen ? `<div class="tr">${esc(it.tr)}</div>` : ''}<div class="pr">[${esc(it.pr)}]</div><div class="es">${rev ? '' : esc(it.es)}</div>${it.note ? `<div class="note">${esc(it.note)}</div>` : ''}<div style="margin-top:12px">${spk(it.tr)}</div>`;
  app.innerHTML = `<div class="stage"><div class="prog"><span class="mut sm">${RS.q.length - RS.i} pendientes</span><div class="bar"><i style="width:${RS.i / RS.q.length * 100}%"></i></div><span class="mut sm">Semana ${it.w}</span></div>
   <div class="flash">${front}${RS.show ? back : ''}</div>
   ${RS.show ? `<div class="rate">${[[1, 'Otra vez', 'r1'], [2, 'Difícil', ''], [3, 'Bien', 'r3'], [4, 'Fácil', '']].map(([g, n, cl]) => `<button class="${cl}" data-act="rate" data-g="${g}">${n}<small>${ivlLabel(sched(c, g))}</small></button>`).join('')}</div><p class="mut sm" style="text-align:center">Teclas 1–4</p>`
     : `<button class="pri" style="width:100%;min-height:56px" data-act="flip">Mostrar respuesta</button><p class="mut sm" style="text-align:center">Pensá la respuesta (o decila en voz alta) antes de darla vuelta. Tecla: espacio.</p>`}</div>`;
  if (!RS.show && !rev && (S.set.auto || listen)) later(it.tr);
  if (RS.show && rev && S.set.auto) later(it.tr);
  keyH = e => { if (!RS.show && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); act.flip(); } else if (RS.show && /^[1-4]$/.test(e.key)) act.rate({g: e.key}); else if (e.key === 'r') speak(it.tr); };
};

/* ---------- juegos ---------- */
const GI = {
  parejas: '<svg viewBox="0 0 48 48"><rect x="4" y="8" width="18" height="24" rx="4" fill="#173a86"/><rect x="26" y="16" width="18" height="24" rx="4" fill="#0b8782"/></svg>',
  reloj: '<svg viewBox="0 0 48 48"><circle cx="24" cy="26" r="17" fill="#d50a17"/><path d="M24 15v12l8 5" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="19" y="3" width="10" height="5" rx="2" fill="#d50a17"/></svg>',
  escucha: '<svg viewBox="0 0 48 48"><path d="M8 24a16 16 0 0 1 32 0v10a5 5 0 0 1-5 5h-3V27h6v-3a14 14 0 0 0-28 0v3h6v12h-3a5 5 0 0 1-5-5z" fill="#173a86"/></svg>',
  numeros: '<svg viewBox="0 0 48 48"><rect x="4" y="6" width="40" height="36" rx="8" fill="#f2b632"/><text x="24" y="33" font-size="20" font-weight="700" text-anchor="middle" fill="#14213d" font-family="Lexend">123</text></svg>',
  armonia: '<svg viewBox="0 0 48 48"><circle cx="16" cy="24" r="12" fill="#0b8782"/><circle cx="32" cy="24" r="12" fill="#173a86" opacity=".85"/></svg>',
  escenas: '<svg viewBox="0 0 48 48"><path d="M4 10h26v18H14l-6 6v-6H4z" fill="#173a86"/><path d="M44 18H34v12H22v4h12l6 6v-6h4z" fill="#d50a17"/></svg>'
};
V.juegos = () => {
  const n = ALL.filter(it => S.done[it.l]).length;
  app.innerHTML = `<h1>Juegos</h1><p class="mut">${n >= 8 ? `Los juegos usan las ${n} palabras de las lecciones que completaste.` : 'Todavía no completaste lecciones: los juegos usan el vocabulario de la semana 1.'} Recuperar palabras de memoria jugando también cuenta como práctica.</p>
  <div class="games">
   ${[['parejas', 'Parejas', 'Uní cada palabra turca con su traducción, contra reloj.', S.best.match ? `Mejor tiempo: ${S.best.match} s` : ''],
      ['reloj', 'Contrarreloj', '60 segundos para acertar todo lo que puedas.', S.best.speed ? `Récord: ${S.best.speed}` : ''],
      ['escucha', 'Oído turco', 'Escuchá y elegí qué significa. Solo audio, sin texto.', S.best.listen ? `Récord: ${S.best.listen}/10` : ''],
      ['numeros', 'Números', 'Precios, cantidades y horas: leé o escuchá y respondé.', S.best.num ? `Mejor racha: ${S.best.num}` : ''],
      ['armonia', 'Armonía', 'Elegí el sufijo correcto: -ler o -lar, mi o mı, -de o -da…', S.best.harm ? `Mejor racha: ${S.best.harm}` : ''],
      ['escenas', 'Escenas', 'Diálogos de la vida real: elegí qué responder.', `${Object.keys(S.scenes).length}/8 completas`]]
     .map(([k, t, d, b]) => `<button class="game" data-go="${k === 'escenas' ? '#juego-escenas' : '#juego-' + k}">${GI[k]}<b>${t}</b><span>${d}</span>${b ? `<span style="color:var(--tq);font-weight:600">${b}</span>` : ''}</button>`).join('')}
  </div>`;
};
let G = null;
V.juego = () => { const f = GAMES[cur.g]; if (!f) { location.hash = '#juegos'; return; } if (!G || G.k !== cur.g) G = {k: cur.g}; f(); };
const gTop = t => `<p><a href="#juegos">← Juegos</a></p><h1>${t}</h1>`;
function mcRound(p) { const it = pick(p), opts = [it.es]; for (const o of shuffle(p)) { if (opts.length >= 4) break; if (!opts.includes(o.es)) opts.push(o.es); } return {it, opts: shuffle(opts)}; }
const GAMES = {
  parejas() {
    if (!G.tiles) { const its = shuffle(pool()).slice(0, 6); G.tiles = shuffle(its.flatMap(it => [{id: it.id, t: it.tr, tr: 1}, {id: it.id, t: it.es}])); G.sel = null; G.left = 6; G.t0 = Date.now(); G.pen = 0; }
    if (!G.left) {
      const t = Math.round((Date.now() - G.t0) / 1000) + G.pen; const best = !S.best.match || t < S.best.match; if (best) S.best.match = t; addXP(10);
      app.innerHTML = `${gTop('Parejas')}<div class="flash"><div class="big">${t} s</div><p>${best ? '¡Nuevo récord!' : `Récord: ${S.best.match} s`} · +10 XP</p></div><button class="pri" data-act="gAgain">Jugar otra vez</button>`; return; }
    app.innerHTML = `${gTop('Parejas')}<p class="mut">Tocá una palabra turca y su traducción. Cada error suma 2 segundos.</p>
     <div class="tiles">${G.tiles.map((x, k) => `<button class="tile ${x.tr ? 'tr1' : ''} ${x.done ? 'done' : ''} ${G.sel === k ? 'sel' : ''}" data-act="tile" data-k="${k}">${esc(x.t)}</button>`).join('')}</div>`;
  },
  reloj() {
    if (!G.on && G.score === undefined) { app.innerHTML = `${gTop('Contrarreloj')}<div class="flash"><p style="font-size:18px">Tenés 60 segundos. Cada acierto suma un punto.</p><button class="pri" data-act="speedGo">¡Empezar!</button></div>`; return; }
    if (!G.on) { app.innerHTML = `${gTop('Contrarreloj')}<div class="flash"><div class="big">${G.score}</div><p>aciertos · ${G.score >= (S.best.speed || 0) ? '¡récord!' : 'récord: ' + S.best.speed} · +${G.score} XP</p></div><button class="pri" data-act="gAgain">Otra vez</button>`; return; }
    const r = G.r; const left = Math.max(0, Math.ceil((G.end - Date.now()) / 1000));
    app.innerHTML = `${gTop('Contrarreloj')}<div class="prog"><b id="clock">${left} s</b><div class="bar"><i id="clockBar" style="width:${left / 60 * 100}%"></i></div><b>${G.score}</b></div>
     <div class="flash"><div class="tr">${esc(r.it.tr)}</div></div><div class="opts">${r.opts.map((o, k) => `<button class="opt" data-act="speedOpt" data-k="${k}"><kbd>${k + 1}</kbd>${esc(o)}</button>`).join('')}</div>`;
    keyH = e => { if (/^[1-4]$/.test(e.key)) act.speedOpt({k: +e.key - 1}); };
  },
  escucha() {
    if (G.n === undefined) { G.n = 0; G.score = 0; G.r = mcRound(pool()); G.fb = null; }
    if (G.n >= 10) { if (G.score > (S.best.listen || 0)) S.best.listen = G.score; addXP(G.score);
      app.innerHTML = `${gTop('Oído turco')}<div class="flash"><div class="big">${G.score}/10</div><p>+${G.score} XP</p></div><button class="pri" data-act="gAgain">Otra vez</button>`; return; }
    const r = G.r;
    app.innerHTML = `${gTop('Oído turco')}<div class="prog"><span class="mut">${G.n + 1}/10</span><div class="bar"><i style="width:${G.n * 10}%"></i></div><b>${G.score}</b></div>
     ${!voices.length && engine() === 'browser' ? voiceWarn() : ''}
     <div class="flash">${spk(r.it.tr, 'lg')}${G.fb ? `<div class="tr" style="margin-top:12px">${esc(r.it.tr)}</div><div class="pr">[${esc(r.it.pr)}]</div>` : '<p class="mut sm">Tocá para repetir (R)</p>'}</div>
     <div class="opts">${r.opts.map((o, k) => `<button class="opt ${G.fb ? (o === r.it.es ? 'good' : o === G.fb ? 'bad' : '') : ''}" data-act="lisOpt" data-k="${k}" ${G.fb ? 'disabled' : ''}><kbd>${k + 1}</kbd>${esc(o)}</button>`).join('')}</div>
     ${G.fb ? '<button class="pri" style="width:100%;margin-top:14px" data-act="lisNext">Siguiente</button>' : ''}`;
    if (!G.fb) later(r.it.tr);
    keyH = e => { if (G.fb) { if (e.key === 'Enter') act.lisNext(); } else if (/^[1-4]$/.test(e.key)) act.lisOpt({k: +e.key - 1}); else if (e.key === 'r') speak(r.it.tr); };
  },
  numeros() {
    G.mode = G.mode || 'oir'; G.range = G.range || '100'; G.streak = G.streak || 0;
    if (G.n === undefined) newNum();
    const ranges = [['10', '0–10'], ['100', '0–100'], ['1000', '0–1000'], ['precio', 'Precios'], ['hora', 'Horas']];
    const isH = G.range === 'hora';
    const prompt = G.mode === 'oir' ? `<div class="q">Escuchá y escribí ${isH ? 'la hora (por ejemplo 3:30)' : 'el número en cifras'}</div>${spk(G.say, 'lg')}`
      : `<div class="q">Escribí en turco</div><div class="big">${esc(G.show)}</div>`;
    app.innerHTML = `${gTop('Números')}
     <div class="row" style="margin-bottom:10px">${[['oir', 'Escuchar → cifras'], ['leer', 'Cifras → turco']].map(([k, t]) => `<button class="${G.mode === k ? 'sec' : 'ghost'}" data-act="numMode" data-m="${k}">${t}</button>`).join('')}</div>
     <div class="row" style="margin-bottom:16px">${ranges.map(([k, t]) => `<button class="${G.range === k ? 'sec' : 'ghost'}" data-act="numRange" data-r="${k}">${t}</button>`).join('')}</div>
     <div class="flash">${prompt}${G.fb ? `<div class="tr" style="margin-top:10px">${esc(G.say)}</div><div class="es">${esc(G.show)}</div>` : ''}</div>
     <form data-form="num"><input id="ans" autocomplete="off" spellcheck="false" ${G.mode === 'oir' ? 'inputmode="decimal"' : ''} placeholder="${G.mode === 'oir' ? (isH ? '3:30' : '1234') : 'iki yüz elli…'}" ${G.fb ? 'disabled' : ''}>${G.mode === 'leer' ? keysHTML() : ''}
     ${G.fb ? '' : '<button class="pri" style="width:100%;margin-top:10px">Comprobar</button>'}</form>
     ${G.fb ? `<div class="fb ${G.fb.ok ? 'good' : 'bad'}"><div class="m"><b>${G.fb.ok ? '¡Correcto!' : 'No era eso'}</b><div class="sm">${esc(G.fb.msg)}</div></div><button class="pri" data-act="numNext">Siguiente</button></div>` : ''}
     <p class="mut" style="margin-top:14px">Racha actual: <b>${G.streak}</b> · Mejor: ${S.best.num || 0}</p>
     <details><summary>Cómo se arman los números</summary>${W[1].gram}</details>`;
    if (G.mode === 'oir' && !G.fb && !G.played) { G.played = 1; later(G.say); }
    if (!G.fb) $('#ans').focus();
    keyH = e => { if (G.fb && e.key === 'Enter') { e.preventDefault(); act.numNext(); } };
  },
  armonia() {
    if (!G.q) newHarm(); G.streak = G.streak || 0; const q = G.q;
    app.innerHTML = `${gTop('Armonía vocálica')}<p class="mut">${esc(q.help)}</p>
     <div class="flash"><div class="tr">${esc(q.base)}<span style="color:var(--red)">${G.fb ? esc(q.sep + q.ans) : (q.sep === ' ' ? ' ___' : '___')}</span>${q.tail}</div><div class="es">${esc(q.es)}</div></div>
     <div class="opts" style="grid-template-columns:repeat(${q.opts.length},minmax(0,1fr))">${q.opts.map((o, k) => `<button class="opt ${G.fb ? (o === q.ans ? 'good' : o === G.fb ? 'bad' : '') : ''}" style="justify-content:center;font-size:22px;font-weight:600" data-act="harmOpt" data-k="${k}" ${G.fb ? 'disabled' : ''}>${o}</button>`).join('')}</div>
     ${G.fb ? `<div class="fb ${G.fb === q.ans ? 'good' : 'bad'}"><div class="m"><b>${G.fb === q.ans ? '¡Bien!' : 'Era «' + q.ans + '»'}</b><div class="sm">${esc(q.why)}</div></div>${spk(q.full, 'sm')}<button class="pri" data-act="harmNext">Siguiente</button></div>` : ''}
     <p class="mut" style="margin-top:14px">Racha: <b>${G.streak}</b> · Mejor: ${S.best.harm || 0}</p>
     <details><summary>Repasar la regla</summary><p><b>Modelo de 2:</b> última vocal e, i, ö, ü → e · a, ı, o, u → a.</p><p><b>Modelo de 4:</b> e, i → i · a, ı → ı · o, u → u · ö, ü → ü.</p><p><b>-de → -te</b> después de f, s, t, k, ç, ş, h, p.</p></details>`;
    keyH = e => { if (G.fb) { if (e.key === 'Enter') act.harmNext(); } else if (/^[1-4]$/.test(e.key) && q.opts[+e.key - 1]) act.harmOpt({k: +e.key - 1}); };
  },
  escenas() {
    app.innerHTML = `${gTop('Escenas')}<p class="mut">Cada semana termina con una escena: una conversación real en la que elegís qué contestar. Escuchá a tu interlocutor, intentá entender sin mirar la traducción y respondé.</p>
     <div class="list">${W.map(w => `<a class="li ${S.scenes[w.n] ? 'ok' : ''}" href="#escena-${w.n}"><span class="n">${S.scenes[w.n] ? '✓' : w.n}</span><span class="t"><b>${esc(w.scene.t)}</b><small>Semana ${w.n} · con ${esc(w.scene.who)}</small></span></a>`).join('')}</div>`;
  }
};
function newNum() {
  const r = G.range; let n, say, show;
  if (r === 'hora') { const h = 1 + (Math.random() * 12 | 0), half = Math.random() < .4; show = h + (half ? ':30' : ':00'); say = 'Saat ' + numTr(h) + (half ? ' buçuk' : ''); n = show; }
  else { const max = r === '10' ? 10 : r === '100' ? 100 : r === '1000' ? 1000 : 0;
    n = r === 'precio' ? pick([Math.round(50 + Math.random() * 450), Math.round(10 + Math.random() * 90) * 50, Math.round(Math.random() * 9000 + 1000)]) : Math.random() * (max + 1) | 0;
    say = numTr(n) + (r === 'precio' ? ' lira' : ''); show = n.toLocaleString('es-AR') + (r === 'precio' ? ' TL' : ''); }
  G.n = n; G.say = say; G.show = show; G.fb = null; G.played = 0;
}
function numTr(n) { if (n === 0) return 'sıfır'; const o = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'], t = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'], p = [];
  const m = Math.floor(n / 1e6); if (m) { p.push(numTr(m), 'milyon'); n %= 1e6; } const th = Math.floor(n / 1000); if (th) { if (th > 1) p.push(numTr(th)); p.push('bin'); n %= 1000; }
  const h = Math.floor(n / 100); if (h) { if (h > 1) p.push(o[h]); p.push('yüz'); n %= 100; } if (n >= 10) { p.push(t[Math.floor(n / 10)]); n %= 10; } if (n) p.push(o[n]); return p.join(' '); }
const NOUNS = [['ev','casa'],['kitap','libro'],['araba','auto'],['okul','escuela'],['göz','ojo'],['gül','rosa'],['deniz','mar'],['şehir','ciudad'],['kız','chica'],['masa','mesa'],['kapı','puerta'],['otobüs','colectivo'],['uçak','avión'],['park','parque'],['köprü','puente'],['müze','museo'],['hamam','baño turco'],['cami','mezquita'],['tren','tren'],['otel','hotel'],['yol','camino'],['köy','pueblo'],['oda','habitación'],['dağ','montaña'],['göl','lago'],['bahçe','jardín'],['ofis','oficina'],['restoran','restaurante'],['havuz','pileta'],['market','almacén'],['çanta','bolso'],['simit','simit'],['balık','pescado'],['sokak','calle'],['kedi','gato'],['bilet','boleto'],['ülke','país'],['plaj','playa'],['çarşı','bazar'],['köşk','kiosco']];
const ADJ = [['güzel','lindo'],['pahalı','caro'],['ucuz','barato'],['büyük','grande'],['yakın','cerca'],['uzak','lejos'],['sıcak','caliente'],['soğuk','frío'],['iyi','bueno'],['doğru','correcto'],['Türk','turco'],['hazır','listo'],['boş','libre'],['açık','abierto'],['kötü','malo'],['yeni','nuevo'],['eski','viejo'],['kolay','fácil'],['zor','difícil'],['tatlı','dulce'],['acı','picante'],['lezzetli','rico'],['yorgun','cansado'],['mutlu','feliz'],['küçük','chico'],['güzel','lindo'],['uzun','largo'],['kısa','corto']];
function lastV(w) { const s = lower(w); for (let i = s.length - 1; i >= 0; i--) if ('aeıioöuü'.includes(s[i])) return s[i]; return 'e'; }
function newHarm() {
  const kind = pick(['pl', 'pl', 'mi', 'mi', 'de']);
  if (kind === 'mi') { const [w, es] = pick(ADJ), v = lastV(w), a = {e:'mi', i:'mi', a:'mı', ı:'mı', o:'mu', u:'mu', ö:'mü', ü:'mü'}[v];
    G.q = {base: w, sep: ' ', tail: '?', es: '¿Es ' + es + '?', opts: ['mi', 'mı', 'mu', 'mü'], ans: a, full: w + ' ' + a + '?', help: 'Pregunta sí/no: mi, mı, mu o mü (modelo de 4).', why: `La última vocal es «${v}» → ${a}.`}; }
  else { const [w, es] = pick(NOUNS), v = lastV(w), front = 'eiöü'.includes(v);
    if (kind === 'pl') { const a = front ? 'ler' : 'lar'; G.q = {base: w, sep: '', tail: '', es: es + ' → plural', opts: ['ler', 'lar'], ans: a, full: w + a, help: 'Plural: -ler o -lar (modelo de 2).', why: `La última vocal es «${v}» → ${a}.`}; }
    else { const hard = 'fstkçşhp'.includes(lower(w).slice(-1)), a = (hard ? 't' : 'd') + (front ? 'e' : 'a');
      G.q = {base: w, sep: '', tail: '', es: 'en: ' + es, opts: ['de', 'da', 'te', 'ta'], ans: a, full: w + a, help: '«En»: -de, -da, -te o -ta.', why: `Última vocal «${v}» → ${front ? 'e' : 'a'}${hard ? `; termina en «${lower(w).slice(-1)}» (consonante dura) → t` : ''}. Resultado: ${w + a}.`}; } }
  G.fb = null;
}

/* ---------- escenas ---------- */
let SC = null;
V.escena = () => {
  const w = W[cur.w - 1], sc = w.scene, N = S.name || 'Martín', sub = s => s.replace(/\{N\}/g, N);
  if (!SC || SC.w !== w.n) SC = {w: w.n, i: 0, log: [], miss: 0, tr: {}, fb: null, opts: shuffle(sc.steps[0][2])};
  const st = sc.steps[SC.i];
  const log = SC.log.map((m, k) => m.me ? `<div class="bub me"><div class="tt">${esc(sub(m.t))}</div></div>`
    : `<div class="bub npc"><div class="who">${esc(sc.who)}</div><div class="row" style="flex-wrap:nowrap"><div class="tt" style="flex:1">${esc(sub(m.t))}</div>${spk(sub(m.t), 'sm')}</div>${SC.tr[k] ? `<div class="tl">${esc(sub(m.es))}</div>` : `<button class="ghost sm" style="min-height:34px;padding:4px 10px;margin-top:6px" data-act="scTr" data-k="${k}">Ver traducción</button>`}</div>`).join('');
  if (!st) {
    const first = !S.scenes[w.n], xp = first ? 30 + (SC.miss ? 0 : 20) : 10;
    if (!SC.paid) { SC.paid = 1; S.scenes[w.n] = S.scenes[w.n] || Date.now(); addXP(xp); confetti(); }
    app.innerHTML = `<div class="stage"><p><a href="#semana-${w.n}">← Semana ${w.n}</a></p><h1>${esc(sc.t)}</h1><div class="chat">${log}</div>
     <div class="flash"><h2>Tebrikler! (¡Felicitaciones!)</h2><p>${SC.miss ? `Terminaste la escena con ${SC.miss} error${SC.miss > 1 ? 'es' : ''}.` : 'Escena perfecta, sin errores.'} +${xp} XP</p><div class="cta"><button class="ghost" data-act="scAgain">Repetir</button><button class="pri" data-go="${w.n < 8 ? '#semana-' + (w.n + 1) : '#juego-escenas'}">${w.n < 8 ? 'Ir a la semana ' + (w.n + 1) : 'Ver escenas'}</button></div></div></div>`;
    keyH = null; return;
  }
  if (!SC.log.length || SC.log[SC.log.length - 1].me) { SC.log.push({t: st[0], es: st[1]}); return V.escena(); }
  app.innerHTML = `<div class="stage"><p><a href="#semana-${w.n}">← Semana ${w.n}</a></p><h1>${esc(sc.t)}</h1><p class="mut">Conversación con ${esc(sc.who)} · ${SC.i + 1}/${sc.steps.length}</p>
   <div class="chat">${log}</div><div class="q">¿Qué respondés?</div>
   <div class="opts">${SC.opts.map((o, k) => `<button class="opt ${SC.fb && SC.fb.k === k ? (o[1] ? 'good' : 'bad') : ''}" data-act="scOpt" data-k="${k}"><kbd>${k + 1}</kbd>${esc(sub(o[0]))}</button>`).join('')}</div>
   ${SC.fb ? `<div class="fb ${SC.fb.ok ? 'good' : 'bad'}"><div class="m"><b>${SC.fb.ok ? '¡Bien!' : 'Mmm, no'}</b><div class="sm">${esc(SC.fb.msg)}</div></div>${SC.fb.ok ? '<button class="pri" data-act="scNext">Continuar</button>' : ''}</div>` : ''}</div>`;
  if (!SC.spoke) { SC.spoke = 1; later(sub(st[0])); }
  keyH = e => { if (SC.fb && SC.fb.ok) { if (e.key === 'Enter') act.scNext(); } else if (/^[1-3]$/.test(e.key) && SC.opts[+e.key - 1]) act.scOpt({k: +e.key - 1}); };
};

/* ---------- frasero ---------- */
let FQ = {q: '', w: '0', star: false, learned: false};
V.frases = () => {
  app.innerHTML = `<h1>Frasero</h1><p class="mut">Tu diccionario de bolsillo para el viaje. Tocá una frase para mostrarla en grande y enseñársela a alguien.</p>
   <div class="row" style="margin-bottom:12px"><input id="fq" type="search" placeholder="Buscar en turco o español…" value="${esc(FQ.q)}" style="flex:2 1 220px">
    <select id="fw" style="flex:1 1 150px"><option value="0">Todas las semanas</option>${W.map(w => `<option value="${w.n}" ${FQ.w == w.n ? 'selected' : ''}>Semana ${w.n}: ${esc(w.t)}</option>`).join('')}</select></div>
   <div class="row" style="margin-bottom:8px"><label class="ck row sm"><input type="checkbox" id="fs" ${FQ.star ? 'checked' : ''} style="width:20px;min-height:20px"> Solo supervivencia ★</label><label class="ck row sm"><input type="checkbox" id="fl" ${FQ.learned ? 'checked' : ''} style="width:20px;min-height:20px"> Solo lo que ya aprendí</label></div>
   <div id="flist"></div>`;
  const draw = () => { const q = deacc(lower(FQ.q.trim()));
    const r = ALL.filter(it => (FQ.w === '0' || it.w == FQ.w) && (!FQ.star || it.star) && (!FQ.learned || S.done[it.l]) && (!q || deacc(lower(it.tr + ' ' + it.es)).includes(q)));
    $('#flist').innerHTML = `<p class="mut sm">${r.length} resultados</p>` + r.slice(0, 300).map(it => `<div class="phr"><div class="t" data-act="showBig" data-id="${it.id}" style="cursor:pointer"><b>${esc(it.tr)}</b>${it.star ? ' <span style="color:var(--red)">★</span>' : ''}<small>${esc(it.es)} · [${esc(it.pr)}]</small></div>${spk(it.tr, 'sm')}</div>`).join(''); };
  draw();
  $('#fq').oninput = e => { FQ.q = e.target.value; draw(); };
  $('#fw').onchange = e => { FQ.w = e.target.value; draw(); };
  $('#fs').onchange = e => { FQ.star = e.target.checked; draw(); };
  $('#fl').onchange = e => { FQ.learned = e.target.checked; draw(); };
};

/* ---------- alfabeto ---------- */
V.alfabeto = () => {
  const sp = 'CÇĞIİJÖŞÜYHVZG';
  app.innerHTML = `<h1>Pronunciación</h1><p style="font-size:18px">El turco se lee <b>exactamente como se escribe</b>: 29 letras, cada una con un solo sonido. Las marcadas en rojo son las que suenan distinto que en español. No existen la Q, la W ni la X.</p>
   ${!voices.length && engine() === 'browser' ? voiceWarn() : ''}
   <div class="alpha">${DATA.alphabet.map(([L, d, ex, es]) => `<div class="let ${sp.includes(L[0]) ? 'sp' : ''}"><div class="L">${esc(L)}</div><div style="flex:1"><p>${esc(d)}</p><div class="ex"><b>${esc(ex)}</b> · ${esc(es)}</div></div>${spk(ex, 'sm')}</div>`).join('')}</div>
   <h2 style="margin-top:28px">Cómo leer la pronunciación de esta app</h2>
   <div class="gram"><p>Debajo de cada palabra vas a ver una guía como <b>[te-shek-kür e-de-rim]</b>, escrita para hispanohablantes:</p>
   <p><b>sh</b> = ş · <b>ch</b> = ç · <b>dy</b> = c · <b>zh</b> = j · <b>ɨ</b> = ı · <b>ö, ü</b> = como en turco<br>
   <b>gue, gui</b> = g dura (gel → guel) · <b>y</b> como en inglés 'yes' · <b>h</b> siempre aspirada, nunca muda<br>
   Vocales dobles (<b>daa, öö</b>) = vocal larga, que es lo que hace la ğ.</p>
   <p>Los guiones separan sílabas. El acento cae casi siempre en la última sílaba; el audio te marca las excepciones.</p></div>
   <h2 style="margin-top:28px">Las tres trampas para hispanohablantes</h2>
   <div class="grid"><div class="card"><b>La ı sin punto</b><p>No es una i. Sonreí como para decir 'i' y decí 'u' sin redondear los labios. kız (chica) ≠ kiz.</p></div>
   <div class="card"><b>La y no es porteña</b><p>En turco la y suena como en inglés 'yes'. Si decís 'sho' en vez de 'yo', no te van a entender.</p></div>
   <div class="card"><b>La h se pronuncia</b><p>Siempre aspirada: hamam = 'jamam' suave. Y la c nunca es 'k' ni 's': cami = 'dyami'.</p></div></div>`;
};

/* ---------- ajustes ---------- */
V.ajustes = () => {
  app.innerHTML = `<h1>Ajustes</h1>
  <div class="grid" style="align-items:start">
   <div class="card set"><h3 style="margin-top:0">Vos</h3>
    <label>Tu nombre (se usa en las escenas)<input id="sName" value="${esc(S.name)}" maxlength="30"></label>
    <label>Meta diaria<select id="sGoal">${[[20, 'Tranqui · 20 XP'], [30, 'Normal · 30 XP'], [50, 'En serio · 50 XP'], [80, 'Intenso · 80 XP']].map(([v, t]) => `<option value="${v}" ${S.set.goal == v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
    <label class="ck"><input type="checkbox" id="sSound" ${S.set.sound ? 'checked' : ''}> Sonidos de acierto y error</label>
    <label class="ck"><input type="checkbox" id="sRev" ${S.set.rev ? 'checked' : ''}> Tarjetas inversas (español → turco) para frases ★</label>
    <label class="ck"><input type="checkbox" id="sListen" ${S.set.listen ? 'checked' : ''}> Modo escucha en el repaso (solo audio en el frente)</label></div>
   <div class="card set"><h3 style="margin-top:0">Voz</h3>
    ${!voices.length ? voiceWarn() : ''}
    ${voices.length ? `<label>Voz turca<select id="sVoice"><option value="">La mejor disponible</option>${voices.map(v => `<option ${S.set.voice === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>` : ''}
    <label>Velocidad: <span id="rv">${S.set.rate}</span><input type="range" id="sRate" min="0.5" max="1.2" step="0.05" value="${S.set.rate}" style="padding:0"></label>
    <label class="ck"><input type="checkbox" id="sAuto" ${S.set.auto ? 'checked' : ''}> Reproducir el audio automáticamente</label>
    <button class="sec" data-act="say" data-t="Merhaba! Türkçe öğreniyorum. Teşekkür ederim.">Probar la voz</button>
    <p class="sm mut" style="margin:0">Las voces 'Natural' u 'Online' de Edge son las que mejor suenan. Para escuchar a hablantes nativos reales, buscá la palabra en <a href="https://forvo.com/languages/tr/" target="_blank" rel="noopener">Forvo</a>.</p></div>
  </div>
  <div class="card set" style="margin-top:14px"><h3 style="margin-top:0">Exportar a Anki</h3>
   <p style="margin:0">Genera un archivo de texto que Anki importa directamente, con el mazo dividido por semanas, la pronunciación, las notas y etiquetas.</p>
   <label>Qué exportar<select id="aWhat"><option value="all">Todo el curso (${ALL.length} notas)</option><option value="done">Solo las lecciones completas (${ALL.filter(it => S.done[it.l]).length} notas)</option></select></label>
   <div class="row"><button class="pri" data-act="ankiDl">Descargar archivo para Anki</button><button class="ghost" data-act="ankiCopy">Copiar el texto</button></div>
   <details><summary>Cómo importarlo en Anki</summary><ol>
    <li>Instalá <a href="https://apps.ankiweb.net/" target="_blank" rel="noopener">Anki</a> en la compu (es gratis). Si usás el botón Copiar, pegá el texto en el Bloc de notas y guardalo como <b>turco.txt</b> con codificación UTF-8.</li>
    <li>En Anki: <b>Archivo → Importar</b> y elegí el archivo.</li>
    <li>Tipo de nota: <b>Básico (y tarjeta invertida)</b> si querés practicar en los dos sentidos, o <b>Básico</b> para solo turco → español.</li>
    <li>El separador (tabulación), el mazo y las etiquetas ya vienen configurados en el archivo. Tocá <b>Importar</b>.</li>
    <li>Opcional, para tener audio: en <b>Herramientas → Tipos de nota → Tarjetas</b>, agregá <code>{{tts tr_TR:Anverso}}</code> en la plantilla del anverso (en Anki en inglés: <code>{{tts tr_TR:Front}}</code>).</li>
    <li>Para el celular: creá una cuenta gratuita en AnkiWeb, sincronizá y usá AnkiDroid (Android) o AnkiMobile (iPhone).</li></ol>
    <p class="sm mut">Consejo: usá Anki <i>o</i> el repaso de esta app, no los dos a la vez, para no repasar todo dos veces.</p></details>
  </div>
  <div class="card set" style="margin-top:14px"><h3 style="margin-top:0">Tu progreso</h3>
   <div id="syncBox" class="set" style="gap:10px">${syncBox()}</div>
   <div class="row"><button class="ghost" data-act="bkDl">Descargar copia de seguridad</button><button class="ghost" data-act="bkFile">Restaurar desde archivo…</button><button class="ghost" data-act="bkShow">Pegar una copia</button></div>
   <input type="file" id="bkIn" accept=".json,.txt,application/json,text/plain" hidden>
   <div id="bkBox" hidden><textarea id="bkTxt" placeholder="Pegá acá tu copia de seguridad"></textarea><button class="sec" data-act="bkLoad" style="margin-top:8px">Restaurar</button></div>
   <div class="row"><button class="ghost" data-act="resetAsk" style="color:var(--red)">Borrar todo el progreso</button><span id="resetBox" hidden><button class="pri" data-act="resetDo">Sí, borrar todo</button> <button class="ghost" data-act="resetNo">Cancelar</button></span></div></div>
  <details style="margin-top:14px"><summary>Por qué la app está armada así</summary>
   <p><b>Repetición espaciada.</b> Repasar algo justo antes de olvidarlo, con intervalos cada vez más largos, es de las técnicas mejor respaldadas por la investigación para retener vocabulario. Es la base de Anki y del repaso de esta app (algoritmo SM-2).</p>
   <p><b>Práctica de recuperación.</b> Intentar acordarte (en vez de releer) fija mucho más. Por eso todo son preguntas, tarjetas para dar vuelta y frases para armar o escribir.</p>
   <p><b>Juego y metas.</b> Los puntos, rachas y logros no enseñan por sí solos, pero los estudios muestran que mejoran la motivación para volver todos los días, que es lo que más importa en un plan de 2 meses.</p>
   <p><b>Mnemotecnia y cognados.</b> Asociar una palabra nueva con algo conocido ('bir' = una birra) y empezar por palabras que ya conocés (otel, taksi, bilet) da confianza desde el primer día.</p>
   <p><b>Situaciones reales.</b> Las escenas imitan lo que vas a vivir: el bazar, el taxi, la farmacia. Practicar en contexto ayuda a recordar la frase cuando la necesites.</p></details>`;
  const on = (id, ev, f) => { const el = $('#' + id); if (el) el[ev] = f; };
  on('sName', 'onchange', e => { S.name = e.target.value.trim() || 'Martín'; S.nu = Date.now(); save(); toast('Guardado'); });
  on('sGoal', 'onchange', e => { S.set.goal = +e.target.value; save(); header(); });
  on('sSound', 'onchange', e => { S.set.sound = e.target.checked; save(); });
  on('sRev', 'onchange', e => { S.set.rev = e.target.checked; if (S.set.rev) LESSONS.filter(l => S.done[l.id]).forEach(l => addCards(l.list, new Set())); save(); header(); });
  on('sListen', 'onchange', e => { S.set.listen = e.target.checked; save(); });
  on('sVoice', 'onchange', e => { S.set.voice = e.target.value; save(); });
  on('sRate', 'oninput', e => { S.set.rate = +e.target.value; $('#rv').textContent = S.set.rate; save(); });
  on('sAuto', 'onchange', e => { S.set.auto = e.target.checked; save(); });
};
function ankiText(all) {
  const f = s => String(s).replace(/[\t\r\n]/g, ' ');
  const rows = ALL.filter(it => all || S.done[it.l]).map(it => {
    const l = LESSONS.find(x => x.id === it.l), w = W[it.w - 1];
    const back = `${f(esc(it.es))}<br><span style="color:#888">[${f(esc(it.pr))}]</span>${it.note ? '<br><small>' + f(esc(it.note)) + '</small>' : ''}`;
    return [f(esc(it.tr)), back, `turco semana_${it.w} leccion_${it.l.replace('-', '_')}${it.star ? ' supervivencia' : ''}`, `Turco 60 días::Semana ${it.w} - ${f(w.t)}`].join('\t');
  });
  return '#separator:tab\n#html:true\n#tags column:3\n#deck column:4\n' + rows.join('\n') + '\n';
}
async function copyText(t, ok) { try { await navigator.clipboard.writeText(t); toast(ok); } catch (e) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast(ok); } catch (_) { toast('No se pudo copiar'); } ta.remove(); } }
async function download(name, text) {
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type: 'text/plain;charset=utf-8'})); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  catch (e) { toast('No se pudo descargar. Usá Copiar.'); }
}

/* ---------- acciones ---------- */
const act = {
  say: d => speak(d.t),
  lStart() { LS.step = 'learn'; LS.i = 0; LS.xp = 0; LS.firstTime = !S.done[LS.id]; render(); },
  lPrev() { if (LS.i) { LS.i--; render(); } },
  lNext() { if (LS.i + 1 < LS.l.list.length) LS.i++; else { LS.step = 'quiz'; LS.q = makeQuiz(LS.l); LS.qi = 0; LS.fb = null; } render(); },
  opt: d => { const q = LS.q[LS.qi]; answer(q.opts[d.k]); },
  key: d => { const i = $('#ans'); if (!i || i.disabled) return; const p = i.selectionStart ?? i.value.length; i.value = i.value.slice(0, p) + d.c + i.value.slice(i.selectionEnd ?? p); i.focus(); i.setSelectionRange(p + 1, p + 1); },
  tok: d => { const q = LS.q[LS.qi]; if (LS.fb) return; if (!q.sel.includes(+d.k)) q.sel.push(+d.k); render(); },
  unTok: d => { const q = LS.q[LS.qi]; if (LS.fb) return; q.sel.splice(+d.j, 1); render(); },
  chkBuild() { const q = LS.q[LS.qi]; const a = q.sel.map(k => q.toks[k]).join(' '); answer(a, norm(a) === norm(q.it.tr), norm(a) === norm(q.it.tr) ? '' : 'Armaste: ' + a); },
  qNext() {
    LS.fb = null; LS.qi++;
    if (LS.qi >= LS.q.length) { const first = !S.done[LS.id]; S.done[LS.id] = S.done[LS.id] || Date.now(); addCards(LS.l.list, LS.wrong); const b = first ? 50 : 15; LS.xp += b; addXP(b); LS.step = 'done'; confetti(); beep(true); }
    render();
  },
  flip() { RS.show = true; render(); },
  rate: d => { const id = RS.q[RS.i], g = +d.g; S.cards[id] = sched(S.cards[id], g); S.revs++; RS.n++; RS.i++; RS.show = false; addXP(1);
    if (g === 1) RS.q.push(id); render(); },
  gAgain() { G = {k: G.k}; render(); },
  tile: d => { const k = +d.k, t = G.tiles[k]; if (t.done) return; if (t.tr) speak(t.t);
    if (G.sel === null || G.sel === k) { G.sel = G.sel === k ? null : k; return render(); }
    const s = G.tiles[G.sel];
    if (s.id === t.id && !!s.tr !== !!t.tr) { s.done = t.done = 1; G.left--; G.sel = null; beep(true); render(); }
    else if (!!s.tr === !!t.tr) { G.sel = k; render(); }
    else { G.pen += 2; beep(false); const a = G.sel; G.sel = null; render(); [a, k].forEach(i => document.querySelector(`[data-k="${i}"]`).classList.add('bad')); } },
  speedGo() { G.on = true; G.score = 0; G.end = Date.now() + 60000; G.r = mcRound(pool()); render();
    G.timer = setInterval(() => { const left = Math.max(0, Math.ceil((G.end - Date.now()) / 1000)); const c = $('#clock'); if (c) { c.textContent = left + ' s'; $('#clockBar').style.width = left / 60 * 100 + '%'; }
      if (left <= 0 || cur.g !== 'reloj') { clearInterval(G.timer); if (G.on) { G.on = false; if (G.score > (S.best.speed || 0)) S.best.speed = G.score; addXP(G.score); if (cur.g === 'reloj') render(); } } }, 250); },
  speedOpt: d => { if (!G.on) return; const ok = G.r.opts[d.k] === G.r.it.es; beep(ok); if (ok) G.score++; else { G.end -= 3000; toast(G.r.it.tr + ' = ' + G.r.it.es); } G.r = mcRound(pool()); render(); },
  lisOpt: d => { if (G.fb) return; const o = G.r.opts[d.k], ok = o === G.r.it.es; G.fb = o; if (ok) G.score++; beep(ok); render(); },
  lisNext() { G.n++; G.r = mcRound(pool()); G.fb = null; render(); },
  numMode: d => { G.mode = d.m; newNum(); render(); },
  numRange: d => { G.range = d.r; newNum(); render(); },
  numNext() { newNum(); render(); },
  harmOpt: d => { if (G.fb) return; G.fb = G.q.opts[d.k]; const ok = G.fb === G.q.ans; beep(ok); if (ok) { G.streak++; if (G.streak > (S.best.harm || 0)) S.best.harm = G.streak; addXP(1); } else G.streak = 0; speak(G.q.full); render(); },
  harmNext() { newHarm(); render(); },
  scTr: d => { SC.tr[d.k] = 1; render(); },
  scOpt: d => { const st = W[SC.w - 1].scene.steps[SC.i], o = SC.opts[d.k]; if (SC.fb && SC.fb.ok) return;
    SC.fb = {k: +d.k, ok: !!o[1], msg: o[2]}; beep(!!o[1]); if (!o[1]) SC.miss++; else { SC.choice = o[0]; speak(o[0].replace(/\{N\}/g, S.name)); } render(); },
  scNext() { SC.log.push({me: 1, t: SC.choice}); SC.i++; SC.fb = null; SC.spoke = 0; const st = W[SC.w - 1].scene.steps[SC.i]; if (st) SC.opts = shuffle(st[2]); render(); },
  scAgain() { SC = null; render(); },
  showBig: d => { const it = ITEMS[d.id]; $('#showTr').textContent = it.tr; $('#showEs').textContent = it.es + ' · [' + it.pr + ']'; $('#show').dataset.t = it.tr; $('#show').classList.add('on'); speak(it.tr); },
  showSpeak() { speak($('#show').dataset.t); },
  showClose() { $('#show').classList.remove('on'); },
  ankiDl() { download('turco-60-dias-anki.txt', ankiText($('#aWhat').value === 'all')); },
  ankiCopy() { copyText(ankiText($('#aWhat').value === 'all'), 'Texto para Anki copiado'); },
  bkCopy() { copyText(JSON.stringify(S), 'Copia de seguridad copiada: guardala en un lugar seguro'); },
  bkShow() { $('#bkBox').hidden = false; $('#bkTxt').focus(); },
  bkLoad() { try { restore(JSON.parse($('#bkTxt').value)); } catch (e) { toast('Eso no parece una copia válida'); } },
  bkDl() { download('turco-copia-' + dkey() + '.json', JSON.stringify(S)); },
  bkFile() { const i = $('#bkIn'); i.value = ''; i.onchange = async () => { const f = i.files[0]; if (!f) return; try { restore(JSON.parse(await f.text())); } catch (e) { toast('Ese archivo no parece una copia válida'); } }; i.click(); },
  signIn() { fbSignIn(); },
  signOut() { fbSignOut(); },
  syncNow() { if (!user) return; sync(); },
  install() { if (!installEvt) return; installEvt.prompt(); installEvt.userChoice.finally(() => { installEvt = null; render(); }); },
  resetAsk() { $('#resetBox').hidden = false; },
  resetNo() { $('#resetBox').hidden = true; },
  resetDo() { const set = S.set, name = S.name, nu = S.nu; S = fresh(); S.set = set; S.name = name; S.nu = nu; S.epoch = Date.now(); LS = RS = G = SC = null; save(); toast('Progreso borrado'); location.hash = '#inicio'; route(); }
};
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { location.hash = g.dataset.go; return; }
  const a = e.target.closest('[data-act]'); if (a && act[a.dataset.act]) { e.preventDefault(); act[a.dataset.act](a.dataset); }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target.dataset.form, v = $('#ans').value;
  if (f === 'type') { const r = checkTyped(v, LS.q[LS.qi].it); if (r) answer(v, r[0], r[1]); }
  if (f === 'num') { if (!v.trim()) return; let ok;
    if (G.mode === 'oir') { const want = G.range === 'hora' ? String(G.n) : String(G.n); const got = v.replace(/[.\s]/g, '').replace(/^(\d{1,2})$/, G.range === 'hora' ? '$1:00' : '$1'); ok = got === want.replace(/\./g, ''); }
    else { const tidy = s => norm(s).replace(/^saat /, '').replace(/ lira$/, ''), want = tidy(G.say), got = tidy(v); ok = got === want || deacc(got) === deacc(want); }
    if (ok) { G.streak++; if (G.streak > (S.best.num || 0)) S.best.num = G.streak; addXP(2); } else G.streak = 0;
    G.fb = {ok, msg: (ok ? '' : 'Respondiste: ' + v + '. ') + G.say + ' = ' + G.show}; beep(ok); if (G.mode === 'leer') speak(G.say); render(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') act.showClose(); if (keyH && !e.ctrlKey && !e.metaKey && !e.altKey) keyH(e); });

/* ---------- sincronización entre dispositivos (cuenta de Google, con Firebase) ----------
   Todo se guarda primero en este dispositivo (localStorage), así la app anda sin internet.
   Si iniciaste sesión, además se guarda una copia en tu cuenta y se combina con la de tus
   otros dispositivos, tarjeta por tarjeta: de cada tarjeta gana el repaso más reciente, como
   en Anki. Restaurar una copia o borrar el progreso arranca una "época" nueva, que manda
   sobre lo que tengan los otros dispositivos. */
const CFG = window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey ? window.FIREBASE_CONFIG : null;
const FBV = 'https://www.gstatic.com/firebasejs/13.5.0/';
let fb = null, user = null, authReady = false, synced = 0, syncErr = '', syncing = false, pushT = 0;
const busy = () => ['leccion', 'repaso', 'juego', 'escena'].includes(cur.v);
const syncable = () => { const o = Object.assign({}, S); delete o.set; return o; };   // los ajustes (voz, velocidad…) son de cada dispositivo
function merge(r) {
  if (!r || typeof r !== 'object' || typeof r.cards !== 'object') return false;
  const re = r.epoch || 0;
  if (S.epoch && re > S.epoch) { const set = S.set; S = Object.assign(fresh(), r); S.set = set; return 'replaced'; }
  if (re < S.epoch) return false;
  if (!S.epoch) S.epoch = re;
  S.xp = Math.max(S.xp, r.xp || 0); S.revs = Math.max(S.revs, r.revs || 0); S.u = Math.max(S.u || 0, r.u || 0);
  for (const k of ['done', 'scenes', 'ach']) for (const [id, v] of Object.entries(r[k] || {})) S[k][id] = S[k][id] ? Math.min(S[k][id], v) : v;
  for (const [d, v] of Object.entries(r.days || {})) S.days[d] = Math.max(S.days[d] || 0, v);
  for (const [k, v] of Object.entries(r.best || {})) S.best[k] = k === 'match' ? (S.best[k] ? Math.min(S.best[k], v) : v) : Math.max(S.best[k] || 0, v);
  for (const [id, c] of Object.entries(r.cards || {})) { const m = S.cards[id]; if (!m || (c.t || 0) > (m.t || 0)) S.cards[id] = c; }
  if (r.name && (r.nu || 0) > (S.nu || 0)) { S.name = r.name; S.nu = r.nu; }
  return true;
}
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, j) => setTimeout(() => j(new Error('timeout')), ms))]);
function schedulePush() { if (!user) return; clearTimeout(pushT); pushT = setTimeout(sync, 2500); }
/* Lee tu copia de la nube, la combina con la de acá y sube el resultado, todo en una transacción */
async function sync() {
  if (!fb || !user) return;
  if (syncing) { dirty = true; return; }
  clearTimeout(pushT); syncing = true; dirty = false; updSync();
  const before = JSON.stringify(syncable()); let replaced = false;
  try {
    const ref = fb.F.doc(fb.db, 'users', user.uid);
    await withTimeout(fb.F.runTransaction(fb.db, async tx => {
      const snap = await tx.get(ref), d = snap.exists() ? snap.data() : null;
      if (d && d.json && merge(JSON.parse(d.json)) === 'replaced') replaced = true;
      if (!S.epoch) S.epoch = Date.now();
      const json = JSON.stringify(syncable());
      if (!d || d.json !== json) tx.set(ref, {json, u: Date.now()});
    }), 15000);
    synced = Date.now(); syncErr = '';
  } catch (e) {
    dirty = true;
    syncErr = !navigator.onLine ? 'sin conexión' : e.code === 'permission-denied' ? 'la base de datos no dio permiso' : e.message === 'timeout' ? 'tardó demasiado' : 'no se pudo conectar';
  }
  syncing = false;
  if (JSON.stringify(syncable()) !== before) {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    if (replaced) { LS = RS = G = SC = null; toast('Se cargó el progreso de tu otro dispositivo'); if (busy()) location.hash = '#inicio'; else route(); }
    else { if (!busy()) render(); header(); }
  }
  updSync();
  if (dirty && !syncErr) schedulePush();
}
async function fbLoad() {
  if (fb) return fb;
  const [A, F, Au] = await Promise.all([import(FBV + 'firebase-app.js'), import(FBV + 'firebase-firestore-lite.js'), import(FBV + 'firebase-auth.js')]);
  const app = A.initializeApp(CFG);
  fb = {F, Au, db: F.getFirestore(app), auth: Au.getAuth(app)};
  fb.auth.languageCode = 'es';
  return fb;
}
async function fbSignIn() {
  if (!CFG) return;
  try { await fbLoad(); await fb.Au.signInWithPopup(fb.auth, new fb.Au.GoogleAuthProvider()); toast('Sesión iniciada: sincronizando'); }
  catch (e) {
    const c = e.code || '';
    if (/popup-closed|cancelled-popup/.test(c)) return;
    toast(c === 'auth/popup-blocked' ? 'El navegador bloqueó la ventana para iniciar sesión. Probá de nuevo.' : c === 'auth/unauthorized-domain' ? 'Falta autorizar este dominio en Firebase.' : !navigator.onLine ? 'Para iniciar sesión necesitás internet.' : 'No se pudo iniciar sesión (' + (c || e.message) + ')');
  }
}
async function fbSignOut() {
  if (!fb) return;
  if (dirty) await sync();
  await fb.Au.signOut(fb.auth); toast('Sesión cerrada. Tu progreso sigue guardado en este dispositivo.');
}
const agoTxt = t => { const s = (Date.now() - t) / 1000; return s < 60 ? 'recién' : s < 3600 ? 'hace ' + Math.round(s / 60) + ' min' : 'hace ' + Math.round(s / 3600) + ' h'; };
const CLOUD = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.4 10.04A7.49 7.49 0 0 0 5.35 8.04 6 6 0 0 0 6 20h13a5 5 0 0 0 .4-9.96z"/></svg>';
function syncBox() {
  if (!CFG) return '<p style="margin:0">Tu progreso se guarda en este dispositivo. Hacé una copia de seguridad de vez en cuando, sobre todo antes de cambiar de dispositivo.</p>';
  if (!authReady) return '<p style="margin:0">Cargando tu cuenta…</p>';
  if (!user) return `<p style="margin:0">Iniciá sesión con tu cuenta de Google y tu progreso se sincroniza entre el celu y la compu, como Anki con AnkiWeb. Sin sesión, se guarda solo en este dispositivo.</p><button class="pri" data-act="signIn">Iniciar sesión con Google</button>`;
  const st = syncing ? 'Sincronizando…' : syncErr ? `No se pudo sincronizar (${syncErr}). Tu progreso queda guardado acá y se sube solo cuando vuelva la conexión.` : synced ? 'Sincronizado ' + agoTxt(synced) + '.' : 'Conectando…';
  return `<p style="margin:0">Sesión iniciada como <b>${esc(user.email || user.displayName || 'tu cuenta')}</b>. ${st}</p><div class="row"><button class="ghost" data-act="syncNow">Sincronizar ahora</button><button class="ghost" data-act="signOut">Cerrar sesión</button></div>`;
}
function syncAd() {
  if (!CFG || !authReady || user) return '';
  return `<div class="card syncad"><div style="flex:1 1 240px"><b>Guardá tu progreso en tu cuenta</b><p class="sm" style="margin:4px 0 0">Iniciá sesión con Google y seguí desde el celu o la compu, donde lo dejaste.</p></div><button class="sec" data-act="signIn">Iniciar sesión con Google</button></div>`;
}
function updSync() {
  const box = $('#syncBox'); if (box) box.innerHTML = syncBox();
  const c = $('#cSync');
  c.hidden = !user;
  if (user) {
    c.className = 'chip sy' + (syncErr ? ' err' : '');
    c.innerHTML = CLOUD + (syncing ? '…' : syncErr ? '!' : '✓');
    c.title = syncErr ? 'No se pudo sincronizar: ' + syncErr : synced ? 'Sincronizado ' + agoTxt(synced) : 'Sincronizando';
  }
}
if (CFG) fbLoad().then(() => {
  fb.Au.onAuthStateChanged(fb.auth, u => {
    const changed = (u && u.uid) !== (user && user.uid) || !authReady;
    user = u; authReady = true; synced = 0; syncErr = '';
    updSync(); if (changed && (cur.v === 'inicio' || cur.v === 'ajustes')) render();
    if (u) sync();
  });
}).catch(() => { authReady = true; syncErr = 'sin conexión'; updSync(); });
document.addEventListener('visibilitychange', () => { if (user && (document.visibilityState === 'visible' || dirty)) sync(); });
setInterval(() => { if (user && document.visibilityState === 'visible' && Date.now() - synced > 180000) sync(); else if (user) updSync(); }, 60000);

/* Restaurar una copia: reemplaza todo y, si hay sesión, también la copia de la nube */
function restore(o) {
  if (o && typeof o.json === 'string') o = JSON.parse(o.json);
  if (!o || typeof o.cards !== 'object') throw new Error('copia no válida');
  S = Object.assign(fresh(), o); S.set = Object.assign(fresh().set, o.set); S.epoch = Date.now(); S.nu = S.nu || Date.now();
  LS = RS = G = SC = null; save(); toast('Progreso restaurado' + (user ? ': se sube a tu cuenta' : '')); route();
}

/* ---------- instalar la app y funcionar sin internet ---------- */
let installEvt = null;
function installCard() {
  if (!installEvt) return '';
  return `<div class="card syncad"><div style="flex:1 1 240px"><b>Instalá la app</b><p class="sm" style="margin:4px 0 0">Se abre desde la pantalla de inicio, a pantalla completa y sin internet.</p></div><button class="sec" data-act="install">Instalar</button></div>`;
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (cur.v === 'inicio') render(); });
addEventListener('appinstalled', () => { installEvt = null; toast('App instalada'); if (cur.v === 'inicio') render(); });
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
if ('serviceWorker' in navigator && location.protocol !== 'file:') addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });

route();
}
