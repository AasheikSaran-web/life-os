'use strict';
// The PhD page. Entry rules were read from the official pages on 2 January 2027.
// 'expect' marks a date copied from the current admission cycle; the 2029 dates are not published yet.
const PHD_START = '2029-09-20';
const PHD_LANES = [['prep', 'Get ready'], ['st', 'Stanford'], ['eth', 'ETH Zurich']];
const PHD_STAGES = ['Not asked', 'Asked', 'Said yes', 'Letter sent'];
const PHD_STEPS = [
  ['p1', 'prep', '2027-01-31', 'Check if you have, or need, a master\'s degree', 'ETH asks for one. Stanford does not.'],
  ['p2', 'prep', '2027-02-07', 'Take a small design from Verilog to chip layout', 'Put it on GitHub with a short write-up.'],
  ['p3', 'prep', '2027-03-21', 'Build a small AI accelerator block', 'Check its results against a Python version.'],
  ['p4', 'prep', '2027-05-15', 'Write 5 deep reviews of Raina group papers', 'Problem, idea, results, weak points, what you would try next.'],
  ['p5', 'prep', '2027-08-31', 'Start a research project with a mentor', 'This is also where your strongest letter can come from.'],
  ['p6', 'prep', '2027-12-31', 'Pick 3 people who can write your letters', 'Stanford strongly prefers academic referees.'],
  ['p7', 'prep', '2028-06-30', 'Submit a paper or release a solid open-source result', ''],
  ['p8', 'prep', '2028-08-15', 'Finish your CV and project page', ''],
  ['s1', 'st', '2028-08-31', 'Take TOEFL iBT or IELTS Academic, if you need it', 'Minimum 90 or 7. Scores count for two years, so do not take it too early.'],
  ['s2', 'st', '2028-09-15', 'Application opens', '', 1],
  ['s3', 'st', '2028-09-20', 'Ask your 3 referees for letters', 'Letters are due on the same day as the application.'],
  ['s4', 'st', '2028-10-06', 'Knight-Hennessy scholarship deadline (optional)', 'A separate application with full funding.', 1],
  ['s5', 'st', '2028-10-31', 'Finish your statement of purpose', 'Two pages at most. Say which research and faculty interest you.'],
  ['s6', 'st', '2028-12-01', 'Submit the Stanford application', '', 1],
  ['s7', 'st', '2029-02-28', 'Stanford decision arrives', '', 1],
  ['s8', 'st', '2029-04-15', 'Reply to a Stanford offer', '', 1],
  ['e1', 'eth', '2027-09-30', 'Write 5 deep reviews of papers from ETH groups', 'SAFARI asks applicants to do this and links its review guide.'],
  ['e2', 'eth', '2027-12-31', 'Choose 2 or 3 ETH professors', 'Onur Mutlu for computer architecture, Luca Benini for chips and digital circuits.'],
  ['e3', 'eth', '2028-10-01', 'Apply to each professor directly', 'For Mutlu, use the SAFARI application site.'],
  ['e4', 'eth', '2029-01-31', 'Follow up and interview', ''],
  ['e5', 'eth', '2029-05-31', 'Get a supervisor\'s written yes, then register', 'ETH starts admission only after a professor agrees to supervise you.']
].map(([id, lane, due, text, note, expect]) => ({ id, lane, due, text, note, expect: !!expect }));

const phdSteps = () => [...PHD_STEPS, ...S.phd.own].sort((a, b) => a.due.localeCompare(b.due));
const phdNext = () => phdSteps().filter(s => !S.phd.done[s.id]);
const longDate = d => fmt(d, { day: 'numeric', month: 'short', year: 'numeric' });
const phdRow = (s, where) => { const on = !!S.phd.done[s.id], late = !on && s.due < today();
  return `<li class="row ${on ? 'done' : ''}">${check(`ph-${where}-${s.id}`, on, 'phd', s.id, s.text)}<span class="grow">${esc(s.text)}${s.note ? `<small>${esc(s.note)}</small>` : ''}</span>
  <small class="when ${late ? 'late' : ''}">${s.expect ? 'Expected ' : late ? 'Late, ' : ''}${longDate(s.due)}</small>${s.own ? del('delPhd', s.id, s.text) : ''}</li>`; };

