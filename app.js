/* বাজার হিসাব — সব ডাটা ব্রাউজারের localStorage এ থাকে */
'use strict';

const KEY = 'bazar-hishab-v1';
const CATS = ['শাকসবজি', 'মাছ', 'মাংস', 'চাল-ডাল-আটা', 'তেল-মসলা', 'দুধ-ডিম', 'ফল', 'বাসার জিনিস', 'অন্যান্য'];
const UNITS = ['কেজি', 'গ্রাম', 'লিটার', 'পিস', 'হালি', 'ডজন', 'প্যাকেট', 'আঁটি'];
const MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
const WEEKDAYS = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহস্পতি', 'শুক্র', 'শনি'];

// নাম লিখলে নিজে থেকেই ক্যাটাগরি বসবে
const AUTO_CAT = {
  'শাকসবজি': ['আলু', 'পেঁয়াজ', 'পিয়াজ', 'রসুন', 'আদা', 'মরিচ', 'টমেটো', 'বেগুন', 'লাউ', 'কুমড়া', 'শাক', 'পটল', 'ঢেঁড়স', 'করলা', 'শসা', 'গাজর', 'ফুলকপি', 'বাঁধাকপি', 'মুলা', 'ধনেপাতা', 'লেবু', 'পেঁপে', 'সবজি'],
  'মাছ': ['মাছ', 'ইলিশ', 'রুই', 'কাতলা', 'পাঙ্গাস', 'তেলাপিয়া', 'চিংড়ি', 'শিং', 'মাগুর', 'কই', 'পাবদা', 'টেংরা', 'শুটকি'],
  'মাংস': ['মুরগি', 'মুরগী', 'গরু', 'খাসি', 'মাংস', 'হাঁস', 'কলিজা'],
  'চাল-ডাল-আটা': ['চাল', 'ডাল', 'আটা', 'ময়দা', 'সুজি', 'চিড়া', 'মুড়ি', 'পোলাও'],
  'তেল-মসলা': ['তেল', 'লবণ', 'চিনি', 'হলুদ', 'জিরা', 'মসলা', 'এলাচ', 'দারুচিনি', 'গুড়', 'সয়াবিন', 'সরিষা', 'চা পাতা'],
  'দুধ-ডিম': ['দুধ', 'ডিম', 'দই', 'পনির', 'ঘি', 'মাখন'],
  'ফল': ['কলা', 'আপেল', 'কমলা', 'আম', 'পেয়ারা', 'আঙ্গুর', 'তরমুজ', 'খেজুর', 'ফল', 'মাল্টা', 'আনারস'],
  'বাসার জিনিস': ['সাবান', 'শ্যাম্পু', 'টুথপেস্ট', 'ডিটারজেন্ট', 'হুইল', 'টিস্যু', 'গ্যাস', 'ঝাড়ু', 'ভিম'],
};
const CAT_COLOR = {
  'শাকসবজি': '#5ee08a', 'মাছ': '#6aa8ff', 'মাংস': '#ff7a6e', 'চাল-ডাল-আটা': '#f7d046', 'তেল-মসলা': '#ff9f4a',
  'দুধ-ডিম': '#c59bff', 'ফল': '#ff7eb9', 'বাসার জিনিস': '#3fd6e8', 'অন্যান্য': '#9aa39a',
};
const catColor = (c) => CAT_COLOR[c] || CAT_COLOR['অন্যান্য'];

const TEMPLATE = [
  ['চাল', '২৫ কেজি'], ['আটা', '৫ কেজি'], ['ডাল', '২ কেজি'], ['সয়াবিন তেল', '৫ লিটার'],
  ['চিনি', '২ কেজি'], ['লবণ', '১ কেজি'], ['পেঁয়াজ', '৫ কেজি'], ['রসুন', '১ কেজি'],
  ['আদা', '৫০০ গ্রাম'], ['আলু', '৫ কেজি'], ['ডিম', '৩ ডজন'], ['হলুদ গুঁড়া', '২০০ গ্রাম'],
  ['মরিচ গুঁড়া', '২০০ গ্রাম'], ['সাবান', '৪ পিস'], ['ডিটারজেন্ট', '১ কেজি'], ['চা পাতা', '৪০০ গ্রাম'],
];

