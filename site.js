import { city } from './city.js';
import { demo } from './demo.js';
const SRC = (n) => `img/${n}.webp`;
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];

// ----- content -----
// Sample jobs for the board: service, grade, incident, place, seconds gone, target in seconds, colour.
// Targets are the game's own.
const JOBS = [
  ['Ambulance', 'Category 1', 'Not breathing', 'Orchard Rise, Gravesend', 38, 420, '#7c3aed'],
  ['Fire', 'Emergency', 'Fire, persons reported', 'Quarry Lane, Crayford', 71, 600, '#d42323'],
  ['Fire', 'Emergency', 'Collision, persons trapped', 'Station Approach, Northfleet', 188, 600, '#d42323'],
  ['Police', 'Emergency', 'Burglary in progress', 'Rowan Close, Dartford', 64, 900, '#d42323'],
  ['Ambulance', 'Category 2', 'Stroke', 'Priory Gardens, Gravesend', 214, 1080, '#d42323'],
  ['Fire', 'Prompt', 'Stuck lift', 'Heath View, Greenhithe', 530, 1200, '#c2410c'],
  ['Ambulance', 'Category 3', 'Fall, injured', 'Mead Crescent, Northfleet', 4120, 7200, '#c2410c'],
  ['Fire', 'Non-Emergency', 'Animal rescue', 'Beacon Drive, Swanscombe', 1290, 3600, '#5a6072'],
];
const AMB = [
  ['Community First Responder', '500'], ['Emergency Community First Responder', '1,000'], ['Single Response Vehicle', '4,000'], ['Double Crewed Ambulance', '5,000'],
  ['Operational Team Leader', '8,000'], ['Paramedic Practitioner', '10,000'], ['Critical Care', '10,000'], ['Incident Response Unit', '12,000'],
  ['All Terrain Vehicle', '12,000'], ['Mass Casualty Unit', '15,000'], ['Welfare Vehicle', '15,000'], ['Ambulance Command Unit', '20,000'],
];
const FIREFLEET = [
  ['Water Pump', '1,000'], ['Rescue Pump', '2,000'], ['Fire Officer Car', '2,000'], ['Wildfire Unit', '3,000'], ['Aerial Ladder Platform', '3,000'], ['Fire Command Unit', '5,000'],
  ['Water Carrier', '6,000'], ['Bulk Foam Unit', '6,000'], ['Water Rescue Unit', '7,000'], ['Heavy Rescue Unit', '7,000'], ['Rope Rescue Unit', '7,000'], ['Welfare Unit', '7,500'], ['Hazmat Unit', '10,000'],
];
// News, newest first. Each post has its own address: #news-<id>. The first three also appear on the home page.
const POSTS = [
  { id: 'fire', tag: 'Fire', date: '31 December 2026', title: 'Fire joins the control room', img: 'c-fire-stack', w: 1800, h: 627, alt: 'The fire incident stacks in the game',
    intro: 'Pumps, ladders and specialist rescue have arrived in DispatchX CAD, and they are being tested now.',
    body: ['Build your first fire station and it opens with a pump, ready to go. From then on, 999 calls start with the question every operator asks: which service do you need?', 'Fire calls have their own questions, their own grades and their own stacks. You can send crews as soon as you know where the job is, while the caller is still talking.'],
    list: ['Seven types of building and thirteen vehicles', 'Sixteen kinds of incident, from bin fires to high-rise blazes', 'Three grades: Emergency, Prompt and Non-Emergency', 'A bonus for sending everything the job needs'] },
  { id: 'linked', tag: 'Gameplay', date: '31 December 2026', title: 'When one call needs two services', img: 'c-fire-inc', w: 1700, h: 1005, alt: 'A fire incident with a linked ambulance incident',
    intro: 'People trapped or hurt? Fire and ambulance now work the same job from two linked incidents.',
    body: ['If a caller tells you someone is hurt or trapped, the game creates a second incident for the ambulance service at the same address. Each one has its own target, crews and credits, and a Linked badge takes you from one to the other.', 'It only happens when you have an ambulance station covering the area, so you never get a job you cannot answer.'], list: [] },
  { id: 'updates', tag: 'Updates', date: '31 December 2026', title: 'Updates that install themselves', img: 'signon', w: 1600, h: 950, alt: 'The shift sign-on screen',
    intro: 'New versions now download in the background, and one click puts you on the latest build.',
    body: ['When a new version is ready, a pop-up tells you. Install it straight away or carry on with your shift and do it later. The game restarts by itself when it is done.'], list: [] },
  { id: 'name', tag: 'DispatchX', date: '31 December 2026', title: 'A new name: DispatchX', img: 'stacks', w: 1600, h: 950, alt: 'The incident stacks in DispatchX CAD',
    intro: 'The game you may have seen as VECTOR CAD is now DispatchX CAD.',
    body: ['DispatchX is the name for everything we make, and DispatchX CAD is our first game. Saves and settings from earlier test versions carry over.'], list: [] },
];
const POLICEFLEET = [
  ['Incident Response Vehicle', '1,000'], ['Police Van', '2,000'], ['Traffic Car', '3,000'], ['Dog Support Unit', '4,000'], ['Drone Vehicle', '4,000'], ['Collision Investigation Unit', '6,000'],
  ['Police Support Unit Carrier', '7,000'], ['Welfare Vehicle', '7,500'], ['Armed Response Vehicle', '8,000'], ['Armed Traffic Car', '9,000'], ['Firearms Personnel Carrier', '10,000'],
];
// The three services on the DispatchX CAD page. Targets are the game's own.
const SERVICES = [
  { name: 'Ambulance', icon: 'ambulance', k: '#0f7a43', intro: 'Triage every call, treat patients at scene and choose the right hospital. Community responders, ambulances, critical care teams and command units all have a part to play.',
    grades: [['Category 1', '7 min', '#7c3aed'], ['Category 2', '18 min', '#d42323'], ['Category 3', '2 hours', '#c2410c'], ['Category 4', '3 hours', '#14532d']], img: ['c-fleet', 2000, 539, 'Ambulance crews in the resources list, coloured by the category of their incident'], fleet: AMB },
  { name: 'Fire', icon: 'flame', k: '#b91c1c', intro: 'Fires, floods, crashes and rescues from water or height. The first crew can make a start, but some jobs need a full attendance, and only the right vehicle will do.',
    grades: [['Emergency', '10 min', '#d42323'], ['Prompt', '20 min', '#c2410c'], ['Non-Emergency', '60 min', '#5a6072']], img: ['c-fire-stack', 1800, 627, 'Fire incidents in the stacks, coloured by grade'], fleet: FIREFLEET },
  { name: 'Police', icon: 'shield', k: '#1f4fc4', intro: 'Burglaries, pursuits, disorder and missing people, with appointments to keep and a custody suite to run. Police is still being built, but its incidents and custody are already in our test version.',
    grades: [['Emergency', '15 min', '#d42323'], ['Priority', '60 min', '#16337f'], ['Response24', '24 hours', '#c2410c'], ['Scheduled Appointment', 'Booked slot', '#5a6072']], img: ['p-stack', 1900, 557, 'Police incidents in the stacks, coloured by grade'], fleet: POLICEFLEET },
];
// ----- the current release. On release day, put the installer's address in windows (and later mac): every button turns into a real download. -----
const RELEASE = { v: 'v0.12.0', date: '31 December 2026', status: 'In testing', windows: '', mac: '', size: 'About 75 MB', title: 'Custody comes to police',
  intro: 'Some police jobs now end in an arrest. You choose the custody suite, send something suitable to carry the prisoner, and wait for them to be booked in.',
  list: ['Pick a custody suite, or release on scene', 'Cells fill up and empty over time', 'Violent people and groups need a Police Van', 'Your first custody suite is free'],
  img: 'p-stack', w: 1900, h: 557, alt: 'Police incidents in the stacks: robbery in red, priority jobs in blue, Response24 in orange and appointments in grey' };
