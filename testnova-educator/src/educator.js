/* ---------- Educator (creators and teachers): content studio and earnings ---------- */
def({ mySets: [], eReward: true });
Object.assign(U, { cs: 'polity', ctitle: '' });
const ENAV = [['creator', '🎨 Studio'], ['earnings', '💰 Earnings']];
const SETS = [{ n: 'Polity: Rights in 20 Qs', s: 'polity', q: 20, st: 'Live', u: 1240 }, { n: 'TS History quick 15', s: 'history', q: 15, st: 'Live', u: 860 }, { n: 'Inflation basics', s: 'economy', q: 12, st: 'In review', u: 0 }, { n: 'Rivers of Telangana', s: 'geo', q: 10, st: 'Draft', u: 0 }];
const EARN = [['Polity: Rights in 20 Qs', 'polity', 1240, 8680], ['TS History quick 15', 'history', 860, 3770]];
const PAYOUTS = [['Nov 2026', 10980], ['Oct 2026', 9420], ['Sep 2026', 7150]];

function creator() {
  const sets = [...SETS, ...S.mySets], stc = { Live: 'ok', 'In review': 'warn', Draft: '' };
  return back('Educator studio') + subnav(ENAV) + kpis([['📦', sets.length, 'Sets'], ['❓', sets.reduce((a, x) => a + x.q, 0), 'Questions'], ['👥', '2.1k', 'Learners'], ['⭐', '4.7', 'Rating']]) + `
  <div class="grid g2">
    <section class="card"><h3>Your sets</h3><div>${sets.map(x => `<div class="set"><div class="emo sm">${sub(x.s).e}</div><div class="grow">${esc(x.n)}<div class="muted" style="font-weight:500;font-size:13px">${x.q} Qs${x.u ? ` · ${x.u} learners` : ''}</div></div><span class="pill ${stc[x.st]}">${x.st}</span></div>`).join('')}</div></section>
    <div style="display:flex;flex-direction:column;gap:16px">
      <section class="card"><h3>➕ New set</h3><input class="input" id="setTitle" placeholder="Set title" maxlength="40" value="${esc(U.ctitle)}">
        <div class="chips">${SUBJ.map(s => `<button class="chip ${U.cs === s.id ? 'on' : ''}" data-act="csub" data-v="${s.id}" aria-label="${s.n}">${s.e}</button>`).join('')}</div>
        <button class="btn pri" style="align-self:flex-start" data-act="cnew">Create draft</button></section>
      <section class="card"><h3>✅ Review standards</h3><div>${['A source for every answer', 'Short, clear options', 'Explanation under 40 words'].map(t => `<div class="set"><span class="pill ok">✓</span><div class="grow">${t}</div></div>`).join('')}</div></section>
    </div>
  </div>`;
}

function earnings() {
  const max = Math.max(...EARN.map(e => e[3]));
  return back('Earnings', '#/creator') + subnav(ENAV) + kpis([['💰', '₹12,450', 'This month'], ['📈', '70%', 'Your share'], ['👥', '2.1k', 'Learners'], ['📅', '5 Jan', 'Next payout']]) + `
  <div class="grid g2">
    <section class="card"><div class="card-h"><h3>By set</h3><span class="pill">This month</span></div>
      ${EARN.map(([n, s, l, r]) => `<div class="set" style="flex-wrap:wrap"><div class="emo sm">${sub(s).e}</div><div class="grow">${n}<div class="muted" style="font-weight:500;font-size:13px">${l} learners</div></div><b class="num">${inr(r)}</b><div class="bar" style="flex-basis:100%"><span style="width:${r / max * 100}%"></span></div></div>`).join('')}</section>
    <section class="card"><div class="card-h"><h3>💸 Payouts</h3><span class="pill ok">UPI linked ✓</span></div>
      <div>${PAYOUTS.map(([m, a]) => `<div class="set"><div class="grow">${m}</div><b class="num">${inr(a)}</b><span class="pill ok">Paid</span></div>`).join('')}</div></section>
  </div>
  <section class="card"><h3>🎁 Student rewards</h3>
    <div class="set"><div class="grow">Give a free set to the top 10 learners each month<div class="muted" style="font-weight:500;font-size:13px">Paid from your share · about ₹300 a month</div></div><button class="switch ${S.eReward ? 'on' : ''}" data-act="eReward" aria-label="Student rewards"></button></div></section>`;
}

Object.assign(ROUTES, { creator, earnings });
Object.assign(NAMES, { creator: 'Educator studio' });
Object.assign(ACT, {
  csub: v => { U.cs = v; },
  cnew: () => { const el = $('#setTitle'), t = el ? el.value.trim() : ''; if (!t) { toast('Add a title first'); if (el) el.focus(); return false; } S.mySets.push({ n: t, s: U.cs, q: 0, st: 'Draft', u: 0 }); U.ctitle = ''; save(); toast('Draft created ✓'); },
  eReward: () => { S.eReward = !S.eReward; save(); },
});
INPUT.setTitle = v => { U.ctitle = v; };