/* ---------- আইকন ---------- */
const svg = (p) => `<svg viewBox="0 0 24 24">${p}</svg>`;
const ICON = {
  home: svg('<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'),
  list: svg('<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3.5 6 1.5 1.5L7.5 5M3.5 12l1.5 1.5 2.5-2.5M3.5 18l1.5 1.5 2.5-2.5"/>'),
  chart: svg('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  settings: svg('<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  chevL: svg('<path d="m15 18-6-6 6-6"/>'),
  chevR: svg('<path d="m9 18 6-6-6-6"/>'),
  chevD: svg('<path d="m6 9 6 6 6-6"/>'),
  refresh: svg('<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>'),
  edit: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  copy: svg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
  trash: svg('<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>'),
  x: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  wallet: svg('<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v3h-4a2 2 0 0 0 0 4h4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5"/>'),
  target: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  calendar: svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
  cart: svg('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 7H6"/>'),
  up: svg('<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>'),
  down: svg('<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>'),
  users: svg('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
  user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  camera: svg('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>'),
  download: svg('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),
  upload: svg('<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>'),
  table: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>'),
  fire: svg('<path d="M12 22c4.4 0 7-2.9 7-6.8 0-3.6-2.4-6-4.2-8.2-.4 2-1.6 3.4-2.8 4C12 7 10.4 4.3 8 2c0 4-4 6.6-4 11.2C4 18.6 7.2 22 12 22z"/>'),
  bag: svg('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
};

/* ---------- ডাটা ---------- */
const emptyProfile = () => ({ name: '', family: '', members: 0, area: '', photo: '' });
const emptyState = () => ({ budgets: {}, defaultBudget: 0, plans: {}, entries: [], profile: emptyProfile() });
function normalize(s) {
  const st = Object.assign(emptyState(), s);
  st.profile = Object.assign(emptyProfile(), st.profile);
  return st;
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    return s && Array.isArray(s.entries) ? normalize(s) : emptyState();
  } catch { return emptyState(); }
}
let S = load();
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
  catch { toast('সেভ করা যায়নি! ফোনের স্টোরেজ চেক করুন'); return false; }
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ---------- সাহায্যকারী ---------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const bn = (v) => String(v).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const en = (v) => String(v ?? '').replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/,/g, '');
const num = (v) => { const n = parseFloat(en(v)); return Number.isFinite(n) ? n : 0; };
const tk = (n) => '৳' + bn(Math.round(n).toLocaleString('en-IN'));
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const monthKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const monthName = (k) => { const [y, m] = k.split('-'); return `${MONTHS[+m - 1]} ${bn(y)}`; };
const shortMonth = (k) => MONTHS[+k.split('-')[1] - 1];
const shiftMonth = (k, n) => { const [y, m] = k.split('-').map(Number); return monthKey(new Date(y, m - 1 + n, 1)); };
const parseDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fmtDate = (s) => { const d = parseDate(s); return `${bn(d.getDate())} ${MONTHS[d.getMonth()]}, ${WEEKDAYS[d.getDay()]}বার`; };
const entryTotal = (e) => e.items.reduce((a, i) => a + num(i.price), 0);
const monthEntries = (k) => S.entries.filter((e) => e.date.startsWith(k)).sort((a, b) => b.date.localeCompare(a.date) || b.created - a.created);
const monthTotal = (k) => monthEntries(k).reduce((a, e) => a + entryTotal(e), 0);
const budgetOf = (k) => S.budgets[k] ?? S.defaultBudget ?? 0;
const normName = (s) => s.trim().replace(/\s+/g, ' ');
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const guessCat = (name) => {
  for (const [cat, words] of Object.entries(AUTO_CAT)) if (words.some((w) => name.includes(w))) return cat;
  return '';
};
function greeting() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return 'শুভ সকাল';
  if (h >= 12 && h < 16) return 'শুভ দুপুর';
  if (h >= 16 && h < 18) return 'শুভ বিকেল';
  if (h >= 18 && h < 20) return 'শুভ সন্ধ্যা';
  return 'শুভ রাত্রি';
}
function avatarInner() {
  const p = S.profile;
  if (p.photo) return `<img src="${esc(p.photo)}" alt="">`;
  if (p.name) return esc([...p.name.trim()][0]);
  return ICON.user;
}
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
}
function fillIcons(root = document) {
  root.querySelectorAll('i[data-icon]').forEach((el) => { if (!el.firstChild) el.innerHTML = ICON[el.dataset.icon] || ''; });
}

/* ---------- অবস্থা ---------- */
let cur = monthKey(new Date());
let view = 'home';
const openDays = new Set();

const VIEW_INFO = {
  home: ['ড্যাশবোর্ড', null, 'এই মাসের বাজার, খরচ আর বাজেটের এক নজরে হিসাব।'],
  plan: ['লিস্ট', 'কেনাকাটার লিস্ট', 'এই মাসে যা যা কিনতে হবে, টিক দিয়ে মিলিয়ে নিন।'],
  report: ['রিপোর্ট', 'মাসের রিপোর্ট', 'মাস শেষে কোথায় কত খরচ হলো, সব বিস্তারিত।'],
  settings: ['সেটিংস', 'সেটিংস', 'বাজেট, ব্যাকআপ আর ডাটা।'],
  profile: ['প্রোফাইল', 'আমার প্রোফাইল', 'আপনার ও পরিবারের তথ্য।'],
};

function render() {
  renderHeader();
  renderSuggest();
  ({ home: renderHome, plan: renderPlan, report: renderReport, settings: renderSettings, profile: renderProfile })[view]();
}

function renderHeader() {
  const [badge, title, sub] = VIEW_INFO[view];
  const p = S.profile;
  $('#viewBadge').textContent = badge;
  $('#greetTitle').textContent = title || `${greeting()}${p.name ? ', ' + p.name.split(' ')[0] : ''}`;
  $('#greetSub').textContent = sub;
  $('#monthLabel').textContent = monthName(cur);
  $('#thisMonthBtn').style.visibility = cur === monthKey(new Date()) ? 'hidden' : '';
  $$('[data-avatar]').forEach((el) => { el.innerHTML = avatarInner(); });
}

/* ---------- ড্যাশবোর্ড ---------- */
function kpi(label, value, sub, icon, color, extra = '') {
  return `<div class="kpi ${extra}"><div class="kpi-h"><span>${label}</span><span class="kpi-ic ${color}">${ICON[icon]}</span></div>
    <div class="kpi-v">${value}</div><div class="kpi-s">${sub}</div></div>`;
}
function diffText(now, prev) {
  if (!prev) return 'আগের মাসের হিসাব নেই';
  const d = ((now - prev) / prev) * 100;
  return `<span class="${d > 0 ? 'up' : 'down'}">${d > 0 ? '▲' : '▼'} ${bn(Math.abs(d).toFixed(0))}%</span> ${d > 0 ? 'বেশি' : 'কম'} খরচ`;
}

