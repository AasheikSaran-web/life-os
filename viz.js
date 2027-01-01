'use strict';
// Motion and the picture-style visuals: water glass, week radar, bookshelf and paper map.
const WATER = 4000; // ml a day, matching the 4 L habit
const motionOn = () => S.motion && !matchMedia('(prefers-reduced-motion: reduce)').matches;
// Keeps looping scenery in step when the page is redrawn.
const phase = (secs, shift = 0) => `animation-duration:${secs}s;animation-delay:-${((Date.now() / 1000 + shift) % secs).toFixed(2)}s`;

// Anything drawn with data-k and --v (0 to 1) glides from its old value to its new one.
const readValues = () => Object.fromEntries([...document.querySelectorAll('#main [data-k]')].map(e => [e.dataset.k, e.style.getPropertyValue('--v')]));
function glide(before, entering) {
  if (!motionOn()) return;
  const moving = [...document.querySelectorAll('#main [data-k]')].map(e => [e, e.style.getPropertyValue('--v'), entering ? '0' : before[e.dataset.k]]).filter(([, now, old]) => old != null && old !== now);
  moving.forEach(([e, , old]) => { e.style.transition = 'none'; e.style.setProperty('--v', old); });
  if (moving.length) void document.body.offsetWidth;
  moving.forEach(([e, now]) => { e.style.transition = ''; e.style.setProperty('--v', now); });
}

// Numbers count up when a page opens, and slide in when they change.
const NUMS = '.ring strong, .stats dt + dd, h2 em, .head p, h3 em';
const readTexts = () => [...document.querySelectorAll('#main ' + NUMS.split(', ').join(', #main '))].map(e => e.textContent);
function countUp(before, entering) {
  if (!motionOn()) return;
  const els = [...document.querySelectorAll('#main ' + NUMS.split(', ').join(', #main '))];
  if (!entering) { if (els.length === before.length) els.forEach((e, i) => { if (e.textContent !== before[i]) e.classList.add('bump'); }); return; }
  els.filter(e => !e.childElementCount && !e.closest('.head, h2, h3')).forEach(e => {
    const text = e.textContent, m = text.match(/\d[\d,]*(\.\d+)?/); if (!m) return;
    const to = +m[0].replace(/,/g, ''), digits = (m[1] || '.').length - 1, t0 = performance.now(); if (!to) return;
    const step = t => {
      if (!e.isConnected) return;
      const f = Math.min(1, Math.max(0, (t - t0) / 800)), n = to * (1 - (1 - f) ** 4);
      e.textContent = f < 1 ? text.replace(m[0], n.toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits })) : text;
      if (f < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
// Sections wait below the fold and start their entrance when they scroll into view.
const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); reveal.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });

