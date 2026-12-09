/* ---------- Admin (staff and editors): 15 screens ---------- */
def({ flags: {}, dupes: {}, rev: {}, sylPub: false, exNotify: { 0: true, 2: true, 4: true }, blocked: {}, mq: {}, refund: null, trial: {}, payout: {}, sent: [],
  ff: { ai_tutor: true, cross_exam: true, telugu_ui: false, group_sessions: true }, audit: [] });
Object.assign(U, { adm: 'open', uq: '', ur: 'All', ingested: [], af: 'All', nt: { ch: { Push: true }, au: 'All students', title: '', msg: '' } });
const AMENU = [
  ['People', [['users', '👥', 'Users'], ['mquality', '🎓', 'Mentors'], ['ainst', '🏫', 'Institutes'], ['apayouts', '🎨', 'Creators']]],
  ['Content', [['inbox', '🚩', 'Feedback'], ['ingest', '📥', 'Ingestion'], ['review', '✅', 'Review queue'], ['sylv', '📚', 'Syllabus'], ['aexams', '📅', 'Exams']]],
  ['Money', [['payments', '💳', 'Payments']]],
  ['Growth', [['notify', '📣', 'Notify'], ['aflags', '🧪', 'Flags & A/B'], ['reports', '📈', 'Reports']]],
  ['System', [['audit', '🧾', 'Audit log']]],
];
const aback = title => back(title, '#/amenu');
const alog = (t, c) => { S.audit.unshift({ who: 'You', t, c, at: Date.now() }); S.audit = S.audit.slice(0, 30); save(); };
const row = (main, subline, right = '') => `<div class="set"><div class="grow">${main}<div class="muted" style="font-weight:500;font-size:13px">${subline}</div></div>${right}</div>`;
const decide = (cur, act, id, yes, no, yesLbl, noLbl) => cur ? `<span class="pill ${cur === 'ok' ? 'ok' : 'warn'}">${cur === 'ok' ? '✓ ' + yesLbl : noLbl}</span>` : `<button class="btn sm pri" data-act="${act}" data-v="${id}|ok">${yes}</button><button class="btn sm" data-act="${act}" data-v="${id}|no">${no}</button>`;
const chart = (list, unit = '') => { const max = Math.max(...list.map(x => x[1])); return `<div class="chart">${list.map(([d, v]) => `<div><i style="height:${v / max * 100}%"><em>${v}${unit}</em></i>${d}</div>`).join('')}</div>`; };

/* 1 · Overview */
const SIGN = [['W', 120], ['T', 138], ['F', 96], ['S', 84], ['S', 110], ['M', 162], ['T', 149]];
function admin() {
  const open = FLAGS.filter(f => !S.flags[f.id]).length;
  const alerts = [['🔁', `${DUPES.filter(d => !S.dupes[d.id]).length} possible duplicate questions`, 'ingest'], ['⏳', `${MQ.filter(m => !S.mq[m.id]).length} mentors waiting for checks`, 'mquality'],
    ['↩️', S.refund ? 'No refund requests' : '1 refund request', 'payments'], ['🚩', `${open} open feedback flags`, 'inbox']];
  return back('Admin console') + kpis([['👥', '12,480', 'Users'], ['🟢', '3,210', 'Active today'], ['🚩', open, 'Open flags'], ['💳', '₹42.3k', 'Revenue today']]) + `
  <div class="grid g2">
    <section class="card"><h3>⚠️ Needs attention</h3><div>${alerts.map(([e, t, r]) => `<a class="set" href="#/${r}"><div class="emo sm">${e}</div><div class="grow">${t}</div>${ic('right', 18)}</a>`).join('')}</div></section>
    <section class="card"><div class="card-h"><h3>Sign-ups</h3><span class="pill">7 days</span></div>${chart(SIGN)}</section>
  </div>
  <a class="btn" style="align-self:flex-start" href="#/amenu">${ic('grid', 18)} All admin screens</a>`;
}
function amenu() {
  return back('All screens', '#/admin') + AMENU.map(([h, l]) => `<h3 class="sec-t">${h}</h3><div class="grid g4">${l.map(([r, e, n]) => `<a class="tile mtile" href="#/${r}"><div class="emo">${e}</div>${n}</a>`).join('')}</div>`).join('');
}

