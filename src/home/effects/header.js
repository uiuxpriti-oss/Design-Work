// The icon menu: the name under the icon you point at, and small light bars that follow it.
export function header(sec, { all, one, on, off, still, onTheme, loop }) {
  const canHover = matchMedia("(hover: hover)").matches;
  const wrap = one(".sh-wrap");
  const dock = one(".sh-dock");
  const tip = one(".sh-tip");
  const word = one("span", tip);
  const items = all(".sh-row > *");
  const more = items[items.length - 1];
  const middle = (el) => el.offsetLeft + el.offsetWidth / 2;
  const current = () => items.find((el) => el.hasAttribute("aria-current")) || items[0];

  // Name
  let named = null;
  let timer = 0;
  const say = (el) => {
    clearTimeout(timer);
    if (!el || more.getAttribute("aria-expanded") === "true") {
      named = null;
      tip.classList.remove("is-on");
      return;
    }
    if (!named) tip.classList.add("is-fresh");
    named = el;
    word.textContent = el.getAttribute("aria-label");
    tip.style.setProperty("--tip", `${word.offsetWidth}px`);
    tip.style.transform = `translateX(${middle(el)}px)`;
    void tip.offsetWidth;
    tip.classList.remove("is-fresh");
    tip.classList.add("is-on");
  };
  off.push(() => clearTimeout(timer));

  // Light bars
  const canvas = one("canvas", dock);
  const ctx = canvas.getContext("2d");
  let goal = current();
  let width = 0;
  let height = 0;
  let x = null;
  let time = 0;
  let last = 0;
  let seen = true;
  let color = "37, 99, 235";
  const readColor = () => {
    color = getComputedStyle(sec).getPropertyValue("--sh-bars").trim() || color;
  };
  const draw = (now) => {
    const dt = last ? Math.min(0.04, (now - last) / 1000) : 0;
    last = now;
    time += dt;
    const to = middle(goal);
    x = x === null || still ? to : x + (to - x) * (1 - Math.exp(-dt * 9));
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i * 6 < width; i++) {
      const at = i * 6 + 1.5;
      const far = (at - x) / 20;
      const near = Math.exp(-far * far);
      const tall = near * 19 * (0.72 + 0.28 * Math.sin(i * 1.9 + time * 1.7));
      if (tall < 0.6) continue;
      const fill = ctx.createLinearGradient(0, height, 0, height - tall);
      fill.addColorStop(0, `rgba(${color}, ${(near * 0.62).toFixed(3)})`);
      fill.addColorStop(1, `rgba(${color}, 0)`);
      ctx.fillStyle = fill;
      ctx.fillRect(at, height - tall, 3.4, tall);
    }
    return seen && !still;
  };
  const start = loop(draw);
  const point = (el) => {
    goal = el;
    start();
  };
  const fit = () => {
    const d = Math.min(2, devicePixelRatio || 1);
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;
    canvas.width = width * d;
    canvas.height = height * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    x = null;
    start();
  };

  items.forEach((el) => {
    on(el, "pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      say(el);
      point(el);
    });
    on(el, "focus", () => {
      if (!sec.classList.contains("by-tab")) return;
      say(el);
      point(el);
    });
    on(el, "blur", () => say(null));
    on(el, "click", () => {
      if (el === more) {
        say(null);
        return;
      }
      say(el);
      // On a touch screen the name shows for a moment.
      if (!canHover) timer = setTimeout(() => say(null), 1400);
    });
  });
  on(wrap, "pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
    say(null);
    point(current());
  });
  all(".sh-glass").forEach((el) =>
    on(el, "pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", `${e.clientX - r.left}px`);
      el.style.setProperty("--gy", `${e.clientY - r.top}px`);
    }),
  );

  // The page, the theme or the hero behind changed
  const refresh = () => {
    readColor();
    if (!canHover || !wrap.matches(":hover")) goal = current();
    start();
  };
  const page = new MutationObserver(refresh);
  page.observe(one(".sh-row"), { attributes: true, subtree: true, attributeFilter: ["aria-current"] });
  const hero = new MutationObserver(refresh);
  hero.observe(document.documentElement, { attributes: true, attributeFilter: ["data-hero-top"] });
  onTheme(refresh);
  on(document, "visibilitychange", () => {
    seen = !document.hidden;
    if (seen) start();
  });
  const size = new ResizeObserver(fit);
  size.observe(canvas);
  off.push(() => {
    page.disconnect();
    hero.disconnect();
    size.disconnect();
  });
  readColor();
  fit();
}
