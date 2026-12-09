/* ---------- Institute (coaching centres): dashboard and licences & billing ---------- */
Object.assign(U, { ib: 0, isub: 'polity', assigned: [], seats: 300 });
const INNAV = [['institution', '📊 Dashboard'], ['billing', '🎫 Billing']];
const BATCH = [{ n: 'Morning', e: '🌅', s: 68, a: 74 }, { n: 'Evening', e: '🌇', s: 72, a: 69 }, { n: 'Weekend', e: '📅', s: 54, a: 63 }, { n: 'Online', e: '💻', s: 46, a: 71 }];
const WEAK = [['💹', 'Inflation', 48], ['🌏', 'Tropic of Cancer', 52], ['⚖️', 'Art 32 vs 226', 55], ['🌿', 'Conventions', 58]];
const INV = ['Dec 2026', 'Nov 2026', 'Oct 2026'];
const PLANS = [['Starter', 49, 'Up to 100 seats'], ['Pro', 99, 'Batches, tests and reports'], ['Enterprise', 0, 'Custom setup and support']];

function institution() {
  return back('Vision Academy') + subnav(INNAV) + kpis([['👥', 240, 'Students'], ['🎓', BATCH.length, 'Batches'], ['🎯', '70%', 'Avg accuracy'], ['🎫', `240/${U.seats}`, 'Licences']]) + `
  <div class="grid g2">
    <section class="card"><div class="card-h"><h3>Batches</h3><span class="pill">Accuracy</span></div>
      ${BATCH.map(b => `<div class="sbar"><span class="n">${b.e} ${b.n}</span><div class="bar"><span style="width:${b.a}%"></span></div><b class="num">${b.a}%</b></div>`).join('')}</section>
    <section class="card"><div class="card-h"><h3>Weak topics</h3><span class="pill bad">Below 60%</span></div>
      <div>${WEAK.map(([e, n, p]) => `<div class="set"><div class="emo sm">${e}</div><div class="grow">${n}</div><span class="pill bad num">${p}%</span></div>`).join('')}</div></section>
  </div>
  <section class="card"><h3>📤 Assign a test</h3>
    <div class="chips">${BATCH.map((b, i) => `<button class="chip ${U.ib === i ? 'on' : ''}" data-act="ib" data-v="${i}">${b.e} ${b.n}</button>`).join('')}</div>
    <div class="chips">${SUBJ.map(s => `<button class="chip ${U.isub === s.id ? 'on' : ''}" data-act="isub" data-v="${s.id}">${s.e} ${s.n}</button>`).join('')}</div>
    <button class="btn pri" style="align-self:flex-start" data-act="assign">Assign</button>
    ${U.assigned.length ? `<div>${U.assigned.map(a => `<div class="set"><span class="pill ok">✓ Sent</span><div class="grow">${a}</div></div>`).join('')}</div>` : ''}</section>`;
}

function billing() {
  return back('Licences & billing', '#/institution') + subnav(INNAV) + `
  <div class="grid g2">
    <section class="card"><div class="card-h"><h3>🎫 Institute Pro</h3><span class="pill ok">✓ Active</span></div>
      <div class="row" style="flex-wrap:nowrap"><div class="grow muted" style="font-size:14px">Renews 1 Jan 2027 · demo prices</div><b class="num" style="font:800 24px Manrope">${inr(U.seats * 99)}<span class="muted" style="font:500 13px Inter">/mo</span></b></div>
      <div class="sbar"><span class="n">Seats used</span><div class="bar"><span style="width:${240 / U.seats * 100}%"></span></div><b class="num" style="width:auto">240/${U.seats}</b></div>
      <button class="btn" style="align-self:flex-start" data-act="seats">＋ Add 50 seats</button></section>
    <section class="card"><h3>🧾 Invoices</h3><div>${INV.map(m => `<div class="set"><div class="emo sm">🧾</div><div class="grow">${m}<div class="muted" style="font-weight:500;font-size:13px">${inr(U.seats * 99)}</div></div><span class="pill ok">Paid</span><button class="btn sm" data-act="inv" aria-label="Download the ${m} invoice">${ic('down', 18)}</button></div>`).join('')}</div></section>
  </div>
  <section class="card"><h3>Plans</h3><div class="grid g3">${PLANS.map(([n, p, d]) => `<div class="card plan ${n === 'Pro' ? 'on' : ''}" style="box-shadow:none;gap:8px"><b>${n}</b><b class="num" style="font:800 26px Manrope">${p ? inr(p) : 'Let’s talk'}${p ? '<span class="muted" style="font:500 13px Inter"> /seat/mo</span>' : ''}</b><span class="muted" style="font-size:14px">${d}</span>${n === 'Pro' ? '<span class="pill pri" style="align-self:flex-start">Current plan</span>' : `<button class="btn sm" style="align-self:flex-start" data-act="plan" data-v="${n}">Choose</button>`}</div>`).join('')}</div></section>`;
}

Object.assign(ROUTES, { institution, billing });
Object.assign(NAMES, { institution: 'Institute dashboard', billing: 'Licences & billing' });
Object.assign(ACT, {
  ib: v => { U.ib = +v; },
  isub: v => { U.isub = v; },
  assign: () => { const s = sub(U.isub), b = BATCH[U.ib]; U.assigned.unshift(`${s.e} ${s.n} → ${b.e} ${b.n}`); U.assigned = U.assigned.slice(0, 4); toast('Test assigned ✓'); },
  seats: () => { U.seats += 50; toast('50 seats added (demo)'); },
  inv: () => { toast('Invoice downloaded (demo)'); return false; },
  plan: v => { toast(`Our team will call you about ${v} (demo)`); return false; },
});
