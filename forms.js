'use strict';
// Form handling, typing, tooltips, the clock, and startup. Loaded last.
const numOr = v => (v === '' || v == null || !isFinite(v) ? null : Number(v));
const FORM = {
  capture(f) {
    const text = f.text.trim(), d = today(); if (!text) return 'Type something first.';
    if (f.kind === 'task') S.tasks.push({ id: uid(), text, due: d, top: false, done: '', repeat: '', next: '' });
    else if (f.kind === 'note') S.notes.push({ id: uid(), title: text, text: '', at: Date.now() });
    else if (f.kind === 'event') { const m = text.match(/^(\d{1,2}):(\d\d)\s+(.+)$/), ok = m && +m[1] < 24 && +m[2] < 60; S.events.push({ id: uid(), date: d, time: ok ? m[1].padStart(2, '0') + ':' + m[2] : '', text: ok ? m[3] : text }); }
    else { const m = text.match(/^₹?\s*([\d,]+(?:\.\d+)?)\s*(.*)$/), amt = m && +m[1].replace(/,/g, ''); if (!amt) return 'Start with the amount, like 250 lunch.'; S.money.push({ id: uid(), date: d, amt, type: 'out', cat: 'Other', note: m[2] }); }
    toast({ task: 'Task added.', note: 'Note added.', event: 'Event added.', spend: 'Expense added.' }[f.kind]);
  },
  habit(f) { if (!f.name.trim()) return 'Name the habit first.'; S.habits.push({ id: uid(), name: f.name.trim(), from: today() }); },
  task(f) { if (!f.text.trim()) return 'Name the task first.'; S.tasks.push({ id: uid(), text: f.text.trim(), due: f.due || (f.repeat ? today() : ''), top: false, done: '', repeat: f.repeat, next: '' }); },
  event(f) { if (!f.text.trim()) return 'Name the event first.'; S.events.push({ id: uid(), date: f.date, time: f.time, text: f.text.trim() }); ui.week = monday(f.date); },
  health(f) {
    if (f.date > today()) return 'Pick today or an earlier day.';
    const w = numOr(f.weight), h = {};
    if (w == null) delete S.weights[f.date]; else S.weights[f.date] = w;
    ['steps', 'eaten', 'burned', 'sleep'].forEach(k => { const v = numOr(f[k]); if (v != null) h[k] = v; });
    if (Object.keys(h).length) S.health[f.date] = h; else delete S.health[f.date];
    toast(`Saved ${fmt(f.date)}.`);
  },
  goal(f) { if (f.by <= f.from) return 'The goal date must be after the start date.'; S.goal = { start: +f.start, target: +f.target, from: f.from, by: f.by }; S.stepsGoal = +f.steps; toast('Goal saved.'); },
  money(f) { S.money.push({ id: uid(), date: f.date, amt: +f.amt, type: f.type, cat: f.cat, note: f.note.trim() }); ui.month = f.date.slice(0, 7); },
  watch(f) {
    const s = symbolOf(f.symbol); if (!s) return 'Type a symbol like ITC or NASDAQ:AAPL.';
    if (watchlist().some(w => w[0] === s)) return 'That is already on your watchlist.';
    S.watch = [...watchlist(), [s, f.title.trim() || s.split(':')[1]]]; ui.symbol = s;
  },
  hold(f) { if (!f.name.trim()) return 'Name the holding first.'; S.holdings.push({ id: uid(), name: f.name.trim(), qty: +f.qty, buy: +f.buy, now: f.now === '' ? +f.buy : +f.now }); },
  phd(f) { if (!f.text.trim()) return 'Name the step first.'; if (!isDate(f.due)) return 'Pick a date for the step.'; S.phd.own.push({ id: uid(), lane: f.lane, due: f.due, text: f.text.trim(), note: '', own: true }); },
  budget(f) { S.budget = +f.budget; toast('Budget saved.'); },
  book(f) { if (!f.title.trim()) return 'Type a title first.'; const w = +f.w, d = BOOKS[w - 1]; if (f.title.trim() === d[0] && f.author.trim() === d[1]) delete S.bookEdits[w]; else S.bookEdits[w] = [f.title.trim(), f.author.trim()]; ui.editBook = null; }
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (b) {
    const ticking = b.classList.contains('check') && b.getAttribute('aria-checked') === 'false', id = b.id;
    ACT[b.dataset.act](b.dataset.arg);
    const now = ticking && document.getElementById(id);
    if (now && now.closest('.row')) now.closest('.row').classList.add('just');
    return;
  }
  if (ui.menu && !e.target.closest('#nav')) { ui.menu = false; render(); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const problem = FORM[e.target.dataset.form](Object.fromEntries(new FormData(e.target)));
  if (problem) toast(problem); else commit(false);
});
document.addEventListener('input', e => {
  const k = e.target.dataset.input, v = e.target.value;
  if (k === 'q') { ui.q = v; render(); }
  if (k === 'learnNote') { const i = e.target.dataset.arg; if (v.trim()) S.learn.notes[i] = v; else delete S.learn.notes[i]; save(); }
  if (k === 'phdNote') { S.phd.notes[e.target.dataset.arg] = v; save(); }
  if (k === 'journal') { const j = S.journal[ui.jday] || { mood: 0 }; S.journal[ui.jday] = { mood: j.mood, text: v }; save(); }
  if (k === 'noteTitle' || k === 'noteText') {
    const n = S.notes.find(x => x.id === e.target.dataset.arg); if (!n) return;
    n[k === 'noteTitle' ? 'title' : 'text'] = v; n.at = Date.now(); ui.note = n.id; save();
    const l = document.getElementById('nl-' + n.id); if (l) l.textContent = n.title || n.text.slice(0, 50) || 'Untitled';
  }
});
document.addEventListener('change', e => {
  const k = e.target.dataset.change, v = e.target.value, a = e.target.dataset.arg;
  if (e.target.id === 'cap-kind') { ui.capture = v; render(); }
  if (e.target.id === 'restore' && e.target.files[0]) e.target.files[0].text().then(t => { const next = clean(JSON.parse(t)); loadProblem = ''; undoable('Backup restored.', () => { S = next; }); })
    .catch(() => { toast('That file is not a Life OS backup. Nothing was changed.'); render(); });
  if (k === 'hday' && isDate(v)) { ui.hday = v; render(false); }
  if (k === 'jday' && isDate(v)) { ui.jday = v; render(false); }
  if (k === 'habitName') { const h = S.habits.find(x => x.id === a); if (h && v.trim()) { h.name = v.trim(); save(); } else render(); }
  if (k === 'letterName') { S.phd.letters[a].name = v.trim(); save(); }
  if (k === 'letterStage') { S.phd.letters[a].stage = +v; commit(); }
  if (k === 'motion') { S.motion = e.target.checked; commit(); }
  if (k === 'tape') { S.tape = e.target.checked; commit(); }
  if (k === 'holdPrice') { const h = S.holdings.find(x => x.id === a), n = numOr(v); if (h && n != null && n >= 0) h.now = n; commit(); }
  if (k === 'paperNote') { if (v.trim()) S.paperNotes[a] = v.trim(); else delete S.paperNotes[a]; save(); }
});

