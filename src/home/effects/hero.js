// Hero: slow blue light with a little orange in it, painted very small and stretched.
// The pointer stirs it. "People" warms it, "data" cools it.
export function hero({ all, one, on, onTheme, isDark, later, loop, still, clamp, off }) {
  const hero = one(".hero");
  contactIcons(hero, { all, one, on, later, still, off });
  const cv = one(".glow", hero),
    g = cv.getContext("2d"),
    gr = one(".grain", hero),
    dd = one(".dd", hero),
    pp = one(".pp", hero);
  let C = 0,
    R = 0,
    im,
    U,
    V,
    T,
    last = 0,
    clock = 8,
    w = 0.5,
    tw = 0.5,
    px = 0,
    py = 0,
    seen = true,
    drawn = 0;
  const N = new Float32Array(65536);
  let seed = 7;
  for (let i = 0; i < 65536; i++) {
    seed = (seed * 16807) % 2147483647;
    N[i] = seed / 2147483647;
  }
  const noise = (x, y) => {
    const i = Math.floor(x),
      j = Math.floor(y);
    let a = x - i,
      b = y - j;
    a = a * a * (3 - 2 * a);
    b = b * b * (3 - 2 * b);
    const k = (m, n) => N[((n & 255) << 8) | (m & 255)],
      p = k(i, j),
      r = k(i, j + 1);
    return (p + (k(i + 1, j) - p) * a) * (1 - b) + (r + (k(i + 1, j + 1) - r) * a) * b;
  };
  const COOL = [
      [0, 3, 7, 24],
      [0.24, 9, 22, 66],
      [0.46, 24, 55, 150],
      [0.66, 37, 99, 235],
      [0.84, 72, 146, 255],
      [1, 165, 214, 255],
    ],
    WARM = [
      [0, 3, 7, 24],
      [0.24, 9, 22, 66],
      [0.46, 27, 58, 160],
      [0.62, 44, 92, 228],
      [0.74, 142, 140, 214],
      [0.86, 246, 168, 96],
      [1, 255, 200, 110],
    ],
    lut = new Float32Array(768),
    hot = new Float32Array(768);
  const pick = (S, t, c) => {
    let i = 1;
    while (i < S.length - 1 && S[i][0] < t) i++;
    const a = S[i - 1],
      b = S[i],
      k = (t - a[0]) / (b[0] - a[0]);
    return a[c] + (b[c] - a[c]) * k;
  };
  for (let i = 0; i < 256; i++)
    for (let c = 0; c < 3; c++) {
      lut[i * 3 + c] = pick(COOL, i / 255, c + 1);
      hot[i * 3 + c] = pick(WARM, i / 255, c + 1);
    }
  const size = () => {
    const W = Math.max(1, hero.offsetWidth),
      H = hero.offsetHeight;
    C = clamp(Math.round(W / 8), 72, 200);
    R = Math.round((C * H) / W);
    cv.width = C;
    cv.height = R;
    im = g.createImageData(C, R);
    U = new Float32Array(C * R);
    V = new Float32Array(C * R);
    T = new Float32Array(C * R);
    const d = Math.min(1.5, window.devicePixelRatio || 1);
    gr.width = W * d;
    gr.height = H * d;
    const s = document.createElement("canvas");
    s.width = s.height = 200;
    const x = s.getContext("2d"),
      m = x.createImageData(200, 200);
    for (let i = 0; i < 160000; i += 4) {
      const n = N[(i * 7 + 13) & 65535] * 255;
      m.data[i] = m.data[i + 1] = m.data[i + 2] = n;
      m.data[i + 3] = 255;
    }
    x.putImageData(m, 0, 0);
    const c = gr.getContext("2d");
    c.fillStyle = c.createPattern(s, "repeat");
    c.fillRect(0, 0, gr.width, gr.height);
  };
  const paint = () => {
    const D = im.data,
      t = clock,
      z = C < 100 ? 2.1 / C : 3.1 / C,
      mx = C / 2,
      my = R * 0.47,
      small = C < 100,
      sx = C * (small ? 0.8 : 0.28),
      sy = R * (small ? 0.26 : 0.24),
      deep = small ? 0.66 : 0.55,
      lift = isDark() ? 0 : 0.62;
    for (let j = 0; j < R; j++)
      for (let i = 0; i < C; i++) {
        const k = j * C + i,
          x = (i - U[k]) * z,
          y = (j - V[k]) * z,
          a = noise(x * 1.1 + t * 0.09, y * 0.9 - t * 0.07),
          b = noise(x * 1.9 + a * 2.3 - t * 0.05 + 40, y * 0.75 + a * 1.1 + t * 0.11 + 9);
        let v = (b * 0.72 + a * 0.38 - 0.2) * 1.42;
        v += T[k];
        const ex = (i - mx) / sx,
          ey = (j - my) / sy;
        v *= 1 - deep * Math.exp(-(ex * ex + ey * ey) * 0.8);
        const s = clamp((j / R - 0.66) / 0.26, 0, 1);
        v += (Math.max(v, 0.9) - v) * s * lift;
        const n = clamp((v * 255) | 0, 0, 255) * 3,
          o = k * 4,
          e = clamp(
            (noise(x * 0.8 - t * 0.04 + 80, y * 0.6 + t * 0.05 + 30) - 0.5) * 2.6 +
              (w - 0.5) * 3 +
              0.55,
            0,
            1,
          );
        const mid = e * (1 - e) * clamp(v * 3 - 2.1, 0, 1);
        D[o] = lut[n] + (hot[n] - lut[n]) * e + 40 * mid;
        D[o + 1] = lut[n + 1] + (hot[n + 1] - lut[n + 1]) * e - 60 * mid;
        D[o + 2] = lut[n + 2] + (hot[n + 2] - lut[n + 2]) * e;
        D[o + 3] = 255;
      }
    g.putImageData(im, 0, 0);
  };
  const run = loop((now) => {
    if (now - drawn < 24) return seen;
    drawn = now;
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    clock += dt;
    w += (tw - w) * (1 - Math.exp(-dt * 3));
    const f = Math.exp(-dt * 1.5),
      h = Math.exp(-dt * 1.1);
    for (let i = 0; i < U.length; i++) {
      U[i] *= f;
      V[i] *= f;
      T[i] *= h;
    }
    paint();
    return seen;
  });
  const stir = (x, y, dx, dy, heat) => {
    const r = C * (C < 100 ? 0.16 : 0.1),
      a = Math.max(0, (x - r * 2) | 0),
      b = Math.min(C, (x + r * 2) | 0),
      c = Math.max(0, (y - r * 2) | 0),
      d = Math.min(R, (y + r * 2) | 0);
    for (let j = c; j < d; j++)
      for (let i = a; i < b; i++) {
        const e = Math.exp(-((i - x) ** 2 + (j - y) ** 2) / (r * r)),
          k = j * C + i;
        U[k] = clamp(U[k] + dx * e, -r * 1.6, r * 1.6);
        V[k] = clamp(V[k] + dy * e, -r * 1.6, r * 1.6);
        T[k] = Math.min(0.42, T[k] + heat * e);
      }
  };
  on(hero, "pointermove", (e) => {
    if (still) return;
    const b = hero.getBoundingClientRect(),
      x = ((e.clientX - b.left) / b.width) * C,
      y = ((e.clientY - b.top) / b.height) * R,
      dx = x - px,
      dy = y - py;
    px = x;
    py = y;
    if (Math.hypot(dx, dy) > C * 0.3) return;
    stir(x, y, dx * 0.75, dy * 0.75, Math.min(0.05, Math.hypot(dx, dy) * 0.012));
  });
  on(hero, "pointerdown", (e) => {
    if (still) return;
    const b = hero.getBoundingClientRect();
    px = ((e.clientX - b.left) / b.width) * C;
    py = ((e.clientY - b.top) / b.height) * R;
    stir(px, py, 0, 0, 0.4);
  });
  let n = 0;
  const mode = (m) => {
    n++;
    tw = m === "dd" ? 0 : m === "pp" ? 1 : 0.5;
    dd.classList.toggle("on", m === "dd");
    pp.classList.toggle("on", m === "pp");
    hero.dataset.mode = m;
    if (still) {
      w = tw;
      paint();
    }
  };
  for (const [b, m] of [
    [dd, "dd"],
    [pp, "pp"],
  ]) {
    on(b, "pointerenter", (e) => {
      if (e.pointerType === "mouse") mode(m);
    });
    on(b, "pointerleave", (e) => {
      if (e.pointerType === "mouse") mode("");
    });
    on(b, "focus", () => mode(m));
    on(b, "blur", () => mode(""));
    on(b, "click", () => {
      mode(m);
      const k = n;
      later(() => {
        if (k === n && !b.matches(":hover")) mode("");
      }, 4000);
    });
  }
  if (window.IntersectionObserver) {
    const nav = new IntersectionObserver(
      (r) => {
        document.documentElement.dataset.heroTop =
          r[0].isIntersecting && r[0].intersectionRatio > 0.98 ? "1" : "";
      },
      { rootMargin: "-90px 0px 400px 0px", threshold: [0, 0.98, 1] },
    );
    nav.observe(one("h1", hero));
    off.push(() => {
      nav.disconnect();
      delete document.documentElement.dataset.heroTop;
    });
  }
  on(window, "resize", () => {
    size();
    paint();
  });
  size();
  paint();
  if (still) {
    onTheme(paint);
    return;
  }
  if (window.IntersectionObserver) {
    const io = new IntersectionObserver((r) => {
      seen = r[0].isIntersecting;
      if (seen) {
        last = performance.now();
        run();
      }
    });
    io.observe(hero);
    off.push(() => io.disconnect());
  } else run();
}

