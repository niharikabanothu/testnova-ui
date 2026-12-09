/* ---------- Mentor: workspace (sessions, grouped doubts), Mains evaluation console, verification profile ---------- */
def({ evalDone: {}, mAvail: {}, mVer: {}, mSubs: { polity: true, history: true }, mRate: 499, mGroup: {} });
Object.assign(U, { ev: null, evSeg: 'todo' });
const MNAV = [['mentor', '🏠 Workspace'], ['evaluate', '✍️ Evaluate'], ['verify', '🪪 Profile']];
const MNAME = 'Ravi K.';
const MSESS = [{ t: '18:00', k: 'Group', n: 'Polity doubts · Art 32 vs 226', p: 8 }, { t: '19:30', k: '1:1', n: 'Asha · Mains answer review', p: 1 }, { t: '21:00', k: 'Group', n: 'Economy · Inflation basics', p: 12 }];
const DOUBTS = [{ id: 'd1', e: '⚖️', n: 'Art 32 vs Art 226', c: 7 }, { id: 'd2', e: '💹', n: 'Repo vs reverse repo', c: 5 }, { id: 'd3', e: '🌏', n: 'Tropic of Cancer states', c: 3 }];
const EVALS = [
  { id: 'e1', n: 'Asha', ex: 'Group I', w: 152, due: 'Today', q: 'Why is Article 32 called the “heart and soul” of the Constitution?',
    a: ['Article 32 lets a citizen go straight to the Supreme Court when a Fundamental Right is violated.', 'Dr Ambedkar called it the heart and soul of the Constitution, because rights without a remedy mean little.', 'The Court can issue writs such as habeas corpus, mandamus and certiorari.', 'Its use can be suspended only during a national emergency.', 'So Article 32 turns rights on paper into rights in practice.'] },
  { id: 'e2', n: 'Mahesh', ex: 'UPSC CSE', w: 148, due: 'Today', q: 'How does the RBI try to control inflation?',
    a: ['The RBI’s Monetary Policy Committee sets the repo rate.', 'When inflation is high, it raises the rate so loans cost more.', 'People and firms then borrow and spend less, which cools prices.', 'It also uses tools like the cash reserve ratio.', 'But food price shocks are hard to fix with interest rates alone.'] },
  { id: 'e3', n: 'Divya', ex: 'Group II', w: 160, due: 'Tomorrow', q: 'What was the importance of the 1969 Telangana movement?',
    a: ['The 1969 movement was led mainly by students and employees.', 'It demanded a separate Telangana state and fair jobs for local people.', 'Many young people lost their lives in the protests.', 'It did not create a new state then, but it kept the demand alive.', 'This memory shaped the later movement that led to statehood in 2014.'] },
];
const RUB = ['Structure', 'Content', 'Examples', 'Conclusion'];
const VSTEPS = [['🪪', 'ID proof', 'Upload'], ['🎓', 'Degree or rank proof', 'Upload'], ['🎥', 'Demo session', 'Book slot'], ['🗣️', 'Short call with our team', 'Schedule']];

function mentor() {
  const pend = EVALS.filter(x => !S.evalDone[x.id]).length;
  return back(`${greet()}, ${MNAME.split(' ')[0]} 👋`) + subnav(MNAV) + kpis([['📅', 9, 'Sessions this week'], ['👥', 46, 'Students'], ['⭐', '4.9', 'Rating'], ['✍️', pend, 'To evaluate']]) + `
  <div class="grid g2">
    <section class="card"><div class="card-h"><h3>Today</h3><span class="pill pri">${MSESS.length} sessions</span></div>
      <div>${MSESS.map(s => `<div class="task"><div class="emo">${s.k === 'Group' ? '👥' : '🙋'}</div><div class="t">${s.n}<small>${s.t} · ${s.k} · ${s.p} ${s.p > 1 ? 'students' : 'student'}</small></div><button class="btn sm pri" data-act="msStart" data-v="${s.t}" aria-label="Start ${s.t} session">${ic('play', 16)}</button></div>`).join('')}</div></section>
    <section class="card"><div class="card-h"><h3>Grouped doubts</h3><span class="pill warn">${DOUBTS.reduce((a, d) => a + d.c, 0)} asks</span></div>
      <div>${DOUBTS.map(d => `<div class="set"><div class="emo sm">${d.e}</div><div class="grow">${d.n}<div class="muted" style="font-weight:500;font-size:13px">${d.c} students asked</div></div>${S.mGroup[d.id] ? '<span class="pill ok">✓ 18:00 session</span>' : `<button class="btn sm" data-act="mGroup" data-v="${d.id}">Add to session</button>`}</div>`).join('')}</div></section>
  </div>
  <div class="grid g2">
    <section class="card"><h3>🗓️ Availability</h3><div class="chips">${WD.map((w, i) => `<button class="chip ${S.mAvail[i] === false ? '' : 'on'}" data-act="mAvail" data-v="${i}">${w}</button>`).join('')}</div><span class="muted" style="font-size:13px">Evenings, 6 to 10 PM, on the days you pick</span></section>
    <section class="card"><div class="card-h"><h3>💰 Earnings</h3><span class="pill ok">Paid on the 5th</span></div>
      <div class="row" style="justify-content:space-around"><div class="kpi"><b class="num">₹18,400</b><span>This month</span></div><div class="kpi"><b class="num">₹4,200</b><span>Pending</span></div></div></section>
  </div>`;
}

