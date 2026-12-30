// The verse page: the lantern lights up and follows the pointer, and the verse under it is the one that shines.
// Without JavaScript both verses are simply there.
(() => {
  const lamp = document.querySelector(".verse-lamp");
  const beam = document.querySelector(".beam");
  const verses = [...document.querySelectorAll(".verses blockquote")];
  if (!lamp || !beam) return;
  let lit = false, switchedOff = false; // once clicked off, it stays off until the next click

  const paint = (chosen) => {
    document.body.classList.toggle("lit", lit);
    lamp.setAttribute("aria-pressed", lit);
    for (const verse of verses) verse.classList.toggle("shining", lit && verse === chosen);
  };

  // Points the lantern at the side the pointer is on, tipping only a little, and stretches the light up to it.
  const aim = (x, y) => {
    const box = lamp.getBoundingClientRect();
    const cx = box.left + box.width / 2, cy = box.top + box.height / 2;
    const side = x < cx ? -1 : 1;
    // It never spins: at most a little up, or down towards the verses.
    const tilt = Math.max(-10, Math.min((Math.atan2(y - cy, Math.abs(x - cx)) * 180) / Math.PI, 40));
    const degrees = side > 0 ? tilt : 180 - tilt;
    const angle = (degrees * Math.PI) / 180;
    lamp.firstElementChild.style.transform = `scaleX(${side}) rotate(${tilt + 9}deg)`;
    const reach = box.width * 0.45;
    beam.style.left = `${cx + Math.cos(angle) * reach}px`;
    beam.style.top = `${cy + Math.sin(angle) * reach}px`;
    beam.style.width = `${Math.max(0, Math.hypot(x - cx, y - cy) - reach) + 90}px`;
    beam.style.transform = `translateY(-50%) rotate(${degrees}deg)`;
    paint(verses.find((verse) => {
      const area = verse.getBoundingClientRect();
      return x >= area.left && x <= area.right && y >= area.top && y <= area.bottom;
    }));
  };

  document.addEventListener("pointermove", (event) => {
    if (switchedOff) return;
    lit = true;
    aim(event.clientX, event.clientY);
  });
  // Phones: tap a verse to point at it.
  document.addEventListener("pointerdown", (event) => {
    if (switchedOff || event.target.closest("a, .verse-lamp")) return;
    lit = true;
    aim(event.clientX, event.clientY);
  });
  // Clicking the lantern, or pressing it from the keyboard, turns it off and on.
  lamp.addEventListener("click", () => {
    lit = !lit;
    switchedOff = !lit;
    paint();
  });
})();
