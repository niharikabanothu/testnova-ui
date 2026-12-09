/* ---------- Student: the aspirant's full app ---------- */
const CARDS = [
  ['Article 32', 'Right to move the Supreme Court', '⚖️'], ['Article 21', 'Life and personal liberty', '⚖️'],
  ['Article 123', 'President’s ordinance power', '⚖️'], ['Repo rate', 'Rate at which the RBI lends to banks', '💹'],
  ['Reverse repo', 'Rate at which the RBI borrows from banks', '💹'], ['Kakatiya capital', 'Orugallu (Warangal)', '🏰'],
  ['Regur soil', 'Black soil, good for cotton', '🌏'], ['Montreal Protocol', 'Phases out ozone-depleting substances', '🌿'],
];
const MIST = [
  { id: 'm1', s: 'polity', t: 'Article 21 scope', n: 2 }, { id: 'm2', s: 'polity', t: 'Ordinance powers', n: 1 },
  { id: 'm3', s: 'polity', t: 'Art 32 vs Art 226', n: 3 }, { id: 'm4', s: 'economy', t: 'Repo vs reverse repo', n: 2 },
  { id: 'm5', s: 'geo', t: 'Tropic of Cancer states', n: 1 }, { id: 'm6', s: 'env', t: 'Ozone layer', n: 1 },
];
const mistakes = () => [...MIST, ...S.extra].filter(m => !S.resolved[m.id]);
const TASKS = [
  { id: 't1', e: '📖', t: 'Art 32 · Remedies', m: 45, go: '#/practice' },
  { id: 't2', e: '🃏', t: 'Flashcards', m: 15, go: '#/revise' },
  { id: 't3', e: '🎯', t: 'Fix 3 mistakes', m: 15, go: '#/revise/mistakes' },
  { id: 't4', e: '📰', t: 'Today’s news', m: 20, go: '#/news' },
];
const WEEK = [['W', 3.5], ['T', 3.8], ['F', 0], ['S', 4.1], ['S', 3.2], ['M', 4.4], ['T', 1.2]];
const TOPICS = {
  polity: ['Preamble', 'Fundamental Rights', 'DPSP', 'Parliament', 'President', 'Judiciary', 'Local government'],
  history: ['Kakatiyas', 'Qutb Shahis', 'Asaf Jahis', 'Telangana armed struggle', '1969 movement', 'Statehood 2014'],
  economy: ['National income', 'Inflation', 'Money & banking', 'Budget', 'GST', 'Schemes'],
  geo: ['Physiography', 'Rivers', 'Climate', 'Soils', 'Agriculture', 'Telangana geography'],
  reason: ['Series', 'Coding', 'Blood relations', 'Directions', 'Puzzles', 'Data sufficiency'],
  env: ['Ecology', 'Biodiversity', 'Protected areas', 'Climate change', 'Pollution', 'Conventions'],
};
const NEWS = [
  { id: 'n1', tag: 'Economy', e: '💹', h: 'Repo rate, in one minute', p: 'What it is, who sets it and why it moves loans.', s: 'economy' },
  { id: 'n2', tag: 'Environment', e: '🐅', h: 'Tiger reserves of Telangana', p: 'Kawal and Amrabad: where they are and why they matter.', s: 'env' },
  { id: 'n3', tag: 'Polity', e: '⚖️', h: 'Article 32 vs 226', p: 'Supreme Court or High Court? The key differences.', s: 'polity' },
  { id: 'n4', tag: 'Geography', e: '🌊', h: 'The Godavari basin', p: 'Source, tributaries and projects in one view.', s: 'geo' },
];
const MENTORS = [
  { id: 'r', i: 'RK', n: 'Ravi K.', s: '⚖️ Polity', r: 4.9, t: 'Tue 6 PM' },
  { id: 'a', i: 'AS', n: 'Ananya S.', s: '💹 Economy', r: 4.8, t: 'Wed 7 PM' },
  { id: 'f', i: 'FM', n: 'Farhan M.', s: '🏰 TS History', r: 4.7, t: 'Sat 11 AM' },
];
const POSTS = [
  { id: 'p1', i: 'SV', n: 'Sravya', t: 'Easy way to remember Articles 12–35?', l: 24, c: 8 },
  { id: 'p2', i: 'MK', n: 'Mahesh', t: 'Group I: Economy or Geography first?', l: 17, c: 12 },
  { id: 'p3', i: 'DP', n: 'Divya', t: 'Daily 20-question challenge. Who’s in?', l: 41, c: 19 },
];
const RES = [
  { id: 'x1', e: '📘', n: 'Polity notes', z: '2.4 MB' }, { id: 'x2', e: '🗺️', n: 'Telangana maps', z: '5.1 MB' },
  { id: 'x3', e: '📝', n: 'Group I past papers', z: '3.8 MB' }, { id: 'x4', e: '📊', n: 'Economy charts', z: '1.2 MB' },
];

/* ---------- Pages ---------- */
function home() {
  const ex = EXAMS[S.exam], d = daysTo(ex.d), done = TASKS.filter(t => S.done[t.id]).length, mc = mistakes().length;
  const streakDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'], todayIdx = (TODAY.getDay() + 6) % 7;
  return `
  <div class="top"><div class="grow"><div class="hi">${greet()} 👋</div><h1>${esc(S.name)}</h1></div>
    <a class="iconbtn" href="#/assistant" aria-label="Assistant" style="font-size:20px">✨</a>
    <button class="iconbtn" data-act="theme" aria-label="Switch theme">${ic(dark() ? 'sun' : 'moon')}</button>
    <a class="avatar" href="#/settings" aria-label="Profile">${esc(S.name.slice(0, 1).toUpperCase())}</a></div>
  <div class="grid g-hero">
    <section class="card count">
      <div class="ringwrap">${ring(1 - d / 365, 124, 11, '#fff', 'rgba(255,255,255,.2)', `<b class="num">${d}</b><span>days</span>`)}
        <div><small>Countdown</small><h2>${ex.n}</h2><small>${new Date(ex.d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</small></div></div>
      <div class="scroll-x exams">${EXAMS.map((e, i) => `<button class="chip ${i === S.exam ? 'on' : ''}" data-act="exam" data-v="${i}">${e.s}</button>`).join('')}</div>
    </section>
    <section class="card next">
      <div class="emo">📖</div>
      <div class="grow"><span class="lbl">Up next</span><h2>Art 32 · Remedies</h2>
        <div class="row"><span class="pill">${ic('clock', 16)} 45 min</span><span class="pill pri">⚖️ Polity</span></div></div>
      <button class="btn pri" data-act="go" data-v="polity">${ic('play', 18)} Start</button>
    </section>
  </div>
  <div class="grid g2">
    <section class="card">
      <div class="card-h"><h2>Today</h2><span class="pill ${done === TASKS.length ? 'ok' : 'pri'}">${done}/${TASKS.length}</span></div>
      <div class="bar"><span style="width:${done / TASKS.length * 100}%"></span></div>
      <div>${TASKS.map(t => `<div class="task ${S.done[t.id] ? 'done' : ''}"><a class="emo" href="${t.go}">${t.e}</a><a class="t" href="${t.go}">${t.t}<small>${t.m} min</small></a><button class="tick" data-act="task" data-v="${t.id}" aria-label="Mark done">${ic('check', 16)}</button></div>`).join('')}</div>
    </section>
    <div style="display:flex;flex-direction:column;gap:16px">
      <div class="grid g2" style="grid-template-columns:repeat(2,minmax(0,1fr))">
        <a class="tile" href="#/practice"><div class="emo">⚡</div>Quick quiz</a>
        <a class="tile" href="#/revise/mistakes"><div class="emo">🎯</div>Mistakes${mc ? `<span class="badge">${mc}</span>` : ''}</a>
        <a class="tile" href="#/revise"><div class="emo">🃏</div>Flashcards</a>
        <a class="tile" href="#/news"><div class="emo">📰</div>News</a>
      </div>
      <section class="card">
        <div class="card-h"><h3>🔥 12-day streak</h3><a class="pill" href="#/progress">Stats ${ic('right', 14)}</a></div>
        <div class="days">${streakDays.map((l, i) => `<div><i class="${i <= todayIdx ? 'on' : ''} ${i === todayIdx ? 'today' : ''}">${i < todayIdx ? '✓' : i === todayIdx ? '🔥' : ''}</i>${l}</div>`).join('')}</div>
      </section>
    </div>
  </div>`;
}

