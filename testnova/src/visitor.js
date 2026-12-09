/* ---------- Visitor: landing website, sign-in (sign up · log in · recovery · OTP), onboarding, phone splash ---------- */
const BASE = [0, 6, 12];

function welcome() {
  const role = (e, t, r) => { const h = link(r); return h ? `<a class="tile mtile" href="${h}"><div class="emo">${e}</div>${t}<small>Open ${ic('right', 14)}</small></a>` : ''; };
  return `<header class="site-top"><div class="logo">T</div><b class="grow">TestNova</b>
    <button class="btn ghost sm" data-act="start" data-v="in">Log in</button><button class="btn pri sm" data-act="start" data-v="up">Get started</button></header>
  <section class="hero"><div class="hero-in"><div class="grow">
      <span class="pill" style="background:rgba(255,255,255,.16);color:#fff">✨ Exam prep, made calm</span>
      <h1>Study once.<br>Clear many.</h1><p>One smart plan for UPSC, TGPSC Group I/II and Telangana SI.</p>
      <div class="row"><button class="btn light" data-act="start" data-v="up">Get started ${ic('arrow', 18)}</button><button class="btn glass" data-act="start" data-v="in">I have an account</button></div>
      <div class="chips">${EXAMS.map(e => `<span class="chip">${e.s}</span>`).join('')}</div></div>
    <div class="peek"><div class="pk">${ring(.53, 96, 9, '#fff', 'rgba(255,255,255,.2)', `<b class="num" style="font-size:24px">${daysTo(EXAMS[2].d)}</b><span>days</span>`)}<div><small>Group I</small><h3 style="color:#fff">Countdown</h3></div></div>
      <div class="pk2">${['📖 Art 32 · Remedies', '🃏 Flashcards', '🎯 Fix 3 mistakes'].map((t, i) => `<div class="${i < 2 ? 'on' : ''}"><i>${i < 2 ? '✓' : ''}</i>${t}</div>`).join('')}</div></div></div></section>
  <section class="site-sec"><span class="lbl">How it works</span><h2>Three steps. Every day.</h2>
    <div class="grid g3">${[['🎯', 'Pick your exams', 'One plan covers the overlap.'], ['🗓️', 'Get a daily plan', 'Sized to your free hours.'], ['📈', 'Practise and track', 'Quizzes, PYQs and honest stats.']].map(([e, t, p], i) => `<div class="card step"><span class="n">${i + 1}</span><div class="emo">${e}</div><h3>${t}</h3><p class="muted">${p}</p></div>`).join('')}</div></section>
  <section class="site-sec"><span class="lbl">Inside the app</span><h2>Everything in one place</h2>
    <div class="grid g3">${[['🗓️', 'Planner'], ['⚡', 'Quick quizzes'], ['📝', 'PYQ bank'], ['✍️', 'Mains practice'], ['🎓', 'Mentors'], ['🔀', 'Cross-exam']].map(([e, t]) => `<div class="tile"><div class="emo">${e}</div>${t}</div>`).join('')}</div></section>
  <section class="site-sec"><span class="lbl">Who it’s for</span><h2>Built for everyone in prep</h2>
    <div class="grid g4"><button class="tile mtile" data-act="start" data-v="up"><div class="emo">🎒</div>Students<small>Sign up ${ic('right', 14)}</small></button>${role('👨‍🏫', 'Mentors', 'mentor')}${role('🏫', 'Coaching centres', 'institution')}${role('🎨', 'Teachers', 'creator')}</div></section>
  <section class="site-sec"><span class="lbl">Honest by design</span><h2>What we promise, and what we don’t</h2>
    <div class="grid g2"><div class="card"><h3>✓ We promise</h3><div>${['Honest progress numbers', 'No fake ranks or pressure', 'Your data stays yours'].map(t => `<div class="set"><span class="pill ok">✓</span><div class="grow">${t}</div></div>`).join('')}</div></div>
    <div class="card"><h3>✗ We don’t</h3><div>${['Guarantee a selection', 'Sell your data', 'Spam you with alerts'].map(t => `<div class="set"><span class="pill bad">✗</span><div class="grow">${t}</div></div>`).join('')}</div></div></div></section>
  <section class="card cta"><h2>Ready when you are</h2><button class="btn pri" data-act="start" data-v="up">Create a free account ${ic('arrow', 18)}</button></section>
  <footer class="site-foot"><span>© 2026 TestNova · demo</span><a href="#/splash">📱 Phone app</a><a href="#/join/setup">🧭 Setup</a></footer>`;
}

