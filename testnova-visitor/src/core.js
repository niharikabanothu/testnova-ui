/* TestNova core: helpers, shared data and registries used by every role build. */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KEY = 'testnova-v2';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const DEF = { name: 'Nikki', theme: '', exam: 2, goal: 4, done: {}, topics: {}, booked: {}, liked: {}, saved: {}, resolved: {}, extra: [], history: [], cardsDone: 0, mains: '', onboarded: false, lang: 'English', level: 1, planAdd: {}, planDone: {}, micro: {}, notes: {}, track: {}, bridged: {}, flags: {}, mySets: [], avail: {}, slot: 'Morning', rules: { rev: true, mock: true }, others: {}, reflect: {} };
const S = Object.assign(structuredClone(DEF), load());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const U = { sel: 'mixed', count: 10, timed: false, seg: 'cards', card: 0, flip: false, open: null, quiz: null, timer: null, mainsSent: false,
  day: 0, addS: 'polity', addM: 30, lens: 2, pf: 'All', pyqOpen: {}, eth: null, cx: 0, of: 'all', fb: null, adm: 'open', ib: 0, isub: 'polity', assigned: [], cs: 'polity', ctitle: '', chat: null, j: { step: 0, mode: 'up', phone: '', otp: '', mail: '', b: {} },
  pmode: 'quick', cust: { subs: {}, tops: {}, lev: 'All', mist: false }, tseg: 'over', aseg: 'chat', src: false, rf: null, jgap: {}, seats: 300 };

/* ---------- Icons ---------- */
const P = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  revise: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5h-5"/>',
  chart: '<path d="M5 20V11"/><path d="M12 20V5"/><path d="M19 20v-6"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  down: '<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>',
};
const ic = (n, s = 22) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const ring = (pct, size, stroke, col, track, inner) => {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(1, pct)));
  return `<div class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}"/></svg><div class="in"><div>${inner}</div></div></div>`;
};

/* ---------- Content ---------- */
const TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
const TODAYI = (TODAY.getDay() + 6) % 7; U.day = TODAYI;
const daysTo = d => Math.max(0, Math.ceil((new Date(d) - TODAY) / 864e5));
const EXAMS = [
  { s: 'CSE', n: 'UPSC CSE Prelims', d: '2027-05-30' },
  { s: 'CAPF', n: 'UPSC CAPF (AC)', d: '2027-06-27' },
  { s: 'Group I', n: 'TGPSC Group I Prelims', d: '2027-08-22' },
  { s: 'Group II', n: 'TGPSC Group II', d: '2027-10-10' },
  { s: 'SI', n: 'Telangana SI', d: '2027-11-21' },
];
const SUBJ = [
  { id: 'polity', e: '⚖️', n: 'Polity', acc: 82, cov: 64 },
  { id: 'history', e: '🏰', n: 'TS History', acc: 71, cov: 40 },
  { id: 'economy', e: '💹', n: 'Economy', acc: 68, cov: 52 },
  { id: 'geo', e: '🌏', n: 'Geography', acc: 74, cov: 45 },
  { id: 'reason', e: '🧩', n: 'Reasoning', acc: 79, cov: 58 },
  { id: 'env', e: '🌿', n: 'Environment', acc: 61, cov: 30 },
];
const sub = id => SUBJ.find(s => s.id === id) || { e: '✨', n: 'Mixed' };
const Q = [
  { s: 'polity', k: 'Article 32', q: 'Which Article lets you go straight to the Supreme Court to enforce Fundamental Rights?', o: ['Article 32', 'Article 226', 'Article 21', 'Article 19'], a: 0, x: 'Article 32, called the “heart and soul” of the Constitution.' },
  { s: 'polity', k: 'Article 17', q: 'Untouchability is abolished by…', o: ['Article 14', 'Article 15', 'Article 17', 'Article 21'], a: 2, x: 'Article 17 abolishes untouchability.' },
  { s: 'polity', k: 'Writs: Art 226', q: 'Under Article 226, writs are issued by…', o: ['The President', 'High Courts', 'Parliament', 'District Courts'], a: 1, x: 'Article 226 gives High Courts writ powers.' },
  { s: 'history', k: 'Telangana formation', q: 'Telangana became a state on…', o: ['1 Nov 1956', '2 Jun 2014', '15 Aug 1947', '26 Jan 1950'], a: 1, x: '2 June 2014, now Telangana Formation Day.' },
  { s: 'history', k: 'Kakatiya capital', q: 'The capital of the Kakatiya dynasty was…', o: ['Golconda', 'Hampi', 'Orugallu (Warangal)', 'Bidar'], a: 2, x: 'Orugallu, today’s Warangal.' },
  { s: 'history', k: 'Operation Polo', q: 'Operation Polo (1948) brought which state into India?', o: ['Hyderabad', 'Junagadh', 'Kashmir', 'Travancore'], a: 0, x: 'Hyderabad State joined India in September 1948.' },
  { s: 'economy', k: 'Repo rate', q: 'Who sets the repo rate?', o: ['Finance Ministry', 'SEBI', 'RBI’s Monetary Policy Committee', 'NITI Aayog'], a: 2, x: 'The RBI’s Monetary Policy Committee.' },
  { s: 'economy', k: 'GST launch', q: 'GST came into force in…', o: ['2014', '2016', '2017', '2019'], a: 2, x: '1 July 2017.' },
  { s: 'economy', k: 'CPI data', q: 'India’s CPI inflation data is released by…', o: ['NSO (MoSPI)', 'RBI', 'SEBI', 'CAG'], a: 0, x: 'The National Statistics Office, under MoSPI.' },
  { s: 'geo', k: 'Godavari', q: 'The largest river flowing through Telangana is…', o: ['Krishna', 'Godavari', 'Musi', 'Manjira'], a: 1, x: 'The Godavari.' },
  { s: 'geo', k: 'Tropic of Cancer', q: 'The Tropic of Cancer does NOT pass through…', o: ['Jharkhand', 'Tripura', 'Mizoram', 'Odisha'], a: 3, x: 'It misses Odisha.' },
  { s: 'geo', k: 'Regur soil', q: '“Regur” is another name for…', o: ['Red soil', 'Black soil', 'Laterite soil', 'Alluvial soil'], a: 1, x: 'Black soil, ideal for cotton.' },
  { s: 'reason', k: 'Number series', q: '2, 6, 12, 20, ?', o: ['28', '30', '32', '36'], a: 1, x: 'n × (n+1): 5 × 6 = 30.' },
  { s: 'reason', k: 'Letter coding', q: 'If CAT = 24 (C3 + A1 + T20), then DOG = ?', o: ['24', '25', '26', '27'], a: 2, x: 'D4 + O15 + G7 = 26.' },
  { s: 'reason', k: 'Odd one out', q: 'Odd one out: 121, 144, 169, 196, 200', o: ['121', '169', '196', '200'], a: 3, x: '200 is not a perfect square.' },
  { s: 'env', k: 'Kawal reserve', q: 'Kawal Tiger Reserve is in…', o: ['Andhra Pradesh', 'Karnataka', 'Telangana', 'Odisha'], a: 2, x: 'Telangana.' },
  { s: 'env', k: 'Ozone layer', q: 'Most of the ozone layer lies in the…', o: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'], a: 1, x: 'The stratosphere.' },
  { s: 'env', k: 'Montreal Protocol', q: 'The Montreal Protocol deals with…', o: ['Ozone-depleting substances', 'Wetlands', 'Biodiversity', 'Plastic waste'], a: 0, x: 'It phases out ozone-depleting substances.' },
];
/* ---------- Helpers ---------- */
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('show'), 1800); };
const dark = () => S.theme ? S.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const back = (title, to) => `<div class="back">${isTop() ? '' : `<a class="iconbtn" href="${to || CFG.back}" aria-label="Back">${ic('back')}</a>`}<h1 class="grow">${title}</h1></div>`;
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