const LEV = ['Easy', 'Medium', 'Hard'];
const customPool = () => {
  const C = U.cust, anyS = Object.values(C.subs).some(Boolean), anyT = Object.values(C.tops).some(Boolean);
  const ms = mistakes(), mSub = new Set(ms.map(m => m.s)), mIds = new Set(ms.map(m => m.id));
  return Q.filter((q, i) => (!anyS || C.subs[q.s]) && (!anyT || C.tops[q.k]) && (C.lev === 'All' || LEV[i % 3] === C.lev) && (!C.mist || mIds.has('q:' + q.k) || mSub.has(q.s)));
};
function practice() {
  const cu = U.pmode === 'custom', C = U.cust, anyS = Object.values(C.subs).some(Boolean), pool = cu ? customPool() : [];
  return `
  <div class="top"><div class="grow"><h1>Practice</h1></div>
    <div class="seg"><button class="${cu ? '' : 'on'}" data-act="pmode" data-v="quick">⚡ Quick</button><button class="${cu ? 'on' : ''}" data-act="pmode" data-v="custom">🛠️ Custom</button></div></div>
  ${cu ? `<section class="card">
    <h3>Subjects</h3><div class="chips">${SUBJ.map(s => `<button class="chip ${C.subs[s.id] ? 'on' : ''}" data-act="csubj" data-v="${s.id}">${s.e} ${s.n}</button>`).join('')}</div>
    <h3>Topics <span class="muted" style="font-weight:500">(optional)</span></h3><div class="chips">${Q.filter(q => !anyS || C.subs[q.s]).map(q => `<button class="chip ${C.tops[q.k] ? 'on' : ''}" data-act="ctop" data-v="${esc(q.k)}">${q.k}</button>`).join('')}</div>
    <div class="set"><div class="grow">Level</div><div class="seg">${['All', ...LEV].map(l => `<button class="${C.lev === l ? 'on' : ''}" data-act="clev" data-v="${l}">${l}</button>`).join('')}</div></div>
    <div class="set"><div class="grow">🎯 Only my weak areas</div><button class="switch ${C.mist ? 'on' : ''}" data-act="cmist" aria-label="Only my weak areas"></button></div>
  </section>` : `<div class="grid g3">
    ${SUBJ.map(s => `<button class="subj ${U.sel === s.id ? 'on' : ''}" data-act="sel" data-v="${s.id}"><div class="emo">${s.e}</div>${s.n}<small>${s.acc}% right</small></button>`).join('')}
  </div>`}
  <section class="card">
    <div class="startbar">
      <div class="chips">${[5, 10, 15].map(n => `<button class="chip ${U.count === n ? 'on' : ''}" data-act="count" data-v="${n}">${n} Qs</button>`).join('')}</div>
      <div class="seg"><button class="${!U.timed ? 'on' : ''}" data-act="timed" data-v="0">Relaxed</button><button class="${U.timed ? 'on' : ''}" data-act="timed" data-v="1">⏱ Timed</button></div>
      <div class="grow"></div>
      ${cu ? `<span class="pill ${pool.length ? 'pri' : 'bad'}">${pool.length} Qs ready</span>` : `<span class="pill pri">${sub(U.sel).e} ${sub(U.sel).n}</span>`}
      <button class="btn pri" data-act="go" data-v="${cu ? 'custom' : U.sel}" ${cu && !pool.length ? 'disabled' : ''}>${ic('play', 18)} Start</button>
    </div>
  </section>`;
}

function makeQuiz(s) {
  const cu = s === 'custom', own = cu ? customPool() : Q.filter(q => s === 'mixed' || q.s === s), rest = cu ? [] : Q.filter(q => !own.includes(q));
  const items = [...shuffle(own), ...shuffle(rest)].slice(0, Math.min(U.count, Q.length));
  if (!items.length) return makeQuiz('mixed');
  return { s, items, i: 0, pick: null, right: 0, wrong: [], t0: Date.now(), timed: U.timed, left: items.length * 45, end: false };
}
function quiz(arg) {
  if (!U.quiz || (U.quiz.s !== arg && !U.quiz.end)) U.quiz = makeQuiz(arg || 'mixed');
  const z = U.quiz;
  if (z.end) {
    const n = z.items.length, pct = z.right / n, secs = Math.round((z.endT - z.t0) / 1000);
    const col = pct >= .7 ? 'var(--ok)' : pct >= .4 ? 'var(--warn)' : 'var(--bad)';
    return `<div class="quiz" style="margin:0 auto">
      <section class="card result">
        ${ring(pct, 170, 14, col, 'var(--soft2)', `<b>${Math.round(pct * 100)}%</b><span>score</span>`)}
        <h2>${pct >= .7 ? 'Great work! 🎉' : pct >= .4 ? 'Good effort 💪' : 'Keep going 🌱'}</h2>
        <div class="stats"><span class="pill ok">${ic('check', 16)} ${z.right}</span><span class="pill bad">${ic('x', 16)} ${n - z.right}</span><span class="pill">${ic('clock', 16)} ${fmt(secs)}</span></div>
        <div class="row" style="justify-content:center">
          <button class="btn pri" data-act="go" data-v="${z.s}">Again</button>
          ${z.wrong.length ? `<a class="btn" href="#/revise/mistakes">Review mistakes</a>` : ''}
          <a class="btn ghost" href="#/home">Home</a></div>
      </section></div>`;
  }
  const q = z.items[z.i], s = sub(q.s), n = z.items.length, ok = z.pick === q.a;
  return `<div class="quiz" style="margin:0 auto;display:flex;flex-direction:column;gap:18px">
    <div class="qtop"><a class="iconbtn" href="#/practice" aria-label="Quit">${ic('x')}</a>
      <div class="bar"><span style="width:${(z.i + (z.pick != null)) / n * 100}%"></span></div>
      <b class="num">${z.i + 1}/${n}</b>${z.timed ? `<span class="pill warn num" id="timer">${ic('clock', 16)} ${fmt(z.left)}</span>` : ''}</div>
    <section class="card qcard">
      <div class="row"><span class="pill pri">${s.e} ${s.n}</span><span class="pill">${LEV[Q.indexOf(q) % 3]}</span></div>
      <h2 class="qtext">${q.q}</h2>
      <div class="opts">${q.o.map((o, k) => {
        const c = z.pick == null ? '' : k === q.a ? 'right' : k === z.pick ? 'wrong' : '';
        return `<button class="opt ${c}" data-act="pick" data-v="${k}" ${z.pick != null ? 'disabled' : ''}><i>${c === 'right' ? '✓' : c === 'wrong' ? '✗' : 'ABCD'[k]}</i>${o}</button>`;
      }).join('')}</div>
      ${z.pick != null ? `<div class="explain ${ok ? '' : 'bad'}"><b>${ok ? '✓ Correct' : '✗ Not quite'}</b><span>${q.x}</span></div>
        <button class="btn pri wide" data-act="next">${z.i + 1 < n ? 'Next' : 'See result'} ${ic('arrow', 18)}</button>` : ''}
    </section></div>`;
}

function revise(arg) {
  if (arg === 'mistakes') U.seg = 'mist'; else if (arg === 'cards') U.seg = 'cards';
  const ms = mistakes();
  let body;
  if (U.seg === 'cards') {
    if (U.card >= CARDS.length) body = `<section class="card"><div class="empty"><b>🎉</b><h2>All cards done</h2><button class="btn pri" data-act="restartCards">Go again</button></div></section>`;
    else {
      const [f, b, e] = CARDS[U.card];
      body = `<div class="bar" style="max-width:560px;width:100%;margin:0 auto"><span style="width:${U.card / CARDS.length * 100}%"></span></div>
      <button class="flash ${U.flip ? 'flip' : ''}" data-act="flip" aria-label="Flip card"><div class="in">
        <div class="face front"><div class="emo">${e}</div><h2>${f}</h2><small>Tap to flip</small></div>
        <div class="face back"><p>${b}</p><small>${U.card + 1} of ${CARDS.length}</small></div></div></button>
      <div class="fbtns"><button class="btn" data-act="cardNext" data-v="again">🔁 Again</button><button class="btn pri" data-act="cardNext" data-v="good">✓ Got it</button></div>`;
    }
  } else {
    body = ms.length ? `<div class="grid g2">${ms.map(m => { const s = sub(m.s); return `<section class="card mist"><div class="emo">${s.e}</div>
      <div class="grow">${esc(m.t)}<small>${s.n} · missed ${m.n}×</small></div>
      <button class="btn sm" data-act="go" data-v="${m.s}">Retry</button><button class="tick" data-act="resolve" data-v="${m.id}" aria-label="Mark fixed">${ic('check', 16)}</button></section>`; }).join('')}</div>`
      : `<section class="card"><div class="empty"><b>🌟</b><h2>No mistakes left</h2><p>Nice. New ones from quizzes land here.</p></div></section>`;
  }
  return `<div class="top"><div class="grow"><h1>Revise</h1></div></div>
    <div class="seg" style="align-self:flex-start"><button class="${U.seg === 'cards' ? 'on' : ''}" data-act="seg" data-v="cards">🃏 Flashcards</button><button class="${U.seg === 'mist' ? 'on' : ''}" data-act="seg" data-v="mist">🎯 Mistakes ${ms.length ? `<span class="badge">${ms.length}</span>` : ''}</button></div>
    ${body}`;
}