/* 2 · Feedback inbox */
const FLAGS = [
  { id: 'f1', e: '⚠️', c: 'Wrong answer', t: 'Tropic of Cancer question: option wording unclear', by: 'Sravya' },
  { id: 'f2', e: '🔁', c: 'Possible duplicate', t: 'Article 32 question appears twice in Polity set 3', by: 'System' },
  { id: 'f3', e: '✏️', c: 'Typo', t: '“Kakatiya” misspelt in flashcard 6', by: 'Mahesh' },
  { id: 'f4', e: '📅', c: 'Outdated', t: 'Repo rate figure needs the latest value', by: 'Divya' },
  { id: 'f5', e: '💡', c: 'Idea', t: 'Add Telugu explanations to every question', by: 'Ravi' },
];
function inbox() {
  const open = FLAGS.filter(f => !S.flags[f.id]), closed = FLAGS.filter(f => S.flags[f.id]), list = U.adm === 'open' ? open : closed;
  return aback('Feedback') + `
  <div class="seg" style="align-self:flex-start"><button class="${U.adm === 'open' ? 'on' : ''}" data-act="adm" data-v="open">Open ${open.length ? `<span class="badge">${open.length}</span>` : ''}</button><button class="${U.adm === 'closed' ? 'on' : ''}" data-act="adm" data-v="closed">Closed</button></div>
  ${list.length ? list.map(f => `<section class="card mist"><div class="emo">${f.e}</div><div class="grow">${f.t}<small>${f.c} · ${f.by}</small></div>
    ${S.flags[f.id] ? `<span class="pill ${S.flags[f.id] === 'done' ? 'ok' : ''}">${S.flags[f.id] === 'done' ? '✓ Resolved' : 'Dismissed'}</span><button class="btn sm ghost" data-act="flag" data-v="${f.id}|">Undo</button>`
      : `<button class="btn sm pri" data-act="flag" data-v="${f.id}|done">Resolve</button><button class="btn sm" data-act="flag" data-v="${f.id}|no">Dismiss</button>`}</section>`).join('')
    : `<section class="card"><div class="empty"><b>${U.adm === 'open' ? '🎉' : '📭'}</b><h2>${U.adm === 'open' ? 'Inbox zero' : 'Nothing closed yet'}</h2></div></section>`}`;
}

/* 3 · Content ingestion */
const BATCHES = [['📘', 'Polity PYQs 2024', 120, 'Parsed', 'ok'], ['💹', 'Group II Economy', 85, '3 duplicates', 'warn'], ['🧩', 'SI Reasoning set', 60, 'Processing', '']];
const DUPES = [
  { id: 'u1', a: 'Which Article lets you go straight to the Supreme Court to enforce Fundamental Rights?', b: 'Under which Article can a citizen directly approach the Supreme Court for Fundamental Rights?', m: 94 },
  { id: 'u2', a: 'Who sets the repo rate?', b: 'The repo rate in India is decided by…', m: 88 },
  { id: 'u3', a: 'GST came into force in…', b: 'In which year was GST launched in India?', m: 91 },
];
function ingest() {
  const left = DUPES.filter(d => !S.dupes[d.id]).length;
  return aback('Content ingestion') + `
  <section class="card" style="flex-direction:row;align-items:center;gap:14px;flex-wrap:wrap"><div class="emo">📥</div><div class="grow"><b>Add questions</b><div class="muted" style="font-size:14px">CSV, PDF or a past paper. Duplicates are found for you.</div></div><button class="btn pri" data-act="upload">Upload a file</button></section>
  <section class="card"><h3>Batches</h3><div>${[...U.ingested, ...BATCHES].map(([e, n, q, st, c]) => `<div class="set"><div class="emo sm">${e}</div><div class="grow">${n}<div class="muted" style="font-weight:500;font-size:13px">${q} questions</div></div><span class="pill ${c}">${st}</span></div>`).join('')}</div></section>
  <section class="card"><div class="card-h"><h3>🔁 Possible duplicates</h3><span class="pill ${left ? 'warn' : 'ok'}">${left} left</span></div>
    <div>${DUPES.map(d => `<div class="dupe"><div class="pair"><p>${d.a}</p><p>${d.b}</p></div><div class="row"><span class="pill">${d.m}% alike</span><div class="grow"></div>
      ${S.dupes[d.id] ? `<span class="pill ok">${S.dupes[d.id] === 'ok' ? '✓ Merged' : 'Kept both'}</span>` : `<button class="btn sm pri" data-act="dupe" data-v="${d.id}|ok">Merge</button><button class="btn sm" data-act="dupe" data-v="${d.id}|no">Keep both</button>`}</div></div>`).join('')}</div></section>`;
}

