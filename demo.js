const GEO = {"w":900,"h":560,"base":{"amb":[146.8,415.8],"fire":[792.6,116.9],"pol":[153.4,93.0],"amb2":[809.9,484.0],"hosp":[566.2,471.0]},"inc":{"fire":[311.1,225.2],"amb":[547.6,183.6],"pol":[619.8,341.6]},"route":{"fire":{"amb":[[146.8,415.8],[150.0,365.1],[152.1,313.0],[153.3,259.6],[153.6,205.1],[211.0,193.4],[266.7,181.3],[320.3,169.3],[311.1,225.2]],"amb2":[[809.9,484.0],[809.9,428.0],[793.6,379.9],[734.7,384.5],[676.9,391.0],[620.7,398.9],[566.5,407.5],[514.4,416.2],[464.6,424.7],[416.8,432.6],[370.6,439.9],[378.8,383.8],[388.6,326.0],[399.4,266.9],[410.4,207.2],[363.6,227.1],[311.1,225.2]],"fire":[[792.6,116.9],[742.8,114.8],[694.9,114.7],[648.7,116.4],[603.6,119.7],[558.9,124.6],[514.0,130.9],[468.1,138.7],[420.8,147.7],[371.6,158.0],[320.3,169.3],[311.1,225.2]],"pol":[[153.4,93.0],[153.5,149.5],[153.6,205.1],[211.0,193.4],[266.7,181.3],[320.3,169.3],[311.1,225.2]]},"amb":{"amb":[[146.8,415.8],[150.0,365.1],[152.1,313.0],[153.3,259.6],[153.6,205.1],[211.0,193.4],[266.7,181.3],[320.3,169.3],[371.6,158.0],[420.8,147.7],[468.1,138.7],[514.0,130.9],[558.9,124.6],[547.6,183.6]],"amb2":[[809.9,484.0],[809.9,428.0],[793.6,379.9],[734.7,384.5],[676.9,391.0],[620.7,398.9],[619.8,341.6],[622.3,284.2],[628.2,227.2],[637.2,171.0],[598.5,179.7],[547.6,183.6]],"fire":[[792.6,116.9],[742.8,114.8],[694.9,114.7],[648.7,116.4],[603.6,119.7],[558.9,124.6],[547.6,183.6]],"pol":[[153.4,93.0],[153.5,149.5],[153.6,205.1],[211.0,193.4],[266.7,181.3],[320.3,169.3],[371.6,158.0],[420.8,147.7],[468.1,138.7],[514.0,130.9],[558.9,124.6],[547.6,183.6]]},"pol":{"amb":[[146.8,415.8],[142.7,465.3],[190.0,461.7],[235.8,457.4],[280.8,452.3],[325.5,446.5],[370.6,439.9],[416.8,432.6],[464.6,424.7],[514.4,416.2],[566.5,407.5],[620.7,398.9],[619.8,341.6]],"amb2":[[809.9,484.0],[809.9,428.0],[793.6,379.9],[734.7,384.5],[676.9,391.0],[620.7,398.9],[619.8,341.6]],"fire":[[792.6,116.9],[742.8,114.8],[694.9,114.7],[648.7,116.4],[637.2,171.0],[628.2,227.2],[622.3,284.2],[619.8,341.6]],"pol":[[153.4,93.0],[153.5,149.5],[153.6,205.1],[211.0,193.4],[266.7,181.3],[320.3,169.3],[371.6,158.0],[420.8,147.7],[468.1,138.7],[514.0,130.9],[558.9,124.6],[603.6,119.7],[648.7,116.4],[637.2,171.0],[628.2,227.2],[622.3,284.2],[619.8,341.6]]}}};

