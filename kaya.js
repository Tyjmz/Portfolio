// Kaya, Tyler's Doberman. She trots along while people scroll, fetches the
// tennis ball when they throw it, and naps in the corner the rest of the time.
// Scratching her sends up hearts.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const black = "#15171c";
  const shade = "#23262e";
  const tan = "#c8843f";
  const nose = "#0b0c0f";

  const head = `
    <path d="M150 74c30-24 82-18 102 16 18 32 16 84 0 116-22 18-58 18-82 0-14-10-22-22-34-24l-44-4c-24-2-32-32-12-44 22-12 42-20 50-36z" fill="${black}"/>
    <path d="M88 142c16-8 40-8 58 2 14 10 12 34-6 38l-48-4c-22-2-26-26-4-36z" fill="${tan}"/>
    <path d="M80 134c10-10 26-8 28 2 0 10-10 18-20 18s-16-12-8-20z" fill="${nose}"/>
    <path d="M98 172c14 4 26 2 38-6" fill="none" stroke="${black}" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="158" cy="92" rx="10" ry="6" fill="${tan}" transform="rotate(-24 158 92)"/>
    <g class="eye-open"><circle cx="162" cy="114" r="9" fill="#fff"/><circle cx="158" cy="117" r="5.500" fill="${nose}"/></g>
    <path class="eye-happy" d="M150 118c4-11 18-11 22 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M214 76c34 2 58 40 56 92-2 34-18 52-34 44-24-12-20-46-28-74-6-24-20-62 6-62z" fill="#2d313b"/>`;

  const frontLeg = (x, fill, step) => `
    <g class="leg ${step}" style="transform-origin:${x}px 206px">
      <path d="M${x - 20} 190h40l-8 156h-22z" fill="${fill}"/>
      <path d="M${x - 14} 296h25l-1 58h-36c-3-12 3-18 12-20z" fill="${tan}"/>
    </g>`;
  const backLeg = (x, fill, step) => `
    <g class="leg ${step}" style="transform-origin:${x}px 190px">
      <path d="M${x - 36} 160c30-22 66-6 62 34-2 26-18 38-20 72l8 54-6 26h-22l2-40c-16-34-40-92-24-146z" fill="${fill}"/>
      <path d="M${x - 8} 302l20-4 4 22-6 34h-36c-3-12 4-18 14-20z" fill="${tan}"/>
    </g>`;

  const poses = {
    trot: {
      box: [0, 0, 460, 364],
      size: 1,
      art: `
        <path class="kaya-tail" d="M396 146c30 0 46-20 44-52" fill="none" stroke="${black}" stroke-width="15" stroke-linecap="round"/>
        ${frontLeg(208, shade, "b")}${backLeg(362, shade, "a")}
        <path d="M112 110c4 58 24 106 66 114 50 8 104-14 150-16 44 4 82-8 82-46 0-34-28-44-68-44l-120 0c-20-10-28-40-44-58z" fill="${black}"/>
        <path d="M122 158c4 26 14 46 32 58 6-22 0-46-14-62z" fill="${tan}"/>
        ${frontLeg(174, black, "a")}${backLeg(382, black, "b")}
        <path d="M112 128c26 22 62 22 92-2l8 20c-34 28-72 26-98 2z" fill="#dfe4ea"/>
        <g class="kaya-head"><g transform="translate(-62 -58)">${head}</g></g>`,
    },
    sit: {
      box: [60, 48, 392, 388],
      size: 1,
      art: `
        <path class="kaya-tail" d="M352 408c40 4 74-18 78-66" fill="none" stroke="${black}" stroke-width="17" stroke-linecap="round"/>
        <path d="M236 150c52 8 88 66 112 132 22 60 26 148-24 148H222c-8-70-40-120-34-190 4-52 14-96 48-90z" fill="${black}"/>
        <path d="M212 262h36l-4 168h-34z" fill="${shade}"/>
        <path d="M186 236c0 50 8 70 8 194h34c0-80 8-120 4-180z" fill="${black}"/>
        <path d="M190 232c-4 34 0 62 14 84 14-20 18-52 14-84z" fill="${tan}"/>
        <path d="M194 388h34v42h-46c-4-14 2-24 12-26z" fill="${tan}"/>
        <path d="M352 356c0 44-24 74-62 74s-54-26-50-62c4-34 28-56 58-56 32 0 54 16 54 44z" fill="${shade}"/>
        <path d="M246 404h64c14 0 20 26 2 26h-74c-14 0-10-26 8-26z" fill="${tan}"/>
        <path d="M176 208c22 18 52 20 80 4l6 22c-32 18-64 14-90-4z" fill="#dfe4ea"/>
        ${head}`,
    },
    nap: {
      box: [42, -8, 370, 132],
      size: 1.1,
      art: `
        <path class="kaya-tail" d="M330 100c30 6 56-2 68-22" fill="none" stroke="${black}" stroke-width="13" stroke-linecap="round"/>
        <path d="M132 118c-8-44 26-84 92-86 70-2 122 32 122 86z" fill="${black}"/>
        <path d="M352 118c0-36-24-56-54-56s-52 24-52 56z" fill="${shade}"/>
        <path d="M250 104h62c12 0 14 14 4 14h-72c-10 0-6-14 6-14z" fill="${tan}"/>
        <path d="M66 102h96v16H62c-10 0-8-16 4-16z" fill="${tan}"/>
        <path d="M110 40c30-14 64 4 66 34 0 20-14 32-34 32H72c-20 0-26-24-6-30 20-6 28-28 44-36z" fill="${black}"/>
        <path d="M66 78c14-6 32-4 42 6 6 10 0 22-10 22H70c-18 0-24-20-4-28z" fill="${tan}"/>
        <ellipse cx="60" cy="82" rx="10" ry="8" fill="${nose}"/>
        <path d="M108 66c6 6 14 6 20 1" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>
        <path d="M144 40c24-2 42 20 42 44 0 20-14 30-26 22-14-10-10-24-18-38-6-12-14-26 2-28z" fill="#2d313b"/>`,
    },
  };

  // Each pose is drawn twice. The copy behind is a white edge, so she stands
  // out on the green footer as well as on white.
  const draw = ([name, { box, art }]) =>
    `<svg data-is="${name}" viewBox="${box.join(" ")}"><g class="kaya-edge">${art}</g><g>${art}</g></svg>`;

  const yard = document.createElement("div");
  yard.className = "kaya-yard";
  yard.innerHTML = `
    <div class="kaya" aria-hidden="true">${Object.entries(poses).map(draw).join("")}</div>
    <button class="kaya-pet" type="button" aria-label="Pet Kaya the dog"></button>
    <button class="kaya-ball" type="button" aria-label="Throw the tennis ball for Kaya the dog">
      <svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="18" fill="#dcf23c" stroke="#15171c" stroke-width="2.500"/><path d="M-11-13q13 13 0 26M11-13q-13 13 0 26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>
    </button>`;
  const dog = yard.querySelector(".kaya");
  const button = yard.querySelector(".kaya-ball");
  const pet = yard.querySelector(".kaya-pet");
  const ballArt = button.querySelector("svg");

  const GRAVITY = 2300;
  const FLOOR_GAP = 8;

  let W = 0;
  let floor = 0;
  let scale = 0.3;
  let R = 17;
  let running = false;
  let last = 0;
  let clock = 0;

  // ball.is: home, held (by a finger), flying, still or carried
  const ball = { x: 0, y: 0, vx: 0, vy: 0, turn: 0, is: "home" };
  // kaya.does: rest, scroll, watch, chase, grab, return or settle
  const kaya = { x: 0, v: 0, dir: 1, does: "settle", since: 0, pose: "" };

  const hearts = [];
  let petted = -9;

  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const half = () => (poses.trot.box[2] * scale) / 2;
  const reach = () => half() - 14 * scale;
  const ballHome = () => W - 30;
  const kayaHome = () => ballHome() - R - 10 - half();
  const mouth = () => ({
    x: kaya.x + kaya.dir * reach(),
    y: floor - 224 * scale,
  });

  function does(what) {
    kaya.does = what;
    kaya.since = clock;
    if (what === "rest") pose("nap");
  }

  function pose(name) {
    if (kaya.pose !== name) {
      kaya.pose = name;
      dog.dataset.pose = name;
    }
  }

  function paint() {
    dog.style.transform = `translate(${kaya.x}px, ${floor}px) scaleX(${-kaya.dir})`;
    dog.classList.toggle("is-moving", Math.abs(kaya.v) > 25);
    button.style.transform = `translate(${ball.x}px, ${ball.y}px)`;
    button.classList.toggle("is-carried", ball.is === "carried");
    ballArt.style.rotate = `${ball.turn}rad`;

    const { box, size } = poses[kaya.pose || "nap"];
    const wide = box[2] * scale * size;
    const tall = Math.max(44, box[3] * scale * size);
    pet.style.width = `${wide}px`;
    pet.style.height = `${tall}px`;
    pet.style.transform = `translate(${kaya.x - wide / 2}px, ${floor - tall}px)`;
    pet.classList.toggle("is-ready", ["rest", "settle"].includes(kaya.does));

    for (const heart of hearts) {
      heart.el.style.transform = `translate(${heart.x + Math.sin(heart.age * 2.6) * heart.sway}px, ${heart.y}px)`;
    }
  }

  function goHome() {
    Object.assign(ball, { x: ballHome(), y: floor - R, vx: 0, vy: 0, is: "home" });
    Object.assign(kaya, { x: kayaHome(), v: 0, dir: 1 });
  }

  function measure() {
    const oldW = W;
    W = yard.clientWidth;
    floor = yard.clientHeight - FLOOR_GAP;
    scale = W < 640 ? 0.23 : 0.3;
    R = W < 640 ? 15 : 17;
    ballArt.style.width = `${R * 2.2}px`;
    for (const svg of dog.children) {
      const { box, size } = poses[svg.dataset.is];
      svg.style.width = `${box[2] * scale * size}px`;
    }
    if (!oldW || (ball.is === "home" && kaya.does !== "scroll")) goHome();
    ball.x = clamp(ball.x, R, W - R);
    ball.y = Math.min(ball.y, floor - R);
    if (ball.is === "home") Object.assign(ball, { x: ballHome(), y: floor - R });
    kaya.x = clamp(kaya.x, half(), W - half());
    paint();
  }

  // Run toward a spot and slow down in time to stop there.
  function runTo(target, top, dt) {
    const gap = clamp(target, half(), W - half()) - kaya.x;
    const want = Math.sign(gap) * Math.min(top, Math.abs(gap) * 7);
    kaya.v += clamp(want - kaya.v, -2600 * dt, 2600 * dt);
    if (Math.abs(gap) < 3) {
      kaya.x += gap;
      kaya.v = 0;
      return true;
    }
    kaya.x += kaya.v * dt;
    if (Math.abs(gap) > 12) kaya.dir = Math.sign(gap);
    return false;
  }

  function moveBall(dt) {
    ball.vy += GRAVITY * dt;
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
    if (ball.x < R || ball.x > W - R) {
      ball.x = clamp(ball.x, R, W - R);
      ball.vx *= -0.78;
    }
    if (ball.y < R) {
      ball.y = R;
      ball.vy = Math.abs(ball.vy) * 0.7;
    }
    if (ball.y > floor - R) {
      ball.y = floor - R;
      ball.vy = ball.vy > 130 ? -ball.vy * 0.62 : 0;
      ball.vx *= ball.vy ? 0.88 : Math.exp(-2.4 * dt);
      if (!ball.vy && Math.abs(ball.vx) < 28) {
        ball.vx = 0;
        ball.is = "still";
      }
    }
    ball.turn += (ball.vx / R) * dt;
  }

  function moveKaya(dt) {
    const waited = clock - kaya.since;
    const top = clamp(W * 0.75, 340, 760);

    if (kaya.does === "scroll") {
      pose("trot");
      const page = document.documentElement;
      const progress = clamp(scrollY / Math.max(1, page.scrollHeight - innerHeight), 0, 1);
      const stopped = waited > 0.5;
      const target = stopped ? kayaHome() : half() + (kayaHome() - half()) * progress;
      if (runTo(target, top * 0.6, dt) && stopped) {
        kaya.dir = 1;
        if (waited > 1) does("rest");
      }
    } else if (kaya.does === "watch") {
      pose("trot");
      kaya.v = 0;
      if (Math.abs(ball.x - kaya.x) > 20) kaya.dir = Math.sign(ball.x - kaya.x);
      if (ball.is === "still") does("chase");
    } else if (kaya.does === "chase") {
      pose("trot");
      // Come at the ball from the side with room for a whole dog.
      let side = Math.sign(ball.x - kaya.x) || kaya.dir;
      if (ball.x - reach() < half()) side = -1;
      if (ball.x + reach() > W - half()) side = 1;
      const there = runTo(ball.x - side * reach(), top, dt);
      if (there) kaya.dir = side;
      if (there) does("grab");
    } else if (kaya.does === "grab") {
      // She dips her head, then the ball pops up into her mouth.
      const t = clamp((waited - 0.18) / 0.16, 0, 1);
      const to = mouth();
      ball.x += (to.x - ball.x) * t;
      ball.y = floor - R + (to.y - floor + R) * t;
      if (t === 1) {
        ball.is = "carried";
        does("return");
      }
    } else if (kaya.does === "return") {
      if (runTo(kayaHome(), top * 0.7, dt)) {
        kaya.dir = 1;
        Object.assign(ball, { vx: 0, vy: 0, is: "dropped" });
        does("settle");
      }
    } else if (kaya.does === "settle") {
      if (waited > 0.35) pose("sit");
      dog.classList.toggle("is-happy", clock - petted < 1.6);
      if (waited > 4) {
        dog.classList.remove("is-happy");
        does("rest");
      }
    }
    dog.classList.toggle("is-grabbing", kaya.does === "grab");

    if (ball.is === "carried") Object.assign(ball, mouth());
    if (ball.is === "dropped") {
      ball.vy += GRAVITY * dt;
      ball.y += ball.vy * dt;
      ball.x += (ballHome() - ball.x) * Math.min(1, dt * 9);
      if (ball.y > floor - R) {
        ball.y = floor - R;
        ball.vy *= -0.5;
      }
      if (Math.abs(ball.vy) < 60 && Math.abs(ballHome() - ball.x) < 0.5) {
        Object.assign(ball, { x: ballHome(), y: floor - R, is: "home" });
      }
    }
  }

  function moveHearts(dt) {
    for (const heart of [...hearts]) {
      heart.age += dt;
      heart.y -= heart.speed * Math.min(1, 0.3 + heart.age) * dt;
      if (heart.y < 16) pop(heart);
    }
  }

  function sendHeart() {
    if (hearts.length > 14) return;
    const el = document.createElement("span");
    el.className = "kaya-heart";
    el.innerHTML = '<svg viewBox="-20 -19 40 38" aria-hidden="true"><path d="M0 15C-26-3-15-16-7-15-3-15 0-11 0-8 0-11 3-15 7-15 15-16 26-3 0 15z" fill="#ff5f9e" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>';
    const heart = {
      el,
      x: clamp(kaya.x + kaya.dir * half() * 0.5 + (Math.random() - 0.5) * 40, 26, W - 26),
      y: floor - 330 * scale,
      speed: clamp(floor / 3.6, 130, 260) * (0.85 + Math.random() * 0.3),
      sway: 8 + Math.random() * 10,
      age: 0,
    };
    el.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      pop(heart);
    });
    hearts.push(heart);
    yard.append(el);
  }

  function pop(heart) {
    const at = hearts.indexOf(heart);
    if (at < 0) return;
    hearts.splice(at, 1);
    heart.el.classList.add("is-popped");
    for (let n = 0; n < 8; n += 1) {
      const bit = document.createElement("i");
      bit.style.setProperty("--way", `${n * 45 + 20}deg`);
      heart.el.append(bit);
    }
    setTimeout(() => heart.el.remove(), 450);
  }

  function frame(now) {
    if (!running) return;
    let time = Math.min(0.05, (now - last) / 1000);
    last = now;
    // Small, even steps keep the bounce the same on fast and slow screens.
    while (time > 0) {
      const dt = Math.min(time, 1 / 120);
      clock += dt;
      if (ball.is === "flying") moveBall(dt);
      moveKaya(dt);
      moveHearts(dt);
      time -= dt;
    }
    paint();
    if (kaya.does === "rest" && ball.is === "home" && !hearts.length) running = false;
    else requestAnimationFrame(frame);
  }

  function wake() {
    if (running || !yard.isConnected) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }

  function launch(vx, vy) {
    Object.assign(ball, { vx, vy, is: "flying" });
    does("watch");
    wake();
  }

  function toss() {
    const across = clamp(W * (0.7 + Math.random() * 0.6), 330, 1300);
    const up = Math.sqrt(2 * GRAVITY * floor * (0.5 + Math.random() * 0.4));
    launch(ball.x > W / 2 ? -across : across, -up);
  }

  // Press and hold to pick the ball up, then move and let go to throw it. A quick
  // tap, a click or the Enter key tosses it.
  let grip = null;
  let dragged = false;

  button.addEventListener("pointerdown", (event) => {
    if (event.button) return;
    dragged = false;
    grip = { id: event.pointerId, x: event.clientX, y: event.clientY, trail: [] };
    button.setPointerCapture(event.pointerId);
    button.classList.add("is-held");
  });
  button.addEventListener("contextmenu", (event) => event.preventDefault());

  button.addEventListener("pointermove", (event) => {
    if (!grip || event.pointerId !== grip.id) return;
    if (!dragged && Math.hypot(event.clientX - grip.x, event.clientY - grip.y) < 8) return;
    dragged = true;
    ball.is = "held";
    button.classList.add("is-held");
    does("watch");
    ball.x = clamp(event.clientX, R, W - R);
    ball.y = clamp(event.clientY, R, floor - R);
    grip.trail.push({ x: ball.x, y: ball.y, t: event.timeStamp });
    grip.trail = grip.trail.filter((spot) => event.timeStamp - spot.t < 90);
    wake();
  });

  function letGo(event) {
    if (!grip || event.pointerId !== grip.id) return;
    const { trail } = grip;
    grip = null;
    button.classList.remove("is-held");
    if (!dragged) return;
    const from = trail[0];
    const to = trail[trail.length - 1];
    const seconds = (to.t - from.t) / 1000;
    const paused = event.timeStamp - to.t > 90;
    const speed = (a, b) => (seconds && !paused ? clamp((b - a) / seconds, -2600, 2600) : 0);
    launch(speed(from.x, to.x), speed(from.y, to.y));
  }
  button.addEventListener("pointerup", letGo);
  button.addEventListener("pointercancel", letGo);

  button.addEventListener("click", (event) => {
    // The click that ends a drag has already thrown the ball.
    if (dragged && event.detail) {
      dragged = false;
      return;
    }
    toss();
  });

  // Tap Kaya, or press and rub, to scratch her.
  let rub = null;

  function scratch() {
    if (!["rest", "settle"].includes(kaya.does)) return;
    petted = clock;
    pose("sit");
    does("settle");
    sendHeart();
    wake();
  }

  pet.addEventListener("click", scratch);
  pet.addEventListener("contextmenu", (event) => event.preventDefault());
  pet.addEventListener("pointerdown", (event) => {
    rub = { x: event.clientX, y: event.clientY, far: 0 };
  });
  pet.addEventListener("pointermove", (event) => {
    if (!rub) return;
    rub.far += Math.hypot(event.clientX - rub.x, event.clientY - rub.y);
    rub.x = event.clientX;
    rub.y = event.clientY;
    if (rub.far > 45) {
      rub.far = 0;
      scratch();
    }
  });
  for (const end of ["pointerup", "pointercancel", "pointerleave"]) {
    pet.addEventListener(end, () => { rub = null; });
  }

  let scrolled = 0;
  let lastY = scrollY;
  addEventListener("scroll", () => {
    scrolled += Math.abs(scrollY - lastY);
    lastY = scrollY;
    if (kaya.does === "scroll") kaya.since = clock;
    else if (ball.is === "home" && scrolled > 60 && ["rest", "settle"].includes(kaya.does)) {
      does("scroll");
      wake();
    }
  }, { passive: true });
  addEventListener("scrollend", () => { scrolled = 0; });

  // The footer has a switch for anyone who would rather read in peace.
  const memory = {
    get hidden() {
      try { return localStorage.getItem("kaya") === "hidden"; } catch { return false; }
    },
    set hidden(value) {
      try { localStorage.setItem("kaya", value ? "hidden" : "here"); } catch { /* not saved */ }
    },
  };
  let hidden = memory.hidden;

  const item = document.createElement("li");
  item.innerHTML = '<button class="kaya-switch" type="button"></button>';
  const toggle = item.firstChild;
  toggle.addEventListener("click", () => {
    hidden = !hidden;
    memory.hidden = hidden;
    update();
    toggle.scrollIntoView({ block: "nearest" });
  });
  document.querySelector(".site-footer ul").append(item);

  function update() {
    const here = !hidden && !calm.matches;
    item.hidden = calm.matches;
    toggle.textContent = hidden ? "Bring Kaya back" : "Hide Kaya";
    document.documentElement.classList.toggle("has-kaya", here);
    if (here && !yard.isConnected) {
      document.body.append(yard);
      W = 0;
      measure();
      // She greets people on the homepage. Where there is text in the corner,
      // or the screen is small, she starts out lying down.
      const greets = W >= 640 && document.querySelector(".hero");
      pose(greets ? "sit" : "nap");
      does(greets ? "settle" : "rest");
      wake();
    } else if (!here) {
      running = false;
      grip = null;
      ball.is = "home";
      for (const heart of hearts.splice(0)) heart.el.remove();
      yard.remove();
    }
  }

  new ResizeObserver(() => { if (yard.isConnected) measure(); }).observe(yard);
  calm.addEventListener("change", update);
  update();
})();
