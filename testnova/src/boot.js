/* ---------- Router and events (shared by every build; CFG decides the role) ---------- */
const route = () => { const [r, a] = (location.hash.replace(/^#\/?/, '') || CFG.home).split('/'); return ROUTES[r] ? [r, a] : [CFG.home]; };

function render() {
  const [r, a] = route();
  document.documentElement.dataset.theme = S.theme;
  const an = U.anim ? 'anim' : ''; U.anim = false;
  if (CFG.guard && !S.onboarded && !CFG.solo[r]) { location.replace('#/welcome'); return; }
  document.title = CFG.title + ' · ' + (NAMES[r] || r[0].toUpperCase() + r.slice(1));
  const solo = CFG.solo[r];
  if (solo) {
    $('#app').innerHTML = solo === 'box' ? `<div class="solo"><div class="box ${an}">${ROUTES[r](a)}</div></div>` : `<div class="${solo} ${an}">${ROUTES[r](a)}</div>`;
  } else {
    const tab = CFG.tab[r] || CFG.other, hide = HOOK.hideNav.some(f => f(r));
    const nav = `<nav class="nav" aria-label="Main"><div class="logo">T</div>${CFG.role ? `<span class="rl">${CFG.role}</span>` : ''}
      ${CFG.nav.map(([id, i, l]) => `<a href="#/${id}" class="${tab === id ? 'on' : ''}" ${tab === id ? 'aria-current="page"' : ''}>${ic(i)}${l}</a>`).join('')}
      ${CFG.themeNav ? `<button class="navbtn" data-act="theme" aria-label="Switch theme">${ic(dark() ? 'sun' : 'moon')}Theme</button>` : ''}</nav>`;
    $('#app').innerHTML = `<div class="shell">${hide ? '' : nav}<main class="main ${an}">${ROUTES[r](a)}</main></div>`;
  }
  if (CFG.tour) { const here = '#/' + r + (a ? '/' + a : ''); $('#app').insertAdjacentHTML('beforeend', `<nav class="tour" aria-label="Screens">${CFG.tour.map(([h, l]) => `<a href="${h}" class="${h === here ? 'on' : ''}">${l}</a>`).join('')}</nav>`); }
  HOOK.after.forEach(f => f(r));
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const f = ACT[el.dataset.act]; if (!f) return;
  e.preventDefault();
  if (f(el.dataset.v) !== false) { const y = scrollY; render(); scrollTo(0, y); }
});
document.addEventListener('input', e => { const f = INPUT[e.target.id]; if (f) f(e.target.value, e); });
document.addEventListener('change', e => { const f = CHANGE[e.target.id]; if (f) f(e.target.value, e); });
document.addEventListener('keydown', e => { for (const f of HOOK.key) if (f(e) === true) return; });
addEventListener('hashchange', () => { U.anim = true; HOOK.hash.forEach(f => f(route()[0])); render(); scrollTo(0, 0); });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (!S.theme) render(); });
U.anim = true; render();