function renderHome() {
  const list = monthEntries(cur);
  const total = list.reduce((a, e) => a + entryTotal(e), 0);
  const days = new Set(list.map((e) => e.date)).size;
  const items = list.reduce((a, e) => a + e.items.length, 0);
  const prevK = shiftMonth(cur, -1);
  const prevTotal = monthTotal(prevK);
  const budget = budgetOf(cur);
  const members = S.profile.members;

  $('#nudge').innerHTML = S.profile.name ? '' : `<div class="nudge"><span class="avatar">${ICON.user}</span>
    <div><b>আপনার প্রোফাইল তৈরি করুন</b><small>নাম আর পরিবারের সদস্য সংখ্যা দিলে জনপ্রতি খরচও দেখা যাবে।</small></div>
    <button class="btn lime" data-goto="profile">শুরু করুন</button></div>`;

  $('#kpiGrid').innerHTML = [
    kpi('মোট খরচ', tk(total), `${bn(list.length)} বার বাজার`, 'wallet', 'lime'),
    kpi('বাজেট বাকি', budget ? tk(budget - total) : '—', budget ? `বাজেট ${tk(budget)}` : 'বাজেট ঠিক করা নেই', 'target', budget && total > budget ? 'red' : 'blue'),
    kpi('বাজারের দিন', `${bn(days)} দিন`, `${bn(items)}টি আইটেম কেনা`, 'calendar', 'pink'),
    kpi('প্রতিবার গড়', tk(list.length ? total / list.length : 0), 'প্রতি বাজারে গড় খরচ', 'cart', 'green'),
    kpi(`আগের মাস (${shortMonth(prevK)})`, tk(prevTotal), diffText(total, prevTotal), total > prevTotal && prevTotal ? 'up' : 'down', 'amber'),
    kpi('জনপ্রতি খরচ', members ? tk(total / members) : '—', members ? `${bn(members)} জন সদস্য` : '<button class="link-lime" data-goto="profile">সদস্য সংখ্যা দিন</button>', 'users', 'lime'),
  ].join('');

  // বাজেট প্যানেল
  if (budget > 0) {
    const [y, m] = cur.split('-').map(Number);
    const dim = new Date(y, m, 0).getDate();
    const isCur = cur === monthKey(new Date());
    const today = isCur ? new Date().getDate() : dim;
    const daysLeft = Math.max(1, dim - today + 1);
    const left = budget - total;
    const used = pct(total, budget);
    const cls = total > budget ? 'bad' : used > 80 ? 'warn' : '';
    const perDayOk = left > 0 ? left / (isCur ? daysLeft : 1) : 0;
    const tgt = (label, icon, color, value, of, w, c = '') => `<div class="tgt"><div class="tgt-h"><span class="kpi-ic ${color}">${ICON[icon]}</span>${label}</div>
      <div class="tgt-v">${value} ${of ? `<small>/ ${of}</small>` : ''}</div><div class="bar"><i class="${c}" style="width:${Math.min(100, w)}%"></i></div></div>`;
    $('#budgetPanel').innerHTML = `<div class="panel-head"><div><h3>বাজেট অগ্রগতি</h3><p>${monthName(cur)} মাসের বাজেট ${tk(budget)}</p></div>
      <span class="pill ${cls === 'bad' ? 'red' : cls === 'warn' ? 'amber' : 'lime'}">${bn(used)}% খরচ হয়েছে</span></div>
      <div class="tgt-grid">
        ${tgt('খরচ হয়েছে', 'wallet', 'lime', tk(total), tk(budget), used, cls)}
        ${tgt(left < 0 ? 'বাজেট ছাড়িয়েছে' : 'বাকি আছে', 'target', left < 0 ? 'red' : 'blue', tk(Math.abs(left)), '', left < 0 ? 100 : 100 - used, left < 0 ? 'bad' : '')}
        ${tgt('মাসের দিন পার', 'clock', 'amber', `${bn(today)}`, `${bn(dim)} দিন`, (today / dim) * 100)}
        ${tgt(isCur ? 'দিনে খরচ করা যাবে' : 'মাস শেষ', 'calendar', 'green', isCur ? tk(perDayOk) : (left >= 0 ? 'বাজেটের মধ্যে ✓' : 'বাজেটের বাইরে'), '', isCur ? 100 : 100)}
      </div>`;
  } else {
    $('#budgetPanel').innerHTML = `<div class="no-budget"><p>মাসিক বাজেট ঠিক করলে কত খরচ হলো, কত বাকি, দিনে কত খরচ করা যাবে সব দেখাবে।</p>
      <button class="btn lime" data-goto="settings">＋ বাজেট ঠিক করুন</button></div>`;
  }

  // দিনের তালিকা
  $('#dayList').innerHTML = list.length ? list.map(dayCard).join('') :
    `<div class="empty"><div class="ill">${ICON.cart}</div><b>এখনো কোনো বাজার নেই</b>${monthName(cur)} মাসের প্রথম বাজার যোগ করুন।<br><button class="btn lime" data-add>＋ নতুন বাজার</button></div>`;

  // ক্যাটাগরি
  const cats = catTotals(list);
  const maxCat = cats.length ? cats[0][1] : 1;
  $('#catMini').innerHTML = cats.length ? cats.slice(0, 6).map(([c, v]) => hbar(c, v, total, maxCat)).join('') :
    `<p class="muted">বাজার যোগ করলে এখানে খাত অনুযায়ী খরচ দেখাবে।</p>`;

  // লিস্ট
  const plan = S.plans[cur] || [];
  const pending = plan.filter((p) => !p.done);
  $('#planMini').innerHTML = !plan.length ? `<p class="muted">এই মাসের লিস্ট খালি। <button class="link-lime" data-goto="plan">লিস্ট বানান →</button></p>` :
    `<div class="plan-prog" style="margin:0 0 10px"><div class="lbl"><span>${bn(plan.length - pending.length)}/${bn(plan.length)} কেনা হয়েছে</span><span>${bn(pct(plan.length - pending.length, plan.length))}%</span></div>
     <div class="bar"><i style="width:${pct(plan.length - pending.length, plan.length)}%"></i></div></div>
     ${pending.length ? `<ul class="mini-list">${pending.slice(0, 5).map((p) => `<li><input type="checkbox" class="ck" data-check="${p.id}" aria-label="${esc(p.name)}"><span class="nm">${esc(p.name)}</span><span class="q">${esc(p.qty)}</span></li>`).join('')}</ul>
     ${pending.length > 5 ? `<p class="mini-more">আরো ${bn(pending.length - 5)}টি বাকি</p>` : ''}` : `<p class="muted">সব কেনা হয়ে গেছে ✓</p>`}`;
}

