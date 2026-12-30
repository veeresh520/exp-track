const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ICONS = {menu:'M4 6h16M4 12h16M4 18h16',home:'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',target:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8z',flag:'M5 21V4M5 4h13l-3 4 3 4H5',card:'M3 6h18v12H3zM3 10h18',bell:'M6 9a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4',users:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M16 3a4 4 0 010 8M18 15a7 7 0 014 6',calc:'M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01',award:'M12 15a6 6 0 100-12 6 6 0 000 12zM8.5 14L7 22l5-3 5 3-1.500-8',logout:'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',search:'M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zM12 15a3 3 0 100-6 3 3 0 000 6z',moon:'M20 14A8 8 0 1110 4a7 7 0 0010 10z',wallet:'M3 7h16a2 2 0 012 2v10H3zM3 7V5h14v2M16 14h.01',down:'M12 3v12M7 10l5 5 5-5M4 21h16',up:'M12 15V3M7 8l5-5 5 5M4 21h16',activity:'M3 12h4l3-8 4 16 3-8h4',food:'M7 3v18M4 3v5a3 3 0 006 0V3M17 21V3c-3 2-4 6-3 11h3',bus:'M5 4h14v13H5zM5 11h14M8 17v3M16 17v3M8 14h.01M16 14h.01',bag:'M5 8h14l1 13H4zM9 10V6a3 3 0 016 0v4',bolt:'M13 2L4 14h7l-1 8 9-12h-7z',book:'M4 5a2 2 0 012-2h14v16H6a2 2 0 00-2 2zM4 21V5',film:'M4 4h16v16H4zM8 4v16M16 4v16M4 12h16',health:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',laptop:'M5 5h14v11H5zM2 20h20',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',music:'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z',tv:'M3 7h18v13H3zM8 3l4 4 4-4',cloud:'M7 18a5 5 0 110-10 6 6 0 0111 2 4 4 0 010 8z',wifi:'M2 9a15 15 0 0120 0M5 13a10 10 0 0114 0M9 17a4 4 0 016 0M12 20h.01',camera:'M3 7h4l2-3h6l2 3h4v13H3zM12 17a4 4 0 100-8 4 4 0 000 8z',mic:'M9 6a3 3 0 016 0v5a3 3 0 01-6 0zM5 11a7 7 0 0014 0M12 18v3',bank:'M3 9l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 21h18',receipt:'M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0'};
const ic = n => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICONS[n] || ICONS.wallet}"/></svg>`;
const CATS = {Food:'food',Travel:'bus',Shopping:'bag',Bills:'bolt',Study:'book',Fun:'film',Health:'health',Income:'wallet'};
const COLORS = ['#0f766e','#475569','#b45309','#14b8a6','#94a3b8','#9f1239','#a8a29e'];
const CUR = {INR:['₹',1],USD:['$',0.012],EUR:['€',0.011]};
const KEY = 'exptrack-user:';

const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.toLocaleDateString('en-CA'); };
const seed = () => ({
  cur: 'INR',
  tx: [['Monthly allowance','Income',18000,27],['Freelance design','Income',6500,12],['Hostel rent','Bills',4500,26],
    ['Canteen lunch','Food',120,0],['Bus pass','Travel',600,1],['Java textbook','Study',540,2],['Movie night','Fun',350,3],
    ['Sneakers','Shopping',2199,5],['Mobile recharge','Bills',299,7],['Pizza party','Food',780,9],['Pharmacy','Health',240,11],
    ['Auto ride','Travel',90,13],['Online course','Study',499,16],['Groceries','Food',860,19],['T-shirt','Shopping',649,22]]
    .map(([name,cat,amt,d], i) => ({id:i+1,name,cat,amt,date:ago(d)})),
  budgets: {Food:3000,Travel:1500,Shopping:3500,Bills:6000,Study:2000,Fun:1000,Health:800},
  goals: [{name:'New Laptop',icon:'laptop',target:60000,saved:22500},{name:'Goa Trip',icon:'flag',target:12000,saved:8400},{name:'Emergency Fund',icon:'shield',target:20000,saved:5000}],
  subs: [['Music Plus','music',119,3],['StreamBox','tv',199,8],['Cloud Drive','cloud',130,14],['Gym','activity',700,21],['Wi-Fi','wifi',499,25]]
});

