// Footer: soft blue light bars that rise under the pointer. The button copies the email.
export function footer(sec, { one, on, later, loop, still, off }) {
  const at = (e, el) => {
    const r = el.getBoundingClientRect(),
      z = r.width / el.offsetWidth || 1;
    return [(e.clientX - r.left) / z, (e.clientY - r.top) / z];
  };
  const copy = async (t) => {
      try {
        await navigator.clipboard.writeText(t);
        return true;
      } catch {
        return false;
      }
    },
    watch = (el, start, stop) => {
      const io = new IntersectionObserver(
        (r) => {
          r[0].isIntersecting ? start() : stop();
        },
        { threshold: 0.15 },
      );
      io.observe(el);
      off.push(() => io.disconnect());
    };
  const cp = one("[data-cp]", sec);
  if (cp) {
    const t = cp.textContent;
    on(cp, "click", async () => {
      if (await copy(t)) {
        cp.textContent = "Email copied";
        later(() => {
          cp.textContent = t;
        }, 1800);
      } else {
        const s = window.getSelection(),
          r = document.createRange();
        r.selectNodeContents(cp);
        s.removeAllRanges();
        s.addRange(r);
      }
    });
  }
  let seen = false,
    last = 0,
    t = 0;
  const step = (n) => {
    const dt = Math.min(0.05, Math.max(0, (n - last) / 1000));
    last = n;
    t += dt;
    return dt;
  };
  const fit = (cv, g) => {
    const w = cv.offsetWidth,
      h = cv.offsetHeight,
      d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = w * d;
    cv.height = h * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    return [w, h];
  };
  const play = (el, tick) => {
    if (still) return;
    const run = loop((n) => {
      tick(step(n));
      return seen;
    });
    watch(
      el,
      () => {
        seen = true;
        last = performance.now();
        run();
      },
      () => {
        seen = false;
      },
    );
  };
  const mouse = (el, f, out) => {
    on(el, "pointermove", (e) => {
      if (e.pointerType === "mouse" && !still) f(...at(e, el));
    });
    on(el, "pointerleave", out);
  };
  const cv = one(".bg", sec),
    g = cv.getContext("2d");
  let W = 0,
    H = 0,
    n = 0,
    bw = 0,
    h = [],
    mx = 0,
    k = 0,
    kt = 0,
    up = still ? 1 : 0;
  const draw = (dt) => {
    g.clearRect(0, 0, W, H);
    const low = W < 761 ? 190 : 104;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n,
        c = Math.abs(u - 0.5) * 2,
        x = i * bw,
        dx = (x + bw / 2 - mx) / (W * 0.1 + 40),
        to =
          low +
          (H - low) *
            up *
            Math.min(
              1,
              0.2 +
                0.34 * Math.pow(c, 1.7) +
                0.1 * Math.sin(u * 9 + t * 0.6) +
                0.07 * Math.sin(u * 17 - t * 0.45) +
                0.42 * k * Math.exp(-dx * dx),
            );
      h[i] = dt < 0 ? to : h[i] + (to - h[i]) * (1 - Math.exp(-dt * 5));
      const y = H - h[i],
        q = g.createLinearGradient(0, y, 0, H);
      q.addColorStop(0, "rgba(147,197,253,0)");
      q.addColorStop(0.22, "rgba(147,197,253,.55)");
      q.addColorStop(0.5, "#3B82F6");
      q.addColorStop(Math.max(0.55, 1 - (low * 0.92) / h[i]), "#1D4ED8");
      q.addColorStop(1, "#12266B");
      g.fillStyle = q;
      g.fillRect(x, y, bw + 0.5, h[i]);
      const o =
        Math.max(0, 1 - Math.abs(u - 0.82) * 7) * 0.5 +
        Math.max(0, 1 - Math.abs(u - 0.13) * 9) * 0.35;
      if (o > 0.01) {
        const w = g.createLinearGradient(0, y, 0, y + h[i] * 0.62);
        w.addColorStop(0, "rgba(255,178,36,0)");
        w.addColorStop(0.4, "rgba(255,184,96," + o + ")");
        w.addColorStop(1, "rgba(255,178,36,0)");
        g.fillStyle = w;
        g.fillRect(x, y, bw + 0.5, h[i]);
      }
      const s = g.createLinearGradient(x, 0, x + bw, 0);
      s.addColorStop(0, "rgba(255,255,255,.26)");
      s.addColorStop(0.5, "rgba(255,255,255,0)");
      s.addColorStop(1, "rgba(8,20,70,.16)");
      g.globalCompositeOperation = "source-atop";
      g.fillStyle = s;
      g.fillRect(x, y, bw + 0.5, h[i]);
      g.globalCompositeOperation = "source-over";
    }
    const z = g.createLinearGradient(0, H - low * 1.5, 0, H);
    z.addColorStop(0, "rgba(18,38,107,0)");
    z.addColorStop(0.5, "rgba(18,38,107,.72)");
    z.addColorStop(1, "#12266B");
    g.fillStyle = z;
    g.fillRect(0, H - low * 1.5, W, low * 1.5);
  };
  const size = () => {
    [W, H] = fit(cv, g);
    n = Math.round(W / (W < 761 ? 30 : 48));
    bw = W / n;
    h = Array(n).fill(0);
    draw(still || up > 0.5 ? -1 : 0.001);
  };
  size();
  on(window, "resize", size);
  play(sec, (dt) => {
    up += (1 - up) * (1 - Math.exp(-dt * 2));
    k += (kt - k) * (1 - Math.exp(-dt * 4));
    draw(dt);
  });
  mouse(
    sec,
    (x) => {
      mx = x;
      kt = 1;
    },
    () => {
      kt = 0;
    },
  );
}