const OLDER = [
  ['siren', 'v0.11.0', 'Police incidents', 'Twenty types of job across five grades, from robberies in progress to booked statements.'],
  ['shield', 'v0.10.0', 'Police stations and vehicles', 'Eight buildings and eleven vehicles join the shop.'],
  ['sparkles', 'v0.9.3', 'Fire polish', 'Fire gets its own response times on the dashboard.'],
];
// ----- roadmap -----
// Status: done, test (built, in testing), now (being built), plan
const ST = { done: ['circle-check', 'Finished', '#4ade80'], test: ['flask-conical', 'In testing', '#b69cff'], now: ['hammer', 'Being built', '#ffffff'], plan: ['circle-dashed', 'Planned', '#9a99c8'] };
const PHASES = [
  ['done', 'The foundations', 'The desktop app, multiple screens that stay in step, and the map.'],
  ['done', 'Dispatching', 'Incident stacks, resources, road routing and sending crews to jobs.'],
  ['done', 'Call taking', 'Medical triage, notifications, themes and taking patients to hospital.'],
  ['done', 'Running a service', 'Credits, the shop, hospitals, shifts and standby posts.'],
  ['done', 'Accounts and first shift', 'Sign-in, shift sign-on, a guided practice call and Auto Call Taking.'],
  ['done', 'Installer and updates', 'A Windows installer, automatic updates and save backups.'],
  ['done', 'Fire service', 'Fire stations, crews, incidents and call taking, plus jobs shared with ambulance.'],
  ['now', 'Police service', 'Seven stages, from stations and vehicles through to custody and call taking. The first three are built.', 3 / 7],
  ['plan', 'Online multiplayer', 'Sessions of up to 25 players, with shared incidents and roles for the whole team.'],
  ['plan', 'Mac version', 'The full game on Mac, with the same features as Windows.'],
];
const TOPICS = [
  ['phone-call', 'Call taking', [['done', 'Medical triage with 137 call types'], ['done', 'Auto Call Taking'], ['done', 'Fire calls, with "Which service do you need?"'], ['plan', 'Police calls and advice-only calls']]],
  ['map', 'Dispatch and map', [['done', 'Real roads and live routes'], ['done', 'Standby posts and cover plans'], ['done', 'Linked incidents for fire and ambulance'], ['plan', 'Linked incidents across all three services']]],
  ['siren', 'Emergency services', [['done', 'Ambulance'], ['done', 'Fire'], ['now', 'Police'], ['test', 'Police custody suites and cells']]],
  ['building-2', 'Building and credits', [['done', 'Stations, hospitals and upgrades'], ['done', 'Fire buildings and vehicles'], ['done', 'Police buildings and vehicles'], ['plan', 'Timed police work, such as booked appointments']]],
  ['users', 'Online multiplayer', [['plan', 'Sessions for up to 25 players'], ['plan', 'Shared team incidents'], ['plan', 'Host, co-host and event manager roles'], ['plan', 'A dedicated call taker role']]],
  ['monitor', 'App and platforms', [['done', 'Multiple monitors'], ['done', 'Seven colour themes'], ['done', 'Automatic updates'], ['plan', 'Mac version']]],
];
const RECENT = [
  ['lock', 'v0.12.0', 'Police custody', 'Arrests, cells and custody suites to run.'],
  ...OLDER,
  ['phone-call', 'v0.9.1', 'Fire call taking', 'Fire calls ask their own questions, and answers can change the job.'],
  ['link', 'v0.9.0', 'Linked incidents', 'Fire and ambulance work the same job, each with their own crews.'],
];
const NEXT = [
  ['shield', 'Police', '#1f4fc4', 'A third service with its own pace: some calls need you in minutes, others are booked for tomorrow.', ['Stations and vehicles', 'Incidents, stacks and dispatching', 'Custody', 'Appointments and 24-hour calls', 'Incidents linked across all three services', 'Police call taking', 'Polish']],
  ['users', 'Online multiplayer', '#7c3aed', 'Join a session, send your own crews to team incidents and keep your own game running. Nobody else can move your crews.'],
  ['laptop', 'Mac, then release', '#a63a0a', 'Once the Mac version is ready, the public download opens on this site.'],
];
// Final call to action, by page: badge icon, badge, title, text
const CTA = {
  home: ['phone-call', 'Incoming call', 'The next call is yours', "There's a phone ringing. Be ready to answer it when DispatchX CAD arrives."],
  'dispatchx-cad': ['headset', 'Ready for sign-on', 'Your desk is waiting', 'Three services, one control room and a seat with your name on it. DispatchX CAD is in testing now.'],
  roadmap: ['route', 'On the road to release', 'Be there on release day', "Follow each phase as it's finished, and be among the first on shift."],
  news: ['newspaper', 'Fresh from the control room', 'Never miss an update', 'New features, test builds and release news, sent to you when there is something worth telling.'],
  community: ['users', 'Room for one more', 'Come and join the crew', "Swap ideas, follow the build and be ready to dispatch together when online sessions arrive."],
  contact: ['radio', 'Keep in touch', 'Stay on our frequency', "Prefer to listen for now? Subscribe, and we'll let you know how the game is coming along."],
  download: ['rocket', 'Free at release', 'Be first through the door', "The download isn't open yet. Subscribe, and we'll tell you when it is."],
  about: ['hammer', 'Being built now', 'Come along for the build', "DispatchX CAD is growing one phase at a time. Watch it happen, and help shape what's next."],
  faq: ['lightbulb', 'Got your answer?', 'Now take the call', "You know how it works. All that's left is to sit down and pick up the phone."],
  privacy: ['shield', 'Your data, your choice', 'Only the updates you want', 'Subscribe if you would like to hear from us. You can stop whenever you like.'],
};
const FAQ = [
  ['calendar', 'When can I play?', 'There is no release date yet. Ambulance and fire are built and in testing, and police is being built now. Police, online multiplayer and the Mac version come before release. Subscribe to updates to hear when it is ready.'],
  ['siren', 'Which services can I run?', 'Ambulance, fire and police at release. You start with ambulance and add the others when you are ready. You only get calls for the services you have. Some incidents need more than one.'],
  ['laptop', 'What will it run on?', '64-bit Windows, with a Mac version planned before release. There are no plans for phones or tablets at the moment.'],
  ['tag', 'How much will it cost?', 'Nothing to download or play. There will be optional paid extras, such as buying credits.'],
  ['coins', 'Do I have to buy credits?', 'No. You start with 30,000 credits and earn more by handling calls, meeting targets and finishing jobs well.'],
  ['wifi', 'Do I need the internet?', 'Yes. The map, addresses and road routes come from online OpenStreetMap services as you play. You do not need to set anything up.'],
  ['monitor', 'Do I need more than one monitor?', 'No. Everything works on one screen. If you have more, you can put the stacks, resources and map on separate monitors.'],
  ['truck', 'Can I only dispatch, without taking calls?', 'Yes. Turn on Auto Call Taking and calls arrive already triaged, so you can concentrate on sending crews.'],
  ['map-pin', 'Which part of the UK can I play in?', 'There are ten ready-made areas, including Dartford, Birmingham, Manchester, Cardiff and Edinburgh. You can also search for your own.'],
  ['graduation-cap', 'Is this training software?', 'No. DispatchX CAD is a fictional game. Its call questions are our own invention and must not be used for medical or safety advice, or for training.'],
  ['badge-check', 'Are you connected to the real emergency services?', 'No. DispatchX is independent, and is not affiliated with the NHS or any ambulance, fire or police service.'],
];

