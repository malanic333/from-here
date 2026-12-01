/* from here. — a small experiment in living. Everything stays on this phone (localStorage). */
(() => {
'use strict';

/* ---------- icons (Lucide, ISC licence) ---------- */
const P = {
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  sparkles:'<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
  mountain:'<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
  storm:'<path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/>',
  anchor:'<path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',
  deck:'<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  dot:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  mic:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v3"/>',
  play:'<polygon points="7 4 19 12 7 20 7 4"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  bars:'<rect x="4" y="11" width="4" height="9" rx="1" fill="currentColor"/><rect x="10" y="5" width="4" height="15" rx="1" fill="currentColor"/><rect x="16" y="8" width="4" height="12" rx="1" fill="currentColor"/>',
  back:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  compass:'<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',
  bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  left:'<path d="m15 18-6-6 6-6"/>',
  right:'<path d="m9 18 6-6-6-6"/>',
  flag:'<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = ic(el.dataset.icon));

/* ---------- options ---------- */
const ENERGY = [['low','🪫','low'],['ok','🙂','ok'],['good','⚡','good']];
const MOOD = [['flat','😶','Flat'],['anxious','😰','Anxious'],['grieving','😔','Grieving'],['calm','😌','Calm'],['excited','🤩','Excited'],['frustrated','😤','Frustrated']];
const CYCLE = [['missing','moon','Missing'],['dreaming','cloud','Dreaming'],['excited','sparkles','Excited'],['reality','mountain','Reality'],['doubting','storm','Doubting'],['steady','anchor','Steady']];
const PRACTICE = [['sent','📨','sent it anyway'],['no','🛡️','handled a no'],['back','🔁','came back after a memory'],['done','✅','finished without perfecting'],['dir','🧭','kept direction']];
const CARE = [['body','🚿','Body'],['home','🧹','Home'],['food','🥣','Food'],['rest','🌙','Rest']];
const JOY = [['create','🎨','Creating'],['laugh','😂','Laughing'],['jack','🐕','Jack'],['music','🎵','Music'],['comfort','☕','Comfort'],['explore','🌍','Exploring']];
const ADJUST = [['package','📦','package'],['workflow','⚙️','workflow'],['day','🌤️','the day']];
const TYPES = [['hotel','🏨','hotel'],['restaurant','🍽️','restaurant'],['clinic','🩺','clinic'],['vet','🐾','vet'],['coach','🏋️','coach'],['agency','🏢','agency']];
const RESP = [['waiting','⏳','waiting'],['interested','✨','interested'],['price','💬','asked price'],['objection','🤔','objection'],['no','🙅','no'],['booked','📅','booked']];
const MULTI = new Set(['moods','practised','care','enjoyed','adjusted']);
const MANTRAS = [
  'Reassess the package, not the career.',
  "I don't know yet. That's why I'm doing the experiment.",
  'Reassess the workflow, not your potential.',
  'An idea is not an obligation.',
  'Reassess the day, not your life.',
  'Make myself bigger and the task smaller.',
  'My suffering does not need to remain active in order to remain valid.',
  'I can experience disappointment without changing direction.'
];

/* ---------- dates ---------- */
const pad = n => String(n).padStart(2,'0');
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dateOf = k => { const [y,m,d] = k.split('-').map(Number); return new Date(y,m-1,d); };
const addDays = (k,n) => { const d = dateOf(k); d.setDate(d.getDate()+n); return keyOf(d); };
const TODAY = keyOf(new Date());
const START = '2026-12-01';
const REVIEW = '2026-12-15';
const MIN = TODAY < START ? TODAY : START;
const fmt = k => dateOf(k).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'}).replace(/^(\w+)/,'$1 ·').replace(',', '').toUpperCase();

/* ---------- storage ---------- */
const KEY = 'fromhere.v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { S = {}; }
S.days ||= {}; S.outreach ||= []; S.ideas ||= [];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const day = k => (S.days[k] ||= {});
const logged = k => { const d = S.days[k]; return !!d && Object.keys(d).some(x => { const v = d[x]; return Array.isArray(v) ? v.length : v !== undefined && v !== '' && v !== false && v !== 0; }); };

/* ---------- ui state ---------- */
let tab = (() => { const n = new Date(), d = n.getDay(), h = n.getHours(); return d >= 1 && d <= 5 && h >= 9 && h < 18 ? 'focus' : 'today'; })();
let cur = TODAY;
const $ = s => document.querySelector(s);
const view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function toast(t){
  const el = $('#toast'); el.textContent = t; el.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 1800);
}

/* mantra: one line a day, rotating */
{ const n = Math.round((dateOf(TODAY) - dateOf(START)) / 864e5), L = MANTRAS.length; $('#mantra').textContent = MANTRAS[((n % L) + L) % L]; }

/* tabs */
function renderTabs(){
  $('#tabs').innerHTML = [['focus','target','Focus'],['today','sun','Today'],['outreach','send','Outreach'],['progress','bars','Progress']]
    .map(([id,i,l]) => `<button class="tile tab" data-tab="${id}" aria-pressed="${tab===id}">${ic(i)}<span>${l}</span></button>`).join('');
}
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('[data-tab]'); if (!b || b.dataset.tab === tab) return;
  tab = b.dataset.tab; renderTabs(); render(true);
});