// LinkedIn, email and call. They overlap, and the one you hover opens to say its name.
function contactIcons(hero, { all, one, on, later, still, off }) {
  const dk = one(".dk", hero),
    ds = all(".d", dk),
    mail = one("[data-mail]", dk);
  on(mail, "click", async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(mail.dataset.mail);
      ok = true;
    } catch {
      /* clipboard unavailable: show the address instead */
    }
    const l = one(".l", mail);
    if (!ok) {
      l.textContent = mail.dataset.mail;
      mail.setAttribute("aria-label", mail.dataset.mail);
      return;
    }
    ds.forEach((d) => d.classList.remove("op"));
    mail.classList.add("ok");
    l.textContent = "Email copied";
    mail.setAttribute("aria-label", "Email copied");
    later(() => {
      mail.classList.remove("ok");
      l.textContent = "Copy email";
      mail.setAttribute("aria-label", "Copy email");
    }, 1900);
  });
  // Overlapping icons open on hover. A finger can't hover, so there they take turns.
  if (still || (matchMedia("(hover: hover)").matches && dk.offsetWidth > 760)) return;
  let n = -1,
    seen = false;
  const turn = () => {
    if (seen && !mail.classList.contains("ok")) {
      n = (n + 1) % ds.length;
      ds.forEach((d, i) => d.classList.toggle("op", i === n));
    } else ds.forEach((d) => d.classList.remove("op"));
    later(turn, 2400);
  };
  later(turn, 900);
  const io = new IntersectionObserver((r) => {
    seen = r[0].isIntersecting;
  });
  io.observe(dk);
  off.push(() => io.disconnect());
}