/* 4 · Review queue */
const REVQ = [{ id: 'r1', n: 'Inflation basics', by: 'Ananya S.', s: 'economy', q: 12 }, { id: 'r2', n: 'Kakatiya quick 10', by: 'Farhan M.', s: 'history', q: 10 }, { id: 'r3', n: 'Rivers of Telangana', by: 'Sravya', s: 'geo', q: 10 }];
function review() {
  return aback('Review queue') + `<div class="chips">${['A source for every answer', 'Short, clear options', 'Explanation under 40 words'].map(t => `<span class="pill ok">✓ ${t}</span>`).join('')}</div>
  ${REVQ.map(r => `<section class="card mist"><div class="emo">${sub(r.s).e}</div><div class="grow">${r.n}<small>${r.q} Qs · by ${r.by}</small></div>${decide(S.rev[r.id], 'rev', r.id, 'Approve', 'Send back', 'Approved', '↩ Sent back')}</section>`).join('')}`;
}

/* 5 · Syllabus versions */
function sylv() {
  const p = S.sylPub, V = [['v3.3', 'TGPSC Group I', p ? 'Live' : 'Draft', p ? 'Today' : 'Not published'], ['v3.2', 'TGPSC Group I', p ? 'Archived' : 'Live', '12 Nov 2026'], ['v2.0', 'UPSC CSE', 'Live', '1 Sep 2026'], ['v1.4', 'Telangana SI', 'Live', '20 Aug 2026']];
  return aback('Syllabus versions') + `<div class="grid g2">
    <section class="card"><h3>Versions</h3><div>${V.map(([v, n, st, d]) => `<div class="set"><span class="pill pri num">${v}</span><div class="grow">${n}<div class="muted" style="font-weight:500;font-size:13px">${d}</div></div><span class="pill ${st === 'Live' ? 'ok' : st === 'Draft' ? 'warn' : ''}">${st}</span></div>`).join('')}</div></section>
    <section class="card"><h3>What changes in v3.3</h3><div>${[['➕', '4 topics added', 'ok'], ['➖', '1 topic removed', 'bad'], ['✏️', '2 topics renamed', 'warn']].map(([e, t, c]) => `<div class="set"><span class="pill ${c}">${e}</span><div class="grow">${t}</div></div>`).join('')}</div>
      <div class="row"><button class="btn" data-act="csvImport">📄 Import CSV</button>${p ? '<span class="pill ok">✓ Published</span>' : '<button class="btn pri" data-act="sylPub">Publish v3.3</button>'}</div></section>
  </div>`;
}

/* 6 · Exams & dates */
function aexams() {
  return aback('Exams & dates') + `<section class="card tl">${EXAMS.map((e, i) => { const dt = new Date(e.d); return `<div class="ev"><div class="date"><b>${dt.getDate()}</b><small>${dt.toLocaleDateString('en-IN', { month: 'short' })}</small></div>
    <div class="grow">${e.n}<div class="muted" style="font-weight:500;font-size:13px">${daysTo(e.d)} days · ${dt.getFullYear()}</div></div><span aria-hidden="true">🔔</span><button class="switch ${S.exNotify[i] ? 'on' : ''}" data-act="exNotify" data-v="${i}" aria-label="Reminders for ${e.s}"></button></div>`; }).join('')}</section>
  <span class="muted" style="font-size:13px">Dates are placeholders until the official notification. 🔔 sends reminders to students of that exam.</span>`;
}

