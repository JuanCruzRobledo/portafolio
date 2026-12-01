// Mockup behaviour. The text reads without this script.
// URL states: ?paso=1|2|3  ?modo=sdd  ?theme=dark  ?menu=1  ?quieto=1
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

  const still = query.has("quieto") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const headerHeight = () => document.querySelector(".header").offsetHeight;

  // Long texts start folded on narrow screens and open on wide ones.
  const roomy = matchMedia("(min-width: 62rem)");
  const fold = () => all("[data-fold]").forEach((d) => { d.open = roomy.matches; });
  roomy.addEventListener("change", fold);
  fold();
  const record = document.querySelector("#este-portfolio details");
  all('a[href="#este-portfolio"]').forEach((a) => a.addEventListener("click", () => { record.open = true; }));

  if (!document.querySelector(".hero")) return;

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

  const hero = document.querySelector(".hero");

  /* ---------- Steps and their detail ---------- */
  const steps = all(".step");
  const details = all(".detail");
  const slot = hero.querySelector(".details-slot");
  const state = { open: -1, mode: "odd" };
  // Wide screens show the detail under the whole route; narrow ones, under its step.
  function place() {
    details.forEach((d, i) => {
      if (roomy.matches) slot.append(d);
      else steps[i].after(d);
    });
  }
  function render() {
    steps.forEach((s, i) => {
      s.setAttribute("aria-expanded", String(i === state.open));
      s.querySelector(".more").innerHTML = i === state.open ? 'Cerrar <i aria-hidden="true">−</i>' : 'Qué incluye <i aria-hidden="true">+</i>';
    });
    details.forEach((d, i) => { d.hidden = i !== state.open; });
    all("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === state.mode)));
    all("[data-mode-text]").forEach((p) => { p.hidden = p.dataset.modeText !== state.mode; });
    all("[data-parts]").forEach((p) => { p.hidden = p.dataset.parts !== state.mode; });
  }
  function toggle(index) {
    state.open = state.open === index ? -1 : index;
    render();
    if (state.open < 0 || !roomy.matches) return;
    // Bring the detail into view with the route still above it.
    const route = hero.querySelector(".route");
    const top = slot.getBoundingClientRect().top + scrollY - headerHeight() - route.offsetHeight - 32;
    scrollTo({ top, behavior: still ? "auto" : "smooth" });
  }
  steps.forEach((s, i) => s.addEventListener("click", () => toggle(i)));
  all("[data-close]").forEach((b) => b.addEventListener("click", () => {
    const index = state.open;
    state.open = -1;
    render();
    steps[index].focus({ preventScroll: true });
    steps[index].scrollIntoView({ block: "nearest" });
  }));
  all("[data-mode]").forEach((b) => b.addEventListener("click", () => { state.mode = b.dataset.mode; render(); }));

  // One pictogram per step, drawn with the same square dots as the portrait.
  const icons = [
    ["11111111111", "1.........1", "1.1.......1", "1..1......1", "1...1.....1", "1..1......1", "1.1..1111.1", "1.........1", "11111111111"],
    ["1111111..", "1.....11.", "1.....111", "1.111...1", "1.......1", "1.11111.1", "1.......1", "1.11111.1", "1.......1", "1.111...1", "111111111"],
    ["..........1", ".........11", "........11.", ".......11..", "1.....11...", "11...11....", ".11.11.....", "..111......", "...1......."],
  ];
  all(".node").forEach((node, i) => {
    const rows = icons[i], side = Math.max(rows.length, rows[0].length);
    const dx = (side - rows[0].length) / 2, dy = (side - rows.length) / 2;
    const dots = rows.flatMap((row, y) => [...row].map((c, x) => (c === "1" ? `<rect x="${x + dx}" y="${y + dy}" width="0.82" height="0.82"/>` : ""))).join("");
    node.innerHTML = `<svg viewBox="0 0 ${side} ${side}" focusable="false">${dots}</svg>`;
  });

  const wanted = Number(query.get("paso"));
  if ([1, 2, 3].includes(wanted)) state.open = wanted - 1;
  if (query.get("modo") === "sdd") state.mode = "sdd";
  place();
  render();
  roomy.addEventListener("change", place);

  /* ---------- Canvas: portrait and the route that follows the scroll ---------- */
  const stage = hero.querySelector(".stage");
  const canvas = hero.querySelector(".hero-canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx || !window.PORTRAIT) { steps.forEach((s) => s.classList.add("reached")); return; }
  hero.classList.add("has-canvas");

  const tall = matchMedia("(min-width: 62rem) and (min-height: 40rem)");
  const css = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const bytes = Uint8Array.from(atob(PORTRAIT.cells), (c) => c.charCodeAt(0));
  const pointer = { x: -999, y: -999 };
  let geo = null, intro = still ? 1 : 0, started = 0, introFrame = 0, queued = 0;

  // The pinned scene only when the route fits on screen with the portrait.
  function setPinned() { hero.classList.toggle("pinned", tall.matches && !still); }

  const box = (el) => {
    const a = el.getBoundingClientRect(), b = stage.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
  };

  const curve = (a, b, c, d, count = 24) => Array.from({ length: count + 1 }, (_, i) => {
    const t = i / count, u = 1 - t;
    const at = (k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
    return [at(0), at(1)];
  });

  function measure() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = stage.clientWidth * dpr;
    canvas.height = stage.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const p = box(hero.querySelector(".portrait-box"));
    const padTop = parseFloat(getComputedStyle(hero.querySelector(".portrait-box")).paddingTop) || 0;
    const cell = Math.min(p.w / PORTRAIT.cols, (p.h - padTop) / PORTRAIT.rows);
    const portrait = { cell, w: cell * PORTRAIT.cols, h: cell * PORTRAIT.rows };
    portrait.x = p.x + (p.w - portrait.w) / 2;
    portrait.y = p.y + p.h - portrait.h;
    const bridge = box(hero.querySelector(".bridge"));
    const nodes = all(".node").map((n) => { const b = box(n); return { ...b, cx: b.x + b.w / 2, cy: b.y + b.h / 2 }; });
    const across = roomy.matches;

    // Legs of the route; the end of each of the first three is a step.
    const [one, two, three] = nodes;
    const from = [portrait.x + portrait.w * 0.5, portrait.y + portrait.h * 0.8];
    const gate = [one.cx, bridge.y];
    const first = [
      ...curve(from, [(from[0] + gate[0]) / 2, from[1]], [gate[0], from[1]], gate),
      [one.cx, bridge.y + bridge.h],
      [one.cx, one.y],
    ];
    const leg = (a, b) => (across ? [[a.x + a.w, a.cy], [b.x, b.cy]] : [[a.cx, a.y + a.h], [b.cx, b.y]]);
    // The last step repeats on every change, so its leg is a loop back to itself.
    const loop = across
      ? curve([three.x + three.w, three.cy], [three.x + three.w + 70, three.cy], [three.x + three.w + 40, three.y - 30], [three.cx + 6, three.y - 4])
      : curve([three.cx + 12, three.y + three.h], [three.cx + 24, three.y + three.h + 44], [three.cx - 28, three.y + three.h + 44], [three.cx - 16, three.y + three.h + 8]);
    const legs = [first, leg(one, two), leg(two, three), loop];

    // Even spacing along the whole route, remembering where each step is reached.
    const dots = [], marks = [];
    let carry = 0;
    legs.forEach((points, n) => {
      for (let i = 1; i < points.length; i++) {
        // The stretch hidden under the label draws nothing.
        if (n === 0 && i === points.length - 2) continue;
        const [x0, y0] = points[i - 1], [x1, y1] = points[i];
        const length = Math.hypot(x1 - x0, y1 - y0);
        for (; carry < length; carry += 9) dots.push([x0 + ((x1 - x0) * carry) / length, y0 + ((y1 - y0) * carry) / length]);
        carry -= length;
      }
      if (n < 3) marks.push(dots.length);
    });
    geo = { portrait, dots, marks, from };
  }

  // How far the route has been travelled, from the scroll position.
  function reached() {
    const { dots, marks } = geo;
    const total = dots.length;
    if (still) return total;
    const opening = marks[0] * intro;
    if (roomy.matches) {
      const track = hero.querySelector(".track");
      const span = hero.classList.contains("pinned") ? (track.offsetHeight - stage.offsetHeight) * 0.8 : innerHeight * 0.45;
      const s = clamp(scrollY / Math.max(1, span), 0, 1);
      return s > 0 ? Math.max(opening, marks[0] + (total - marks[0]) * s) : opening;
    }
    // Narrow screens: the head of the route follows a reading line down the page.
    const line = innerHeight * 0.72 - stage.getBoundingClientRect().top;
    let n = 0;
    while (n < total && dots[n][1] <= line) n++;
    // The loop turns back upwards, so it closes once its lowest point has been read.
    if (n >= marks[2] && line > dots[marks[2] - 1][1] + 110) n = total;
    return Math.min(n, scrollY > 0 ? total : Math.round(opening));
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

  function draw() {
    if (!geo) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const ink = css("--ink"), accent = css("--accent"), faint = css("--line");
    drawPortrait(ink, accent);
    const head = reached();
    geo.dots.forEach(([x, y], i) => {
      const done = i < head;
      const side = done ? 4.5 : 3;
      ctx.fillStyle = done ? accent : faint;
      ctx.fillRect(x - side / 2, y - side / 2, side, side);
    });
    const mark = (x, y, side) => {
      ctx.fillStyle = css("--paper");
      ctx.fillRect(x - side / 2 - 2, y - side / 2 - 2, side + 4, side + 4);
      ctx.fillStyle = accent;
      ctx.fillRect(x - side / 2, y - side / 2, side, side);
    };
    // Where the route starts, on me, and where it has got to.
    mark(geo.from[0], geo.from[1], 12);
    const front = geo.dots[Math.floor(head) - 1];
    if (front && head < geo.dots.length) mark(front[0], front[1], 8);
    // Arrow head that closes the loop of the last step.
    const [ex, ey] = geo.dots[geo.dots.length - 1], [bx, by] = geo.dots[geo.dots.length - 3];
    const angle = Math.atan2(ey - by, ex - bx);
    ctx.fillStyle = head >= geo.dots.length ? accent : faint;
    ctx.beginPath();
    [[9, 0], [-3, -7], [-3, 7]].forEach(([u, v], i) => {
      const x = ex + u * Math.cos(angle) - v * Math.sin(angle), y = ey + u * Math.sin(angle) + v * Math.cos(angle);
      if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    });
    ctx.fill();
    steps.forEach((s, i) => s.classList.toggle("reached", head >= geo.marks[i] - 1));
  }

  const schedule = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; draw(); }); };
  const refresh = () => { measure(); draw(); };

  // On arrival the thread runs once from the portrait to the first step.
  function arrive() {
    measure();
    if (still) { draw(); return; }
    started = performance.now();
    const duration = parseFloat(css("--dur-morph")) || 900; // declared in ms
    const tick = (now) => {
      const t = clamp((now - started) / duration, 0, 1);
      intro = ease(t);
      draw();
      introFrame = t < 1 ? requestAnimationFrame(tick) : 0;
    };
    introFrame = requestAnimationFrame(tick);
  }

  addEventListener("scroll", schedule, { passive: true });
  stage.addEventListener("pointermove", (e) => {
    if (still || e.pointerType === "touch") return;
    const b = stage.getBoundingClientRect();
    pointer.x = e.clientX - b.left; pointer.y = e.clientY - b.top;
    schedule();
  });
  stage.addEventListener("pointerleave", () => { pointer.x = pointer.y = -999; schedule(); });
  new ResizeObserver(refresh).observe(stage);
  new MutationObserver(schedule).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  tall.addEventListener("change", () => { setPinned(); refresh(); });

  // "Método" in the menu lands where the whole route is travelled.
  const showRoute = (smooth) => {
    const track = hero.querySelector(".track");
    const top = hero.classList.contains("pinned")
      ? (track.offsetHeight - stage.offsetHeight) * 0.82
      : hero.querySelector(".route").getBoundingClientRect().top + scrollY - headerHeight() - 24;
    scrollTo({ top, behavior: smooth && !still ? "smooth" : "auto" });
  };
  all('a[href="#metodo"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); showRoute(true); }));

  setPinned();
  document.fonts.ready.then(() => {
    arrive();
    if (location.hash === "#metodo") showRoute(false);
  });
})();