function evaluate() {
  const e = U.ev && EVALS.find(x => x.id === U.ev.id);
  if (!e) {
    const todo = EVALS.filter(x => !S.evalDone[x.id]), list = U.evSeg === 'done' ? EVALS.filter(x => S.evalDone[x.id]) : todo;
    return back('Evaluate', '#/mentor') + subnav(MNAV) + `
    <div class="seg" style="align-self:flex-start"><button class="${U.evSeg === 'todo' ? 'on' : ''}" data-act="evSeg" data-v="todo">⏳ To do ${todo.length ? `<span class="badge">${todo.length}</span>` : ''}</button><button class="${U.evSeg === 'done' ? 'on' : ''}" data-act="evSeg" data-v="done">✓ Done</button></div>
    ${list.length ? `<div class="grid g2">${list.map(x => { const d = S.evalDone[x.id]; return `<section class="card" style="gap:12px">
      <div class="row"><span class="pill pri">${x.ex}</span><span class="pill">${x.w} words</span>${d ? `<span class="pill ok num">${d.s}/20</span>` : `<span class="pill ${x.due === 'Today' ? 'warn' : ''}">Due ${x.due.toLowerCase()}</span>`}</div>
      <h3>${x.q}</h3><div class="row"><span class="muted">🙋 ${x.n}</span><div class="grow"></div><button class="btn sm ${d ? '' : 'pri'}" data-act="evOpen" data-v="${x.id}">${d ? 'View' : 'Evaluate'}</button></div></section>`; }).join('')}</div>`
      : `<section class="card"><div class="empty"><b>${U.evSeg === 'done' ? '📭' : '🎉'}</b><h2>${U.evSeg === 'done' ? 'Nothing done yet' : 'All answers checked'}</h2></div></section>`}`;
  }
  const ev = U.ev, tot = RUB.reduce((a, r) => a + (ev.sc[r] || 0), 0), all = RUB.every(r => ev.sc[r]), done = S.evalDone[e.id];
  return `<div class="back"><button class="iconbtn" data-act="evClose" aria-label="Back to the list">${ic('back')}</button><h1 class="grow">Evaluate</h1><span class="pill">🙋 ${e.n} · ${e.ex}</span></div>
  <div class="grid g-hero" style="grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)">
    <section class="card"><h3>${e.q}</h3>
      <div class="chips"><span class="pill ok">👍 Good</span><span class="pill warn">✏️ Fix</span><span class="muted" style="font-size:13px">${done ? 'Marked lines' : 'Tap a line to mark it'}</span></div>
      <div class="answer">${e.a.map((s, i) => `<button class="sent ${ev.m[i] || ''}" data-act="evMark" data-v="${i}" ${done ? 'disabled' : ''}>${esc(s)}</button>`).join(' ')}</div></section>
    <section class="card"><div class="card-h"><h3>Rubric</h3><span class="pill pri num">${tot}/20</span></div>
      <div>${RUB.map(r => `<div class="set"><div class="grow">${r}</div><div class="dots5">${[1, 2, 3, 4, 5].map(n => `<button class="${(ev.sc[r] || 0) >= n ? 'on' : ''}" data-act="evScore" data-v="${r}|${n}" aria-label="${r} ${n} of 5" ${done ? 'disabled' : ''}></button>`).join('')}</div></div>`).join('')}</div>
      <textarea class="input" id="evNote" style="min-height:100px" placeholder="One line of feedback for ${e.n}…" ${done ? 'disabled' : ''}>${esc(ev.note)}</textarea>
      ${done ? '<span class="pill ok" style="align-self:flex-start">✓ Sent to the student</span>' : `<button class="btn pri" data-act="evSubmit" ${all ? '' : 'disabled'}>Send feedback</button>`}</section>
  </div>`;
}