/* 7 · Users */
const USERS = [['Asha R.', 'Student', 'Group I'], ['Ravi K.', 'Mentor', 'Polity'], ['Ananya S.', 'Mentor', 'Economy'], ['Sravya', 'Student', 'UPSC CSE'], ['Mahesh', 'Student', 'Telangana SI'], ['Farhan M.', 'Creator', 'TS History'], ['Divya', 'Student', 'Group II'], ['Kiran', 'Staff', 'Editor']];
function users() {
  const q = U.uq.trim().toLowerCase(), list = USERS.filter(u => U.ur === 'All' || u[1] === U.ur);
  return aback('Users') + `<input class="input" id="uq" placeholder="🔍 Search by name" value="${esc(U.uq)}" autocomplete="off">
  <div class="chips">${['All', 'Student', 'Mentor', 'Creator', 'Staff'].map(r => `<button class="chip ${U.ur === r ? 'on' : ''}" data-act="ur" data-v="${r}">${r}</button>`).join('')}</div>
  <section class="card"><div>${list.map(([n, r, x]) => { const b = S.blocked[n]; return `<div class="set urow" data-n="${esc(n.toLowerCase())}" ${q && !n.toLowerCase().includes(q) ? 'hidden' : ''}><div class="avatar sm">${n.split(' ').map(w => w[0]).join('').slice(0, 2)}</div>
    <div class="grow">${n}<div class="muted" style="font-weight:500;font-size:13px">${r} · ${x}</div></div>${b ? '<span class="pill bad">Blocked</span>' : ''}<button class="btn sm ${b ? '' : 'ghost'}" data-act="block" data-v="${esc(n)}">${b ? 'Unblock' : 'Block'}</button></div>`; }).join('')}</div></section>`;
}

/* 8 · Mentors & quality */
const MQ = [{ id: 'q1', n: 'Lakshmi P.', s: '🌏 Geography', st: 'ID and degree uploaded' }, { id: 'q2', n: 'Arjun T.', s: '🧩 Reasoning', st: 'Demo session done' }];
const MROWS = [['Ravi K.', '⚖️ Polity', 4.9, 42, 0], ['Ananya S.', '💹 Economy', 4.8, 35, 0], ['Farhan M.', '🏰 TS History', 4.4, 18, 2]];
function mquality() {
  return aback('Mentors & quality') + `
  <section class="card"><div class="card-h"><h3>⏳ Waiting for checks</h3><span class="pill warn">${MQ.filter(m => !S.mq[m.id]).length}</span></div>
    <div>${MQ.map(m => row(m.n, `${m.s} · ${m.st}`, decide(S.mq[m.id], 'mq', m.id, 'Approve', 'Reject', 'Approved', 'Rejected'))).join('')}</div></section>
  <section class="card"><h3>Mentor quality</h3><div>${MROWS.map(([n, s, r, ss, f]) => row(n, `${s} · ${ss} sessions`, `<span class="pill warn">★ ${r}</span>${f ? `<span class="pill bad">🚩 ${f}</span>` : '<span class="pill ok">✓ Clean</span>'}`)).join('')}</div>
    <span class="muted" style="font-size:13px">Each week, 2 random answers per mentor are checked again.</span></section>`;
}

/* 9 · Payments & refunds */
const TX = [['#T-2291', 'Asha R.', 'Mentor session', 499, 'Paid'], ['#T-2290', 'Vision Academy', '300 seats', 29700, 'Paid'], ['#T-2289', 'Mahesh', 'Mock board', 999, 'Failed'], ['#T-2288', 'Divya', 'Group session', 149, 'Paid']];
function payments() {
  return aback('Payments') + kpis([['💳', '₹42.3k', 'Today'], ['✅', '96%', 'Success rate'], ['↩️', S.refund ? 0 : 1, 'Refunds pending'], ['⚠️', 3, 'Failed today']]) + `
  ${S.refund ? '' : `<section class="card" style="flex-direction:row;align-items:center;gap:14px;flex-wrap:wrap"><div class="emo">↩️</div><div class="grow"><b>Refund request · ₹499</b><div class="muted" style="font-size:14px">Sravya · the mentor didn’t join the session</div></div><button class="btn sm pri" data-act="refund" data-v="ok">Approve refund</button><button class="btn sm" data-act="refund" data-v="no">Decline</button></section>`}
  <section class="card"><h3>Recent payments</h3><div>${TX.map(([id, w, x, a, st]) => row(w, `${id} · ${x}`, `<b class="num">${inr(a)}</b><span class="pill ${st === 'Paid' ? 'ok' : 'bad'}">${st}</span>`)).join('')}</div></section>`;
}