const EXE = ['🏛️', '🛡️', '📜', '📗', '👮'];
const LEVELS = [['🌱', 'New'], ['📘', 'Some prep'], ['🔁', 'Revising']];
const stars = v => `<div class="stars">${'★'.repeat(v)}<span class="muted">${'★'.repeat(5 - v)}</span></div>`;
const fmtH = m => (Math.round(m / 6) / 10) + 'h';

const kpis = list => `<div class="grid g4">${list.map(([e, v, l]) => `<section class="card kpi"><div class="emo">${e}</div><b class="num">${v}</b><span>${l}</span></section>`).join('')}</div>`;
const WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MOODS = ['😞', '😐', '🙂', '😄', '🤩'];
const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const ago = t => { const m = Math.round((Date.now() - t) / 6e4); return m < 60 ? (m < 2 ? 'just now' : m + ' min ago') : m < 1440 ? Math.round(m / 60) + 'h ago' : Math.round(m / 1440) + ' days ago'; };
const inr = n => '₹' + Number(n).toLocaleString('en-IN');

/* ---------- Shared by every role ---------- */
Object.assign(P, {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.6c2 .6 3.5 2.3 3.5 5.4"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
});
const def = o => Object.entries(o).forEach(([k, v]) => { DEF[k] = v; if (S[k] === undefined) S[k] = structuredClone(v); });
const ROUTES = {}, NAMES = {}, INPUT = {}, CHANGE = {}, HOOK = { after: [], hash: [], key: [], hideNav: [] };
// Each role is also published as its own file; links to a role this build doesn't contain go to that file.
const FILES = { welcome: 'visitor-site.html', home: 'student-app.html', mentor: 'mentor-workspace.html', interview: 'interview-prep.html', institution: 'institute-dashboard.html', creator: 'educator-studio.html', admin: 'admin-console.html' };
const link = r => ROUTES[r.split('/')[0]] ? '#/' + r : FILES[r.split('/')[0]] || '';
const isTop = () => CFG.nav.some(n => n[0] === route()[0]);
const subnav = list => list.some(([r]) => CFG.nav.some(n => n[0] === r)) ? '' : `<div class="seg" style="align-self:flex-start">${list.map(([r, l]) => `<a href="#/${r}" class="${route()[0] === r ? 'on' : ''}">${l}</a>`).join('')}</div>`;
const ACT = {
  theme: () => { S.theme = dark() ? 'light' : 'dark'; save(); },
  goal: v => { S.goal = Math.max(1, Math.min(12, S.goal + +v)); save(); },
  reset: () => { if (!confirm('Reset all your progress on this device?')) return false; Object.keys(S).forEach(k => delete S[k]); Object.assign(S, structuredClone(DEF)); save(); toast('Reset done'); },
};