function dayCard(e) {
  const d = parseDate(e.date);
  const cats = [...new Set(e.items.map((i) => i.cat))].slice(0, 5);
  return `<div class="day ${openDays.has(e.id) ? 'open' : ''}">
    <button class="day-head" data-toggle="${e.id}">
      <div class="date-badge"><b>${bn(d.getDate())}</b><small>${WEEKDAYS[d.getDay()]}</small></div>
      <div class="day-info"><div class="t">${bn(e.items.length)}টি আইটেম</div>
        <div class="dots">${cats.map((c) => `<span class="dot" style="background:${catColor(c)}"></span>`).join('')}<span>${esc(e.items.map((i) => i.name).join(', '))}</span></div></div>
      <div class="day-amt">${tk(entryTotal(e))}</div>
      <span class="chev">${ICON.chevD}</span>
    </button>
    <div class="day-body">
      ${e.items.map((i) => `<div class="it"><span class="dot" style="background:${catColor(i.cat)}"></span>
        <div class="nm"><b>${esc(i.name)}</b><small>${i.qty ? bn(esc(i.qty)) + ' ' + esc(i.unit || '') + ' · ' : ''}${esc(i.cat || '')}</small></div>
        <div class="pr">${tk(num(i.price))}</div></div>`).join('')}
      ${e.note ? `<div class="day-note">📌 ${esc(e.note)}</div>` : ''}
      <div class="day-actions">
        <button data-edit="${e.id}">${ICON.edit} এডিট</button>
        <button data-dup="${e.id}">${ICON.copy} আজ আবার</button>
        <button class="del" data-del="${e.id}">${ICON.trash} মুছুন</button>
      </div>
    </div>
  </div>`;
}
function catTotals(list) {
  const by = {};
  list.forEach((e) => e.items.forEach((i) => { const c = i.cat || 'অন্যান্য'; by[c] = (by[c] || 0) + num(i.price); }));
  return Object.entries(by).sort((a, b) => b[1] - a[1]);
}
const hbar = (c, v, total, max) => `<div class="hbar"><div class="lbl"><span><i class="dot" style="background:${catColor(c)}"></i>${esc(c)}</span>
  <span>${tk(v)}<small>${bn(pct(v, total))}%</small></span></div><div class="bar"><i style="width:${(v / max) * 100}%;background:${catColor(c)}"></i></div></div>`;

$('#dayList').addEventListener('click', (ev) => {
  const t = ev.target.closest('button');
  if (!t) return;
  if (t.dataset.toggle) {
    const id = t.dataset.toggle;
    openDays.has(id) ? openDays.delete(id) : openDays.add(id);
    t.closest('.day').classList.toggle('open');
  } else if (t.dataset.edit) {
    openEntry(S.entries.find((e) => e.id === t.dataset.edit));
  } else if (t.dataset.dup) {
    const e = S.entries.find((x) => x.id === t.dataset.dup);
    openEntry({ ...e, items: e.items.map((i) => ({ ...i })) }, true);
  } else if (t.dataset.del) {
    const e = S.entries.find((x) => x.id === t.dataset.del);
    if (confirm(`${fmtDate(e.date)} এর ${tk(entryTotal(e))} টাকার বাজার মুছে ফেলবেন?`)) {
      S.entries = S.entries.filter((x) => x.id !== e.id);
      save(); render(); toast('মুছে ফেলা হয়েছে');
    }
  }
});

/* ---------- বাজার যোগ / এডিট ---------- */
let editingId = null;
const dlg = $('#entryDialog');