function progress() {
  const max = Math.max(...WEEK.map(w => w[1])), hrs = WEEK.reduce((a, w) => a + w[1], 0);
  const qs = S.history.reduce((a, h) => a + h.n, 0), ok = S.history.reduce((a, h) => a + h.r, 0);
  const acc = qs ? Math.round(ok / qs * 100) : 73, cov = Math.round(SUBJ.reduce((a, s) => a + s.cov, 0) / SUBJ.length);
  return `<div class="top"><div class="grow"><h1>Progress</h1></div></div>
  <div class="grid g4">
    <section class="card kpi"><div class="emo">🎯</div><b>${acc}%</b><span>Accuracy</span></section>
    <section class="card kpi"><div class="emo">⏱️</div><b>${hrs.toFixed(1)}h</b><span>This week</span></section>
    <section class="card kpi"><div class="emo">🔥</div><b>12</b><span>Day streak</span></section>
    <section class="card kpi"><div class="emo">📚</div><b>${cov}%</b><span>Syllabus</span></section>
  </div>
  <div class="grid g2">
    <section class="card"><div class="card-h"><h2>Study hours</h2><span class="pill">7 days</span></div>
      <div class="chart">${WEEK.map(([d, h], i) => `<div><i class="${h ? '' : 'rest'}" style="height:${h ? h / max * 100 : 4}%"><em>${h ? h + 'h' : '😴'}</em></i>${d}</div>`).join('')}</div></section>
    <section class="card"><div class="card-h"><h2>By subject</h2><span class="pill">Accuracy</span></div>
      ${SUBJ.slice().sort((a, b) => b.acc - a.acc).map(s => `<div class="sbar"><span class="n">${s.e} ${s.n}</span><div class="bar"><span style="width:${s.acc}%"></span></div><b class="num">${s.acc}%</b></div>`).join('')}</section>
  </div>`;
}

const MORE = [
  ['Study', [['planner', '🗓️', 'Planner'], ['syllabus', '📚', 'Syllabus'], ['pyq', '📝', 'PYQ Bank'], ['mains', '✍️', 'Mains'], ['ethics', '🧭', 'Ethics'], ['resources', '📂', 'Downloads']]],
  ['Exams', [['calendar', '📅', 'Exams'], ['cross', '🔀', 'Cross-exam'], ['jobs', '🎯', 'Opportunities'], ['interview', '🎤', 'Interview'], ['news', '📰', 'News']]],
  ['Help', [['assistant', '✨', 'Assistant'], ['mentors', '🎓', 'Mentors'], ['community', '💬', 'Community'], ['feedback', '💌', 'Feedback']]],
  ['Portals', [['mentor', '👨‍🏫', 'Mentor'], ['institution', '🏫', 'Institute'], ['creator', '🎨', 'Educator'], ['admin', '🛠️', 'Admin']]],
  ['App', [['settings', '⚙️', 'Settings'], ['welcome', '👋', 'Website']]],
];
function more() {
  return `<div class="top"><div class="grow"><h1>More</h1></div></div>` + MORE.map(([h, list]) => { const l = list.filter(([r]) => link(r)); return l.length ? `<h3 class="sec-t">${h}</h3>
  <div class="grid g4">${l.map(([r, e, n]) => `<a class="tile mtile" href="${link(r)}"><div class="emo">${e}</div>${n}</a>`).join('')}</div>` : ''; }).join('');
}

function syllabus() {
  return back('Syllabus') + SUBJ.map(s => {
    const list = TOPICS[s.id], dn = list.filter(t => S.topics[s.id + ':' + t]).length, open = U.open === s.id;
    return `<section class="card"><button class="acc ${open ? 'open' : ''}" data-act="open" data-v="${s.id}"><div class="emo">${s.e}</div>
      <div class="grow">${s.n}<div class="bar"><span style="width:${dn / list.length * 100}%"></span></div></div><b class="num muted">${dn}/${list.length}</b><span class="chev">${ic('right')}</span></button>
      ${open ? `<div class="topics">${list.map(t => { const on = S.topics[s.id + ':' + t]; return `<div class="topic ${on ? 'done' : ''}"><button class="tick" data-act="topic" data-v="${s.id}:${t}" aria-label="Mark done">${ic('check', 14)}</button><a href="#/topic/${encodeURIComponent(s.id + ':' + t)}">${t}</a><span class="muted">${ic('right', 16)}</span></div>`; }).join('')}</div>` : ''}</section>`;
  }).join('');
}

function calendar() {
  return back('Exams') + `<section class="card tl">${EXAMS.map((e, i) => { const dt = new Date(e.d); return `<div class="ev ${i === S.exam ? 'is-main' : ''}">
    <div class="date"><b>${dt.getDate()}</b><small>${dt.toLocaleDateString('en-IN', { month: 'short' })}</small></div>
    <div class="grow">${e.n}<div class="muted num" style="font-weight:500;font-size:13px">${daysTo(e.d)} days · ${dt.getFullYear()}</div></div>
    ${i === S.exam ? '<span class="pill ok">Main</span>' : `<button class="btn sm" data-act="exam" data-v="${i}">Set main</button>`}</div>`; }).join('')}</section>`;
}

function news() {
  return back('News', '#/home') + `<div class="grid g2">${NEWS.map(n => `<section class="card news"><div class="row"><div class="emo">${n.e}</div><span class="pill pri">${n.tag}</span></div>
    <h3>${n.h}</h3><p>${n.p}</p><div class="row"><button class="btn sm" data-act="go" data-v="${n.s}">⚡ Quiz</button>
    <button class="btn sm ghost" data-act="saveNews" data-v="${n.id}">${S.saved[n.id] ? '★ Saved' : '☆ Save'}</button></div></section>`).join('')}</div>`;
}

function mains() {
  const w = (S.mains.trim().match(/\S+/g) || []).length;
  return back('Mains') + `<section class="card">
    <span class="pill pri" style="align-self:flex-start">⚖️ Polity · 150 words</span>
    <h2>Why is Article 32 called the “heart and soul” of the Constitution?</h2>
    <textarea class="input" id="mainsBox" placeholder="Start writing…">${esc(S.mains)}</textarea>
    <div class="row"><span class="pill num ${w > 150 ? 'warn' : ''}" id="wc">${w} / 150</span><div style="flex:1"></div><button class="btn pri" data-act="mainsSend" ${w < 20 ? 'disabled' : ''}>Submit</button></div>
    ${U.mainsSent ? `<div class="grid g3">${[['Structure', 4], ['Content', 3], ['Conclusion', 4]].map(([k, v]) => `<div class="card" style="box-shadow:none;background:var(--soft2);padding:16px;gap:6px"><b>${k}</b><div class="stars">${'★'.repeat(v)}<span class="muted">${'★'.repeat(5 - v)}</span></div></div>`).join('')}</div>` : ''}
  </section>`;
}

function mentors() {
  return back('Mentors') + `<div class="grid g3">${MENTORS.map(m => `<section class="card person"><div class="avatar">${m.i}</div><h3>${m.n}</h3>
    <div class="row" style="justify-content:center"><span class="pill">${m.s}</span><span class="pill warn">★ ${m.r}</span></div>
    <span class="muted">${ic('clock', 16)} ${m.t}</span>
    <button class="btn ${S.booked[m.id] ? '' : 'pri'} wide" data-act="book" data-v="${m.id}">${S.booked[m.id] ? '✓ Booked' : 'Book'}</button></section>`).join('')}</div>`;
}

function community() {
  return back('Community') + POSTS.map(p => { const on = S.liked[p.id]; return `<section class="card post"><div class="row"><div class="row"><div class="avatar" style="width:38px;height:38px;border-radius:12px;font-size:13px">${p.i}</div><b>${p.n}</b></div></div>
    <h3>${p.t}</h3><div class="row" style="justify-content:flex-start"><button class="pill like ${on ? 'on' : ''}" data-act="like" data-v="${p.id}">${ic('heart', 16)} ${p.l + (on ? 1 : 0)}</button><span class="pill">💬 ${p.c}</span></div></section>`; }).join('');
}

