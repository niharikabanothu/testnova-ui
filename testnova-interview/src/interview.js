/* ---------- Interview (personality test stage): DAF-based prep and the mock board ---------- */
def({ daf: { home: 'Warangal', grad: 'B.Tech (Civil)', hobby: 'Cricket, Telugu poetry', opt: 'Geography' }, iqDone: {}, mockBk: null });
Object.assign(U, { iq: null, iqLeft: 120, iqRun: false, iqInt: null, iqR: 0, rec: false, dafEdit: false, bk: { d: 0, t: '10:00', m: 'Online' } });
const IVNAV = [['interview', '🎤 Prep'], ['board', '👥 Mock board']];
const DAFF = [['home', '🏙️', 'Hometown'], ['grad', '🎓', 'Education'], ['hobby', '🎯', 'Hobbies'], ['opt', '📘', 'Optional subject']];
const IQS = d => [
  ['🙋', 'About you', 'Tell us about yourself in two minutes.'],
  ['🏙️', 'Hometown', `What is ${d.home} known for, and what is one problem you would fix there?`],
  ['🎓', 'Education', `Why move from ${d.grad} to the civil services?`],
  ['🎯', 'Hobbies', `You enjoy ${d.hobby.split(',')[0].trim()}. What has it taught you?`],
  ['📘', 'Optional subject', `How can ${d.opt} help an administrator?`],
  ['📰', 'Current affairs', 'Which recent government scheme would you improve, and how?'],
  ['🧭', 'Situation', 'A senior asks you to bend a rule for a VIP. What do you do?'],
];
const PANEL = [['👨‍💼', 'Chair', 'Retired civil servant'], ['👩‍🏫', 'Member', 'University professor'], ['👨‍⚕️', 'Member', 'Psychologist']];
const TRAITS = [['Clarity', 78], ['Confidence', 70], ['Balance', 82], ['Knowledge', 66], ['Honesty', 90]];
const mockDays = () => [1, 2, 3, 4, 5].map(i => { const d = new Date(TODAY); d.setDate(d.getDate() + i); return d; });

function interview() {
  const d = S.daf, qs = IQS(d), dn = Object.keys(S.iqDone).length, q = U.iq != null ? qs[U.iq] : null;
  return back('Interview prep') + subnav(IVNAV) + `
  <div class="grid g-hero">
    <section class="card"><div class="card-h"><h3>📋 My DAF</h3><button class="btn sm ghost" data-act="dafEdit">${U.dafEdit ? '✓ Done' : '✏️ Edit'}</button></div>
      <div>${DAFF.map(([k, e, l]) => `<div class="set"><div class="emo sm">${e}</div><div class="grow">${l}${U.dafEdit ? `<input class="input" id="daf-${k}" value="${esc(d[k])}" maxlength="40" style="height:40px;margin-top:6px">` : `<div class="muted" style="font-weight:500;font-size:14px">${esc(d[k])}</div>`}</div></div>`).join('')}</div>
      <span class="muted" style="font-size:12.5px">DAF = your Detailed Application Form. The questions below are built from it.</span></section>
    <section class="card" style="align-items:center;justify-content:center;text-align:center">${ring(dn / qs.length, 120, 11, 'var(--pri)', 'var(--soft2)', `<b class="num">${dn}/${qs.length}</b><span>practised</span>`)}
      <a class="btn pri" href="#/board">👥 Book a mock board</a></section>
  </div>
  ${q ? `<section class="card" id="iqp"><div class="card-h"><span class="pill pri">${q[0]} ${q[1]}</span><button class="iconbtn" style="width:38px;height:38px" data-act="iqOpen" data-v="${U.iq}" aria-label="Close">${ic('x', 18)}</button></div>
    <h2>${esc(q[2])}</h2>
    <div class="row"><b class="num iqt ${U.iqLeft <= 20 ? 'low' : ''}" id="iqTimer">${fmt(U.iqLeft)}</b>
      <button class="btn ${U.iqRun ? '' : 'pri'}" data-act="iqTimer">${U.iqRun ? '⏸ Pause' : '▶ Start answer'}</button>
      <button class="btn ${U.rec ? 'rec' : ''}" data-act="iqRec">${U.rec ? '<i class="dot"></i> Recording' : '🎙️ Record'}</button></div>
    <div class="set"><div class="grow">How did it go?</div><div class="stars tap">${[1, 2, 3, 4, 5].map(n => `<button class="${U.iqR >= n ? 'on' : ''}" data-act="iqRate" data-v="${n}" aria-label="${n} of 5">★</button>`).join('')}</div></div></section>` : ''}
  <section class="card"><h3>Likely questions</h3><div>${qs.map(([e, c, t], i) => `<button class="set iq ${U.iq === i ? 'on' : ''}" data-act="iqOpen" data-v="${i}"><div class="emo sm">${e}</div><div class="grow">${esc(t)}<div class="muted" style="font-weight:500;font-size:13px">${c}</div></div>${S.iqDone[i] ? `<span class="pill ok">✓ ${S.iqDone[i]}★</span>` : ic('right', 18)}</button>`).join('')}</div></section>
  <section class="card"><h3>💡 Tips</h3><div class="grid g3">${[['🙂', 'Be honest', '“I don’t know” beats a guess.'], ['⚖️', 'Stay balanced', 'Give both sides, then your view.'], ['⏱️', 'Keep it short', 'About two minutes an answer.']].map(([e, t, p]) => `<div class="card" style="box-shadow:none;background:var(--soft2);padding:16px;gap:6px"><div class="emo sm">${e}</div><b>${t}</b><span class="muted" style="font-size:14px">${p}</span></div>`).join('')}</div></section>`;
}

