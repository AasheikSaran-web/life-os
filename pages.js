'use strict';
// Health, Books, Papers, Money, Journal, Notes, Focus and Settings pages.
const CATS = ['Food', 'Groceries', 'Transport', 'Rent', 'Bills', 'Health', 'Learning', 'Shopping', 'Fun', 'Other'];
const MOODS = ['', 'Rough', 'Low', 'Okay', 'Good', 'Great'];
const lastDays = n => [...Array(n)].map((_, i) => addDays(today(), i - n + 1));

VIEWS.health = () => {
  const d = ui.hday, h = S.health[d] || {}, g = S.goal, lw = lastWeight(), ws = Object.entries(S.weights).sort((a, b) => a[0].localeCompare(b[0]));
  const target = g ? [[g.from, g.start], [g.by, g.target]] : [], need = g ? Math.round((g.start - g.target) * 7700 / diff(g.from, g.by) / 10) * 10 : 0;
  const off = lw && g ? lw.kg - targetOn(lw.d) : 0, losing = g && g.target < g.start, good = losing ? -off : off;
  const steps = last7('steps'), sleep = last7('sleep'), gap = avg(lastDays(7).map(x => S.health[x] || {}).filter(x => x.eaten != null && x.burned != null).map(x => x.burned - x.eaten));
  const dates = [...new Set(Object.keys(S.health).concat(Object.keys(S.weights)))].sort().reverse();
  return head('Health', g ? `${g.start} kg to ${g.target} kg by ${fmt(g.by, { day: 'numeric', month: 'long', year: 'numeric' })}` : 'Set a goal to see your target line.') +
  `<section><h2>Weight <em>${lw ? `${lw.kg.toFixed(1)} kg${g ? `, ${Math.abs(off) < .05 ? 'on track' : `${Math.abs(off).toFixed(1)} kg ${good > 0 ? 'ahead' : 'behind'}`}` : ''}` : 'no weigh-in yet'}</em></h2>
  ${ws.length || g ? lineChart(ws, target, 'kg', 'Weight over time against the target line') : empty('Log a weight below to start the chart.')}</section>
  <div class="cols"><div><section><h2>Log a day</h2><form class="grid2" data-form="health">
  ${field('Date', `<input type="date" name="date" id="hday" data-change="hday" required max="${today()}" value="${d}">`)}
  ${field('Weight (kg)', `<input name="weight" type="number" step="0.1" min="20" max="400" inputmode="decimal" value="${S.weights[d] ?? ''}">`)}
  ${field('Steps', `<input name="steps" type="number" min="0" inputmode="numeric" value="${h.steps ?? ''}">`)}
  ${field('Sleep (hours)', `<input name="sleep" type="number" step="0.25" min="0" max="24" inputmode="decimal" value="${h.sleep ?? ''}">`)}
  ${field('Eaten (kcal)', `<input name="eaten" type="number" min="0" inputmode="numeric" value="${h.eaten ?? ''}">`)}
  ${field('Burned (kcal)', `<input name="burned" type="number" min="0" inputmode="numeric" value="${h.burned ?? ''}">`)}<button>Save day</button></form></section></div>
  <div><section><h2>Last 7 days</h2><dl class="stats"><div><dt>Average steps</dt><dd>${steps == null ? 'None yet' : Math.round(steps).toLocaleString('en-IN')}</dd><dd>Goal ${S.stepsGoal.toLocaleString('en-IN')}</dd></div>
  <div><dt>Average sleep</dt><dd>${sleep == null ? 'None yet' : sleep.toFixed(1) + ' h'}</dd></div><div><dt>Burned minus eaten</dt><dd>${gap == null ? 'None yet' : Math.round(gap).toLocaleString('en-IN') + ' kcal'}</dd><dd>${need > 0 ? `Goal about ${need} a day` : ''}</dd></div></dl></section></div></div>
  <section><h2>Steps, last 14 days</h2>${dayBars(lastDays(14).map(x => [x, (S.health[x] || {}).steps]), S.stepsGoal, 'Steps per day for 14 days', v => v.toLocaleString('en-IN') + ' steps')}</section>
  <div class="cols"><section><h2>Sleep, last 7 days</h2>${dayBars(lastDays(7).map(x => [x, (S.health[x] || {}).sleep]), 8, 'Hours of sleep per night for 7 days', v => v + ' hours')}</section>
  <section><h2>Water, last 7 days</h2>${dayBars(lastDays(7).map(x => [x, (S.water[x] || 0) / 1000]), WATER / 1000, 'Litres of water per day for 7 days', v => v + ' L')}</section></div>
  <section><h2>Goal</h2><form class="grid2" data-form="goal">${field('Start weight (kg)', `<input name="start" type="number" step="0.1" min="20" max="400" required value="${g ? g.start : ''}">`)}${field('Goal weight (kg)', `<input name="target" type="number" step="0.1" min="20" max="400" required value="${g ? g.target : ''}">`)}
  ${field('From', `<input name="from" type="date" required value="${g ? g.from : PLAN_START}">`)}${field('By', `<input name="by" type="date" required value="${g ? g.by : ''}">`)}${field('Daily steps', `<input name="steps" type="number" min="100" required value="${S.stepsGoal}">`)}<button>Save goal</button></form></section>
  ${dates.length ? `<details><summary>All entries (${dates.length})</summary><div class="scroll"><table class="data"><thead><tr><th>Date</th><th>Weight</th><th>Steps</th><th>Sleep</th><th>Eaten</th><th>Burned</th></tr></thead><tbody>${dates.map(x => { const r = S.health[x] || {}; return `<tr><td>${fmt(x)}</td>${[S.weights[x], r.steps, r.sleep, r.eaten, r.burned].map(v => `<td>${v ?? ''}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div></details>` : ''}`;
};

VIEWS.books = () => {
  const n = Object.keys(S.books).length, now = weekNo(today());
  return head('Books', `${n} of 53 read. ${pace(n, booksDue())}.`) + bar(n / 53, `${n} of 53 books read`) + shelf() +
  `<section><ul>${BOOKS.map((_, i) => { const w = i + 1, b = book(w), on = !!S.books[w];
    if (ui.editBook === w) return `<li class="row"><form class="inline" data-form="book"><input type="hidden" name="w" value="${w}"><input id="edit-book" name="title" required maxlength="200" value="${esc(b[0])}" aria-label="Title"><input name="author" maxlength="200" value="${esc(b[1])}" aria-label="Author"><button>Save</button><button type="button" class="quiet" data-act="editBook" data-arg="0">Cancel</button></form></li>`;
    return `<li class="row ${on ? 'done' : ''} ${w === now ? 'now' : ''}">${check('b-' + w, on, 'book', w, b[0])}<span class="grow">${esc(b[0])}<small>${esc(b[1])}</small></span><small>Week ${w}, ${fmt(weekStart(w))}</small><button type="button" class="quiet" data-act="editBook" data-arg="${w}" aria-label="Swap ${esc(b[0])}">Swap</button></li>`; }).join('')}</ul></section>`;
};

VIEWS.papers = () => {
  const n = Object.keys(S.papers).length, count = a => Object.keys(S.papers).filter(i => PAPERS[i] && PAPERS[i][1] === a).length, q = ui.q.trim().toLowerCase(), wk = weekPapers();
  const keep = i => ({ week: !!q || wk.includes(i), todo: !S.papers[i], read: !!S.papers[i], all: true }[ui.paper] ?? PAPERS[i][1] === ui.paper);
  const ids = PAPERS.map((_, i) => i).filter(i => keep(i) && (!q || [0, 3, 4, 5].map(k => PAPERS[i][k]).join(' ').toLowerCase().includes(q)));
  return head('Papers', `${n} of 200 read. ${pace(n, papersDue())}. Machine learning ${count('ML')} of 100, AI accelerators ${count('AI')} of 100.`) + bar(n / 200, `${n} of 200 papers read`) +
  `<div class="filters"><div role="group" aria-label="Show">${[['week', 'This week'], ['todo', 'Unread'], ['read', 'Read'], ['ML', 'Machine learning'], ['AI', 'AI accelerators'], ['all', 'All']].map(([k, l]) => `<button type="button" aria-pressed="${ui.paper === k}" data-act="filter" data-arg="${k}">${l}</button>`).join('')}</div>
  <input type="search" id="paper-q" data-input="q" value="${esc(ui.q)}" placeholder="Search papers" aria-label="Search papers"></div>
  <p class="note">New to reading papers? Start with the ${away(readUrl(1), 'three-pass method')}.</p>
  <section>${ids.length ? `<ul>${ids.map(i => paperRow(i).slice(0, -5) + `<input class="plain takeaway" id="pn-${i}" data-change="paperNote" data-arg="${i}" maxlength="2000" value="${esc(S.paperNotes[i])}" placeholder="One-line takeaway" aria-label="Takeaway from ${esc(PAPERS[i][0])}"><small class="due">By ${fmt(PAPERS[i][2])}</small></li>`).join('')}</ul>` : empty('No papers match.')}</section>` + paperMap();
};

VIEWS.money = () => {
  const m = ui.month, sum = monthMoney(m), rows = S.money.filter(x => x.date.startsWith(m)).sort((a, b) => b.date.localeCompare(a.date)), cats = {};
  rows.filter(x => x.type === 'out').forEach(x => { cats[x.cat] = (cats[x.cat] || 0) + x.amt; });
  const top = Object.entries(cats).sort((a, b) => b[1] - a[1]), max = top.length ? top[0][1] : 1, left = S.budget - sum.out;
  return head('Money', '', `<div class="pager"><button type="button" data-act="month" data-arg="-1" aria-label="Previous month">‹</button><strong>${fmt(m + '-01', { month: 'long', year: 'numeric' })}</strong><button type="button" data-act="month" data-arg="1" aria-label="Next month">›</button></div>`) +
  `<section><dl class="stats"><div><dt>Spent</dt><dd>${inr(sum.out)}</dd></div><div><dt>Received</dt><dd>${inr(sum.in)}</dd></div><div><dt>Budget left</dt><dd>${S.budget ? (left < 0 ? `${inr(-left)} over` : inr(left)) : 'Not set'}</dd></div></dl>${S.budget ? bar(sum.out / S.budget, `${inr(sum.out)} of ${inr(S.budget)} spent`) : ''}
  <form class="inline" data-form="money"><input name="amt" id="new-amt" type="number" min="0.01" step="0.01" required inputmode="decimal" placeholder="Amount (₹)" aria-label="Amount in rupees"><select name="type" aria-label="Type"><option value="out">Spent</option><option value="in">Received</option></select>
  <select name="cat" aria-label="Category">${CATS.map(c => `<option>${c}</option>`).join('')}</select><input name="note" maxlength="200" placeholder="Note" aria-label="Note"><input name="date" type="date" required value="${today()}" aria-label="Date"><button>Add</button></form></section>
  <div class="cols"><section><h2>By category</h2>${top.length ? `<ul class="cats">${top.map(([c, v]) => `<li><span>${esc(c)}</span><i><b data-k="cat-${esc(c)}" style="--v:${(v / max).toFixed(3)}"></b></i><span>${inr(v)}</span></li>`).join('')}</ul>` : empty('Nothing spent this month.')}</section>
  <section><h2>Spent each day <em>last 7 days</em></h2>${dayBars(lastDays(7).map(x => [x, S.money.filter(y => y.type === 'out' && y.date === x).reduce((a, y) => a + y.amt, 0)]), 0, 'Money spent per day for 7 days', inr)}</section></div><div><section><h2>Monthly budget</h2><form class="inline" data-form="budget"><input name="budget" type="number" min="0" required value="${S.budget || ''}" placeholder="Budget (₹)" aria-label="Monthly budget in rupees"><button>Save budget</button></form></section></div>
  ${rows.length ? `<section><h2>Entries</h2><ul>${rows.map(x => `<li class="row"><time>${fmt(x.date)}</time><span class="grow">${esc(x.note || x.cat)}<small>${x.type === 'in' ? 'Received' : esc(x.cat)}</small></span><span class="amt">${x.type === 'in' ? '+' : ''}${inr(x.amt)}</span>${del('delMoney', x.id, x.note || x.cat)}</li>`).join('')}</ul></section>` : ''}`;
};

VIEWS.journal = () => {
  const d = ui.jday, j = S.journal[d] || { mood: 0, text: '' }, past = Object.entries(S.journal).filter(([k, v]) => k !== d && (v.text || v.mood)).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 60);
  const wk = lastDays(7), ds = wk.filter(x => x >= PLAN_START).map(dayScore), papers = Object.values(S.papers).filter(x => x >= wk[0]).length, tasks = S.tasks.filter(t => t.done && t.done >= wk[0]).length, foc = wk.reduce((a, x) => a + (S.focus[x] || 0), 0);
  return head('Journal', '', `<input type="date" id="jday" data-change="jday" max="${today()}" value="${d}" aria-label="Journal date">`) +
  `<section><h2>${fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })}</h2><div class="filters"><div role="group" aria-label="Mood">${[1, 2, 3, 4, 5].map(n => `<button type="button" aria-pressed="${j.mood === n}" data-act="mood" data-arg="${n}">${MOODS[n]}</button>`).join('')}</div></div>
  <textarea id="jtext" data-input="journal" rows="9" maxlength="20000" aria-label="Journal entry" placeholder="What went well? What was hard? What matters tomorrow?">${esc(j.text)}</textarea><p class="note">Saves as you type.</p></section>
  <section><h2>Your last 7 days</h2><p>${Math.round((avg(ds) || 0) * 100)}% of habits, ${tasks} task${tasks === 1 ? '' : 's'} done, ${papers} paper${papers === 1 ? '' : 's'} read, ${foc} minutes of focus.</p></section>
  ${past.length ? `<section><h2>Earlier</h2><ul>${past.map(([k, v]) => `<li class="row"><button type="button" class="link" data-act="jopen" data-arg="${k}">${fmt(k)}</button><span class="grow clip">${esc(v.text)}</span><small>${MOODS[v.mood]}</small></li>`).join('')}</ul></section>` : ''}`;
};

VIEWS.notes = () => {
  const ns = [...S.notes].sort((a, b) => b.at - a.at), n = S.notes.find(x => x.id === ui.note) || ns[0];
  return head('Notes', '', '<button type="button" data-act="newNote">New note</button>') + (n ? `<div class="cols notes"><section><ul>${ns.map(x => `<li class="row ${x.id === n.id ? 'now' : ''}"><button type="button" class="link grow" data-act="openNote" data-arg="${x.id}" id="nl-${x.id}">${esc(x.title || x.text.slice(0, 50) || 'Untitled')}</button>${del('delNote', x.id, x.title || 'note')}</li>`).join('')}</ul></section>
  <section><input class="plain title" id="nt-${n.id}" data-input="noteTitle" data-arg="${n.id}" value="${esc(n.title)}" maxlength="200" placeholder="Title" aria-label="Title"><textarea id="nx-${n.id}" data-input="noteText" data-arg="${n.id}" rows="16" maxlength="20000" aria-label="Note" placeholder="Write here">${esc(n.text)}</textarea></section></div>` : empty('No notes yet.'));
};

const clock = () => { const left = S.timer ? Math.max(0, Math.ceil((S.timer.end - Date.now()) / 1000)) : ui.mins * 60; return `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; };
const dialLeft = () => (S.timer ? Math.min(1, Math.max(0, (S.timer.end - Date.now()) / (S.timer.mins * 6e4))) : 1).toFixed(4);
VIEWS.focus = () => head('Focus', `${S.focus[today()] || 0} minutes today`) + `<section class="timer"><div class="dial ${S.timer ? 'run' : ''}"><svg viewBox="0 0 260 260" aria-hidden="true"><circle cx="130" cy="130" r="120"/><circle class="fill" id="dial" data-k="dial" cx="130" cy="130" r="120" style="--v:${dialLeft()}"/></svg><p id="clock" role="timer">${clock()}</p></div>${S.timer ? '<button type="button" data-act="stop">Stop</button><p class="note">Stopping early does not count the time.</p>' :
  `<div class="filters"><div role="group" aria-label="Length">${[15, 25, 50, 90].map(m => `<button type="button" aria-pressed="${ui.mins === m}" data-act="mins" data-arg="${m}">${m} min</button>`).join('')}</div></div><button type="button" data-act="start">Start</button>`}</section>
  <section><h2>Last 14 days</h2>${dayBars(lastDays(14).map(x => [x, S.focus[x]]), 0, 'Minutes of focus per day for 14 days', v => v + ' minutes')}</section>`;

VIEWS.settings = () => head('Settings') + `<section><h2>Where your data lives</h2><p>Everything you enter is saved only in this browser, on this device. It is not uploaded (the live prices on Markets send only your watchlist to TradingView), so your phone and laptop do not share it, and clearing browser data erases it. Save a backup often.</p>
  <p class="buttons"><button type="button" data-act="export">Save a backup</button><label class="button">Restore a backup<input type="file" id="restore" accept="application/json,.json" class="vh"></label></p><p class="note">${S.backup ? `Last backup: ${fmt(S.backup)}.` : 'No backup saved yet.'} Restoring replaces what is in this browser, and you can undo it.</p></section>
  <section><h2>Appearance</h2><div class="filters"><div role="group" aria-label="Theme">${[['auto', 'Match device'], ['light', 'Light'], ['dark', 'Dark']].map(([k, l]) => `<button type="button" aria-pressed="${S.theme === k}" data-act="theme" data-arg="${k}">${l}</button>`).join('')}</div></div></section>
  <section><h2>Animations</h2><p><label class="switch"><input type="checkbox" data-change="motion" ${S.motion ? 'checked' : ''}> Show animations</label></p></section>
  <section><h2>On your phone</h2><p>Open this page in the phone's browser and choose Add to Home Screen. It then opens like an app and works offline.</p></section>
  <section><h2>Start over</h2><p>Erases everything you have entered in this browser.</p><button type="button" class="danger" data-act="reset">Erase my data</button></section>`;
