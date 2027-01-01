'use strict';
// Navigation, events and the focus timer.
let view = 'today', shownDay = today();

function render(keepDrafts = true, entering = false) {
  const before = entering ? {} : readValues(), texts = entering ? [] : readTexts();
  const main = $('#main'), active = document.activeElement, focusId = active && active.id, sel = active && active.selectionStart;
  const same = main.dataset.view === view;
  // Half-typed form fields survive a re-render of the same page.
  const drafts = [];
  if (keepDrafts && same) main.querySelectorAll('form[data-form]').forEach(f => [...f.elements].forEach(el => {
    if (el.name && el.type !== 'hidden' && (el.tagName === 'SELECT' || el.value !== el.defaultValue)) drafts.push([f.dataset.form, el.name, el.value]);
  }));
  const open = same ? [...main.querySelectorAll('details[open][id]')].map(x => x.id) : [], known = new Set([...main.querySelectorAll('.row .check')].map(x => x.id));
  const scrolls = [...main.querySelectorAll('.scroll')].map(x => x.scrollLeft);
  document.documentElement.dataset.theme = S.theme === 'auto' ? '' : S.theme;
  $('#nav').innerHTML = `<a class="brand" href="#today">Life OS</a><button type="button" id="menu" class="menu" aria-expanded="${ui.menu}" data-act="menu">${ui.menu ? 'Close' : 'All pages'}</button><ul class="${ui.menu ? 'open' : ''}">${PAGES.map(([k, l]) => `<li class="c-${k}"><a id="nav-${k}" href="#${k}" ${k === view ? 'aria-current="page"' : ''}>${k === view ? '<i class="pin"></i>' : ''}${icon(k)}${l}</a></li>`).join('')}</ul>`;
  document.body.dataset.view = view;
  // On Markets, refresh the parts around the chart and leave the chart frame alone.
  const fresh = (loadProblem ? `<p class="alert" role="alert">${esc(loadProblem)}</p>` : '') + VIEWS[view]();
  if (same && $('#chart')) { const t = document.createElement('template'); t.innerHTML = fresh; for (const id of ['mk-top', 'mk-body']) document.getElementById(id).innerHTML = t.content.getElementById(id).innerHTML; }
  else main.innerHTML = fresh;
  open.forEach(id => { const x = document.getElementById(id); if (x) x.open = true; });
  if (same && !entering) main.querySelectorAll('.row .check').forEach(x => { if (!known.has(x.id)) x.closest('.row').classList.add('new'); });
  liveFrames();
  document.body.classList.toggle('still', !S.motion);
  main.classList.remove('enter'); // entrance effects play when a page opens, not on every change
  reveal.disconnect();
  if (entering) { void main.offsetWidth; main.classList.add('enter'); main.querySelectorAll('section, details').forEach(x => reveal.observe(x)); }
  glide(before, entering); countUp(texts, entering);
  main.dataset.view = view;
  document.title = (view === 'today' ? '' : PAGES.find(p => p[0] === view)[1] + ' | ') + 'Life OS';
  drafts.forEach(([form, name, value]) => { const el = main.querySelector(`form[data-form="${form}"] [name="${name}"]`); if (el) el.value = value; });
  if (same) main.querySelectorAll('.scroll').forEach((x, i) => { x.scrollLeft = scrolls[i] || 0; });
  else { const now = $('#month-scroll .now'); if (now) $('#month-scroll').scrollLeft = Math.max(0, now.offsetLeft - 420); }
  if (!same) main.querySelectorAll('.recent').forEach(x => { x.scrollLeft = x.scrollWidth; }); // newest days first in view
  $('#tip').hidden = true;
  const again = focusId && document.getElementById(focusId);
  if (again) { again.focus({ preventScroll: true }); try { if (sel != null) again.setSelectionRange(sel, sel); } catch (_) { /* not a text field */ } }
  if (ui.editBook && focusId !== 'edit-book' && $('#edit-book')) $('#edit-book').focus();
}
const commit = (keep = true) => { save(); render(keep); };

function go() {
  const k = location.hash.slice(1);
  view = Object.hasOwn(VIEWS, k) ? k : 'today'; ui.menu = false; ui.editBook = null;
  const show = () => { render(false, true); scrollTo(0, 0); };
  // The old page fades out, the new one in, and the menu marker slides across.
  // Live chart frames can hold this up, so Markets switches at once.
  if (!$('#main').dataset.view || view === 'markets' || $('#chart') || !motionOn() || !document.startViewTransition) return show();
  const t = document.startViewTransition(show); [t.ready, t.finished].forEach(p => p.catch(() => {}));
}

function completeTask(t) {
  if (t.done) { // reopening also removes the follow-up it created
    t.done = '';
    if (t.next) S.tasks = S.tasks.filter(x => x.id !== t.next || x.done);
    t.next = '';
  } else {
    t.done = today();
    if (t.repeat) {
      const step = d => (t.repeat === 'day' ? addDays(d, 1) : t.repeat === 'week' ? addDays(d, 7) : addMonth(d));
      let due = step(t.due || today());
      while (due <= today()) due = step(due);
      t.next = uid();
      S.tasks.push({ id: t.next, text: t.text, due, top: t.top, done: '', repeat: t.repeat, next: '' });
    }
  }
}

