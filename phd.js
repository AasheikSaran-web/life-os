'use strict';
// The PhD page. Entry rules were read from the official pages on 2 January 2027.
// 'expect' marks a date copied from the current admission cycle; the 2029 dates are not published yet.
const PHD_START = '2029-09-20';
const PHD_LANES = [['work', 'My work'], ['prep', 'Get ready'], ['st', 'Raina, Stanford'], ['eth', 'Mutlu, ETH'], ['mit', 'Sze, MIT']];
// The three professors. 'papers' are positions in PAPERS that each one co-wrote.
const PHD_PROFS = [
  { lane: 'st', name: 'Priyanka Raina', place: 'Stanford, Electrical Engineering', work: 'Chips built for one kind of job, and tools that design the hardware and its software together.', way: 'Apply to the department and name Raina in your statement. A committee decides.', papers: [49, 145, 151, 157], links: [['https://priyanka-raina.github.io/', 'Website'], ['https://stanfordaccelerate.github.io/', 'Group'], ['https://ee.stanford.edu/admissions/phd', 'Apply']] },
  { lane: 'eth', name: 'Onur Mutlu', place: 'ETH Zurich, SAFARI group', work: 'Computer architecture and memory, including computing inside the memory itself.', way: 'Apply to Mutlu directly on the SAFARI site. The professor decides.', papers: [105], more: ['https://arxiv.org/abs/2012.03112', 'A Modern Primer on Processing in Memory'], links: [['https://onurmutlu.org/', 'Website'], ['https://safari.ethz.ch/', 'Group'], ['https://safari.ethz.ch/apply/', 'Apply']] },
  { lane: 'mit', name: 'Vivienne Sze', place: 'MIT, Electrical Engineering and Computer Science', work: 'Low-energy chips for AI, vision and video, designing the algorithm and the circuit together.', way: 'Apply to the department and name Sze in your research essay. A committee decides.', papers: [7, 23, 47, 149, 171], links: [['https://www.eecs.mit.edu/people/vivienne-sze/', 'Website'], ['https://eems.mit.edu/', 'Group'], ['https://www.eecs.mit.edu/academics/graduate-programs/admission-process/', 'Apply']] }
];
const PHD_STAGES = ['Not asked', 'Asked', 'Said yes', 'Letter sent'];
// label replaces the exact date where only a month or a year is set; 'past' marks work finished before this plan.
const PHD_WORK = [
  ['w1', '2026-12-31', 'Aquatic Mobility Device patent', '', 'Done', true],
  ['w2', '2027-01-04', 'VLSID tapeout: Hardware Sandbox', ''],
  ['w3', '2027-01-13', 'NeerNishak proposal', ''],
  ['w4', '2027-01-18', 'AES product emulator, Jane Street', ''],
  ['w5', '2027-02-28', 'Publish Hardware Sandbox at CPU4agents', '', 'Feb 2027'],
  ['w6', '2027-03-30', 'Apply to Google Summer of Code', 'Applications run 15 to 30 March. Coding starts 24 May.'],
  ['w7', '2027-06-30', 'Code on chip', '', 'June 2027'],
  ['w8', '2027-12-31', 'FeRAM paper with Abhinav Gupta', '', 'By end of Dec 2027'],
  ['w9', '2027-12-31', 'ZMIE and new AI architecture paper with Viveka sir', '', 'Within 2027'],
  ['w10', '2028-12-31', 'NeerNishak patent', 'File it before you share how it works.', 'Within 2028'],
  ['w11', '2028-12-31', 'NeerNishak startup', '', 'Within 2028'],
  ['w12', '2028-12-31', 'Compiler project', '', 'Within 2028']
].map(([id, due, text, note, label, past]) => ({ id, lane: 'work', due, text, note, label, past }));
const PHD_STEPS = [
  ['p1', 'prep', '2027-01-31', 'Check if you have, or need, a master\'s degree', 'ETH asks for one. Stanford and MIT do not.'],
  ['p3', 'prep', '2027-03-21', 'Build a small AI accelerator block', 'Check its results against a Python version.'],
  ['p4', 'prep', '2027-05-15', 'Write 5 deep reviews of Raina group papers', 'Problem, idea, results, weak points, what you would try next.'],
  ['p6', 'prep', '2027-12-31', 'Pick 3 people who can write your letters', 'Stanford strongly prefers academic referees. MIT suggests at least one from a professor.'],
  ['p8', 'prep', '2028-08-15', 'Finish your CV and project page', ''],
  ['s1', 'prep', '2028-08-31', 'Take TOEFL iBT or IELTS Academic, if you need it', 'TOEFL 100 or IELTS 7 meets both the Stanford and MIT minimum. Stanford counts scores for two years, so not too early.'],
  ['s3', 'prep', '2028-09-20', 'Ask your 3 referees for letters', 'Stanford and MIT each want 3, and both start reading after 1 December.'],
  ['s2', 'st', '2028-09-15', 'Application opens', '', 1],
  ['s4', 'st', '2028-10-06', 'Knight-Hennessy scholarship deadline (optional)', 'A separate application with full funding.', 1],
  ['s5', 'st', '2028-10-31', 'Finish your statement of purpose', 'Two pages at most. Say which research and faculty interest you.'],
  ['s6', 'st', '2028-12-01', 'Submit the Stanford application', '', 1],
  ['s7', 'st', '2029-02-28', 'Stanford decision arrives', '', 1],
  ['s8', 'st', '2029-04-15', 'Reply to a Stanford offer', '', 1],
  ['e1', 'eth', '2027-09-30', 'Write 5 deep reviews of Mutlu group papers', 'SAFARI strongly recommends this before applying, and links its review guide.'],
  ['e6', 'eth', '2028-03-31', 'Work through Mutlu\'s free online lectures', 'SAFARI suggests them before you apply.'],
  ['e3', 'eth', '2028-10-01', 'Apply to Mutlu on the SAFARI site', 'Send every document it asks for.'],
  ['e4', 'eth', '2029-01-31', 'Follow up and interview', ''],
  ['e5', 'eth', '2029-05-31', 'Get a supervisor\'s written yes, then register', 'ETH starts admission only after a professor agrees to supervise you.'],
  ['m1', 'mit', '2027-11-30', 'Write 5 deep reviews of Sze group papers', 'Start with the survey and Eyeriss, both on your paper list.'],
  ['m2', 'mit', '2028-09-15', 'Application opens', '', 1],
  ['m3', 'mit', '2028-10-31', 'Write the two MIT essays', 'One on your research and goals, one on your academic journey.'],
  ['m4', 'mit', '2028-12-01', 'Submit the MIT application', 'The fee is US$90 this year.', 1]
].map(([id, lane, due, text, note, expect]) => ({ id, lane, due, text, note, expect: !!expect }));

