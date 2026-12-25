// My approach: tangled lines that slowly calm down into one.
export function approach(sec, { all, one, on, loop, still, clamp, off }) {
  const th = one(".th", sec),
    cv = one("canvas", sec),
    g = cv.getContext("2d"),
    ol = one("ol", sec),
    li = all("li", sec),
    S = 38,
    rnd = (n) => {
      const v = Math.sin(n * 91.7 + 4.1) * 43758.5453;
      return v - Math.floor(v);
    },
    L = Array.from({ length: S }, (_, i) => ({
      a: 5 + rnd(i) * 9,
      b: 13 + rnd(i + 50) * 15,
      c: 9 + rnd(i + 90) * 13,
      p: rnd(i + 130) * 6.283,
      q: rnd(i + 170) * 6.283,
      r: rnd(i + 210) * 6.283,
      k: 0.55 + rnd(i + 250) * 0.6,
    })),
    COL = ["#1E3A8A", "#2563EB", "#3B82F6", "#60A5FA", "#93C5FD"];
  let W = 0,
    H = 0,
    up = false,
    t = 0,
    last = 0,
    grow = still ? 1 : 0,
    seen = false,
    hand = 0,
    th2 = 0,
    mu = 0.5,
    gu = 0.5;
  const draw = () => {
    const len = up ? H : W,
      mid = up ? W * 0.5 : H * 0.52,
      amp = up ? W * 0.4 : H * 0.43,
      a0 = up ? 0 : -30,
      a1 = up ? H - 110 : W - Math.max(20, Math.min(80, W * 0.055)),
      n = up ? 150 : 190;
    g.clearRect(0, 0, W, H);
    g.lineWidth = up ? 1 : 1.25;
    g.lineJoin = "round";
    L.forEach((l, i) => {
      g.beginPath();
      const end = clamp(grow * 1.25 - (i / S) * 0.25, 0, 1);
      for (let j = 0; j <= n * end; j++) {
        const u = j / n,
          f = clamp(1 - u / 0.86, 0, 1),
          e = f * f * (3 - 2 * f) * (1 - 0.9 * hand * Math.exp(-(((u - gu) / 0.1) ** 2))),
          v =
            mid +
            amp *
              l.k *
              e *
              (Math.sin(u * l.a + l.p + t * 0.35) * 0.62 +
                Math.sin(u * l.b + l.q - t * 0.5) * 0.38),
          x = a0 + (a1 - a0) * u + e * len * 0.045 * Math.sin(u * l.c * 1.7 + l.r + t * 0.3);
        if (up) j ? g.lineTo(v, x) : g.moveTo(v, x);
        else j ? g.lineTo(x, v) : g.moveTo(x, v);
      }
      g.globalAlpha = i === 7 ? 1 : 0.62;
      g.strokeStyle = i === 7 ? "#FFB224" : COL[i % 5];
      g.stroke();
    });
    g.globalAlpha = clamp(grow * 6 - 5, 0, 1);
    g.fillStyle = "#2563EB";
    g.beginPath();
    g.arc(up ? mid : a1, up ? a1 : mid, 7 + (still ? 0 : Math.sin(t * 1.6) * 0.8), 0, 7);
    g.fill();
    g.globalAlpha = 1;
  };
  const size = () => {
    up = window.innerWidth < 761 || sec.offsetWidth < 761;
    W = cv.offsetWidth;
    H = cv.offsetHeight;
    const d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * d;
    cv.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    draw();
  };
  const run = loop((n) => {
    const dt = Math.min(0.05, Math.max(0, (n - last) / 1000));
    last = n;
    t += dt;
    if (seen) grow = Math.min(1, grow + dt / 2.2);
    hand += (th2 - hand) * (1 - Math.exp(-dt * 4));
    gu += (mu - gu) * (1 - Math.exp(-dt * 7));
    draw();
    return seen;
  });
  on(th, "pointermove", (e) => {
    const r = th.getBoundingClientRect();
    mu = up ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width;
    if (!still) th2 = 1;
    if (e.pointerType !== "mouse") return;
    ol.classList.add("pick");
    const k = clamp(Math.floor(mu * 5), 0, 4);
    li.forEach((l, i) => l.classList.toggle("on", i === k));
  });
  on(th, "pointerleave", () => {
    th2 = 0;
    ol.classList.remove("pick");
  });
  size();
  on(window, "resize", size);
  if (still) return;
  const io = new IntersectionObserver(
    (r) => {
      seen = r[0].isIntersecting;
      if (seen) {
        last = performance.now();
        run();
      }
    },
    { rootMargin: "-60px" },
  );
  io.observe(cv);
  off.push(() => io.disconnect());
}
