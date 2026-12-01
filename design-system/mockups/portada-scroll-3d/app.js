// Mockup behaviour. The text reads without this script and without the 3D scene.
// URL states: ?momento=0..3  ?modo=sdd  ?parte=1  ?theme=dark  ?menu=1  ?quieto=1
(function () {
  const query = new URLSearchParams(location.search);
  const root = document.documentElement;
  const all = (s) => Array.from(document.querySelectorAll(s));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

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

  const hero = document.querySelector(".hero");
  if (!hero) return;

  // The current section is the last one whose top passed the upper third.
  const sections = ["proyectos", "experiencia", "habilidades", "contacto"];
  const spy = () => {
    const line = innerHeight / 3;
    let current = "metodo";
    sections.forEach((id) => { if (document.getElementById(id).getBoundingClientRect().top < line) current = id; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = "contacto";
    if (current === "metodo" && scrollY < innerHeight * 0.4) current = "";
    all(".nav > a").forEach((a) => a.setAttribute("aria-current", String(a.hash === "#" + current)));
  };
  addEventListener("scroll", spy, { passive: true });
  spy();

  /* ---------- Pieces of each step, and ODD or SDD ---------- */
  const state = { mode: "odd", parts: [-1, -1, -1] };
  const cards = all(".card");
  const listOf = (layer) => cards[layer].querySelector(layer === 2 ? `[data-mode-list="${state.mode}"]` : ".parts");
  const config = () => ({ counts: [0, 1, 2].map((i) => listOf(i).children.length), parts: state.parts.slice() });
  let scene = null;

  function render() {
    all("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === state.mode)));
    all("[data-mode-text]").forEach((p) => { p.hidden = p.dataset.modeText !== state.mode; });
    all("[data-mode-list]").forEach((l) => { l.hidden = l.dataset.modeList !== state.mode; });
    cards.forEach((card, layer) => {
      card.querySelector(".note")?.remove();
      card.querySelectorAll(".parts button").forEach((b) => b.setAttribute("aria-pressed", "false"));
      const chosen = listOf(layer).querySelectorAll("button")[state.parts[layer]];
      if (!chosen) return;
      chosen.setAttribute("aria-pressed", "true");
      // In the live screen the note opens under the list; the static page shows them all.
      const note = document.createElement("p");
      note.className = "note";
      note.setAttribute("role", "status");
      note.textContent = chosen.dataset.note;
      listOf(layer).after(note);
    });
  }
  function choose(layer, part) {
    state.parts[layer] = state.parts[layer] === part ? -1 : part;
    render();
    scene?.configure(config());
    cards[layer].querySelector(".note")?.scrollIntoView({ block: "nearest" });
  }
  cards.forEach((card, layer) => {
    card.querySelectorAll(".parts").forEach((list) => list.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => choose(layer, i))));
  });
  all("[data-mode]").forEach((b) => b.addEventListener("click", () => {
    state.mode = b.dataset.mode;
    state.parts[2] = -1;
    render();
    scene?.configure(config());
  }));

  const wide = matchMedia("(min-width: 62rem) and (min-height: 60rem)");
  const foldWho = () => all(".who-fold").forEach((d) => { d.open = !hero.classList.contains("live") || wide.matches; });
  wide.addEventListener("change", foldWho);

  if (query.get("modo") === "sdd") state.mode = "sdd";
  render();

  /* ---------- One pictogram per step, drawn with the portrait's square dots ---------- */
  const icons = [
    ["11111111111", "1.........1", "1.1.......1", "1..1......1", "1...1.....1", "1..1......1", "1.1..1111.1", "1.........1", "11111111111"],
    ["1111111..", "1.....11.", "1.....111", "1.111...1", "1.......1", "1.11111.1", "1.......1", "1.11111.1", "1.......1", "1.111...1", "111111111"],
    ["..........1", ".........11", "........11.", ".......11..", "1.....11...", "11...11....", ".11.11.....", "..111......", "...1......."],
  ];
  all(".rail .node:not(.face)").forEach((node, i) => {
    const rows = icons[i], side = Math.max(rows.length, rows[0].length);
    const dx = (side - rows[0].length) / 2, dy = (side - rows.length) / 2;
    const dots = rows.flatMap((row, y) => [...row].map((c, x) => (c === "1" ? `<rect x="${x + dx}" y="${y + dy}" width="0.82" height="0.82"/>` : ""))).join("");
    node.innerHTML = `<svg viewBox="0 0 ${side} ${side}" focusable="false">${dots}</svg>`;
  });

  /* ---------- Scroll drives the screen ---------- */
  const stage = hero.querySelector(".stage");
  const track = hero.querySelector(".track");
  const intro = hero.querySelector(".intro");
  const route = hero.querySelector(".route");
  const fill = hero.querySelector(".line span");
  const stops = all(".rail button");
  let shown = 0, frame = 0, current = -1;

  // Each step gets one stretch of scroll; it rests at both ends of the stretch.
  const stretch = () => (track.offsetHeight - stage.offsetHeight) / 3.15;
  function target() {
    const u = clamp(scrollY / Math.max(1, stretch()), 0, 3);
    const from = Math.min(2, Math.floor(u));
    const t = clamp((u - from - 0.1) / 0.8, 0, 1);
    return from + t;
  }

  function paint(position) {
    scene?.setPosition(position);
    const leaving = clamp(position / 0.45, 0, 1);
    intro.style.opacity = String(1 - leaving);
    intro.style.transform = `translateY(${-24 * leaving}px)`;
    intro.inert = leaving > 0.9;
    // The route appears with the first scroll and then fills step by step.
    const entering = clamp(position / 0.35, 0, 1);
    route.style.opacity = String(entering);
    route.style.transform = `translateY(${(1 - entering) * 100}%)`;
    route.inert = entering < 0.5;
    const upTo = (value) => `inset(0 ${100 - clamp(value, 0, 1) * 100}% 0 0)`;
    fill.style.clipPath = upTo(position / 3);
    fill.parentElement.style.clipPath = upTo((position + 0.35) / 3);
    const stop = Math.round(position);
    stops.forEach((b, i) => {
      b.parentElement.classList.toggle("waiting", i > 0 && position < i - 0.65);
      b.classList.toggle("reached", position >= i - 0.05);
      if (i === stop) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    cards.forEach((card, i) => {
      const near = clamp(1 - (Math.abs(position - (i + 1)) - 0.12) / 0.33, 0, 1);
      card.style.opacity = String(near);
      card.style.transform = `translateY(${(1 - near) * 16}px)`;
      card.inert = near < 0.5;
    });
    const showing = cards.findIndex((c) => !c.inert);
    hero.querySelector(".proof").style.opacity = String(showing === 2 ? 1 : 0);
    hero.querySelector(".proof").inert = showing !== 2;
    current = stop;
  }

  // The drawing eases towards the scroll position, so wheel notches do not jump.
  function follow() {
    frame = 0;
    const goal = target();
    shown += (goal - shown) * 0.2;
    if (Math.abs(goal - shown) < 0.002) shown = goal;
    paint(shown);
    if (shown !== goal) wake();
  }
  const wake = () => { if (!frame && hero.classList.contains("live")) frame = requestAnimationFrame(follow); };

  const goTo = (stop, smooth = true) => {
    if (!hero.classList.contains("live")) {
      (stop ? cards[stop - 1] : hero).scrollIntoView({ behavior: smooth && !still ? "smooth" : "auto" });
      return;
    }
    scrollTo({ top: stop * stretch(), behavior: smooth ? "smooth" : "auto" });
  };

  function toStatic() {
    scene?.dispose();
    scene = null;
    hero.classList.remove("live");
    [intro, route, ...cards, hero.querySelector(".proof")].forEach((el) => { el.inert = false; el.style.opacity = ""; el.style.transform = ""; });
    foldWho();
  }

  if (!still && window.Scene3D) {
    hero.classList.add("live");
    scene = Scene3D.mount({
      stage,
      holder: hero.querySelector(".scene"),
      callouts: hero.querySelector(".callouts"),
      areas: () => ({
        portrait: hero.querySelector(".area-portrait").getBoundingClientRect(),
        layers: hero.querySelector(".area-layers").getBoundingClientRect(),
      }),
      names: ["1 Entorno", "2 Proyecto", "3 Entrega"],
      onPortrait: () => goTo(1),
      onLayer: (layer) => goTo(layer + 1),
      onPart: choose,
      onLost: toStatic,
    });
    if (!scene) toStatic();
  }
  foldWho();

  if (scene) {
    scene.configure(config());
    const part = Number(query.get("parte"));
    all("[data-stop]").forEach((b) => b.addEventListener("click", () => goTo(Number(b.dataset.stop))));
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", () => { scene?.resize(); wake(); });
    document.fonts.ready.then(() => {
      scene.resize();
      const wanted = Number(query.get("momento"));
      if (query.has("momento")) goTo(clamp(wanted, 0, 3), false);
      else if (location.hash === "#metodo") goTo(1, false);
      shown = target();
      paint(shown);
      if (part && wanted) choose(wanted - 1, part - 1);
    });
  } else {
    all("[data-stop]").forEach((b) => b.addEventListener("click", () => goTo(Number(b.dataset.stop))));
  }
  all('a[href="#metodo"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); goTo(1); }));
})();