/* ---------- tiles ---------- */
const tiles = (k, opts, cls='', icon=false) =>
  opts.map(([v,e,l]) => `<button class="tile ${cls}" data-k="${k}" data-v="${v}" aria-pressed="false">${icon ? ic(e) : `<span class="e">${e}</span>`}<span>${l}</span></button>`).join('');

function isOn(d, k, v){
  if (MULTI.has(k)) return (d[k] || []).includes(v);
  if (k === 'stars') return (d.stars || 0) >= +v;
  if (k === 'anchorDone') return !!d.anchorDone;
  return d[k] === v;
}
function sync(){
  const d = day(cur);
  view.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', isOn(d, b.dataset.k, b.dataset.v)));
  const r = view.querySelector('.reveal'); if (r) r.classList.toggle('open', d.startOver === 'yes');
}

/* ---------- TODAY ---------- */
function renderToday(){
  const d = day(cur);
  return `
  <section class="card">
    <div class="anchor-top">
      <span>${fmt(cur)}</span>
      <span class="nav">
        <button data-step="-1" aria-label="Previous day" ${cur <= MIN ? 'disabled' : ''}>${ic('left')}</button>
        ${cur === TODAY ? ic('sun') : `<button data-step="0" aria-label="Back to today">${ic('sun')}</button>`}
        <button data-step="1" aria-label="Next day" ${cur >= TODAY ? 'disabled' : ''}>${ic('right')}</button>
      </span>
    </div>
    <h2>Today's anchor</h2>
    <input class="field" id="anchor" maxlength="80" placeholder="One concrete thing for today" value="${esc(d.anchor)}" enterkeyhint="done">
    <button class="did" data-k="anchorDone" aria-pressed="false"><span class="dot"></span>I did it.</button>
    <p class="hint"><em>A change in my emotional state does not require a change in my life direction.</em></p>
  </section>

  <section class="card"><h2>Energy</h2><div class="row" style="--n:3">${tiles('energy',ENERGY,'big')}</div></section>
  <section class="card"><h2>Mood</h2><div class="row six" style="--n:6">${tiles('moods',MOOD)}</div></section>
  <section class="card"><h2>Where am I right now?</h2><div class="row six" style="--n:6">${tiles('cycle',CYCLE,'',true)}</div>
    <p class="hint">Notice where you are. No stage is a failure.</p></section>

  <div class="optional">optional</div>

  <section class="card"><h2>Daily practice</h2><div class="row practice" style="--n:5">${
    PRACTICE.map(([v,e,l]) => `<button class="tile${v==='back'?' glow':''}" data-k="practised" data-v="${v}" aria-pressed="false"><span class="e">${e}</span><span>${l}</span></button>`).join('')
  }</div></section>

  <section class="card"><h2>Looked after my life</h2><div class="row care" style="--n:4">${
    CARE.map(([v,e,l]) => `<button class="tile" data-k="care" data-v="${v}" aria-pressed="false"><span class="e">${e}</span><span>${l}</span><span class="dot"></span></button>`).join('')
  }</div><p class="hint">Something counts. It doesn't have to be everything.</p></section>

  <section class="card"><h2>Something I enjoyed today</h2><div class="row six joy" style="--n:6">${tiles('enjoyed',JOY)}</div></section>

  <section class="card"><h2>Wanted to start over?</h2>
    <div class="yn">
      <button class="tile" data-k="startOver" data-v="yes" aria-pressed="false">Yes</button>
      <button class="tile" data-k="startOver" data-v="no" aria-pressed="false">No</button>
    </div>
    <div class="reveal"><div>
      <p class="label">Adjusted instead</p>
      <div class="row" style="--n:3">${tiles('adjusted',ADJUST)}</div>
    </div></div>
  </section>

  <section class="card"><h2>Enjoyed the work</h2>
    <div class="stars">${[1,2,3,4,5].map(n => `<button class="star" data-k="stars" data-v="${n}" aria-label="${n} star${n>1?'s':''}" aria-pressed="false">★</button>`).join('')}</div>
  </section>

  ${d.note || noteOpen
    ? `<div class="note-wrap"><input class="field" id="note" maxlength="120" placeholder="One line, if you like" value="${esc(d.note)}" enterkeyhint="done"></div>`
    : `<button class="note-btn" id="noteBtn">✏️ <span>add a line</span></button>`}

  <section class="card"><h2>${ic('bulb')}Maybe later</h2>
    <div class="ideas">
      ${S.ideas.map((it,i) => `<div class="idea"><input data-idea="${i}" value="${esc(it.t)}" maxlength="90" enterkeyhint="done"><button data-keep="${i}" aria-label="Mark for review" aria-pressed="${!!it.keep}">${ic('bookmark')}</button></div>`).join('')}
      <div class="idea new"><input id="newIdea" placeholder="Park an idea here…" maxlength="90" enterkeyhint="done"><button id="addIdea" aria-label="Add idea">${ic('plus')}</button></div>
    </div>
    <p class="hint center"><em>An idea is not an obligation.</em><br>Review on 15 December</p>
  </section>`;
}
let noteOpen = false;