const phdDone = s => !!(s.past || S.phd.done[s.id]);
const phdWhen = s => s.label || (s.expect ? 'Expected ' : '') + longDate(s.due);
const phdSteps = () => [...PHD_WORK, ...PHD_STEPS, ...S.phd.own].sort((a, b) => a.due.localeCompare(b.due));
const phdNext = () => phdSteps().filter(s => !phdDone(s));
const longDate = d => fmt(d, { day: 'numeric', month: 'short', year: 'numeric' });
const phdRow = (s, where) => { const on = phdDone(s), late = !on && s.due < today();
  return `<li class="row ${on ? 'done' : ''}">${check(`ph-${where}-${s.id}`, on, 'phd', s.id, s.text).replace('data-act', s.past ? 'disabled data-act' : 'data-act')}<span class="grow">${esc(s.text)}${s.note ? `<small>${esc(s.note)}</small>` : ''}</span>
  <small class="when ${late ? 'late' : ''}">${late ? 'Late, ' : ''}${phdWhen(s)}</small>${s.own ? del('delPhd', s.id, s.text) : ''}</li>`; };

// The road from January 2027 to the start of term, with one lane for each part.
function phdRoad() {
  const A = '2027-01-01', Z = '2029-10-31', W = 980, L = 122, R = 24, x = d => L + Math.min(1, Math.max(0, diff(A, d) / diff(A, Z))) * (W - L - R), y = i => 62 + i * 54;
  const years = ['2027-01-01', '2028-01-01', '2029-01-01'], now = x(today()), all = phdSteps(), done = all.filter(s => phdDone(s)).length;
  return `<section><h2>Your road to 2029</h2><div class="scroll"><svg class="chart road" viewBox="0 0 ${W} 330" role="img" aria-label="Timeline from 2027 to 2029. ${done} of ${all.length} steps done. Every step is listed below.">
  ${years.map(d => `<line class="grid" x1="${x(d)}" x2="${x(d)}" y1="30" y2="314"/><text x="${x(d) + 6}" y="24">${d.slice(0, 4)}</text>`).join('')}
  ${PHD_LANES.map(([k, l], i) => `<g class="lane-${k}"><text class="strong" x="0" y="${y(i) + 4}">${l}</text><path class="lane" pathLength="1" d="M${L} ${y(i)}H${W - R}"/>${now > L ? `<path class="gone" d="M${L} ${y(i)}H${now}"/>` : ''}
  ${all.filter(s => s.lane === k).map((s, j, l) => `<circle class="stop ${phdDone(s) ? 'on' : ''}" style="--i:${j + i * 3}" cx="${x(s.due) - 15 * l.slice(0, j).filter(o => o.due === s.due).length}" cy="${y(i)}" r="8" data-tip="${esc(`${phdWhen(s)}: ${s.text}${phdDone(s) ? ' (done)' : ''}`)}"/>`).join('')}</g>`).join('')}
  <line class="here" x1="${now}" x2="${now}" y1="38" y2="308"/><text class="strong" x="${now}" y="324" text-anchor="${now < 160 ? 'start' : now > W - 60 ? 'end' : 'middle'}">Today</text>
  <g class="flag"><path d="M${x(PHD_START)} 308V40h26l-7 8 7 8h-26"/></g></svg></div>
  <div class="legend road-key"><span><i></i>To do</span><span><i class="on"></i>Done</span><span>The flag marks the start of term in September 2029.</span></div></section>`;
}

