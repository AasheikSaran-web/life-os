'use strict';
// Icons, the skyline, progress rings, and the Markets page.
const ICON = {
  today: 'M4 11 12 4l8 7M6 10v10h12V10M10 20v-6h4v6', habits: 'M5 12.5 10 17.5 19.5 7', tasks: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  week: 'M4 6h16v14H4zM4 10.5h16M8 3v4M16 3v4', health: 'M3 12h4l2.5-7 5 14L17 12h4', books: 'M12 6.5C10 5 7 4.5 3.5 4.5v13.500c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2V4.500C17 4.500 14 5 12 6.500zM12 6.500V20',
  papers: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5', money: 'M4 7h16v11H4zM4 11h16M15 15h2', markets: 'M6 4v3M6 15v4M4 7h4v8H4zM13 3v5M13 14v3M11 8h4v6h-4zM20 7v3M20 17v3M18 10h4v7h-4z',
  phd: 'M2.500 9.500 12 5l9.500 4.500L12 14zM6.500 11.500V16c3 2.300 8 2.300 11 0v-4.500M21.500 9.500V15',
  journal: 'M6 3h12v18H6zM6 3v18M10 8h5M10 12h5', notes: 'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3', focus: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18', settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5'
};
const icon = k => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;

// 53 buildings, one per week. Each has seven windows, one per day, lit by the share of habits done.
function skyline() {
  const now = weekNo(today()), W = 20, H = 150;
  const towers = BOOKS.map((_, i) => {
    const w = i + 1, top = 8 + ((w * 37) % 29) + ((w * 13) % 17), x = i * W;
    const windows = [...Array(7)].map((_, d) => { const day = addDays(weekStart(w), d), s = day <= today() ? dayScore(day) : 0;
      return `<rect x="${x + 5}" y="${top + 8 + d * 12.5}" width="10" height="7" rx="1" class="${day > today() ? 'dark' : 'lit'}" style="--s:${day > today() ? 1 : (.16 + .84 * s).toFixed(2)}"/>`; }).join('');
    return `<g class="${w === now ? 'g-now' : ''}" style="--i:${i}" data-tip="Week ${w}, from ${fmt(weekStart(w))}${w <= now ? `: ${Math.round(weekScore(w) * 100)}% of habits` : ''}"><rect x="${x + 1.5}" y="${top}" width="${W - 3}" height="${H - top}" class="tower ${w === now ? 'now' : w < now ? 'past' : ''}"/>${windows}</g>`;
  }).join('');
  return `<svg class="skyline" viewBox="0 0 ${53 * W} ${H}" preserveAspectRatio="none" role="img" aria-label="The year as 53 buildings, one per week. Windows light up as you do your habits. Now in week ${now}.">${towers}</svg>`;
}
function sky() { const h = new Date().getHours(); return h < 5 || h >= 20 ? 'night' : h < 8 ? 'dawn' : h < 17 ? 'day' : 'dusk'; }
function hero(greeting) {
  const d = today(), w = weekNo(d), t = new Date(), mins = t.getHours() * 60 + t.getMinutes(), up = mins >= 360 && mins < 1110;
  const f = up ? (mins - 360) / 750 : ((mins + 1440 - 1110) % 1440) / 690; // the sun crosses by day, the moon by night
  return `<header class="hero ${sky()}"><i class="orb ${up ? 'sun' : 'moon'}" style="left:${(60 + 27 * f).toFixed(1)}%;top:${(58 - 46 * Math.sin(Math.PI * f)).toFixed(1)}%"></i>
  ${scenery(sky())}<div class="hero-text"><p>${greeting}</p><h1>${fmt(d, { weekday: 'long' })}<br>${fmt(d, { day: 'numeric', month: 'long' })}</h1></div>${skyline()}
  <p class="street">${train()}<span>Week ${Math.min(53, Math.max(1, w))} of 53</span><span>${Math.max(0, diff(d, '2027-12-31'))} days left in 2027</span></p></header>`;
}

