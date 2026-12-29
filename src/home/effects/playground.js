// Work: you stand inside a globe. Every piece is a real button placed on the inner wall of a
// sphere, and the sphere turns with the hand. A click opens the piece large, right there.
export function playground(sec, { all, one, on, loop, still, clamp, off }) {
  const box = one(".pg-globe", sec),
    ul = one("ul", box),
    label = one(".pg-label", sec),
    labelName = one("b", label),
    labelLine = one("span", label);

  let W = 0,
    H = 0,
    small = false,
    radius = 0,
    colW = 0, // column width with its gap
    colN = 0,
    tiles = [];
  let ox = 0, // how far the wall has turned
    oy = 0,
    vx = 0,
    vy = 0;
  let mx = 0, // mouse, and the label that trails it
    my = 0,
    lx = 0,
    ly = 0,
    inside = false,
    held = false,
    moved = 0;
  let way = 0, // how far the page has scrolled through the globe
    push = 0; // the part of it the wall still has to turn
  let hot = null, // tile under the mouse
    goal = null, // tile that has keyboard focus
    said = null;

  const pieces = () => all("li:not([data-copy])", ul).filter((li) => !li.hidden);
  const clearCopies = () => all("[data-copy]", ul).forEach((li) => li.remove());
  off.push(clearCopies);

  // Fills columns with pieces, and repeats pieces with copies until the wall is full.
  const build = () => {
    clearCopies();
    W = box.clientWidth;
    H = box.clientHeight;
    if (!W) return;
    small = W < 700;
    const cw = small ? 218 : clamp(W * 0.235, 260, 380),
      gap = small ? 16 : 26,
      src = pieces(),
      n = src.length,
      columns = [],
      minHeight = H * 1.55;
    if (!n) return;
    colW = cw + gap;
    radius = small ? 560 : W * 0.72;
    const minCols = Math.max(4, Math.ceil((W * 1.45) / colW)),
      perCol = Math.ceil(n / minCols),
      lastUse = new Map(src.map((s, k) => [s, k - n]));
    let count = 0;
    // The piece that has waited longest and isn't already close by.
    const next = (col, prev, first) => {
      const waiting = [...src].sort((a, b) => lastUse.get(a) - lastUse.get(b)),
        row = col.length,
        near = (list) => list.slice(Math.max(0, row - 1), row + 2).map((t) => t.src);
      return (
        waiting.find((s) => ![...col, ...prev, ...first].some((t) => t.src === s)) ||
        waiting.find((s) => ![...near(prev), ...near(first), col[row - 1]?.src].includes(s)) ||
        waiting[0]
      );
    };
    for (let c = 0; c < minCols || (count < n && c < 40); c++) {
      const col = [],
        prev = columns[c - 1] || [],
        // The wall is round, so the last column also touches the first.
        first = c === minCols - 1 ? columns[0] : [];
      let h = 0;
      while (h < minHeight || col.length < perCol) {
        const s = next(col, prev, first);
        let el = s;
        if (lastUse.get(s) >= 0) {
          el = s.cloneNode(true);
          el.dataset.copy = "";
          el.setAttribute("aria-hidden", "true");
          el.firstElementChild.tabIndex = -1;
          ul.append(el);
        }
        lastUse.set(s, count++);
        const ratio = +s.dataset.ratio,
          th = cw / Math.max(0.72, ratio);
        el.style.width = `${th * ratio}px`;
        el.style.height = `${th}px`;
        el.style.setProperty("--h", `${th}px`);
        col.push({ el, src: s, col: c, top: h, h: th });
        h += th + gap;
      }
      col.forEach((t) => {
        t.colH = h;
        t.shift = c % 2 ? h * 0.13 : 0;
      });
      columns.push(col);
    }
    colN = columns.length;
    tiles = columns.flat();
    draw();
  };

  const wrap = (v, size) => (((v % size) + size * 1.5) % size) - size / 2;
  const deg = 180 / Math.PI;
  function draw() {
    const wallW = colN * colW;
    for (const t of tiles) {
      t.x = wrap(t.col * colW - ox, wallW);
      t.y = wrap(t.top + t.h / 2 + t.shift - oy, t.colH);
      const a = t.x / radius,
        b = t.y / radius,
        far = Math.abs(a) > 1.15 || Math.abs(t.y) > H * 0.5 + t.h * 0.6;
      if (t.far !== far) {
        t.far = far;
        t.el.style.visibility = far ? "hidden" : "";
        const video = one("video", t.el);
        if (video) {
          video.muted = true;
          if (far || still) video.pause();
          else video.play().catch(() => {});
        }
      }
      if (far) continue;
      const px = radius * Math.sin(a) * Math.cos(b * 0.6),
        py = radius * Math.sin(b),
        pz = radius * (1 - Math.cos(a) * Math.cos(b)) * 0.9;
      t.el.style.transform =
        `translate(-50%,-50%) perspective(${small ? 800 : 1300}px) ` +
        `translate3d(${px.toFixed(2)}px,${py.toFixed(2)}px,${pz.toFixed(2)}px) ` +
        `rotateY(${(-a * deg).toFixed(3)}deg) rotateX(${(b * deg).toFixed(3)}deg)`;
    }
  }

  const nearest = () =>
    tiles.reduce((a, t) => (!a || Math.hypot(t.x, t.y) < Math.hypot(a.x, a.y) ? t : a), null);
  const tileOf = (el) => tiles.find((t) => t.el.contains(el)) || null;

  // The glass label: beside the mouse on a computer, under the globe on a phone.
  const say = (t) => {
    const piece = t && t.src;
    if (piece !== said) {
      said = piece;
      if (piece) {
        labelName.textContent = piece.dataset.name;
        labelLine.textContent = piece.dataset.line;
      }
      label.classList.toggle("on", !!piece);
    }
    if (small) {
      box.classList.remove("on");
      label.style.transform = "";
      return;
    }
    box.classList.toggle("on", !!t);
    tiles.forEach((c) => c.el.classList.toggle("on", c === t));
    const w = label.offsetWidth,
      h = label.offsetHeight,
      x = clamp(lx + 22, 12, W - w - 12),
      y = ly + 26 + h > H ? ly - h - 18 : ly + 26;
    label.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  };

  let last = 0,
    seen = false;
  // Speed towards the edge the mouse is near. The middle of the globe is calm.
  const pull = (p) => Math.sign(p) * Math.max(0, Math.abs(p) - 0.35) ** 1.6 * 560;
  const run = loop((now) => {
    const dt = clamp((now - last) / 1000, 0, 0.04);
    last = now;
    const keys = goal && goal.el.contains(document.activeElement);
    if (keys) {
      vx += (goal.x * 30 - vx * 11) * dt;
      vy += (goal.y * 30 - vy * 11) * dt;
    } else if (!held) {
      const k = 1 - Math.exp(-dt * 2.2),
        steer = inside && !small;
      vx += ((steer ? pull((mx / W) * 2 - 1) : 24) - vx) * k;
      vy += ((steer ? pull((my / H) * 2 - 1) * 0.7 : 9) - vy) * k;
    }
    if (!held) {
      const part = push * (1 - Math.exp(-dt * 14));
      push -= part;
      ox += vx * dt;
      oy += vy * dt + part;
    }
    const k = 1 - Math.exp(-dt * 13);
    lx += (mx - lx) * k;
    ly += (my - ly) * k;
    draw();
    if (!small && inside && !held) {
      const r = box.getBoundingClientRect(),
        under = document.elementFromPoint(r.left + mx, r.top + my);
      hot = under && box.contains(under) ? tileOf(under) : null;
    }
    if (keys) {
      lx = mx = W / 2 + 40;
      ly = my = H / 2 + 40;
    }
    say(small ? nearest() : keys ? goal : held || !inside ? null : hot);
    return seen;
  });

  // The page scroll turns the globe: the page holds still while it turns, then moves on.
  const track = sec.parentElement,
    through = () =>
      clamp(
        parseFloat(getComputedStyle(sec).top) - track.getBoundingClientRect().top,
        0,
        track.offsetHeight - sec.offsetHeight,
      );
  const settle = () => {
    const head = document.querySelector(".site-header");
    sec.style.top = `${Math.min(head ? head.offsetHeight : 0, window.innerHeight - sec.offsetHeight)}px`;
    way = through();
  };
  settle();
  on(window, "resize", settle);
  on(
    window,
    "scroll",
    () => {
      const now = through(),
        d = now - way;
      way = now;
      if (!d || at >= 0) return;
      if (still) {
        oy += d;
        draw();
      } else push = clamp(push + d, -1600, 1600);
    },
    { passive: true },
  );
  // Sideways on a trackpad
  on(
    box,
    "wheel",
    (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      ox += e.deltaX;
      if (still) draw();
    },
    { passive: false },
  );

  let px = 0,
    py = 0,
    pt = 0;
  on(box, "dragstart", (e) => e.preventDefault());
  on(box, "pointerdown", (e) => {
    if (e.button) return;
    held = true;
    moved = 0;
    px = e.clientX;
    py = e.clientY;
    pt = performance.now();
    vx = vy = 0;
    goal = null;
  });
  on(box, "pointermove", (e) => {
    const mouse = e.pointerType === "mouse",
      r = box.getBoundingClientRect();
    if (mouse) {
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      if (!inside) {
        lx = mx;
        ly = my;
      }
      inside = true;
    }
    if (!held) return;
    const dx = e.clientX - px,
      dy = e.clientY - py,
      now = performance.now(),
      dt = Math.max(0.008, (now - pt) / 1000);
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 6) {
      if (!box.hasPointerCapture(e.pointerId)) box.setPointerCapture(e.pointerId);
      ox -= dx;
      if (mouse) oy -= dy; // a finger moving up or down scrolls the page
    }
    vx = vx * 0.5 - clamp(dx / dt, -1600, 1600) * 0.5;
    vy = mouse ? vy * 0.5 - clamp(dy / dt, -1600, 1600) * 0.5 : 0;
    px = e.clientX;
    py = e.clientY;
    pt = now;
    if (still) draw();
  });
  const release = () => {
    held = false;
  };
  on(window, "pointerup", release);
  on(box, "pointercancel", release);
  on(box, "pointerleave", () => {
    inside = false;
    hot = null;
  });
  on(box, "focusin", (e) => {
    const t = tileOf(e.target);
    if (!t || !e.target.matches(":focus-visible")) return;
    box.scrollLeft = box.scrollTop = 0;
    if (!still) {
      goal = t;
      return;
    }
    ox += t.x;
    oy += t.y;
    lx = W / 2 + 40;
    ly = H / 2 + 40;
    draw();
    say(t);
  });
  if (still) {
    on(box, "pointerover", (e) => {
      if (small) return;
      lx = mx;
      ly = my;
      say(tileOf(e.target));
    });
  }

  // The large view
  const view = one(".pg-view", sec),
    hold = one(".pg-hold", view),
    viewName = one(".pg-bar b", view),
    viewLine = one(".pg-bar span", view),
    close = one(".pg-close", view);
  let at = -1,
    back = null,
    vector = null;
  const empty = () => {
    if (vector) vector.destroy();
    vector = null;
    hold.replaceChildren();
  };
  off.push(empty);
  const shut = () => {
    if (at < 0) return;
    at = -1;
    view.classList.remove("on");
    empty();
    if (back) back.focus({ preventScroll: true });
  };
  const open = (i) => {
    const list = pieces(),
      li = list[(i + list.length) % list.length],
      { look, ratio, name, line, full, lottie } = li.dataset,
      media = one(".pg-media", li).cloneNode(true),
      img = one("img", media),
      video = one("video", media);
    empty();
    at = list.indexOf(li);
    media.style.setProperty("--ratio", ratio);
    if (video) {
      video.muted = true;
      video.controls = true;
      video.play().catch(() => {});
    }
    if (img && full) {
      const sharp = new Image();
      sharp.onload = () => {
        img.src = full;
      };
      sharp.src = full;
    }
    if (lottie) {
      import("lottie-web/build/player/lottie_light").then(({ default: player }) => {
        if (!media.isConnected) return;
        media.classList.add("is-vector");
        media.replaceChildren();
        vector = player.loadAnimation({
          container: media,
          renderer: "svg",
          loop: true,
          autoplay: !still,
          path: lottie,
        });
      });
    }
    if (look === "is-page") {
      media.tabIndex = 0;
      media.setAttribute("role", "region");
      media.setAttribute("aria-label", `${name}, scroll to see the full page`);
    }
    hold.append(media);
    viewName.textContent = name;
    viewLine.textContent = line;
    view.classList.add("on");
    if (!still) {
      media.animate(
        [
          { opacity: 0, transform: "scale(.92)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 500, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    }
  };
  on(box, "click", (e) => {
    const li = e.target.closest("li");
    if (!li || moved > 6) return;
    back = li.firstElementChild;
    open(pieces().indexOf(tileOf(li).src));
    close.focus({ preventScroll: true });
  });
  on(close, "click", shut);
  on(one(".pg-prev", view), "click", () => open(at - 1));
  on(one(".pg-next", view), "click", () => open(at + 1));
  on(view, "click", (e) => {
    if (e.target === view || e.target === hold) shut();
  });
  on(view, "keydown", (e) => {
    if (e.key === "Escape") shut();
    else if (e.key === "ArrowLeft") open(at - 1);
    else if (e.key === "ArrowRight") open(at + 1);
    else if (e.key === "Tab") {
      // Keep the keyboard inside the large view while it is open.
      const stops = all('button, [tabindex="0"], video', view),
        i = stops.indexOf(document.activeElement) + (e.shiftKey ? -1 : 1);
      e.preventDefault();
      stops[(i + stops.length) % stops.length].focus();
    }
  });

  // Filters
  const tabs = all(".pg-tabs button", sec);
  const pick = (tab) => {
    shut();
    clearCopies();
    tabs.forEach((b) => b.setAttribute("aria-pressed", String(b === tab)));
    all("li", ul).forEach((li) => {
      li.hidden = !!tab.dataset.kind && li.dataset.kind !== tab.dataset.kind;
      li.style.visibility = "";
    });
    ox = oy = 0;
    hot = goal = said = null;
    build();
    if (still) {
      if (small) say(nearest());
      return;
    }
    ul.animate(
      [
        { opacity: 0, transform: "scale(.9)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 900, easing: "cubic-bezier(.2,.8,.2,1)" },
    );
  };
  tabs.forEach((b) =>
    on(b, "click", () => {
      if (b.getAttribute("aria-pressed") !== "true") pick(b);
    }),
  );
  pick(tabs.find((b) => b.getAttribute("aria-pressed") === "true") || tabs[0]);

  const ro = new ResizeObserver(() => {
    if (box.clientWidth !== W || box.clientHeight !== H) build();
  });
  ro.observe(box);
  off.push(() => ro.disconnect());
  if (still) return;
  const io = new IntersectionObserver((r) => {
    seen = r[0].isIntersecting;
    if (!seen) return;
    last = performance.now();
    run();
  });
  io.observe(box);
  off.push(() => io.disconnect());
}
