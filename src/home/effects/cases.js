// Case studies: cards rise in, columns drift apart while scrolling, open projects show real
// screens on hover, and a small label follows the mouse.
export function cases(sec, { all, one, on, later, loop, still, clamp, off }) {
  const grid = one(".cq-grid", sec),
    items = all("li", grid),
    hint = one(".cq-hint", sec),
    hintLock = one("i", hint),
    hintText = one("span", hint),
    touch = matchMedia("(hover: none)").matches;

  // Real screens, one after another, then back to the cover.
  let card = null,
    turn = 0;
  const play = (el) => {
    const screens = all(".cq-screen", el);
    if (!screens.length) return;
    const mine = ++turn;
    let i = -1;
    const step = () => {
      if (mine !== turn) return;
      i = (i + 1) % (screens.length + 1);
      screens.forEach((s, k) => s.classList.toggle("on", k === i));
      later(step, i === screens.length ? 1100 : 1700);
    };
    later(step, touch ? 700 : 240);
  };
  const enter = (el) => {
    if (card === el) return;
    turn++;
    if (card) all(".cq-screen", card).forEach((s) => s.classList.remove("on"));
    card = el;
    if (el) play(el);
  };

  let x = 0,
    y = 0,
    toX = 0,
    toY = 0,
    last = 0;
  const follow = loop((now) => {
    const dt = Math.min(0.04, (now - last) / 1000),
      k = still ? 1 : 1 - Math.exp(-dt * 11);
    last = now;
    x += (toX - x) * k;
    y += (toY - y) * k;
    hint.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    return hint.classList.contains("on") || Math.hypot(toX - x, toY - y) > 0.5;
  });
  const hideHint = () => hint.classList.remove("on");
  on(grid, "pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const pic = e.target.closest(".cq-pic");
    enter(e.target.closest(".cq-card"));
    const r = sec.getBoundingClientRect();
    toX = e.clientX - r.left + 16;
    toY = e.clientY - r.top + 18;
    if (pic) {
      if (!hint.classList.contains("on")) {
        x = toX;
        y = toY;
      }
      const locked = pic.classList.contains("is-locked");
      hintLock.hidden = !locked;
      hintText.textContent = locked ? "Password needed" : "Open case study";
    }
    hint.classList.toggle("on", !!pic);
    last = performance.now();
    follow();
  });
  on(grid, "pointerleave", () => {
    enter(null);
    hideHint();
  });
  items.forEach((li) => {
    on(li, "focusin", (e) => {
      if (li.matches(".cq-card") && e.target.matches(":focus-visible")) enter(li);
    });
    on(li, "focusout", () => {
      if (card === li) enter(null);
    });
  });

  // Columns: a small step between them, and a slow drift while scrolling.
  let cols = 3,
    waiting = false;
  const place = () => {
    const steps = cols === 3 ? [44, 0, 88] : cols === 2 ? [0, 56] : [0],
      drift = cols > 1 && !still ? [0.05, 0, 0.085] : [0, 0, 0],
      half = innerHeight / 2,
      top = grid.getBoundingClientRect().top - grid.offsetTop;
    items.forEach((li, i) => {
      const c = i % cols,
        from = clamp(li.offsetTop + top + 200 - half, -innerHeight, innerHeight);
      li.style.setProperty("--y", `${(steps[c] + from * drift[c]).toFixed(1)}px`);
    });
  };
  on(
    window,
    "scroll",
    () => {
      hideHint();
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(() => {
        waiting = false;
        place();
      });
    },
    { passive: true },
  );
  const ro = new ResizeObserver(() => {
    cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    place();
  });
  ro.observe(grid);
  off.push(() => ro.disconnect());

  const inner = all(".cq-in", sec);
  if (still) {
    inner.forEach((el) => el.classList.add("sn"));
    return;
  }
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        seen.unobserve(target);
        later(() => target.classList.add("sn"), (items.indexOf(target.parentNode) % cols) * 90);
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  inner.forEach((el) => seen.observe(el));
  off.push(() => seen.disconnect());

  // On a phone there is no hover, so the card in the middle of the screen plays.
  if (touch) {
    const middle = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          const li = target.closest(".cq-card");
          if (isIntersecting) enter(li);
          else if (card === li) enter(null);
        }),
      { rootMargin: "-42% 0px -42% 0px" },
    );
    all(".cq-pic", sec).forEach((el) => middle.observe(el));
    off.push(() => middle.disconnect());
  }
}
