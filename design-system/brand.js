// Single place to change the displayed name in local previews and mockups.
(function () {
  var BRAND_NAME = "Juan Cruz Robledo";
  function bind() {
    document.querySelectorAll("[data-brand-name]").forEach(function (node) {
      node.textContent = BRAND_NAME;
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
