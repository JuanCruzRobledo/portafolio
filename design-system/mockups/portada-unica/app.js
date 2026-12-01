// Mockup behaviour. The text reads without this script.
// URL states: ?capa=0|1|2  ?modo=sdd  ?theme=dark  ?menu=1  ?quieto=1
(function () {
  const query = new URLSearchParams(location.search);
  const root = document.documentElement;
  const all = (s) => Array.from(document.querySelectorAll(s));

  if (query.get("theme") === "dark") root.dataset.theme = "dark";
  all("[data-theme-button]").forEach((b) => b.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  }));

  /* ---------- Header ---------- */
  const nav = document.querySelector(".nav");
  const menu = document.querySelector(".menu-button");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Cerrar" : "Menú";
  };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
  });
  if (query.get("menu") === "1") setMenu(true);

  // Long texts start folded on narrow screens and open on wide ones.
  const roomy = matchMedia("(min-width: 62rem)");
  const fold = () => all("[data-fold]").forEach((d) => { d.open = roomy.matches; });
  roomy.addEventListener("change", fold);
  fold();
  const record = document.querySelector("#este-portfolio details");
  all('a[href="#este-portfolio"]').forEach((a) => a.addEventListener("click", () => { record.open = true; }));

  const hero = document.querySelector(".hero");
  if (!hero) return;

  // The current section is the last one whose top passed the upper third.
  const sections = ["metodo", "proyectos", "experiencia", "habilidades", "contacto"];
  const spy = () => {
    const line = innerHeight / 3;
    let current = null;
    sections.slice(1).forEach((id) => { if (document.getElementById(id).getBoundingClientRect().top < line) current = id; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = "contacto";
    all(".nav > a").forEach((a) => a.setAttribute("aria-current", String(a.hash === "#" + current)));
  };
  addEventListener("scroll", spy, { passive: true });
  spy();

  /* ---------- Layers ---------- */
  const state = { layer: 0, mode: "odd" };
  function render() {
    all("[data-go]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.go) === state.layer)));
    all("[data-view]").forEach((v) => { v.hidden = Number(v.dataset.view) !== state.layer; });
    all("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === state.mode)));
    all("[data-mode-text]").forEach((p) => { p.hidden = p.dataset.modeText !== state.mode; });
    all("[data-parts]").forEach((p) => { p.hidden = p.dataset.parts !== state.mode; });
  }
  all("[data-go]").forEach((b) => b.addEventListener("click", () => {
    state.layer = Number(b.dataset.go);
    render();
    start();
  }));
  all("[data-mode]").forEach((b) => b.addEventListener("click", () => { state.mode = b.dataset.mode; render(); draw(); }));
  // "Método" in the menu always answers: it opens the first layer and replays the thread.
  all('a[href="#metodo"]').forEach((a) => a.addEventListener("click", () => { state.layer = 0; render(); start(); }));

  /* ---------- Canvas: portrait, thread and layers ---------- */
  const canvas = hero.querySelector(".hero-canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx || !window.PORTRAIT) return;
  hero.classList.add("has-canvas");

  const still = query.has("quieto") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = matchMedia("(min-width: 62rem)");
  const css = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  const noise = (i) => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); };
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const bytes = Uint8Array.from(atob(PORTRAIT.cells), (c) => c.charCodeAt(0));
  const pointer = { x: -999, y: -999 };
  let progress = still ? 1 : 0, started = 0, frame = 0, geo = null;

  const box = (el) => {
    const a = el.getBoundingClientRect(), b = hero.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
  };

  function measure() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = hero.clientWidth * dpr;
    canvas.height = hero.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const p = box(hero.querySelector(".portrait-box"));
    const cell = Math.min(p.w / PORTRAIT.cols, p.h / PORTRAIT.rows);
    const portrait = { cell, x: p.x + (p.w - cell * PORTRAIT.cols) / 2, y: p.y + p.h - cell * PORTRAIT.rows };
    const area = box(hero.querySelector(".slab-area"));
    const half = Math.min(area.w / 2 - 4, 150);
    const rise = Math.min(half * 0.34, area.h / 4.2);
    const step = Math.min(rise * 1.25, (area.h - rise * 2 - 10) / 2);
    const cx = area.x + area.w / 2, mid = area.y + area.h / 2;
    // Index 0 is the bottom slab.
    const slabs = [0, 1, 2].map((i) => ({ cx, cy: mid + (1 - i) * step, half, rise }));
    geo = { portrait, slabs, method: box(hero.querySelector(".method")), bridge: box(hero.querySelector(".bridge")) };
  }

  const bezier = (a, b, c, d, t) => {
    const u = 1 - t;
    return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
  };

  // The thread leaves the portrait, passes through the bridge label and reaches the chosen layer.
  function threadPoint(t) {
    const { portrait: p, slabs, bridge } = geo;
    const target = slabs[state.layer];
    const from = wide.matches
      ? { x: p.x + p.cell * PORTRAIT.cols * 0.74, y: p.y + p.cell * PORTRAIT.rows * 0.34 }
      : { x: p.x + p.cell * PORTRAIT.cols * 0.5, y: p.y + p.cell * PORTRAIT.rows * 0.97 };
    const gate = { x: bridge.x + bridge.w / 2, y: bridge.y + bridge.h / 2 };
    const to = { x: target.cx - target.half, y: target.cy };
    if (t < 0.5) {
      const k = t * 2;
      return wide.matches
        ? { x: bezier(from.x, from.x + 60, gate.x - 60, gate.x, k), y: bezier(from.y, from.y, gate.y, gate.y, k) }
        : { x: bezier(from.x, from.x, gate.x, gate.x, k), y: bezier(from.y, from.y + 20, gate.y - 20, gate.y, k) };
    }
    const k = (t - 0.5) * 2;
    if (wide.matches) return { x: bezier(gate.x, gate.x + 90, to.x - 60, to.x, k), y: bezier(gate.y, gate.y, to.y, to.y, k) };
    // On narrow screens it turns to the left margin above the heading, runs down
    // and enters the layer, so it never crosses the text.
    const margin = 7, turn = gate.y + 44, entry = to.y - 28;
    if (k < 0.3) {
      const q = k / 0.3;
      return { x: bezier(bridge.x, margin, margin, margin, q), y: bezier(gate.y, gate.y, gate.y + 8, turn, q) };
    }
    if (k < 0.8) return { x: margin, y: turn + (entry - turn) * ((k - 0.3) / 0.5) };
    const q = (k - 0.8) / 0.2;
    return { x: bezier(margin, margin, margin, to.x, q), y: bezier(entry, to.y - 8, to.y, to.y, q) };
  }

  function drawPortrait(ink, accent) {
    const { cell, x, y } = geo.portrait;
    const dark = root.dataset.theme === "dark";
    bytes.forEach((value, i) => {
      if (!value) return;
      const light = (value - 1) / 254;
      const side = (dark ? 0.05 + Math.pow(light, 1.2) * 0.85 : 0.05 + Math.pow(1 - light, 1.35) * 0.87) * cell;
      let px = x + ((i % PORTRAIT.cols) + 0.5) * cell;
      let py = y + (((i / PORTRAIT.cols) | 0) + 0.5) * cell;
      const dx = px - pointer.x, dy = py - pointer.y, d = Math.hypot(dx, dy);
      let push = 0;
      if (d < 60) { push = 1 - d / 60; px += (dx / (d || 1)) * push * 14; py += (dy / (d || 1)) * push * 14; }
      ctx.fillStyle = push > 0.15 ? accent : ink;
      ctx.fillRect(px - side / 2, py - side / 2, side, side);
    });
  }

  function drawSlab(slab, index, colors, amount) {
    const chosen = index === state.layer;
    const { cx, cy, half, rise } = slab;
    const color = chosen ? colors.accent : colors.ink;
    ctx.globalAlpha = chosen ? 1 : 0.4;
    ctx.fillStyle = color;
    // Dot grid on the top face; the chosen one builds up as the thread arrives.
    const n = 22;
    for (let i = 0; i <= n; i++) {
      for (let j = 0; j <= n; j++) {
        const edge = i === 0 || j === 0 || i === n || j === n;
        if (chosen && noise(i * 31 + j) > amount) continue;
        if (!chosen && !edge && (i % 2 || j % 2)) continue;
        const u = i / n, v = j / n;
        const side = edge ? 2.4 : chosen ? 2 : 1.2;
        ctx.fillRect(cx + (u - v) * half - side / 2, cy + (u + v - 1) * rise - side / 2, side, side);
      }
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = chosen ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(cx - half, cy); ctx.lineTo(cx, cy - rise); ctx.lineTo(cx + half, cy); ctx.lineTo(cx, cy + rise); ctx.closePath();
    ctx.moveTo(cx - half, cy); ctx.lineTo(cx - half, cy + 8); ctx.lineTo(cx, cy + rise + 8); ctx.lineTo(cx + half, cy + 8); ctx.lineTo(cx + half, cy);
    ctx.moveTo(cx, cy + rise); ctx.lineTo(cx, cy + rise + 8);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function draw() {
    if (!geo) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const left = { ink: css("--ink"), accent: css("--accent") };
    const right = { ink: css("--panel-ink"), accent: css("--panel-accent") };
    drawPortrait(left.ink, left.accent);
    const built = Math.max(0, Math.min(1, (progress - 0.55) / 0.45));
    [0, 1, 2].forEach((i) => drawSlab(geo.slabs[i], i, right, built));
    const inMethod = (p) => (wide.matches ? p.x >= geo.method.x : p.y >= geo.method.y);
    const dots = 130;
    for (let i = 0; i < dots; i++) {
      const at = i / (dots - 1);
      if (at > progress * 1.4) break;
      const p = threadPoint(at);
      const spread = (1 - progress) * 26 * (noise(i) - 0.5);
      const side = 2 + noise(i + 7) * 2.5;
      ctx.fillStyle = inMethod(p) ? right.accent : left.accent;
      ctx.fillRect(p.x - side / 2, p.y + spread - side / 2, side, side);
    }
  }

  // Runs only while the thread travels; afterwards the drawing rests.
  function tick(now) {
    frame = 0;
    const duration = parseFloat(css("--dur-morph")) || 900; // declared in ms
    const t = Math.max(0, Math.min(1, (now - started) / duration));
    progress = ease(t);
    draw();
    if (t < 1) frame = requestAnimationFrame(tick);
  }
  function start() {
    cancelAnimationFrame(frame);
    measure();
    if (still) { progress = 1; draw(); return; }
    started = performance.now();
    progress = 0;
    frame = requestAnimationFrame(tick);
  }
  const refresh = () => { measure(); draw(); };

  hero.addEventListener("pointermove", (e) => {
    if (still || e.pointerType === "touch") return;
    const b = hero.getBoundingClientRect();
    pointer.x = e.clientX - b.left; pointer.y = e.clientY - b.top;
    if (!frame) draw();
  });
  hero.addEventListener("pointerleave", () => { pointer.x = pointer.y = -999; draw(); });
  new ResizeObserver(refresh).observe(hero);
  new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  const layer = Number(query.get("capa"));
  if (query.has("capa") && [0, 1, 2].includes(layer)) state.layer = layer;
  if (query.get("modo") === "sdd") state.mode = "sdd";
  render();
  document.fonts.ready.then(start);
})();