/* 10 · Institutes */
const INSTS = [{ id: 'i1', n: 'Vision Academy', c: 'Hyderabad', u: 240, s: 300, st: 'Active' }, { id: 'i2', n: 'Sigma IAS', c: 'Warangal', u: 120, s: 150, st: 'Active' }, { id: 'i3', n: 'Bright Path', c: 'Karimnagar', u: 60, s: 100, st: 'Trial' }];
function ainst() {
  return aback('Institutes') + `<div class="grid g3">${INSTS.map(x => `<section class="card" style="gap:12px"><div class="card-h"><h3>${x.n}</h3><span class="pill ${x.st === 'Active' ? 'ok' : 'warn'}">${x.st}</span></div>
    <span class="muted" style="font-size:14px">📍 ${x.c}</span><div class="bar"><span style="width:${x.u / x.s * 100}%"></span></div><span class="num" style="font-weight:600;font-size:14px">${x.u} / ${x.s} seats</span>
    ${x.st === 'Trial' ? (S.trial[x.id] ? '<span class="pill ok" style="align-self:flex-start">✓ Trial +14 days</span>' : `<button class="btn sm" style="align-self:flex-start" data-act="trial" data-v="${x.id}">Extend trial</button>`) : ''}</section>`).join('')}</div>`;
}

/* 11 · Creators & payouts */
const CREAT = [{ id: 'c1', n: 'Farhan M.', sets: 3, l: 1240, due: 8680 }, { id: 'c2', n: 'Ananya S.', sets: 2, l: 860, due: 3770 }, { id: 'c3', n: 'Sravya', sets: 1, l: 120, due: 540 }];
function apayouts() {
  return aback('Creators & payouts') + `<section class="card"><div class="card-h"><h3>This month</h3><span class="pill pri">Creators keep 70%</span></div>
    <div>${CREAT.map(c => row(c.n, `${c.sets} sets · ${c.l} learners`, `<b class="num">${inr(c.due)}</b>${S.payout[c.id] ? '<span class="pill ok">✓ Paid</span>' : `<button class="btn sm pri" data-act="pay" data-v="${c.id}">Pay</button>`}`)).join('')}</div></section>`;
}

/* 12 · Notifications */
const SENT0 = [['Group I mock this Sunday', 'Group I', 'Push + WhatsApp'], ['New PYQs added', 'All students', 'Push']];
function notify() {
  const n = U.nt;
  return aback('Notifications') + `<div class="grid g2">
    <section class="card"><h3>📣 New message</h3>
      <div class="chips">${['Push', 'SMS', 'WhatsApp', 'Email'].map(c => `<button class="chip ${n.ch[c] ? 'on' : ''}" data-act="ntCh" data-v="${c}">${c}</button>`).join('')}</div>
      <div class="chips">${['All students', 'Group I', 'UPSC CSE', 'Inactive 7 days'].map(a => `<button class="chip ${n.au === a ? 'on' : ''}" data-act="ntAu" data-v="${a}">${a}</button>`).join('')}</div>
      <input class="input" id="ntTitle" placeholder="Title" maxlength="40" value="${esc(n.title)}">
      <textarea class="input" id="ntMsg" style="min-height:100px" placeholder="Message" maxlength="160">${esc(n.msg)}</textarea>
      <button class="btn pri" style="align-self:flex-start" data-act="ntSend">Send</button></section>
    <section class="card" style="align-items:center"><h3 style="align-self:flex-start">Preview</h3>
      <div class="phone"><div class="notif"><b>TestNova · now</b><strong id="ntPT">${esc(n.title) || 'Title'}</strong><span id="ntPM">${esc(n.msg) || 'Your message shows here.'}</span></div></div></section>
  </div>
  <section class="card"><h3>Sent</h3><div>${[...S.sent, ...SENT0].map(([t, a, c]) => row(esc(t), `${esc(a)} · ${esc(c)}`, '<span class="pill ok">✓ Sent</span>')).join('')}</div></section>`;
}