const icon = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`, SVC = { Ambulance: 'ambulance', Fire: 'flame', Police: 'shield' };
const [first, ...rest] = JOBS;
$('#stack').innerHTML = `<div class="job top1" style="--k:${first[6]}"><div class="r"><span class="ico">${icon(SVC[first[0]])}</span><span class="g">${first[1]}</span></div><h3>${first[2]}</h3><p>${first[3]}</p><time></time><small></small><u></u></div><div class="jobs">`
  + rest.map(([s, g, t, p, , , k]) => `<div class="job" style="--k:${k}"><span class="ico" title="${s}">${icon(SVC[s])}</span><div><b>${t}</b>${p}</div><span class="g">${s === g ? 'New call' : g}</span><div><time></time><small style="text-align:right"></small></div><u></u></div>`).join('') + '</div>';
const sg = (s) => `<span class="sg" style="--s:${ST[s][2]}">${icon(ST[s][0])}${ST[s][1]}</span>`;
$('#key').innerHTML = Object.keys(ST).map(sg).join('');
$('#track').innerHTML = PHASES.map(([s, t], i) => `<div class="${s}"><b>${i + 1}</b><span>${t}</span></div>`).join('');
$('#tline').innerHTML = PHASES.map(([s, t, d, f], i) => `<li class="${s === 'now' ? 'hot' : ''}" style="--s:${ST[s][2]}"><span>${i + 1}</span><h3>${t}<small>Phase ${i + 1}</small></h3><p>${d}${f ? `<span class="bar" style="display:block"><i style="width:${f * 100}%"></i></span>` : ''}</p>${sg(s)}</li>`).join('')
  + `<li style="--s:${ST.plan[2]}"><span>${icon('rocket')}</span><h3>Release<small>Public download</small></h3><p>DispatchX CAD opens to everyone, free to download and play.</p>${sg('plan')}</li>`;
$('#cats').innerHTML = TOPICS.map(([n, t, l]) => `<article><h3 class="ti"><span class="tile">${icon(n)}</span>${t}</h3><ul>${l.map(([s, x]) => `<li style="--s:${ST[s][2]}">${icon(ST[s][0])}<span>${x}<span class="sr">, ${ST[s][1]}</span></span></li>`).join('')}</ul></article>`).join('');
$('#recent').innerHTML = RECENT.map(([n, v, t, d]) => `<li><span class="tile">${icon(n)}</span><h3>${t}</h3><b>${v}</b><p>${d}</p></li>`).join('');
$('#nextup').innerHTML = NEXT.map(([n, t, k, d, l]) => `<article style="--k:${k}"><h3>${icon(n)}${t}</h3><p>${d}</p>${l ? `<ol>${l.map((x, i) => `<li><span>${i + 1}</span>${x}<small>${['Finished', 'Finished', 'In testing', 'Next'][i] || ''}</small></li>`).join('')}</ol>` : ''}</article>`).join('');
// ----- download page -----
const get = (os, cls) => RELEASE[os] ? `<a class="btn ${cls}" href="${RELEASE[os]}" download>${icon('download')}Download for ${os === 'mac' ? 'Mac' : 'Windows'}</a>` : '';
const tell = (cls) => `<button class="btn ${cls} goMail">${icon('bell-ring')}Tell me when it's ready</button>`;
$$('[data-rel="v"]').forEach((e) => { e.textContent = RELEASE.v; });
$('[data-rel="badge"]').textContent = RELEASE.windows ? `${RELEASE.v}, out now` : `${RELEASE.v} is in testing`;
$('#dlHero').innerHTML = (get('windows', 'white') || tell('white')) + `<a class="btn line" href="#dispatchx-cad">${icon('monitor')}See DispatchX CAD</a>`;
if (RELEASE.windows) $('#dlTitle').textContent = 'Download DispatchX CAD';
const mine = /Windows/.test(navigator.userAgent) ? 'windows' : /Macintosh/.test(navigator.userAgent) && !navigator.maxTouchPoints ? 'mac' : '';
$('#plats').innerHTML = [['windows', 'monitor', 'Windows', 'The full game, with updates that install themselves.', [['File', '64-bit installer (.exe)'], ['Size', RELEASE.size], ['Price', 'Free'], ['Version', RELEASE.v + (RELEASE.windows ? '' : ', in testing')]]],
  ['mac', 'laptop', 'Mac', 'The same game on Mac. It follows online multiplayer on our roadmap.', [['Price', 'Free'], ['Version', 'Not started yet']]]]
  .map(([os, n, t, d, l]) => `<article class="${os}"><h3>${icon(n)}${t}${mine === os ? '<small>Your computer</small>' : ''}</h3><p>${d}</p><dl>${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    <div class="act">${get(os, 'white') || `<span class="no">${icon('clock')}Coming at release</span>${os === 'windows' ? tell('white') : `<a class="btn line" href="#roadmap">${icon('route')}See the roadmap</a>`}`}</div></article>`).join('');