function itemRowHTML(i = {}) {
  return `<div class="item-row">
    <div class="top-line">
      <input class="nm" placeholder="আইটেমের নাম, যেমন: আলু" list="itemSuggest" value="${esc(i.name)}">
      <select class="catsel" aria-label="ক্যাটাগরি"><option value="">ক্যাটাগরি</option>${CATS.map((c) => `<option ${c === i.cat ? 'selected' : ''}>${c}</option>`).join('')}</select>
      <button type="button" class="rm" aria-label="মুছুন">${ICON.x}</button>
    </div>
    <input class="q" placeholder="পরিমাণ" inputmode="decimal" value="${esc(i.qty ? bn(i.qty) : '')}">
    <select class="u" aria-label="একক">${UNITS.map((u) => `<option ${u === (i.unit || 'কেজি') ? 'selected' : ''}>${u}</option>`).join('')}</select>
    <div class="pwrap"><span>৳</span><input class="p" placeholder="দাম" inputmode="decimal" value="${esc(i.price ? bn(i.price) : '')}"></div>
  </div>`;
}
function openEntry(entry = null, asNew = false) {
  editingId = entry && !asNew ? entry.id : null;
  $('#entryTitle').textContent = editingId ? 'বাজার এডিট' : 'নতুন বাজার';
  const def = asNew || cur === monthKey(new Date()) ? todayStr() : `${cur}-01`;
  $('#entryDate').value = editingId ? entry.date : def;
  $('#entryNote').value = entry ? entry.note || '' : '';
  $('#itemRows').innerHTML = (entry ? entry.items : [{}, {}, {}]).map(itemRowHTML).join('');
  updateEntryTotal();
  dlg.showModal();
  if (!entry) setTimeout(() => $('#itemRows .nm').focus(), 50);
}
function updateEntryTotal() {
  $('#entryTotal').textContent = tk([...$$('#itemRows .p')].reduce((a, el) => a + num(el.value), 0));
}
$('#itemRows').addEventListener('input', (ev) => {
  if (ev.target.classList.contains('p')) updateEntryTotal();
  if (ev.target.classList.contains('nm')) {
    const row = ev.target.closest('.item-row');
    const name = normName(ev.target.value);
    const last = lastPurchase(name);
    const cat = row.querySelector('.catsel');
    if (last) {
      if (last.unit) row.querySelector('.u').value = last.unit;
      if (last.cat) cat.value = last.cat;
    } else if (!cat.value) cat.value = guessCat(name);
  }
});
$('#itemRows').addEventListener('click', (ev) => {
  if (!ev.target.closest('.rm')) return;
  ev.target.closest('.item-row').remove();
  if (!$('#itemRows').children.length) $('#itemRows').insertAdjacentHTML('beforeend', itemRowHTML());
  updateEntryTotal();
});
$('#itemRows').addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter' && ev.target.classList.contains('p')) { ev.preventDefault(); $('#addRow').click(); }
});
$('#addRow').addEventListener('click', () => {
  $('#itemRows').insertAdjacentHTML('beforeend', itemRowHTML());
  const all = $$('#itemRows .nm');
  all[all.length - 1].focus();
});
$('#closeEntry').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close(); });

$('#entryForm').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const items = [...$$('#itemRows .item-row')].map((r) => {
    const name = normName(r.querySelector('.nm').value);
    return {
      name,
      qty: en(r.querySelector('.q').value).trim(),
      unit: r.querySelector('.u').value,
      price: num(r.querySelector('.p').value),
      cat: r.querySelector('.catsel').value || guessCat(name) || 'অন্যান্য',
    };
  }).filter((i) => i.name);
  if (!items.length) { toast('অন্তত একটা আইটেম লিখুন'); return; }
  const date = $('#entryDate').value;
  if (!date) { toast('তারিখ দিন'); return; }
  const note = $('#entryNote').value.trim();
  const wasEdit = !!editingId;
  if (wasEdit) Object.assign(S.entries.find((x) => x.id === editingId), { date, items, note });
  else S.entries.push({ id: uid(), date, items, note, created: Date.now() });
  markPlanBought(date.slice(0, 7), items);
  save();
  dlg.close();
  cur = date.slice(0, 7);
  toast(wasEdit ? 'আপডেট হয়েছে ✓' : 'বাজার সেভ হয়েছে ✓');
  render();
});
function markPlanBought(k, items) {
  const plan = S.plans[k];
  if (!plan) return;
  const names = items.map((i) => i.name);
  plan.forEach((p) => { if (!p.done && names.some((n) => n === p.name || n.includes(p.name) || p.name.includes(n))) p.done = true; });
}

/* ---------- সাজেশন ও দামের ইতিহাস ---------- */
function allPurchases() {
  const out = [];
  S.entries.forEach((e) => e.items.forEach((i) => out.push({ ...i, date: e.date })));
  return out.sort((a, b) => b.date.localeCompare(a.date));
}
const lastPurchase = (name) => (name ? allPurchases().find((p) => p.name === name) || null : null);
function renderSuggest() {
  const names = new Set([...allPurchases().map((p) => p.name), ...Object.values(AUTO_CAT).flat()]);
  $('#itemSuggest').innerHTML = [...names].map((n) => `<option value="${esc(n)}">`).join('');
}

