// Light and dark. Loaded in the head, so the page never flashes the wrong theme.
(() => {
  const root = document.documentElement;
  const systemLight = matchMedia("(prefers-color-scheme: light)");
  let chosen = null;

  function readSaved() {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") chosen = saved;
    } catch {
      // Storage can be blocked. The button still works on this page.
    }
  }

  // Without a saved choice, the page follows the system.
  const current = () => chosen ?? (systemLight.matches ? "light" : "dark");

  function apply() {
    const theme = current();
    const changed = root.dataset.theme !== theme;
    root.dataset.theme = theme;
    const button = document.querySelector(".theme-toggle");
    if (!button) return; // The body is not there yet.
    button.setAttribute("aria-pressed", theme === "light");
    button.hidden = false;
    const color = getComputedStyle(root).getPropertyValue("--background").trim();
    document.querySelector('meta[name="theme-color"]').content = color;
    if (changed) document.dispatchEvent(new Event("themechange"));
  }

  readSaved();
  apply();
  systemLight.addEventListener("change", apply);
  // Going back to a page kept in memory must show a choice made on another page.
  addEventListener("pageshow", () => {
    readSaved();
    apply();
  });
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".theme-toggle").addEventListener("click", () => {
      chosen = current() === "light" ? "dark" : "light";
      try {
        localStorage.setItem("theme", chosen);
      } catch {
        // Same as above.
      }
      apply();
    });
    apply();
  });
})();
