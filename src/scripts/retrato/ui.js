// Home interface state. Works on its own: the 3D scene is loaded on demand.

/**
 * @param {HTMLElement} hero
 * @returns {() => void} cleanup, for view transitions
 */
export function mountHome(hero) {
  const all = (selector) => Array.from(hero.querySelectorAll(selector));
  const listeners = new AbortController();
  const { signal } = listeners;
  const toggle = hero.querySelector("[data-toggle-view]");
  const note = hero.querySelector("[data-note]");
  const state = { layer: null, mode: "odd", part: -1 }; // layer null shows the portrait
  let scene = null;
  let loading = null;
  let disposed = false;

  const partsKey = () => (state.layer === 2 ? state.mode : String(state.layer));
  const partButtons = () => (state.layer === null ? [] : all(`[data-parts="${partsKey()}"] button`));

  const controls = {
    snapshot: () => ({ layer: state.layer, mode: state.mode, part: state.part, count: partButtons().length }),
    setLayer(layer) { state.layer = layer; state.part = -1; render(); },
    setPart(part) { state.part = state.part === part ? -1 : part; render(); },
  };

  function render() {
    const key = state.layer === null ? "yo" : String(state.layer);
    hero.dataset.mode = key;
    all("[data-go]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.go === key)));
    all(".flat-layers g").forEach((g) => g.classList.toggle("on", g.dataset.layer === key));
    all("[data-view]").forEach((v) => { v.hidden = v.dataset.view !== key; });
    all("[data-set-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setMode === state.mode)));
    all("[data-mode-text]").forEach((p) => { p.hidden = p.dataset.modeText !== state.mode; });
    all('[data-parts="odd"], [data-parts="sdd"]').forEach((l) => { l.hidden = l.dataset.parts !== state.mode; });
    all("[data-parts] button").forEach((b) => b.setAttribute("aria-pressed", "false"));
    const chosen = partButtons()[state.part];
    chosen?.setAttribute("aria-pressed", "true");
    note.textContent = chosen?.dataset.noteText ?? "";
    scene?.update(controls.snapshot());
  }

  function labelToggle() {
    toggle.hidden = false;
    toggle.textContent = scene?.isVisible() ? toggle.dataset.flat : toggle.dataset.full;
  }

  function loadScene() {
    loading ??= import("./scene.js").then(({ mountScene }) => {
      if (disposed) return;
      scene = mountScene(hero, controls);
      if (scene) labelToggle();
      else {
        toggle.hidden = true;
        hero.querySelector("[data-status]").textContent = hero.dataset.errorText;
      }
    }).catch((error) => {
      console.warn("3D unavailable:", error);
      hero.querySelector("[data-status]").textContent = hero.dataset.errorText;
    });
    return loading;
  }

  const on = (selector, handler) => all(selector).forEach((el, i) => el.addEventListener("click", () => handler(el, i), { signal }));
  on("[data-go]", (b) => controls.setLayer(b.dataset.go === "yo" ? null : Number(b.dataset.go)));
  on(".flat-layers g", (g) => controls.setLayer(Number(g.dataset.layer)));
  on("[data-set-mode]", (b) => { state.mode = b.dataset.setMode; state.part = -1; render(); });
  all("[data-parts]").forEach((list) => {
    list.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => controls.setPart(i), { signal }));
  });
  on("[data-theme-button]", () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage blocked */ }
  });
  on("[data-lang]", (a) => { document.cookie = `lang=${a.dataset.lang}; path=/; max-age=31536000; SameSite=Lax`; });
  toggle.addEventListener("click", async () => {
    if (!scene) await loadScene();
    else if (scene.isVisible()) scene.hide();
    else scene.show();
    if (scene) labelToggle();
  }, { signal });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.layer !== null) controls.setLayer(null);
  }, { signal });

  render();

  // With reduced motion the library is not even downloaded unless asked for.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) labelToggle();
  else if ("requestIdleCallback" in window) requestIdleCallback(() => { if (!disposed) loadScene(); }, { timeout: 1500 });
  else setTimeout(() => { if (!disposed) loadScene(); }, 200);

  return () => {
    disposed = true;
    listeners.abort();
    scene?.dispose();
    scene = null;
  };
}