const COLORS = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#6a4ce2'];
function particles(x, y, n, spread, secs) {
  if (!motionOn()) return;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('i'), a = Math.random() * 2 * Math.PI, r = spread * (.4 + Math.random() * .6);
    p.className = 'bit'; p.style.cssText = `left:${x}px;top:${y}px;background:${COLORS[i % COLORS.length]}`;
    document.body.append(p);
    p.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r - spread * .3}px) rotate(${Math.random() * 540}deg)`, opacity: 1, offset: .55, easing: 'ease-in' },
      { transform: `translate(${Math.cos(a) * r * 1.15}px,${Math.sin(a) * r + spread * .6}px) rotate(${Math.random() * 900}deg) scale(.5)`, opacity: 0 }],
    { duration: secs * 1000 * (.8 + Math.random() * .4), easing: 'cubic-bezier(.15,.8,.4,1)' }).onfinish = () => p.remove();
  }
}
function celebrate(msg) { toast(msg); [.2, .5, .8].forEach((f, i) => setTimeout(() => particles(innerWidth * f, innerHeight * .38, 34, Math.min(260, innerWidth * .4), 1.5), i * 160)); }

// A train runs along the street under the skyline.
const train = () => `<i class="train" aria-hidden="true" style="${phase(24)}"></i>`;

function waterCard() {
  const ml = S.water[today()] || 0, f = Math.min(1, ml / WATER);
  return `<section class="c-water water"><h2>Water <em>${(ml / 1000).toLocaleString('en-IN')} of ${WATER / 1000} L</em></h2><div class="pour"><div class="glass" role="img" aria-label="${Math.round(f * 100)}% of today's water"><div class="level" data-k="water" style="--v:${f}"><i class="wave" style="${phase(5)}"></i><i class="wave back" style="${phase(8)}"></i></div><b>${Math.round(f * 100)}%</b></div>
  <div class="buttons"><button type="button" id="w250" data-act="water" data-arg="250">+ 250 ml</button><button type="button" id="w500" data-act="water" data-arg="500">+ 500 ml</button><button type="button" id="wback" class="quiet" data-act="water" data-arg="-250" ${ml ? '' : 'disabled'}>Take back 250 ml</button></div></div></section>`;
}

// How full each part of life has been over the last 7 days, as a share of its goal.
function balance() {
  const days = lastDays(7).filter(d => d >= PLAN_START), part = f => Math.min(1, (avg(days.map(f)) || 0)), from = days[0] || today();
  const week = PAPERS.length / BOOKS.length * days.length / 7;
  return [['Habits', part(dayScore)], ['Steps', part(d => ((S.health[d] || {}).steps || 0) / S.stepsGoal)], ['Sleep', part(d => ((S.health[d] || {}).sleep || 0) / 8)],
    ['Water', part(d => (S.water[d] || 0) / WATER)], ['Papers', Math.min(1, Object.values(S.papers).filter(d => d >= from).length / week)], ['Focus', part(d => (S.focus[d] || 0) / 25)]];
}
function radar() {
  const data = balance(), n = data.length, C = 150, R = 92, at = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [C + 30 + Math.cos(a) * r, C + Math.sin(a) * r - 8]; };
  const poly = r => data.map((_, i) => at(i, typeof r === 'function' ? r(i) : r).map(v => v.toFixed(1)).join(',')).join(' ');
  return `<section class="c-today"><h2>Your last 7 days</h2><svg class="radar" viewBox="0 0 360 290" role="img" aria-label="${esc(data.map(([l, v]) => `${l} ${Math.round(v * 100)}%`).join(', '))}">
  ${[.25, .5, .75, 1].map(f => `<polygon class="web" points="${poly(R * f)}"/>`).join('')}${data.map((_, i) => { const [x, y] = at(i, R); return `<line class="web" x1="${C + 30}" y1="${C - 8}" x2="${x}" y2="${y}"/>`; }).join('')}
  <polygon class="shape" points="${poly(i => Math.max(3, data[i][1] * R))}"/>
  ${data.map(([l, v], i) => { const [x, y] = at(i, Math.max(3, v * R)), [tx, ty] = at(i, R + 24), t = Math.abs(tx - C - 30) < 5 ? 'middle' : tx > C + 30 ? 'start' : 'end', lx = t === 'start' ? tx - 10 : t === 'end' ? tx + 10 : tx;
    return `<circle class="dot" cx="${x}" cy="${y}" r="4.5"/><text x="${lx}" y="${ty}" text-anchor="${t}"><tspan class="strong">${l}</tspan><tspan x="${lx}" dy="15">${Math.round(v * 100)}%</tspan></text>`; }).join('')}</svg>
  <p class="note">The outer edge is your goal: every habit done, ${S.stepsGoal.toLocaleString('en-IN')} steps, 8 hours of sleep, ${WATER / 1000} L of water, about 4 papers a week and 25 minutes of focus a day.</p></section>`;
}

const SPINES = ['#1f5fae', '#8a3f12', '#0b6b57', '#6b48c0', '#a32f5e', '#3f5566', '#7a5600'];
const shelf = () => `<div class="shelf" aria-hidden="true">${BOOKS.map((_, i) => { const w = i + 1, b = book(w), on = !!S.books[w];
  return `<button type="button" tabindex="-1" class="spine ${on ? 'on' : ''} ${w === weekNo(today()) ? 'now' : ''}" style="--i:${i};--h:${118 + (w * 29) % 38}px;--ink-spine:${SPINES[i % SPINES.length]}" data-act="findBook" data-arg="${w}" data-tip="${esc(`Week ${w}: ${b[0]}${on ? ' (read)' : ''}`)}"><span>${esc(b[0])}</span></button>`; }).join('')}</div>`;

const paperMap = () => `<section><h2>All 200 papers</h2><div class="map" role="img" aria-label="${Object.keys(S.papers).length} of 200 papers read">${PAPERS.map((p, i) => `<i class="${p[1]} ${S.papers[i] ? 'on' : ''}" style="--i:${i}" data-tip="${esc(p[0] + (S.papers[i] ? ' (read)' : ''))}"></i>`).join('')}</div>
  <div class="legend map-key"><span><i class="ML on"></i>Machine learning</span><span><i class="AI on"></i>AI accelerators</span><span>Filled means read</span></div></section>`;

// Share of days each habit was done over the last 30 days.
const habitBars = () => { const days = lastDays(30); return S.habits.length ? `<section><h2>Strongest habits <em>last 30 days</em></h2><ul class="cats">${S.habits.map(h => { const ds = days.filter(d => d >= h.from); return [h, ds.length ? ds.filter(d => ticked(d, h)).length / ds.length : 0]; }).sort((a, b) => b[1] - a[1]).map(([h, f]) => `<li><span>${esc(h.name)}</span><i><b data-k="hb-${h.id}" style="--v:${f.toFixed(3)}"></b></i><span>${Math.round(f * 100)}%</span></li>`).join('')}</ul></section>` : ''; };