function verify() {
  const dn = VSTEPS.filter((s, i) => S.mVer[i]).length, ok = dn === VSTEPS.length;
  return back('Profile', '#/mentor') + subnav(MNAV) + `
  <section class="card" style="flex-direction:row;align-items:center;gap:16px;${ok ? 'background:var(--ok-s)' : ''}">${ring(dn / VSTEPS.length, 72, 8, ok ? 'var(--ok)' : 'var(--pri)', 'var(--soft2)', `<b class="num" style="font-size:16px">${dn}/${VSTEPS.length}</b>`)}
    <div class="grow"><h2>${ok ? '✓ Verified mentor' : 'Verification in progress'}</h2><span class="muted">${ok ? 'Students can now book you.' : 'Finish the steps to go live.'}</span></div></section>
  <section class="card"><h3>Steps</h3><div>${VSTEPS.map(([e, n, b], i) => `<div class="set"><div class="emo sm">${e}</div><div class="grow">${n}</div>${S.mVer[i] ? '<span class="pill ok">✓ Done</span>' : `<button class="btn sm pri" data-act="mVer" data-v="${i}">${b}</button>`}</div>`).join('')}</div></section>
  <div class="grid g2">
    <section class="card"><h3>📚 I teach</h3><div class="chips">${SUBJ.map(s => `<button class="chip ${S.mSubs[s.id] ? 'on' : ''}" data-act="mSub" data-v="${s.id}">${s.e} ${s.n}</button>`).join('')}</div></section>
    <section class="card"><h3>💳 Session price</h3><div class="stepper"><button data-act="mRate" data-v="-50" aria-label="Lower price">−</button><b class="num" style="min-width:70px">${inr(S.mRate)}</b><button data-act="mRate" data-v="50" aria-label="Higher price">+</button></div>
      <span class="muted" style="font-size:13px">Per 1:1 session. Group sessions split the cost.</span></section>
  </div>
  <section class="card"><h3>🛡️ Quality checks</h3><div>${[['⭐', 'Average rating', '4.9'], ['⏱️', 'Replies within', '6 h'], ['🔍', 'Answers spot-checked', '2 a week']].map(([e, n, v]) => `<div class="set"><div class="emo sm">${e}</div><div class="grow">${n}</div><b class="num">${v}</b></div>`).join('')}</div></section>`;
}

Object.assign(ROUTES, { mentor, evaluate, verify });
Object.assign(NAMES, { mentor: 'Mentor workspace', verify: 'Mentor profile' });
Object.assign(ACT, {
  msStart: v => { toast(`Opening the ${v} session (demo)`); return false; },
  mGroup: v => { S.mGroup[v] = true; save(); toast('Added to the 18:00 session ✓'); },
  mAvail: v => { S.mAvail[v] = S.mAvail[v] === false; save(); },
  evSeg: v => { U.evSeg = v; },
  evOpen: v => { const d = S.evalDone[v]; U.ev = d ? { id: v, m: d.m, sc: d.sc, note: d.note } : { id: v, m: {}, sc: {}, note: '' }; U.anim = true; scrollTo(0, 0); },
  evClose: () => { U.ev = null; U.anim = true; },
  evMark: v => { const m = U.ev.m; m[v] = m[v] === 'good' ? 'fix' : m[v] === 'fix' ? '' : 'good'; },
  evScore: v => { const [r, n] = v.split('|'); U.ev.sc[r] = +n; },
  evSubmit: () => { const ev = U.ev; if (!RUB.every(r => ev.sc[r])) return false; S.evalDone[ev.id] = { s: RUB.reduce((a, r) => a + ev.sc[r], 0), m: ev.m, sc: ev.sc, note: ev.note }; save(); U.ev = null; U.anim = true; toast('Feedback sent ✓'); },
  mVer: v => { S.mVer[v] = true; save(); if (VSTEPS.every((s, i) => S.mVer[i])) toast('Verified ✓ You’re live'); },
  mSub: v => { S.mSubs[v] = !S.mSubs[v]; save(); },
  mRate: v => { S.mRate = Math.max(99, Math.min(2999, S.mRate + +v)); save(); },
});
INPUT.evNote = v => { U.ev.note = v; };
HOOK.hash.push(r => { if (r !== 'evaluate') U.ev = null; });