const ring = (key, label, value, sub, f) => { const p = Math.min(1, Math.max(0, f || 0));
  return `<a class="ring c-${key}" href="#${key}"><svg viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="30"/><circle class="fill" data-k="ring-${key}" cx="36" cy="36" r="30" style="--v:${p.toFixed(3)}"/></svg>${icon(key)}<span><small>${label}</small><strong>${value}</strong><small>${sub}</small></span></a>`; };
function rings() {
  const d = today(), hs = S.habits.filter(h => h.from <= d), done = hs.filter(h => ticked(d, h)).length, steps = (S.health[d] || {}).steps || 0;
  const wp = weekPapers(), pr = wp.filter(i => S.papers[i]).length, br = Object.keys(S.books).length, p = portfolio();
  return `<div class="rings">${ring('habits', 'Habits', `${done} of ${hs.length}`, 'today', hs.length ? done / hs.length : 0)}${ring('health', 'Steps', steps.toLocaleString('en-IN'), `of ${S.stepsGoal.toLocaleString('en-IN')}`, steps / S.stepsGoal)}
  ${ring('papers', 'Papers', `${pr} of ${wp.length}`, 'this week', wp.length ? pr / wp.length : 0)}${ring('books', 'Books', `${br} of 53`, pace(br, booksDue()).toLowerCase(), br / 53)}
  ${p.value ? `<a class="ring c-markets" href="#markets"><b>${icon('markets')}</b><span><small>Holdings</small><strong>${inr(p.value)}</strong><small>${gain(p.value - p.cost, p.cost)}</small></span></a>` : ''}</div>`;
}