$('#rel').innerHTML = `<article><div><div class="meta"><b>${RELEASE.v}</b>${RELEASE.date}<span>${RELEASE.status}</span></div><h3>${RELEASE.title}</h3><p>${RELEASE.intro}</p></div><ul>${RELEASE.list.map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul><figure class="shot"><img loading="lazy" src="${SRC(RELEASE.img)}" width="${RELEASE.w}" height="${RELEASE.h}" alt="${RELEASE.alt}"></figure></article>
  <h3 class="was">Before that</h3><ol class="recent">${OLDER.map(([n, v, t, d]) => `<li><span class="tile">${icon(n)}</span><h3>${t}</h3><b>${v}</b><p>${d}</p></li>`).join('')}</ol>`;
const glide = (e) => e.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
$$('.goMail').forEach((b) => b.addEventListener('click', () => { glide($('.final')); $('#news-email').focus({ preventScroll: true }); }));
const faq = (a) => a.map(([n, q, a], i) => `<details${i ? '' : ' open'}><summary>${icon(n)}${q}${icon('chevron-down')}</summary><p>${a}</p></details>`).join('');
$('#faqList').innerHTML = faq(FAQ); $('#cadFaq').innerHTML = faq(FAQ.slice(1, 9));

const svcTabs = $('#stabs'), svcPanel = $('#spanel');
svcTabs.innerHTML = SERVICES.map((s, i) => `<button role="tab" id="svc${i}" aria-controls="spanel" style="--k:${s.k}">${icon(s.icon)}${s.name}</button>`).join('');
function service(n, focus) {
  const s = SERVICES[n], tabs = [...svcTabs.children]; tabs.forEach((b, i) => { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; }); if (focus) tabs[n].focus();
  svcPanel.style.setProperty('--k', s.k); svcPanel.setAttribute('aria-labelledby', 'svc' + n);
  svcPanel.innerHTML = `<div><p>${s.intro}</p>${s.grades.length ? `<h3>First crew on scene within</h3><div class="gr">${s.grades.map(([g, t, k]) => `<div style="--g:${k}">${g}<span>${t}</span></div>`).join('')}</div>` : ''}</div>`
    + (s.img ? `<figure class="shot"><img src="${SRC(s.img[0])}" width="${s.img[1]}" height="${s.img[2]}" alt="${s.img[3]}"></figure>` : `<div class="soon">${icon(s.icon)}</div>`)
    + (s.fleet.length ? `<ul class="vs"><li class="hd"><b>${s.fleet.length} vehicles to buy with in-game credits</b></li>${s.fleet.map(([v, c]) => `<li><b>${v}</b><span>${c}</span></li>`).join('')}</ul>` : '');
}
[...svcTabs.children].forEach((b, i) => {
  b.addEventListener('click', () => service(i));
  b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); service((i + d + 3) % 3, true); } });
});
service(0);
const pic = (p) => `<img loading="lazy" src="${SRC(p.img)}" width="${p.w}" height="${p.h}" alt="${p.alt}">`, meta = (p) => `<div class="meta"><b>${p.tag}</b>${p.date}</div>`;
$('#latest').innerHTML = POSTS.slice(0, 3).map((p) => `<a href="#news-${p.id}">${pic(p)}<div>${meta(p)}<h3>${p.title}</h3><p>${p.intro}</p><span class="il">${icon('arrow-right')}Read more</span></div></a>`).join('');
$('#posts').innerHTML = POSTS.map((p) => `<article id="post-${p.id}"><div>${meta(p)}<h2>${p.title}</h2><p><b>${p.intro}</b></p>${p.body.map((t) => `<p class="soft">${t}</p>`).join('')}${p.list.length ? `<ul class="soft">${p.list.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}</div><figure class="shot">${pic(p)}</figure></article>`).join('');

// ----- the running clocks -----
const rows = $$('.job'), began = Date.now();
const pad = (n) => String(n).padStart(2, '0');
function tick() {
  const s = Math.floor((Date.now() - began) / 1000);
  rows.forEach((r, i) => {
    const [, , , , gone, T] = JOBS[i], left = T ? Math.max(0, T - ((gone + s) % T)) : gone + s, h = Math.floor(left / 3600);
    r.querySelector('time').textContent = `${h ? h + ':' + pad(Math.floor(left / 60) % 60) : Math.floor(left / 60)}:${pad(left % 60)}`;
    r.querySelector('small').textContent = T ? 'left of ' + (T < 7200 ? T / 60 + ' min' : T / 3600 + ' hours') : 'since the call';
    r.style.setProperty('--f', T ? left / T : 1);
  });
}
tick(); setInterval(tick, 1000);

// ----- the route: three services join, pass through the board, then follow one job down the home page -----
const flow = $('#flow'), route = $('#route'), still = matchMedia('(prefers-reduced-motion:reduce)');
let lit = null, dot = null, len = 0, marks = [], span = [0, 1];
// a road-style path: straight runs with rounded corners through each point
const road = (p) => p.reduce((d, [x, y], i) => {
  if (!i) return `M${x} ${y}`;
  const n = p[i + 1], [a, b] = p[i - 1]; if (!n) return d + `L${x} ${y}`;
  const step = (u, v, q) => { const l = Math.hypot(u - x, v - y) || 1, r = Math.min(26, l / 2) * q; return `${x + (u - x) / l * r} ${y + (v - y) / l * r}`; };
  return d + `L${step(a, b, 1)}Q${x} ${y} ${step(n[0], n[1], 1)}`;
}, '');
function layRoute() {
  const o = flow.getBoundingClientRect(); if (!o.width) return;
  const box = (e) => { const r = e.getBoundingClientRect(); return { x: r.left - o.left + r.width / 2, t: r.top - o.top, b: r.bottom - o.top, y: r.top - o.top + r.height / 2 }; };
  const wide = innerWidth > 1000, st = box($('#stack')), nds = $$('.step .nd').map(box), rows = $$('.step').map(box), cards = $$('.cars article').map(box), end = box($('#routeEnd'));
  let out = '', pts = [];
  if (wide) {
    const g = box($('#gut')).x;
    [['#22a861', cards[0], -16, 78], ['#e23b3b', cards[1], 0, 44], ['#3f74f0', cards[2], 16, 44]].forEach(([k, c, dx, dy]) => { out += `<path stroke="${k}" d="${road([[c.x, c.b - 4], [c.x, c.b + dy], [g + dx, c.b + dy], [g + dx, st.t + 20]])}"/>`; });
    pts = [[g, st.b - 20]]; let x = g, up = st.b;
    nds.forEach((n, i) => { const mid = i ? (up + rows[i].t) / 2 : rows[i].t - 44; if (Math.abs(n.x - x) > 2) pts.push([x, mid], [n.x, mid]); x = n.x; up = rows[i].b; });
    if (Math.abs(end.x - x) > 2) pts.push([x, (up + end.t) / 2], [end.x, (up + end.t) / 2]);
    pts.push([end.x, end.y]);
  } else pts = [[nds[0].x, box($('.stk + .cap')).b + 14], [nds[0].x, end.y]];
  const d = road(pts);
  route.innerHTML = `${out}<path class="dim" d="${d}"/><path class="lit" d="${d}"/><circle r="11"/>`;
  lit = route.querySelector('.lit'); dot = route.querySelector('circle'); len = lit.getTotalLength(); span = [pts[0][1], end.y];
  marks = $$('.step .nd').map((e, i) => [e, nds[i].y]); drive();
}
// the bright part of the line keeps pace with the middle of the window
function drive() {
  if (!lit || !flow.offsetWidth) return;
  const y = still.matches ? span[1] : Math.min(span[1], Math.max(span[0], innerHeight * .6 - flow.getBoundingClientRect().top));
  let a = 0, b = len; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; lit.getPointAtLength(m).y < y ? a = m : b = m; }
  const p = lit.getPointAtLength(b); lit.style.strokeDasharray = `${b} ${len}`; dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
  marks.forEach(([e, t]) => e.classList.toggle('on', y >= t - 40));
}
new ResizeObserver(layRoute).observe(flow); addEventListener('scroll', () => requestAnimationFrame(drive), { passive: true });

// ----- day and night -----
const cmp = $('#cmp-o'); cmp.addEventListener('input', () => $('#cmp').style.setProperty('--p', cmp.value + '%'));

// ----- pages: each has its own address, such as #download -----
const pages = $$('[data-page]'), nav = $('#nav'), menu = $('#menu');
const close = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
let toCall = false;   // set by the "Try a call" buttons, which open the DispatchX CAD page at the playable section
function show(first) {
  const id = location.hash.slice(1).replace(/^game$/, 'dispatchx-cad'); if (id === 'main') return;
  const post = id.startsWith('news-') && document.getElementById('post-' + id.slice(5));
  const page = pages.find((p) => p.dataset.page === (post ? 'news' : id)) || pages[0];
  pages.forEach((p) => { p.hidden = p !== page; }); document.title = page.dataset.title;
  $$('#nav a').forEach((a) => a.getAttribute('href') === '#' + page.dataset.page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const [ci, cb, ct, cp] = CTA[page.dataset.page] || CTA.home;
  $('#fBadge').innerHTML = icon(ci) + cb; $('#fTitle').textContent = ct; $('#fText').textContent = cp; $('.loop .say').textContent = '';
  close(); if (!first) { scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
  if (post) post.scrollIntoView();
  if (toCall) { toCall = false; $('#tryit').scrollIntoView(); }
}
addEventListener('hashchange', () => show()); show(true);
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));

// ----- forms: not connected to anything yet, and they say so. Replace this with the real sign-up service before launch. -----
$$('form').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault(); f.querySelector('.say').textContent = 'This is a preview of the site, so nothing was sent or saved.';
}));

// a button for the page you are already on takes you back to its top
$$('.final .row a').forEach((a) => a.addEventListener('click', (e) => { if (a.getAttribute('href') === location.hash) { e.preventDefault(); scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' }); } }));

// ----- the animated city and its log -----
const log = $('#feed');
try {
  city($('#city'), matchMedia('(prefers-reduced-motion:reduce)').matches, (lines) => {
    log.replaceChildren(log.firstElementChild, ...lines.map((l) => { const d = document.createElement('div'), t = document.createElement('time'), s = document.createElement('span'); t.textContent = l.t; s.textContent = l.text; d.append(t, s); return d; }));
  });
} catch (err) { console.error('City could not start', err); }

// ----- the playable calls -----
demo($('#cad'));
$$('.goTry').forEach((b) => b.addEventListener('click', () => {
  if (location.hash === '#dispatchx-cad') { $('#tryit').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); return; }
  toCall = true; location.hash = 'dispatchx-cad';
}));
