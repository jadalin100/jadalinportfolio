// Awards notebook: pages on a big wheel. Drag, swipe, use the arrows, or tap a page or tab.
(() => {
  const wheel = document.querySelector(".wheel");
  if (!wheel) return;
  const stage = wheel.querySelector(".pages");
  const pages = [...stage.children];
  const tabs = [...wheel.querySelectorAll("[data-first]")];
  const count = wheel.querySelector(".count");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const N = pages.length, STEP = 13.5; // degrees between pages
  let at = 0, goal = 0, frame = 0, last = 0, drag = null, shown = -1, pageWidth = 0, follow = false;
  wheel.classList.add("on");

  const mod = n => ((n % N) + N) % N;
  const away = i => { const d = mod(i - at); return d > N / 2 ? d - N : d; }; // signed distance, going the short way round

  function draw() {
    const radius = pageWidth * 4.5;
    pages.forEach((page, i) => {
      const d = away(i), a = d * STEP * Math.PI / 180, near = Math.min(Math.abs(d), 1);
      page.style.visibility = Math.abs(d) > 3.6 ? "hidden" : "visible";
      page.style.zIndex = 100 - Math.round(Math.abs(d) * 10);
      page.style.transform = `translate(-50%, 0) translate(${radius * Math.sin(a)}px, ${radius * (1 - Math.cos(a))}px) rotate(${d * STEP}deg) scale(${1 - near * .1})`;
    });
    const now = mod(Math.round(at));
    if (now === shown) return;
    shown = now;
    pages.forEach((p, i) => {
      i === now ? p.setAttribute("aria-current", "true") : p.removeAttribute("aria-current");
      p.querySelector("a").tabIndex = i === now ? 0 : -1;
    });
    const group = pages[now].dataset.group;
    wheel.dataset.group = group;
    tabs.forEach(t => t.setAttribute("aria-pressed", t.dataset.group === group));
    count.textContent = `${now + 1} of ${N}`;
  }
  function tick(now) {
    const dt = last ? now - last : 16; // same speed on every screen, even a slow one
    last = now;
    at += (goal - at) * (1 - Math.exp(-dt / 110));
    if (Math.abs(goal - at) < .002) { at = goal = mod(goal); frame = 0; draw(); return; }
    draw();
    frame = requestAnimationFrame(tick);
  }
  function go(to) {
    goal = to;
    if (still.matches) { cancelAnimationFrame(frame); frame = 0; at = goal = mod(to); draw(); }
    else if (!frame) { last = 0; frame = requestAnimationFrame(tick); }
  }
  const turn = by => go(Math.round(goal) + by);
  const show = i => go(at + away(i));

  wheel.querySelector("[data-turn=back]").addEventListener("click", () => turn(-1));
  wheel.querySelector("[data-turn=next]").addEventListener("click", () => turn(1));
  tabs.forEach(t => t.addEventListener("click", () => show(+t.dataset.first)));
  stage.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") turn(-1); else if (e.key === "ArrowRight") turn(1); else return;
    e.preventDefault();
  });

  const perPage = () => pageWidth * 4.5 * Math.sin(STEP * Math.PI / 180);
  stage.addEventListener("pointerdown", e => {
    if (e.button) return;
    drag = { x: e.clientX, from: at, lastX: e.clientX, lastT: e.timeStamp, speed: 0, moved: false, page: e.target.closest(".page") };
    follow = drag.page === pages[shown];
  });
  stage.addEventListener("pointermove", e => {
    if (!drag) return;
    if (!drag.moved) {
      if (Math.abs(e.clientX - drag.x) < 6) return;
      drag.moved = true;
      follow = false;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("dragging");
      cancelAnimationFrame(frame); frame = 0;
      drag.from = at; drag.x = e.clientX;
    }
    const dt = Math.max(e.timeStamp - drag.lastT, 1);
    drag.speed = .7 * drag.speed + .3 * (e.clientX - drag.lastX) / dt;
    drag.lastX = e.clientX; drag.lastT = e.timeStamp;
    at = goal = drag.from - (e.clientX - drag.x) / perPage();
    draw();
  });
  const release = e => {
    if (!drag) return;
    const d = drag; drag = null;
    stage.classList.remove("dragging");
    if (d.moved) {
      const coast = e.timeStamp - d.lastT > 80 ? 0 : d.speed * 180 / perPage(); // a flick carries on a little
      go(Math.round(at - Math.max(-4, Math.min(4, coast))));
    } else if (e.type === "pointerup" && d.page) show(pages.indexOf(d.page));
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  // A link opens only from the middle page, and never at the end of a drag. (detail 0 is the keyboard.)
  stage.addEventListener("click", e => { if (e.detail && !follow && e.target.closest("a")) e.preventDefault(); });

  // Sideways trackpad scrolling turns the wheel; normal up and down scrolling is left alone.
  let rest = 0;
  stage.addEventListener("wheel", e => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    cancelAnimationFrame(frame); frame = 0;
    at = goal = at + e.deltaX / perPage();
    draw();
    clearTimeout(rest);
    rest = setTimeout(() => go(Math.round(at)), 120);
  }, { passive: false });

  new ResizeObserver(() => { pageWidth = pages[0].offsetWidth; draw(); }).observe(stage);
})();