// Markets. Prices come from TradingView frames, which cannot read anything saved on this page.
const TV = 'https://www.tradingview-widget.com/embed-widget/';
const WATCH = [['BSE:SENSEX', 'Sensex'], ['BSE:RELIANCE', 'Reliance'], ['BSE:TCS', 'TCS'], ['BSE:HDFCBANK', 'HDFC Bank'], ['BSE:INFY', 'Infosys'], ['FOREXCOM:SPXUSD', 'S&P 500'], ['NASDAQ:NVDA', 'NVIDIA'], ['NASDAQ:AMD', 'AMD'], ['NYSE:TSM', 'TSMC'], ['FX_IDC:USDINR', 'USD/INR'], ['OANDA:XAUUSD', 'Gold'], ['BITSTAMP:BTCUSD', 'Bitcoin']];
const watchlist = () => S.watch || WATCH;
const isDark = () => S.theme === 'dark' || (S.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
const frame = (w, title, c) => `<iframe title="${esc(title)}" loading="lazy" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer" src="${esc(TV + w + '/?locale=en#' + encodeURIComponent(JSON.stringify({ ...c, [w === 'advanced-chart' ? 'theme' : 'colorTheme']: isDark() ? 'dark' : 'light' })))}"></iframe>`;
const tapeHtml = () => frame('ticker-tape', 'Live market prices', { symbols: watchlist().map(([s, t]) => ({ proName: s, title: t })), showSymbolLogo: true, isTransparent: true, displayMode: 'regular' });
const chartHtml = () => frame('advanced-chart', 'Price chart', { symbol: ui.symbol, interval: 'D', range: '12M', timezone: 'Asia/Kolkata', style: '3', width: '100%', height: '100%', allow_symbol_change: false, hide_side_toolbar: true });
// Frames live outside the re-rendered part of the page, so ticking a habit does not reload them.
function live(el, html) { if (!el || el.dataset.src === html) return; el.dataset.src = html; el.innerHTML = html; }
function liveFrames() {
  const tape = $('#tape'), show = navigator.onLine && S.tape && (view === 'today' || view === 'markets') && watchlist().length > 0;
  tape.hidden = !show; if (show) live(tape, tapeHtml());
  live($('#chart'), navigator.onLine ? chartHtml() : empty('Charts need an internet connection.'));
}

const portfolio = () => S.holdings.reduce((a, h) => ({ cost: a.cost + h.qty * h.buy, value: a.value + h.qty * h.now }), { cost: 0, value: 0 });
const gain = (g, cost) => `<span class="${g < 0 ? 'down' : 'up'}">${g < 0 ? '▼' : '▲'} ${inr(Math.abs(g))} (${cost ? Math.abs(g / cost * 100).toFixed(1) : '0.0'}%)</span>`;
// 'tcs' and 'NSE:TCS' both become BSE:TCS, because free frames do not carry NSE prices.
const symbolOf = s => { const t = s.trim().toUpperCase().replace(/\s+/g, ''); return /^([A-Z0-9_]+:)?[A-Z0-9.&_!-]{1,24}$/.test(t) ? (t.includes(':') ? t.replace(/^NSE:/, 'BSE:') : 'BSE:' + t) : ''; };

VIEWS.markets = () => {
  const p = portfolio(), list = watchlist(), hs = [...S.holdings].sort((a, b) => b.qty * b.now - a.qty * a.now), max = hs.length ? hs[0].qty * hs[0].now || 1 : 1;
  return head('Markets', 'Indian stocks show end-of-day BSE prices.') +
  `<div id="mk-top"><section><div class="chips" role="group" aria-label="Show chart for">${list.map(([s, t]) => `<span><button type="button" id="w-${esc(s)}" aria-pressed="${ui.symbol === s}" data-act="symbol" data-arg="${esc(s)}">${esc(t)}</button>${del('delWatch', s, t)}</span>`).join('')}</div>
  <form class="inline" data-form="watch"><input name="symbol" id="new-watch" required maxlength="40" placeholder="Add a symbol, like ITC or NASDAQ:AAPL" aria-label="Symbol" autocomplete="off"><input name="title" maxlength="40" placeholder="Name to show" aria-label="Name to show"><button>Add to watchlist</button></form></section></div>
  <section class="chartbox"><div id="chart"></div></section>
  <div id="mk-body"><section><h2>My holdings</h2><dl class="stats"><div><dt>Value now</dt><dd>${inr(p.value)}</dd></div><div><dt>Invested</dt><dd>${inr(p.cost)}</dd></div><div><dt>Gain or loss</dt><dd>${p.cost ? gain(p.value - p.cost, p.cost) : '₹0'}</dd></div></dl>
  ${hs.length ? `<div class="scroll"><table class="data hold"><thead><tr><th>Name</th><th>Quantity</th><th>Bought at</th><th>Price now</th><th>Value</th><th>Gain or loss</th><th><span class="vh">Delete</span></th></tr></thead><tbody>${hs.map(h => `<tr><td>${esc(h.name)}<i class="share" data-k="share-${h.id}" style="--v:${(h.qty * h.now / max).toFixed(3)}"></i></td><td>${h.qty}</td><td>₹${h.buy.toLocaleString('en-IN')}</td><td><input type="number" id="hp-${h.id}" min="0" step="any" value="${h.now}" data-change="holdPrice" data-arg="${h.id}" aria-label="Price now for ${esc(h.name)}"></td><td>${inr(h.qty * h.now)}</td><td>${gain(h.qty * (h.now - h.buy), h.qty * h.buy)}</td><td>${del('delHold', h.id, h.name)}</td></tr>`).join('')}</tbody></table></div>` : empty('Add a holding to see its value and gain.')}
  <form class="inline" data-form="hold"><input name="name" required maxlength="60" placeholder="Name" aria-label="Name" autocomplete="off"><input name="qty" type="number" min="0.0001" step="any" required placeholder="Quantity" aria-label="Quantity"><input name="buy" type="number" min="0.01" step="any" required placeholder="Bought at (₹)" aria-label="Bought at, in rupees"><input name="now" type="number" min="0" step="any" placeholder="Price now (₹)" aria-label="Price now, in rupees"><button>Add holding</button></form>
  <p class="note">Type the current price yourself when you want to update a holding; the charts cannot fill it in. Holdings are saved only in this browser.</p></section>
  <section><h2>Price strip</h2><p><label class="switch"><input type="checkbox" data-change="tape" ${S.tape ? 'checked' : ''}> Show live prices at the top of Today and Markets</label></p><p class="note">Prices and charts come from <a href="https://www.tradingview.com/" target="_blank" rel="noopener noreferrer">TradingView</a>, which sees your IP address and watchlist, but not your holdings or anything else here. This page is for tracking, not advice.</p></section></div>`;
};
