// Home page behaviour: the scroll-driven first screen and the folded texts.
// The 3D library is loaded on demand; the text reads without it.

// One pictogram per step, drawn with the portrait's square dots.
const ICONS = [
  ["11111111111", "1.........1", "1.1.......1", "1..1......1", "1...1.....1", "1..1......1", "1.1..1111.1", "1.........1", "11111111111"],
  ["1111111..", "1.....11.", "1.....111", "1.111...1", "1.......1", "1.11111.1", "1.......1", "1.11111.1", "1.......1", "1.111...1", "111111111"],
  ["..........1", ".........11", "........11.", ".......11..", "1.....11...", "11...11....", ".11.11.....", "..111......", "...1......."],
];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/**
 * @param {HTMLElement} page the .home element
 * @returns {() => void} cleanup, for view transitions
 */
export function mountHome(page) {
  const listeners = new AbortController();
  const { signal } = listeners;
  const all = (selector) => Array.from(page.querySelectorAll(selector));
  const root = document.documentElement;
  const hero = page.querySelector(".hero");
  const live = () => root.hasAttribute("data-live");
  const behavior = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  let disposed = false;
  let scene = null;
  let frame = 0;

  /* ---------- Long texts start folded on narrow screens ---------- */
  const roomy = window.matchMedia("(min-width: 62rem)");
  const fold = () => all("[data-fold]").forEach((d) => { d.open = roomy.matches; });
  roomy.addEventListener("change", fold, { signal });
  fold();
  const record = page.querySelector("#este-portfolio details");
  all('a[href="#este-portfolio"]').forEach((a) => a.addEventListener("click", () => { record.open = true; }, { signal }));

  /* ---------- Pieces of each step, and ODD or SDD ---------- */
  const state = { mode: "odd", parts: [-1, -1, -1] };
  const cards = all(".card");
  const listOf = (layer) => cards[layer].querySelector(layer === 2 ? `[data-mode-list="${state.mode}"]` : ".parts");
  const config = () => ({ counts: [0, 1, 2].map((i) => listOf(i).children.length), parts: state.parts.slice() });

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
      if (!live()) return;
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
    card.querySelectorAll(".parts").forEach((list) => list.querySelectorAll("button").forEach((b, i) => {
      b.addEventListener("click", () => choose(layer, i), { signal });
    }));
  });
  all("[data-mode]").forEach((b) => b.addEventListener("click", () => {
    state.mode = b.dataset.mode;
    state.parts[2] = -1;
    render();
    scene?.configure(config());
  }, { signal }));

  // "Who does what" stays open on the static page and on tall screens.
  const tall = window.matchMedia("(min-width: 62rem) and (min-height: 60rem)");
  const foldWho = () => all(".who-fold").forEach((d) => { d.open = !live() || tall.matches; });
  tall.addEventListener("change", foldWho, { signal });
  render();

  all(".rail [data-icon]").forEach((node) => {
    const rows = ICONS[Number(node.dataset.icon)];
    const side = Math.max(rows.length, rows[0].length);
    const dx = (side - rows[0].length) / 2, dy = (side - rows.length) / 2;
    const dots = rows.flatMap((row, y) => [...row].map((c, x) => (c === "1" ? `<rect x="${x + dx}" y="${y + dy}" width="0.82" height="0.82"/>` : ""))).join("");
    node.innerHTML = `<svg viewBox="0 0 ${side} ${side}" focusable="false">${dots}</svg>`;
  });

  /* ---------- Scroll drives the first screen ---------- */
  const stage = hero.querySelector(".stage");
  const track = hero.querySelector(".track");
  const intro = hero.querySelector(".intro");
  const route = hero.querySelector(".route");
  const fill = hero.querySelector(".line span");
  const proof = hero.querySelector(".proof");
  const stops = all(".rail button");
  let shown = 0;

  // Each step gets one stretch of scroll and rests at both ends of it.
  const stretch = () => (track.offsetHeight - stage.offsetHeight) / 3.15;
  function target() {
    const u = clamp(window.scrollY / Math.max(1, stretch()), 0, 3);
    const from = Math.min(2, Math.floor(u));
    return from + clamp((u - from - 0.1) / 0.8, 0, 1);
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
    const last = cards[2].inert === false;
    proof.style.opacity = last ? "1" : "0";
    proof.inert = !last;
  }

  // The drawing eases towards the scroll position, so wheel notches do not jump.
  function follow() {
    frame = 0;
    if (!live()) return;
    const goal = target();
    shown += (goal - shown) * 0.2;
    if (Math.abs(goal - shown) < 0.002) shown = goal;
    paint(shown);
    if (shown !== goal) wake();
  }
  function wake() { if (!frame && !disposed) frame = requestAnimationFrame(follow); }

  const goTo = (stop, smooth = true) => {
    const how = smooth ? behavior() : "auto";
    if (live()) window.scrollTo({ top: stop * stretch(), behavior: how });
    else (stop ? cards[stop - 1] : hero).scrollIntoView({ behavior: how });
  };

  // Without WebGL, or if the context is lost, the page becomes the static one.
  function toStatic() {
    scene?.dispose();
    scene = null;
    root.removeAttribute("data-live");
    [intro, route, proof, ...cards].forEach((el) => { el.inert = false; el.style.opacity = ""; el.style.transform = ""; });
    foldWho();
    render();
  }

  all("[data-stop]").forEach((b) => b.addEventListener("click", () => goTo(Number(b.dataset.stop)), { signal }));
  // "Método", here and in the header, opens the first step.
  document.querySelectorAll('a[href="#metodo"]').forEach((a) => a.addEventListener("click", (event) => {
    event.preventDefault();
    history.replaceState(history.state, "", "#metodo");
    goTo(1);
  }, { signal }));
  foldWho();

  if (live()) {
    window.addEventListener("scroll", wake, { passive: true, signal });
    window.addEventListener("resize", () => { scene?.resize(); wake(); }, { signal });
    shown = target();
    paint(shown);
    import("./retrato/scene.js").then(({ mountScene }) => {
      if (disposed) return;
      scene = mountScene({
        stage,
        holder: hero.querySelector(".scene"),
        callouts: hero.querySelector(".callouts"),
        areas: () => ({
          portrait: hero.querySelector(".area-portrait").getBoundingClientRect(),
          layers: hero.querySelector(".area-layers").getBoundingClientRect(),
        }),
        names: JSON.parse(hero.dataset.names),
        onPortrait: () => goTo(1),
        onLayer: (layer) => goTo(layer + 1),
        onPart: choose,
        onLost: toStatic,
      });
      if (!scene) { toStatic(); return; }
      hero.classList.add("has-scene");
      scene.configure(config());
      scene.setPosition(shown);
    }).catch((error) => {
      console.warn("3D unavailable:", error);
      if (!disposed) toStatic();
    });
  }

  // Arriving with a section in the address: place it once the layout is final.
  const anchor = decodeURIComponent(window.location.hash.slice(1));
  if (anchor) {
    document.fonts.ready.then(() => {
      if (disposed) return;
      if (anchor === "metodo") goTo(1, false);
      else document.getElementById(anchor)?.scrollIntoView();
      if (anchor === "este-portfolio") record.open = true;
      shown = target();
      if (live()) paint(shown);
    });
  }

  return () => {
    disposed = true;
    listeners.abort();
    cancelAnimationFrame(frame);
    scene?.dispose();
    scene = null;
  };
}