/* ---------- OUTREACH ---------- */
const optOf = (list, v) => list.find(o => o[0] === v) || ['','·',''];
function outreachCounts(){
  const o = S.outreach;
  return { sent:o.length, interested:o.filter(x => x.response==='interested' || x.response==='price').length, booked:o.filter(x => x.response==='booked').length };
}
function renderOutreach(){
  const c = outreachCounts();
  const list = [...S.outreach].sort((a,b) => b.at - a.at);
  return `
  <section class="card" style="text-align:center">
    <button class="plus" id="newEntry" aria-label="Add outreach">${ic('plus')}</button>
    <p class="hint center" style="margin-top:8px">Sent a message? Tap +</p>
  </section>
  <section class="card"><div class="nums">
    <div class="num"><b>${c.sent}</b><span>sent</span></div>
    <div class="num"><b>${c.interested}</b><span>interested</span></div>
    <div class="num"><b>${c.booked}</b><span>booked</span></div>
  </div></section>
  <section class="card"><h2>Messages</h2><div class="entries">
    ${list.length ? list.map(x => `<button class="entry" data-entry="${x.id}">
        <span class="e">${optOf(TYPES,x.type)[1]}</span>
        <span class="who"><b>${esc(x.who) || 'Someone'}</b><span>${dateOf(x.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'})} · ${optOf(RESP,x.response)[2] || '—'}</span></span>
        <span class="resp">${optOf(RESP,x.response)[1]}</span></button>`).join('')
      : `<p class="empty">Nothing here yet. That's fine.</p>`}
  </div></section>`;
}

let draft = null;
function openSheet(entry){
  draft = entry ? {...entry} : { id:Date.now().toString(36), who:'', type:'', response:'waiting', date:TODAY, at:Date.now(), isNew:true };
  const sh = $('#sheet');
  sh.innerHTML = `<div class="grab"></div>
    <section class="card"><h2>Who</h2><input class="field" id="who" maxlength="60" placeholder="Name or place" value="${esc(draft.who)}" enterkeyhint="done"></section>
    <section class="card"><h2>Type</h2><div class="row six" style="--n:6">${tiles('type',TYPES)}</div></section>
    <section class="card"><h2>Response</h2><div class="row six" style="--n:6">${tiles('response',RESP)}</div></section>
    <div class="sheet-actions">
      ${draft.isNew ? '' : '<button class="btn ghost" id="delEntry">Delete</button>'}
      <button class="btn" id="saveEntry">${draft.isNew ? 'Add' : 'Save'}</button>
    </div>`;
  syncSheet();
  $('#scrim').hidden = false; sh.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => { $('#scrim').classList.add('show'); sh.classList.add('show'); }));
}
function syncSheet(){
  $('#sheet').querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', draft[b.dataset.k] === b.dataset.v));
}
function closeSheet(){
  const sh = $('#sheet'); $('#scrim').classList.remove('show'); sh.classList.remove('show');
  setTimeout(() => { sh.hidden = true; $('#scrim').hidden = true; }, 420);
}
$('#scrim').addEventListener('click', closeSheet);
$('#sheet').addEventListener('click', e => {
  const t = e.target.closest('[data-k]');
  if (t){ draft[t.dataset.k] = draft[t.dataset.k] === t.dataset.v ? '' : t.dataset.v; syncSheet(); return; }
  if (e.target.closest('#saveEntry')){
    draft.who = $('#who').value.trim();
    const { isNew, ...x } = draft;
    const i = S.outreach.findIndex(o => o.id === x.id);
    if (i >= 0) S.outreach[i] = x; else S.outreach.push(x);
    save(); closeSheet(); render(); toast(isNew ? 'Sent. That counts.' : 'Saved');
    return;
  }
  const del = e.target.closest('#delEntry');
  if (del){
    if (!del.dataset.sure){ del.dataset.sure = 1; del.textContent = 'Sure?'; return; }
    S.outreach = S.outreach.filter(o => o.id !== draft.id); save(); closeSheet(); render();
  }
});

/* ---------- PROGRESS ---------- */
function experimentDays(){ const out = []; for (let k = START; k < REVIEW; k = addDays(k,1)) out.push(k); return out; }
function evidence(){
  let returned = 0, sent = 0, done = 0, dir = 0;
  const perDay = {};
  S.outreach.forEach(o => perDay[o.date] = (perDay[o.date] || 0) + 1);
  const keys = new Set([...Object.keys(S.days), ...Object.keys(perDay)]);
  keys.forEach(k => {
    const d = S.days[k] || {}, p = d.practised || [];
    returned += p.includes('back') ? Math.max(d.returns || 0, 1) : (d.returns || 0);
    sent += Math.max(perDay[k] || 0, p.includes('sent') ? 1 : 0);
    if (p.includes('done')) done++;
    if (p.includes('dir') || d.anchorDone) dir++;
  });
  return { returned, sent, done, dir };
}
function renderProgress(){
  const ev = evidence();
  const days = experimentDays();
  return `
  <section class="card"><h2>Evidence of change</h2>
    <div class="nums two">
      <div class="num">${ic('back')}<b>${ev.returned}</b><span>Times I returned</span></div>
      <div class="num">${ic('send')}<b>${ev.sent}</b><span>Messages sent</span></div>
      <div class="num">${ic('check')}<b>${ev.done}</b><span>Finished imperfectly</span></div>
      <div class="num">${ic('compass')}<b>${ev.dir}</b><span>Days I kept direction</span></div>
    </div>
  </section>
  <section class="card"><h2>1 — 14 December</h2>
    <div class="cal">${days.map(k => {
      const d = S.days[k] || {}, mk = (d.moods || [])[0], m = optOf(MOOD, mk)[1];
      const has = logged(k);
      return `<button class="day${has ? '' : ' off'}${k===TODAY ? ' today' : ''}${(d.moods||[]).length > 1 ? ' many' : ''}" data-goto="${k}" ${k > TODAY ? 'disabled' : ''} aria-label="${k}">${mk ? m : (has ? '·' : '')}<small>${+k.slice(8)}</small></button>`;
    }).join('')}</div>
    <div class="review">${ic('flag')}<div><b>15 December · review day</b><span>Look back at the dots and the ideas you parked.</span></div></div>
  </section>
  <div class="links"><button id="backup">Back up my data</button><button id="restore">Restore</button></div>`;
}

/* ---------- render ---------- */
function render(animate){
  view.innerHTML = tab === 'focus' ? renderFocus() : tab === 'today' ? renderToday() : tab === 'outreach' ? renderOutreach() : renderProgress();
  if (tab === 'today') sync();
  if (tab === 'focus') tick();
  if (animate){ view.classList.remove('enter'); void view.offsetWidth; view.classList.add('enter'); }
}

/* taps */
view.addEventListener('click', e => {
  const t = e.target.closest('[data-k]');
  if (t && tab === 'today'){
    const d = day(cur), k = t.dataset.k, v = t.dataset.v;
    if (MULTI.has(k)){ const a = d[k] ||= []; const i = a.indexOf(v); i >= 0 ? a.splice(i,1) : a.push(v); }
    else if (k === 'stars') d.stars = d.stars === +v ? 0 : +v;
    else if (k === 'anchorDone') d.anchorDone = !d.anchorDone;
    else d[k] = d[k] === v ? undefined : v;
    if (k === 'startOver' && d.startOver !== 'yes') d.adjusted = [];
    save(); sync(); return;
  }
  const st = e.target.closest('[data-step]');
  if (st){ const n = +st.dataset.step; cur = n === 0 ? TODAY : addDays(cur, n); if (cur > TODAY) cur = TODAY; if (cur < MIN) cur = MIN; noteOpen = false; render(true); return; }
  if (e.target.closest('#noteBtn')){ noteOpen = true; render(); $('#note').focus(); return; }
  const keep = e.target.closest('[data-keep]');
  if (keep){ const it = S.ideas[+keep.dataset.keep]; it.keep = !it.keep; keep.setAttribute('aria-pressed', it.keep); save(); return; }
  if (e.target.closest('#addIdea')) return addIdea();
  if (e.target.closest('#newEntry')) return openSheet();
  const en = e.target.closest('[data-entry]');
  if (en) return openSheet(S.outreach.find(o => o.id === en.dataset.entry));
  const go = e.target.closest('[data-goto]');
  if (go){ cur = go.dataset.goto; tab = 'today'; renderTabs(); render(true); window.scrollTo({top:0,behavior:'smooth'}); return; }
  if (e.target.closest('#backup')) return backup();
  if (e.target.closest('#restore')) return restore();
});

/* text fields save as you type; ideas removed when emptied */
view.addEventListener('input', e => {
  if (e.target.id === 'anchor'){ day(cur).anchor = e.target.value; save(); }
  if (e.target.id === 'note'){ day(cur).note = e.target.value; save(); }
  if (e.target.dataset.idea !== undefined){ S.ideas[+e.target.dataset.idea].t = e.target.value; save(); }
});
view.addEventListener('focusout', e => {
  if (e.target.dataset.idea !== undefined && !e.target.value.trim()){ S.ideas.splice(+e.target.dataset.idea,1); save(); render(); }
});
view.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (e.target.id === 'newIdea'){ e.preventDefault(); addIdea(); }
  else if (e.target.tagName === 'INPUT') e.target.blur();
});
function addIdea(){
  const el = $('#newIdea'), t = el.value.trim(); if (!t) return el.focus();
  S.ideas.push({ t, at:Date.now() }); save(); render(); toast('Parked. No need to act on it.');
}

/* backup / restore */
async function backup(){
  const txt = JSON.stringify(S);
  try { await navigator.clipboard.writeText(txt); toast('Copied. Paste it into a note to keep it.'); }
  catch { prompt('Copy this and keep it somewhere safe:', txt); }
}
function restore(){
  const txt = prompt('Paste a backup here:'); if (!txt) return;
  try {
    const d = JSON.parse(txt); if (!d || typeof d.days !== 'object') throw 0;
    S = { days:d.days || {}, outreach:d.outreach || [], ideas:d.ideas || [], focus:d.focus || {} }; save(); toast('Restored'); setTimeout(() => location.reload(), 600);
  } catch { toast("That didn't look like a backup"); }
}

/* ---------- spiral ---------- */
const calm = $('#calm');
let breathTimer = null;
$('#spiralBtn').addEventListener('click', () => {
  calm.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => calm.classList.add('show')));
  $('#calmBreath').hidden = false; $('#calmBack').hidden = true; $('#calmSkip').hidden = false;
  breathe();
});
function breathe(){
  const dot = $('#breathDot'), word = $('#breathWord'), count = $('#breathCount');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const steps = []; for (let r = 1; r <= 3; r++) steps.push(['in',4,r],['out',6,r]);
  let i = 0;
  dot.style.transition = 'none'; dot.style.transform = 'scale(.55)';
  const next = () => {
    if (i >= steps.length) return showBack();
    const [dir, s, r] = steps[i++];
    word.textContent = dir === 'in' ? 'Breathe in' : 'Breathe out';
    count.textContent = `${r} of 3`;
    if (!reduce){ dot.style.transition = `transform ${s}s cubic-bezier(.45,0,.55,1)`; dot.style.transform = dir === 'in' ? 'scale(1)' : 'scale(.55)'; }
    breathTimer = setTimeout(next, s * 1000);
  };
  breathTimer = setTimeout(next, 400);
}
function showBack(){
  clearTimeout(breathTimer);
  $('#calmBreath').hidden = true; $('#calmBack').hidden = false; $('#calmSkip').hidden = true;
}
$('#calmSkip').addEventListener('click', showBack);
$('#calmBack').addEventListener('click', e => {
  const b = e.target.closest('[data-return]'); if (!b) return;
  const d = day(TODAY);
  d.returns = (d.returns || 0) + 1;
  (d.returnedTo ||= []).push(b.dataset.return);
  d.practised ||= []; if (!d.practised.includes('back')) d.practised.push('back');
  save();
  calm.classList.remove('show');
  setTimeout(() => { calm.hidden = true; }, 600);
  render(); toast('You came back. That counts.');
});

/* ---------- FOCUS ---------- */
S.focus ||= {};
const F = S.focus;
F.tasks ||= []; F.parked ||= []; F.deadlines ||= [];
let showDump = false, parkOpen = false, listening = null;

const KINDS = {
  website:  { icon:'monitor', label:'WEBSITE',   title:'Finish the website',     sub:'Minimum publishable version',
              steps:['Open the website editor.','Pick the one section that isn’t done.','Change only that section.','Write where I stopped.'] },
  deck:     { icon:'deck',    label:'DECK',      title:'Prepare one client deck', sub:'One reusable version',
              steps:['Open the deck.','Choose the one deck I’d send a hotel.','Fix only what’s wrong on it.','Export it as PDF.'] },
  outreach: { icon:'send',    label:'OUTREACH',  title:'Contact the first hotel', sub:'Test the offer',
              steps:['Pick one hotel.','Open my message.','Change the first line for them.','Send it.'] },
  contract: { icon:'file',    label:'CONTRACTS', title:'Get contracts ready',     sub:'Only when a client says yes',
              steps:['Open the contract template.','Fill in my details.','Save it as a blank.'] },
};
const ORDER = ['deadline','website','deck','outreach','other','contract'];
const NUMS = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
const WEEKDAYS = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
const uid = () => Math.random().toString(36).slice(2,9);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const active = () => F.tasks.filter(t => t.status === 'active');
const curTask = () => F.tasks.find(t => t.id === F.cur && t.status === 'active') || active()[0];
const curStepIdx = t => t.steps.findIndex(s => !s.done);
const daysLeft = due => Math.round((dateOf(due) - dateOf(TODAY)) / 864e5);
const clockText = () => { const n = new Date(); return `${n.toLocaleDateString('en-GB',{weekday:'long'}).toUpperCase()} · ${pad(n.getHours())}:${pad(n.getMinutes())}`; };

function deadlineOf(line){
  const l = line.toLowerCase();
  if (!/\b(expire[sd]?|expiring|cancel\w*|ends?|ending|deadline|due|tomorrow|today|tonight)\b|\bin\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+days?\b|\bby\s+(mon|tue|wed|thu|fri|sat|sun)/.test(l)) return null;
  let days = 3;
  const m = l.match(/\bin\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+days?\b/);
  if (m) days = NUMS[m[1]] ?? +m[1];
  else if (/\btomorrow\b/.test(l)) days = 1;
  else if (/\b(today|tonight)\b/.test(l)) days = 0;
  else { const w = WEEKDAYS.findIndex(d => l.includes(d.slice(0,3)) && new RegExp('\\b' + d.slice(0,3)).test(l)); if (w >= 0) days = ((w - new Date().getDay()) + 7) % 7 || 7; }
  const name = (line.split(/\s+(?:is\s+|will\s+)?(?:expire|expires|expiring|cancel|cancels|cancelling|canceling|ends?|ending|due|deadline|by|in|tomorrow|today)\b/i)[0] || line).trim().replace(/^(my|the)\s+/i,'');
  return { id:uid(), name:cap(name || 'Something'), due:addDays(TODAY, days), asked:false };
}
function kindOf(l){
  l = l.toLowerCase();
  if (/contract/.test(l)) return 'contract';
  if (/\b(web ?site|site|homepage|landing page|webflow)\b/.test(l)) return 'website';
  if (/\b(deck|decks|slides?|presentation|pitch|pdf)\b/.test(l)) return 'deck';
  if (/(outreach|client|hotel|message|e-?mail|\bdm\b|reach out|contact|proposal)/.test(l)) return 'outreach';
  return 'other';
}
function makeTask(kind, line){
  const k = KINDS[kind];
  if (k) return { id:uid(), kind, title:k.title, sub:k.sub, steps:k.steps.map(t => ({t, done:false})), status:'active' };
  const t = cap(line.replace(/[.!]+$/,''));
  return { id:uid(), kind:'other', title:t, sub:'Smallest visible piece', steps:['Open it.','Do the smallest visible piece.','Write where I stopped.'].map(t => ({t, done:false})), status:'active' };
}
function arrange(){
  const rank = t => ORDER.indexOf(t.kind);
  const live = F.tasks.filter(t => t.status === 'active' || t.status === 'parked');
  live.sort((a,b) => (a.kind === 'contract') - (b.kind === 'contract') || rank(a) - rank(b) || a.n - b.n);
  let n = 0;
  live.forEach(t => { if (t.kind === 'contract' && t.pinned !== true) { t.status = 'parked'; return; } t.status = (t.pinned === false || n >= 3) ? 'parked' : (n++, 'active'); });
  F.tasks = [...live, ...F.tasks.filter(t => t.status === 'done')];
  if (!curTask() || curTask().status !== 'active') F.cur = active()[0]?.id;
}
function untangle(text){
  const lines = text.split(/\n|[.;!?]+(?:\s|$)|,\s*|\s+and\s+|\s+also\s+/i).map(s => s.trim()).filter(s => s.length > 1);
  if (!lines.length) return toast('Say or type what’s on your mind first');
  let n = F.tasks.length;
  lines.forEach(line => {
    const dl = deadlineOf(line);
    if (dl){ if (!F.deadlines.some(d => d.name.toLowerCase() === dl.name.toLowerCase())) F.deadlines.push(dl); return; }
    const kind = kindOf(line);
    if (kind !== 'other' && F.tasks.some(t => t.kind === kind && t.status !== 'done')) return;
    const t = makeTask(kind, line); t.n = n++; F.tasks.push(t);
  });
  F.dump = ''; showDump = false;
  arrange(); save(); render(true);
}
function answerDeadline(id, yes){
  const d = F.deadlines.find(x => x.id === id); if (!d) return;
  d.asked = true; d.needed = yes;
  if (yes){
    const t = { id:uid(), kind:'deadline', title:`Use ${d.name} before it ends`, sub:'Only what I need from it', deadline:d.id, n:-1, status:'active',
      steps:[`Open ${d.name}.`, 'Do only what I need from it.', 'Let it end.'].map(t => ({t, done:false})) };
    F.tasks.unshift(t); F.cur = t.id;
  }
  arrange(); save(); render();
}

/* ---- render ---- */
function renderFocus(){
  F.deadlines = F.deadlines.filter(d => daysLeft(d.due) >= 0 && !d.done);
  const ask = active().length && F.deadlines.find(d => !d.asked);
  if (showDump || !F.tasks.some(t => t.status === 'active')) return dumpCard();
  const t = curTask(), i = curStepIdx(t), step = t.steps[i];
  const T = F.timer || {};
  return `
  ${ask ? `<section class="card ask"><p class="clock">${clockText()}</p>
      <h2>Does any of these need ${esc(ask.name)} before it ${daysLeft(ask.due) === 0 ? 'ends today' : `expires in ${daysLeft(ask.due)} day${daysLeft(ask.due) === 1 ? '' : 's'}`}?</h2>
      <div class="yn"><button class="tile" data-f="dlYes" data-id="${ask.id}">Yes</button><button class="tile" data-f="dlNo" data-id="${ask.id}">No</button></div></section>` : ''}

  <section class="card three"><p class="clock">${clockText()}</p>
    <h2>Just these three.</h2>
    ${active().map((x,n) => `<button class="trow${x.id === t.id ? ' on' : ''}" data-f="pick" data-id="${x.id}">
        ${ic(KINDS[x.kind]?.icon || (x.kind === 'deadline' ? 'clock' : 'dot'))}
        <span class="tt"><b>${esc(x.title)}</b><span>${esc(x.sub)}</span></span><span class="tn">0${n+1}</span></button>`).join('')}
    <hr>
    <button class="parked-line" data-f="parked">${ic('archive')}<span>${F.tasks.some(x => x.status === 'parked') || F.parked.length ? 'Everything else is safely parked.' : 'Nothing else to carry right now.'}</span></button>
    ${F.deadlines.map(d => `<div class="pill">${ic('clock')}<span>${esc(d.name)} ${daysLeft(d.due) === 0 ? 'ends today' : `expires in ${daysLeft(d.due)} day${daysLeft(d.due) === 1 ? '' : 's'}`}</span><button data-f="dlDone" data-id="${d.id}" aria-label="Done with it">${ic('x')}</button></div>`).join('')}
  </section>

  <section class="card fcard">
    <p class="clock left">CURRENT FOCUS · ${esc(KINDS[t.kind]?.label || (t.kind === 'deadline' ? t.title.split(' ')[1].toUpperCase() : t.title.split(' ').slice(0,2).join(' ').toUpperCase()))}</p>
    <div class="fbar"><i style="width:${Math.round(100 * t.steps.filter(s => s.done).length / t.steps.length)}%"></i></div>
    <div class="ficon">${ic(KINDS[t.kind]?.icon || (t.kind === 'deadline' ? 'clock' : 'dot'))}</div>
    <p class="fstep">${esc(step.t)}</p>
    <p class="fof">Step ${i+1} of ${t.steps.length} · good enough: ${esc(t.sub.toLowerCase())}</p>
    <button class="big-btn" data-f="done">Done ✓</button>
    <button class="big-btn soft" data-f="smaller">Make it smaller</button>
  </section>

  <section class="tcard${T.start ? ' running' : ''}${T.ended ? ' ended' : ''}">
    <p class="tlabel">${T.mode === 'break' ? 'A SHORT BREAK' : 'ONE THING AT A TIME'}</p>
    <p class="tstep">${T.mode === 'break' ? 'Rest. Water. Jack.' : esc(step.t)}</p>
    <button class="ring" data-f="mins" aria-label="Change length">
      <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" class="track"/><circle cx="100" cy="100" r="88" class="prog" id="ringProg"/></svg>
      <span class="rt"><b id="ringTime">${pad(T.mins || 10)}:00</b><small>${T.mode === 'break' ? 'Then back to this step.' : 'Nothing else right now.'}</small></span>
    </button>
    <div class="tbtns" id="tbtns">${timerButtons()}</div>
    ${parkOpen
      ? `<div class="park"><input id="parkIn" maxlength="90" placeholder="Park the thought here…" enterkeyhint="done"><button data-f="parkAdd" aria-label="Park it">${ic('plus')}</button></div>`
      : `<button class="parkit" data-f="parkOpen">💭 Another thought? Park it.</button>`}
  </section>
  <div class="links"><button data-f="again">Empty my head again</button></div>`;
}
function timerButtons(){
  const T = F.timer || {};
  if (T.ended && T.mode === 'break') return `<button class="tb main" data-f="start">${ic('play')}Back to it</button><button class="tb" data-f="breakMore">5 more minutes</button>`;
  if (T.ended) return `<div class="four">
      <button class="tb main" data-f="done">Finished</button><button class="tb" data-f="more">Another 10 minutes</button>
      <button class="tb" data-f="smaller">I'm stuck</button><button class="tb" data-f="break">I need a break</button></div>`;
  if (T.start) return `<button class="tb main" data-f="stop">Stop</button><button class="tb" data-f="smaller">I'm stuck</button>`;
  return `<button class="tb main" data-f="start">${ic('play')}Start</button><button class="tb" data-f="smaller">I'm stuck</button>`;
}
function dumpCard(){
  return `<section class="card dump"><p class="clock">${clockText()}</p>
    <h2>What's on your mind?</h2>
    <textarea id="dump" rows="6" placeholder="Finish website.&#10;Finish decks.&#10;Prepare client outreach.&#10;Get contracts ready.&#10;Grokbot expires in three days.">${esc(F.dump || '')}</textarea>
    <button class="mic${listening ? ' on' : ''}" data-f="mic" aria-label="Talk">${ic('mic')}</button>
    <p class="hint center">${listening ? 'Listening… tap again to stop.' : 'Talk. No need to organise.'}</p>
    <button class="big-btn" data-f="untangle">Untangle this for me</button>
    ${F.tasks.some(t => t.status === 'active') ? '<button class="big-btn soft" data-f="cancelDump">Back to my three</button>' : ''}
  </section>`;
}

/* ---- timer ---- */
const CIRC = 2 * Math.PI * 88;
function remaining(){ const T = F.timer; if (T && T.ended) return 0; return T && T.start ? T.mins * 60 - (Date.now() - T.start) / 1000 : (T?.mins || 10) * 60; }
function startTimer(mins, mode){ F.timer = { mins, mode: mode || 'work', start: Date.now(), ended:false }; save(); render(); }
function tick(){
  clearInterval(tick.h);
  const go = () => {
    if (tab !== 'focus') return clearInterval(tick.h);
    document.querySelectorAll('.clock:not(.left)').forEach(c => c.textContent = clockText());
    const T = F.timer, el = $('#ringTime'), pr = $('#ringProg'); if (!el) return;
    const left = Math.max(0, remaining()), total = (T?.mins || 10) * 60;
    el.textContent = `${pad(Math.floor(Math.ceil(left) / 60))}:${pad(Math.ceil(left) % 60)}`;
    pr.style.strokeDasharray = CIRC; pr.style.strokeDashoffset = CIRC * (1 - left / total);
    if (T && T.start && !T.ended && left <= 0){ T.ended = true; T.start = null; save(); try { navigator.vibrate && navigator.vibrate([200,120,200]); } catch {} render(); }
  };
  go(); tick.h = setInterval(go, 1000);
}

/* ---- actions ---- */
function completeStep(){
  const t = curTask(); if (!t) return;
  const i = curStepIdx(t); t.steps[i].done = true;
  F.timer = null;
  const d = day(TODAY); d.practised ||= [];
  if (t.kind === 'outreach' && /send/i.test(t.steps[i].t) && !d.practised.includes('sent')) d.practised.push('sent');
  if (t.steps.every(s => s.done)){
    t.status = 'done'; t.doneOn = TODAY;
    if (!d.practised.includes('done')) d.practised.push('done');
    if (t.deadline){ const dl = F.deadlines.find(x => x.id === t.deadline); if (dl) dl.done = true; }
    arrange(); save(); render();
    toast(active().length ? `Done. Next: ${curTask().title}` : 'All three done. That counts.');
    if (t.kind === 'outreach'){ tab = 'outreach'; renderTabs(); render(true); openSheet(); }
    return;
  }
  save(); render(); toast(`Done. Next: ${t.steps[i+1].t}`);
}
function openSmaller(){
  const t = curTask(), s = t.steps[curStepIdx(t)].t;
  const ideas = /^open/i.test(s) ? ['Find where it is.','Open it. Nothing else.'] : ['Only open it. Nothing else.','Look at it for 2 minutes.'];
  showSheet(`<div class="grab"></div><section class="card"><h2>Make it smaller</h2>
    <p class="hint" style="margin-top:-4px">Now: ${esc(s)}</p>
    <div class="smaller">${ideas.map(x => `<button class="tile" data-f="useSmall" data-t="${esc(x)}">${esc(x)}</button>`).join('')}</div>
    <input class="field" id="smallIn" maxlength="80" placeholder="Or the first 2 minutes, in my words" enterkeyhint="done" style="margin-top:10px">
    <div class="sheet-actions" style="margin-top:12px"><button class="btn" data-f="useSmallIn">Use this</button></div></section>`);
}
function useSmall(text){
  text = (text || '').trim(); if (!text) return;
  const t = curTask(); t.steps.splice(curStepIdx(t), 0, { t: text.replace(/([^.!?])$/, '$1.'), done:false });
  F.timer = null; save(); closeSheet(); render(); toast('Smaller. Start here.');
}
function openParked(){
  const pt = F.tasks.filter(t => t.status === 'parked');
  showSheet(`<div class="grab"></div><section class="card"><h2>${ic('archive')}Safely parked</h2>
    <div class="ideas">
      ${pt.map(t => `<div class="idea"><input value="${esc(t.title)}" readonly>${active().length < 3 ? `<button data-f="bringBack" data-id="${t.id}" aria-label="Bring back">${ic('plus')}</button>` : ''}</div>`).join('')}
      ${F.parked.map((p,i) => `<div class="idea"><input value="${esc(p.t)}" readonly><button data-f="letGo" data-i="${i}" aria-label="Let it go">${ic('x')}</button></div>`).join('')}
      ${!pt.length && !F.parked.length ? '<p class="empty">Nothing parked.</p>' : ''}
    </div>
    <p class="hint center">${active().length < 3 ? 'Tap + to bring one back.' : 'Finish one of the three to bring one back.'}</p></section>`);
}
function showSheet(html){
  draft = null; const sh = $('#sheet'); sh.innerHTML = html;
  $('#scrim').hidden = false; sh.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => { $('#scrim').classList.add('show'); sh.classList.add('show'); }));
}
function toggleMic(){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const box = $('#dump');
  if (listening){ listening.stop(); return; }
  if (!SR){ box.focus(); toast('Tap the 🎙 on your keyboard'); return; }
  const r = new SR(); r.lang = navigator.language || 'en-GB'; r.continuous = true; r.interimResults = false;
  r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal){ const b = $('#dump'); const txt = e.results[i][0].transcript.trim(); b.value = (b.value.trim() ? b.value.trim() + '\n' : '') + cap(txt); F.dump = b.value; save(); } };
  r.onend = () => { listening = null; F.dump = $('#dump')?.value ?? F.dump; render(); };
  r.onerror = () => { listening = null; render(); $('#dump')?.focus(); toast('Tap the 🎙 on your keyboard'); };
  try { r.start(); listening = r; F.dump = box.value; render(); } catch { toast('Tap the 🎙 on your keyboard'); }
}