function resources() {
  return back('Downloads') + `<section class="card">${RES.map(r => `<div class="set"><div class="emo">${r.e}</div><div class="grow">${r.n}<div class="muted" style="font-weight:500;font-size:13px">${r.z}</div></div>
    <button class="btn sm ${S.saved[r.id] ? '' : 'pri'}" data-act="saveRes" data-v="${r.id}">${S.saved[r.id] ? '✓ Offline' : ic('down', 18)}</button></div>`).join('')}</section>`;
}

function settings() {
  return back('Settings') + `<section class="card">
    <div class="set"><div class="grow">Name</div><input class="input" id="nameBox" style="max-width:220px" value="${esc(S.name)}" maxlength="24"></div>
    <div class="set"><div class="grow">Main exam</div><select class="select" id="examSel">${EXAMS.map((e, i) => `<option value="${i}" ${i === S.exam ? 'selected' : ''}>${e.n}</option>`).join('')}</select></div>
    <div class="set"><div class="grow">Daily goal</div><div class="stepper"><button data-act="goal" data-v="-1" aria-label="Less">−</button><b>${S.goal}h</b><button data-act="goal" data-v="1" aria-label="More">+</button></div></div>
    <div class="set"><div class="grow">Dark mode</div><button class="switch ${dark() ? 'on' : ''}" data-act="theme" aria-label="Dark mode"></button></div>
  </section>
  <div class="row" style="justify-content:center"><button class="btn" data-act="signout">Sign out</button><button class="btn ghost" data-act="reset" style="color:var(--bad)">Reset my data</button></div>`;
}

/* ---------- Planner ---------- */
const PM = [60, 45, 45];
const SLOTS = { Morning: ['06:30', '09:30', '17:00', '20:30'], Evening: ['15:00', '18:00', '20:00', '22:00'] };
const planBlocks = d => {
  const extra = S.planAdd[d] || [];
  if (S.avail[d] === false) return extra;
  const T = SLOTS[S.slot] || SLOTS.Morning;
  const b = PM.map((m, i) => { const s = SUBJ[(d * 2 + i) % SUBJ.length], tl = TOPICS[s.id]; return { id: `p${d}-${i}`, t: T[i], e: s.e, n: tl[(d + i) % tl.length], sub: s.n, m, s: s.id }; });
  if (S.rules.rev && d % 3 === 2) b.push({ id: `p${d}-r`, t: '19:00', e: '🔁', n: 'Revision', sub: 'Flashcards + mistakes', m: 30 });
  if (S.rules.mock && d === 5) b.push({ id: `p${d}-k`, t: '11:00', e: '📝', n: 'Mock test', sub: 'Full length', m: 60 });
  b.push({ id: `p${d}-n`, t: T[3], e: '📰', n: 'Daily news', sub: 'Current affairs', m: 20 });
  return [...b.sort((x, y) => x.t.localeCompare(y.t)), ...extra];
};
function planner() {
  const d = U.day, bl = planBlocks(d), rest = S.avail[d] === false, tot = bl.reduce((a, b) => a + b.m, 0), dn = bl.filter(b => S.planDone[b.id]).reduce((a, b) => a + b.m, 0);
  return back('Planner') + `
  <div class="scroll-x">${WD.map((w, i) => `<button class="chip ${i === d ? 'on' : ''}" data-act="day" data-v="${i}">${S.avail[i] === false ? '😴 ' : ''}${i === TODAYI ? 'Today' : w}</button>`).join('')}</div>
  <section class="card"><div class="card-h"><h2>${d === TODAYI ? 'Today' : WD[d]}</h2><span class="pill ${tot >= S.goal * 60 ? 'ok' : 'pri'}">${fmtH(tot)} / ${S.goal}h</span></div>
    ${rest ? `<div class="empty" style="padding:14px"><b>😴</b><h3>Rest day</h3><button class="btn sm" data-act="avail" data-v="${d}">Study anyway</button></div>` : `<div class="bar"><span style="width:${tot ? Math.min(100, dn / tot * 100) : 0}%"></span></div>`}
    <div>${bl.map(b => `<div class="task ${S.planDone[b.id] ? 'done' : ''}"><div class="emo">${b.e}</div><div class="t">${esc(b.n)}<small>${b.t} · ${b.m} min · ${esc(b.sub)}</small></div>
      ${b.s ? `<button class="btn sm" data-act="go" data-v="${b.s}" aria-label="Practise">${ic('play', 16)}</button>` : ''}<button class="tick" data-act="pdone" data-v="${b.id}" aria-label="Mark done">${ic('check', 16)}</button></div>`).join('')}</div></section>
  <div class="grid g2">
  <section class="card"><h3>➕ Add a session</h3>
    <div class="chips">${SUBJ.map(s => `<button class="chip ${U.addS === s.id ? 'on' : ''}" data-act="addS" data-v="${s.id}">${s.e} ${s.n}</button>`).join('')}</div>
    <div class="row"><div class="chips">${[15, 30, 45, 60].map(m => `<button class="chip ${U.addM === m ? 'on' : ''}" data-act="addM" data-v="${m}">${m}m</button>`).join('')}</div><div class="grow"></div><button class="btn pri" data-act="padd">Add</button></div></section>
  <section class="card"><h3>⚙️ My rules</h3>
    <div class="chips">${WD.map((w, i) => `<button class="chip ${S.avail[i] === false ? '' : 'on'}" data-act="avail" data-v="${i}" aria-label="${w}">${w.slice(0, 2)}</button>`).join('')}</div>
    <div><div class="set"><div class="grow">Best time</div><div class="seg">${['Morning', 'Evening'].map(t => `<button class="${S.slot === t ? 'on' : ''}" data-act="slot" data-v="${t}">${t === 'Morning' ? '🌅' : '🌙'} ${t}</button>`).join('')}</div></div>
    <div class="set"><div class="grow">🔁 Revise every 3rd day</div><button class="switch ${S.rules.rev ? 'on' : ''}" data-act="rule" data-v="rev" aria-label="Revise every third day"></button></div>
    <div class="set"><div class="grow">📝 Mock every Saturday</div><button class="switch ${S.rules.mock ? 'on' : ''}" data-act="rule" data-v="mock" aria-label="Mock every Saturday"></button></div>
    <div class="set"><div class="grow">⏱️ Daily goal</div><div class="stepper"><button data-act="goal" data-v="-1" aria-label="Less">−</button><b>${S.goal}h</b><button data-act="goal" data-v="1" aria-label="More">+</button></div></div></div></section>
  </div>`;
}

