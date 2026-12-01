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
let tab = 'today';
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
  $('#tabs').innerHTML = [['today','sun','Today'],['outreach','send','Outreach'],['progress','bars','Progress']]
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
  view.innerHTML = tab === 'today' ? renderToday() : tab === 'outreach' ? renderOutreach() : renderProgress();
  if (tab === 'today') sync();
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
    S = { days:d.days || {}, outreach:d.outreach || [], ideas:d.ideas || [] }; save(); render(); toast('Restored');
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

/* ---------- go ---------- */
renderTabs(); render(true);
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