function join(arg) {
  if (arg === 'setup' && U.j.step < 2) U.j = { step: 2, mode: 'up', phone: '', otp: '', mail: '', b: {} };
  const j = U.j, up = j.mode === 'up', rec = j.mode === 'rec', N = up ? 8 : 2;
  const cont = (label = 'Continue') => `<button class="btn pri wide" data-act="jnext">${label} ${ic('arrow', 18)}</button>`;
  const head = `<div class="row" style="flex-wrap:nowrap">${j.step ? `<button class="iconbtn" data-act="jback" aria-label="Back">${ic('back')}</button>` : `<a class="iconbtn" href="#/welcome" aria-label="Back">${ic('back')}</a>`}
    <div class="dots grow">${Array.from({ length: N }, (_, i) => `<i class="${i <= j.step ? 'on' : ''}"></i>`).join('')}</div><button class="btn ghost sm" data-act="skip">Skip</button></div>`;
  const sc = BASE.filter((qi, n) => j.b[n] === Q[qi].a).length;
  let body = '';
  if (j.step === 0 && rec) body = `<h1>Recover account</h1><p class="muted">We’ll send a code to your email or mobile.</p>
    <input class="input" id="jMail" placeholder="📧 Email or mobile number" value="${esc(j.mail)}" autocomplete="username">
    <button class="btn pri wide" data-act="jnext" ${j.mail.length < 5 ? 'disabled' : ''}>Send code ${ic('arrow', 18)}</button>
    <button class="btn ghost" data-act="jmode" data-v="in">Back to log in</button>`;
  else if (j.step === 0) body = `<h1>${up ? 'Create account' : 'Welcome back'}</h1>
    <div class="seg" style="align-self:flex-start"><button class="${up ? 'on' : ''}" data-act="jmode" data-v="up">Sign up</button><button class="${up ? '' : 'on'}" data-act="jmode" data-v="in">Log in</button></div>
    ${up ? `<input class="input" id="jName" placeholder="👤 Your name" maxlength="24" autocomplete="name">` : ''}
    <input class="input" id="jPhone" type="tel" inputmode="numeric" maxlength="10" placeholder="📱 Mobile number" value="${esc(j.phone)}" autocomplete="tel-national">
    <button class="btn pri wide" data-act="jnext" ${j.phone.length < 10 ? 'disabled' : ''}>Send code ${ic('arrow', 18)}</button>
    ${up ? '' : '<button class="btn ghost" data-act="jmode" data-v="rec">Trouble signing in?</button>'}`;
  else if (j.step === 1) body = `<h1>Enter the code</h1><p class="muted">Sent to ${rec ? esc(j.mail.slice(0, 2) + '•••' + j.mail.slice(-4)) : `+91 ${j.phone.slice(0, 2)}••••••${j.phone.slice(-2)}`}</p>
    <input class="input otp" id="jOtp" inputmode="numeric" maxlength="4" placeholder="••••" value="${esc(j.otp)}" autocomplete="one-time-code">
    <span class="pill pri" style="align-self:center">Demo: any 4 digits</span>
    <button class="btn pri wide" data-act="jnext" ${j.otp.length < 4 ? 'disabled' : ''}>${rec ? 'Recover' : 'Verify'} ${ic('arrow', 18)}</button>
    <button class="btn ghost" data-act="resend">Resend code</button>`;
  else if (j.step === 2) body = `<h1>Your main exam?</h1>
    <div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${EXAMS.map((e, i) => `<button class="subj ${S.exam === i ? 'on' : ''}" data-act="jexam" data-v="${i}"><div class="emo">${EXE[i]}</div>${e.s}<small>${daysTo(e.d)} days</small></button>`).join('')}</div>${cont()}`;
  else if (j.step === 3) body = `<h1>Any other exams?</h1><p class="muted">Pick all you might try. We’ll show the overlap.</p>
    <div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${EXAMS.map((e, i) => i === S.exam ? '' : `<button class="subj ${S.others[i] ? 'on' : ''}" data-act="jother" data-v="${i}"><div class="emo">${EXE[i]}</div>${e.s}<small>${S.others[i] ? '✓ Added' : 'Tap to add'}</small></button>`).join('')}</div>${cont(Object.values(S.others).some(Boolean) ? 'Continue' : 'Just my main exam')}`;
  else if (j.step === 4) body = `<h1>Daily study time</h1>
    <section class="card" style="align-items:center;gap:6px"><div class="stepper big"><button data-act="goal" data-v="-1" aria-label="Less">−</button><b>${S.goal}h</b><button data-act="goal" data-v="1" aria-label="More">+</button></div><span class="muted">a day</span></section>
    <h3>Language</h3><div class="chips">${['English', 'తెలుగు', 'हिंदी'].map(l => `<button class="chip ${S.lang === l ? 'on' : ''}" data-act="lang" data-v="${l}">${l}</button>`).join('')}</div>${cont()}`;
  else if (j.step === 5) body = `<h1>Where are you starting?</h1>
    <div class="grid" style="grid-template-columns:repeat(3,minmax(0,1fr))">${LEVELS.map(([e, n], i) => `<button class="subj ${S.level === i ? 'on' : ''}" data-act="jlevel" data-v="${i}"><div class="emo">${e}</div>${n}</button>`).join('')}</div>${cont()}`;
  else if (j.step === 6) body = `<h1>Quick check</h1><p class="muted">3 questions · no pressure</p>
    ${BASE.map((qi, n) => { const q = Q[qi], p = j.b[n]; return `<section class="card" style="gap:12px;padding:18px"><b>${sub(q.s).e} ${q.q}</b><div class="opts">${q.o.map((o, k) => {
      const c = p == null ? '' : k === q.a ? 'right' : k === p ? 'wrong' : '';
      return `<button class="opt sm2 ${c}" data-act="jb" data-v="${n}|${k}" ${p != null ? 'disabled' : ''}><i>${c === 'right' ? '✓' : c === 'wrong' ? '✗' : 'ABCD'[k]}</i>${o}</button>`; }).join('')}</div></section>`; }).join('')}
    ${cont(Object.keys(j.b).length === BASE.length ? 'See my profile' : 'Skip the check')}`;
  else {
    const oth = EXAMS.filter((e, i) => S.others[i] && i !== S.exam).map(e => e.s).join(', ');
    const res = BASE.map((qi, n) => [sub(Q[qi].s), j.b[n] === Q[qi].a]), good = res.filter(r => r[1]).map(r => r[0].e + ' ' + r[0].n), weak = res.filter(r => !r[1]).map(r => r[0].e + ' ' + r[0].n);
    body = `<div class="empty" style="color:var(--ink);padding:6px"><b>🎉</b><h1>Your profile, ${esc(S.name)}</h1></div>
    <section class="card">${[[EXE[S.exam], EXAMS[S.exam].n, daysTo(EXAMS[S.exam].d) + ' days'], ['➕', oth || 'No other exams', ''], ['⏱️', S.goal + 'h a day · ' + S.lang, ''], [LEVELS[S.level][0], LEVELS[S.level][1], ''], ['🧪', 'Quick check', Object.keys(j.b).length ? sc + '/3' : 'skipped']]
      .map(([e, n, x]) => `<div class="set"><div class="emo">${e}</div><div class="grow">${n}</div>${x ? `<span class="pill pri">${x}</span>` : ''}</div>`).join('')}</section>
    ${Object.keys(j.b).length ? `<div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><section class="card kpi"><div class="emo">💪</div><b style="font-size:16px">${good.join(', ') || '—'}</b><span>Strong</span></section><section class="card kpi"><div class="emo">🌱</div><b style="font-size:16px">${weak.join(', ') || 'Nothing yet'}</b><span>Work on</span></section></div>` : ''}
    <button class="btn pri wide" data-act="jdone">Start studying ${ic('arrow', 18)}</button>`;
  }
  return head + body;
}

