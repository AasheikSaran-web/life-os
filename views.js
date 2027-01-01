'use strict';
// Shared pieces, charts, and the Today, Habits, Tasks and Week pages. Each page returns HTML.
const PAGES = [['today', 'Today'], ['habits', 'Habits'], ['tasks', 'Tasks'], ['week', 'Week'], ['health', 'Health'], ['books', 'Books'],
  ['papers', 'Papers'], ['money', 'Money'], ['journal', 'Journal'], ['notes', 'Notes'], ['focus', 'Focus'], ['settings', 'Settings']];
const ui = { month: today().slice(0, 7), week: monday(today()), paper: 'week', q: '', note: null, jday: today(), hday: today(), mins: 25, capture: 'task', editBook: null, menu: false };

const check = (id, on, act, arg, label) => `<button type="button" role="checkbox" class="check" id="${id}" aria-checked="${on}" aria-label="${esc(label)}" data-act="${act}" data-arg="${esc(arg)}"></button>`;
const head = (title, sub = '', right = '') => `<header class="head"><div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</header>`;
const field = (label, html) => `<label class="field"><span>${label}</span>${html}</label>`;
const empty = t => `<p class="empty">${t}</p>`;
const bar = (f, label) => `<div class="bar" role="img" aria-label="${esc(label)}"><i style="width:${Math.round(Math.min(1, Math.max(0, f)) * 100)}%"></i></div>`;
const del = (act, arg, label) => `<button type="button" class="x" data-act="${act}" data-arg="${esc(arg)}" aria-label="Delete ${esc(label)}">×</button>`;

// Line chart: one solid measured series and an optional dashed target.
function lineChart(points, target, unit, label) {
  const W = 720, H = 240, L = 40, R = 16, T = 14, B = 28;
  const all = points.concat(target), ys = all.map(p => p[1]), x0 = all.map(p => p[0]).sort()[0], x1 = all.map(p => p[0]).sort().at(-1);
  const lo = Math.floor(Math.min(...ys) / 5) * 5, hi = Math.max(lo + 5, Math.ceil(Math.max(...ys) / 5) * 5), span = Math.max(1, diff(x0, x1));
  const X = d => L + (W - L - R) * diff(x0, d) / span, Y = v => T + (H - T - B) * (1 - (v - lo) / (hi - lo));
  const path = ps => ps.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('');
  const step = hi - lo > 40 ? 10 : 5;
  let g = '';
  for (let v = lo; v <= hi; v += step) g += `<line class="grid" x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`;
  const xt = [0, .25, .5, .75, 1].map(f => addDays(x0, Math.round(span * f)));
  xt.forEach((d, i) => { g += `<text x="${X(d)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}">${fmt(d)}</text>`; });
  return `<div class="legend"><span><i class="k1"></i>Actual</span>${target.length ? '<span><i class="k2"></i>Target</span>' : ''}</div>
  <div class="scroll"><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${g}
  ${target.length ? `<path class="target" d="${path(target)}"/>` : ''}${points.length > 1 ? `<path class="line" d="${path(points)}"/>` : ''}
  ${points.map(p => `<circle class="dot" cx="${X(p[0])}" cy="${Y(p[1])}" r="4.5"/><circle class="hit" cx="${X(p[0])}" cy="${Y(p[1])}" r="14" data-tip="${esc(`${fmt(p[0])}: ${p[1]} ${unit}`)}"/>`).join('')}</svg></div>`;
}
// Columns for the last days, with an optional goal line.
function dayBars(vals, goal, label, show) {
  const W = 720, H = 180, L = 52, B = 26, T = 12, top = Math.max(goal || 0, ...vals.map(v => v[1] || 0), 1) * 1.08, w = (W - L) / vals.length;
  const Y = v => T + (H - T - B) * (1 - v / top);
  return `<div class="scroll"><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">
  <line class="grid" x1="${L}" x2="${W}" y1="${H - B}" y2="${H - B}"/>
  ${vals.map(([d, v], i) => { const h = Math.max(0, H - B - Y(v || 0)), x = L + i * w + w * .2, r = Math.min(4, h), bw = w * .6;
    return `${h ? `<path class="col" d="M${x} ${H - B}v${-(h - r)}q0 ${-r} ${r} ${-r}h${bw - 2 * r}q${r} 0 ${r} ${r}v${h - r}z"/>` : ''}<rect class="hit" x="${L + i * w}" y="${T}" width="${w}" height="${H - T - B}" data-tip="${esc(`${fmt(d)}: ${v == null ? 'no entry' : show(v)}`)}"/>${i % 2 ? '' : `<text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle">${fmt(d)}</text>`}`; }).join('')}
  ${goal ? `<line class="target" x1="${L}" x2="${W}" y1="${Y(goal)}" y2="${Y(goal)}"/><text x="${L - 6}" y="${Y(goal) + 4}" text-anchor="end">${goal.toLocaleString('en-IN')}</text>` : ''}</svg></div>`;
}

