'use strict';
const VERSION = '0.3.0';
const T = {
  app: ['Roju Balam', 'రోజూ బలం'], tag: ['Food, stomach and sleep, every day', 'రోజూ 1 నిమిషం: తిండి, కడుపు, నిద్ర'],
  today: ['Today', 'ఈరోజు'], week: ['My week', 'నా వారం'], more: ['More', 'మరిన్ని'], yesterday: ['Yesterday', 'నిన్న'],
  hi: ['Know your stomach', 'మీ కడుపును తెలుసుకోండి'],
  intro: ['Each day, tap what you ate, how your stomach felt and how long you slept. After 7 days, see your patterns.', 'రోజూ ఏం తిన్నారు, కడుపు ఎలా ఉంది, ఎంత నిద్రపోయారో నొక్కండి. 7 రోజుల తర్వాత మీ అలవాట్లు కనిపిస్తాయి.'],
  priv: ['Your diary stays on this phone. We cannot see it.', 'మీ డైరీ ఈ ఫోన్‌లోనే ఉంటుంది. మాకు కనిపించదు.'],
  notdoc: ['This is a diary, not a doctor. It does not find or treat disease.', 'ఇది డైరీ మాత్రమే, డాక్టర్ కాదు. ఇది జబ్బును గుర్తించదు, నయం చేయదు.'],
  adult: ['I am 18 or older and I understand this', 'నాకు 18 ఏళ్లు నిండాయి, ఇది నాకు అర్థమైంది'], start: ['Start', 'మొదలుపెట్టండి'],
  ate: ['What did you eat?', 'ఏం తిన్నారు?'], search: ['Search: dosa, pappu, rice…', 'వెతకండి: దోశ, పప్పు, అన్నం…'],
  often: ['You eat often', 'మీరు తరచుగా తినేవి'], common: ['Common foods', 'సాధారణ వంటలు'], add: ['Add', 'చేర్చండి'], added: ['Added', 'చేర్చాం'],
  about: ['About', 'సుమారు'], kcal: ['calories', 'కేలరీలు'], protein: ['protein', 'ప్రోటీన్'], fibre: ['fibre', 'పీచు'],
  est: ['An estimate. Oil and plate size change it.', 'ఇది అంచనా మాత్రమే. నూనె, ప్లేటు సైజును బట్టి మారుతుంది.'], nocal: ['no calorie value', 'కేలరీల విలువ లేదు'],
  photo: ['📷 Take a food photo', '📷 భోజనం ఫోటో తీయండి'], photonote: ['Photos are for your memory. Automatic food scan is not ready yet.', 'ఫోటోలు మీ గుర్తు కోసం. ఆటోమేటిక్ ఫుడ్ స్కాన్ ఇంకా సిద్ధం కాలేదు.'],
  gut: ['How is your stomach?', 'కడుపు ఎలా ఉంది?'], g1: ['Very bad', 'చాలా బాధ'], g2: ['Bad', 'బాగాలేదు'], g3: ['Okay', 'పర్వాలేదు'], g4: ['Good', 'బాగుంది'], g5: ['Very good', 'చాలా బాగుంది'],
  sleep: ['Hours slept last night', 'నిన్న రాత్రి ఎన్ని గంటలు నిద్రపోయారు?'], move: ['Exercise or walking (minutes)', 'వ్యాయామం లేదా నడక (నిమిషాలు)'],
  motion: ['Motions (optional)', 'విరేచనం (ఐచ్ఛికం)'], times: ['How many times?', 'ఎన్నిసార్లు?'], hard: ['Hard', 'గట్టిగా'], normal: ['Normal', 'మామూలుగా'], loose: ['Loose', 'పలుచగా'],
  sign: ['Blood, black motion, strong pain, fever or repeated vomiting', 'రక్తం, నల్లటి విరేచనం, తీవ్రమైన నొప్పి, జ్వరం లేదా పదేపదే వాంతులు'],
  see: ['Please see a doctor today. Do not wait for this diary.', 'దయచేసి ఈరోజే డాక్టర్‌ను కలవండి. ఈ డైరీ కోసం ఆగకండి.'],
  streak: ['Days in a row', 'వరుసగా నమోదైన రోజులు'], done: ['Today is complete. Well done!', 'ఈరోజు పూర్తయింది. శభాష్!'], todo: ['Add food and stomach to complete the day', 'రోజు పూర్తి కావాలంటే తిండి, కడుపు రెండూ నమోదు చేయండి'],
  last7: ['Last 7 days', 'గత 7 రోజులు'], pat: ['Your patterns', 'మీ అలవాట్లు'], need: ['full days logged. Patterns start at 7.', 'పూర్తి రోజులు నమోదయ్యాయి. 7 రోజుల తర్వాత అలవాట్లు కనిపిస్తాయి.'],
  none: ['No food stands out. Your stomach score was nearly the same with and without each food, or a food was on fewer than 3 days.', 'ఏ ఆహారం వల్లా స్పష్టమైన తేడా కనిపించలేదు. ఆ ఆహారం తిన్న రోజుల్లో, తినని రోజుల్లో కడుపు దాదాపు ఒకేలా ఉంది, లేదా 3 రోజుల కంటే తక్కువ తిన్నారు.'],
  nonetip: ['Tip: give a real score each day. A pattern shows when the difference is about 1 point or more.', 'చిట్కా: రోజూ నిజమైన స్కోరు ఇవ్వండి. సుమారు 1 పాయింట్ లేదా అంతకంటే ఎక్కువ తేడా ఉంటే అలవాటు కనిపిస్తుంది.'],
  sum: ['This week', 'ఈ వారం'], fulld: ['Full days', 'పూర్తి రోజులు'], avgg: ['Average stomach', 'సగటు కడుపు స్కోరు'], avgs: ['Average sleep', 'సగటు నిద్ర'], mostly: ['You ate most often', 'ఎక్కువసార్లు తిన్నవి'], dcount: ['days', 'రోజులు'], dayswith: ['Days with', 'ఇవి ఉన్న రోజులు:'], other: ['Other days', 'మిగతా రోజులు'],
  chance: ['This may be chance. Do not stop any food or medicine because of it. Ask a doctor.', 'ఇది యాదృచ్ఛికం కావచ్చు. దీన్ని బట్టి ఏ ఆహారం, మందు ఆపకండి. డాక్టర్‌ను అడగండి.'],
  share: ['Share my 7 days with a doctor', 'నా 7 రోజుల వివరాలు డాక్టర్‌కు పంపండి'], fbq: ['How is this app?', 'ఈ యాప్ ఎలా ఉంది?'], r3: ['Love it', 'చాలా నచ్చింది'], r2: ['Okay', 'పర్వాలేదు'], r1: ['Hard to use', 'కష్టంగా ఉంది'], fbwhat: ['What should we fix first?', 'ముందు ఏం మార్చాలి?'],
  food: ['A food is missing', 'ఒక వంట లేదు'], telugu: ['Telugu is wrong', 'తెలుగు తప్పుగా ఉంది'], scan: ['I want food scan', 'ఫుడ్ స్కాన్ కావాలి'], slow: ['Too many taps', 'ఎక్కువ నొక్కాల్సి వస్తోంది'], bug: ['Something broke', 'ఏదో పనిచేయలేదు'],
  fbph: ['Type here (optional)', 'ఇక్కడ రాయండి (ఐచ్ఛికం)'], send: ['Send', 'పంపండి'], sendwa: ['Send on WhatsApp', 'వాట్సాప్‌లో పంపండి'], thanks: ['Thank you! We read every message.', 'ధన్యవాదాలు! ప్రతి సందేశం చదువుతాం.'], notsent: ['Not sent. Check your internet and try again.', 'వెళ్లలేదు. ఇంటర్నెట్ చూసి మళ్లీ ప్రయత్నించండి.'], others: ['Share another way', 'వేరే విధంగా పంపండి'],
  invite: ['Send this app on WhatsApp', 'ఈ యాప్‌ను వాట్సాప్‌లో పంపండి'], invitetext: ['Roju Balam: food, stomach and sleep diary in 1 minute a day. Free.', 'రోజూ బలం: రోజుకు 1 నిమిషంలో తిండి, కడుపు, నిద్ర డైరీ. ఉచితం.'],
  install: ['Install on this phone', 'ఈ ఫోన్‌లో ఇన్‌స్టాల్ చేయండి'], backup: ['Save a backup file', 'బ్యాకప్ ఫైల్ సేవ్ చేయండి'], restore: ['Open a backup file', 'బ్యాకప్ ఫైల్ తెరవండి'], bnote: ['Photos are not in the backup. Clearing browser data deletes your diary.', 'బ్యాకప్‌లో ఫోటోలు ఉండవు. బ్రౌజర్ డేటా తొలగిస్తే డైరీ పోతుంది.'],
  badfile: ['This is not a Roju Balam backup', 'ఇది రోజూ బలం బ్యాకప్ కాదు'], restoreq: ['Replace the diary on this phone with this backup?', 'ఈ ఫోన్‌లోని డైరీ స్థానంలో ఈ బ్యాకప్ పెట్టాలా?'], restored: ['Backup opened', 'బ్యాకప్ తెరిచాం'],
  wipe: ['Delete everything', 'అన్నీ తొలగించండి'], wipeq: ['Delete your whole diary and photos from this phone? This cannot be undone.', 'ఈ ఫోన్‌లోని డైరీ, ఫోటోలు అన్నీ తొలగించాలా? తిరిగి రావు.'],
  copied: ['Copied', 'కాపీ అయింది'], full: ['Could not save. Phone storage may be full.', 'సేవ్ కాలేదు. ఫోన్ స్టోరేజ్ నిండి ఉండవచ్చు.'], privacy: ['Privacy', 'గోప్యత'], del: ['Delete photo', 'ఫోటో తొలగించు'], less: ['Less', 'తగ్గించు'], moreq: ['More', 'పెంచు'], hours: ['h', 'గం'], stomach: ['Stomach', 'కడుపు'], motions: ['Motions', 'విరేచనం']
};
const TAGS = { rice: ['rice', 'అన్నం'], dal: ['dal and legumes', 'పప్పు ధాన్యాలు'], wheat: ['wheat or maida', 'గోధుమ / మైదా'], millet: ['millets', 'చిరుధాన్యాలు'], milk: ['milk items', 'పాల పదార్థాలు'], tea: ['tea or coffee', 'టీ / కాఫీ'], fried: ['fried food', 'వేపుళ్లు'], spicy: ['spicy food', 'కారం'], outside: ['outside food', 'బయటి తిండి'], packaged: ['packaged food', 'ప్యాకెట్ ఫుడ్'], sweet: ['sweets', 'స్వీట్లు'], egg: ['eggs', 'గుడ్లు'], meat: ['meat or fish', 'మాంసం / చేపలు'], veg: ['vegetable curries', 'కూరగాయల కూరలు'], raw: ['raw food', 'పచ్చివి'], nuts: ['nuts', 'పల్లీలు, గింజలు'], fruit: ['fruit', 'పండ్లు'], corn: ['corn', 'మొక్కజొన్న'], shortsleep: ['less than 6 hours of sleep', '6 గంటల కంటే తక్కువ నిద్ర'] };
const UNITS = { plate: 'ప్లేటు', piece: 'పీస్', pieces: 'పీసులు', cup: 'కప్పు', glass: 'గ్లాసు', spoon: 'చెంచా', spoons: 'చెంచాలు', egg: 'గుడ్డు', eggs: 'గుడ్లు', pack: 'ప్యాకెట్', 'small pack': 'చిన్న ప్యాకెట్', bowl: 'గిన్నె', slices: 'స్లైసులు', 'small bar': 'చిన్న బార్', bottle: 'బాటిల్', fruit: 'పండు', handful: 'గుప్పెడు' };
const unit = f => (S.lang ? f.u.replace(/^(\d+) ([a-z ]+)/, (m, n, u) => n + ' ' + (UNITS[u] || u)).replace(' ml', ' మి.లీ').replace(' g', ' గ్రా') : f.u);
const FACE = ['', '😣', '🙁', '😐', '🙂', '😄'];
const COMMON = ['rice', 'tpappu', 'chapati', 'idli', 'dosa', 'curd', 'tea', 'egg', 'chickencurry', 'banana'];
// The first name was Kadupu Diary. These storage names stay, so nobody loses their diary.
const MAP = Logic.byId(FOODS), KEY = 'kadupu-diary-v1';

