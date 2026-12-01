// Menu, theme, language and current section of the site header.

/**
 * @param {HTMLElement} header
 * @returns {() => void} cleanup, for view transitions
 */
export function mountHeader(header) {
  const listeners = new AbortController();
  const { signal } = listeners;
  const all = (selector) => Array.from(header.querySelectorAll(selector));
  const nav = header.querySelector(".nav");
  const menu = header.querySelector(".menu-button");

  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? menu.dataset.close : menu.dataset.open;
  };
  setMenu(false);
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")), { signal });
  nav.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); }, { signal });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
  }, { signal });

  all("[data-theme-button]").forEach((button) => button.addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage blocked */ }
  }, { signal }));

  // The root page reads this cookie. Changing language keeps the current section.
  let current = "";
  all("[data-lang]").forEach((link) => {
    const base = link.getAttribute("href").split("#")[0];
    link.addEventListener("click", () => {
      document.cookie = `lang=${link.dataset.lang}; path=/; max-age=31536000; SameSite=Lax`;
      link.setAttribute("href", header.dataset.home && current ? `${base}#${current}` : base);
    }, { signal });
  });

  const links = all(".nav > a[data-section]");
  const mark = () => links.forEach((a) => a.setAttribute("aria-current", String(a.dataset.section === current)));
  if (!header.dataset.home) {
    current = "proyectos"; // Case pages belong to the projects section.
    mark();
  } else {
    // The current section is the last one whose top passed the upper third.
    const spy = () => {
      const line = innerHeight / 3;
      current = scrollY < innerHeight * 0.4 ? "" : "metodo";
      // The method is the first screen, handled above; the rest follow in order.
      links.forEach(({ dataset }) => {
        const section = document.getElementById(dataset.section);
        if (dataset.section !== "metodo" && section && section.getBoundingClientRect().top < line) current = dataset.section;
      });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = "contacto";
      mark();
    };
    addEventListener("scroll", spy, { passive: true, signal });
    spy();
  }

  return () => listeners.abort();
}
