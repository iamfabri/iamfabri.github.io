// Lantern, phone menu, language links and Matrix background.
(() => {
  // Changing language keeps the visitor in the same section.
  for (const link of document.querySelectorAll("[data-language]")) {
    link.addEventListener("click", () => {
      link.hash = location.hash;
    });
  }

  // Phone menu. On wide screens the button is hidden and the menu is always visible.
  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-button");
  const setMenu = (open) => menuButton.setAttribute("aria-expanded", open);
  const menuIsOpen = () => menuButton.getAttribute("aria-expanded") === "true";

  menuButton.addEventListener("click", () => setMenu(!menuIsOpen()));
  document.getElementById("menu").addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menuIsOpen()) return;
    setMenu(false);
    menuButton.focus();
  });
  // Leaving the header closes the menu, so it never covers the focused link.
  for (const type of ["focusin", "pointerdown"]) {
    document.addEventListener(type, (event) => {
      if (!header.contains(event.target)) setMenu(false);
    });
  }

  // The lantern lights the name. Without this file it is only a drawing, so it starts disabled.
  const lantern = document.querySelector(".lantern");
  lantern.disabled = false;
  lantern.addEventListener("click", () => {
    lantern.setAttribute("aria-pressed", lantern.getAttribute("aria-pressed") === "false");
  });

  const canvas = document.getElementById("matrix");
  const context = canvas.getContext("2d");
  const toggle = document.querySelector(".animation-toggle");
  if (!context) return;

  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:<>/?~";
  const fontSize = 16;
  const frameTime = 1000 / 20;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  let drops = [];
  let timer = null;
  let paused = false;
  let ink = "";
  let rain = "";
  try {
    paused = localStorage.getItem("matrix-paused") === "true";
  } catch {
    // Storage can be blocked. The button still works on this page.
  }

  function step() {
    // Erasing a little of the last frame leaves the fading trail, on any background.
    context.globalCompositeOperation = "destination-out";
    context.fillStyle = "rgba(0, 0, 0, 0.07)";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.globalCompositeOperation = "source-over";
    context.font = `${fontSize}px monospace`;

    drops.forEach((row, column) => {
      const character = characters[Math.floor(Math.random() * characters.length)];
      // One column in three takes the second colour, which only the light theme changes.
      context.fillStyle = column % 3 === 1 ? rain : ink;
      context.fillText(character, column * fontSize, row * fontSize);
      const finished = row * fontSize > canvas.height && Math.random() > 0.975;
      drops[column] = finished ? 0 : row + 1;
    });
  }

  function reset() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
    const colors = getComputedStyle(document.documentElement);
    ink = colors.getPropertyValue("--green").trim();
    rain = colors.getPropertyValue("--rain").trim();
    const rows = Math.ceil(canvas.height / fontSize);
    drops = Array.from({ length: Math.ceil(canvas.width / fontSize) }, () => Math.floor(Math.random() * rows));
    // Start with trails already on screen. This is also the still image for reduced motion.
    for (let i = 0; i < 40; i++) step();
  }

  function update() {
    clearInterval(timer);
    timer = null;
    toggle.hidden = reducedMotion.matches;
    toggle.textContent = paused ? toggle.dataset.play : toggle.dataset.pause;
    if (!paused && !reducedMotion.matches && !document.hidden) timer = setInterval(step, frameTime);
  }

  toggle.addEventListener("click", () => {
    paused = !paused;
    try {
      localStorage.setItem("matrix-paused", paused);
    } catch {
      // Same as above.
    }
    update();
  });
  document.addEventListener("visibilitychange", update);
  reducedMotion.addEventListener("change", update);

  // Redraw only when the canvas itself changes size, not when a phone hides its address bar.
  new ResizeObserver(() => {
    if (canvas.clientWidth !== canvas.width || canvas.clientHeight !== canvas.height) reset();
  }).observe(canvas);

  reset();
  update();
  // A new theme means new colours.
  document.addEventListener("themechange", reset);
})();