/* ---------- Assistant ---------- */
const ASK = ['Explain Article 32', 'What is the repo rate?', 'Plan my day', 'Who were the Kakatiyas?', 'I feel stressed'];
const REPLY = [
  [/32|226|writ|remed/i, () => 'Article 32 lets anyone go straight to the Supreme Court when a Fundamental Right is violated.\n\n💡 Art 32 is itself a Fundamental Right. Art 226 (High Courts) is wider, but not a Fundamental Right.'],
  [/repo|rbi|inflation/i, () => 'Repo rate = the rate at which the RBI lends to banks.\n\n📈 Rate up → loans cost more → spending slows → inflation cools.'],
  [/plan|today|schedule|day/i, () => { const b = planBlocks(TODAYI); return b.length ? `Here’s your day (${fmtH(b.reduce((a, x) => a + x.m, 0))}):\n\n` + b.map(x => `${x.e} ${x.t} · ${x.n}`).join('\n') : 'Today is your rest day 😴 Enjoy it!'; }],
  [/kakatiya|warangal|orugallu/i, () => 'The Kakatiyas ruled from Orugallu (Warangal), roughly 1163–1323.\n\n🏰 Famous for the Thousand Pillar Temple, Ramappa Temple and big irrigation tanks.'],
  [/stress|tired|anxious|sad|heavy|worried|scared/i, () => 'That’s okay. Long prep is tiring. 💜\n\nTry a 10-minute walk, then just one small task.\n\nIf it keeps feeling heavy, talk to someone you trust, or call Tele-MANAS on 14416 (free, 24×7).'],
];
function sendMsg(text) {
  text = String(text || '').trim(); if (!text) return false;
  U.chat.push({ me: 1, t: text }, { typing: 1 }); render(); scrollTo(0, document.body.scrollHeight);
  setTimeout(() => {
    const hit = REPLY.find(([re]) => re.test(text));
    U.chat[U.chat.length - 1] = { t: hit ? hit[1]() : 'In this demo I know Polity, Economy, TS History and your plan. Try a chip below 👇' };
    if (route()[0] === 'assistant') { render(); scrollTo(0, document.body.scrollHeight); const b = $('#chatBox'); if (b && matchMedia('(min-width:761px)').matches) b.focus(); }
  }, 700);
  return false;
}
function assistant() {
  if (!U.chat) U.chat = [{ t: `Hi ${S.name}! 👋 What shall we study?` }];
  const rf = U.rf || (U.rf = Object.assign({ mood: null, well: '', next: '' }, S.reflect[dayKey(TODAY)] || {}));
  const past = Object.entries(S.reflect).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 5);
  return `<div class="back"><a class="iconbtn" href="#/home" aria-label="Back">${ic('back')}</a><h1 class="grow">Assistant</h1><button class="pill ${U.src ? 'pri' : ''}" data-act="src">ℹ️ Sources</button></div>
  <div class="seg" style="align-self:flex-start"><button class="${U.aseg === 'chat' ? 'on' : ''}" data-act="aseg" data-v="chat">💬 Chat</button><button class="${U.aseg === 'reflect' ? 'on' : ''}" data-act="aseg" data-v="reflect">🌙 Reflect</button></div>
  ${U.src ? `<section class="card" style="gap:12px"><h3>Where answers come from</h3>
    <div class="chips">${['📘 NCERT', '📗 Standard books', '🏛️ PIB & RBI releases', '📜 Official syllabus'].map(x => `<span class="pill">${x}</span>`).join('')}</div>
    <span class="muted" style="font-size:13px">Demo: replies here are pre-written. Always check facts with the source.</span></section>` : ''}
  ${U.aseg === 'reflect' ? `<section class="card"><h2>🌙 How was today?</h2>
    <div class="moods">${MOODS.map((m, i) => `<button class="${rf.mood === i ? 'on' : ''}" data-act="rmood" data-v="${i}" aria-label="${i + 1} of 5">${m}</button>`).join('')}</div>
    <input class="input" id="rWell" placeholder="✅ One thing that went well" maxlength="80" value="${esc(rf.well)}">
    <input class="input" id="rNext" placeholder="🎯 One thing for tomorrow" maxlength="80" value="${esc(rf.next)}">
    <button class="btn pri" style="align-self:flex-start" data-act="rsave" ${rf.mood == null ? 'disabled' : ''}>Save</button></section>
    ${past.length ? `<section class="card"><h3>Past days</h3><div>${past.map(([k, r]) => `<div class="set"><div class="emo sm">${MOODS[r.mood]}</div><div class="grow">${esc(r.well || '—')}<div class="muted" style="font-weight:500;font-size:13px">${new Date(k + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}${r.next ? ' · next: ' + esc(r.next) : ''}</div></div></div>`).join('')}</div></section>` : ''}`
  : `<div class="chat">${U.chat.map(m => `<div class="bub ${m.me ? 'me' : ''} ${m.typing ? 'typing' : ''}">${m.typing ? '<i></i><i></i><i></i>' : esc(m.t)}</div>`).join('')}</div>
  <div class="scroll-x">${ASK.map(q => `<button class="chip" data-act="ask" data-v="${esc(q)}">${q}</button>`).join('')}</div>
  <div class="sendbar"><input class="input" id="chatBox" placeholder="Ask anything…" autocomplete="off"><button class="btn pri" data-act="send" aria-label="Send">${ic('arrow', 18)}</button></div>`}`;
}

/* ---------- Topic workspace ---------- */
const MICRO = { 'Fundamental Rights': ['Art 12–13 · Meaning of State', 'Art 14–18 · Equality', 'Art 19–22 · Freedom', 'Art 23–24 · Against exploitation', 'Art 25–30 · Religion & culture', 'Art 32 · Remedies'] };
function topic(arg) {
  let raw = 'polity:Fundamental Rights'; try { raw = decodeURIComponent(arg || raw); } catch (e) {}
  let sid = raw.slice(0, raw.indexOf(':')), name = raw.slice(raw.indexOf(':') + 1);
  if (!TOPICS[sid] || !TOPICS[sid].includes(name)) { sid = 'polity'; name = 'Fundamental Rights'; }
  const s = sub(sid), key = sid + ':' + name, ms = MICRO[name] || ['Basics', 'Key facts', 'Past questions', 'Current links', 'Quick revision'];
  const dn = ms.filter(m => S.micro[key + '|' + m]).length, pct = dn / ms.length;
  const w = 2 + (name.length + U.lens * 3) % 5, yrs = 3 + (name.length + U.lens) % 3, qs = Q.filter(q => q.s === sid);
  const tabs = `<div class="seg" style="align-self:flex-start">${[['over', '📊 Overview'], ['hist', '🕘 History'], ['mat', '📚 Material']].map(([k, l]) => `<button class="${U.tseg === k ? 'on' : ''}" data-act="tseg" data-v="${k}">${l}</button>`).join('')}</div>`;
  let body;
  if (U.tseg === 'hist') {
    const mine = S.history.filter(h => h.s === sid).slice(-3).reverse().map(h => ['⚡', 'Quiz', ago(h.t), `${h.r}/${h.n}`]);
    const hist = [...mine, ['🃏', 'Flashcards', '2 days ago', '8/10'], ['⚡', 'Quiz', '5 days ago', '7/10'], ['📖', 'Read notes', '1 week ago', '']];
    const mist = mistakes().filter(m => m.s === sid);
    body = `<section class="card"><h3>📅 Revision schedule</h3>
      <div class="sched">${[['Day 1', 1, 'done'], ['Day 3', 1, 'done'], ['Day 7', 0, 'in 2 days'], ['Day 21', 0, 'in 16 days']].map(([d, on, x]) => `<div class="${on ? 'on' : ''}">${on ? '✓ ' : ''}${d}<small>${x}</small></div>`).join('')}</div></section>
    <div class="grid g2">
      <section class="card"><h3>🕘 Revision history</h3><div>${hist.map(([e, n, t, x]) => `<div class="set"><div class="emo sm">${e}</div><div class="grow">${n}<div class="muted" style="font-weight:500;font-size:13px">${t}</div></div>${x ? `<span class="pill num">${x}</span>` : ''}</div>`).join('')}</div></section>
      <section class="card"><h3>🎯 Mistake history</h3>${mist.length ? `<div>${mist.map(m => `<div class="set"><div class="grow">${esc(m.t)}</div><span class="pill bad">✗ ${m.n}×</span><button class="btn sm" data-act="go" data-v="${sid}">Retry</button></div>`).join('')}</div>` : `<div class="empty" style="padding:10px"><b>🌟</b>No mistakes here</div>`}</section>
    </div>`;
  } else if (U.tseg === 'mat') {
    body = `<section class="card"><h3>📚 Study material</h3><div>${[['📘', 'NCERT chapter', '25 min read'], ['🎥', 'Video lesson', '12 min'], ['📄', 'Short notes (PDF)', '1.2 MB'], ['🗺️', 'Mind map', '1 page']].map(([e, n, x]) => `<div class="set"><div class="emo sm">${e}</div><div class="grow">${n}<div class="muted" style="font-weight:500;font-size:13px">${x}</div></div><button class="btn sm" data-act="openMat" data-v="${n}">Open</button></div>`).join('')}</div>
      <div class="chips">${['NCERT', 'Standard books', 'PIB / RBI', 'Official syllabus'].map(x => `<span class="pill">✓ ${x}</span>`).join('')}</div></section>
    <section class="card"><h3>🔗 Related topics</h3><div class="chips">${TOPICS[sid].filter(t => t !== name).map(t => `<a class="chip" href="#/topic/${encodeURIComponent(sid + ':' + t)}">${t}</a>`).join('')}</div></section>`;
  } else {
    body = `<div class="grid g-hero">
    <section class="card"><div class="row" style="flex-wrap:nowrap;gap:20px">${ring(pct, 110, 10, 'var(--pri)', 'var(--soft2)', `<b class="num">${Math.round(pct * 100)}%</b><span>done</span>`)}
      <div class="grow" style="display:flex;flex-direction:column;gap:12px"><span class="pill pri" style="align-self:flex-start">${s.n}</span>
      <div class="row"><button class="btn pri sm" data-act="go" data-v="${sid}">${ic('play', 16)} Practice</button><a class="btn sm" href="#/revise/cards">🃏 Cards</a></div></div></div></section>
    <section class="card"><h3>🔍 Exam lens</h3><div class="chips">${[0, 2, 4].map(i => `<button class="chip ${U.lens === i ? 'on' : ''}" data-act="lens" data-v="${i}">${EXAMS[i].s}</button>`).join('')}</div>
      <div class="row" style="justify-content:space-around"><div class="kpi"><b class="num">~${w}</b><span>Qs a year</span></div><div class="kpi"><b class="num">${yrs}/5</b><span>years asked</span></div></div>
      <span class="muted" style="font-size:12.5px">From the last 5 years of papers (demo data)</span></section>
  </div>
  <section class="card"><div class="card-h"><h3>Parts</h3><span class="pill">${dn}/${ms.length}</span></div>
    <div class="topics" style="padding:0">${ms.map(m => `<button class="topic ${S.micro[key + '|' + m] ? 'done' : ''}" data-act="micro" data-v="${esc(key + '|' + m)}"><span class="tick">${ic('check', 14)}</span><span>${esc(m)}</span></button>`).join('')}</div></section>
  <div class="grid g2">
    <section class="card"><h3>❓ Linked questions</h3><div>${qs.map(q => `<div class="set"><div class="emo sm">${s.e}</div><div class="grow">${q.k}</div><button class="btn sm" data-act="go" data-v="${sid}">${ic('play', 16)}</button></div>`).join('')}</div></section>
    <section class="card"><h3>📝 My notes</h3><textarea class="input" id="topicNotes" data-k="${esc(key)}" placeholder="Jot a quick note…" style="min-height:150px">${esc(S.notes[key] || '')}</textarea></section>
  </div>`;
  }
  return back(`${s.e} ${esc(name)}`, '#/syllabus') + tabs + body;
}

