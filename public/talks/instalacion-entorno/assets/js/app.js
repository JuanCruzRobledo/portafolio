const slides = Array.from(document.querySelectorAll(".slide"));
const railModules = Array.from(document.querySelectorAll(".rail-module"));
const railTitles = Array.from(document.querySelectorAll(".rail-title"));
const counter = document.getElementById("counter");
const progress = document.getElementById("progress");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const deckApp = document.querySelector(".deck-app");
const modeBadge = document.getElementById("mode-badge");

let current = 0;
let isAnimating = false;

const modeMap = { 0:"normal", 1:"command", 2:"insert", 3:"visual", 4:"terminal" };

function buildDots() {
  const moduleMap = {};
  slides.forEach((s, i) => {
    const m = s.dataset.module;
    if (!moduleMap[m]) moduleMap[m] = [];
    moduleMap[m].push(i);
  });
  Object.entries(moduleMap).forEach(([m, indices]) => {
    const c = document.getElementById(`dots-${m}`);
    if (!c) return;
    indices.forEach(i => {
      const p = document.createElement("button");
      p.className = "rail-pip";
      p.dataset.slide = i;
      p.setAttribute("aria-label", `Slide ${i+1}`);
      p.addEventListener("click", () => render(i));
      c.appendChild(p);
    });
  });
}

function pad(v) { return String(v).padStart(2,"0"); }

function clean(s) { s.classList.remove("is-entering","is-leaving","from-next","from-prev","to-next","to-prev"); }

function updateChrome() {
  document.querySelectorAll(".rail-pip").forEach(p => {
    p.classList.toggle("is-active", Number(p.dataset.slide) === current);
  });
  const cm = slides[current]?.dataset.module;
  railModules.forEach(m => m.classList.toggle("is-active-module", m.dataset.module === cm));
  progress.style.width = `${((current+1)/slides.length)*100}%`;
  counter.textContent = `${pad(current+1)} / ${pad(slides.length)}`;
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === slides.length - 1;
  const tone = slides[current]?.dataset.tone;
  const mode = modeMap[Number(cm)] || "normal";
  deckApp.className = deckApp.className.replace(/tone-\w+/g,"").replace(/mode-\w+/g,"").replace(/\s+/g," ").trim();
  if (tone) deckApp.classList.add(`tone-${tone}`);
  deckApp.classList.add(`mode-${mode}`);
  if (modeBadge) modeBadge.textContent = mode.toUpperCase();
}

function render(index, opts={}) {
  const { animate=true } = opts;
  const next = Math.max(0, Math.min(index, slides.length-1));
  if (next === current && animate) { updateChrome(); return; }
  if (isAnimating) return;
  const prev = current;
  current = next;
  try { localStorage.setItem("deck-install", current); } catch(_) {}
  const dir = next > prev ? "next" : "prev";
  if (!animate) {
    slides.forEach((s,i) => { clean(s); s.classList.toggle("is-active", i===current); });
    updateChrome(); return;
  }
  isAnimating = true;
  clean(slides[prev]); clean(slides[current]);
  slides[prev].classList.remove("is-active");
  slides[prev].classList.add("is-leaving", dir==="next"?"to-next":"to-prev");
  slides[current].classList.add("is-active","is-entering", dir==="next"?"from-next":"from-prev");
  setTimeout(() => { clean(slides[prev]); clean(slides[current]); isAnimating=false; }, 440);
  updateChrome();
}

railTitles.forEach(t => t.addEventListener("click", () => render(Number(t.dataset.first))));
prevBtn.addEventListener("click", () => render(current-1));
nextBtn.addEventListener("click", () => render(current+1));

window.addEventListener("keydown", e => {
  if (e.key==="ArrowRight"||e.key==="PageDown"||e.key===" ") { e.preventDefault(); render(current+1); }
  if (e.key==="ArrowLeft"||e.key==="PageUp") { e.preventDefault(); render(current-1); }
  if (e.key==="Home") render(0);
  if (e.key==="End") render(slides.length-1);
  if (e.key.toLowerCase()==="f") document.body.classList.toggle("focus-mode");
});

let touchX=0;
window.addEventListener("touchstart", e => { touchX=e.changedTouches[0].screenX; });
window.addEventListener("touchend", e => {
  const d=e.changedTouches[0].screenX-touchX;
  if (Math.abs(d)<40) return;
  if (d<0) render(current+1); else render(current-1);
});

buildDots();
const saved = Number(localStorage.getItem("deck-install")) || 0;
render(Math.min(saved, slides.length-1), { animate:false });
