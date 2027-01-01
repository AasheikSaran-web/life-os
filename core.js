'use strict';
// Storage, dates and small helpers. Everything the person types stays in this browser.
const KEY = 'lifeos.v1';
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// Dates are 'YYYY-MM-DD' strings in local time.
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const toDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => iso(new Date());
const addDays = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return iso(d); };
const addMonth = s => { const d = toDate(s), day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + 1);
  d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return iso(d); };
const diff = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);
const fmt = (s, o = { day: 'numeric', month: 'short' }) => toDate(s).toLocaleDateString('en-IN', o);
const monday = s => addDays(s, -((toDate(s).getDay() + 6) % 7));
const weekNo = s => Math.floor(diff(PLAN_START, s) / 7) + 1;
const weekStart = w => addDays(PLAN_START, 7 * (w - 1));
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const isDate = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(toDate(s)) && iso(toDate(s)) === s;

const fresh = () => ({
  v: 1, water4: true, theme: 'auto',
  habits: DEFAULT_HABITS.map((name, i) => ({ id: 'h' + (i + 1), name, from: PLAN_START })),
  ticks: {}, tasks: [], events: [], goal: null, weights: {}, health: {}, stepsGoal: 8000,
  books: {}, bookEdits: {}, papers: {}, paperNotes: {}, money: [], budget: 0,
  journal: {}, notes: [], focus: {}, timer: null, backup: null, watch: null, holdings: [], tape: true, water: {}, motion: true,
  phd: { done: {}, own: [], letters: [0, 1, 2].map(() => ({ name: '', stage: 0 })), notes: { st: '', eth: '', mit: '' } },
  learn: { done: {}, notes: {}, rev: {} } // concept number: day learned, own words, [reviews passed, last day]
});

// A backup file is untrusted input: keep only fields with the expected shape.
function clean(raw) {
  if (!raw || typeof raw !== 'object' || raw.v !== 1) throw new Error('This is not a Life OS backup.');
  const out = fresh(), obj = o => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
  const num = n => (n !== null && n !== '' && isFinite(n) ? Number(n) : null);
  const str = (s, max = 20000) => String(s ?? '').slice(0, max);
  const id = s => str(s, 40).replace(/[^\w-]/g, '') || uid();
  const list = (a, f) => (Array.isArray(a) ? a.filter(x => x && typeof x === 'object').map(f).filter(Boolean) : []);
  const byDate = (o, f) => Object.fromEntries(Object.entries(obj(o)).filter(([d]) => isDate(d)).map(([d, v]) => [d, f(v)]).filter(([, v]) => v !== null));
  const byNo = (o, f) => Object.fromEntries(Object.entries(obj(o)).filter(([k]) => /^\d{1,3}$/.test(k)).map(([k, v]) => [k, f(v)]).filter(([, v]) => v));
  const day = d => (isDate(d) ? d : '');
  if (Array.isArray(raw.habits)) out.habits = list(raw.habits, h => ({ id: id(h.id), name: str(h.name, 80), from: day(h.from) || PLAN_START }));
  // One-time change of the starter water habit; a later rename by the person is kept.
  if (!raw.water4) out.habits.forEach(h => { if (h.id === 'h1' && h.name === 'Drink 2 L of water') h.name = 'Drink 4 L of water'; });
  out.ticks = byDate(raw.ticks, t => Object.fromEntries(Object.entries(obj(t)).filter(([, v]) => v).map(([k]) => [id(k), 1])));
  out.tasks = list(raw.tasks, t => ({ id: id(t.id), text: str(t.text, 300), due: day(t.due), top: !!t.top, done: day(t.done),
    repeat: ['day', 'week', 'month'].includes(t.repeat) ? t.repeat : '', next: t.next ? id(t.next) : '' }));
  out.events = list(raw.events, e => day(e.date) && ({ id: id(e.id), date: e.date, time: /^\d\d:\d\d$/.test(e.time) ? e.time : '', text: str(e.text, 200) }));
  const g = obj(raw.goal);
  if (num(g.start) > 0 && num(g.target) > 0 && day(g.from) && day(g.by) && g.by > g.from) out.goal = { start: +g.start, target: +g.target, from: g.from, by: g.by };
  out.weights = byDate(raw.weights, num);
  out.health = byDate(raw.health, h => Object.fromEntries(['eaten', 'burned', 'steps', 'sleep'].map(k => [k, num(obj(h)[k])]).filter(([, v]) => v !== null)));
  out.stepsGoal = num(raw.stepsGoal) || 8000;
  out.books = byNo(raw.books, day); out.papers = byNo(raw.papers, day);
  out.bookEdits = byNo(raw.bookEdits, b => Array.isArray(b) && [str(b[0], 200), str(b[1], 200)]);
  out.paperNotes = byNo(raw.paperNotes, n => str(n, 2000));
  out.money = list(raw.money, m => day(m.date) && num(m.amt) > 0 && ({ id: id(m.id), date: m.date, amt: +m.amt, type: m.type === 'in' ? 'in' : 'out', cat: str(m.cat, 40) || 'Other', note: str(m.note, 200) }));
  out.budget = num(raw.budget) || 0;
  out.journal = byDate(raw.journal, j => ({ mood: Math.min(5, Math.max(0, num(obj(j).mood) || 0)), text: str(obj(j).text) }));
  out.notes = list(raw.notes, n => ({ id: id(n.id), title: str(n.title, 200), text: str(n.text), at: num(n.at) || 0 }));
  out.focus = byDate(raw.focus, num);
  if (Array.isArray(raw.watch)) out.watch = raw.watch.filter(w => Array.isArray(w) && /^[A-Z0-9_]+:[A-Z0-9.&_!-]{1,24}$/.test(w[0])).map(w => [w[0], str(w[1], 40) || w[0]]).slice(0, 40);
  out.holdings = list(raw.holdings, h => num(h.qty) > 0 && num(h.buy) > 0 && ({ id: id(h.id), name: str(h.name, 60), qty: +h.qty, buy: +h.buy, now: Math.max(0, num(h.now) || 0) }));
  out.tape = raw.tape !== false; out.motion = raw.motion !== false;
  out.water = byDate(raw.water, n => { const v = num(n); return v > 0 ? Math.min(v, 20000) : null; });
  const ph = obj(raw.phd), pn = obj(ph.notes);
  out.phd.done = Object.fromEntries(Object.entries(obj(ph.done)).filter(([, v]) => isDate(v)).map(([k, v]) => [id(k), v]));
  out.phd.own = list(ph.own, s => day(s.due) && ({ id: id(s.id), lane: ['work', 'prep', 'st', 'eth', 'mit'].includes(s.lane) ? s.lane : 'prep', due: s.due, text: str(s.text, 200), note: '', own: true }));
  out.phd.letters = out.phd.letters.map((l, i) => { const x = obj((Array.isArray(ph.letters) ? ph.letters : [])[i]); return { name: str(x.name, 80), stage: [1, 2, 3].includes(x.stage) ? x.stage : 0 }; });
  out.phd.notes = { st: str(pn.st), eth: str(pn.eth), mit: str(pn.mit) };
  const ln = obj(raw.learn), inPlan = o => Object.fromEntries(Object.entries(o).filter(([k]) => +k < LEARN.length));
  out.learn.done = inPlan(byNo(ln.done, day)); out.learn.notes = inPlan(byNo(ln.notes, n => str(n, 2000)));
  out.learn.rev = Object.fromEntries(Object.keys(out.learn.done).map(k => { const r = Array.isArray(obj(ln.rev)[k]) ? ln.rev[k] : []; return [k, [Math.min(6, Math.max(0, Math.floor(num(r[0]) || 0))), day(r[1]) || out.learn.done[k]]]; }));
  const t = obj(raw.timer);
  if (num(t.end) && num(t.mins)) out.timer = { end: +t.end, mins: +t.mins };
  out.theme = ['light', 'dark'].includes(raw.theme) ? raw.theme : 'auto';
  out.backup = day(raw.backup) || null;
  return out;
}

