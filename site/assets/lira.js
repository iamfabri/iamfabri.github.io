// 404 page: Lira walks around with the hub's lantern. WASD or arrows walk, Space jumps, F switches the light.
// The puppet follows the game's side view.
(async () => {
  // One language at a time: the address first, then the browser's preference.
  const root = document.documentElement;
  const languageSwitch = document.querySelector(".language-switch");
  const setLanguage = (language) => {
    root.dataset.only = language;
    root.lang = language === "pt" ? "pt-BR" : "en";
    document.title = language === "pt" ? "Fabri | Página não encontrada" : "Fabri | Page not found";
    languageSwitch.textContent = language === "pt" ? "English" : "Português";
  };
  const portuguese = location.pathname.startsWith("/pt-br/") || navigator.language.toLowerCase().startsWith("pt");
  setLanguage(portuguese ? "pt" : "en");
  languageSwitch.hidden = false; // without this script there is no language to switch
  languageSwitch.addEventListener("click", () => setLanguage(root.dataset.only === "pt" ? "en" : "pt"));

  const canvas = document.querySelector(".stage");
  const context = canvas.getContext("2d");
  const lamps = document.querySelectorAll(".lamp-button");
  if (!context) return;

  const load = (source) =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = source;
    });
  const names = ["hair_back", "body", "blink", "cloak", "arm_lamp", "boot", "front", "back", "front_off", "back_off"];
  // She dresses for the date on the visitor's device: Christmas Eve and Day, and Halloween.
  // ?roupa=natal or ?roupa=halloween shows an outfit on any day.
  const today = new Date();
  const date = `${today.getMonth() + 1}-${today.getDate()}`;
  const asked = new URLSearchParams(location.search).get("roupa");
  const outfit = { natal: "christmas", halloween: "halloween" }[asked]
    ?? { "12-24": "christmas", "12-25": "christmas", "10-31": "halloween" }[date];
  const folder = outfit ? `/assets/lira/${outfit}` : "/assets/lira";
  const images = await Promise.all(names.map((name) => load(`${folder}/${name}.png`)));
  const art = Object.fromEntries(names.map((name, index) => [name, images[index]]));
  const lantern = await load("/assets/lantern.svg");

  // Drawing units of the puppet: a 320 x 509 sheet, sole at y 474, facing right.
  const FEET_Y = 474, CENTER_X = 188, ANKLE_Y = 454, FOOT_X = 20;
  const NECK = [206, 190], SHOULDER = [196, 200], HAND = [279, 229], HAIR = [246, 130], HIP = [174, 404];
  const LEG_LEN = 50, LEG_W = 9, STRIDE = 18, LIFT = 8;
  const SCALE = 0.6; // drawing units to screen pixels
  const speed = 120; // pixels per second on a full-size stage
  // A planted foot covers two strides in half a cycle, so this rate keeps it from sliding.
  const cycles = speed / (4 * STRIDE * SCALE);
  const depth = 70, jumpSpeed = 430, gravity = 1300;
  // Front and back views come from the game's sheets: 6 frames of 341 x 1024, sole at y 745.
  const FRAMES = 6, FRAME_W = 341, FRAME_H = 1024, SOLE = 745, SHEET_SCALE = 0.55, SHEET_FPS = 10;

  const moves = {
    a: [-1, 0], arrowleft: [-1, 0],
    d: [1, 0], arrowright: [1, 0],
    w: [0, 1], arrowup: [0, 1],
    s: [0, -1], arrowdown: [0, -1],
  };
  const held = new Set();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let margin = 70; // distance from the walls, follows the size of the scene
  const clampX = (value) => Math.max(margin, Math.min(value, canvas.clientWidth - margin));

  // She walks in by herself. With reduced motion she is simply there.
  // On a touch screen she starts in view; the stage is too narrow to walk in from outside.
  const touch = matchMedia("(pointer: coarse)").matches;
  const inView = calm || touch;
  let x = inView ? canvas.clientWidth / 2 : -margin;
  let target = inView ? null : canvas.clientWidth / 2;
  let y = 0, targetY = null, height = 0, rise = 0, facing = 1, phase = 0, air = 0, crouch = 0, time = 0;
  let view = "side", walked = 0, size = 1;
  let lit = false; // she arrives in the dark; the wall only speaks once the lantern is on
  for (const lamp of lamps) lamp.setAttribute("aria-pressed", "false");
  // The game's typeface.
  const serif = new FontFace("Cormorant Garamond", "url(/assets/fonts/cormorant_garamond.ttf)");
  serif.load().then((face) => document.fonts.add(face), () => {});
  let last = performance.now();

  const toggleLight = () => {
    lit = !lit;
    for (const lamp of lamps) {
      lamp.setAttribute("aria-pressed", lit);
      lamp.classList.add("used");
    }
    wall.classList.toggle("lit", lit);
  };
  const jump = () => {
    if (height === 0) rise = jumpSpeed;
  };

  for (const lamp of lamps) lamp.addEventListener("click", toggleLight);
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (moves[key]) {
      held.add(key);
      target = null;
      targetY = null;
      event.preventDefault();
    } else if (key === "f" && !event.repeat) {
      toggleLight();
    } else if (key === " " && !event.target.closest("a, button")) {
      // On a link or button, Space keeps its usual meaning.
      jump();
      event.preventDefault();
    }
  });
  document.addEventListener("keyup", (event) => held.delete(event.key.toLowerCase()));
  document.querySelector(".jump-button")?.addEventListener("pointerdown", (event) => {
    jump();
    event.preventDefault();
  });
  // The on-screen arrows work like the arrow keys, for as long as they are held.
  for (const arrow of document.querySelectorAll(".pad [data-key]")) {
    const key = arrow.dataset.key;
    arrow.addEventListener("pointerdown", (event) => {
      held.add(key);
      target = null;
      targetY = null;
      event.preventDefault();
    });
    for (const end of ["pointerup", "pointercancel", "pointerleave"]) arrow.addEventListener(end, () => held.delete(key));
    arrow.addEventListener("contextmenu", (event) => event.preventDefault());
  }
  addEventListener("blur", () => held.clear());
  // Phones have no keyboard: tap the floor to walk (higher is farther away), tap Lira to jump.
  canvas.addEventListener("pointerdown", (event) => {
    const box = canvas.getBoundingClientRect();
    const point = event.clientX - box.left;
    const fromFloor = box.bottom - event.clientY;
    if (Math.abs(point - x) < 50 * size && fromFloor > 60 * size) jump();
    else {
      target = point;
      // Tapping the door takes her all the way in.
      const tapped = doors.find((door) => door.open() && Math.abs(point - door.at()) < 60 * size);
      if (tapped) {
        target = tapped.at();
        targetY = depth;
      } else {
        targetY = fromFloor < depth * size * 1.6 ? Math.min(fromFloor / size, depth) : null;
      }
    }
  });

  // Moves to a pivot, turns and skews there, then draws.
  function part([px, py], angle, draw, scaleY = 1, skew = 0) {
    context.save();
    context.translate(px, py);
    context.rotate(angle);
    context.transform(1, 0, -Math.sin(skew) * scaleY, Math.cos(skew) * scaleY, 0, 0);
    draw();
    context.restore();
  }
  const sheet = (image, [px, py]) => context.drawImage(image, -px, -py, 320, 509);
  const radians = (degrees) => (degrees * Math.PI) / 180;

  // One foot: half of the cycle planted (moving back), half in the air (passing to the front).
  function foot(p, baseX, amount, airX, airY, shade) {
    let footX, lift = 0;
    if (p < 0.5) {
      footX = STRIDE - 4 * STRIDE * p;
    } else {
      const q = (p - 0.5) * 2;
      footX = -STRIDE + 2 * STRIDE * (0.5 - 0.5 * Math.cos(Math.PI * q));
      lift = LIFT * Math.sin(Math.PI * q);
    }
    footX = footX * amount + airX;
    lift = lift * amount + airY;
    const ankle = [HIP[0] + baseX + footX, ANKLE_Y - lift];
    const hip = [HIP[0] + baseX * 0.5, HIP[1]];
    const dx = ankle[0] - hip[0], dy = ankle[1] - hip[1];

    context.save();
    context.translate(...hip);
    context.rotate(Math.atan2(-dx, dy));
    context.scale(1, Math.hypot(dx, dy) / LEG_LEN);
    context.fillStyle = `rgb(${33 * shade}, ${28 * shade}, ${33 * shade})`;
    context.beginPath();
    context.moveTo(-LEG_W, 0);
    context.lineTo(LEG_W, 0);
    context.lineTo(LEG_W - 1.5, LEG_LEN);
    context.lineTo(-LEG_W + 1.5, LEG_LEN);
    context.fill();
    context.restore();

    const tilt = radians(-6) * Math.max(0, Math.min(lift / LIFT, 1.5));
    part(ankle, tilt, () => {
      context.filter = `brightness(${shade})`;
      context.drawImage(art.boot, -34, -10, 70, 34);
    });
  }

  function drawLira(amount, up, down) {
    const step = Math.sin(phase * Math.PI * 4);
    const idle = calm ? 0 : (1 - amount) * (1 - air);
    const breath = Math.sin(time * 2.2);
    const bob = -(1 + step) * amount + breath * 1.2 * idle;
    const scaleX = 1 - 0.035 * up + 0.05 * crouch;
    const scaleY = 1 + 0.07 * up - 0.09 * crouch;

    context.save();
    placeFeet();
    context.scale(facing * SCALE * scaleX, SCALE * scaleY);
    context.translate(-CENTER_X, -FEET_Y);

    const hairAngle = radians(6 * amount + 3 * Math.sin(phase * Math.PI * 4 - 1.9) * amount
      + 2.5 * Math.sin(time * 1.4) * idle - 6 * up + 16 * down);
    part([HAIR[0], HAIR[1] + bob], hairAngle, () => sheet(art.hair_back, HAIR));
    foot((phase + 0.5) % 1, -FOOT_X, amount, -8 * up - 3 * down, 9 * up + 2 * down, 0.6);
    foot(phase, FOOT_X, amount, 7 * up + 4 * down, 17 * up + 4 * down, 1);

    const skew = radians(-3 * amount - 2 * Math.sin(phase * Math.PI * 4 - 0.9) * amount
      + 0.6 * Math.sin(time * 0.9) * idle - 7 * up + 4 * down);
    part([NECK[0], NECK[1] + bob * 0.6], 0, () => sheet(art.cloak, NECK), 1 + 0.005 * breath * idle + 0.04 * up - 0.06 * down, skew);

    part([NECK[0], NECK[1] + bob], radians(1.5 * amount + 0.4 * step * amount), () => {
      sheet(art.body, NECK);
      if (time % 4 > 3.88) sheet(art.blink, NECK);
    });

    const armAngle = radians(1.2 * step * amount + 0.8 * breath * idle - 10 * air);
    part([SHOULDER[0], SHOULDER[1] + bob], armAngle, () => {
      // The lantern goes first, so her hand covers its grip.
      const sway = radians(2 * Math.sin(phase * Math.PI * 4) * amount + 1.5 * Math.sin(time * 1.7) * idle);
      part([HAND[0] - SHOULDER[0], HAND[1] - SHOULDER[1]], sway - armAngle, () => {
        if (lit) {
          const beam = context.createLinearGradient(90, 0, 420, 0);
          beam.addColorStop(0, "rgba(150, 245, 255, 0.6)");
          beam.addColorStop(1, "rgba(150, 245, 255, 0)");
          context.fillStyle = beam;
          context.beginPath();
          context.moveTo(92, -2);
          context.lineTo(420, -80);
          context.lineTo(420, 100);
          context.lineTo(92, 24);
          context.fill();
        } else {
          context.filter = "grayscale(1) brightness(0.55)";
        }
        context.drawImage(lantern, -14, -27, 116, 72);
      });
      sheet(art.arm_lamp, SHOULDER);
    });
    context.restore();
  }

  // Her feet on the floor. Farther away is higher up and a little smaller.
  function placeFeet() {
    const near = 1 - 0.38 * (y / depth);
    context.translate(x, canvas.clientHeight - 6 - (y + height) * size);
    context.scale(near * size, near * size);
  }

  function drawFrontOrBack(walking) {
    const image = art[lit ? view : `${view}_off`];
    const index = walking ? Math.floor(walked * SHEET_FPS) % FRAMES : 1;
    context.save();
    placeFeet();
    context.scale(SHEET_SCALE, SHEET_SCALE);
    context.drawImage(image, index * FRAME_W, 0, FRAME_W, FRAME_H, -FRAME_W / 2, -SOLE, FRAME_W, FRAME_H);
    context.restore();
  }

  // The way out is a doorway at the back, taller than she is when she gets there.
  // A second one, on the left, only exists while the lantern is on it.
  let leaving = false;
  const hubDoor = { at: () => canvas.clientWidth - margin, open: () => true, goes: () => (root.dataset.only === "pt" ? "/pt-br/" : "/") };
  const secretDoor = {
    at: () => margin,
    open: () => lit && x < canvas.clientWidth * 0.35,
    goes: () => "/holy-ghost/",
  };
  const doors = [hubDoor, secretDoor];
  let found = 0; // how much of the secret door is showing

  function drawDoor(door, label, glow, opacity) {
    const near = Math.abs(x - door.at()) < 50 * size;
    const w = 112 * size, h = 180 * size;
    context.save();
    context.globalAlpha = opacity;
    context.translate(door.at() - w / 2, canvas.clientHeight - 6 - depth * size - h);
    context.beginPath();
    context.moveTo(0, h);
    context.lineTo(0, w / 2);
    context.arc(w / 2, w / 2, w / 2, Math.PI, 0);
    context.lineTo(w, h);
    context.closePath();
    const inside = context.createLinearGradient(0, h, 0, 0);
    inside.addColorStop(0, `rgba(${glow}, ${near ? 0.8 : 0.35})`);
    inside.addColorStop(1, "#0c1114");
    context.fillStyle = inside;
    context.fill();
    context.lineWidth = 3;
    context.strokeStyle = near ? "#00ff41" : "#2f6a66";
    context.stroke();
    context.fillStyle = near ? "#00ff41" : "#a9b8af";
    context.font = `${Math.max(11, 13 * size)}px monospace`;
    const wide = context.measureText(label).width;
    // Centred on the door, but never past the edge of the stage.
    const left = door.at() - w / 2;
    context.fillText(label, Math.max(6 - left, Math.min(w / 2 - wide / 2, canvas.clientWidth - 6 - wide - left)), -8);
    context.restore();
  }

  // The writing on the wall is real text above the stage, so it never covers the scene.
  // It brightens slowly while the lantern is on.
  const wall = document.createElement("div");
  wall.className = "wall";
  canvas.before(wall);
  function writeWall() {
    const pt = root.dataset.only === "pt";
    const name = pt ? "Enquanto Formos Lembrados" : "While We Are Remembered";
    wall.innerHTML = `<strong><b>Farol VII:</b> <b>${name}</b></strong>`
      + `<span>${pt ? "Em Breve na Steam, para PC" : "Coming Soon to Steam, for PC"}</span>`
      + `<a href="/farol7/">${pt ? "▶ Conhecer o jogo!" : "▶ Visit the game page!"}</a>`;
  }
  writeWall();
  new MutationObserver(writeWall).observe(root, { attributes: true, attributeFilter: ["data-only"] });

  function leave(door) {
    leaving = true;
    canvas.classList.add("leaving");
    setTimeout(() => location.assign(door.goes()), calm ? 0 : 700);
  }
  // Coming back with the browser's Back button restores the page as it was left.
  addEventListener("pageshow", () => {
    leaving = false;
    canvas.classList.remove("leaving");
    y = 0;
  });

  function frame(now) {
    const seconds = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += seconds;

    // The scene shrinks with the screen.
    // Fit the scene to the height, and to the width on narrow stages.
    size = Math.min(canvas.clientHeight / 360, canvas.clientWidth / 420,
      innerWidth >= 3000 && innerHeight >= 1600 ? 2.3 : touch ? 1.9 : 1.35);
    margin = Math.round(70 * Math.max(size, 0.75)); // the doors must fit whole
    const stride = speed * seconds;

    let dx = 0, dy = 0;
    for (const key of held) {
      dx += moves[key][0];
      dy += moves[key][1];
    }
    if (target !== null) {
      const goal = clampX(target);
      if (Math.abs(goal - x) <= stride * size) {
        x = goal;
        target = null;
      } else {
        dx = Math.sign(goal - x);
      }
    }
    if (targetY !== null) {
      if (Math.abs(targetY - y) <= stride * 0.5) {
        y = targetY;
        targetY = null;
      } else {
        dy = Math.sign(targetY - y);
      }
    }
    x += Math.sign(dx) * stride * size;
    if (target === null) x = clampX(x);
    y = Math.max(0, Math.min(y + Math.sign(dy) * stride * 0.5, depth));

    const wasInAir = height > 0;
    rise -= gravity * seconds;
    height = Math.max(0, height + rise * seconds);
    if (height === 0) {
      if (wasInAir) crouch = 0.8;
      rise = 0;
    }
    crouch = Math.max(0, crouch - seconds * 4.5);
    air = Math.max(0, Math.min(air + (height > 0 ? 9 : -9) * seconds, 1));
    if (dx) facing = Math.sign(dx);
    // Sideways wins on diagonals. Standing still, she keeps the last view.
    if (dx) view = "side";
    else if (dy) view = dy > 0 ? "back" : "front";
    const walking = (dx !== 0 || dy !== 0) && height === 0;
    if (walking) {
      phase = (phase + cycles * seconds) % 1;
      walked += seconds;
    }

    // Keep the drawing sharp on dense screens and after a resize.
    const ratio = devicePixelRatio || 1;
    const width = Math.round(canvas.clientWidth * ratio), tall = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== width || canvas.height !== tall) {
      canvas.width = width;
      canvas.height = tall;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    found = Math.max(0, Math.min(1, found + (secretDoor.open() ? 2 : -2) * seconds));
    drawDoor(hubDoor, root.dataset.only === "pt" ? "Início" : "Home", "255, 200, 110", 1);
    if (found) drawDoor(secretDoor, "[[ THE HOLY GHOST IS REAL ]]", "143, 178, 255", found);
    const entered = !leaving && y > depth * 0.7 && doors.find((door) => door.open() && Math.abs(x - door.at()) < 30 * size);
    if (entered) leave(entered);
    if (view !== "side") drawFrontOrBack(walking);
    else drawLira(walking ? 1 : 0, Math.max(0, Math.min(rise / 400, 1)) * air, Math.max(0, Math.min(-rise / 400, 1)) * air);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