// One tooltip for every mark that carries data-tip; a tap shows it on touch screens.
const showTip = e => {
  const t = e.target.closest && e.target.closest('[data-tip]'), tip = $('#tip');
  tip.hidden = !t; if (!t) return;
  tip.textContent = t.dataset.tip;
  tip.style.left = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, e.clientX - tip.offsetWidth / 2)) + 'px';
  tip.style.top = Math.max(8, e.clientY - tip.offsetHeight - 14) + 'px';
};
document.addEventListener('pointermove', showTip);
document.addEventListener('pointerdown', showTip);
addEventListener('scroll', () => { $('#tip').hidden = true; }, { passive: true });

function tick() {
  if (S.timer && Date.now() >= S.timer.end) {
    const d = iso(new Date(S.timer.end)), m = S.timer.mins;
    S.focus[d] = (S.focus[d] || 0) + m; S.timer = null; commit(); celebrate(`${m} minutes of focus done. Take a break.`);
  }
  if (view === 'focus' && $('#clock')) { $('#clock').textContent = clock(); if (S.timer) $('#dial').style.setProperty('--v', dialLeft()); }
  if (S.timer) document.title = clock() + ' | Life OS';
  if (today() !== shownDay) { // a new day began while the page was open
    if (ui.hday === shownDay) ui.hday = today();
    if (ui.jday === shownDay) ui.jday = today();
    shownDay = today(); render();
  }
}

load();
addEventListener('hashchange', go);
// Another tab saved: pick up its version so neither overwrites the other.
addEventListener('storage', e => { if (e.key === KEY) { load(); render(); } });
addEventListener('online', liveFrames); addEventListener('offline', liveFrames);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', liveFrames);
go(); tick();
setInterval(tick, 1000);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