const ACT = {
  undo() { if (undoText) { S = clean(JSON.parse(undoText)); undoText = null; $('#toast').classList.remove('on'); commit(false); } },
  menu() { ui.menu = !ui.menu; render(); },
  habit(a) { const [d, id] = a.split(' '), t = S.ticks[d] || (S.ticks[d] = {}); if (t[id]) delete t[id]; else t[id] = 1; const on = t[id]; if (!Object.keys(t).length) delete S.ticks[d]; commit(); if (on && d === today() && dayScore(d) === 1) celebrate('Every habit done today!'); },
  delHabit(a) { undoable('Habit deleted.', () => { S.habits = S.habits.filter(h => h.id !== a); }); },
  task(a) { const t = S.tasks.find(x => x.id === a); if (t) { completeTask(t); commit(); } },
  star(a) { const t = S.tasks.find(x => x.id === a); if (t) { t.top = !t.top; commit(); } },
  delTask(a) { undoable('Task deleted.', () => { S.tasks = S.tasks.filter(t => t.id !== a); }); },
  delEvent(a) { undoable('Event deleted.', () => { S.events = S.events.filter(t => t.id !== a); }); },
  delMoney(a) { undoable('Entry deleted.', () => { S.money = S.money.filter(t => t.id !== a); }); },
  delNote(a) { undoable('Note deleted.', () => { S.notes = S.notes.filter(t => t.id !== a); }); },
  book(a) { if (S.books[a]) delete S.books[a]; else S.books[a] = today(); commit(); if (S.books[a]) celebrate('Another book finished!'); },
  paper(a) { if (S.papers[a]) delete S.papers[a]; else S.papers[a] = today(); commit(); },
  phd(a) {
    const P = S.phd, s = phdSteps().find(x => x.id === a); if (!s || s.past) return;
    if (P.done[a]) delete P.done[a]; else P.done[a] = today();
    commit(); if (P.done[a] && (s.lane === 'work' || ['s6', 'e3', 'e5', 'm4'].includes(a))) celebrate(s.lane === 'work' ? 'Another piece of your work done!' : 'Big PhD step done!');
  },
  learn(a) {
    const L = S.learn;
    if (L.done[a]) { undoable('Marked as not learned.', () => { delete S.learn.done[a]; delete S.learn.rev[a]; }); return; }
    const was = learnCount(); L.done[a] = today(); L.rev[a] = [0, today()]; ui.more = false; ui.part = null; commit();
    const n = was + 1, p = LEARN_PARTS[partOf(+a)], whole = LEARN.slice(p.from, p.to).every((_, i) => S.learn.done[p.from + i]);
    if (whole) celebrate(`${p.name} finished!`); else if (n % 50 === 0) celebrate(`${n} concepts learned!`); else toast(`${n} learned. It comes back for review tomorrow.`);
  },
  learnMore() { ui.more = true; render(); },
  peek(a) { ui.peek = +a; render(); },
  review(a) {
    const [i, ok] = a.split(' ').map(Number), r = S.learn.rev[i]; if (!r) return;
    const stage = ok ? r[0] + 1 : 0; S.learn.rev[i] = [stage, today()]; ui.peek = null; commit();
    if (stage >= GAPS.length) celebrate('Locked in for good!'); else toast(`Back in ${GAPS[stage]} day${GAPS[stage] > 1 ? 's' : ''}.`);
  },
  part(a) { ui.part = +a; render(); },
  delPhd(a) { undoable('Step deleted.', () => { S.phd.own = S.phd.own.filter(s => s.id !== a); delete S.phd.done[a]; }); },
  water(a) {
    const d = today(), was = S.water[d] || 0, ml = Math.min(20000, Math.max(0, was + +a)), h = S.habits.find(x => x.id === 'h1' && /water/i.test(x.name));
    if (ml) S.water[d] = ml; else delete S.water[d];
    const reached = was < WATER && ml >= WATER;
    if (reached && h && !ticked(d, h)) (S.ticks[d] = S.ticks[d] || {})[h.id] = 1;
    commit(); if (reached) celebrate(`${WATER / 1000} litres done!${h ? ' Your water habit is ticked.' : ''}`);
  },
  findBook(a) { const c = document.getElementById('b-' + a); if (c) { c.scrollIntoView({ block: 'center', behavior: motionOn() ? 'smooth' : 'auto' }); c.focus({ preventScroll: true }); } },
  symbol(a) { ui.symbol = a; render(); },
  delWatch(a) { undoable('Removed from your watchlist.', () => { S.watch = watchlist().filter(w => w[0] !== a); if (ui.symbol === a && S.watch.length) ui.symbol = S.watch[0][0]; }); },
  delHold(a) { undoable('Holding deleted.', () => { S.holdings = S.holdings.filter(h => h.id !== a); }); },
  editBook(a) { ui.editBook = +a || null; render(false); },
  filter(a) { ui.paper = a; render(); },
  month(a) { const [y, m] = ui.month.split('-').map(Number); ui.month = iso(new Date(y, m - 1 + +a, 1)).slice(0, 7); render(false); },
  week(a) { ui.week = +a ? addDays(ui.week, +a) : monday(today()); render(false); },
  mood(a) { const j = S.journal[ui.jday] || { mood: 0, text: '' }; j.mood = j.mood === +a ? 0 : +a; S.journal[ui.jday] = j; commit(); },
  jopen(a) { ui.jday = a; render(); scrollTo(0, 0); },
  newNote() { const n = { id: uid(), title: '', text: '', at: Date.now() }; S.notes.push(n); ui.note = n.id; commit(); $('#nt-' + n.id).focus(); },
  openNote(a) { ui.note = a; render(); },
  mins(a) { ui.mins = +a; render(); },
  start() { S.timer = { end: Date.now() + ui.mins * 6e4, mins: ui.mins }; commit(); },
  stop() { S.timer = null; commit(); },
  theme(a) { S.theme = a; commit(); },
  export() {
    S.backup = today(); save();
    const url = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }));
    Object.assign(document.createElement('a'), { href: url, download: `life-os-${today()}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 5000); render(); toast('Backup saved to your downloads.');
  },
  reset() { if (confirm('Erase everything you have entered in this browser?')) undoable('Everything was erased.', () => { S = fresh(); }); }
};