/* ---------- লিস্ট ---------- */
function renderPlan() {
  const plan = S.plans[cur] || [];
  const done = plan.filter((p) => p.done).length;
  $('#planPill').textContent = plan.length ? `${bn(done)}/${bn(plan.length)} কেনা` : 'খালি';
  $('#planProgress').innerHTML = plan.length ? `<div class="plan-prog">
    <div class="lbl"><span>${bn(plan.length)}টির মধ্যে ${bn(done)}টি কেনা হয়েছে</span><span>${bn(pct(done, plan.length))}%</span></div>
    <div class="bar"><i style="width:${pct(done, plan.length)}%"></i></div></div>` : '';
  $('#planList').innerHTML = plan.length
    ? [...plan].sort((a, b) => a.done - b.done).map((p) => `<li class="${p.done ? 'done' : ''}">
        <input type="checkbox" class="ck" data-check="${p.id}" ${p.done ? 'checked' : ''} aria-label="${esc(p.name)}">
        <span class="nm">${esc(p.name)}</span>${p.qty ? `<span class="q">${esc(p.qty)}</span>` : ''}
        <button class="del" data-pdel="${p.id}" aria-label="মুছুন">${ICON.x}</button></li>`).join('')
    : `<li class="empty-li">লিস্ট এখনো খালি। উপরে আইটেম লিখুন, বা নিচের বাটন থেকে তৈরি তালিকা আনুন।</li>`;
}
$('#planForm').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const name = normName($('#planName').value);
  if (!name) return;
  (S.plans[cur] ||= []).push({ id: uid(), name, qty: $('#planQty').value.trim(), done: false });
  save(); $('#planName').value = ''; $('#planQty').value = ''; $('#planName').focus();
  renderPlan();
});
function planClick(ev) {
  const plan = S.plans[cur] || [];
  const ck = ev.target.closest('[data-check]');
  const del = ev.target.closest('[data-pdel]');
  if (ck) {
    plan.find((x) => x.id === ck.dataset.check).done = ck.checked;
    save(); render();
  } else if (del) {
    S.plans[cur] = plan.filter((x) => x.id !== del.dataset.pdel); save(); render();
  }
}
$('#planList').addEventListener('click', planClick);
$('#planMini').addEventListener('click', planClick);
function addPlanItems(pairs) {
  const plan = (S.plans[cur] ||= []);
  let added = 0;
  pairs.forEach(([name, qty]) => { if (!plan.some((p) => p.name === name)) { plan.push({ id: uid(), name, qty, done: false }); added++; } });
  save(); renderPlan();
  toast(added ? `${bn(added)}টি আইটেম যোগ হয়েছে` : 'সব আইটেম আগে থেকেই আছে');
}
$('#copyPrevPlan').addEventListener('click', () => {
  const prev = S.plans[shiftMonth(cur, -1)] || [];
  if (!prev.length) { toast('আগের মাসে কোনো লিস্ট নেই'); return; }
  addPlanItems(prev.map((p) => [p.name, p.qty]));
});
$('#templatePlan').addEventListener('click', () => addPlanItems(TEMPLATE));
$('#clearDonePlan').addEventListener('click', () => { S.plans[cur] = (S.plans[cur] || []).filter((p) => !p.done); save(); renderPlan(); });