// The year as 53 weeks; height is the share of habits done that week.
function yearRuler() {
  const now = weekNo(today());
  return `<div class="ruler" role="img" aria-label="Habits done in each of the 53 weeks. Now in week ${now}.">${BOOKS.map((_, i) => { const w = i + 1, s = w <= now ? weekScore(w) : 0;
    return `<span class="${w === now ? 'now' : w < now ? 'past' : ''}" data-tip="Week ${w}, from ${fmt(weekStart(w))}${w <= now ? `: ${Math.round(s * 100)}% of habits` : ''}"><i style="height:${Math.round(s * 100)}%"></i></span>`; }).join('')}</div>`;
}

const taskRow = t => { const late = t.due && !t.done && t.due < today();
  return `<li class="row ${t.done ? 'done' : ''}">${check('t-' + t.id, !!t.done, 'task', t.id, t.text)}<span class="grow">${esc(t.text)}
  ${t.due || t.repeat ? `<small class="${late ? 'late' : ''}">${t.due ? (late ? 'Overdue, ' : '') + (t.due === today() ? 'Today' : fmt(t.due)) : ''}${t.repeat ? `${t.due ? ', ' : ''}every ${t.repeat}` : ''}</small>` : ''}</span>
  <button type="button" id="p-${t.id}" class="star" aria-pressed="${t.top}" aria-label="Priority: ${esc(t.text)}" data-act="star" data-arg="${t.id}">${t.top ? '★' : '☆'}</button>${del('delTask', t.id, t.text)}</li>`; };
const sortTasks = ts => ts.sort((a, b) => b.top - a.top || (a.due || '9').localeCompare(b.due || '9'));
const eventRow = e => `<li class="row"><time>${e.time || 'All day'}</time><span class="grow">${esc(e.text)}</span>${del('delEvent', e.id, e.text)}</li>`;
const eventsOn = d => S.events.filter(e => e.date === d).sort((a, b) => a.time.localeCompare(b.time));
const paperRow = i => { const p = PAPERS[i], on = !!S.papers[i];
  return `<li class="row ${on ? 'done' : ''}">${check('r-' + i, on, 'paper', i, p[0])}<span class="grow"><a href="${esc(p[6])}" target="_blank" rel="noopener noreferrer">${esc(p[0])}</a>
  <small>${esc(p[4])}, ${p[5]}. ${esc(p[3])}</small></span><span class="tag">${p[1]}</span></li>`; };
const weekPapers = () => { const end = PAPERS.find(p => p[2] >= today()); return end ? PAPERS.map((p, i) => i).filter(i => PAPERS[i][2] === end[2]) : []; };

const VIEWS = {};