// The road from January 2027 to the start of term, with one lane for each part.
function phdRoad() {
  const A = '2027-01-01', Z = '2029-10-31', W = 980, L = 96, R = 24, x = d => L + Math.min(1, Math.max(0, diff(A, d) / diff(A, Z))) * (W - L - R), y = i => 62 + i * 54;
  const years = ['2027-01-01', '2028-01-01', '2029-01-01'], now = x(today()), all = phdSteps(), done = all.filter(s => S.phd.done[s.id]).length;
  return `<section><h2>Your road to 2029</h2><div class="scroll"><svg class="chart road" viewBox="0 0 ${W} 222" role="img" aria-label="Timeline from 2027 to 2029. ${done} of ${all.length} steps done. Every step is listed below.">
  ${years.map(d => `<line class="grid" x1="${x(d)}" x2="${x(d)}" y1="30" y2="206"/><text x="${x(d) + 6}" y="24">${d.slice(0, 4)}</text>`).join('')}
  ${PHD_LANES.map(([k, l], i) => `<g class="lane-${k}"><text class="strong" x="0" y="${y(i) + 4}">${l}</text><path class="lane" pathLength="1" d="M${L} ${y(i)}H${W - R}"/>${now > L ? `<path class="gone" d="M${L} ${y(i)}H${now}"/>` : ''}
  ${all.filter(s => s.lane === k).map((s, j) => `<circle class="stop ${S.phd.done[s.id] ? 'on' : ''}" style="--i:${j + i * 3}" cx="${x(s.due)}" cy="${y(i)}" r="8" data-tip="${esc(`${longDate(s.due)}${s.expect ? ' (expected)' : ''}: ${s.text}${S.phd.done[s.id] ? ' (done)' : ''}`)}"/>`).join('')}</g>`).join('')}
  <line class="here" x1="${now}" x2="${now}" y1="38" y2="200"/><text class="strong" x="${now}" y="216" text-anchor="${now < 120 ? 'start' : now > W - 60 ? 'end' : 'middle'}">Today</text>
  <g class="flag"><path d="M${x(PHD_START)} 200V40h26l-7 8 7 8h-26"/></g></svg></div>
  <div class="legend road-key"><span><i></i>To do</span><span><i class="on"></i>Done</span><span>The flag marks the start of term in September 2029.</span></div></section>`;
}

