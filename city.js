// The animated city from the DispatchX CAD sign-in screen, ported to plain JavaScript.
const WORLD = 3840, CELL = 120, ARTERIAL = 4;
const CAT = { 1: "#8b5cf6", 2: "#ef4444", 3: "#f97316" };
const KIND = { amb: { label: "AMBULANCE", col: "#4ade80" }, rrv: { label: "RESPONSE CAR", col: "#a3e635" }, pol: { label: "POLICE", col: "#60a5fa" }, fire: { label: "FIRE & RESCUE", col: "#fb7185" } };
const SCENARIOS = [
  { title: "Building fire", cat: 2, kinds: ["fire", "amb"] }, { title: "Cardiac arrest", cat: 1, kinds: ["amb", "rrv"] },
  { title: "Road traffic collision", cat: 2, kinds: ["fire", "pol", "amb"] }, { title: "Break-in", cat: 3, kinds: ["pol"] },
  { title: "Stroke", cat: 2, kinds: ["amb"] }, { title: "Vehicle fire", cat: 2, kinds: ["fire", "pol"] }
];
function rng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = s * 16807 % 2147483647;
    return (s - 1) / 2147483646;
  };
}
const riverX = (y) => 1900 + 420 * Math.sin(y / 520) + 150 * Math.sin(y / 170);
const hhmmss = () => (/* @__PURE__ */ new Date()).toLocaleTimeString("en-GB", { timeZone: "Europe/London", hour12: false });
function makeBases() {
  const r = rng(404), out = [];
  const add = (kind, n) => {
    for (let i = 0; i < n; i++) {
      const x = (6 + Math.floor(r() * 20)) * CELL, y = (6 + Math.floor(r() * 20)) * CELL;
      if (Math.abs(x - riverX(y)) > 90) out.push({ x, y, kind });
    }
  };
  add("amb", 14);
  add("pol", 8);
  add("fire", 8);
  add("hosp", 5);
  return out;
}
function drawGround(bases) {
  const c = document.createElement("canvas");
  c.width = c.height = WORLD;
  const g = c.getContext("2d");
  const r = rng(91);
  g.fillStyle = "#10153a";
  g.fillRect(0, 0, WORLD, WORLD);
  const river = (w, col) => {
    g.strokeStyle = col;
    g.lineWidth = w;
    g.lineJoin = "round";
    g.beginPath();
    for (let y = -20; y <= WORLD + 20; y += 16) {
      const x = riverX(y);
      y === -20 ? g.moveTo(x, y) : g.lineTo(x, y);
    }
    g.stroke();
  };
  river(150, "#102a52");
  river(112, "#173d73");
  river(84, "#1c4a8a");
  g.lineCap = "butt";
  for (let k = 0; k * CELL <= WORLD; k++) {
    const art = k % ARTERIAL === 0, p = k * CELL;
    g.strokeStyle = art ? "#3b468a" : "#283168";
    g.lineWidth = art ? 26 : 13;
    g.beginPath();
    g.moveTo(p, 0);
    g.lineTo(p, WORLD);
    g.moveTo(0, p);
    g.lineTo(WORLD, p);
    g.stroke();
  }
  g.strokeStyle = "rgba(148,163,255,.22)";
  g.lineWidth = 2;
  g.setLineDash([14, 14]);
  for (let k = 0; k * CELL <= WORLD; k += ARTERIAL) {
    const p = k * CELL;
    g.beginPath();
    g.moveTo(p, 0);
    g.lineTo(p, WORLD);
    g.moveTo(0, p);
    g.lineTo(WORLD, p);
    g.stroke();
  }
  g.setLineDash([]);
  const blds = [];
  const mid = WORLD / 2;
  const isBase = /* @__PURE__ */ new Map();
  bases.forEach((b) => isBase.set(`${b.x / CELL},${b.y / CELL}`, b));
  for (let gx = 0; gx < WORLD / CELL; gx++) for (let gy = 0; gy < WORLD / CELL; gy++) {
    const x0 = gx * CELL + (gx % ARTERIAL === 0 ? 16 : 9), y0 = gy * CELL + (gy % ARTERIAL === 0 ? 16 : 9), x1 = (gx + 1) * CELL - ((gx + 1) % ARTERIAL === 0 ? 16 : 9), y1 = (gy + 1) * CELL - ((gy + 1) % ARTERIAL === 0 ? 16 : 9);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    if (Math.abs(cx - riverX(cy)) < 72) continue;
    const roll = r();
    if (roll < 0.1) {
      g.fillStyle = "#0f3226";
      g.fillRect(x0, y0, x1 - x0, y1 - y0);
      for (let i = 0; i < 26; i++) {
        g.fillStyle = r() < 0.5 ? "#14513a" : "#0c2a20";
        g.beginPath();
        g.arc(x0 + 6 + r() * (x1 - x0 - 12), y0 + 6 + r() * (y1 - y0 - 12), 3 + r() * 5, 0, 7);
        g.fill();
      }
      continue;
    }
    g.fillStyle = "#191f47";
    g.fillRect(x0, y0, x1 - x0, y1 - y0);
    const dist = Math.hypot(cx - mid, cy - mid), down = Math.max(0, 1 - dist / 1100);
    const nx = r() < 0.5 ? 2 : 3, ny = r() < 0.6 ? 2 : 1, lw = (x1 - x0) / nx, ld = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const h = 5 + r() * 12 + down * r() * 70 * (r() < 0.3 ? 1.6 : 0.6);
      blds.push({ x: x0 + i * lw + 3, y: y0 + j * ld + 3, w: lw - 6, d: ld - 6, h, col: ["#343d7c", "#3c478c", "#30386e", "#453d86", "#4d4494"][Math.floor(r() * 5)], lit: r() < 0.1 });
    }
  }
  blds.sort((a, b) => a.y - b.y);
  for (const b of blds) {
    g.fillStyle = "rgba(0,0,0,.35)";
    g.fillRect(b.x + 3, b.y + b.d, b.w, 5 + b.h * 0.12);
    g.fillStyle = "#0d1230";
    g.fillRect(b.x, b.y - b.h * 0.15, b.w, b.d + b.h * 0.7);
    if (b.h > 22) {
      g.fillStyle = "rgba(253,230,138,.16)";
      for (let wy = b.y + b.d - 2; wy < b.y + b.d + b.h * 0.5; wy += 6) for (let wx = b.x + 3; wx < b.x + b.w - 3; wx += 6) if ((wx * 7 + wy * 13 | 0) % 5 === 0) g.fillRect(wx, wy, 2.4, 2.4);
    }
    g.fillStyle = b.col;
    g.fillRect(b.x, b.y - b.h * 0.15 - b.h * 0.55, b.w, b.d);
    g.fillStyle = "rgba(167,139,250,.28)";
    g.fillRect(b.x, b.y - b.h * 0.7, b.w, 1.5);
    if (b.lit) {
      g.fillStyle = "rgba(253,230,138,.7)";
      g.fillRect(b.x + b.w * 0.3, b.y - b.h * 0.7 + b.d * 0.3, 3, 3);
    }
  }
  for (const b of bases) {
    const col = b.kind === "amb" ? "#16a34a" : b.kind === "pol" ? "#2563eb" : b.kind === "fire" ? "#dc2626" : "#e11d48";
    const grd = g.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.kind === "hosp" ? 64 : 46);
    grd.addColorStop(0, col + "aa");
    grd.addColorStop(1, col + "00");
    g.fillStyle = grd;
    g.beginPath();
    g.arc(b.x, b.y, 64, 0, 7);
    g.fill();
    g.fillStyle = col;
    g.beginPath();
    g.roundRect(b.x - 17, b.y - 17, 34, 34, 7);
    g.fill();
    g.strokeStyle = "#fff";
    g.lineWidth = 2.5;
    g.stroke();
    g.fillStyle = "#fff";
    if (b.kind === "hosp") {
      g.font = "800 22px system-ui";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("H", b.x, b.y + 1);
    } else {
      g.fillRect(b.x - 3, b.y - 10, 6, 20);
      g.fillRect(b.x - 10, b.y - 3, 20, 6);
    }
  }
  return c;
}
const snap = (v) => Math.round(v / CELL) * CELL;
function route(ax, ay, bx, by, r) {
  const a = [snap(ax), snap(ay)], b = [snap(bx), snap(by)];
  const pts = [a];
  if (r() < 0.5) {
    const mx = a[0] + (b[0] - a[0]) * (0.3 + r() * 0.4);
    const m = snap(mx);
    pts.push([m, a[1]], [m, b[1]]);
  } else {
    const my = snap(a[1] + (b[1] - a[1]) * (0.3 + r() * 0.4));
    pts.push([a[0], my], [b[0], my]);
  }
  pts.push(b);
  const out = [pts[0]];
  for (const p of pts.slice(1)) {
    const l = out[out.length - 1];
    if (l[0] !== p[0] || l[1] !== p[1]) out.push(p);
  }
  return out.length > 1 ? out : [a, [a[0] + CELL, a[1]]];
}
const cumOf = (p) => {
  const c = [0];
  for (let i = 1; i < p.length; i++) c.push(c[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  return c;
};
function at(pts, cum, d) {
  d = Math.max(0, Math.min(cum[cum.length - 1], d));
  let i = 1;
  while (i < cum.length - 1 && cum[i] < d) i++;
  const s = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1), a = pts[i - 1], b = pts[i];
  return { x: a[0] + (b[0] - a[0]) * s, y: a[1] + (b[1] - a[1]) * s, hx: b[0] - a[0], hy: b[1] - a[1] };
}
const SPEED = 190;
export function city(el, still, showFeed) {
    const holder = el.querySelector(".ground"), cv = el.querySelector("canvas"), ctx = cv.getContext("2d");
    let feed = [];
    const setFeed = (f) => { feed = f(feed); showFeed(feed); };
    const bases = makeBases(), ground = drawGround(bases);
    ground.style.cssText = "position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;";
    holder.appendChild(ground);
    const R = rng(Date.now() % 1e5 + 7);
    let W = 800, H = 600, dpr = 1;
    const resize = () => {
      const b = el.getBoundingClientRect();
      W = Math.max(300, b.width);
      H = Math.max(300, b.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      cv.width = W * dpr;
      cv.height = H * dpr;
      cv.style.width = W + "px";
      cv.style.height = H + "px";
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    let runs = [], nextId = 1, lineId = 1, spec = 0, lastSpawn = -1e9;
    const log = (text, tone) => setFeed((f) => [{ id: lineId++, t: hhmmss(), text, tone }, ...f].slice(0, 5));
    const cam = (t) => ({ x: 1920 + 300 * Math.sin(t * 0.045 + 1), y: 1920 + 260 * Math.cos(t * 0.037), yaw: still ? 0 : 10 * Math.sin(t * 0.05), tilt: 58, zoom: 0.82 });
    let M = new DOMMatrix();
    const setCam = (t) => {
      const c = cam(t), d = 1100;
      const P = new DOMMatrix();
      P.m34 = -1 / d;
      M = new DOMMatrix().translateSelf(W > 1000 ? W * 0.72 : W / 2, W > 1000 ? H * 0.5 : H * 0.3).multiplySelf(P).rotateSelf(c.tilt, 0, 0).rotateSelf(0, 0, c.yaw).scaleSelf(c.zoom, c.zoom, 1).translateSelf(-c.x, -c.y);
      ground.style.transform = M.toString();
      return c;
    };
    const proj = (x, y) => {
      const w = M.m14 * x + M.m24 * y + M.m44;
      return { x: (M.m11 * x + M.m21 * y + M.m41) / w, y: (M.m12 * x + M.m22 * y + M.m42) / w, k: Math.max(0.62, Math.min(1.45, 1 / w)) };
    };
    const callsign = (k) => k === "amb" ? `${600 + Math.floor(R() * 300)} (DCA)` : k === "rrv" ? `C${200 + Math.floor(R() * 90)} (SRV)` : k === "pol" ? `P${10 + Math.floor(R() * 40)}` : `F${2 + Math.floor(R() * 12)}`;
    const begin = (now, c, mine) => {
      const sp = mine || SCENARIOS[spec++ % SCENARIOS.length];
      let mx = snap(c.x);
      while (mine && bases.some((b2) => b2.x === mx && Math.abs(b2.y - snap(c.y - 120)) < 200)) mx += CELL;
      const x = mine ? mx : snap(c.x + 60 + (R() - 0.35) * 560), y = mine ? snap(c.y - 120) : snap(c.y + (R() - 0.75) * 480);
      const used = {};
      const units = sp.kinds.map((k, i) => {
        const list = bases.filter((b2) => b2.kind === (k === "rrv" ? "amb" : k)).sort((a, b2) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b2.x - x, b2.y - y));
        if (mine) { const far = list.filter((b2) => Math.hypot(b2.x - x, b2.y - y) > 560); if (far.length) list.splice(0, list.length, ...far); }
        const rank = used[k] || 0;
        used[k] = rank + 1;
        const b = list[rank] || list[0];
        const rt = route(b.x, b.y, x, y, R), cum = cumOf(rt);
        const lastSeg = cum[cum.length - 1] - cum[cum.length - 2], stop = Math.min(lastSeg - 8, 44 + i * 36);
        const dest = k === "amb" ? bases.filter((q) => q.kind === "hosp").sort((p, q) => Math.hypot(p.x - x, p.y - y) - Math.hypot(q.x - x, q.y - y))[0] : b;
        const away = route(x, y, dest.x, dest.y, R);
        return { id: `${nextId}-${i}`, kind: k, cs: mine ? mine.cs[i] : callsign(k), route: rt, cum, len: cum[cum.length - 1] - stop, d: 0, state: "wait", t0: 0, away, awayCum: cumOf(away), awayLen: cumOf(away).pop(), fade: 1 };
      });
      runs.push({ id: nextId++, title: sp.title, cat: sp.cat, x, y, t0: now, step: 0, units, arrived: 0, doneAt: 0, phase: "call", phaseAt: now, mine });
      if (mine) { const q = runs[runs.length - 1]; q.step = 2; q.phase = "inc"; q.t0 = now - 3900; }
      lastSpawn = now;
      log("999 call received", "call");
    };
    const step = (now, dt, c) => {
      if (!runs.some((q) => q.mine) && runs.length < 3 && now - lastSpawn > 7e3) begin(now, c);
      for (const r of runs) {
        const e = (now - r.t0) / 1e3;
        if (r.step === 0 && e > 1.5) {
          r.step = 1;
          log(`Triage complete: ${r.title}`, "triage");
        }
        if (r.step === 1 && e > 3) {
          r.step = 2;
          r.phase = "inc";
          r.phaseAt = now;
          log("Incident created on the stack", "inc");
        }
        r.units.forEach((u, i) => {
          if (u.state === "wait" && r.step >= 2 && e > 3.9 + i * 0.9) {
            u.state = "drive";
            u.t0 = now;
            log(`${u.cs} allocated and mobile`, "alloc");
          }
          if (u.state === "drive") {
            u.d += SPEED * dt;
            if (u.d >= u.len) {
              u.d = u.len;
              u.state = "scene";
              r.arrived++;
              r.phase = "scene";
              r.phaseAt = now;
              log(`${u.cs} on scene`, "scene");
              if (r.mine && r.arrived === 1) r.mine.arrived();
            }
          }
          if (u.state === "leave") {
            u.d += SPEED * 1.15 * dt;
            if (u.d >= u.awayLen) {
              u.fade -= dt * 1.4;
              if (u.fade <= 0) u.state = "gone";
            }
          }
        });
        if (!r.doneAt && r.arrived === r.units.length) r.doneAt = now + 4200;
        if (r.doneAt && now > r.doneAt && r.units.some((u) => u.state === "scene")) {
          r.phase = "clear";
          r.phaseAt = now;
          log("Incident cleared", "clear");
          r.units.forEach((u) => {
            if (u.state === "scene") {
              u.state = "leave";
              u.d = 0;
              log(u.kind === "amb" ? `${u.cs} conveying to hospital` : `${u.cs} available`, "clear");
            }
          });
        }
      }
      runs = runs.filter((r) => r.units.some((u) => u.state !== "gone") || r.phase === "clear" && now - r.phaseAt < 1500);
    };
    const rrect = (x, y, w, h, rad) => {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, rad);
    };
    const poly = (pts) => {
      ctx.beginPath();
      pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    };
    const draw = (now) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      const marks = [];
      for (const r of runs) {
        const colr = r.phase === "call" ? "#94a3b8" : r.phase === "scene" ? "#22c55e" : r.phase === "clear" ? "#64748b" : CAT[r.cat];
        for (const u of r.units) {
          if (u.state === "gone") continue;
          const a = u.state === "leave" ? u.away : u.route, cum = u.state === "leave" ? u.awayCum : u.cum, col = KIND[u.kind].col;
          if (u.state === "wait") continue;
          const done = u.state === "scene" ? u.len : u.d, pts = [];
          const full = a.map((p) => proj(p[0], p[1]));
          ctx.globalAlpha = u.fade;
          poly(full);
          ctx.strokeStyle = col + "30";
          ctx.lineWidth = 4 * full[0].k;
          ctx.stroke();
          const n = 18;
          for (let i = 0; i <= n; i++) {
            const q = at(a, cum, done * i / n);
            pts.push(proj(q.x, q.y));
          }
          poly(pts);
          ctx.strokeStyle = col + "55";
          ctx.lineWidth = 10 * pts[0].k;
          ctx.stroke();
          ctx.strokeStyle = col;
          ctx.lineWidth = 3.2 * pts[0].k;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        if (r.phase !== "clear") for (let k = 0; k < 2; k++) {
          const f = (now / 1800 + k * 0.5) % 1, rad = 12 + f * 90, ring = [];
          for (let i = 0; i <= 28; i++) {
            const q = proj(r.x + Math.cos(i / 28 * 6.2832) * rad, r.y + Math.sin(i / 28 * 6.2832) * rad);
            ring.push(q);
          }
          poly(ring);
          ctx.strokeStyle = colr;
          ctx.globalAlpha = (1 - f) * 0.8;
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
        const ip = proj(r.x, r.y);
        marks.push({ y: ip.y, f: () => {
          const k = ip.k, label = r.phase === "call" ? "INCOMING 999" : r.phase === "scene" ? `ON SCENE \xB7 ${r.title}` : r.phase === "clear" ? "CLEARED" : r.title;
          ctx.save();
          ctx.translate(ip.x, ip.y);
          ctx.globalAlpha = r.phase === "clear" ? Math.max(0.2, 1 - (now - r.phaseAt) / 1500) : 1;
          ctx.fillStyle = colr;
          ctx.beginPath();
          ctx.ellipse(0, 0, 9 * k, 4.5 * k, 0, 0, 7);
          ctx.fill();
          ctx.strokeStyle = colr;
          ctx.lineWidth = 2 * k;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -26 * k);
          ctx.stroke();
          ctx.fillStyle = colr;
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 2 * k;
          ctx.beginPath();
          ctx.arc(0, -30 * k, 7 * k, 0, 7);
          ctx.fill();
          ctx.stroke();
          ctx.font = `800 ${10 * k}px system-ui`;
          ctx.letterSpacing = `${0.4 * k}px`;
          const w = ctx.measureText(label).width + 18 * k;
          rrect(-w / 2, -62 * k, w, 20 * k, 7 * k);
          ctx.fillStyle = "rgba(10,10,31,.88)";
          ctx.fill();
          ctx.strokeStyle = colr;
          ctx.lineWidth = 1.4 * k;
          ctx.stroke();
          ctx.fillStyle = "#fff";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(label, 0, -51.5 * k);
          ctx.letterSpacing = "0px";
          ctx.restore();
        } });
        for (const [idx, u] of r.units.entries()) {
          if (u.state === "wait" || u.state === "gone") continue;
          const a = u.state === "leave" ? u.away : u.route, cum = u.state === "leave" ? u.awayCum : u.cum, q = at(a, cum, u.d), hl = Math.hypot(q.hx, q.hy) || 1, fx = q.hx / hl, fy = q.hy / hl, sx = -fy, sy = fx;
          const pp = proj(q.x, q.y), col = KIND[u.kind].col, L = u.kind === "fire" ? 20 : 15, Wd = 7;
          marks.push({ y: pp.y + 1, f: () => {
            ctx.save();
            ctx.globalAlpha = u.fade;
            const body = [[-L, -Wd], [L, -Wd], [L, Wd], [-L, Wd]].map(([a1, b1]) => proj(q.x + fx * a1 + sx * b1, q.y + fy * a1 + sy * b1));
            poly(body);
            ctx.closePath();
            ctx.fillStyle = "#f1f5f9";
            ctx.fill();
            ctx.strokeStyle = col;
            ctx.lineWidth = 2 * pp.k;
            ctx.stroke();
            const flash = Math.floor(now / 220) % 2;
            for (const sgn of [-1, 1]) {
              const lp = proj(q.x + fx * (L * 0.5) + sx * sgn * 4, q.y + fy * (L * 0.5) + sy * sgn * 4);
              const on = sgn > 0 === !!flash;
              const g = ctx.createRadialGradient(lp.x, lp.y, 0, lp.x, lp.y, 14 * pp.k);
              g.addColorStop(0, on ? "rgba(96,165,250,.95)" : "rgba(96,165,250,.15)");
              g.addColorStop(1, "rgba(96,165,250,0)");
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(lp.x, lp.y, 14 * pp.k, 0, 7);
              ctx.fill();
            }
            const k = pp.k, bw = 92 * k, bh = 26 * k, top = -(52 * k);
            ctx.translate(pp.x, pp.y);
            const tx = u.state === "scene" ? (idx % 2 ? 1 : -1) * 84 * k : 0;
            const ty = u.state === "scene" ? 30 * k : 0;
            ctx.translate(tx, ty);
            const gr = ctx.createLinearGradient(0, top + bh, 0, 0);
            gr.addColorStop(0, col);
            gr.addColorStop(1, col + "00");
            ctx.beginPath();
            ctx.moveTo(-9 * k, top + bh);
            ctx.lineTo(9 * k, top + bh);
            ctx.lineTo(-tx, -4 * k - ty);
            ctx.closePath();
            ctx.fillStyle = gr;
            ctx.fill();
            rrect(-bw / 2, top, bw, bh, 5 * k);
            ctx.fillStyle = "rgba(12,14,36,.9)";
            ctx.fill();
            ctx.strokeStyle = "rgba(255,255,255,.85)";
            ctx.lineWidth = 1.3 * k;
            ctx.stroke();
            ctx.fillStyle = col;
            ctx.fillRect(-bw / 2 + 1, top + bh - 3 * k, bw - 2, 2.6 * k);
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillStyle = "#fff";
            ctx.font = `800 ${8.6 * k}px system-ui`;
            ctx.letterSpacing = `${0.6 * k}px`;
            ctx.fillText(KIND[u.kind].label, 0, top + 8.5 * k);
            ctx.fillStyle = "#cbd5e1";
            ctx.font = `700 ${8 * k}px system-ui`;
            ctx.letterSpacing = "0px";
            ctx.fillText(u.cs, 0, top + 18.5 * k);
            ctx.restore();
          } });
        }
      }
      marks.sort((a, b) => a.y - b.y).forEach((m) => m.f());
    };
    let raf = 0, t0 = 0, last = 0;
    if (still) {
      let c = setCam(0), tt = 0;
      begin(0, c);
      for (let i = 0; i < 400; i++) {
        tt += 50;
        step(tt, 0.05, c);
        if (runs[0]?.phase === "scene" && runs[0].arrived === runs[0].units.length) break;
      }
      draw(tt);
      const m = () => {
        c = setCam(0);
        draw(tt);
      };
      ro.disconnect();
      const ro2 = new ResizeObserver(() => {
        resize();
        m();
      });
      ro2.observe(el);
      return { send(t, c, k, cs, arrived) { setTimeout(arrived, 900); } };
    }
    let on = true, last2 = { x: 1920, y: 1920 };
    new IntersectionObserver((e) => { on = e[0].isIntersecting; }).observe(el);
    const frame = (ts) => {
      raf = requestAnimationFrame(frame);
      if (!on) { last = ts; return; }
      if (!t0) {
        t0 = ts;
        last = ts;
      }
      const t = (ts - t0) / 1e3, dt = Math.min(0.1, (ts - last) / 1e3);
      last = ts;
      const c = last2 = setCam(t);
      if (runs.length === 0 && lastSpawn < -1e8) begin(ts, c);
      step(ts, dt, c);
      draw(ts);
    };
    raf = requestAnimationFrame(frame);
    // Clears the ambient jobs and sends the visitor's own crew. "arrived" is called once the first vehicle gets there.
    return { send(title, cat, kinds, cs, arrived) { runs = []; begin(last, last2, { title, cat, kinds, cs, arrived }); } };
}
