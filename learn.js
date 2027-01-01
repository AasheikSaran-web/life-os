'use strict';
// The Learn page: new concepts every day for two years, and short reviews that come back at growing gaps.
const LEARN_START = '2027-01-02';
const LEARN = [], LEARN_WEEKS = [], LEARN_PARTS = [], LEARN_SEQ = [];
// A concept's number is its line in LEARN_TEXT and is what gets saved, so new concepts go at the end of that text.
// LEARN_SEQ is the order you study them in: fundamentals first, research basics last, and four concepts swapped forward.
{
  const parts = [];
  LEARN_TEXT.trim().split('\n').forEach(l => {
    if (l[0] === '#') parts.push({ name: l.slice(2), weeks: [], ids: [] });
    else if (l[0] === '=') parts.at(-1).weeks.push(l.slice(2));
    else { const i = l.indexOf(': '); parts.at(-1).ids.push(LEARN.length); LEARN.push({ t: l.slice(0, i), g: l.slice(i + 2) }); }
  });
  const FIELD = ['research', 'digital design', 'VLSI', 'computer architecture', 'computer memory', 'machine learning', 'AI accelerator hardware', 'compiler', 'hardware security', 'PhD', 'computer science'];
  parts.forEach((p, i) => { p.field = FIELD[i]; });
  [parts.at(-1), ...parts.slice(1, -1), parts[0]].forEach(p => {
    LEARN_PARTS.push({ name: p.name, field: p.field, from: LEARN_SEQ.length, to: LEARN_SEQ.length + p.ids.length });
    LEARN_WEEKS.push(...p.weeks); LEARN_SEQ.push(...p.ids);
  });
  const at = t => LEARN_SEQ.findIndex(i => LEARN[i].t === t);
  [['Big-O notation', 'Branch and bound'], ['Dynamic programming', 'Convex optimisation'], ['Graph search', 'A-star search'], ['Shortest path', 'Local search']]
    .forEach(([a, b]) => { const x = at(a), y = at(b); [LEARN_SEQ[x], LEARN_SEQ[y]] = [LEARN_SEQ[y], LEARN_SEQ[x]]; });
}
const LEARN_POS = []; LEARN_SEQ.forEach((id, k) => { LEARN_POS[id] = k; });
const FAST_DAYS = 168; // two concepts a day for the first 24 weeks, then one
const GAPS = [1, 3, 7, 21, 60, 150]; // days until each review; after the last one a concept is locked in