/* ---------- রিপোর্ট ---------- */
function renderReport() {
  const list = monthEntries(cur);
  const total = list.reduce((a, e) => a + entryTotal(e), 0);
  const prevK = shiftMonth(cur, -1);
  const prevTotal = monthTotal(prevK);

  if (!list.length) {
    $('#reportBox').innerHTML = `<div class="panel"><div class="empty"><div class="ill">${ICON.chart}</div><b>রিপোর্ট দেখানোর কিছু নেই</b>${monthName(cur)} মাসে কোনো বাজার যোগ করা হয়নি।</div></div>${trendPanel()}`;
    return;
  }
  const cats = catTotals(list);
  const byItem = {};
  list.forEach((e) => e.items.forEach((i) => {
    const x = (byItem[i.name] ||= { amt: 0, times: 0, qty: {} });
    x.amt += num(i.price); x.times++;
    if (i.qty) x.qty[i.unit] = (x.qty[i.unit] || 0) + num(i.qty);
  }));
  const items = Object.entries(byItem).sort((a, b) => b[1].amt - a[1].amt);
  const byDay = {};
  list.forEach((e) => { byDay[e.date] = (byDay[e.date] || 0) + entryTotal(e); });
  const maxDay = Object.entries(byDay).sort((a, b) => b[1] - a[1])[0];
  const weeks = [0, 0, 0, 0, 0];
  list.forEach((e) => { weeks[Math.min(4, Math.floor((parseDate(e.date).getDate() - 1) / 7))] += entryTotal(e); });

  const [y, m] = cur.split('-').map(Number);
  const dim = new Date(y, m, 0).getDate();
  const isCur = cur === monthKey(new Date());
  const perDay = total / (isCur ? new Date().getDate() : dim);
  const diff = prevTotal ? ((total - prevTotal) / prevTotal) * 100 : null;
  const budget = budgetOf(cur);
  const members = S.profile.members;
  const maxW = Math.max(...weeks, 1);

  $('#reportBox').innerHTML = `
    <div class="rep-hero">
      <small>${monthName(cur)} মাসের মোট বাজার খরচ${S.profile.family ? ' · ' + esc(S.profile.family) : ''}</small>
      <strong>${tk(total)}</strong>
      ${diff !== null ? `<span class="pill ${diff > 0 ? 'red' : 'lime'}">${diff > 0 ? '▲' : '▼'} আগের মাসের (${tk(prevTotal)}) চেয়ে ${bn(Math.abs(diff).toFixed(0))}% ${diff > 0 ? 'বেশি' : 'কম'}</span>` : `<span class="pill ghost">আগের মাসের কোনো হিসাব নেই</span>`}
    </div>

    <div class="kpi-grid">
      ${kpi('দৈনিক গড় খরচ', tk(perDay), isCur ? 'আজ পর্যন্ত হিসাবে' : 'পুরো মাসের হিসাবে', 'calendar', 'lime')}
      ${kpi('কতবার বাজার', `${bn(list.length)} বার`, `প্রতিবার গড় ${tk(total / list.length)}`, 'cart', 'blue')}
      ${kpi('সবচেয়ে বেশি খরচের দিন', tk(maxDay[1]), fmtDate(maxDay[0]), 'fire', 'red')}
      ${kpi('বাজেট', budget ? (total > budget ? tk(total - budget) + ' বেশি' : tk(budget - total) + ' বাকি') : '—', budget ? `বাজেট ছিল ${tk(budget)}` : 'বাজেট ঠিক করা নেই', 'target', 'amber')}
      ${kpi('জনপ্রতি খরচ', members ? tk(total / members) : '—', members ? `${bn(members)} জন সদস্য` : 'প্রোফাইলে সদস্য সংখ্যা দিন', 'users', 'pink')}
      ${isCur ? kpi('মাস শেষে আনুমানিক', tk(perDay * dim), 'এভাবে খরচ চললে', 'up', 'green') : kpi('সবচেয়ে বড় খাত', esc(cats[0][0]), `${tk(cats[0][1])} · ${bn(pct(cats[0][1], total))}%`, 'bag', 'green')}
    </div>

    <div class="rep-cols">
      <div class="panel"><div class="panel-head"><div><h3>কোন খাতে কত খরচ</h3><p>ক্যাটাগরি অনুযায়ী ভাগ</p></div></div>
        <div class="panel-body">${cats.map(([c, v]) => hbar(c, v, total, cats[0][1])).join('')}</div></div>
      <div class="panel"><div class="panel-head"><div><h3>সপ্তাহ অনুযায়ী খরচ</h3><p>মাসের কোন সপ্তাহে কত</p></div></div>
        <div class="panel-body"><div class="vbars">${weeks.map((w, i) => `<div class="col cur"><span class="v">${w ? tk(w) : ''}</span><i style="height:${(w / maxW) * 100}%"></i>${['১ম', '২য়', '৩য়', '৪র্থ', '৫ম'][i]} সপ্তাহ</div>`).join('')}</div></div></div>
    </div>

    <div class="panel" style="margin-top:16px"><div class="panel-head"><div><h3>আইটেম অনুযায়ী হিসাব</h3><p>কোন জিনিস কতটুকু, কত টাকার কেনা হলো</p></div><span class="pill ghost">${bn(items.length)}টি আইটেম</span></div>
      <div class="panel-body tbl-wrap"><table class="rep"><thead><tr><th>আইটেম</th><th>মোট পরিমাণ</th><th class="r">কতবার</th><th class="r">মোট দাম</th></tr></thead>
      <tbody>${items.map(([n, x]) => `<tr><td>${esc(n)}</td>
        <td>${Object.entries(x.qty).map(([u, q]) => bn(+q.toFixed(2)) + ' ' + esc(u)).join(', ') || '—'}</td>
        <td class="r">${bn(x.times)}</td><td class="r">${tk(x.amt)}</td></tr>`).join('')}
        <tr class="tot"><td colspan="3">সর্বমোট</td><td class="r">${tk(total)}</td></tr></tbody></table></div></div>

    <div class="rep-cols">
      <div class="panel"><div class="panel-head"><div><h3>দিন অনুযায়ী তালিকা</h3><p>প্রতিটি বাজারের খরচ</p></div></div>
        <div class="panel-body tbl-wrap"><table class="rep"><thead><tr><th>তারিখ</th><th class="r">আইটেম</th><th class="r">খরচ</th></tr></thead>
        <tbody>${[...list].reverse().map((e) => `<tr><td>${fmtDate(e.date)}</td><td class="r">${bn(e.items.length)}</td><td class="r">${tk(entryTotal(e))}</td></tr>`).join('')}</tbody></table></div></div>
      ${trendPanel()}
    </div>

    <div class="panel" style="margin-top:16px"><div class="panel-head"><div><h3>দামের ইতিহাস</h3><p>কোনো আইটেমের দাম আগে কত ছিল দেখুন</p></div></div>
      <div class="panel-body">
        <select id="priceItem"><option value="">আইটেম বাছুন</option>${[...new Set(allPurchases().map((p) => p.name))].sort().map((n) => `<option>${esc(n)}</option>`).join('')}</select>
        <div id="priceHist" class="tbl-wrap"></div>
      </div></div>

    <div class="no-print"><button class="btn lime big block" onclick="window.print()">প্রিন্ট / PDF হিসেবে সেভ করুন</button></div>`;

  $('#priceItem').addEventListener('change', (ev) => renderPriceHist(ev.target.value));
}
function trendPanel() {
  const ks = Array.from({ length: 6 }, (_, i) => shiftMonth(cur, i - 5));
  const vals = ks.map(monthTotal);
  const max = Math.max(...vals, 1);
  return `<div class="panel" style="margin-bottom:0"><div class="panel-head"><div><h3>গত ৬ মাসের খরচ</h3><p>মাস অনুযায়ী তুলনা</p></div></div>
    <div class="panel-body"><div class="vbars">${ks.map((k, i) => `<div class="col ${k === cur ? 'cur' : ''}"><span class="v">${vals[i] ? tk(vals[i]) : ''}</span>
      <i style="height:${(vals[i] / max) * 100}%"></i>${shortMonth(k).slice(0, 4)}</div>`).join('')}</div></div></div>`;
}
function renderPriceHist(name) {
  if (!name) { $('#priceHist').innerHTML = ''; return; }
  const rows = allPurchases().filter((p) => p.name === name).slice(0, 15);
  $('#priceHist').innerHTML = `<table class="rep" style="margin-top:12px"><thead><tr><th>তারিখ</th><th>পরিমাণ</th><th class="r">দাম</th><th class="r">প্রতি একক</th></tr></thead><tbody>
    ${rows.map((p) => { const q = num(p.qty); return `<tr><td>${fmtDate(p.date)}</td><td>${p.qty ? bn(esc(p.qty)) + ' ' + esc(p.unit) : '—'}</td>
      <td class="r">${tk(num(p.price))}</td><td class="r">${q ? tk(num(p.price) / q) + '/' + esc(p.unit) : '—'}</td></tr>`; }).join('')}</tbody></table>`;
}