// A cut-down, playable version of the game's screens. Each call runs: queue, call taking, dispatch, map.
// ask: [question, reply, answer to record (true = yes, false = no, left out = nothing to record)]
const RED = '#dc2626', VIO = '#7c3aed', BLUE = '#2459d6';
const CALLS = [
  { svc: 'Fire', icon: 'flame', num: '07700900142', wait: 14, open: "Fire! There's smoke pouring out of the house next door.", where: '37 Quarry Lane, Crayford', title: 'Fire, persons reported', at: 'fire',
    ask: [['What is the address?', "It's 37 Quarry Lane, Crayford."], ['What is on fire?', "The kitchen, I think. I can see flames at the back."], ['Is anyone still inside?', "Yes! Mr Ellis is at the upstairs window.", true], ['Is it spreading?', "Yes, it's coming through to the front now.", true]],
    grade: 'Emergency', k: RED, target: 600, why: 'Building fire with a person trapped inside.', advice: "Stay well back, and don't go inside. Crews are being sent now.", flags: ['Persons Reported', 'Linked ambulance incident'],
    need: ['Three pumps', 'Aerial Ladder Platform', 'Fire Officer', 'Linked: ambulance'], full: 5,
    cars: [['R1', 'R-PUMP', 'Rescue Pump', 'At Station', 280], ['W2', 'W-PUMP', 'Water Pump', 'At Station', 310], ['R4', 'R-PUMP', 'Rescue Pump', 'At Station', 450], ['A1', 'ALP', 'Aerial Ladder Platform', 'At Station', 380], ['F1', 'FO', 'Fire Officer Car', 'At Station', 350], ['W5', 'W-PUMP', 'Water Pump', 'At another fire', 0]],
    also: ['718', 'DCA', 'Double Crewed Ambulance', 'At Post', 400, 'amb'], base: () => 'fire',
    good: 'Full attendance on the way. Crews can search the house and fight the fire together, with an ambulance waiting.', part: "They've made a start, but this job needs more. The first crew is asking for the rest of the attendance." },
  { svc: 'Ambulance', icon: 'ambulance', num: '07700900318', wait: 9, open: "Please hurry, my neighbour's collapsed on her drive!", where: '20 Orchard Rise, Gravesend', title: 'Cardiac arrest', at: 'amb',
    ask: [['Is the patient breathing?', "I don't think so. Her chest isn't moving.", false], ['Is the patient conscious and awake?', "No, she's not answering me.", false], ["Tell me exactly what's happened.", 'She was putting the bins out and just went down.'], ['Can you confirm the address?', "20 Orchard Rise, Gravesend."]],
    grade: 'Category 1', k: VIO, target: 420, why: 'Not breathing and not conscious. Cardiac arrest recognised.', advice: "Stay on the line. Help is coming, and I'll tell you how to start CPR.", flags: ['Unconscious', 'Not Breathing'],
    need: ['Two vehicles', 'One that can take her to hospital'], full: 2,
    cars: [['C119', 'SRV', 'Single Response Vehicle', 'At Post', 130], ['312', 'DCA', 'Double Crewed Ambulance', 'At Post', 340], ['T4', 'OTL', 'Operational Team Leader', 'At Post', 360], ['828', 'DCA', 'Double Crewed Ambulance', 'On a Category 1 call', 0]],
    base: (c) => (c === 'C119' ? 'amb2' : 'amb'), must: '312',
    good: 'The closest crew starts treatment and the ambulance is right behind to take her to hospital.', part: "They're with her, but one vehicle isn't enough here. She needs two crews, and an ambulance to take her in." },
  { svc: 'Police', icon: 'shield', num: '07700900276', wait: 4, open: "Someone's breaking into the shop across the road.", where: '42 Rowan Close, Dartford', title: 'Burglary in progress', at: 'pol',
    ask: [['What is the address?', "The corner shop, 42 Rowan Close, Dartford."], ['What is happening?', "They've smashed the door. There's a torch moving about."], ['Is the person still there?', "Yes, they're still inside.", true], ['Is anyone hurt or in danger?', "No, it's shut. The shop was empty.", false], ['Are there any weapons?', "Not that I can see.", false]],
    grade: 'Emergency', k: RED, target: 900, why: 'Burglary in progress. Suspect still inside.', advice: "Stay indoors and out of sight. Please don't approach them.", flags: ['Suspect On Scene'],
    need: ['Two Incident Response Vehicles', 'Dog Support Unit'], full: 3,
    cars: [['IR214', 'IRV', 'Incident Response Vehicle', 'At Station', 170], ['IR381', 'IRV', 'Incident Response Vehicle', 'At Station', 220], ['DS118', 'DSU', 'Dog Support Unit', 'At Station', 300], ['PV205', 'PVAN', 'Police Van', 'On an Emergency', 0]],
    base: (c) => (c === 'IR381' ? 'amb2' : 'pol'),
    good: 'Both exits are covered, and the dog team can track anyone who runs.', part: "They've made a start, but there are two ways out of that shop. They need more units to cover them." },
];
const NAV = [['phone', 'Call Taking'], ['layers', 'Incident Stacks'], ['truck', 'Resources'], ['map', 'Map']];
const ic = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const p2 = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0'), ms = (s) => `${p2(s / 60)}:${p2(s % 60)}`;
const uk = () => new Date().toLocaleTimeString('en-GB', { timeZone: 'Europe/London', hour12: false });
const day = new Date().toLocaleDateString('en-GB', { timeZone: 'Europe/London', day: '2-digit', month: '2-digit', year: 'numeric' }).replaceAll('/', '');