const learnCount = () => Object.keys(S.learn.done).length;
const learnDays = () => diff(LEARN_START, today()) + 1;
const learnQuota = () => (learnDays() <= FAST_DAYS ? 2 : 1);
const learnDay = () => Math.max(0, Math.min(LEARN.length, learnDays() + Math.min(learnDays(), FAST_DAYS))); // concepts planned by today
const learnStop = () => learnedToday() > 0 && learnCount() >= learnDay();
const learnLeft = () => (learnQuota() > 1 && learnedToday() < learnQuota() ? `${learnedToday() + 1} of ${learnQuota()} today` : '');
const learnNext = () => LEARN_SEQ.find(i => !S.learn.done[i]) ?? -1;
const learnDate = i => { const k = LEARN_POS[i]; return addDays(LEARN_START, k < 2 * FAST_DAYS ? Math.floor(k / 2) : k - FAST_DAYS); };
const learnEnd = () => learnDate(LEARN_SEQ.at(-1));
const partOf = i => LEARN_PARTS.findIndex(p => LEARN_POS[i] < p.to);
const learnedToday = () => Object.values(S.learn.done).filter(d => d === today()).length;
const locked = () => Object.values(S.learn.rev).filter(r => r[0] >= GAPS.length).length;
const dueReviews = () => Object.entries(S.learn.rev).filter(([, [s, d]]) => s < GAPS.length && addDays(d, GAPS[s]) <= today()).sort((a, b) => a[1][1].localeCompare(b[1][1])).map(([i]) => +i);
function learnStreak() { const days = new Set(Object.values(S.learn.done)); let d = today(), n = 0; if (!days.has(d)) d = addDays(d, -1); while (days.has(d)) { n++; d = addDays(d, -1); } return n; }
const learnPace = () => { const n = learnCount(), day = learnDay(), left = Math.max(0, learnQuota() - learnedToday()); return n > day ? `${n - day} ahead` : n + left >= day ? 'On track' : `${day - n} behind`; };
// Two ways to learn each concept: one page to read, and a video search worded for its field.
const readUrl = i => { const l = LEARN_LINKS[i]; if (/^https?:/.test(l)) return l; const [t, f] = l.split('#'); return 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_')) + (f ? '#' + encodeURIComponent(f.replace(/ /g, '_')) : ''); };
const readLabel = i => { const u = readUrl(i); return u.includes('wikipedia.org') ? 'Read on Wikipedia' : /arxiv\.org|doi\.org/.test(u) ? 'Read the paper' : 'Read the guide'; };
const watchUrl = i => `https://www.youtube.com/results?search_query=${encodeURIComponent(`${LEARN[i].t} ${LEARN_PARTS[partOf(i)].field} explained`)}`;
const away = (u, text, label) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer"${label ? ` aria-label="${esc(label)}"` : ''}>${text}</a>`;
const learnLinks = i => `<span class="links2">${away(readUrl(i), readLabel(i))}${away(watchUrl(i), 'Watch videos')}</span>`;

// Knowledge over time: the plan climbs faster at first, and your own line climbs as you learn.
function learnCurve() {
  const W = 720, H = 220, L = 40, R = 14, T = 12, B = 28, end = Math.max(diff(LEARN_START, learnEnd()), diff(LEARN_START, today())), n = learnCount();
  const x = d => L + Math.min(1, Math.max(0, diff(LEARN_START, d) / end)) * (W - L - R), y = v => T + (1 - v / LEARN.length) * (H - T - B);
  const per = {}; Object.values(S.learn.done).forEach(d => { per[d] = (per[d] || 0) + 1; });
  let sum = 0, path = `M${L} ${y(0)}`; Object.keys(per).sort().forEach(d => { path += `L${x(d).toFixed(1)} ${y(sum).toFixed(1)}`; sum += per[d]; path += `L${x(d).toFixed(1)} ${y(sum).toFixed(1)}`; });
  path += `L${x(today()).toFixed(1)} ${y(sum).toFixed(1)}`;
  return `<section><h2>How it compounds</h2><div class="legend"><span><i></i>You</span><span><i class="k2"></i>Plan</span></div><div class="scroll"><svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${n} of ${LEARN.length} concepts learned. The plan for today is ${learnDay()}.">
  ${[0, 200, 400, 600, 800].map(v => `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
  ${['2027-01-02', '2027-07-01', '2028-01-01', '2028-07-01'].map(d => `<text x="${x(d)}" y="${H - 8}">${fmt(d, { month: 'short', year: 'numeric' })}</text>`).join('')}
  <path class="target" d="M${L} ${y(0)}L${x(addDays(LEARN_START, FAST_DAYS))} ${y(2 * FAST_DAYS)}L${x(learnEnd())} ${y(LEARN.length)}"/><path class="area" d="${path}V${y(0)}H${L}Z"/><path class="line" pathLength="1" d="${path}"/><circle class="dot" cx="${x(today())}" cy="${y(sum)}" r="5" data-tip="${n} concepts by ${fmt(today())}"/></svg></div>
  <p class="note">Each concept comes back after 1, 3, 7, 21, 60 and 150 days. Remember it six times and it is locked in.</p></section>`;
}

const learnBox = i => { const c = LEARN[i];
  return `<div class="concept"><p class="where">${LEARN_PARTS[partOf(i)].name}: ${esc(LEARN_WEEKS[Math.floor(LEARN_POS[i] / 7)])}</p><h3>${esc(c.t)}</h3><p>${esc(c.g[0].toUpperCase() + c.g.slice(1))}.</p>${learnLinks(i)}
  <textarea id="ln-${i}" data-input="learnNote" data-arg="${i}" rows="3" maxlength="2000" placeholder="Explain it in your own words" aria-label="Your explanation of ${esc(c.t)}">${esc(S.learn.notes[i])}</textarea>
  <div class="buttons"><button type="button" id="learned" data-act="learn" data-arg="${i}">I learned it</button></div></div>`; };
function learnToday() {
  const i = learnNext();
  if (i < 0) return `<section><h2>All ${LEARN.length} concepts learned</h2><p>Keep the reviews going until everything is locked in.</p></section>`;
  const stop = !ui.more && learnStop();
  return `<section class="today-learn"><h2>${stop ? 'Done for today' : 'Today\'s concept'} <em>${!stop && learnLeft() || `${learnCount() + (stop ? 0 : 1)} of ${LEARN.length}`}</em></h2>${stop ? `<p>Next up: <strong>${esc(LEARN[i].t)}</strong></p><p><button type="button" class="link" data-act="learnMore" id="learn-more">Learn it now</button></p>` : learnBox(i)}</section>`;
}
function learnReview() {
  const due = dueReviews(), i = due[0];
  if (i == null) return `<section><h2>Reviews <em>none due</em></h2>${empty(learnCount() ? 'Concepts you learned come back here tomorrow or later.' : 'Learn your first concept and it comes back here tomorrow.')}</section>`;
  const c = LEARN[i], open = ui.peek === i, note = S.learn.notes[i];
  return `<section><h2>Reviews <em>${due.length} due</em></h2><div class="concept review"><h3>${esc(c.t)}</h3>${open ? `<p>${esc(c.g[0].toUpperCase() + c.g.slice(1))}.</p>${note ? `<blockquote>${esc(note)}</blockquote>` : ''}${learnLinks(i)}
  <div class="buttons"><button type="button" id="rev-yes" data-act="review" data-arg="${i} 1">I remembered</button><button type="button" id="rev-no" class="quiet" data-act="review" data-arg="${i} 0">I forgot</button></div>` : `<p>Say it out loud first, then check.</p><button type="button" id="rev-show" data-act="peek" data-arg="${i}">Show answer</button>`}</div></section>`;
}
const learnRow = i => { const c = LEARN[i], on = !!S.learn.done[i], r = S.learn.rev[i];
  return `<li class="row ${on ? 'done' : ''}">${check('lc-' + i, on, 'learn', i, c.t)}<span class="grow">${esc(c.t)}<small>${esc(c.g)}</small></span><span class="links2">${away(readUrl(i), 'Read', `${readLabel(i)}: ${c.t}`)}${away(watchUrl(i), 'Watch', `Watch videos: ${c.t}`)}</span><small class="when">${on ? (r && r[0] >= GAPS.length ? 'Locked in' : 'Learned ' + fmt(S.learn.done[i])) : longDate(learnDate(i))}</small></li>`; };

VIEWS.learn = () => {
  const n = learnCount(), next = learnNext(), part = ui.part ?? partOf(next < 0 ? LEARN_SEQ.at(-1) : next), P = LEARN_PARTS[part];
  const got = p => { let k = 0; for (let i = p.from; i < p.to; i++) if (S.learn.done[LEARN_SEQ[i]]) k++; return k; };
  return head('Learn', `${learnQuota() > 1 ? `Two concepts a day until ${longDate(addDays(LEARN_START, FAST_DAYS - 1))}, then one` : 'One concept'} a day until ${longDate(learnEnd())}. ${learnPace()}.`) + bar(n / LEARN.length, `${n} of ${LEARN.length} concepts learned`) +
  `<div class="cols">${learnToday()}<div>${learnReview()}<section><dl class="stats"><div><dt>Learned</dt><dd>${n}</dd><dd>of ${LEARN.length}</dd></div><div><dt>Streak</dt><dd>${learnStreak()}</dd><dd>${learnStreak() === 1 ? 'day' : 'days'}</dd></div><div><dt>Locked in</dt><dd>${locked()}</dd><dd>after 6 reviews</dd></div></dl></section></div></div>` +
  learnCurve() + `<section><h2>Every concept <em>one square each</em></h2><div class="scroll"><div class="heat squares" role="img" aria-label="${n} of ${LEARN.length} concepts learned">${LEARN_WEEKS.map((w, k) => `<div style="--i:${k}">${[...Array(7)].map((_, d) => { const i = LEARN_SEQ[k * 7 + d], r = S.learn.rev[i]; return `<i class="${S.learn.done[i] ? (r && r[0] >= 3 ? 'deep' : 'on') : i === next ? 'next' : ''}" data-tip="${esc(LEARN[i].t)}"></i>`; }).join('')}</div>`).join('')}</div></div><p class="note">Each column is one topic. A square fills when you learn it, and gets darker after three good reviews.</p></section>
  <section><h2>The plan</h2><div class="filters"><div role="group" aria-label="Part of the plan">${LEARN_PARTS.map((p, i) => `<button type="button" id="part-${i}" aria-pressed="${i === part}" data-act="part" data-arg="${i}">${p.name} ${got(p)}/${p.to - p.from}</button>`).join('')}</div></div>
  ${LEARN_WEEKS.map((w, k) => (k * 7 >= P.from && k * 7 < P.to ? `<h3>${esc(w)}<em>from ${longDate(learnDate(LEARN_SEQ[k * 7]))}</em></h3><ul>${[...Array(7)].map((_, d) => learnRow(LEARN_SEQ[k * 7 + d])).join('')}</ul>` : '')).join('')}</section>`;
};
// The short version on the Today page.
const learnCard = () => { const i = learnNext(), due = dueReviews().length, t = learnStop();
  return `<section class="c-learn"><h2>Learn <em>${t ? 'done for today' : learnLeft() || 'one concept'}</em></h2>${i < 0 ? '' : `<p>${t ? 'Next: ' : ''}<strong>${esc(LEARN[i].t)}</strong><br><small>${esc(LEARN[i].g)}</small></p>${learnLinks(i)}`}<p class="note"><a href="#learn">${t ? 'Open Learn' : 'Learn it'}</a>${due ? `, ${due} review${due > 1 ? 's' : ''} due` : ''}</p></section>`; };