function splash() {
  return `<a class="splash-in" href="#/welcome"><div class="logo big">T</div><h1>TestNova</h1><p>Study once. Clear many.</p><span class="tap">Tap to enter</span></a>`;
}

function ready() {
  return `<div class="empty" style="color:var(--ink)"><b>🎉</b><h1>You’re in, ${esc(S.name)}!</h1><p class="muted">Your plan is waiting in the student app.</p></div>
  <a class="btn pri wide" href="${FILES.home}">Open the student app ${ic('arrow', 18)}</a><a class="btn ghost wide" href="#/welcome">Back to the website</a>`;
}

Object.assign(ROUTES, { welcome, join, splash, ready });
Object.assign(NAMES, { welcome: 'Welcome', join: 'Sign in', splash: 'Phone app', ready: 'All set' });
Object.assign(ACT, {
  start: v => { U.j = { step: 0, mode: v, phone: '', otp: '', mail: '', b: {} }; location.hash = '#/join'; return false; },
  jmode: v => { Object.assign(U.j, { mode: v, step: 0, otp: '', mail: U.j.mail || '' }); },
  jnext: () => {
    const j = U.j;
    if ((j.step === 0 && (j.mode === 'rec' ? j.mail.length < 5 : j.phone.length < 10)) || (j.step === 1 && j.otp.length < 4)) return false;
    if (j.mode !== 'up' && j.step === 1) { if (j.mode === 'rec') toast('Account recovered ✓'); return ACT.jdone(); }
    j.step++; U.anim = true; scrollTo(0, 0);
  },
  jback: () => { if (U.j.step === 2 && route()[1] === 'setup') { location.hash = '#/welcome'; return false; } U.anim = true; U.j.step = Math.max(0, U.j.step - 1); },
  jexam: v => { S.exam = +v; delete S.others[v]; save(); },
  jother: v => { S.others[v] = !S.others[v]; save(); },
  lang: v => { S.lang = v; save(); },
  jlevel: v => { S.level = +v; save(); },
  jb: v => { const [n, k] = v.split('|'); if (U.j.b[n] == null) U.j.b[n] = +k; },
  jdone: () => { S.onboarded = true; save(); if (ROUTES.home) { location.hash = '#/home'; toast(`Welcome, ${S.name}! 🎉`); } else location.hash = '#/ready'; return false; },
  skip: () => ACT.jdone(),
  resend: () => { toast('Code sent again'); return false; },
});
const jInput = (key, n, digits) => (v, e) => {
  const d = digits ? v.replace(/\D/g, '').slice(0, n) : v.trim(); if (digits) e.target.value = d;
  U.j[key] = d; const b = $('[data-act=jnext]'); if (b) b.disabled = digits ? d.length < n : d.length < n;
};
Object.assign(INPUT, {
  jName: v => { S.name = v.trim() || 'Friend'; save(); },
  jPhone: jInput('phone', 10, true), jOtp: jInput('otp', 4, true), jMail: jInput('mail', 5, false),
});
HOOK.key.push(e => { if (e.key === 'Enter' && /^j(Phone|Otp|Name|Mail)$/.test(e.target.id)) { e.preventDefault(); if (ACT.jnext() !== false) render(); return true; } });