/* ---------- PYQ bank ---------- */
const PEX = ['CSE', 'Group I', 'SI'];
const PYQ = Q.map((q, i) => Object.assign({}, q, { i, ex: PEX[i % 3], y: 2022 + (i * 7) % 4 }));
const HEAT = [[3, 4, 2, 5], [1, 2, 4, 3], [4, 3, 5, 4], [2, 3, 3, 2], [5, 4, 4, 5], [1, 2, 3, 4]];
const LIKELY = [['⚖️', 'Fundamental Rights', 'High'], ['🧩', 'Number series', 'High'], ['💹', 'Inflation', 'Medium'], ['🌿', 'Protected areas', 'Medium']];
function pyq() {
  const list = PYQ.filter(q => U.pf === 'All' || q.ex === U.pf);
  return back('PYQ Bank') + `
  <div class="grid g3">${[['🏛️', 'CSE mock', 15], ['📜', 'Group I mock', 15], ['👮', 'SI mock', 10]].map(([e, n, c]) => `<button class="tile" data-act="mock" data-v="${c}"><div class="emo">${e}</div>${n}<small>${c} Qs · ⏱ timed</small></button>`).join('')}</div>
  <div class="grid g-hero">
  <section class="card"><div class="card-h"><h3>🔥 Hot topics</h3><span class="pill">Qs asked</span></div>
    <div class="heat"><span></span>${[2022, 2023, 2024, 2025].map(y => `<span class="muted">’${String(y).slice(2)}</span>`).join('')}
    ${SUBJ.map((s, r) => `<span class="n">${s.e} ${s.n}</span>${HEAT[r].map(v => `<i style="background:color-mix(in srgb,var(--pri) ${v * 19}%,var(--soft2));color:${v >= 3 ? '#fff' : 'var(--ink2)'}">${v}</i>`).join('')}`).join('')}</div></section>
  <section class="card"><div class="card-h"><h3>🔮 Likely to come again</h3><span class="pill">${U.pf === 'All' ? 'All exams' : U.pf}</span></div>
    <div>${LIKELY.map(([e, n, p]) => `<div class="set"><div class="emo sm">${e}</div><div class="grow">${n}</div><span class="pill ${p === 'High' ? 'bad' : 'warn'}">${p}</span></div>`).join('')}</div>
    <span class="muted" style="font-size:12.5px">Based on how often a topic came up and its trend (demo data)</span></section>
  </div>
  <div class="chips">${['All', ...PEX].map(x => `<button class="chip ${U.pf === x ? 'on' : ''}" data-act="pf" data-v="${x}">${x}</button>`).join('')}</div>
  ${list.map(q => { const s = sub(q.s), o = U.pyqOpen[q.i], sim = PYQ.filter(x => x.s === q.s && x.i !== q.i).slice(0, 2); return `<section class="card" id="pq${q.i}" style="gap:12px">
    <div class="row"><span class="pill pri">${q.ex} · ${q.y}</span><span class="pill">${s.e} ${s.n}</span></div><h3>${q.q}</h3>
    ${o ? `<div class="opts">${q.o.map((x, k) => `<div class="opt sm ${k === q.a ? 'right' : ''}"><i>${k === q.a ? '✓' : 'ABCD'[k]}</i>${x}</div>`).join('')}</div><div class="explain"><b>💡</b><span>${q.x}</span></div>
      <div class="row"><span class="muted" style="font-size:13px;font-weight:600">Similar:</span>${sim.map(x => `<button class="pill pri" data-act="pyqJump" data-v="${x.i}">${x.ex} · ${x.k}</button>`).join('')}</div>` : ''}
    <button class="btn sm ${o ? 'ghost' : ''}" style="align-self:flex-start" data-act="pyqOpen" data-v="${q.i}">${o ? 'Hide' : 'Show answer'}</button></section>`; }).join('')}`;
}

/* ---------- Ethics case study ---------- */
const CASE = {
  t: 'Relief stock in a flooded district',
  p: 'You are the District Collector. Floods hit 40 villages. Relief stock covers only 60% of families for 3 days. A local leader asks you to send most of it to his area first.',
  who: ['Flood-hit families', 'Elderly & children', 'The local leader', 'Relief staff', 'Other villages'],
  vals: ['Fairness', 'Compassion', 'Integrity', 'Accountability', 'Efficiency'],
  acts: [['Follow the leader’s list', 'Quick, but unfair and open to misuse', 1], ['Share equally everywhere', 'Fair on paper, but the worst-hit run short', 3], ['Worst-hit first, by a public need list', 'Fair, fast and transparent', 5], ['Wait for more stock', 'Feels safe, but people suffer meanwhile', 1]],
};
function ethics() {
  const e = U.eth || (U.eth = { who: {}, vals: {}, act: null, txt: '', done: false }), C = CASE;
  const cnt = o => Object.values(o).filter(Boolean).length, words = (e.txt.trim().match(/\S+/g) || []).length;
  const rub = [['👥 People', Math.min(5, 1 + cnt(e.who))], ['⚖️ Values', Math.min(5, 1 + cnt(e.vals))], ['🧭 Decision', e.act == null ? 1 : C.acts[e.act][2]], ['✍️ Reasoning', words >= 25 ? 5 : words >= 8 ? 4 : 2]];
  return back('Ethics') + `
  ${e.done ? `<section class="card" id="rubric"><div class="card-h"><h2>Your score</h2>${stars(Math.round(rub.reduce((a, r) => a + r[1], 0) / 4))}</div>
    ${rub.map(([k, v]) => `<div class="set"><div class="grow">${k}</div>${stars(v)}</div>`).join('')}
    <button class="btn" data-act="ereset" style="align-self:flex-start">🔁 Try again</button></section>` : ''}
  <section class="card"><span class="pill warn" style="align-self:flex-start">🌊 Case study</span><h2>${C.t}</h2><p style="color:var(--ink2)">${C.p}</p></section>
  <section class="card"><h3>1 · Who is affected?</h3><div class="chips">${C.who.map((w, i) => `<button class="chip ${e.who[i] ? 'on' : ''}" data-act="ew" data-v="${i}">${w}</button>`).join('')}</div></section>
  <section class="card"><h3>2 · Values at stake</h3><div class="chips">${C.vals.map((w, i) => `<button class="chip ${e.vals[i] ? 'on' : ''}" data-act="ev" data-v="${i}">${w}</button>`).join('')}</div></section>
  <section class="card"><h3>3 · What will you do?</h3><div class="opts">${C.acts.map(([a, why, sc], i) => {
    const c = e.done ? (sc === 5 ? 'right' : i === e.act ? 'wrong' : '') : i === e.act ? 'sel' : '';
    return `<button class="opt ${c}" data-act="ea" data-v="${i}" ${e.done ? 'disabled' : ''}><i>${c === 'right' ? '✓' : c === 'wrong' ? '✗' : 'ABCD'[i]}</i><span>${a}${e.done ? `<small>${why}</small>` : ''}</span></button>`; }).join('')}</div></section>
  <section class="card"><h3>4 · Why? <span class="muted" style="font-weight:500">(optional)</span></h3>
    <textarea class="input" id="ethBox" style="min-height:110px" placeholder="One or two lines…" ${e.done ? 'disabled' : ''}>${esc(e.txt)}</textarea>
    ${e.done ? '' : `<button class="btn pri" data-act="esend" ${e.act == null ? 'disabled' : ''}>Check my answer</button>`}</section>`;
}

