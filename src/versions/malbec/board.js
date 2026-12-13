// The whiteboard camera: it rests on each post-it, travels along the painted
// line to the next one and ends on the whole board. Without it (reduced motion,
// no script) the post-its are a plain list.

const clamp = (x) => Math.min(1, Math.max(0, x));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * @param {HTMLElement} page the .mb element
 * @returns {() => void} cleanup, for view transitions
 */
export function mountBoard(page) {
  const listeners = new AbortController();
  const { signal } = listeners;
  const board = page.querySelector(".mb-board");
  const stage = board.querySelector(".mb-stage");
  const world = board.querySelector(".mb-world");
  const svg = board.querySelector(".mb-paths");
  const caption = board.querySelector(".mb-caption");
  const route = board.querySelector(".mb-route");
  const notes = [...world.querySelectorAll(".mb-note")];
  const stops = [...route.querySelectorAll("button[data-go]")].slice(1);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const headerHeight = () => document.querySelector(".site-header")?.offsetHeight ?? 0;
  const scrolled = () => headerHeight() - board.getBoundingClientRect().top;
  let shots = [];
  let paths = [];
  let legs = [];
  let length = 0;
  let frame = 0;
  let width = 0;
  let disposed = false;

  function layout() {
    if (still) return;
    board.classList.add("live");
    width = stage.clientWidth;
    const vw = width;
    const vh = stage.clientHeight;
    const phone = vw < 800;
    // The route sits at the bottom; post-its are framed in the room above it.
    const room = vh - route.offsetHeight;
    let y = 0;
    const boxes = notes.map((note, i) => {
      const x = phone ? (i % 2 ? 90 : 0) : [0, 1150, 520][i];
      const top = phone ? y : i === 0 ? 0 : i === 1 ? 120 : Math.max(notes[0].offsetHeight, notes[1].offsetHeight + 120) + 200;
      y += note.offsetHeight + 190;
      note.style.left = `${x}px`;
      note.style.top = `${top}px`;
      return { x, y: top, w: note.offsetWidth, h: note.offsetHeight };
    });
    // One shot per post-it: fit it, and pan down when it is taller than the room.
    shots = boxes.map((b) => {
      const wide = Math.min(1, (vw - 24) / b.w);
      const s = Math.max(Math.min(wide, (room - 48) / b.h), Math.min(wide, 0.85));
      const over = Math.max(0, b.h - (room - 48) / s);
      return { x: b.x + b.w / 2, y: b.y + b.h / 2 - over / 2, s, over };
    });
    svg.innerHTML = "";
    paths = boxes.slice(1).map((b, i) => {
      const a = boxes[i];
      const side = !phone && Math.abs(b.y - a.y) < 400;
      const [sx, sy] = side ? [a.x + a.w - 20, a.y + a.h * 0.45] : [a.x + a.w / 2, a.y + a.h - 20];
      const [ex, ey] = side ? [b.x + 20, b.y + b.h * 0.4] : [b.x + b.w / 2, b.y + 14];
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", side
        ? `M${sx} ${sy}C${sx + 170} ${sy - 120} ${ex - 170} ${ey + 150} ${ex} ${ey}`
        : `M${sx} ${sy}C${sx - 60} ${sy + 220} ${ex + 90} ${ey - 220} ${ex} ${ey}`);
      path.setAttribute("pathLength", "1");
      svg.append(path);
      return path;
    });
    const minX = Math.min(...boxes.map((b) => b.x));
    const maxX = Math.max(...boxes.map((b) => b.x + b.w));
    const maxY = Math.max(...boxes.map((b) => b.y + b.h));
    const head = caption.offsetHeight + 16;
    const fit = Math.min((vw - 40) / (maxX - minX), (room - head - 24) / maxY);
    const all = { x: (minX + maxX) / 2, y: maxY / 2 - head / 2 / fit, s: fit, over: 0 };
    // Scroll script: rest (and pan) on each post-it, travel, end on the whole board.
    legs = [];
    let at = 0;
    const leg = (kind, i, size) => {
      legs.push({ kind, i, from: at, to: at + size });
      at += size;
    };
    shots.forEach((s, i) => {
      leg("hold", i, vh * 0.7 + s.over * s.s);
      if (i < shots.length - 1) leg("go", i, vh * 0.9);
    });
    leg("out", shots.length - 1, vh);
    leg("all", shots.length - 1, vh * 0.9);
    shots.push(all);
    length = at;
    board.style.height = `${length + vh}px`;
    draw();
  }

  function draw() {
    frame = 0;
    if (still || !legs.length) return;
    const vw = stage.clientWidth;
    const room = stage.clientHeight - route.offsetHeight;
    const d = Math.min(length, Math.max(0, scrolled()));
    const leg = legs.find((l) => d <= l.to) ?? legs[legs.length - 1];
    const t = clamp((d - leg.from) / (leg.to - leg.from));
    const e = ease(t);
    const i = leg.i;
    const a = shots[i];
    const last = shots[shots.length - 1];
    let x, y, s;
    let reached = i;
    if (leg.kind === "hold") {
      s = a.s;
      x = a.x;
      y = a.y + a.over * clamp((t - 0.1) / 0.8);
    } else if (leg.kind === "go") {
      const b = shots[i + 1];
      const path = paths[i];
      const len = path.getTotalLength();
      const point = path.getPointAtLength(e * len);
      const from = path.getPointAtLength(0);
      const to = path.getPointAtLength(len);
      x = point.x + lerp(a.x - from.x, b.x - to.x, e);
      y = point.y + lerp(a.y + a.over - from.y, b.y - to.y, e);
      s = lerp(a.s, b.s, e) * (1 - 0.22 * Math.sin(Math.PI * e));
      if (e > 0.55) reached = i + 1;
    } else {
      const k = leg.kind === "out" ? e : 1;
      x = lerp(a.x, last.x, k);
      y = lerp(a.y + a.over, last.y, k);
      s = lerp(a.s, last.s, k);
    }
    world.style.transform = `translate(${vw / 2 - x * s}px, ${room / 2 - y * s}px) scale(${s})`;
    paths.forEach((path, n) => {
      const done = leg.kind === "go" && n === i ? e : n < reached ? 1 : 0;
      path.style.strokeDashoffset = String(1 - done);
      path.style.opacity = done ? "1" : "0";
    });
    notes.forEach((note, k) => {
      const near = leg.kind === "go" && k === i + 1 ? clamp((e - 0.35) / 0.4) : k <= i ? 1 : 0;
      note.style.opacity = String(near);
      note.style.pointerEvents = near ? "" : "none";
    });
    const whole = leg.kind === "all" || (leg.kind === "out" && e > 0.7);
    world.classList.toggle("whole", whole);
    caption.style.opacity = whole ? "1" : "0";
    stops.forEach((stop, k) => {
      if (k === reached && !whole) stop.setAttribute("aria-current", "step");
      else stop.removeAttribute("aria-current");
    });
  }

  const wake = () => {
    if (!frame && !disposed) frame = requestAnimationFrame(draw);
  };

  function go(target, smooth = true) {
    const behavior = smooth && !still ? "smooth" : "auto";
    if (target === "top") return window.scrollTo({ top: 0, behavior });
    const leg = legs.find((l) => l.kind === "hold" && l.i === Number(target));
    if (leg) window.scrollTo({ top: window.scrollY - scrolled() + leg.from + 2, behavior });
    else notes[Number(target)].scrollIntoView({ behavior });
  }

  page.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => go(b.dataset.go), { signal }));
  notes.forEach((note, i) => {
    note.addEventListener("click", (event) => {
      if (world.classList.contains("whole") && !event.target.closest("a")) go(i);
    }, { signal });
    // Tabbing into a post-it that is not on screen brings the camera to it.
    note.addEventListener("focusin", () => {
      if (!still && note.style.opacity === "0") go(i, false);
    }, { signal });
  });

  /* Long texts in the sections start folded on narrow screens. */
  const roomy = window.matchMedia("(min-width: 62rem)");
  const fold = () => page.querySelectorAll("[data-fold]").forEach((d) => { d.open = roomy.matches; });
  roomy.addEventListener("change", fold, { signal });
  fold();
  page.querySelectorAll('a[href="#este-portfolio"]').forEach((a) => a.addEventListener("click", () => {
    page.querySelector("#este-portfolio details").open = true;
  }, { signal }));

  window.addEventListener("scroll", wake, { passive: true, signal });
  window.addEventListener("resize", () => {
    // Height-only changes (mobile address bar) do not move the post-its.
    if (stage.clientWidth !== width || !width) layout();
    else draw();
  }, { signal });
  layout();
  document.fonts.ready.then(() => {
    if (disposed) return;
    layout();
    const anchor = decodeURIComponent(window.location.hash.slice(1));
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  });

  return () => {
    disposed = true;
    listeners.abort();
    cancelAnimationFrame(frame);
  };
}