/* 13 · Feature flags & A/B tests */
const FF = [['ai_tutor', '✨ AI tutor answers'], ['cross_exam', '🔀 Cross-exam diagnostic'], ['telugu_ui', '🗣️ Telugu interface'], ['group_sessions', '👥 Group mentor sessions']];
const AB = [['Onboarding: 6 vs 8 steps', 61, 67, 'B wins · +6% finish'], ['Quiz: hint button', 48, 51, 'Running · day 4']];
function aflags() {
  return aback('Flags & A/B tests') + `<div class="grid g2">
    <section class="card"><h3>Feature flags</h3><div>${FF.map(([k, n]) => `<div class="set"><div class="grow">${n}<div class="muted" style="font-weight:500;font-size:13px">${k}</div></div><button class="switch ${S.ff[k] ? 'on' : ''}" data-act="ff" data-v="${k}" aria-label="${n}"></button></div>`).join('')}</div></section>
    <section class="card"><h3>A/B tests</h3>${AB.map(([n, a, b, st]) => `<div style="display:flex;flex-direction:column;gap:8px"><div class="card-h"><b>${n}</b><span class="pill ${st.startsWith('B wins') ? 'ok' : 'pri'}">${st}</span></div>
      <div class="sbar"><span class="n">A</span><div class="bar"><span style="width:${a}%;background:var(--ink3)"></span></div><b class="num">${a}%</b></div>
      <div class="sbar"><span class="n">B</span><div class="bar"><span style="width:${b}%"></span></div><b class="num">${b}%</b></div></div>`).join('')}</section>
  </div>`;
}