function onFocusAction(e){
  const b = e.target.closest('[data-f]'); if (!b) return false;
  const f = b.dataset.f, id = b.dataset.id;
  ({
    untangle: () => untangle($('#dump').value),
    cancelDump: () => { F.dump = $('#dump').value; showDump = false; save(); render(true); },
    again: () => { showDump = true; render(true); },
    mic: toggleMic,
    dlYes: () => answerDeadline(id, true),
    dlNo: () => answerDeadline(id, false),
    dlDone: () => { const d = F.deadlines.find(x => x.id === id); if (d) d.done = true; save(); render(); },
    pick: () => { F.cur = id; F.timer = null; save(); render(); },
    parked: openParked,
    done: completeStep,
    smaller: openSmaller,
    useSmall: () => useSmall(b.dataset.t),
    useSmallIn: () => useSmall($('#smallIn').value),
    start: () => startTimer(F.timer && !F.timer.ended && F.timer.mode !== 'break' ? F.timer.mins || 10 : 10, 'work'),
    more: () => startTimer(10, 'work'),
    stop: () => { F.timer = null; save(); render(); },
    break: () => startTimer(5, 'break'),
    breakMore: () => startTimer(5, 'break'),
    mins: () => { if (F.timer?.start) return; F.timer = { mins: (F.timer?.mins || 10) === 10 ? 25 : 10, mode:'work' }; save(); render(); },
    parkOpen: () => { parkOpen = true; render(); $('#parkIn').focus(); },
    parkAdd: () => parkThought(),
    bringBack: () => { const t = F.tasks.find(x => x.id === id); t.pinned = true; t.status = 'active'; t.n = -0.5; arrange(); save(); closeSheet(); render(); },
    letGo: () => { F.parked.splice(+b.dataset.i, 1); save(); openParked(); },
  })[f]?.();
  return true;
}
function parkThought(){
  const el = $('#parkIn'), t = el?.value.trim();
  if (t){ F.parked.push({ t, at:Date.now() }); toast('Parked. Back to the step.'); }
  parkOpen = false; save(); render();
}
view.addEventListener('click', e => { if (tab === 'focus') onFocusAction(e); });
$('#sheet').addEventListener('click', e => { if (!draft) onFocusAction(e); });
view.addEventListener('input', e => { if (e.target.id === 'dump'){ F.dump = e.target.value; save(); } });
view.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'parkIn'){ e.preventDefault(); parkThought(); } });
$('#sheet').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'smallIn'){ e.preventDefault(); useSmall(e.target.value); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden && tab === 'focus') tick(); });


/* ---------- go ---------- */
renderTabs(); render(true);
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