const PHD_FACTS = [
  ['Who decides', 'A committee. Contacting faculty first is optional.', 'The professor you apply to.', 'The department\'s admission committee.'],
  ['Degree needed', 'Bachelor\'s. A master\'s is not required.', 'Master\'s. Strong bachelor\'s students can try the direct doctorate, with a supervisor agreed first.', 'Bachelor\'s. You earn a master\'s on the way.'],
  ['Deadline', 'About 1 December 2028.', 'The pages we checked give no fixed date.', 'About 1 December 2028.'],
  ['You send', 'Transcripts, a 2-page statement and 3 letters.', 'The documents listed on the SAFARI site.', 'Transcripts, 2 essays and 3 letters.'],
  ['English test', 'TOEFL 90 or IELTS 7. Below 109 or 8 means an extra test on arrival.', 'Not on the department page. Ask SAFARI.', 'TOEFL 100, IELTS 7 or Duolingo 130.'],
  ['GRE', 'Not required.', 'Not on the department page.', 'Not used.'],
  ['Money', 'Full support while you make good progress.', 'Usually a paid job in the lab.', 'Full funding while you make good progress.']
];

VIEWS.phd = () => {
  const P = S.phd, all = phdSteps(), n = all.filter(s => phdDone(s)).length, next = phdNext(), toApply = diff(today(), '2028-12-01'), toStart = diff(today(), PHD_START);
  const reads = p => p.papers.filter(i => S.papers[i]).length;
  const count = k => { const l = all.filter(s => s.lane === k); return [l.filter(s => phdDone(s)).length, l.length]; };
  const left = (d, label, sub) => `<div><dt>${label}</dt><dd>${d > 0 ? d.toLocaleString('en-IN') + (d === 1 ? ' day' : ' days') : d === 0 ? 'Today' : 'Passed'}</dd><dd>${sub}</dd></div>`;
  return head('PhD', 'Priyanka Raina, Onur Mutlu or Vivienne Sze. Starting in 2029.') + bar(n / all.length, `${n} of ${all.length} PhD steps done`) +
  `<section><dl class="stats">${left(toApply, 'To the Stanford and MIT deadline', 'Expected 1 Dec 2028')}${left(toStart, 'To the start of term', 'Around September 2029')}<div><dt>Steps done</dt><dd>${n} of ${all.length}</dd><dd>on your road</dd></div><div><dt>Letters</dt><dd>${P.letters.filter(l => l.stage >= 2).length} of 3</dd><dd>said yes</dd></div></dl></section>
  <section><h2>Your three professors</h2><div class="profs">${PHD_PROFS.map(p => { const [a, b] = count(p.lane); return `<article class="lane-${p.lane}"><h3><i></i>${p.name}</h3><small>${p.place}</small><p>${p.work}</p><p>${p.way}</p>
  <div class="bar" role="img" aria-label="${a} of ${b} steps done"><i data-k="prof-${p.lane}" style="--v:${(a / b).toFixed(3)}"></i></div><small>${a} of ${b} steps, ${reads(p)} of ${p.papers.length} paper${p.papers.length > 1 ? 's' : ''} on your list read</small>
  <ul>${p.papers.map(i => `<li class="row ${S.papers[i] ? 'done' : ''}">${check('pp-' + i, !!S.papers[i], 'paper', i, PAPERS[i][0])}<a class="grow" href="${esc(PAPERS[i][6])}" target="_blank" rel="noopener noreferrer">${esc(PAPERS[i][0].split(':')[0])}</a></li>`).join('')}</ul>
  ${p.more ? `<p>Also read <a href="${p.more[0]}" target="_blank" rel="noopener noreferrer">${p.more[1]}</a>.</p>` : ''}<p class="go">${p.links.map(([u, t]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`).join('')}</p></article>`; }).join('')}</div></section>` + phdRoad() +
  `<div class="cols"><section><h2>Do next</h2>${next.length ? `<ul>${next.slice(0, 4).map(s => phdRow(s, 'n')).join('')}</ul>` : empty('Every step is done.')}</section>
  <section><h2>Recommendation letters</h2><ul class="letters">${P.letters.map((l, i) => `<li><input id="lt-${i}" data-change="letterName" data-arg="${i}" value="${esc(l.name)}" maxlength="80" placeholder="Person ${i + 1}" aria-label="Referee ${i + 1}" autocomplete="off"><select id="ls-${i}" data-change="letterStage" data-arg="${i}" aria-label="Status of letter ${i + 1}">${PHD_STAGES.map((t, j) => `<option value="${j}" ${j === l.stage ? 'selected' : ''}>${t}</option>`).join('')}</select><div class="steps4" aria-hidden="true">${[1, 2, 3].map(j => `<i class="${l.stage >= j ? 'on' : ''}"></i>`).join('')}</div></li>`).join('')}</ul></section></div>
  <section><h2>Side by side</h2><div class="versus"><div class="vs-head"><span></span><strong class="lane-st">Stanford</strong><strong class="lane-eth">ETH Zurich</strong><strong class="lane-mit">MIT</strong></div>${PHD_FACTS.map(([k, a, b, c]) => `<div><strong>${k}</strong><p data-who="Stanford">${a}</p><p data-who="ETH Zurich">${b}</p><p data-who="MIT">${c}</p></div>`).join('')}</div>
  <p class="note">Checked on the official pages on 2 January 2027. Stanford and MIT dates come from the current cycle, so check again in September 2028.</p></section>
  <section><h2>PhD steps</h2>${PHD_LANES.slice(1).map(([k, l]) => `<h3 class="lane-${k}"><i></i>${l}<em>${count(k).join(' of ')}</em></h3><ul>${all.filter(s => s.lane === k).map(s => phdRow(s, 'a')).join('')}</ul>`).join('')}
  <form class="inline" data-form="phd"><input name="text" id="new-phd" required maxlength="200" placeholder="Add your own step" aria-label="Your own step" autocomplete="off"><select name="lane" aria-label="Part">${PHD_LANES.map(([k, l]) => `<option value="${k}">${l}</option>`).join('')}</select><input type="date" name="due" required min="2026-01-01" max="2035-12-31" aria-label="Due date"><button>Add</button></form></section>
  <section><h2>Notes</h2><div class="profs">${PHD_LANES.slice(2).map(([k, l]) => field(l, `<textarea id="phn-${k}" data-input="phdNote" data-arg="${k}" rows="5" maxlength="20000" placeholder="Ideas, people, questions">${esc(P.notes[k])}</textarea>`)).join('')}</div></section>`;
};

// The Progress page: your own projects as a timeline, and how far along everything else is.
const inDays = n => (n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n > 0 ? `In ${n} days` : `${-n} day${n === -1 ? '' : 's'} late`);
VIEWS.progress = () => {
  const work = phdSteps().filter(s => s.lane === 'work'), n = work.filter(phdDone).length, next = work.find(s => !phdDone(s)), steps = phdSteps().filter(s => s.lane !== 'work');
  const papers = Object.keys(S.papers).length, books = Object.keys(S.books).length, lw = lastWeight(), g = S.goal, lost = g && lw ? g.start - lw.kg : 0;
  const line = (key, name, f, text) => `<li><a href="#${key}">${name}</a><i><b data-k="all-${key}" style="--v:${Math.min(1, Math.max(0, f)).toFixed(3)}"></b></i><span>${text}</span></li>`;
  return head('Progress', `${n} of ${work.length} projects done.`) + bar(n / work.length, `${n} of ${work.length} projects done`) +
  (next ? `<section class="upnext"><h2>Next up</h2><h3>${esc(next.text)}</h3><p>${next.label ? esc(next.label) : `${inDays(diff(today(), next.due))}, ${longDate(next.due)}`}</p>${next.note ? `<p class="note">${esc(next.note)}</p>` : ''}</section>` : '') +
  `<section><h2>My work</h2><ul class="trail">${work.map(s => phdRow(s, 'w').replace('class="row ', `class="row ${s === next ? 'on-now ' : ''}`)).join('')}</ul>
  <form class="inline" data-form="phd"><input type="hidden" name="lane" value="work"><input name="text" id="new-work" required maxlength="200" placeholder="Add a project" aria-label="New project" autocomplete="off"><input type="date" name="due" required min="2026-01-01" max="2035-12-31" aria-label="Due date"><button>Add</button></form></section>
  <section><h2>Everything else</h2><ul class="cats">${line('learn', 'Concepts', learnCount() / LEARN.length, `${learnCount()}/${LEARN.length}`)}${line('papers', 'Papers', papers / PAPERS.length, `${papers}/${PAPERS.length}`)}${line('books', 'Books', books / BOOKS.length, `${books}/${BOOKS.length}`)}${line('phd', 'PhD steps', steps.filter(phdDone).length / steps.length, `${steps.filter(phdDone).length}/${steps.length}`)}${g ? line('health', 'Weight goal', lost / (g.start - g.target), `${Math.max(0, lost).toFixed(1)}/${(g.start - g.target).toFixed(0)} kg`) : ''}</ul></section>`;
};