function board() {
  const bk = S.mockBk, days = mockDays();
  return back('Mock board', '#/interview') + subnav(IVNAV) + `
  <section class="card"><h3>👥 Your panel</h3><div class="grid g3">${PANEL.map(([e, r, n]) => `<div class="card person" style="box-shadow:none;background:var(--soft2);gap:6px"><div class="avatar" style="font-size:32px;background:var(--card)">${e}</div><b>${r}</b><span class="muted" style="font-size:13px">${n}</span></div>`).join('')}</div></section>
  ${bk ? `<section class="card" style="flex-direction:row;align-items:center;gap:14px;flex-wrap:wrap;background:var(--ok-s)"><div class="emo">✅</div><div class="grow"><b>Mock booked</b><div class="muted" style="font-size:14px">${bk.day} · ${bk.t} · ${bk.m}</div></div><button class="btn sm" data-act="bkCancel">Cancel</button></section>`
    : `<section class="card"><h3>📅 Book a mock</h3>
    <div class="chips">${days.map((d, i) => `<button class="chip ${U.bk.d === i ? 'on' : ''}" data-act="bkD" data-v="${i}">${WD[(d.getDay() + 6) % 7]} ${d.getDate()}</button>`).join('')}</div>
    <div class="row"><div class="seg">${['10:00', '14:00', '17:00'].map(t => `<button class="${U.bk.t === t ? 'on' : ''}" data-act="bkT" data-v="${t}">${t}</button>`).join('')}</div>
      <div class="seg">${['Online', 'In person'].map(m => `<button class="${U.bk.m === m ? 'on' : ''}" data-act="bkM" data-v="${m}">${m}</button>`).join('')}</div></div>
    <button class="btn pri" style="align-self:flex-start" data-act="bkGo">Book · ₹999 (demo)</button></section>`}
  <section class="card"><div class="card-h"><h3>📊 Last mock report</h3><span class="pill pri num">168 / 275</span></div>
    ${TRAITS.map(([n, v]) => `<div class="sbar"><span class="n">${n}</span><div class="bar"><span style="width:${v}%"></span></div><b class="num">${v}%</b></div>`).join('')}
    <div class="explain" style="background:var(--soft)"><b>💬</b><span>Calm and honest. Add one local example to each answer.</span></div>
    <div class="chips">${['Local examples', 'Shorter openings', 'Recent data'].map(x => `<span class="pill warn">🌱 ${x}</span>`).join('')}</div></section>`;
}

const stopIq = () => { clearInterval(U.iqInt); U.iqRun = false; };
Object.assign(ROUTES, { interview, board });
Object.assign(NAMES, { interview: 'Interview prep', board: 'Mock board' });
Object.assign(ACT, {
  dafEdit: () => { U.dafEdit = !U.dafEdit; },
  iqOpen: v => {
    stopIq(); U.rec = false; U.iq = U.iq === +v ? null : +v; U.iqLeft = 120; U.iqR = S.iqDone[v] || 0;
    render(); const el = $('#iqp'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); return false;
  },
  iqTimer: () => {
    if (U.iqRun) { stopIq(); return; }
    if (U.iqLeft <= 0) U.iqLeft = 120;
    U.iqRun = true;
    U.iqInt = setInterval(() => {
      U.iqLeft--; const el = $('#iqTimer'); if (el) { el.textContent = fmt(Math.max(0, U.iqLeft)); el.classList.toggle('low', U.iqLeft <= 20); }
      if (U.iqLeft <= 0) { stopIq(); toast('Time’s up ⏱'); render(); }
    }, 1000);
  },
  iqRec: () => { U.rec = !U.rec; toast(U.rec ? 'Recording (demo: nothing is saved)' : 'Stopped'); },
  iqRate: v => { U.iqR = +v; S.iqDone[U.iq] = +v; save(); toast('Saved ✓'); },
  bkD: v => { U.bk.d = +v; },
  bkT: v => { U.bk.t = v; },
  bkM: v => { U.bk.m = v; },
  bkGo: () => { const d = mockDays()[U.bk.d]; S.mockBk = { day: d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }), t: U.bk.t, m: U.bk.m }; save(); toast('Mock booked ✓'); },
  bkCancel: () => { S.mockBk = null; save(); toast('Booking cancelled'); },
});
DAFF.forEach(([k]) => { INPUT['daf-' + k] = v => { S.daf[k] = v.trim() || DEF.daf[k]; save(); }; });
HOOK.hash.push(() => { stopIq(); U.iq = null; U.rec = false; });