const PHD_FACTS = [
  ['How you get in', 'A committee picks. Professors do not decide alone, and emailing them first is optional.', 'A professor picks you. You apply to them directly.'],
  ['Degree needed', 'Bachelor\'s. A master\'s is not required.', 'Master\'s. Strong bachelor\'s students can try the direct doctorate, which needs a supervisor first.'],
  ['Deadline', 'Once a year, 1 December. So apply by about 1 December 2028.', 'The department page gives no fixed date. Positions open at different times.'],
  ['You send', 'Transcripts, a 2-page statement, 3 letters, and TOEFL or IELTS if needed. No GRE.', 'What each professor asks for. SAFARI has its own form.'],
  ['Money', 'Full support while you make good progress.', 'Usually a paid job in a research lab.'],
  ['Length', '5 to 7 years.', 'About 4 years after the master\'s.']
];
const out = (href, text) => `<a class="button" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;

VIEWS.phd = () => {
  const P = S.phd, all = phdSteps(), n = all.filter(s => P.done[s.id]).length, next = phdNext(), toApply = diff(today(), '2028-12-01'), toStart = diff(today(), PHD_START);
  const count = k => { const l = all.filter(s => s.lane === k); return [l.filter(s => P.done[s.id]).length, l.length]; };
  const left = (d, label, sub) => `<div><dt>${label}</dt><dd>${d > 0 ? d.toLocaleString('en-IN') + (d === 1 ? ' day' : ' days') : d === 0 ? 'Today' : 'Passed'}</dd><dd>${sub}</dd></div>`;
  return head('PhD', `Stanford with Priyanka Raina, or ETH Zurich. Starting in 2029.`) + bar(n / all.length, `${n} of ${all.length} PhD steps done`) +
  `<section><dl class="stats">${left(toApply, 'To the Stanford deadline', 'Expected 1 Dec 2028')}${left(toStart, 'To the start of term', 'Around September 2029')}<div><dt>Steps done</dt><dd>${n} of ${all.length}</dd><dd>${PHD_LANES.map(([k, l]) => `${l} ${count(k).join('/')}`).join(', ')}</dd></div><div><dt>Letters</dt><dd>${P.letters.filter(l => l.stage >= 2).length} of 3</dd><dd>said yes</dd></div></dl></section>` + phdRoad() +
  `<div class="cols"><section><h2>Do next</h2>${next.length ? `<ul>${next.slice(0, 4).map(s => phdRow(s, 'n')).join('')}</ul>` : empty('Every step is done.')}</section>
  <section><h2>Recommendation letters</h2><ul class="letters">${P.letters.map((l, i) => `<li><input id="lt-${i}" data-change="letterName" data-arg="${i}" value="${esc(l.name)}" maxlength="80" placeholder="Person ${i + 1}" aria-label="Referee ${i + 1}" autocomplete="off"><select id="ls-${i}" data-change="letterStage" data-arg="${i}" aria-label="Status of letter ${i + 1}">${PHD_STAGES.map((t, j) => `<option value="${j}" ${j === l.stage ? 'selected' : ''}>${t}</option>`).join('')}</select><div class="steps4" aria-hidden="true">${[1, 2, 3].map(j => `<i class="${l.stage >= j ? 'on' : ''}"></i>`).join('')}</div></li>`).join('')}</ul></section></div>
  <section><h2>Stanford and ETH side by side</h2><div class="versus"><div class="vs-head"><span></span><strong class="lane-st">Stanford</strong><strong class="lane-eth">ETH Zurich</strong></div>${PHD_FACTS.map(([k, a, b]) => `<div><strong>${k}</strong><p data-who="Stanford">${a}</p><p data-who="ETH Zurich">${b}</p></div>`).join('')}</div>
  <p class="note">Checked on the official pages on 2 January 2027. Stanford dates come from its 2027 intake, so check again in September 2028.</p>
  <div class="buttons links">${out('https://ee.stanford.edu/admissions/phd', 'Stanford EE PhD')}${out('https://stanfordaccelerate.github.io/', 'Raina group')}${out('https://ee.ethz.ch/doctoral-studies.html', 'ETH doctorate')}${out('https://safari.ethz.ch/apply/', 'SAFARI (Mutlu)')}${out('https://iis.ee.ethz.ch/', 'ETH chip lab (Benini)')}</div></section>
  <section><h2>All steps</h2>${PHD_LANES.map(([k, l]) => `<h3 class="lane-${k}"><i></i>${l}<em>${count(k).join(' of ')}</em></h3><ul>${all.filter(s => s.lane === k).map(s => phdRow(s, 'a')).join('')}</ul>`).join('')}
  <form class="inline" data-form="phd"><input name="text" id="new-phd" required maxlength="200" placeholder="Add your own step" aria-label="Your own step" autocomplete="off"><select name="lane" aria-label="Part">${PHD_LANES.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select><input type="date" name="due" required min="2026-01-01" max="2035-12-31" aria-label="Due date"><button>Add</button></form></section>
  <section><h2>Notes</h2><div class="cols">${[['st', 'Stanford'], ['eth', 'ETH Zurich']].map(([k, l]) => field(l, `<textarea id="phn-${k}" data-input="phdNote" data-arg="${k}" rows="5" maxlength="20000" placeholder="Ideas, people, questions">${esc(P.notes[k])}</textarea>`)).join('')}</div></section>`;
};