/* ---------- প্রোফাইল ---------- */
function renderProfile() {
  const p = S.profile;
  $('#profName').textContent = p.name || 'আপনার নাম';
  $('#profFamily').textContent = [p.family, p.area].filter(Boolean).join(' · ') || 'নিচে তথ্য দিয়ে প্রোফাইল সাজান';
  $('#removePhoto').hidden = !p.photo;
  const months = new Set(S.entries.map((e) => e.date.slice(0, 7))).size;
  const all = S.entries.reduce((a, e) => a + entryTotal(e), 0);
  $('#profStats').innerHTML = `<div><b>${bn(months)}</b><span>মাসের হিসাব</span></div><div><b>${bn(S.entries.length)}</b><span>বার বাজার</span></div><div><b>${tk(all)}</b><span>মোট খরচ</span></div>`;
  $('#pfName').value = p.name;
  $('#pfFamily').value = p.family;
  $('#pfMembers').value = p.members ? bn(p.members) : '';
  $('#pfArea').value = p.area;
}
$('#profileForm').addEventListener('submit', (ev) => {
  ev.preventDefault();
  Object.assign(S.profile, {
    name: $('#pfName').value.trim(),
    family: $('#pfFamily').value.trim(),
    members: Math.max(0, Math.round(num($('#pfMembers').value))),
    area: $('#pfArea').value.trim(),
  });
  if (save()) toast('প্রোফাইল সেভ হয়েছে ✓');
  render();
});
$('#photoInput').addEventListener('change', (ev) => {
  const f = ev.target.files[0];
  ev.target.value = '';
  if (!f) return;
  const img = new Image();
  img.onload = () => {
    // ছোট করে সেভ, যাতে জায়গা কম লাগে
    const size = 220, c = document.createElement('canvas');
    c.width = c.height = size;
    const s = Math.min(img.width, img.height);
    c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
    S.profile.photo = c.toDataURL('image/jpeg', 0.82);
    URL.revokeObjectURL(img.src);
    if (save()) toast('ছবি সেভ হয়েছে ✓');
    render();
  };
  img.onerror = () => toast('ছবিটা খোলা যায়নি');
  img.src = URL.createObjectURL(f);
});
$('#removePhoto').addEventListener('click', () => { S.profile.photo = ''; save(); render(); });

/* ---------- সেটিংস ---------- */
function renderSettings() {
  const b = S.budgets[cur] ?? S.defaultBudget;
  $('#budgetInput').value = b ? bn(b) : '';
  $('#budgetDefault').checked = !!S.defaultBudget && S.budgets[cur] === undefined;
}
$('#budgetForm').addEventListener('submit', (ev) => {
  ev.preventDefault();
  const v = num($('#budgetInput').value);
  if ($('#budgetDefault').checked) { S.defaultBudget = v; delete S.budgets[cur]; } else S.budgets[cur] = v;
  save(); toast(`বাজেট ${tk(v)} সেভ হয়েছে ✓`);
});
$('#backupBtn').addEventListener('click', () => download(`bazar-hishab-backup-${todayStr()}.json`, JSON.stringify(S, null, 2), 'application/json'));
$('#restoreFile').addEventListener('change', async (ev) => {
  const f = ev.target.files[0];
  if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!Array.isArray(data.entries)) throw new Error();
    if (!confirm(`ব্যাকআপে ${bn(data.entries.length)}টি বাজারের হিসাব আছে। এখনকার ডাটার বদলে এটা বসাবেন?`)) return;
    S = normalize(data); save(); render(); toast('ব্যাকআপ ফেরত আনা হয়েছে ✓');
  } catch { toast('ফাইলটা ঠিক নেই'); }
  ev.target.value = '';
});
$('#csvBtn').addEventListener('click', () => {
  const rows = [['তারিখ', 'আইটেম', 'পরিমাণ', 'একক', 'ক্যাটাগরি', 'দাম', 'নোট']];
  [...monthEntries(cur)].reverse().forEach((e) => e.items.forEach((i) => rows.push([e.date, i.name, i.qty, i.unit, i.cat, num(i.price), e.note || ''])));
  rows.push(['', 'সর্বমোট', '', '', '', monthTotal(cur), '']);
  const csv = rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
  download(`bazar-${cur}.csv`, '﻿' + csv, 'text/csv');
});
$('#resetBtn').addEventListener('click', () => {
  if (confirm('সত্যিই সব হিসাব মুছে ফেলবেন? এটা আর ফেরত আনা যাবে না।') && confirm('শেষবার জিজ্ঞেস করছি: সব মুছবেন?')) {
    S = emptyState(); save(); render(); toast('সব ডাটা মুছে ফেলা হয়েছে');
  }
});
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- নেভিগেশন ---------- */
function go(v) {
  view = v;
  $$('.view').forEach((s) => s.classList.toggle('active', s.id === 'view-' + v));
  $$('.nav [data-view]').forEach((b) => b.classList.toggle('active', b.dataset.view === v));
  window.scrollTo(0, 0);
  render();
}
document.addEventListener('click', (ev) => {
  const nav = ev.target.closest('[data-view]');
  if (nav) return go(nav.dataset.view);
  const g = ev.target.closest('[data-goto]');
  if (g) return go(g.dataset.goto);
  if (ev.target.closest('[data-add], #addBtn')) openEntry();
});
$('#prevMonth').addEventListener('click', () => { cur = shiftMonth(cur, -1); render(); });
$('#nextMonth').addEventListener('click', () => { cur = shiftMonth(cur, 1); render(); });
$('#thisMonthBtn').addEventListener('click', () => { cur = monthKey(new Date()); render(); });

/* ---------- অফলাইন (শুধু http/https এ চলে) ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

fillIcons();
render();
