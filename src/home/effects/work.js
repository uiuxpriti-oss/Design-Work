// Work: the case studies drift by in one quiet row. At both edges they stretch, blur and
// split into colour, like light at the rim of a lens.
export function work(wk, { one, all, on, onTheme, loop, still, clamp, off }) {
  const at = (e) => {
    const r = st.getBoundingClientRect(),
      k = st.offsetWidth / r.width;
    return [(e.clientX - r.left) * k, (e.clientY - r.top) * k];
  };
  const st = one(".st", wk),
    cv = one("canvas", st),
    g = cv.getContext("2d"),
    ims = all(".im", wk),
    li = all(".cs li", wk),
    b1 = one(".b1", wk),
    b2 = one(".b2", wk),
    T = [],
    S = [],
    N = 5,
    A = document.createElement("canvas"),
    h2 = A.getContext("2d"),
    RGB = ["#f00", "#0f0", "#00f"];
  let W = 0,
    H = 0,
    sm = false,
    d = 1,
    cw = 0,
    ch = 0,
    gap = 0,
    P = 0,
    tot = 0,
    z = 0,
    zo = 0,
    ao = 1,
    Y = 0,
    pos = 0,
    v = 0,
    goal = null,
    idle = 0,
    held = false,
    moved = 0,
    lx = 0,
    pt = 0,
    inside = false,
    touched = false,
    cx = 0,
    cy = 0,
    gx = 0,
    gy = 0,
    hot = -1,
    said = -1,
    last = 0,
    seen = false,
    tick = 0,
    scrolled = window.scrollY,
    push = 0, // how far the page scroll still has to move the row
    settle = false,
    bg = [255, 255, 255];
  const d2 = () => ((window.devicePixelRatio || 1) > 1.3 ? 1.25 : 0.8);
  const mk = (w, h) => {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    const x = c.getContext("2d");
    x.imageSmoothingQuality = "high";
    return [c, x];
  };
  const load = (i) => {
    const e = ims[i];
    if (!e.naturalWidth || !W) return;
    const w = cw * d,
      h = ch * d,
      s = crop(e, w, h, (sm ? 18 : 24) * d),
      q = s.getContext("2d");
    q.strokeStyle = "rgba(11,21,54,.1)";
    q.lineWidth = d;
    q.beginPath();
    q.roundRect(d / 2, d / 2, w - d, h - d, (sm ? 18 : 24) * d);
    q.stroke();
    S[i] = s;
    // The same picture, softer and softer
    const soft = [s];
    [5, 13, 30].forEach((k) => {
      let c = s;
      for (let f = 2; f < k * 1.5; f *= 2) {
        const [a, x] = mk(w / Math.min(f, k), h / Math.min(f, k));
        x.drawImage(c, 0, 0, a.width, a.height);
        c = a;
      }
      while (c.width < w / 2) {
        const [a, x] = mk(Math.min(w / 2, c.width * 2), Math.min(h / 2, c.height * 2));
        x.drawImage(c, 0, 0, a.width, a.height);
        c = a;
        if (a.width >= Math.round(w / 2)) break;
      }
      soft.push(c);
    });
    T[i] = [
      ...RGB.map((col) =>
        soft.map((c) => {
          const [a, x] = mk(c.width, c.height);
          x.drawImage(c, 0, 0);
          x.globalCompositeOperation = "multiply";
          x.fillStyle = col;
          x.fillRect(0, 0, a.width, a.height);
          x.globalCompositeOperation = "destination-in";
          x.drawImage(c, 0, 0);
          return a;
        }),
      ),
      soft,
    ];
  };
  const at0 = (i) => {
    let x = (i * P - pos + W / 2 - cw / 2) % tot;
    const lo = -(tot - W) / 2 - cw / 2;
    while (x < lo) x += tot;
    while (x >= lo + tot) x -= tot;
    return x;
  };
  const F = (t) => z * (t - 0.43 * t * t),
    up = (t) => 1 + Math.min(sm ? 0.75 : 1.05, (Y - 34) / (ch / 2) - 1) * Math.pow(t, 2.2),
    rim = (t) => (ch / 2) * up(t) * (1 - 0.011 * t * t) - 1.5 * Math.min(1, t * 4);
  const draw = () => {
    if (!W) return;
    if (!(tick++ % 30)) {
      const k = getComputedStyle(wk.closest(".pj")).backgroundColor.match(/[\d.]+/g);
      if (k) bg = k.map(Number);
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
    g.clearRect(0, 0, cv.width, cv.height);
    g.setTransform(d, 0, 0, d, 0, 0);
    const X = li.map((_, i) => at0(i)),
      y0 = Y - ch / 2;
    g.save();
    g.beginPath();
    g.rect(z, 0, W - 2 * z, H);
    g.clip();
    X.forEach((x, i) => {
      if (S[i])
        for (const q of [x - tot, x, x + tot])
          if (q < W - z && q + cw > z) g.drawImage(S[i], q, y0, cw, ch);
    });
    g.restore();
    for (const side of [0, 1]) {
      const ox = side ? W - z : 0,
        list = [];
      X.forEach((x, i) => {
        if (T[i])
          for (const q of [x - tot, x, x + tot]) {
            const a = side ? q - (W - z) : z - q - cw,
              b = a + cw;
            if (b > 0 && a < F(1)) list.push([i, a, b]);
          }
      });
      // Columns of the picture, taller and wider the closer they get to the rim. Channel 3 is the plain picture.
      const cols = (x2, c, from, till, step, bx, s) => {
        const k = c === 3 ? 0 : c - 1,
          cn = Math.max(1, Math.round(((till - from) * z) / step));
        for (const [i, a, b] of list)
          for (let j = 0; j < cn; j++) {
            const t0 = from + ((till - from) * j) / cn,
              t1 = from + ((till - from) * (j + 1)) / cn,
              tm = (t0 + t1) / 2,
              sh = k * (tm - from) * (sm ? 2 : 5),
              f0 = F(t0) + sh,
              f1 = F(t1) + sh,
              lo = Math.max(f0, a),
              hi = Math.min(f1, b);
            if (hi <= lo) continue;
            const r0 = t0 + ((lo - f0) / (f1 - f0)) * (t1 - t0),
              r1 = t0 + ((hi - f0) / (f1 - f0)) * (t1 - t0),
              rx = (v) => Math.round(((side ? v : 1 - v) * z - bx) * s) / s,
              xa = rx(side ? r0 : r1),
              xb = rx(side ? r1 : r0);
            if (xb <= xa) continue;
            const hh = ch * up(tm) * (1 + k * 0.011 * tm * tm),
              u0 = (side ? lo - a : b - hi) / cw,
              uw = (hi - lo) / cw,
              lv = Math.min(2.999, Math.pow(tm, 1.25) * 3.6),
              l0 = lv | 0,
              fr = lv - l0,
              fm2 = (lo + hi) / 2,
              w = 26 * tm * tm,
              ed = w < 0.6 ? 1 : clamp(Math.min(fm2 - a, b - fm2) / w, 0, 1);
            for (const [l, al] of [
              [l0, 1],
              [l0 + 1, fr],
            ]) {
              if (al < 0.03) continue;
              const p = T[i][c][l];
              x2.globalAlpha = al * ed * ed * (3 - 2 * ed);
              x2.drawImage(
                p,
                u0 * p.width,
                0,
                Math.max(0.5, uw * p.width),
                p.height,
                xa,
                Y - hh / 2,
                xb - xa,
                hh,
              );
            }
          }
        x2.globalAlpha = 1;
      };
      g.save();
      g.translate(ox, 0);
      cols(g, 3, 0, 1 - zo / z, 2, 0, d);
      g.restore();
      const zx = side ? W - zo : 0,
        bx = side ? z - zo : 0;
      g.fillStyle = "#000";
      g.fillRect(zx, 0, zo, H);
      RGB.forEach((_, c) => {
        h2.setTransform(ao, 0, 0, ao, 0, 0);
        h2.globalAlpha = 1;
        h2.fillStyle =
          "rgb(" +
          bg
            .slice(0, 3)
            .map((q, u) => (u === c ? q : 0))
            .join(",") +
          ")";
        h2.fillRect(0, 0, zo + 1, H + 1);
        cols(h2, c, 1 - zo / z, 1, 3, bx, ao);
        g.globalCompositeOperation = "lighter";
        g.drawImage(A, zx, 0, zo, H);
        g.globalCompositeOperation = "source-over";
      });
      // Trim the picture to one smooth bend, then draw the bright rim on it
      const bend = (e, o) => {
        for (let j = 0; j <= 60; j++) {
          const t = j / 60;
          g.lineTo(side ? ox + t * z : z - t * z, Y + e * (rim(t) + o * t));
        }
      };
      g.fillStyle = "rgb(" + bg.slice(0, 3).join(",") + ")";
      for (const e of [-1, 1]) {
        g.beginPath();
        bend(e, 0);
        g.lineTo(side ? W : 0, e < 0 ? 0 : H);
        g.lineTo(side ? ox : z, e < 0 ? 0 : H);
        g.fill();
      }
      g.save();
      g.beginPath();
      g.rect(ox, 0, z, H);
      g.clip();
      const lg = g.createLinearGradient(side ? ox : z, 0, side ? W : 0, 0);
      [
        [0, 0],
        [0.2, 0.05],
        [0.5, 0.6],
        [1, 1],
      ].forEach(([p, a]) =>
        lg.addColorStop(p, "rgba(" + (p < 0.4 ? "72,130,255," : "40,222,255,") + a + ")"),
      );
      g.strokeStyle = lg;
      g.lineCap = "butt";
      if (list.length)
        for (const e of [-1, 1])
          for (const [w, al, o] of [
            [2, 0.9, 0],
            [5, 0.13, 1],
            [8, 0.09, 2.5],
            [11, 0.07, 4],
            [15, 0.05, 6],
            [19, 0.04, 8],
            [24, 0.03, 10.5],
            [30, 0.02, 13.5],
          ]) {
            g.globalAlpha = al;
            g.lineWidth = w;
            g.beginPath();
            bend(e, o);
            g.stroke();
          }
      g.restore();
    }
    li.forEach((e, i) => {
      e.style.transform = "translate(" + X[i].toFixed(2) + "px," + y0 + "px)";
    });
  };
  // Two small chat bubbles: the name, then what it is
  const say = (i) => {
    if (i === said) return;
    said = i;
    b1.classList.remove("on");
    b2.classList.remove("on");
    if (i < 0) return;
    const put = (e, t) => {
      const b = document.createElement("b");
      b.textContent = t;
      e.replaceChildren(b);
      void e.offsetWidth;
      e.classList.add("on");
    };
    put(b1, li[i].dataset.n);
    put(b2, li[i].dataset.l);
  };
  const place = (x, y, dock) => {
    const w1 = b1.offsetWidth,
      w2 = b2.offsetWidth,
      h1 = b1.offsetHeight,
      x1 = dock ? (W - cw) / 2 : clamp(x - w1 + 6, 12, W - w1 - 12),
      x2 = dock ? (W + cw) / 2 - w2 : clamp(x - 14, 12, W - w2 - 12),
      y1 = dock ? Y + ch / 2 + 16 : y - h1 - 14,
      y2 = dock ? y1 + h1 + 10 : y + 26;
    b1.style.transform = "translate(" + x1.toFixed(1) + "px," + y1.toFixed(1) + "px)";
    b2.style.transform = "translate(" + x2.toFixed(1) + "px," + y2.toFixed(1) + "px)";
  };
  const near = () => {
      let b = 0,
        e = 1e9;
      li.forEach((_, i) => {
        const q = Math.abs(at0(i) + cw / 2 - W / 2);
        if (q < e) {
          e = q;
          b = i;
        }
      });
      return [b, e];
    },
    to = (i) => {
      goal = pos + at0(i) + cw / 2 - W / 2;
      if (still) {
        pos = goal;
        goal = null;
        draw();
      }
    };
  const under = () => {
    if (!inside || held || Math.abs(cy - Y) > ch / 2 || cx < z || cx > W - z) return -1;
    return li.findIndex((_, i) => {
      const x = at0(i);
      return cx >= x && cx <= x + cw;
    });
  };
  const talk = () => {
    const key = li.findIndex(
      (e) => e.contains(document.activeElement) && document.activeElement.matches(":focus-visible"),
    );
    if (held) {
      say(-1);
      return;
    }
    hot = under();
    if (hot >= 0) {
      say(hot);
      place(gx, gy);
    } else if (key >= 0) {
      say(key);
      place(W / 2, Y, true);
      if (!sm) place(at0(key) + cw / 2, Y);
    } else if (sm) {
      const [i, e] = near();
      say(e < cw * 0.3 ? i : -1);
      place(0, 0, true);
    } else say(-1);
  };
  let sw = 0;
  const size = () => {
    W = st.offsetWidth;
    if (W < 60) {
      W = 0;
      return;
    }
    sw = W;
    sm = W < 761;
    cw = sm ? Math.min(340, W * 0.84) : clamp(W * 0.46, 380, 880);
    ch = cw / 1.6; // the shape of the case study covers, so they are not cropped
    gap = sm ? 14 : clamp(W * 0.0145, 16, 30);
    P = cw + gap;
    tot = P * N;
    z = Math.round(sm ? 40 : clamp(W * 0.19, 110, 420));
    zo = Math.round(z * 0.72);
    ao = d2();
    Y = (sm ? 128 : 188) + ch / 2;
    wk.style.height = Math.round(sm ? Y + ch / 2 + 212 : Y + (ch / 2) * up(1) + 44) + "px";
    wk.style.setProperty("--y", Y + "px");
    wk.style.setProperty("--all", Math.round(Y + ch / 2 + (sm ? 146 : 34)) + "px");
    H = st.offsetHeight;
    d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * d);
    cv.height = Math.round(H * d);
    A.width = Math.round(zo * ao);
    A.height = Math.round(H * ao);
    li.forEach((e) => {
      e.style.width = cw + "px";
      e.style.height = ch + "px";
    });
    ims.forEach((_, i) => load(i));
    tick = 0;
    draw();
    if (still) talk();
  };
  const run = loop((n) => {
    const dt = Math.min(0.04, Math.max(0, (n - last) / 1000));
    last = n;
    const tx = W ? (cx / W) * 2 - 1 : 0,
      o = inside && !held ? Math.max(0, Math.abs(tx) - 0.5) : 0,
      key = li.some(
        (e) =>
          e.contains(document.activeElement) && document.activeElement.matches(":focus-visible"),
      );
    if (held) v *= Math.exp(-dt * 6);
    else if (goal !== null) {
      const k = goal - pos;
      v += (k * 22 - v * 9.4) * dt;
      if (Math.abs(k) < 0.3 && Math.abs(v) < 2) {
        pos = goal;
        goal = null;
        v = 0;
      }
    } else {
      const want = key ? 0 : o ? Math.sign(tx) * o * o * 620 : hot >= 0 || sm ? 0 : 26;
      v += (want - v) * (1 - Math.exp(-dt * 2.4));
      if (sm && !touched) {
        idle += dt;
        if (idle > 3.4) {
          idle = 0;
          goal = pos + P + (at0(near()[0]) + cw / 2 - W / 2);
        }
      }
    }
    if (!held) {
      const part = push * (1 - Math.exp(-dt * 12));
      push -= part;
      pos += v * dt + part;
      // On a phone the row comes to rest on one card
      if (settle && Math.abs(push) < 1) {
        settle = false;
        push = 0;
        goal = pos + at0(near()[0]) + cw / 2 - W / 2;
      }
    }
    const c = 1 - Math.exp(-dt * 13);
    gx += (cx - gx) * c;
    gy += (cy - gy) * c;
    draw();
    talk();
    return seen;
  });
  li.forEach((e, i) => {
    const a = one("a", e);
    // A drag that ends on a card is not a click
    on(a, "click", (q) => {
      if (moved >= 6 && q.detail) {
        q.preventDefault();
        q.stopPropagation();
      }
    });
    on(a, "focus", () => {
      if (a.matches(":focus-visible")) {
        to(i);
        if (still) talk();
      }
    });
  });
  on(st, "dragstart", (e) => e.preventDefault());
  on(st, "pointerdown", (e) => {
    if (e.button) return;
    held = true;
    moved = 0;
    goal = null;
    lx = at(e)[0];
    pt = performance.now();
    if (e.pointerType !== "mouse") touched = true;
  });
  on(st, "pointermove", (e) => {
    const [x, y] = at(e);
    if (e.pointerType === "mouse") {
      if (!inside) {
        gx = x;
        gy = y;
      }
      inside = true;
      cx = x;
      cy = y;
    }
    if (held) {
      const dx = lx - x,
        n = performance.now();
      lx = x;
      moved += Math.abs(dx);
      if (moved > 5) {
        try {
          st.setPointerCapture(e.pointerId);
        } catch {
          /* not available here */
        }
        pos += dx;
      }
      v = v * 0.6 + clamp(dx / Math.max(0.008, (n - pt) / 1000), -1400, 1400) * 0.4;
      pt = n;
    }
    if (still) {
      gx = cx;
      gy = cy;
      draw();
      talk();
    }
  });
  // The page scroll moves the row too: down brings the next work, up brings it back.
  on(
    window,
    "scroll",
    () => {
      const dy = window.scrollY - scrolled;
      scrolled = window.scrollY;
      if (!seen || held || !dy) return;
      const key = li.some((e) => e.contains(document.activeElement) && e.matches(":focus-within"));
      if (key && goal !== null) return;
      goal = null;
      idle = 0;
      settle = sm;
      push = clamp(push + dy * 1.1, -2 * P, 2 * P);
    },
    { passive: true },
  );
  // Sideways on a trackpad
  on(
    st,
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      goal = null;
      pos += e.deltaX;
      if (still) {
        draw();
        talk();
      }
    },
    { passive: false },
  );
  const end = () => {
    if (!held) return;
    held = false;
    if (moved > 5 && sm) {
      const [i] = near(),
        x = at0(i) + cw / 2 - W / 2;
      goal = pos + x + (Math.abs(v) > 250 && Math.sign(v) !== Math.sign(x) ? Math.sign(v) * P : 0);
      if (still) {
        pos = goal;
        goal = null;
        draw();
      }
    }
    if (still) talk();
  };
  on(window, "pointerup", end);
  on(st, "pointercancel", end);
  on(st, "pointerleave", () => {
    inside = false;
    if (still) talk();
  });
  ims.forEach((e, i) =>
    on(e, "load", () => {
      load(i);
      draw();
    }),
  );
  size();
  on(window, "resize", size);
  const wide = new ResizeObserver(() => {
    if (st.offsetWidth !== sw) size();
  });
  wide.observe(st);
  off.push(() => wide.disconnect());
  if (still) {
    onTheme(() => {
      tick = 0;
      draw();
    });
    return;
  }
  const io = new IntersectionObserver(
    (r) => {
      seen = r[0].isIntersecting;
      if (seen) {
        last = performance.now();
        run();
      }
    },
    { threshold: 0.05 },
  );
  io.observe(st);
  off.push(() => io.disconnect());
}

// A picture cropped to a size, with round corners, ready to be cut into slices.
function crop(img, w, h, r) {
  const c = document.createElement("canvas"),
    g = c.getContext("2d"),
    op = (img.style.objectPosition || "50% 50%").split(" ").map((v) => parseFloat(v) / 100),
    k = Math.max(w / img.naturalWidth, h / img.naturalHeight) * (img.dataset.zoom || 1),
    sw = w / k,
    sh = h / k;
  c.width = w;
  c.height = h;
  g.beginPath();
  g.roundRect(0, 0, w, h, r);
  g.clip();
  g.imageSmoothingQuality = "high";
  g.drawImage(
    img,
    (img.naturalWidth - sw) * op[0],
    (img.naturalHeight - sh) * op[1],
    sw,
    sh,
    0,
    0,
    w,
    h,
  );
  return c;
}