let S, loadProblem = '';
function load() {
  let text = null;
  try { text = localStorage.getItem(KEY); S = text ? clean(JSON.parse(text)) : fresh(); }
  catch (e) {
    S = fresh();
    // Keep unreadable data under another key instead of overwriting it.
    if (text) { try { localStorage.setItem(KEY + '.unreadable', text); } catch (_) { /* storage is off */ } }
    loadProblem = text ? 'Your saved data could not be read. A copy was kept; restore a backup in Settings.' : 'This browser is blocking storage, so entries will not be saved.';
  }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch (e) { toast('Not saved: this browser is out of storage or is blocking it.'); return false; }
}

let toastTimer, undoText = null;
function toast(msg, undo) {
  undoText = undo || null;
  $('#toast').innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button" data-act="undo">Undo</button>' : ''}`;
  $('#toast').classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#toast').classList.remove('on'), undo ? 8000 : 3500);
}
// Run a change that can be undone from the toast.
function undoable(msg, change) { const before = JSON.stringify(S); change(); save(); render(); toast(msg, before); }

// Figures used on more than one page.
const ticked = (d, h) => !!(S.ticks[d] && S.ticks[d][h.id]);
const dayScore = d => { const hs = S.habits.filter(h => h.from <= d); return hs.length ? hs.filter(h => ticked(d, h)).length / hs.length : 0; };
function streak(h) { let d = today(), n = 0; if (!ticked(d, h)) d = addDays(d, -1); while (ticked(d, h)) { n++; d = addDays(d, -1); } return n; }
const weekScore = w => { const days = [...Array(7)].map((_, i) => addDays(weekStart(w), i)).filter(d => d <= today()); return days.length ? days.reduce((a, d) => a + dayScore(d), 0) / days.length : 0; };
const book = w => S.bookEdits[w] || BOOKS[w - 1];
const pace = (read, due) => (read === due ? 'On track' : read > due ? `${read - due} ahead` : `${due - read} behind`);
const booksDue = () => Math.max(0, Math.min(BOOKS.length, weekNo(today()) - 1));
const papersDue = () => PAPERS.filter(p => p[2] < today()).length;
const targetOn = d => { const g = S.goal; if (!g) return null; const f = Math.min(1, Math.max(0, diff(g.from, d) / diff(g.from, g.by))); return g.start + (g.target - g.start) * f; };
const lastWeight = () => { const ds = Object.keys(S.weights).filter(d => d <= today()).sort(); return ds.length ? { d: ds.at(-1), kg: S.weights[ds.at(-1)] } : null; };
const monthMoney = m => S.money.filter(x => x.date.startsWith(m)).reduce((a, x) => (a[x.type] += x.amt, a), { in: 0, out: 0 });
const avg = a => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
const last7 = k => avg([...Array(7)].map((_, i) => (S.health[addDays(today(), -i)] || {})[k]).filter(v => v != null));