export function demo(el) {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, opened = Date.now();
  const done = new Set(); let c = null, step = 0, need = false, oops = false, t0 = 0, log = [], picked = new Set(), run = 0, tick = null;
  const $ = (s) => el.querySelector(s), on = (s, f) => el.querySelectorAll(s).forEach((b, i) => b.addEventListener('click', () => f(i, b)));
  const note = (t) => log.unshift([uk(), t]);
  const id = () => `${day}(${String(CALLS.indexOf(c) + 41).padStart(4, '0')})`;
  function frame(tab, body, focus) {
    clearInterval(tick);
    const waiting = CALLS.filter((x) => !done.has(x) && x !== c).length, un = c && tab === 1 && !run ? 1 : 0;
    el.innerHTML = `<div class="cbar"><img src="logo.png" alt="" width="32" height="32"><b>DispatchX<small>CAD</small></b>${c ? `<span class="pl">${ic(c.icon)}${c.svc}</span>` : ''}<span class="pl cr hm">${ic('coins')}30,000</span><span class="pl hm ${un ? 'red' : 'ok'}">Unallocated ${un}</span><span class="pl ${waiting ? 'red' : 'ok'}">${ic('phone')}Waiting ${waiting}</span><span class="mono hm" data-clock>${uk()}</span><span class="pl hm">${ic('user')}Operator 7142</span></div>
      <div class="cnav" aria-hidden="true">${NAV.map(([n, l], i) => `<span class="${i === tab ? 'on' : ''}">${ic(n)}${l}</span>`).join('')}</div><div class="cbody">${body}</div>`;
    const clock = $('[data-clock]'), timer = $('[data-timer]'), rings = el.querySelectorAll('[data-ring]');
    tick = setInterval(() => { clock.textContent = uk(); if (timer) timer.textContent = ms((Date.now() - t0) / 1000); rings.forEach((r) => { r.textContent = ms(+r.dataset.ring + ((Date.now() - opened) / 1000) % 150); }); }, 1000);
    if (focus) $(focus)?.focus({ preventScroll: true });
  }
  const logs = () => `<ul class="lg">${log.map(([t, x]) => `<li><span class="mono">${t}</span>${x}</li>`).join('')}</ul>`;

  function queue(focus) {
    c = null; run = 0;
    frame(0, `<div class="chead"><div><h3>Emergency Call Assessment System: 999</h3><small>Pick a call to answer</small></div></div>
      <div class="box"><h4>${ic('phone-call')}Incoming 999 queue</h4>${CALLS.map((x) => done.has(x)
        ? `<div class="rg off"><span class="tg g">Handled</span><span><b class="mono">${x.num}</b> <small>${x.title}, ${x.where}</small></span><button class="cbtn" data-a>Play again</button></div>`
        : `<div class="rg"><span class="tg">Ringing</span><span><b class="mono">${x.num}</b> <small class="mono"><span data-ring="${x.wait}">${ms(x.wait)}</span> of 03:00</small></span><button class="cbtn" data-a>Answer</button></div>`).join('')}</div>
      <div class="box"><h4>${ic('clock')}How it works</h4><p>Listen to the caller, ask each question and record what they tell you. The answers decide how urgent it is. Then choose your crews and follow them on the map.</p></div>`, focus && '[data-a]');
    on('[data-a]', (i) => { c = CALLS[i]; done.delete(c); step = 0; need = oops = false; t0 = Date.now(); log = []; picked = new Set(); note('999 call answered'); call(); });
  }
  function call() {
    const said = c.ask.slice(0, step + (need ? 1 : 0)), all = step === c.ask.length;
    const tr = `<div class="me">999, which service do you need?</div><div>${c.open}</div>` + said.map(([q, a], i) => { const n = i === said.length - 1 && !oops ? ' new' : ''; return `<div class="me${n}">${q}</div><div class="${n}">${a}</div>`; }).join('');
    const qs = c.ask.map(([q, , r], i) => i < step ? `<div class="q done">${ic('check')}${q}${r === undefined ? '' : ` <b>${r ? 'Yes' : 'No'}</b>`}</div>`
      : i > step ? `<div class="q lk">${ic('lock')}${q}</div>`
      : need ? `<div class="q">${q}</div><div class="yn"><button class="y">Yes</button><button class="n">No</button></div>${oops ? '<p class="oops">Listen again. That is not what the caller said.</p>' : ''}`
      : `<button class="q" data-q>${ic('phone')}${q}</button>`).join('');
    frame(0, `<div class="chead"><h3>${c.svc === 'Ambulance' ? 'Emergency Call Assessment System: 999' : c.svc + ' call taking: 999'}</h3><div class="chips"><span class="tg g">Active</span><span class="pl">${ic('clock')}<span class="mono" data-timer>${ms((Date.now() - t0) / 1000)}</span></span><span class="pl hm mono">${c.num}</span></div></div>
      <div class="two" style="--sv:${{ Fire: '#c81e1e', Police: '#2459d6' }[c.svc] || '#16843d'}"><div class="box"><h4>${ic('phone')}Caller transcript</h4><div class="tr" tabindex="0">${tr}</div></div>
      <div class="box"><h4>${ic('triangle-alert')}Questions</h4>${all ? `<div class="dis" style="--k:${c.k}"><small>${c.svc === 'Ambulance' ? 'Ambulance category' : c.svc + ' response'}</small><b>${c.grade}</b>${c.why}<i></i></div><div class="adv"><small>Advise the caller</small><p>${c.advice}</p></div><button class="cbtn wide" data-e>End call and create incident</button>` : qs}</div></div>`, oops ? '.y' : '[data-q],.y,[data-e]');
    const box = $('.tr'); box.scrollTop = box.scrollHeight;
    const next = () => { need = oops = false; step++; if (step === c.ask.length) note(`Call assessed as ${c.grade}`); call(); };
    on('[data-q]', () => { if (c.ask[step][2] === undefined) { step++; if (step === c.ask.length) note(`Call assessed as ${c.grade}`); call(); } else { need = true; call(); } });
    const rec = (v) => (v === c.ask[step][2] ? next() : (oops = true, call()));
    on('.y', () => rec(true)); on('.n', () => rec(false));
    on('[data-e]', () => { note(`Incident ${id()} created`); if (c.also) note('Linked ambulance incident created'); t0 = Date.now(); send(); });
  }
  const head = () => `<div class="box ih" style="--k:${c.k}"><span><small>Incident number</small><b class="mono">${id()}</b></span><span><small>Call type</small><b>${c.title}</b></span><span><small>Address</small><b>${c.where}</b></span><span><small>Grade</small><b>${c.grade}</b></span><span class="tm" data-timer>${ms((Date.now() - t0) / 1000)}</span></div>`;
  function send(focus) {
    const n = picked.size;
    frame(1, `${head()}<div class="chips">${c.flags.map((f) => `<span class="pl">${ic(/^Linked/.test(f) ? 'link' : 'triangle-alert')}${f}</span>`).join('')}</div>
      <div class="tabs3" style="--k:${c.k}" aria-hidden="true"><span>Incident Details</span><span class="on">Dispatch</span><span>Incident Management</span></div>
      <div class="two"><div class="box"><h4>${ic('truck')}Eligible resources</h4>${c.cars.map(([cs, ty, nm, st, eta], i) => `<button class="veh" data-v="${cs}" aria-pressed="${picked.has(cs)}" ${eta ? '' : 'disabled'}><span>${ic(picked.has(cs) ? 'check' : eta ? 'truck' : 'lock')}</span><div><b>${cs} (${ty})${i ? '' : '<small>Recommended</small>'}</b><br><small>${nm}</small></div><em><span class="tg${eta ? ' g' : ''}">${st}</span>${eta ? `<br><span class="mono">${ms(eta)}</span>` : ''}</em></button>`).join('')}
      <button class="cbtn wide" data-s ${n ? '' : 'disabled'}>${n ? `Allocate ${n} vehicle${n > 1 ? 's' : ''}` : 'Choose who to send'}</button></div>
      <div class="box"><h4>${ic('users')}Required resources</h4>${c.need.map((x) => `<div class="q">${ic(/^Linked/.test(x) ? 'link' : 'truck')}${x}</div>`).join('')}<h4 style="margin:22px 0 6px;font:700 14px system-ui">Incident timeline</h4>${logs()}</div></div>`, focus);
    on('[data-v]:not([disabled])', (i, b) => { const v = b.dataset.v; picked.has(v) ? picked.delete(v) : picked.add(v); send(`[data-v="${v}"]`); });
    on('[data-s]', drive);
    if (!focus && innerWidth < 900) el.scrollIntoView({ block: 'start' });
  }
  function drive() {
    const mine = Date.now(); run = mine; const start = t0, pos = {};
    const fleet = c.cars.filter((v) => picked.has(v[0])).map((v) => [...v, c.base(v[0])]); if (c.also) fleet.push(c.also);
    fleet.sort((a, b) => a[4] - b[4]); fleet.forEach((v) => note(`${v[0]} (${v[1]}) allocated and mobile`));
    const inc = GEO.inc[c.at], X = (x) => (x / GEO.w) * 100 + '%', Y = (y) => (y / GEO.h) * 100 + '%';
    const st = (k, col, g) => `<span class="mk st" style="left:${X(GEO.base[k][0])};top:${Y(GEO.base[k][1])};background:${col}">${g}</span>`;
    const used = [...new Set(fleet.map((v) => v[5]))];
    frame(3, `<div class="maps"><div class="cmap"><img src="img/streets.webp" alt="Drawn street map for the demo" width="1800" height="1120"><svg class="rt" viewBox="0 0 ${GEO.w} ${GEO.h}" preserveAspectRatio="none">${used.map((b) => `<polyline points="${GEO.route[c.at][b].join(' ')}" fill="none" stroke="#16a34a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>`).join('')}${fleet.map((v, i) => `<line data-l="${i}" stroke="#8fa0b8" stroke-width="3" stroke-dasharray="7 9" x1="${GEO.base[v[5]][0]}" y1="${GEO.base[v[5]][1]}" x2="${inc[0]}" y2="${inc[1]}"/>`).join('')}</svg>
      ${st('amb', '#16a34a', ic('ambulance'))}${used.includes('amb2') ? st('amb2', c.at === 'pol' ? '#2459d6' : '#16a34a', ic(c.at === 'pol' ? 'shield' : 'ambulance')) : ''}${st('fire', '#dc2626', ic('flame'))}${st('pol', '#2459d6', ic('shield'))}${st('hosp', '#dc2626', 'H')}
      <span class="mk dot" style="left:${X(inc[0])};top:${Y(inc[1])};background:${c.k}"></span><span class="mk in" style="left:${X(inc[0])};top:${Y(inc[1])};background:${c.k}">${c.grade}: ${c.where.split(',')[0]}</span>
      ${fleet.map((v, i) => `<span class="mk" data-m="${i}" style="background:${v[5] === 'amb' && c.also ? VIO : c.k}">${v[0]} (${v[1]})</span>`).join('')}</div>
      <div><div class="box"><h4>${ic('truck')}Resources</h4>${fleet.map((v, i) => `<div class="rs" data-r="${i}" style="--k:${v[5] === 'amb' && c.also ? VIO : c.k}"><span>${v[0]} (${v[1]})<small>${v[2]}</small></span><span data-e="${i}" class="mono">${ms(v[4])}</span></div>`).join('')}<div data-fin></div></div></div></div>`);
    el.scrollIntoView({ block: innerWidth < 900 ? 'start' : 'nearest' });
    const path = (b) => { const p = GEO.route[c.at][b], cum = [0]; for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { p, cum, len: cum[cum.length - 1] }; };
    const P = fleet.map((v) => path(v[5])), M = fleet.map((_, i) => $(`[data-m="${i}"]`)), Ls = fleet.map((_, i) => $(`[data-l="${i}"]`)), Es = fleet.map((_, i) => $(`[data-e="${i}"]`)), here = new Set();
    const last = fleet[fleet.length - 1][4], SPAN = calm ? 1 : 9500, call0 = c; let began = 0, shown = false;
    const go = (ts) => {
      if (run !== mine) return; if (!began) began = ts;
      const sim = Math.min(last, ((ts - began) / SPAN) * last);
      fleet.forEach((v, i) => {
        const f = Math.min(1, sim / v[4]), { p, cum, len } = P[i], d = f * len; let k = 1; while (k < cum.length - 1 && cum[k] < d) k++;
        const s = (d - cum[k - 1]) / ((cum[k] - cum[k - 1]) || 1), x = p[k - 1][0] + (p[k][0] - p[k - 1][0]) * s, y = p[k - 1][1] + (p[k][1] - p[k - 1][1]) * s;
        const at = f === 1, off = at ? 26 + [...here].indexOf(i) * 27 : 0; if (at && !here.has(i)) { here.add(i); note(`${v[0]} (${v[1]}) at scene`); }
        M[i].style.left = X(x); M[i].style.top = `calc(${Y(y)} + ${at ? 26 + [...here].indexOf(i) * 27 : off}px)`;
        Ls[i].setAttribute('x1', x); Ls[i].setAttribute('y1', y); Ls[i].style.display = at ? 'none' : ''; Es[i].textContent = at ? 'At Scene' : ms(v[4] - sim);
      });
      if (sim < last) requestAnimationFrame(go);
      else if (!shown) { shown = true; finish(call0, fleet[0][4], picked.size >= c.full && (!c.must || picked.has(c.must))); }
    };
    requestAnimationFrame(go);
  }
  function finish(x, firstEta, full) {
    done.add(x); const met = x.target && firstEta <= x.target;
    $('[data-fin]').innerHTML = `<div class="fin"><h3>First crew there in ${ms(firstEta)}</h3>${met ? `<p><b>Target met.</b> You had ${x.target / 60} minutes.</p>` : ''}<p style="margin-top:8px">${full ? x.good : x.part}</p><button class="cbtn wide" data-n>${done.size === CALLS.length ? 'Back to the queue' : 'Take another call'}</button></div>`;
    on('[data-n]', () => { queue(true); if (innerWidth < 900) el.scrollIntoView({ block: 'start' }); });
  }
  queue();
}
