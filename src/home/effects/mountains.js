// The About page's hero: three mountain ranges made of light bars. The light in the sky follows the pointer.
const wave = (v) => Math.abs((((v % 2) + 2) % 2) - 1);
const ridge = (v, s) =>
  0.58 * wave(v * 0.9 + s) +
  0.27 * wave(v * 2.3 + s * 1.7) +
  0.1 * wave(v * 5.1 + s * 3.1) +
  0.05 * Math.sin(v * 17 + s);

// Far to near: colour, strength, height as a share of the hero
const LIGHT = [
  ["147,197,253", 0.62, 0.34],
  ["59,130,246", 0.78, 0.27],
  ["23,52,150", 1, 0.19],
];
const DARK = [
  ["96,150,255", 0.34, 0.34],
  ["59,118,246", 0.6, 0.27],
  ["30,64,175", 1, 0.19],
];

export function mountains(sec, { one, on, onTheme, loop, still, isDark, off }) {
  const canvas = one("canvas", sec);
  const ctx = canvas.getContext("2d");
  let W = 0,
    H = 0,
    pointer = null,
    x = null,
    y = 0,
    time = 0,
    last = 0,
    seen = false,
    rise = still ? 1 : 0;

  const size = () => {
    const d = Math.min(2, window.devicePixelRatio || 1);
    W = sec.offsetWidth;
    H = sec.offsetHeight;
    canvas.width = W * d;
    canvas.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };

  const sky = (dark, small) => {
    const r = small ? 260 : 470;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const stops = dark
      ? [[0, "rgba(147,197,253,.42)"], [0.25, "rgba(59,130,246,.26)"], [1, "rgba(59,130,246,0)"]]
      : [[0, "rgba(96,165,250,.5)"], [0.25, "rgba(147,197,253,.36)"], [1, "rgba(191,219,254,0)"]];
    stops.forEach(([at, c]) => g.addColorStop(at, c));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  };

  const draw = (dt) => {
    time += dt;
    rise += (1 - rise) * (1 - Math.exp(-dt * 1.6));
    const dark = isDark(),
      small = W < 700;
    const to = pointer || [W * (0.5 + 0.3 * Math.sin(time * 0.13 + 0.6)), H * 0.5];
    if (x === null) [x, y] = to;
    const ease = 1 - Math.exp(-dt * 3.2);
    x += (to[0] - x) * ease;
    y += (Math.min(H * 0.72, to[1]) - y) * ease;

    ctx.clearRect(0, 0, W, H);
    sky(dark, small);

    const lean = pointer ? x / W - 0.5 : 0,
      gap = small ? 9 : 13,
      bar = small ? 6 : 9,
      span = small ? 300 : 560;
    (dark ? DARK : LIGHT).forEach(([c, strength, tall], j) => {
      for (let i = -1; i * gap < W + gap; i++) {
        const bx = i * gap + (j * gap) / 3;
        const n = ridge((bx + lean * (j + 1) * 46 + time * (j + 1) * 3.2) / span, j * 1.37 + 0.35);
        const near = Math.exp(-(((bx - x) / (small ? 60 : 120)) ** 2));
        const top = H - (H * tall * (0.5 + n) * rise + near * 12 * (j + 1));
        const g = ctx.createLinearGradient(0, top, 0, H);
        g.addColorStop(0, `rgba(${c},${Math.min(1, strength * (0.62 + near * 0.38)).toFixed(3)})`);
        g.addColorStop(1, `rgba(${c},${(strength * (j === 2 ? 0.96 : 0.16)).toFixed(3)})`);
        ctx.fillStyle = g;
        ctx.fillRect(bx, top, bar, H - top);
      }
    });
  };

  const start = loop((now) => {
    if (!seen) return false;
    draw(Math.min(0.04, Math.max(0, (now - last) / 1000)));
    last = now;
    return true;
  });

  on(sec, "pointermove", (e) => {
    const r = sec.getBoundingClientRect();
    pointer = [e.clientX - r.left, e.clientY - r.top];
    if (still) {
      x = null;
      draw(0);
    }
  });
  on(sec, "pointerleave", () => {
    pointer = null;
  });
  const resized = new ResizeObserver(() => {
    if (sec.offsetWidth === W && sec.offsetHeight === H) return;
    size();
    draw(0);
  });
  resized.observe(sec);
  const view = new IntersectionObserver((r) => {
    seen = r[0].isIntersecting;
    if (!seen || still) return;
    last = performance.now();
    start();
  });
  view.observe(sec);
  onTheme(() => draw(0));
  off.push(() => {
    resized.disconnect();
    view.disconnect();
  });
  size();
  draw(0);
}

// "Right now": one thing after the other lights up. Pointing at one holds the light there.
export function rightNow(list, { all, on, still, off }) {
  const items = all("li", list);
  let at = 0,
    held = false;
  const show = (i) => {
    at = i;
    items.forEach((el, k) => el.classList.toggle("is-on", k === i));
  };
  items.forEach((el, i) => {
    on(el, "pointerenter", () => {
      held = true;
      show(i);
    });
    on(el, "pointerleave", () => {
      held = false;
    });
  });
  // No dot after the last word of a line
  const lines = new ResizeObserver(() =>
    items.forEach((el, i) =>
      el.classList.toggle("is-end", !!items[i + 1] && items[i + 1].offsetTop > el.offsetTop),
    ),
  );
  lines.observe(list);
  off.push(() => lines.disconnect());
  show(0);
  if (still) return;
  const id = setInterval(() => !held && show((at + 1) % items.length), 2200);
  off.push(() => clearInterval(id));
}