/* ---------- Cross-exam ---------- */
const CROSS = [
  { x: 'CSE', e: '🏛️', cov: 78, acc: 52, t: [['Fundamental Rights', 1], ['DPSP', 1], ['Parliament', 0], ['Judiciary', 0], ['Local government', 1]], b: [['Statement-type questions', 30], ['Analytical PYQs', 40], ['CSE-pattern mock', 60]] },
  { x: 'SI', e: '👮', cov: 90, acc: 76, t: [['Fundamental Rights', 1], ['Telangana GK', 1], ['Reasoning speed', 0], ['Current affairs', 1]], b: [['Reasoning speed drills', 30], ['SI-pattern mock', 45]] },
  { x: 'CAPF', e: '🛡️', cov: 70, acc: 61, t: [['Fundamental Rights', 1], ['Internal security', 0], ['Essay writing', 0], ['Current affairs', 1]], b: [['Internal security basics', 45], ['Essay practice', 40], ['CAPF-pattern mock', 60]] },
];
function cross() {
  const c = CROSS[U.cx], tot = c.b.reduce((a, b) => a + b[1], 0), tt = [...c.b, ['Retake the diagnostic', 20]];
  return back('Cross-exam') + `
  <div class="chips">${CROSS.map((x, i) => `<button class="chip ${U.cx === i ? 'on' : ''}" data-act="cx" data-v="${i}">${x.e} ${x.x}</button>`).join('')}</div>
  <section class="card"><h2>📜 Group I → ${c.e} ${c.x}</h2>
    <div class="rings">${ring(c.cov / 100, 120, 11, 'var(--pri)', 'var(--soft2)', `<b class="num">${c.cov}%</b><span>covered</span>`)}${ring(c.acc / 100, 120, 11, 'var(--warn)', 'var(--soft2)', `<b class="num">${c.acc}%</b><span>accuracy</span>`)}</div>
    <div class="explain" style="background:var(--warn-s)"><b>💡</b><span>You know the topics. Practise the ${c.x} question style.</span></div></section>
  <div class="grid g2">
    <section class="card"><h3>Topics</h3><div>${c.t.map(([n, ok]) => `<div class="set"><div class="grow">${n}</div><span class="pill ${ok ? 'ok' : 'warn'}">${ok ? '✓ Ready' : '🔀 Bridge'}</span></div>`).join('')}</div></section>
    <section class="card"><div class="card-h"><h3>Bridge plan</h3><span class="pill pri">${tot} min</span></div>
      <div>${c.b.map(([n, m]) => `<div class="set"><div class="emo sm">🔀</div><div class="grow">${n}</div><span class="pill">${m}m</span></div>`).join('')}</div>
      <button class="btn ${S.bridged[c.x] ? '' : 'pri'} wide" data-act="bridge" ${S.bridged[c.x] ? 'disabled' : ''}>${S.bridged[c.x] ? '✓ In today’s plan' : 'Add to today’s plan'}</button></section>
  </div>
  <section class="card"><div class="card-h"><h3>📅 Bridge timetable</h3><span class="pill">${tt.length} days</span></div>
    <div class="tl">${tt.map(([n, m], i) => { const dt = new Date(TODAY); dt.setDate(dt.getDate() + i); return `<div class="ev ${i === 0 ? 'is-main' : ''}"><div class="date"><b>${dt.getDate()}</b><small>${WD[(TODAYI + i) % 7]}</small></div>
      <div class="grow">${n}<div class="muted" style="font-weight:500;font-size:13px">${m} min</div></div>${i === 0 ? '<span class="pill pri">Today</span>' : ''}</div>`; }).join('')}</div></section>`;
}

/* ---------- Opportunities ---------- */
const OPP = [
  { id: 'cse', e: '🏛️', n: 'UPSC CSE', d: '2027-05-30', m: 72, st: ['Prelims', 'Mains', 'Interview'], g: ['Analytical questions', 'World geography', 'Essay writing'] },
  { id: 'capf', e: '🛡️', n: 'UPSC CAPF (AC)', d: '2027-06-27', m: 80, st: ['Written', 'Physical', 'Interview'], g: ['Internal security', 'Essay writing'] },
  { id: 'g1', e: '📜', n: 'TGPSC Group I', d: '2027-08-22', m: 88, st: ['Prelims', 'Mains', 'Interview'], g: ['Telangana movement details'] },
  { id: 'g2', e: '📗', n: 'TGPSC Group II', d: '2027-10-10', m: 91, st: ['Written'], g: ['Telangana economy'] },
  { id: 'si', e: '👮', n: 'Telangana SI', d: '2027-11-21', m: 76, st: ['Prelims', 'Physical', 'Mains'], g: ['Reasoning speed', 'Physical prep'] },
  { id: 'ssc', e: '🏢', n: 'SSC CGL', d: '2027-07-12', m: 64, st: ['Tier 1', 'Tier 2'], g: ['Quantitative aptitude', 'English grammar'] },
  { id: 'bank', e: '🏦', n: 'IBPS PO', d: '2027-10-02', m: 58, st: ['Prelims', 'Mains', 'Interview'], g: ['Quantitative aptitude', 'Data interpretation', 'Banking awareness'] },
];
function jobs() {
  const list = OPP.filter(o => U.of === 'all' || o.m >= 75).sort((a, b) => b.m - a.m);
  return back('Opportunities') + `
  <div class="seg" style="align-self:flex-start"><button class="${U.of === 'all' ? 'on' : ''}" data-act="of" data-v="all">All</button><button class="${U.of === 'good' ? 'on' : ''}" data-act="of" data-v="good">⭐ Best match</button></div>
  <section class="card" style="flex-direction:row;align-items:center;gap:14px"><div class="emo">💡</div><div class="grow"><b>Plan B</b><div class="muted" style="font-size:14px">Group II and SI reuse most of your Group I prep.</div></div></section>
  <div class="grid g2">${list.map(o => `<section class="card" style="gap:14px"><div class="row" style="flex-wrap:nowrap"><div class="emo">${o.e}</div>
    <div class="grow"><h3>${o.n}</h3><span class="muted num" style="font-size:13px">${daysTo(o.d)} days</span></div>${ring(o.m / 100, 58, 6, o.m >= 75 ? 'var(--ok)' : 'var(--warn)', 'var(--soft2)', `<b class="num" style="font-size:14px">${o.m}%</b>`)}</div>
    <div class="chain">${o.st.map(x => `<span class="pill">${x}</span>`).join(ic('right', 14))}</div>
    ${U.jgap[o.id] ? `<div class="chips">${o.g.map(x => `<span class="pill warn">🧩 ${x}</span>`).join('')}</div>` : ''}
    <div class="row"><button class="btn sm ${S.track[o.id] ? '' : 'pri'}" data-act="track" data-v="${o.id}">${S.track[o.id] ? '✓ Tracking' : '＋ Track'}</button><button class="btn sm ghost" data-act="jgap" data-v="${o.id}">🧩 ${U.jgap[o.id] ? 'Hide gaps' : o.g.length + ' gaps'}</button></div></section>`).join('')}</div>`;
}

/* ---------- Feedback ---------- */
const FCAT = ['🐞 Bug', '💡 Idea', '📚 Content', '💬 Other'];
function feedback() {
  const f = U.fb || (U.fb = { mood: null, cat: 1, txt: '', sent: false });
  if (f.sent) return back('Feedback') + `<section class="card"><div class="empty"><b>💜</b><h2>Thank you!</h2><p>The team will read it soon.</p><button class="btn pri" data-act="fbagain">Send another</button></div></section>`;
  return back('Feedback') + `<section class="card"><h2>How’s TestNova?</h2>
    <div class="moods">${['😞', '😐', '🙂', '😄', '🤩'].map((m, i) => `<button class="${f.mood === i ? 'on' : ''}" data-act="mood" data-v="${i}" aria-label="${i + 1} of 5">${m}</button>`).join('')}</div>
    <div class="chips">${FCAT.map((c, i) => `<button class="chip ${f.cat === i ? 'on' : ''}" data-act="fcat" data-v="${i}">${c}</button>`).join('')}</div>
    <textarea class="input" id="fbBox" style="min-height:120px" placeholder="Tell us more (optional)">${esc(f.txt)}</textarea>
    <button class="btn pri" data-act="fbsend" ${f.mood == null ? 'disabled' : ''}>Send</button></section>`;
}

/* ---------- Quiz timer ---------- */
function timer() {
  clearInterval(U.timer);
  const z = U.quiz;
  if (!z || !z.timed || z.end || route()[0] !== 'quiz') return;
  U.timer = setInterval(() => {
    z.left--;
    const el = $('#timer'); if (el) el.innerHTML = ic('clock', 16) + ' ' + fmt(Math.max(0, z.left));
    if (z.left <= 0) { finish(); render(); }
  }, 1000);
}
function finish() {
  const z = U.quiz; z.end = true; z.endT = Date.now(); clearInterval(U.timer);
  S.history.push({ s: z.s, n: z.items.length, r: z.right, t: Date.now() }); S.history = S.history.slice(-50);
  z.wrong.forEach(q => { const id = 'q:' + q.k; const old = S.extra.find(m => m.id === id); if (old) old.n++; else S.extra.push({ id, s: q.s, t: q.k, n: 1 }); delete S.resolved[id]; });
  save();
}


