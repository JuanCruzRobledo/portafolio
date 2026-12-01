// Interface state. Works on its own: the 3D scene is an optional listener.
(function () {
  var query = new URLSearchParams(location.search);
  var state = {
    layer: /^[0-2]$/.test(query.get("capa")) ? Number(query.get("capa")) : null, // null shows the portrait
    mode: query.get("modo") === "sdd" ? "sdd" : "odd",
    part: -1
  };
  var all = function (selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); };
  var hero = document.getElementById("inicio");

  function partsKey() { return state.layer === 2 ? state.mode : String(state.layer); }
  function partButtons() { return state.layer === null ? [] : all('[data-parts="' + partsKey() + '"] button'); }

  function render() {
    var key = state.layer === null ? "yo" : String(state.layer);
    hero.dataset.mode = key;
    all("[data-go]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.go === key)); });
    all(".flat-layers g").forEach(function (g) { g.classList.toggle("on", g.dataset.layer === key); });
    all("[data-view]").forEach(function (v) { v.hidden = v.dataset.view !== key; });
    all(".modes [data-mode]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === state.mode)); });
    all("[data-mode-text]").forEach(function (p) { p.hidden = p.dataset.modeText !== state.mode; });
    all('[data-parts="odd"], [data-parts="sdd"]').forEach(function (l) { l.hidden = l.dataset.parts !== state.mode; });
    all("[data-parts] button").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    var buttons = partButtons();
    var note = "";
    if (state.part >= 0 && buttons[state.part]) {
      buttons[state.part].setAttribute("aria-pressed", "true");
      note = buttons[state.part].dataset.note;
    }
    document.getElementById("note").textContent = note;
    window.dispatchEvent(new CustomEvent("stage:state", { detail: window.stage.snapshot() }));
  }

  window.stage = {
    snapshot: function () { return { layer: state.layer, mode: state.mode, part: state.part, count: partButtons().length }; },
    setLayer: function (layer) { state.layer = layer; state.part = -1; render(); },
    setPart: function (part) { state.part = state.part === part ? -1 : part; render(); }
  };

  all("[data-go]").forEach(function (b) {
    b.addEventListener("click", function () { window.stage.setLayer(b.dataset.go === "yo" ? null : Number(b.dataset.go)); });
  });
  all(".flat-layers g").forEach(function (g) { g.addEventListener("click", function () { window.stage.setLayer(Number(g.dataset.layer)); }); });
  all(".modes [data-mode]").forEach(function (b) { b.addEventListener("click", function () { state.mode = b.dataset.mode; state.part = -1; render(); }); });
  all("[data-parts]").forEach(function (list) {
    Array.prototype.forEach.call(list.querySelectorAll("button"), function (b, i) {
      b.addEventListener("click", function () { window.stage.setPart(i); });
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && state.layer !== null) window.stage.setLayer(null);
  });

  function themeChanged() { window.dispatchEvent(new Event("stage:theme")); }
  document.getElementById("theme").addEventListener("click", function () {
    var root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    themeChanged();
  });
  var swatches = all(".swatch button");
  function markSwatch() {
    var current = document.documentElement.dataset.accent || "";
    swatches.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.accent === current)); });
  }
  swatches.forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.accent) document.documentElement.dataset.accent = b.dataset.accent;
      else delete document.documentElement.dataset.accent;
      markSwatch();
      themeChanged();
    });
  });

  var part = Number(query.get("parte"));
  if (query.has("parte") && part >= 0) state.part = part;
  markSwatch();
  render();
})();