// a new sign-in starts empty; the demo starts with sample data and is never saved
const blank = () => ({cur:'INR', tx:[], budgets:seed().budgets, goals:[], subs:[]});
let S = seed(), user = 'Demo', isDemo = true;
const load = name => {
  try { const d = JSON.parse(localStorage.getItem(KEY + name.toLowerCase())); if (d && d.tx) return d; } catch {}
  return blank();
};
const save = () => { if (isDemo) return; try { localStorage.setItem(KEY + user.toLowerCase(), JSON.stringify(S)); } catch {} };

const fmt = n => { const [sym, r] = CUR[S.cur]; return sym + (n * r).toLocaleString('en-IN', {maximumFractionDigits: S.cur === 'INR' ? 0 : 2}); };
const money = n => `<span class="money">${fmt(n)}</span>`;
const spends = () => S.tx.filter(t => t.cat !== 'Income');
const sum = a => a.reduce((s, t) => s + t.amt, 0);
const income = () => sum(S.tx.filter(t => t.cat === 'Income'));
const balance = () => income() - sum(spends());
const byCat = () => Object.keys(CATS).filter(c => c !== 'Income').map(c => [c, sum(spends().filter(t => t.cat === c))]);
const daily = n => [...Array(n)].map((_, i) => sum(spends().filter(t => t.date === ago(n - 1 - i))));
const health = () => Math.max(5, Math.min(99, Math.round(40 + 60 * balance() / (income() || 1))));

function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  $('#toasts').append(t); setTimeout(() => t.remove(), 2800);
}

function confetti() {
  const c = $('#confetti'), x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const p = [...Array(150)].map((_, i) => ({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*16,vy:-Math.random()*16,c:COLORS[i%7]}));
  let f = 0;
  (function step() {
    x.clearRect(0, 0, c.width, c.height);
    if (++f > 110) return;
    p.forEach(d => { d.x += d.vx; d.y += d.vy; d.vy += .45; x.fillStyle = d.c; x.fillRect(d.x, d.y, 8, 12); });
    requestAnimationFrame(step);
  })();
}

function countUp() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = +el.dataset.count, plain = el.dataset.plain, t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 900)), v = end * (1 - Math.pow(1 - k, 3));
      el.textContent = plain ? Math.round(v) : fmt(v);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  });
}

