// Skills: tags on the left, a glass ring of tools on the right. The ring keeps turning
// slowly and the tag that matches it lights up. Tapping a tag turns the ring to its tools.
export function skills(sec, { all, one, on, later, loop, still, clamp, off }) {
  const wrap = one(".wrp", sec),
    row = one(".row", sec),
    stage = one(".stage", sec),
    words = all(".wd", sec),
    n = words.length,
    uses = words.map((w) => w.dataset.u.split(",")),
    U = Math.PI * 2;
  const T = {};
  all(".tl", sec).forEach((e) => {
    T[e.dataset.n] = e;
  });
  const cur = { x: -999, y: -999, on: false, el: null };
  let p = 0,
    base = 0,
    now = -1,
    W = 0,
    H = 0,
    M = false,
    seen = false,
    last = 0,
    t = 0,
    touched = false,
    toured = false,
    turn = null,
    pull = null,
    far = 0,
    spun = 0,
    grain = null,
    quiet = 0,
    drift = 0,
    grip = 0,
    over = false,
    lastp = 0;
  const mod = (k) => ((k % n) + n) % n,
    ease = (r, dt) => 1 - Math.exp(-r * dt),
    smooth = (x) => {
      x = clamp(x, 0, 1);
      return x * x * (3 - 2 * x);
    };
  const at = (e) => {
    const r = stage.getBoundingClientRect(),
      k = r.width / stage.offsetWidth || 1;
    return [(e.clientX - r.left) / k, (e.clientY - r.top) / k];
  };
  const near = (k) => {
    let d = mod(k - base);
    if (d > n / 2) d -= n;
    return base + d;
  };
  const mine = () => {
    touched = true;
  };
  const go = (k) => {
    base = near(k);
    quiet = t + 3.2;
    if (still) {
      p = base;
      tick(9);
    }
  };
  const name = (k) => {
    if (k === now) return;
    now = k;
    words.forEach((w, i) => {
      w.classList.toggle("on", i === k);
      w.setAttribute("aria-pressed", i === k);
    });
    Object.keys(T).forEach((q) => {
      const u = uses[k].includes(q);
      T[q].classList.toggle("use", u);
    });
    if (A.pick) A.pick(uses[k]);
  };
  const put = (e, x, y, sx, sy, a) => {
    e.style.transform =
      "translate(" +
      x.toFixed(2) +
      "px," +
      y.toFixed(2) +
      "px)" +
      (a ? " rotate(" + a.toFixed(3) + "rad)" : "") +
      " scale(" +
      sx.toFixed(3) +
      "," +
      sy.toFixed(3) +
      ")";
  };
  const tick = (dt) => {
    if (!im) return;
    if (A.auto && !still) {
      const rest = turn || quiet > t || sec.querySelector(".wd:focus-visible") || cur.el || over;
      drift += ((rest ? 0 : 1) - drift) * ease(rest ? 6 : 1.6, dt);
      base += A.auto(base) * drift * dt;
      grip += ((turn ? 1 : 0) - grip) * ease(9, dt);
    }
    p += (base - p) * (still ? 1 : ease(turn ? 20 : 5.2, dt));
    const speed = (p - lastp) / Math.max(dt, 0.001);
    lastp = p;
    spun += (clamp(speed, -6, 6) - spun) * ease(8, dt);
    const k0 = Math.round(p),
      f = p - k0;
    name(mod(k0));
    const set = uses[mod(k0)];
    A.tick({
      dt,
      t,
      p,
      f,
      k: mod(k0),
      set,
      c: set.length,
      open: smooth(1 - Math.abs(f) / 0.46),
      speed,
      spun,
      pull,
      cur,
      W,
      H,
      M,
    });
  };
  const run = loop((m) => {
    const dt = Math.min(0.034, Math.max(0.001, (m - last) / 1000));
    last = m;
    t += dt;
    tick(dt);
    if (m - drawn > 45) {
      drawn = m;
      paint();
    }
    return seen;
  });
  const size = () => {
    const w = stage.offsetWidth;
    if (!w || !wrap.offsetWidth || (w === W && stage.offsetHeight === H)) return;
    const first = !W;
    W = w;
    H = stage.offsetHeight;
    M = window.matchMedia("(max-width:760px)").matches;
    ground();
    if (A.size) A.size({ W, H, M, first, grain, bg });
    tick(still ? 9 : 0.001);
  };
  // The hero's slow gradient and its grain, dark under the words and warm low on the right
  const bg = one(".bgc", sec),
    bx = bg.getContext("2d"),
    gr = one(".gra", sec),
    N = new Float32Array(65536);
  let seed = 11,
    C = 0,
    Q = 0,
    im = null,
    drawn = 0;
  for (let i = 0; i < 65536; i++) {
    seed = (seed * 16807) % 2147483647;
    N[i] = seed / 2147483647;
  }
  const noise = (x, y) => {
    const i = Math.floor(x),
      j = Math.floor(y),
      k = (m, q) => N[((q & 255) << 8) | (m & 255)];
    let a = x - i,
      b = y - j;
    a = a * a * (3 - 2 * a);
    b = b * b * (3 - 2 * b);
    return (
      (k(i, j) * (1 - a) + k(i + 1, j) * a) * (1 - b) +
      (k(i, j + 1) * (1 - a) + k(i + 1, j + 1) * a) * b
    );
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
    mixc = (S, v, c) => {
      let i = 1;
      while (i < S.length - 1 && S[i][0] < v) i++;
      const a = S[i - 1],
        b = S[i];
      return a[c] + ((b[c] - a[c]) * (v - a[0])) / (b[0] - a[0]);
    },
    lut = [COOL, WARM].map((S) => {
      const o = new Float32Array(768);
      for (let i = 0; i < 256; i++)
        for (let c = 0; c < 3; c++) o[i * 3 + c] = mixc(S, i / 255, c + 1);
      return o;
    });
  const paint = () => {
    const o = im.data,
      z = (M ? 1.7 : 3) / C,
      q = t * 0.55;
    for (let j = 0; j < Q; j++)
      for (let i = 0; i < C; i++) {
        const u = i / C,
          w = j / Q,
          x = i * z,
          y = j * z,
          a = noise(x * 1.1 + q * 0.09, y * 0.9 - q * 0.07),
          b = noise(x * 1.7 + a * 2.2 - q * 0.05 + 40, y * 0.8 + a * 1.1 + q * 0.1 + 9);
        let v = (b * 0.74 + a * 0.4 - 0.16) * 1.3;
        const cx = M ? 0.5 : A.auto ? 0.84 : 0.71,
          cy = M ? 0.7 : 0.53,
          dl = M ? Math.exp(-((w - 0.24) ** 2) / 0.05) : Math.exp(-((u - 0.12) ** 2) / 0.11),
          dt = Math.exp(-(w * w) / 0.03),
          dc = Math.exp(
            -((u - cx) ** 2) / (M ? 0.14 : A.auto ? 0.06 : 0.05) -
              (w - cy) ** 2 / (M ? 0.035 : A.auto ? 0.2 : 0.08),
          );
        v *= (1 - 0.72 * dl) * (1 - 0.7 * dt);
        v = v * (1 - dc) + Math.min(v, 0.5) * 0.92 * dc;
        const low = smooth((w - 0.72) / 0.3) * (M ? 0.5 : smooth((u - 0.3) / 0.4));
        v += low * 0.26;
        const e = clamp(
            (noise(x * 0.8 - q * 0.04 + 80, y * 0.6 + q * 0.05 + 30) - 0.46) * 2.8 +
              0.35 +
              low * 0.3,
            0,
            1,
          ),
          k = clamp((v * 255) | 0, 0, 255) * 3,
          h = (j * C + i) * 4;
        for (let c = 0; c < 3; c++) o[h + c] = lut[0][k + c] + (lut[1][k + c] - lut[0][k + c]) * e;
        o[h + 3] = 255;
      }
    bx.putImageData(im, 0, 0);
  };
  const ground = () => {
    const w = wrap.offsetWidth,
      h = wrap.offsetHeight,
      d = Math.min(1.5, window.devicePixelRatio || 1);
    C = M ? 48 : 120;
    Q = Math.round((C * h) / w);
    bg.width = C;
    bg.height = Q;
    im = bx.createImageData(C, Q);
    gr.width = w * d;
    gr.height = h * d;
    const s = document.createElement("canvas");
    s.width = s.height = 200;
    const x = s.getContext("2d"),
      m = x.createImageData(200, 200);
    for (let i = 0; i < 160000; i += 4) {
      m.data[i] = m.data[i + 1] = m.data[i + 2] = N[(i * 7 + 13) & 65535] * 255;
      m.data[i + 3] = 255;
    }
    x.putImageData(m, 0, 0);
    const c = gr.getContext("2d");
    c.fillStyle = c.createPattern(s, "repeat");
    c.fillRect(0, 0, gr.width, gr.height);
    grain = s;
    paint();
  };
  const A = ring({ stage, wrap, bg, T, uses, n, mod, one, smooth, off, U });
  if (still) p = base = 4;
  size();
  on(window, "resize", size);
  const wide = new ResizeObserver(size);
  wide.observe(stage);
  off.push(() => wide.disconnect());
  const tour = (k) => {
    if (touched || A.auto) return;
    if (!seen) {
      toured = false;
      return;
    }
    go(k <= n ? k : 4);
    if (k <= n) later(() => tour(k + 1), 2500);
  };
  const io = new IntersectionObserver(
    (r) => {
      seen = r[0].isIntersecting;
      if (!seen || still) return;
      last = performance.now();
      run();
      if (!toured) {
        toured = true;
        later(() => tour(1), 2600);
      }
    },
    { threshold: 0.2 },
  );
  io.observe(wrap);
  off.push(() => io.disconnect());
  // Drag the ring. It keeps rolling after you let go
  on(row, "pointerdown", (e) => {
    if (e.button || still || !stage.contains(e.target)) return;
    mine();
    far = 0;
    const el = e.target.closest(".tl"),
      k = wrap.getBoundingClientRect().width / wrap.offsetWidth || 1;
    if (el && !A.fixed && e.pointerType === "mouse") {
      const j = uses[now].indexOf(el.dataset.n),
        q = el.dataset.n,
        [x, y] = at(e);
      pull = { j, q, x, y, sx: x, sy: y, id: e.pointerId };
      e.preventDefault();
    } else
      turn = {
        x: e.clientX,
        y: e.clientY,
        k,
        g: base,
        side: e.pointerType !== "mouse" || !!e.target.closest(".stage"),
        id: e.pointerId,
        v: 0,
        at: performance.now(),
        lp: base,
      };
    row.classList.add("pull");
  });
  on(window, "pointermove", (e) => {
    if (pull && e.pointerId === pull.id) {
      const [x, y] = at(e);
      far = Math.max(far, Math.hypot(x - pull.x, y - pull.y), far);
      pull.x = x;
      pull.y = y;
      return;
    }
    if (!turn || e.pointerId !== turn.id) return;
    const dx = (e.clientX - turn.x) / turn.k,
      dy = (e.clientY - turn.y) / turn.k;
    far = Math.max(far, Math.abs(turn.side ? dx : dy));
    base = turn.g - (turn.side ? dx / (M ? 130 : 190) : dy / 61);
    const m = performance.now(),
      q = Math.max(8, m - turn.at);
    turn.v += (((base - turn.lp) / q) * 1000 - turn.v) * 0.5;
    turn.at = m;
    turn.lp = base;
  });
  const up = (e) => {
    if (pull && e.pointerId === pull.id) pull = null;
    else if (turn && e.pointerId === turn.id) {
      const idle = performance.now() - turn.at > 90;
      {
        const v = base + (idle || far < 6 ? 0 : clamp(turn.v * 0.28, -3, 3));
        base = A.auto ? v : Math.round(v);
        quiet = t + 0.5;
      }
      turn = null;
    } else return;
    row.classList.remove("pull");
    later(() => {
      far = 0;
    }, 40);
  };
  on(window, "pointerup", up);
  on(window, "pointercancel", up);
  words.forEach((w, i) => {
    on(w, "click", () => {
      if (far > 6) return;
      mine();
      go(i);
    });
    on(w, "focus", () => {
      if (w.matches(":focus-visible")) {
        mine();
        go(i);
      }
    });
    on(w, "pointerenter", (e) => {
      over = e.pointerType === "mouse";
    });
    on(w, "pointerleave", () => {
      over = false;
    });
    on(w, "keydown", (e) => {
      const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (d) {
        e.preventDefault();
        words[mod(i + d)].focus({ preventScroll: true });
        mine();
        go(mod(i + d));
      }
    });
  });
  // Click a tool and the wheel rolls on to the next skill that uses it
  on(stage, "click", (e) => {
    const el = e.target.closest(".tl");
    if (!el || far > 6) return;
    mine();
    const q = el.dataset.n;
    for (let d = 1; d < n; d++)
      if (uses[mod(now + d)].includes(q)) {
        go(mod(now + d));
        return;
      }
  });
  on(stage, "pointermove", (e) => {
    if (e.pointerType !== "mouse" || still) return;
    const [x, y] = at(e),
      el = e.target.closest(".tl");
    cur.x = x;
    cur.y = y;
    cur.on = true;
    cur.el = el ? el.dataset.n : null;
  });
  on(stage, "pointerleave", () => {
    cur.on = false;
    cur.el = null;
  });
}

// The ring itself. Every skill owns a stretch of it, as long as the number of tools it uses.
function ring({ stage, wrap, bg, T, uses, n, mod, one, smooth, off, U }) {
  const cv = one(".vcv", stage),
    c = cv.getContext("2d"),
    ul = one(".ts", stage),
    L = [],
    mid = [];
  const PAD = 80;
  let tot = 0,
    d = 1,
    W = 0,
    H = 0,
    S = false,
    M = false,
    grain = null;
  uses.forEach((u, k) => {
    mid.push(tot + (u.length - 1) / 2);
    u.forEach((q, j) => {
      const e = T[q].cloneNode(true);
      e.setAttribute("aria-hidden", "true");
      e.classList.add("dl");
      L.push({ e, k, j, s: tot + j });
    });
    tot += u.length + 1;
  });
  Object.values(T).forEach((e) => {
    e.classList.add("sr");
  });
  L.forEach((l) => ul.append(l.e));
  off.push(() => L.forEach((l) => l.e.remove()));
  // How fast p has to move at this point so that the ring itself turns at one steady speed
  const gap = (i) => {
    const x = mid[mod(i + 1)] - mid[mod(i)];
    return x > 0 ? x : x + tot;
  };
  return {
    fixed: true,
    auto: (p) => 0.72 / gap(Math.floor(p)),
    size(o) {
      W = o.W;
      H = o.H;
      M = o.M;

      S = !M && window.matchMedia("(max-width:1100px)").matches;
      grain = o.grain;
      d = Math.min(2, window.devicePixelRatio || 1);
      cv.style.left = -PAD + "px";
      cv.style.width = W + PAD + "px";
      cv.width = (W + PAD) * d;
      cv.height = H * d;
    },
    tick(o) {
      const { p, k } = o,
        bw = M ? 78 : S ? 72 : 78,
        cx = M ? W / 2 : S ? W + 56 : W - 76,
        R = M ? 246 : Math.min(292, cx - bw / 2 - 6),
        cy = M ? H * 0.5 + R - 40 : H * 0.52,
        step = M ? 10.4 / 57.3 : (S ? 58 : 61) / R,
        base = M ? -Math.PI / 2 : Math.PI,
        dir = M ? 1 : -1,
        wr = (x) => {
          x = ((x % tot) + tot) % tot;
          return x > tot / 2 ? x - tot : x;
        };
      const a = Math.floor(p),
        u = p - a,
        m0 = mid[mod(a)],
        rot = m0 + gap(a) * u,
        lit = (g) => {
          let q = Math.abs((((g - p) % n) + n) % n);
          if (q > n / 2) q = n - q;
          return smooth((0.59 - q) / 0.18);
        };
      c.setTransform(d, 0, 0, d, PAD * d, 0);
      c.clearRect(-PAD, 0, W + PAD, H);
      const w = wrap.offsetWidth,
        h = wrap.offsetHeight,
        z = 1.2,
        ox = stage.offsetLeft,
        oy = stage.offsetTop,
        px = ox + W / 2,
        py = oy + H / 2,
        band = new Path2D();
      band.arc(cx, cy, R + bw / 2, 0, U);
      band.moveTo(cx + R - bw / 2, cy);
      band.arc(cx, cy, R - bw / 2, 0, U, true);
      // Darker just inside the ring, where the names are, so they read over any colour
      if (!M) {
        const r0 = R - bw / 2,
          g = c.createRadialGradient(cx, cy, r0 - 165, cx, cy, r0);
        g.addColorStop(0, "rgba(5,12,52,0)");
        g.addColorStop(0.35, "rgba(6,16,74,.34)");
        g.addColorStop(1, "rgba(6,14,64,.5)");
        c.fillStyle = g;
        c.beginPath();
        c.arc(cx, cy, r0, 0, U);
        c.fill();
      }
      c.save();
      c.shadowColor = "rgba(2,8,40,.5)";
      c.shadowBlur = 40 * d;
      c.shadowOffsetY = 18 * d;
      c.fillStyle = "#132E86";
      c.fill(band, "evenodd");
      c.restore();
      c.save();
      c.clip(band, "evenodd");
      c.drawImage(bg, px - px * z - ox, py - py * z - oy, w * z, h * z);
      c.fillStyle = "rgba(255,255,255,.1)";
      c.fillRect(-PAD, 0, W + PAD, H);
      if (grain) {
        c.globalAlpha = 0.05;
        c.fillStyle = c.createPattern(grain, "repeat");
        c.fillRect(-PAD, 0, W + PAD, H);
        c.globalAlpha = 1;
      }
      c.restore();
      for (const [r, al, lw] of [
        [R + bw / 2, 0.75, 1.4],
        [R - bw / 2, 0.4, 1.2],
        [R + bw / 2 - 9, 0.12, 14],
        [R - bw / 2 + 7, 0.07, 10],
      ]) {
        c.beginPath();
        c.arc(cx, cy, r, 0, U);
        c.lineWidth = lw;
        c.strokeStyle = "rgba(255,255,255," + al + ")";
        c.stroke();
      }
      // The lit part of the ring, as wide as the skill needs, and a tick for every place
      const on = [],
        arcs = [];
      for (let g = 0; g < n; g++) {
        on[g] = lit(g);
        if (on[g] < 0.01) continue;
        const m = base + dir * wr(mid[g] - rot) * step,
          half = (uses[g].length / 2) * step;
        arcs.push([wr(mid[g] - rot) * step, half, on[g]]);
        c.beginPath();
        c.arc(cx, cy, R, m - half, m + half);
        c.lineWidth = bw - (M ? 14 : 20);
        c.lineCap = "butt";
        c.strokeStyle = "rgba(255,255,255," + (0.15 * on[g]).toFixed(3) + ")";
        c.stroke();
      }
      for (let i = -44; i <= 44; i++) {
        const s = (Math.round(rot * 4) + i) / 4,
          an = base + dir * (s - rot) * step,
          big = Math.abs(s - Math.round(s)) < 0.01,
          r1 = R - bw / 2 - (M ? 8 : 12),
          r2 = r1 - (big ? (M ? 12 : 18) : M ? 6 : 9),
          v = arcs.reduce(
            (x, [m, h, o1]) => Math.max(x, Math.abs((s - rot) * step - m) < h ? o1 : 0),
            0,
          );
        c.globalAlpha = 0.32 + 0.63 * v;
        c.strokeStyle = v > 0.5 ? "#fff" : "#9CC6FF";
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1);
        c.lineTo(cx + Math.cos(an) * r2, cy + Math.sin(an) * r2);
        c.stroke();
      }
      c.globalAlpha = 1;
      L.forEach((l) => {
        const q = wr(l.s - rot),
          an = q * step,
          e = l.e,
          me = l.k === k,
          w1 = on[l.k];
        e.classList.toggle("use", me && Math.abs(an) < 1);
        if (Math.abs(an) > (M ? 0.95 : 1.05)) {
          e.style.visibility = "hidden";
          return;
        }
        const b = base + dir * an,
          sc = 0.6 + 0.4 * w1;
        e.style.visibility = "visible";
        e.style.opacity = (0.38 + 0.62 * w1).toFixed(3);
        e.style.setProperty("--l", smooth((w1 - 0.4) / 0.6).toFixed(3));
        if (M) {
          e.style.setProperty("--an", an.toFixed(3) + "rad");
          e.style.setProperty("--dy", (l.j % 2 ? -63 : -49) + "px");
        } else {
          const r3 = R - bw / 2 - 38,
            dy = Math.sin(b) * R,
            dx = Math.sqrt(Math.max(0, r3 * r3 - dy * dy)),
            fade = smooth((r3 * 0.97 - Math.abs(dy)) / 30);
          e.style.setProperty("--nx", (-Math.cos(b) * R - dx).toFixed(1) + "px");
          e.style.setProperty("--l", (smooth((w1 - 0.4) / 0.6) * fade).toFixed(3));
        }
        e.style.transform =
          "translate(" +
          (cx + Math.cos(b) * R).toFixed(2) +
          "px," +
          (cy + Math.sin(b) * R).toFixed(2) +
          "px) scale(" +
          sc.toFixed(3) +
          ")";
      });
    },
  };
}