VIEWS.today = () => {
  const d = today(), w = weekNo(d), hs = S.habits.filter(h => h.from <= d), done = hs.filter(h => ticked(d, h)).length;
  const open = sortTasks(S.tasks.filter(t => !t.done && (t.top || (t.due && t.due <= d)))), finished = S.tasks.filter(t => t.done === d);
  const h = S.health[d] || {}, lw = lastWeight(), tw = targetOn(d), br = Object.keys(S.books).length, pr = Object.keys(S.papers).length, mm = monthMoney(d.slice(0, 7));
  const hr = new Date().getHours(), b = w >= 1 && w <= 53 ? book(w) : null;
  return `<header class="hero"><p class="eyebrow">${hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening'}</p>
  <h1>${fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })}</h1>${yearRuler()}<p class="ruler-cap"><span>Week ${Math.min(53, Math.max(1, w))} of 53</span><span>${Math.max(0, diff(d, '2027-12-31'))} days left in 2027</span></p></header>
  <form class="capture" data-form="capture"><select name="kind" aria-label="Add a" id="cap-kind">${[['task', 'Task'], ['event', 'Event today'], ['note', 'Note'], ['spend', 'Expense']].map(([v, l]) => `<option value="${v}" ${ui.capture === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
  <input name="text" id="cap-text" required maxlength="300" aria-label="What to add" autocomplete="off" placeholder="${{ task: 'What needs doing today?', event: '18:30 Dentist', note: 'Write it down', spend: '250 lunch' }[ui.capture]}"><button>Add</button></form>
  <div class="cols"><div>
  <section><h2>Habits <em>${done} of ${hs.length}</em></h2>${hs.length ? `<ul>${hs.map(x => `<li class="row ${ticked(d, x) ? 'done' : ''}">${check('h-' + x.id, ticked(d, x), 'habit', d + ' ' + x.id, x.name)}<span class="grow">${esc(x.name)}</span>${streak(x) ? `<small>${streak(x)} day${streak(x) > 1 ? 's' : ''}</small>` : ''}</li>`).join('')}</ul>` : empty('No habits yet. Add one on the Habits page.')}</section>
  <section><h2>To do <em>${open.length} open</em></h2>${open.length + finished.length ? `<ul>${open.concat(finished).map(taskRow).join('')}</ul>` : empty('Nothing due. Add a task above.')}</section>
  <section><h2>Schedule</h2>${eventsOn(d).length ? `<ul>${eventsOn(d).map(eventRow).join('')}</ul>` : empty('No events today.')}</section>
  </div><div>
  <section><h2>Body</h2><form class="grid2" data-form="health"><input type="hidden" name="date" value="${d}">
  ${field('Weight (kg)', `<input id="f-w" name="weight" type="number" step="0.1" min="20" max="400" inputmode="decimal" value="${S.weights[d] ?? ''}">`)}
  ${field('Steps', `<input id="f-s" name="steps" type="number" min="0" inputmode="numeric" value="${h.steps ?? ''}">`)}
  ${field('Eaten (kcal)', `<input id="f-e" name="eaten" type="number" min="0" inputmode="numeric" value="${h.eaten ?? ''}">`)}
  ${field('Burned (kcal)', `<input id="f-b" name="burned" type="number" min="0" inputmode="numeric" value="${h.burned ?? ''}">`)}
  ${field('Sleep (hours)', `<input id="f-l" name="sleep" type="number" step="0.25" min="0" max="24" inputmode="decimal" value="${h.sleep ?? ''}">`)}<button>Save today</button></form>
  <p class="note">${S.goal ? `${lw ? `${lw.kg.toFixed(1)} kg on ${fmt(lw.d)}. ` : ''}Target today is ${tw.toFixed(1)} kg, and ${S.goal.target} kg by ${fmt(S.goal.by)}.` : '<a href="#health">Set a weight goal</a>'}</p></section>
  <section><h2>Reading</h2>${b ? `<p class="bookline">${check('b-' + w, !!S.books[w], 'book', w, b[0])}<span><strong>${esc(b[0])}</strong><small>${esc(b[1])}, by ${fmt(addDays(weekStart(w), 6))}</small></span></p>` : ''}
  <ul>${weekPapers().map(paperRow).join('')}</ul></section>
  <section><h2>The year so far</h2><dl class="stats"><div><dt>Books</dt><dd>${br} of 53</dd><dd>${pace(br, booksDue())}</dd></div><div><dt>Papers</dt><dd>${pr} of 200</dd><dd>${pace(pr, papersDue())}</dd></div>
  <div><dt>Spent this month</dt><dd>${inr(mm.out)}</dd><dd>${S.budget ? `of ${inr(S.budget)}` : 'No budget set'}</dd></div><div><dt>Focus today</dt><dd>${S.focus[d] || 0} min</dd><dd><a href="#focus">Start a session</a></dd></div></dl></section>
  </div></div>`;
};

VIEWS.habits = () => {
  const [y, m] = ui.month.split('-').map(Number), n = new Date(y, m, 0).getDate(), days = [...Array(n)].map((_, i) => `${ui.month}-${String(i + 1).padStart(2, '0')}`), t = today();
  return head('Habits', 'Tick any day up to today.', `<div class="pager"><button type="button" data-act="month" data-arg="-1" aria-label="Previous month">‹</button><strong>${fmt(days[0], { month: 'long', year: 'numeric' })}</strong><button type="button" data-act="month" data-arg="1" aria-label="Next month">›</button></div>`) +
  `<section><div class="scroll" id="month-scroll"><table class="month"><thead><tr><th scope="col">Habit</th><th scope="col">Streak</th>${days.map(d => `<th scope="col" class="${d === t ? 'now' : ''}"><small>${fmt(d, { weekday: 'narrow' })}</small>${+d.slice(8)}</th>`).join('')}</tr></thead><tbody>
  ${S.habits.map(h => `<tr><th scope="row"><input class="plain" id="hn-${h.id}" data-change="habitName" data-arg="${h.id}" value="${esc(h.name)}" maxlength="80" aria-label="Habit name">${del('delHabit', h.id, h.name)}</th><td>${streak(h)}</td>${days.map(d => `<td>${d > t || d < h.from ? '<span class="off"></span>' : check(`m-${d}-${h.id}`, ticked(d, h), 'habit', d + ' ' + h.id, `${h.name}, ${fmt(d)}`)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <form class="inline" data-form="habit"><input name="name" id="new-habit" required maxlength="80" placeholder="New habit" aria-label="New habit"><button>Add habit</button></form></section>
  <section><h2>The plan, day by day</h2><div class="scroll"><div class="heat" role="img" aria-label="Share of habits done each day from 28 December 2026">${BOOKS.map((_, w) => `<div>${[...Array(7)].map((_, i) => { const d = addDays(weekStart(w + 1), i), s = d <= t ? dayScore(d) : 0;
    return `<i class="l${d > t ? 'x' : Math.ceil(s * 4)}" data-tip="${fmt(d)}${d <= t ? `: ${Math.round(s * 100)}%` : ''}"></i>`; }).join('')}</div>`).join('')}</div></div><p class="note">Each column is a week, Monday at the top. Darker means more habits done.</p></section>`;
};

VIEWS.tasks = () => {
  const t = today(), open = sortTasks(S.tasks.filter(x => !x.done)), groups = [['Overdue', x => x.due && x.due < t], ['Today', x => x.due === t], ['Coming up', x => x.due > t], ['No date', x => !x.due]];
  const done = S.tasks.filter(x => x.done).sort((a, b) => b.done.localeCompare(a.done));
  return head('Tasks', `${open.length} open`) + `<section><form class="inline" data-form="task"><input name="text" id="new-task" required maxlength="300" placeholder="New task" aria-label="New task" autocomplete="off"><input type="date" name="due" aria-label="Due date">
  <select name="repeat" aria-label="Repeat"><option value="">Once</option><option value="day">Every day</option><option value="week">Every week</option><option value="month">Every month</option></select><button>Add task</button></form></section>
  ${open.length ? groups.map(([l, f]) => { const g = open.filter(f); return g.length ? `<section><h2>${l} <em>${g.length}</em></h2><ul>${g.map(taskRow).join('')}</ul></section>` : ''; }).join('') : empty('All clear. Starred tasks and anything due also show on Today.')}
  ${done.length ? `<details><summary>Done (${done.length})</summary><ul>${done.slice(0, 100).map(taskRow).join('')}</ul></details>` : ''}`;
};

VIEWS.week = () => {
  const days = [...Array(7)].map((_, i) => addDays(ui.week, i));
  return head('Week', `${fmt(days[0])} to ${fmt(days[6])}`, `<div class="pager"><button type="button" data-act="week" data-arg="-7" aria-label="Previous week">‹</button><button type="button" data-act="week" data-arg="0">This week</button><button type="button" data-act="week" data-arg="7" aria-label="Next week">›</button></div>`) +
  `<section><form class="inline" data-form="event"><input name="text" id="new-event" required maxlength="200" placeholder="New event" aria-label="New event" autocomplete="off"><input type="date" name="date" required value="${days.includes(today()) ? today() : days[0]}" aria-label="Date"><input type="time" name="time" aria-label="Time"><button>Add event</button></form></section>
  <div class="weekgrid">${days.map(d => { const ts = S.tasks.filter(t => t.due === d && !t.done), ev = eventsOn(d);
    return `<section class="${d === today() ? 'now' : ''}"><h2>${fmt(d, { weekday: 'short' })} <em>${fmt(d)}</em></h2>${ev.length ? `<ul>${ev.map(eventRow).join('')}</ul>` : ''}${ts.length ? `<ul>${ts.map(t => `<li class="row">${check('w-' + t.id, false, 'task', t.id, t.text)}<span class="grow">${esc(t.text)}</span></li>`).join('')}</ul>` : ''}${ev.length + ts.length ? '' : empty('Free')}</section>`; }).join('')}</div>`;
};