/* ---------- charts ---------- */
function areaChart(data) {
  const max = Math.max(...data, 1);
  const pts = data.map((v, i) => `${(i / (data.length - 1) * 600).toFixed(1)},${(190 - v / max * 170).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 600 200">
    <polygon points="0,200 ${pts} 600,200" fill="var(--a)" fill-opacity=".12"/><polyline class="line" points="${pts}" fill="none" stroke="var(--a)" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
}
function barChart(labels, data) {
  const max = Math.max(...data, 1), w = 600 / data.length;
  return `<svg viewBox="0 0 600 220">${data.map((v, i) => {
    const h = v / max * 180;
    return `<rect class="col" style="animation-delay:${i*.07}s" x="${i*w+w*.2}" y="${190-h}" width="${w*.6}" height="${h}" rx="8" fill="${COLORS[i%7]}"><title>${labels[i]}: ${fmt(v)}</title></rect>
    <text x="${i*w+w/2}" y="212" text-anchor="middle" font-size="15" fill="currentColor">${labels[i]}</text>`;
  }).join('')}</svg>`;
}
function donut() {
  const data = byCat().filter(d => d[1]), total = sum(spends()) || 1;
  let a = 0;
  const stops = data.map(([, v], i) => `${COLORS[i%7]} ${a}% ${a += v / total * 100}%`).join(',');
  return `<div class="donut" style="background:conic-gradient(${stops || '#8883 0 100%'})"><div><small class="mute">Spent</small><b>${money(sum(spends()))}</b></div></div>
    <div style="margin-top:14px">${data.map(([c, v], i) => `<div class="row"><i style="width:12px;height:12px;border-radius:4px;background:${COLORS[i%7]}"></i><span class="grow">${c}</span>${money(v)}</div>`).join('')}</div>`;
}

/* ---------- views ---------- */
const card = (title, body) => `<div class="card"><h3>${title}</h3>${body}</div>`;
const stat = (icn, label, val, note, cls, plain) => `<div class="card stat"><span class="ic">${ic(icn)}</span><small class="mute" style="display:block">${label}</small><strong class="${plain ? '' : 'money'}" data-count="${val}" ${plain ? 'data-plain="1"' : ''}>0</strong><small class="${cls}">${note}</small></div>`;
const txRow = (t, del) => `<div class="row"><span class="e">${ic(CATS[t.cat])}</span><div class="grow">${esc(t.name)}<small>${t.cat} · ${t.date}</small></div>
  <b class="${t.cat === 'Income' ? 'up' : 'down'}">${t.cat === 'Income' ? '+' : '−'}${money(t.amt)}</b>${del ? `<button class="x" data-del="${t.id}" title="Delete">✕</button>` : ''}</div>`;
const recent = () => [...S.tx].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

const VIEWS = {
  Dashboard: ['home', () => `
    <div class="grid stats">
      ${stat('wallet','Total Balance', balance(), `${S.tx.length} entries`,'up')}
      ${stat('down','Income', income(), `${S.tx.length - spends().length} sources`,'up')}
      ${stat('up','Expenses', sum(spends()), `${spends().length} transactions`,'down')}
      ${stat('activity','Health Score', health(), health() > 60 ? 'Looking great' : 'Needs attention', health() > 60 ? 'up' : 'down', true)}
    </div>
    <div class="grid wide">${card('Spending, last 30 days', areaChart(daily(30)))}${card('Where it goes', donut())}</div>
    <div class="grid wide">${card('Recent activity', recent().slice(0, 6).map(t => txRow(t)).join('') || '<p class="mute">No transactions yet. Press + Add to start.</p>')}
      ${card('Quick actions', `<div class="flex"><button class="btn" data-act="add">+ Expense</button><button class="btn" data-act="scan">${ic('camera')}Scan receipt</button>
      <button class="btn" data-act="voice">${ic('mic')}Voice add</button><button class="btn" data-act="sync">${ic('bank')}Sync bank</button></div>
      <h3 style="margin-top:24px">Today's tip</h3><p class="mute">Move 20% of every income into savings before you spend. Small, regular amounts add up fast.</p>`)}</div>`],

  Transactions: ['list', () => card('All transactions', `<div class="flex" style="margin-bottom:12px"><input class="field" id="q" placeholder="Search…">
    <select class="field" id="fc"><option value="">All categories</option>${Object.keys(CATS).map(c => `<option>${c}</option>`).join('')}</select>
    <button class="btn ghost" data-act="csv">${ic('down')}Export CSV</button></div><div id="list">${recent().map(t => txRow(t, true)).join('') || '<p class="mute">No transactions yet</p>'}</div>`)],

  Analytics: ['chart', () => {
    const week = daily(7), labels = [...Array(7)].map((_, i) => new Date(ago(6 - i)).toLocaleDateString('en', {weekday:'short'}));
    const top = byCat().sort((a, b) => b[1] - a[1])[0];
    const heat = daily(98), max = Math.max(...heat, 1);
    return `<div class="grid">${stat('chart','Daily average', sum(spends())/30, 'last 30 days','mute')}${stat('award','Biggest category', top[1], top[1] ? top[0] : 'nothing yet','down')}${stat('target','Next month forecast', sum(spends())*.94, '▼ 6% expected','up')}</div>
    <div class="grid wide">${card('This week', barChart(labels, week))}${card('By category', barChart(byCat().map(d => d[0].slice(0, 5)), byCat().map(d => d[1])))}</div>
    ${card('Spending heatmap', `<div class="heat">${heat.map((v, i) => `<i style="opacity:${.1 + .9 * v / max}" title="${ago(97 - i)}: ${fmt(v)}"></i>`).join('')}</div>`)}`;
  }],

  Budgets: ['target', () => `<div class="grid">${byCat().map(([c, v]) => {
    const lim = S.budgets[c], p = Math.round(v / lim * 100);
    return card(`${c}`, `<b>${money(v)}</b> <span class="mute">of ${money(lim)}</span><div class="track"><b class="${p > 90 ? 'over' : ''}" style="width:${Math.min(p, 100)}%"></b></div>
      <small class="${p > 90 ? 'down' : 'up'}">${p}% used</small><button class="x" data-budget="${c}" style="float:right">Edit</button>`);
  }).join('')}</div>`],

  Goals: ['flag', () => `<div class="grid">${S.goals.map((g, i) => {
    const p = Math.min(100, Math.round(g.saved / g.target * 100));
    return card(`${esc(g.name)}`, `<strong style="font-size:30px">${p}%</strong><div class="track"><b style="width:${p}%"></b></div>
      <p class="mute">${money(g.saved)} of ${money(g.target)}</p><button class="btn" data-goal="${i}" style="margin-top:14px">+ Add ${fmt(1000)}</button>`);
  }).join('') || '<p class="mute">No goals yet</p>'}</div><button class="btn ghost" data-act="goal">+ New goal</button>`],

  Cards: ['card', () => `<div class="grid wide">${[['Nova Bank','5204','#0f4c46'],['Orbit Credit','8812','#1f2933'],['Campus Wallet','1047','#57534e']]
    .map(([n, d, g]) => `<div class="flip" data-flip><div><div class="face" style="background:${g}"><b>${n}</b><h2>•••• •••• •••• ${d}</h2><span>${esc(user.toUpperCase())} · 09/30</span></div>
    <div class="face back" style="background:${g}"><div style="height:42px;background:#0009;margin:0 -24px"></div><b>CVV •••</b><small>Tap to flip back</small></div></div></div>`).join('')}</div>`],

  Bills: ['bell', () => card('Upcoming bills & subscriptions', S.subs.map(([n, icn, amt, d], i) => `<div class="row"><span class="e">${ic(icn)}</span><div class="grow">${n}<small>Due in ${d} days</small></div>${money(amt)}
    <button class="btn ghost" data-pay="${i}">Pay</button></div>`).join('') || '<p class="mute">No upcoming bills</p>')],

  Split: ['users', () => `<div class="grid wide">${card('Split a bill', `<input class="field" id="sAmt" type="number" min="0" placeholder="Total amount (₹)">
    <input class="field" id="sNames" value="${esc(user)}, Friend 1, Friend 2" placeholder="Names, comma separated"><input class="field" id="sTip" type="number" min="0" placeholder="Tip %"><button class="btn" data-act="split">Split it</button>`)}
    ${card('Each person pays', '<div id="sOut"><p class="mute">Enter a total to see the split.</p></div>')}</div>`],

  Tools: ['calc', () => `<div class="grid wide">${card('EMI calculator', `<input class="field" id="eP" type="number" value="50000" placeholder="Loan amount"><input class="field" id="eR" type="number" value="10" placeholder="Interest % per year">
    <input class="field" id="eN" type="number" value="12" placeholder="Months"><button class="btn" data-act="emi">Calculate</button><h2 id="eOut" style="margin-top:14px"></h2>`)}
    ${card('Currency & data', `<select class="field" id="cur">${Object.keys(CUR).map(c => `<option ${c === S.cur ? 'selected' : ''}>${c}</option>`).join('')}</select><button class="btn ghost" data-act="reset">Reset data</button>`)}</div>`],

  Rewards: ['award', () => `<div class="grid">${[['activity','First step','Log a transaction', S.tx.length > 0],['bolt','7-day streak','Track 7 different days', new Set(S.tx.map(t => t.date)).size >= 7],['wallet','Super saver','Keep 30% of income', balance() > income() * .3],['target','Goal crusher','Complete a goal', S.goals.some(g => g.saved >= g.target)],['award','Budget king','Stay within all budgets', spends().length > 0 && byCat().every(([c, v]) => v <= S.budgets[c])]]
    .map(([i, t, d, ok]) => `<div class="card badge ${ok ? '' : 'locked'}">${ic(i)}<h3 style="margin:8px 0 2px">${t}</h3><p class="mute" style="font-size:14px">${d}</p></div>`).join('')}</div>`]
};

let page = 'Dashboard';
const drawer = show => {
  $('#app').classList.toggle('menu-open', show);
  $('#menuBtn').setAttribute('aria-expanded', show);
};
function go(name) {
  drawer(false);
  page = name;
  $('#title').textContent = name;
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.page === name));
  render();
  scrollTo(0, 0);
}
function render() { $('#view').innerHTML = VIEWS[page][1](); countUp(); }

/* ---------- modals & actions ---------- */
const open = html => { $('#modalBox').innerHTML = html; $('#modal').hidden = false; };
const close = () => { $('#modal').hidden = true; };

function addForm(preset = {}) {
  open(`<h3>New transaction</h3><form id="txForm"><input class="field" name="name" required maxlength="40" placeholder="Title" value="${esc(preset.name || '')}">
    <input class="field" name="amt" type="number" min="1" required placeholder="Amount (₹)" value="${preset.amt || ''}">
    <select class="field" name="cat">${Object.keys(CATS).map(c => `<option ${c === preset.cat ? 'selected' : ''}>${c}</option>`).join('')}</select>
    <button class="btn">Save</button> <button type="button" class="btn ghost" data-act="close">Cancel</button></form>`);
}
function addTx(name, cat, amt) {
  S.tx.push({id: Date.now(), name, cat, amt, date: ago(0)}); save();
}
function progress(title, icon, done) {
  open(`<h3>${title}</h3><div class="scan go">${ic(icon)}</div><p class="mute dots">Processing…</p>`);
  setTimeout(() => { if (!$('#modal').hidden) done(); }, 2200);
}
const ACTS = {
  add: () => addForm(),
  close,
  scan: () => progress('Scanning receipt', 'receipt', () => addForm({name:'Cafe Bloom', amt:245, cat:'Food'})),
  voice: () => progress('Listening…', 'mic', () => addForm({name:'Auto to college', amt:60, cat:'Travel'})),
  sync: () => progress('Syncing with Nova Bank', 'bank', () => { close(); toast('Account is up to date'); }),
  csv: () => {
    const rows = [['Date','Title','Category','Amount'], ...recent().map(t => [t.date, t.name, t.cat, t.amt])];
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], {type:'text/csv'})); a.download = 'expenses.csv'; a.click();
  },
  goal: () => open(`<h3>New goal</h3><form id="goalForm"><input class="field" name="name" required maxlength="30" placeholder="Goal name"><input class="field" name="target" type="number" min="1" required placeholder="Target (₹)"><button class="btn">Create</button> <button type="button" class="btn ghost" data-act="close">Cancel</button></form>`),
  split: () => {
    const amt = +$('#sAmt').value, names = $('#sNames').value.split(',').map(s => s.trim()).filter(Boolean);
    if (!(amt > 0) || !names.length) return toast('Enter an amount and at least one name');
    const each = amt * (1 + Math.max(0, +$('#sTip').value) / 100) / names.length;
    $('#sOut').innerHTML = names.map(n => `<div class="row"><span class="e">${ic('user')}</span><span class="grow">${esc(n)}</span><b>${money(each)}</b></div>`).join('');
  },
  emi: () => {
    const p = +$('#eP').value, r = +$('#eR').value / 1200, n = +$('#eN').value;
    if (!(p > 0 && n > 0 && r >= 0)) return toast('Check the values');
    const e = r ? p * r * (1 + r) ** n / ((1 + r) ** n - 1) : p / n;
    $('#eOut').textContent = `${fmt(e)} / month`;
  },
  reset: () => { S = isDemo ? seed() : blank(); save(); render(); toast('Data reset'); }
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act],[data-page],[data-del],[data-budget],[data-goal],[data-pay],[data-flip]');
  if (e.target.id === 'modal') return close();
  if (!b) return;
  const d = b.dataset;
  if (d.page) { close(); go(d.page); }
  else if (d.act) ACTS[d.act]();
  else if (d.del) { S.tx = S.tx.filter(t => t.id != d.del); save(); render(); toast('Deleted'); }
  else if (d.budget) open(`<h3>${d.budget} budget</h3><form id="budgetForm" data-cat="${d.budget}"><input class="field" name="lim" type="number" min="1" required value="${S.budgets[d.budget]}"><button class="btn">Save</button></form>`);
  else if (d.goal) {
    const g = S.goals[d.goal], before = g.saved >= g.target;
    g.saved += 1000; save(); render();
    if (!before && g.saved >= g.target) { confetti(); toast('Goal reached!'); } else toast('Added to ' + g.name);
  }
  else if (d.pay) { const [n, , amt] = S.subs.splice(d.pay, 1)[0]; addTx(n, 'Bills', amt); render(); confetti(); toast(`${n} paid`); }
  else if ('flip' in d) b.classList.toggle('on');
});

document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, v = Object.fromEntries(new FormData(f));
  if (f.id === 'loginForm') { enter(v.user.trim(), false); f.reset(); return; }
  if (f.id === 'txForm') addTx(v.name, v.cat, +v.amt);
  if (f.id === 'goalForm') { S.goals.push({name:v.name, icon:'flag', target:+v.target, saved:0}); page = 'Goals'; }
  if (f.id === 'budgetForm') S.budgets[f.dataset.cat] = +v.lim;
  save(); close(); go(page); toast('Saved'); confetti();
});

document.addEventListener('input', e => {
  if (e.target.id === 'q' || e.target.id === 'fc') {
    const q = $('#q').value.toLowerCase(), c = $('#fc').value;
    $('#list').innerHTML = recent().filter(t => t.name.toLowerCase().includes(q) && (!c || t.cat === c)).map(t => txRow(t, true)).join('') || '<p class="mute">Nothing found</p>';
  }
  if (e.target.id === 'cur') { S.cur = e.target.value; save(); toast('Currency: ' + S.cur); }
});

const palette = () => open(`<h3>Jump to…</h3>${Object.entries(VIEWS).map(([n, [i]]) => `<button class="btn ghost" data-page="${n}" style="width:100%;margin-bottom:6px">${ic(i)}${n}</button>`).join('')}`);
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !$('#app').hidden) { e.preventDefault(); palette(); }
  if (e.key === 'Escape') close();
});

/* ---------- start ---------- */
document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', ic(el.dataset.icon)));
$('#nav').innerHTML = Object.entries(VIEWS).map(([n, [i]]) => `<button data-page="${n}">${ic(i)}${n}</button>`).join('');
$('#cmdBtn').onclick = palette;
$('#menuBtn').onclick = () => drawer(true);
$('#shade').onclick = () => drawer(false);
document.addEventListener('keydown', e => { if (e.key === 'Escape') drawer(false); });
$('#addBtn').onclick = () => addForm();
$('#privacy').onclick = () => document.body.classList.toggle('blur');
const THEMES = {light:['Light','#0f766e','#fff'], dark:['Dark','#2a9d8f','#171b1f'], midnight:['Midnight Blue','#4f7cff','#121a30'], purple:['Royal Purple','#8b5cf6','#1c1729'], rose:['Rose','#be3455','#fff']};
const showMenu = on => { $('#themeMenu').hidden = !on; $('#theme').setAttribute('aria-expanded', on); };
function setTheme(name) {
  if (!Object.hasOwn(THEMES, name)) name = 'light';
  document.body.dataset.theme = name;
  $('#themeMenu').innerHTML = Object.entries(THEMES).map(([k, [label, a, bg]]) => `<button data-theme-pick="${k}" class="${k === name ? 'on' : ''}"><i style="background:linear-gradient(135deg,${a} 50%,${bg} 50%)"></i>${label}</button>`).join('');
  try { localStorage.setItem('exptrack-theme', name); } catch {}
}
let saved; try { saved = localStorage.getItem('exptrack-theme'); } catch {}
setTheme(saved);
$('#theme').onclick = () => showMenu($('#themeMenu').hidden);
document.addEventListener('click', e => {
  const pick = e.target.closest('[data-theme-pick]');
  if (pick) setTheme(pick.dataset.themePick);
  if (pick || !e.target.closest('.theme')) showMenu(false);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') showMenu(false); });
const notes = () => [
  ...S.subs.filter(s => s[3] <= 7).map(s => `${s[0]} is due in ${s[3]} days`),
  ...byCat().filter(([c, v]) => v > S.budgets[c] * .7).map(([c]) => `Check your ${c} budget`),
  ...S.goals.filter(g => g.saved >= g.target * .7).map(g => `Your ${g.name} goal is ${Math.round(g.saved / g.target * 100)}% funded`)
];
$('#bell').onclick = () => { $('#bell em').hidden = true; open(`<h3>Notifications</h3>${notes().map(n => `<div class="row">${esc(n)}</div>`).join('') || '<p class="mute">Nothing new</p>'}`); };

function enter(name, demo) {
  isDemo = demo; user = name; S = demo ? seed() : load(name);
  const h = new Date().getHours();
  $('#greet').textContent = `Good ${h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'}, ${user}`;
  const n = notes().length, badge = $('#bell em');
  badge.textContent = n; badge.hidden = !n;
  $('#auth').hidden = true; $('#app').hidden = false; go('Dashboard');
}
$('#demo').onclick = () => enter('Demo', true);
$('#logout').onclick = () => {
  close(); document.body.classList.remove('blur');
  $('#view').innerHTML = ''; $('#app').hidden = true; $('#auth').hidden = false; scrollTo(0, 0); countUp();
};
$('#heroBal').dataset.count = balance(); // S is still the sample data here

document.querySelectorAll('.tilt').forEach(el => {
  el.onmousemove = e => { const r = el.getBoundingClientRect(); el.style.transform = `perspective(700px) rotateY(${(e.clientX - r.left - r.width/2)/14}deg) rotateX(${(r.height/2 - e.clientY + r.top)/10}deg)`; };
  el.onmouseleave = () => el.style.transform = '';
});

// opening screen, shown every time the site is loaded
setTimeout(() => { $('#auth').hidden = false; $('#splash').classList.add('done'); countUp(); }, 2400);