let S = { app: 'kadupu-diary', lang: 0, ok: false, fb: 0, days: {} };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) S = { app: 'kadupu-diary', lang: s.lang ? 1 : 0, ok: !!s.ok, fb: s.fb ? 1 : 0, days: Logic.cleanBackup(s) || {} }; } catch (e) { /* first run or damaged data */ }
let tab = 'today', cur = Logic.key(new Date()), realToday = cur, installEvt = null, urls = [];

const t = k => T[k][S.lang], fname = f => (MAP[f.id] ? (S.lang ? MAP[f.id].te : MAP[f.id].en) : f.name || f.id);
const $ = s => document.querySelector(s);
function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (k === 'on') for (const [ev, fn] of Object.entries(v)) e.addEventListener(ev, fn);
    else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v);
  }
  e.append(...kids.flat().filter(x => x != null && x !== false));
  return e;
}
const btn = (label, fn, cls, extra) => h('button', { type: 'button', className: cls || '', on: { click: fn }, ...(extra || {}) }, label);
function toast(m) { const x = $('#toast'); x.textContent = m; x.classList.add('on'); clearTimeout(toast.i); toast.i = setTimeout(() => x.classList.remove('on'), 1800); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { toast(t('full')); return false; } }
const day = () => S.days[cur] || (S.days[cur] = { foods: [] });
const num = n => n.toLocaleString('en-IN');
function dlabel(k) { if (k === realToday) return t('today'); if (k === Logic.shift(realToday, -1)) return t('yesterday'); const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(S.lang ? 'te-IN' : 'en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); }

/* Photos live in IndexedDB on the phone */
const db = () => new Promise((ok, no) => { const r = indexedDB.open('kadupu-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p', { keyPath: 'id', autoIncrement: true }).createIndex('day', 'day'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function idb(mode, fn) { const d = await db(); try { return await new Promise((ok, no) => { const x = d.transaction('p', mode), r = fn(x.objectStore('p')); x.oncomplete = () => ok(r && r.result); x.onerror = x.onabort = () => no(x.error); }); } finally { d.close(); } }
async function addPhoto(file) {
  const at = cur;
  try {
    const b = await createImageBitmap(file), s = Math.min(1, 800 / Math.max(b.width, b.height)), c = h('canvas', { width: Math.round(b.width * s), height: Math.round(b.height * s) });
    c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.75));
    await idb('readwrite', o => o.add({ day: at, blob })); showPhotos();
  } catch (e) { toast(t('full')); }
}
async function showPhotos() {
  const at = cur; let ps = [];
  try { ps = await idb('readonly', o => o.index('day').getAll(at)); } catch (e) { return; }
  const box = $('#photos'); if (!box || at !== cur) return;
  urls.forEach(URL.revokeObjectURL); urls = [];
  box.replaceChildren(...ps.map(p => { const u = URL.createObjectURL(p.blob); urls.push(u); return h('figure', {}, h('img', { src: u, alt: '' }), btn('✕', async () => { await idb('readwrite', o => o.delete(p.id)); showPhotos(); }, '', { 'aria-label': t('del') })); }));
}

const wa = text => window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
const FB = { rating: 0, topics: [], message: '' };
async function sendFeedback() {
  const message = FB.message.trim().slice(0, 500);
  if (!FEEDBACK_DB.url) wa(t('app') + ' v' + VERSION + ': ' + t('r' + FB.rating) + (FB.topics.length ? '\n• ' + FB.topics.map(t).join('\n• ') : '') + (message ? '\n' + message : ''));
  else {
    try {
      const r = await fetch(FEEDBACK_DB.url + '/rest/v1/feedback', { method: 'POST', headers: { apikey: FEEDBACK_DB.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ rating: FB.rating, topics: FB.topics, message: message || null, version: VERSION }) });
      if (!r.ok) throw new Error(r.status);
    } catch (e) { return toast(t('notsent')); }
    toast(t('thanks'));
  }
  FB.rating = 0; FB.topics = []; FB.message = ''; S.fb = 1; save(); render();
}
function feedbackCard() {
  const go = btn(t(FEEDBACK_DB.url ? 'send' : 'sendwa'), async () => { go.disabled = true; await sendFeedback(); go.disabled = false; }, 'main');
  return h('div', { className: 'card', id: 'fb' }, h('h2', {}, t('fbq')), h('div', { className: 'scale three' }, [[3, '😍'], [2, '👍'], [1, '😕']].map(([v, f]) => btn([h('span', { 'aria-hidden': 'true' }, f), h('span', {}, t('r' + v))], () => { FB.rating = v; render(); }, '', { 'aria-pressed': String(FB.rating === v) }))),
    FB.rating ? [h('h3', {}, t('fbwhat')), h('div', { className: 'chips' }, ['food', 'slow', 'telugu', 'scan', 'bug'].map(k => btn(t(k), () => { const i = FB.topics.indexOf(k); if (i < 0) FB.topics.push(k); else FB.topics.splice(i, 1); render(); }, '', { 'aria-pressed': String(FB.topics.includes(k)) }))),
      h('input', { type: 'text', value: FB.message, maxLength: 500, placeholder: t('fbph'), 'aria-label': t('fbph'), style: 'margin:10px 0', on: { input: e => { FB.message = e.target.value; } } }), go] : null);
}
function welcome() {
  const go = btn(t('start'), () => { S.ok = true; save(); render(); }, 'main', { disabled: true });
  return h('div', { className: 'card' }, h('h2', {}, t('hi')), h('p', {}, t('intro')), h('p', {}, '🔒 ' + t('priv')), h('p', {}, '🩺 ' + t('notdoc')),
    h('label', { className: 'check' }, h('input', { type: 'checkbox', on: { change: e => { go.disabled = !e.target.checked; } } }), h('span', {}, t('adult'))), go);
}
function addFood(f) { const d = day(), x = d.foods.find(a => (f.id ? a.id === f.id : a.name === f.name)); if (x) x.q = Math.min(20, x.q + 1); else d.foods.push({ ...f, q: 1 }); if (save()) toast(t('added') + ': ' + fname(f)); render(); }
function often() { const n = {}; Object.values(S.days).forEach(d => d.foods.forEach(f => { if (MAP[f.id]) n[f.id] = (n[f.id] || 0) + 1; })); return Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 10); }
function choice(field, vals, label) { return h('div', { className: 'chips' }, vals.map(v => btn(label ? label(v) : String(v), () => { const d = day(); if (d[field] === v) delete d[field]; else d[field] = v; save(); render(); }, '', { 'aria-pressed': String((S.days[cur] || {})[field] === v) }))); }

function foodCard(d) {
  const fav = often(), ids = [...new Set([...fav, ...COMMON])].slice(0, 10);
  const res = h('div', { className: 'results' });
  const box = h('input', { type: 'search', placeholder: t('search'), autocomplete: 'off', 'aria-label': t('search'), maxLength: 60, on: { input: () => {
    const q = box.value.trim().toLowerCase();
    if (!q) return res.replaceChildren();
    const hit = FOODS.filter(f => f.en.toLowerCase().includes(q) || f.te.includes(q) || f.id.includes(q)).slice(0, 12);
    res.replaceChildren(...hit.map(f => btn([h('span', {}, S.lang ? f.te : f.en, h('br'), h('small', {}, unit(f))), h('small', {}, f.lo + '–' + f.hi + ' ' + t('kcal'))], () => addFood({ id: f.id }), 'pick')),
      btn('+ ' + t('add') + ' "' + box.value.trim() + '"', () => addFood({ name: box.value.trim() }), 'pick'));
  } } });
  const tt = Logic.totals(d, MAP);
  const file = h('input', { type: 'file', accept: 'image/*', capture: 'environment', hidden: true, on: { change: e => { if (e.target.files[0]) addPhoto(e.target.files[0]); e.target.value = ''; } } });
  return h('div', { className: 'card' }, h('h2', {}, '🍛 ' + t('ate')),
    h('p', { className: 'muted' }, t(fav.length >= 4 ? 'often' : 'common')),
    h('div', { className: 'chips' }, ids.map(id => btn(fname({ id }), () => addFood({ id })))),
    h('div', { style: 'height:10px' }), box, res,
    d.foods.map(f => h('div', { className: 'item' }, h('div', { className: 'name' }, fname(f), h('small', {}, MAP[f.id] ? unit(MAP[f.id]) + ' · ' + Math.round(MAP[f.id].lo * f.q) + '–' + Math.round(MAP[f.id].hi * f.q) + ' ' + t('kcal') : t('nocal'))),
      btn('−', () => { f.q -= 0.5; if (f.q <= 0) d.foods.splice(d.foods.indexOf(f), 1); save(); render(); }, '', { 'aria-label': t('less') + ' ' + fname(f) }), h('span', { className: 'qty' }, String(f.q)),
      btn('+', () => { f.q = Math.min(20, f.q + 0.5); save(); render(); }, '', { 'aria-label': t('moreq') + ' ' + fname(f) }))),
    d.foods.length ? h('div', { style: 'margin-top:10px' }, h('div', { className: 'total' }, t('about') + ' ' + num(tt.lo) + '–' + num(tt.hi) + ' ' + t('kcal')), h('p', { className: 'muted' }, t('protein') + ' ~' + tt.p + ' g · ' + t('fibre') + ' ~' + tt.fb + ' g. ' + t('est'))) : null,
    btn(t('photo'), () => file.click(), '', { style: 'width:100%' }), file, h('div', { id: 'photos', className: 'photos' }), h('p', { className: 'muted', style: 'margin:8px 0 0' }, t('photonote')));
}
function todayView() {
  const d = S.days[cur] || { foods: [] };
  return [
    h('div', { className: 'day' }, btn('‹', () => { cur = Logic.shift(cur, -1); render(); }, '', { 'aria-label': t('yesterday') }), h('b', {}, dlabel(cur)), btn('›', () => { cur = Logic.shift(cur, 1); render(); }, '', { disabled: cur >= realToday, 'aria-label': t('today') })),
    foodCard(d),
    h('div', { className: 'card' }, h('h2', {}, t('gut')), h('div', { className: 'scale' }, [1, 2, 3, 4, 5].map(v => btn([h('span', { 'aria-hidden': 'true' }, FACE[v]), h('span', {}, t('g' + v))], () => { day().gut = v; save(); render(); }, '', { 'aria-pressed': String(d.gut === v) })))),
    h('div', { className: 'card' }, h('h2', {}, '😴 ' + t('sleep')), choice('sleep', [3, 4, 5, 6, 7, 8, 9, 10]), h('h3', {}, '🏃 ' + t('move')), choice('move', [0, 10, 20, 30, 45, 60, 90])),
    h('div', { className: 'card' }, h('h2', {}, t('motion')), h('p', { className: 'muted' }, t('times')), choice('motions', [0, 1, 2, 3, 4, 5], v => (v === 5 ? '5+' : String(v))), h('div', { style: 'height:10px' }), choice('type', ['hard', 'normal', 'loose'], v => t(v)),
      h('label', { className: 'check' }, h('input', { type: 'checkbox', checked: !!d.sign, on: { change: e => { if (e.target.checked) day().sign = true; else delete day().sign; save(); render(); } } }), h('span', {}, t('sign')))),
    d.sign ? h('div', { className: 'card alert', role: 'alert' }, h('b', {}, '🩺 ' + t('see'))) : null,
    h('div', { className: 'card' }, h('b', {}, Logic.logged(d) ? '✅ ' + t('done') : t('todo')), h('p', { className: 'muted', style: 'margin:4px 0 0' }, '🔥 ' + t('streak') + ': ' + Logic.streak(S.days, realToday))),
    cur === realToday && Logic.logged(d) && !S.fb ? feedbackCard() : null
  ];
}
function last7() { return [0, 1, 2, 3, 4, 5, 6].map(i => Logic.shift(realToday, -i)); }
function summary() {
  const L = [t('app') + ' · ' + t('last7')];
  last7().forEach(k => { const d = S.days[k]; if (!d) return; const p = [];
    if (d.gut) p.push(t('stomach') + ' ' + d.gut + '/5'); if (d.motions != null) p.push(t('motions') + ' ' + (d.motions === 5 ? '5+' : d.motions) + (d.type ? ' (' + t(d.type) + ')' : '')); if (d.sleep) p.push(t('sleep') + ': ' + d.sleep); if (d.sign) p.push('⚠ ' + t('sign'));
    if (d.foods.length) p.push(d.foods.map(f => fname(f) + (f.q !== 1 ? ' x' + f.q : '')).join(', ')); if (p.length) L.push(k + ': ' + p.join(' | ')); });
  return L.join('\n');
}
async function share(text, url) { try { if (navigator.share) return await navigator.share(url ? { text, url } : { text }); } catch (e) { if (e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(text + (url ? ' ' + url : '')); toast(t('copied')); } catch (e) { prompt('', text); } }
function weekView() {
  const p = Logic.patterns(S.days, MAP), k7 = Logic.week(S.days, MAP, realToday), line = (a, b) => h('div', { className: 'sumrow' }, h('span', {}, a), h('b', {}, b));
  return [
    h('div', { className: 'card' }, h('h2', {}, t('sum')), line('✅ ' + t('fulld'), k7.full + '/7'), k7.gut ? line(FACE[Math.round(k7.gut)] + ' ' + t('avgg'), k7.gut + '/5') : null, k7.sleep ? line('😴 ' + t('avgs'), k7.sleep + ' ' + t('hours')) : null,
      k7.top.length ? h('p', { style: 'margin:10px 0 0' }, h('span', { className: 'muted' }, t('mostly') + ': '), k7.top.map(([id, n]) => fname({ id }) + ' (' + n + ' ' + t('dcount') + ')').join(', ')) : null),
    h('div', { className: 'card' }, h('h2', {}, t('last7')), last7().map(k => { const d = S.days[k] || { foods: [] }, x = Logic.totals(d, MAP); return h('div', { className: 'weekrow' }, h('span', {}, k.slice(8) + '/' + k.slice(5, 7)), h('span', { className: 'face' }, d.gut ? FACE[d.gut] : '·'), h('span', {}, d.foods.length ? num(x.lo) + '–' + num(x.hi) + ' ' + t('kcal') : '–'), h('span', {}, d.sleep ? '😴 ' + d.sleep : '–')); })),
    h('div', { className: 'card' }, h('h2', {}, t('pat')), !p.ready ? h('p', {}, p.have + '/7 ' + t('need')) : !p.list.length ? [h('p', {}, t('none')), h('p', { className: 'muted' }, t('nonetip'))] : p.list.map(x => h('p', {}, h('b', {}, t('dayswith') + ' ' + TAGS[x.name][S.lang]), h('br'), t('stomach') + ' ' + x.withAvg + '/5 (' + x.nWith + ') · ' + t('other') + ' ' + x.withoutAvg + '/5 (' + x.nWithout + ')'))),
    p.ready && p.list.length ? h('div', { className: 'card note' }, t('chance')) : null,
    btn(t('share'), () => share(summary()), 'main')
  ];
}
function moreView() {
  const file = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, on: { change: async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; let d = null; try { d = Logic.cleanBackup(JSON.parse(await f.text())); } catch (x) { /* not JSON */ } if (!d) return toast(t('badfile')); if (confirm(t('restoreq'))) { S.days = d; save(); toast(t('restored')); render(); } } } });
  return [
    h('div', { className: 'card stack' }, installEvt ? btn(t('install'), async () => { installEvt.prompt(); await installEvt.userChoice; installEvt = null; render(); }, 'main') : null,
      btn(t('invite'), () => wa(t('invitetext') + '\n' + location.origin + location.pathname), 'main'), btn(t('others'), () => share(t('invitetext'), location.origin + location.pathname), '', { style: 'width:100%' })),
    feedbackCard(),
    h('div', { className: 'card stack' }, btn(t('backup'), () => { const u = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); h('a', { href: u, download: 'roju-balam-' + realToday + '.json' }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }, '', { style: 'width:100%' }), btn(t('restore'), () => file.click(), '', { style: 'width:100%' }), file, h('p', { className: 'muted' }, t('bnote')),
      btn(t('wipe'), () => { if (!confirm(t('wipeq'))) return; idb('readwrite', o => o.clear()).catch(() => {}); S = { app: 'kadupu-diary', lang: S.lang, ok: false, fb: 0, days: {} }; save(); tab = 'today'; render(); }, 'danger', { style: 'width:100%' })),
    h('div', { className: 'card muted' }, h('p', {}, t('notdoc')), h('p', {}, h('a', { href: 'privacy.html' }, t('privacy')), ' · Bediga Labs, Karimnagar · v' + VERSION))
  ];
}
function render() {
  const y = scrollY; document.documentElement.lang = S.lang ? 'te' : 'en';
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
  $('#lang').textContent = S.lang ? 'English' : 'తెలుగు'; $('#nav').hidden = !S.ok;
  document.querySelectorAll('#nav button').forEach(b => (b.dataset.tab === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  $('#main').replaceChildren(...[].concat(!S.ok ? welcome() : tab === 'today' ? todayView() : tab === 'week' ? weekView() : moreView()).filter(Boolean));
  if (S.ok && tab === 'today') showPhotos();
  scrollTo(0, y);
}
$('#lang').addEventListener('click', () => { S.lang = S.lang ? 0 : 1; save(); render(); });
$('#nav').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.tab; render(); scrollTo(0, 0); } });
document.addEventListener('visibilitychange', () => { const k = Logic.key(new Date()); if (!document.hidden && k !== realToday) { if (cur === realToday) cur = k; realToday = k; render(); } });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (tab === 'more') render(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
if (navigator.storage && navigator.storage.persist && S.ok) navigator.storage.persist();
render();