/* 14 · Reports */
const DAU = [['W', 2.9], ['T', 3.1], ['F', 2.6], ['S', 2.2], ['S', 2.4], ['M', 3.3], ['T', 3.2]];
function reports() {
  return aback('Reports') + `<section class="card"><div class="card-h"><h3>Coming back</h3><button class="btn sm" data-act="exportR">${ic('down', 16)} Export CSV</button></div>
    <div class="rings">${[['Next day', .62], ['After 7 days', .41], ['After 30 days', .28]].map(([l, v]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:8px">${ring(v, 96, 9, 'var(--pri)', 'var(--soft2)', `<b class="num" style="font-size:22px">${Math.round(v * 100)}%</b>`)}<span class="muted" style="font-size:13px;font-weight:600">${l}</span></div>`).join('')}</div></section>
  <div class="grid g2">
    <section class="card"><div class="card-h"><h3>Daily active users</h3><span class="pill">thousands</span></div>${chart(DAU, 'k')}</section>
    <section class="card"><div class="card-h"><h3>Accuracy by subject</h3><span class="pill">All students</span></div>
      ${SUBJ.map(s => `<div class="sbar"><span class="n">${s.e} ${s.n}</span><div class="bar"><span style="width:${s.acc}%"></span></div><b class="num">${s.acc}%</b></div>`).join('')}</section>
  </div>`;
}

/* 15 · Audit log */
const AUD0 = [['Kiran', 'Approved the set “TS History quick 15”', 'Content', '2h ago'], ['Admin', 'Refunded ₹149 to Divya', 'Payments', 'Yesterday'], ['Kiran', 'Merged 2 duplicate questions', 'Content', 'Yesterday'], ['Admin', 'Blocked a spam account', 'Users', '2 days ago']];
const ACAT = { Content: '📚', Users: '👥', Payments: '💳', Growth: '📣' };
function audit() {
  const rows = [...S.audit.map(a => [a.who, a.t, a.c, ago(a.at)]), ...AUD0].filter(r => U.af === 'All' || r[2] === U.af);
  return aback('Audit log') + `<div class="chips">${['All', ...Object.keys(ACAT)].map(c => `<button class="chip ${U.af === c ? 'on' : ''}" data-act="af" data-v="${c}">${c}</button>`).join('')}</div>
  <section class="card"><div>${rows.length ? rows.map(([w, t, c, when]) => `<div class="set"><div class="emo sm">${ACAT[c]}</div><div class="grow">${esc(t)}<div class="muted" style="font-weight:500;font-size:13px">${esc(w)} · ${when}</div></div><span class="pill">${c}</span></div>`).join('') : '<div class="empty"><b>📭</b>Nothing here yet</div>'}</div></section>`;
}

Object.assign(ROUTES, { admin, amenu, inbox, ingest, review, sylv, aexams, users, mquality, payments, ainst, apayouts, notify, aflags, reports, audit });
Object.assign(NAMES, { admin: 'Admin console', amenu: 'Admin screens', inbox: 'Feedback inbox', ingest: 'Content ingestion', review: 'Review queue', sylv: 'Syllabus versions', aexams: 'Exams & dates', mquality: 'Mentors & quality', ainst: 'Institutes', apayouts: 'Creators & payouts', aflags: 'Flags & A/B tests', audit: 'Audit log' });
Object.assign(ACT, {
  adm: v => { U.adm = v; },
  flag: v => { const [id, st] = v.split('|'); if (st) { S.flags[id] = st; alog(`${st === 'done' ? 'Resolved' : 'Dismissed'} a feedback flag`, 'Content'); } else delete S.flags[id]; save(); if (st) toast(st === 'done' ? 'Resolved ✓' : 'Dismissed'); },
  upload: () => { U.ingested.unshift(['📄', 'New upload ' + (U.ingested.length + 1), 40, 'Processing', '']); alog('Uploaded a question file', 'Content'); toast('File added (demo)'); },
  dupe: v => { const [id, st] = v.split('|'); S.dupes[id] = st; alog(st === 'ok' ? 'Merged 2 duplicate questions' : 'Kept 2 similar questions', 'Content'); toast(st === 'ok' ? 'Merged ✓' : 'Kept both'); },
  rev: v => { const [id, st] = v.split('|'); S.rev[id] = st; const r = REVQ.find(x => x.id === id); alog(`${st === 'ok' ? 'Approved' : 'Sent back'} the set “${r.n}”`, 'Content'); toast(st === 'ok' ? 'Approved ✓' : 'Sent back to the creator'); },
  csvImport: () => { toast('Pick a CSV file (demo)'); return false; },
  sylPub: () => { S.sylPub = true; alog('Published syllabus v3.3', 'Content'); toast('v3.3 is live ✓'); },
  exNotify: v => { S.exNotify[v] = !S.exNotify[v]; save(); },
  ur: v => { U.ur = v; },
  block: v => { S.blocked[v] = !S.blocked[v]; alog(`${S.blocked[v] ? 'Blocked' : 'Unblocked'} ${v}`, 'Users'); toast(S.blocked[v] ? 'Blocked' : 'Unblocked'); },
  mq: v => { const [id, st] = v.split('|'); S.mq[id] = st; const m = MQ.find(x => x.id === id); alog(`${st === 'ok' ? 'Approved' : 'Rejected'} mentor ${m.n}`, 'Users'); toast(st === 'ok' ? 'Mentor approved ✓' : 'Rejected'); },
  refund: v => { S.refund = v; alog(v === 'ok' ? 'Refunded ₹499 to Sravya' : 'Declined a refund request', 'Payments'); toast(v === 'ok' ? 'Refund sent ✓' : 'Declined'); },
  trial: v => { S.trial[v] = true; alog('Extended a trial by 14 days', 'Users'); toast('Trial extended ✓'); },
  pay: v => { S.payout[v] = true; const c = CREAT.find(x => x.id === v); alog(`Paid ${inr(c.due)} to ${c.n}`, 'Payments'); toast('Payout sent ✓'); },
  ntCh: v => { U.nt.ch[v] = !U.nt.ch[v]; },
  ntAu: v => { U.nt.au = v; },
  ntSend: () => {
    const n = U.nt, ch = Object.keys(n.ch).filter(k => n.ch[k]);
    if (!n.title.trim()) { toast('Add a title first'); $('#ntTitle').focus(); return false; }
    if (!ch.length) { toast('Pick at least one channel'); return false; }
    S.sent.unshift([n.title.trim(), n.au, ch.join(' + ')]); S.sent = S.sent.slice(0, 10); alog(`Sent “${n.title.trim()}” to ${n.au}`, 'Growth'); n.title = ''; n.msg = ''; save(); toast('Sent ✓');
  },
  ff: v => { S.ff[v] = !S.ff[v]; alog(`Turned ${S.ff[v] ? 'on' : 'off'} ${v}`, 'Growth'); },
  af: v => { U.af = v; },
  exportR: () => { toast('Report downloaded (demo)'); return false; },
});
Object.assign(INPUT, {
  uq: v => { U.uq = v; const q = v.trim().toLowerCase(); document.querySelectorAll('.urow').forEach(r => { r.hidden = !!q && !r.dataset.n.includes(q); }); },
  ntTitle: v => { U.nt.title = v; const el = $('#ntPT'); if (el) el.textContent = v || 'Title'; },
  ntMsg: v => { U.nt.msg = v; const el = $('#ntPM'); if (el) el.textContent = v || 'Your message shows here.'; },
});