Object.assign(ACT, {
  exam: v => { S.exam = +v; save(); toast('Main exam: ' + EXAMS[+v].n); },
  task: v => { S.done[v] = !S.done[v]; save(); if (S.done[v] && TASKS.every(t => S.done[t.id])) toast('All done today 🎉'); },
  sel: v => { U.sel = U.sel === v ? 'mixed' : v; },
  count: v => { U.count = +v; },
  timed: v => { U.timed = v === '1'; },
  go: v => { U.quiz = makeQuiz(v); if (location.hash === '#/quiz/' + v) render(); else location.hash = '#/quiz/' + v; return false; },
  pick: v => { const z = U.quiz, q = z.items[z.i]; if (z.pick != null) return; z.pick = +v; if (+v === q.a) z.right++; else z.wrong.push(q); },
  next: () => { const z = U.quiz; if (z.i + 1 < z.items.length) { z.i++; z.pick = null; } else finish(); },
  seg: v => { U.seg = v; const h = v === 'mist' ? '#/revise/mistakes' : '#/revise/cards'; if (location.hash !== h) { history.replaceState(null, '', h); } },
  flip: () => { U.flip = !U.flip; const el = $('.flash'); if (el) { el.classList.toggle('flip', U.flip); return false; } },
  cardNext: v => { U.flip = false; if (v === 'again') { const c = CARDS.splice(U.card, 1)[0]; CARDS.push(c); } else { U.card++; S.cardsDone++; save(); } },
  restartCards: () => { U.card = 0; U.flip = false; },
  resolve: v => { S.resolved[v] = true; save(); toast('Marked as fixed ✓'); },
  open: v => { U.open = U.open === v ? null : v; },
  topic: v => { S.topics[v] = !S.topics[v]; save(); },
  saveNews: v => { S.saved[v] = !S.saved[v]; save(); },
  saveRes: v => { S.saved[v] = !S.saved[v]; save(); toast(S.saved[v] ? 'Saved for offline' : 'Removed'); },
  book: v => { S.booked[v] = !S.booked[v]; save(); toast(S.booked[v] ? 'Session booked ✓' : 'Booking cancelled'); },
  like: v => { S.liked[v] = !S.liked[v]; save(); },
  mainsSend: () => { U.mainsSent = true; toast('Answer submitted ✓'); },
  signout: () => { S.onboarded = false; save(); if (ROUTES.welcome) location.hash = '#/welcome'; else location.href = FILES.welcome; return false; },
  day: v => { U.day = +v; },
  pdone: v => { S.planDone[v] = !S.planDone[v]; save(); },
  addS: v => { U.addS = v; },
  addM: v => { U.addM = +v; },
  padd: () => { const s = sub(U.addS); (S.planAdd[U.day] = S.planAdd[U.day] || []).push({ id: 'a' + Date.now(), t: 'Extra', e: s.e, n: s.n + ' practice', sub: s.n, m: U.addM, s: U.addS }); save(); toast('Session added ✓'); },
  send: () => sendMsg(($('#chatBox') || {}).value),
  ask: v => sendMsg(v),
  micro: v => { S.micro[v] = !S.micro[v]; save(); },
  lens: v => { U.lens = +v; },
  pf: v => { U.pf = v; },
  pyqOpen: v => { U.pyqOpen[v] = !U.pyqOpen[v]; },
  mock: v => { U.count = +v; U.timed = true; return ACT.go('mixed'); },
  ew: v => { if (U.eth.done) return false; U.eth.who[v] = !U.eth.who[v]; },
  ev: v => { if (U.eth.done) return false; U.eth.vals[v] = !U.eth.vals[v]; },
  ea: v => { if (U.eth.done) return false; U.eth.act = +v; },
  esend: () => { if (U.eth.act == null) return false; U.eth.done = true; render(); scrollTo({ top: 0, behavior: 'smooth' }); toast('Checked ✓'); return false; },
  ereset: () => { U.eth = null; },
  cx: v => { U.cx = +v; },
  bridge: () => { const c = CROSS[U.cx]; if (S.bridged[c.x]) return false; (S.planAdd[TODAYI] = S.planAdd[TODAYI] || []).push(...c.b.map(([n, m], i) => ({ id: 'b' + c.x + i, t: 'Bridge', e: '🔀', n, sub: c.x + ' bridge', m }))); S.bridged[c.x] = true; save(); toast('Added to today’s plan ✓'); },
  of: v => { U.of = v; },
  track: v => { S.track[v] = !S.track[v]; save(); toast(S.track[v] ? 'Tracking ✓' : 'Stopped tracking'); },
  mood: v => { U.fb.mood = +v; },
  fcat: v => { U.fb.cat = +v; },
  fbsend: () => { if (U.fb.mood == null) return false; U.fb.sent = true; },
  fbagain: () => { U.fb = null; },
  pmode: v => { U.pmode = v; },
  csubj: v => { const C = U.cust; C.subs[v] = !C.subs[v]; if (!C.subs[v]) Q.filter(q => q.s === v).forEach(q => delete C.tops[q.k]); },
  ctop: v => { U.cust.tops[v] = !U.cust.tops[v]; },
  clev: v => { U.cust.lev = v; },
  cmist: () => { U.cust.mist = !U.cust.mist; },
  avail: v => { S.avail[v] = S.avail[v] === false; save(); },
  slot: v => { S.slot = v; save(); },
  rule: v => { S.rules[v] = !S.rules[v]; save(); },
  aseg: v => { U.aseg = v; },
  src: () => { U.src = !U.src; },
  rmood: v => { U.rf.mood = +v; },
  rsave: () => { const r = U.rf; if (r.mood == null) return false; S.reflect[dayKey(TODAY)] = { mood: r.mood, well: r.well.trim(), next: r.next.trim() }; Object.keys(S.reflect).sort().slice(0, -14).forEach(k => delete S.reflect[k]); save(); toast('Saved 🌙'); },
  tseg: v => { U.tseg = v; },
  openMat: v => { toast(v + ' opens in the full app'); return false; },
  pyqJump: v => { U.pf = 'All'; U.pyqOpen[v] = true; render(); const el = $('#pq' + v); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); return false; },
  jgap: v => { U.jgap[v] = !U.jgap[v]; },
});

/* ---------- Student: registration ---------- */
Object.assign(ROUTES, { home, practice, quiz, revise, progress, more, syllabus, calendar, news, mains, mentors, community, resources, settings, planner, assistant, topic, pyq, ethics, cross, jobs, feedback });
Object.assign(NAMES, { pyq: 'PYQ Bank', jobs: 'Opportunities', cross: 'Cross-exam' });
Object.assign(INPUT, {
  ethBox: v => { U.eth.txt = v; },
  fbBox: v => { U.fb.txt = v; },
  rWell: v => { U.rf.well = v; },
  rNext: v => { U.rf.next = v; },
  topicNotes: (v, e) => { S.notes[e.target.dataset.k] = v; save(); },
  nameBox: v => { S.name = v.trim() || 'Friend'; save(); },
  mainsBox: v => {
    S.mains = v; save();
    const w = (S.mains.trim().match(/\S+/g) || []).length, wc = $('#wc'), b = $('[data-act=mainsSend]');
    if (wc) { wc.textContent = w + ' / 150'; wc.classList.toggle('warn', w > 150); }
    if (b) b.disabled = w < 20;
  },
});
CHANGE.examSel = v => { S.exam = +v; save(); toast('Main exam updated'); };
HOOK.after.push(timer);
HOOK.hideNav.push(r => r === 'quiz' && !(U.quiz && U.quiz.end));
HOOK.hash.push(r => { if (r === 'topic') U.tseg = 'over'; if (r !== 'quiz' && U.quiz) U.quiz = null; if (r !== 'mains') U.mainsSent = false; });
HOOK.key.push(e => {
  if (e.key === 'Enter' && e.target.id === 'chatBox') { e.preventDefault(); sendMsg(e.target.value); return true; }
  if (route()[0] !== 'quiz' || !U.quiz || U.quiz.end || /input|textarea/i.test(e.target.tagName)) return;
  const k = 'abcd'.indexOf(e.key.toLowerCase());
  if (k >= 0 && U.quiz.pick == null) { ACT.pick(String(k)); render(); return true; }
  if (e.key === 'Enter' && U.quiz.pick != null) { ACT.next(); render(); return true; }
});
