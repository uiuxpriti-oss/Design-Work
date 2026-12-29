// The playground: loose pieces on an open board. Drag, scroll or zoom to look around, open a piece for its details.
export function playground(sec, { all, one, on, off, clamp, still, loop }, pieces, startKind) {
  const board = one(".pg-board");
  const hint = one(".pg-hint");
  const view = one(".pg-view");
  const frame = one(".pg-frame");
  const show = one(".pg-show");
  const isPhone = () => board.offsetWidth <= 760;
  const ease = (t) => 1 - Math.pow(1 - t, 4);
  const touchOnly = !matchMedia("(hover: hover)").matches;
  if (touchOnly) hint.textContent = "Drag to look around";

  const items = all(".pg-pieces > li").map((li, i) => ({
    li,
    button: one("button", li),
    video: one("video", li),
    piece: pieces[i],
    w: 0,
    h: 0,
    tilt: 0,
    home: { x: 0, y: 0 }, // place on the full board
    group: { x: 0, y: 0 }, // place when its filter is on
    now: { x: 0, y: 0, z: 1, o: 0 }, // what is on screen
    from: null,
    delay: 0,
  }));
  if (still) {
    items.forEach(({ piece, li }) => {
      if (piece.still) one("img", li).src = piece.still;
    });
  }

  let kind = startKind;
  let vw = 0;
  let vh = 0;
  let cam = { x: 0, y: 0, z: 1 };
  let speed = { x: 0, y: 0 };
  let goal = null;
  let full = null; // edges and zoom of the full board
  let area = null; // the same for what is shown now
  let kept = null;
  let zoomMin = 0.5;
  const zoomMax = 1.7;
  let touched = false;
  let sway = 0;
  let over = false;
  let inView = true;
  let moveStart = 0;
  let last = 0;
  let opened = null;

  // The same scatter on every visit
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const measure = () => {
    const phone = isPhone();
    const size = phone ? 32000 : 60000;
    const maxW = phone ? 210 : 300;
    const maxH = phone ? 420 : 590;
    items.forEach((it) => {
      const { ratio } = it.piece;
      let w = Math.sqrt(size * ratio) * (ratio === 1 ? 0.84 : 1);
      w = Math.min(w, maxW, maxH * ratio);
      it.w = Math.round(w);
      it.h = Math.round(w / ratio);
      it.button.style.width = `${it.w}px`;
      it.button.style.height = `${it.h}px`;
    });
  };
  // Shares pieces between columns, tallest first, so the columns end up about equal.
  const share = (list, count, gap) => {
    const cols = Array.from({ length: count }, () => ({ h: 0, w: 0, list: [] }));
    [...list]
      .sort((a, b) => b.h - a.h || items.indexOf(a) - items.indexOf(b))
      .forEach((it) => {
        const col = cols.reduce((a, b) => (b.h < a.h ? b : a));
        col.list.push(it);
        col.h += it.h + gap;
        col.w = Math.max(col.w, it.w + gap);
      });
    return cols;
  };
  // Loose columns with a random nudge and a small tilt: scattered, but never on top of each other.
  const scatter = () => {
    const phone = isPhone();
    seed = 7;
    const count = phone ? 4 : 6;
    const colW = phone ? 246 : 392;
    const gap = phone ? 58 : 84;
    const cols = share(items, count, gap);
    cols.forEach(({ list }) =>
      list.forEach((it, k) => {
        const j = Math.floor(random() * list.length);
        list[k] = list[j];
        list[j] = it;
      }),
    );
    const order = cols
      .map((col) => [random(), col])
      .sort((a, b) => a[0] - b[0])
      .map((a) => a[1]);
    const w = count * colW;
    const h = Math.max(...cols.map((c) => c.h)) + (phone ? 70 : 130);
    order.forEach((col, c) => {
      const space = Math.min(gap * 1.5, (h - col.h) / col.list.length + gap);
      const tall = col.list.reduce((sum, it) => sum + it.h + space, 0);
      let y = -tall / 2 + (c % 2 ? 1 : -1) * (0.55 + random() * 0.45) * Math.max(0, (h - tall) / 2);
      col.list.forEach((it) => {
        it.tilt = (random() * 2 - 1) * (it.h > 420 ? 1.6 : 4.2);
        const wide = it.w + it.h * Math.sin((Math.abs(it.tilt) * Math.PI) / 180);
        const own = space * (0.72 + random() * 0.56);
        y += own / 2;
        it.home.x =
          (c + 0.5) * colW - w / 2 + (random() * 2 - 1) * Math.max(0, (colW - wide) / 2 - 12);
        it.home.y = y + it.h / 2;
        y += it.h + own / 2;
        it.button.style.setProperty("--tilt", `${it.tilt}deg`);
      });
    });
    zoomMin = Math.min(0.9, (vw - 20) / w, (vh - (phone ? 210 : 170)) / h);
    if (phone) zoomMin = Math.max(0.42, zoomMin);
    full = { w, h, z: zoomMin, up: phone ? -6 : -2 };
  };
  const shown = (it) => !kind || it.piece.kind === kind;
  // A filter gathers its pieces in the middle, all in view when they fit.
  const gather = () => {
    const phone = isPhone();
    const list = items.filter(shown);
    const gap = phone ? 26 : 44;
    const freeW = vw - (phone ? 32 : 90);
    const freeH = vh - (phone ? 230 : 190);
    const layout = (count) => {
      const cols = share(list, count, gap);
      const w = cols.reduce((sum, c) => sum + c.w, 0);
      const h = Math.max(...cols.map((c) => c.h));
      return { cols, w, h, z: Math.min(freeW / w, freeH / h, 1.25) };
    };
    let best = list.map((_, i) => layout(i + 1)).reduce((a, b) => (b.z > a.z ? b : a));
    // Too small to read on a phone: two columns that scroll instead
    if (phone && best.z < 0.72) {
      best = layout(2);
      best.z = Math.min(freeW / best.w, 1);
    }
    let x = -best.w / 2;
    best.cols.forEach((col) => {
      let y = -col.h / 2;
      col.list.forEach((it) => {
        it.group.x = x + col.w / 2;
        it.group.y = y + (it.h + gap) / 2;
        y += it.h + gap;
      });
      x += col.w;
    });
    return { w: best.w, h: best.h, z: best.z, up: phone ? -6 : -2 };
  };
  const place = (it) => (kind ? it.group : it.home);
  const lowest = () => (kind ? Math.min(zoomMin, area.z) : zoomMin);

  // Keeps the camera on the board.
  const hold = () => {
    const x = Math.max(0, (area.w * cam.z - vw + 60) / 2 / cam.z);
    const y = Math.max(0, (area.h * cam.z - vh + (isPhone() ? 250 : 200)) / 2 / cam.z);
    cam.x = clamp(cam.x, -x, x);
    cam.y = clamp(cam.y, -y - area.up, y - area.up);
  };
  const held = (x, y) => {
    const before = { ...cam };
    cam.x = x;
    cam.y = y;
    hold();
    const spot = { x: cam.x, y: cam.y };
    cam = before;
    return spot;
  };

  const MOVE = 1100;
  const draw = (now) => {
    if (moveStart && now - moveStart >= MOVE) moveStart = 0;
    items.forEach((it) => {
      const on1 = shown(it);
      const p = place(it);
      let to = { x: (p.x - cam.x) * cam.z, y: (p.y - cam.y) * cam.z, z: cam.z, o: 1 };
      // Pieces outside the filter drift out and fade.
      if (!on1) {
        const f = it.from || it.now;
        to = { x: f.x * 1.25, y: f.y * 1.25, z: f.z * 0.8, o: 0 };
      }
      if (moveStart && it.from) {
        const t = now - moveStart - it.delay;
        const k = ease(clamp(t / (MOVE - it.delay), 0, 1));
        const fade = clamp(t / 420, 0, 1);
        const f = it.from;
        to = {
          x: f.x + (to.x - f.x) * k,
          y: f.y + (to.y - f.y) * k,
          z: f.z + (to.z - f.z) * k,
          o: f.o + (to.o - f.o) * fade,
        };
      }
      it.now = to;
      const away =
        Math.abs(to.x) > vw / 2 + it.w * to.z || Math.abs(to.y) > vh / 2 + it.h * 0.6 * to.z + 60;
      const hidden = to.o < 0.01 || away;
      if (hidden !== it.hidden) {
        it.hidden = hidden;
        // A piece off screen still takes the Tab key. A filtered one does not.
        it.li.style.visibility = on1 || !hidden ? "visible" : "hidden";
      }
      // Films play while they are in view.
      if (it.video) {
        const play = !hidden && !opened && !still && inView;
        if (play && it.video.paused) it.video.play().catch(() => {});
        else if (!play && !it.video.paused) it.video.pause();
      }
      it.li.style.transform = `translate3d(${to.x.toFixed(2)}px, ${to.y.toFixed(2)}px, 0) scale(${to.z.toFixed(4)})`;
      it.li.style.opacity = to.o;
    });
    const dot = 34 * Math.max(0.6, cam.z);
    board.style.setProperty("--dots", `${dot}px`);
    board.style.setProperty("--dots-x", `${(vw / 2 - cam.x * cam.z) % dot}px`);
    board.style.setProperty("--dots-y", `${(vh / 2 - cam.y * cam.z) % dot}px`);
  };

  // One loop: inertia, soft zoom, and a very slow sway until someone touches the board.
  const fingers = new Map();
  const tick = (now) => {
    const dt = last ? clamp((now - last) / 1000, 0.001, 0.05) : 0.016;
    last = now;
    let busy = !!moveStart || fingers.size > 0;
    if (!fingers.size) {
      if (goal) {
        const k = still ? 1 : 1 - Math.exp(-dt * 9);
        const z = cam.z;
        cam.z += (goal.z - cam.z) * k;
        if (goal.spot) {
          cam.x += goal.spot.x / z - goal.spot.x / cam.z;
          cam.y += goal.spot.y / z - goal.spot.y / cam.z;
        } else {
          cam.x += (goal.x - cam.x) * k;
          cam.y += (goal.y - cam.y) * k;
        }
        busy = true;
        const near = goal.spot || Math.hypot(goal.x - cam.x, goal.y - cam.y) < 0.3;
        if (Math.abs(goal.z - cam.z) < 0.0008 && near) goal = null;
      }
      if (Math.hypot(speed.x, speed.y) > 4) {
        cam.x += speed.x * dt;
        cam.y += speed.y * dt;
        const slow = Math.exp(-dt * 4.2);
        speed.x *= slow;
        speed.y *= slow;
        busy = true;
      } else {
        speed.x = speed.y = 0;
      }
      if (!touched && !kind && !still) {
        if (!over && !opened) {
          sway += dt;
          cam.x += Math.cos(sway * 0.22) * 11 * dt;
          cam.y += Math.cos(sway * 0.31) * 5 * dt;
        }
        busy = true;
      }
    }
    hold();
    draw(now);
    const more = busy && !opened && inView && !document.hidden;
    if (!more) last = 0;
    return more;
  };
  const go = loop(tick);
  const touch = () => {
    if (touched) return;
    touched = true;
    hint.classList.add("is-off");
  };

  // Zoom
  const zooms = all(".pg-zoom button");
  const zoomState = () => {
    const z = goal ? goal.z : cam.z;
    zooms[0].disabled = z <= lowest() + 0.01;
    zooms[1].disabled = z >= zoomMax - 0.01;
  };
  const zoomTo = (z, x = 0, y = 0) => {
    speed.x = speed.y = 0;
    goal = { z: clamp(z, lowest(), zoomMax), spot: { x, y } };
    touch();
    go();
    zoomState();
  };
  zooms.forEach((b) =>
    on(b, "click", () =>
      zoomTo((goal ? goal.z : cam.z) * (Number(b.dataset.zoom) > 0 ? 1.35 : 1 / 1.35)),
    ),
  );

  // Filters
  const setTabs = () =>
    items.forEach((it) => {
      it.button.tabIndex = shown(it) ? 0 : -1;
      it.li.toggleAttribute("aria-hidden", false);
      if (!shown(it)) it.li.setAttribute("aria-hidden", "true");
    });
  const tabs = all(".pg-tabs button");
  tabs.forEach((b) =>
    on(b, "click", () => {
      if (b.dataset.kind === kind) return;
      tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === b)));
      if (!kind) kept = { ...cam };
      goal = null;
      speed.x = speed.y = 0;
      items.forEach((it) => {
        it.from = { ...it.now };
        it.delay = 0;
      });
      kind = b.dataset.kind;
      if (kind) {
        area = gather();
        cam = { x: 0, y: -area.up, z: area.z };
      } else {
        area = full;
        cam = kept || { x: 0, y: -full.up, z: startZoom() };
      }
      setTabs();
      touch();
      moveStart = still ? 0 : performance.now();
      go();
      zoomState();
    }),
  );

  // Drag with mouse or finger, pinch with two fingers
  let travel = 0;
  let pinch = null;
  let trail = [];
  const spotOf = (x, y) => {
    const r = board.getBoundingClientRect();
    return { x: x - r.left - vw / 2, y: y - r.top - vh / 2 };
  };
  on(board, "pointerdown", (e) => {
    if (e.target.closest(".pg-tabs, .pg-zoom") || (e.pointerType === "mouse" && e.button)) return;
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.size === 1) {
      travel = 0;
      trail = [[e.timeStamp, e.clientX, e.clientY]];
      speed.x = speed.y = 0;
      goal = null;
    } else if (fingers.size === 2) {
      const [a, b] = [...fingers.values()];
      pinch = { far: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), z: cam.z };
      travel = 99;
    }
    go();
  });
  on(window, "pointermove", (e) => {
    const p = fingers.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    if (pinch && fingers.size === 2) {
      const [a, b] = [...fingers.values()];
      const at = spotOf((a.x + b.x) / 2, (a.y + b.y) / 2);
      const z = cam.z;
      cam.z = clamp((pinch.z * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.far, lowest(), zoomMax);
      cam.x += at.x / z - at.x / cam.z - dx / 2 / cam.z;
      cam.y += at.y / z - at.y / cam.z - dy / 2 / cam.z;
      touch();
      return;
    }
    travel += Math.abs(dx) + Math.abs(dy);
    if (travel <= 6) return;
    board.classList.add("is-moving");
    touch();
    cam.x -= dx / cam.z;
    cam.y -= dy / cam.z;
    trail.push([e.timeStamp, e.clientX, e.clientY]);
    if (trail.length > 6) trail.shift();
  });
  const lift = (e) => {
    if (!fingers.delete(e.pointerId)) return;
    pinch = null;
    if (fingers.size) {
      trail = [];
      return;
    }
    zoomState();
    if (board.classList.contains("is-moving") && trail.length > 1 && !still) {
      const a = trail[0];
      const b = trail[trail.length - 1];
      const ms = Math.max(16, b[0] - a[0]);
      if (e.timeStamp - b[0] < 60) {
        const throwBy = (d) => clamp(((-d / ms) * 1000) / cam.z, -2600, 2600);
        speed.x = throwBy(b[1] - a[1]);
        speed.y = throwBy(b[2] - a[2]);
      }
    }
    // After the click that follows a drag
    setTimeout(() => board.classList.remove("is-moving"), 30);
    go();
  };
  on(window, "pointerup", lift);
  on(window, "pointercancel", lift);

  // The wheel moves the board. At its end the page scrolls on, to the footer.
  on(
    board,
    "wheel",
    (e) => {
      const unit = e.deltaMode ? 18 : 1;
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const at = spotOf(e.clientX, e.clientY);
        zoomTo((goal ? goal.z : cam.z) * Math.exp(-e.deltaY * unit * 0.008), at.x, at.y);
        return;
      }
      if (window.scrollY > 2) return;
      const sideways = e.shiftKey && !e.deltaX;
      const dx = (sideways ? e.deltaY : e.deltaX) * unit;
      const dy = (sideways ? 0 : e.deltaY) * unit;
      const base = goal && !goal.spot ? goal : cam;
      let next = held(base.x + dx / cam.z, base.y + dy / cam.z);
      // Top or bottom reached: go on sideways.
      const rest = base.y + dy / cam.z - next.y;
      if (Math.abs(rest) > 0.5 && !dx) next = held(next.x + rest, next.y);
      const stuck = Math.hypot(next.x - base.x, next.y - base.y) < 0.5;
      if (stuck && dy > 0) return;
      e.preventDefault();
      if (stuck) return;
      touch();
      speed.x = speed.y = 0;
      goal = { ...next, z: goal ? goal.z : cam.z };
      go();
    },
    { passive: false },
  );
  on(board, "pointerover", (e) => {
    over = e.pointerType === "mouse" && !!e.target.closest("button");
  });

  // Keyboard: arrows move the board, Tab brings each piece to the middle.
  on(board, "keydown", (e) => {
    if (e.target.closest(".pg-tabs, .pg-zoom")) return;
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[
      e.key
    ];
    if (!step) return;
    e.preventDefault();
    touch();
    const base = goal && !goal.spot ? goal : cam;
    goal = {
      ...held(base.x + (step[0] * 160) / cam.z, base.y + (step[1] * 160) / cam.z),
      z: cam.z,
    };
    go();
  });
  // Focus must never scroll the board's own box.
  on(board, "scroll", () => board.scrollTo(0, 0));

  // The opened piece
  const name = one("h2", view);
  const about = one(".pg-text p", view);
  const facts = one("dl", view);
  const text = one(".pg-text", view);
  let vector = null;
  let cue = null;
  const empty = () => {
    vector?.destroy();
    vector = null;
    cue?.remove();
    cue = null;
    frame.replaceChildren();
  };
  off.push(empty);

  const size = (piece) => {
    const roomW = show.clientWidth;
    const roomH = isPhone() ? Math.max(260, vh * 0.56) : show.clientHeight;
    const tall = piece.ratio < 0.6;
    let w = Math.min(roomW, roomH * piece.ratio, piece.video ? 1280 : 1000);
    let h = w / piece.ratio;
    if (tall) {
      w = Math.min(roomW, 820);
      h = Math.min(roomH, w / piece.ratio);
    }
    frame.style.width = `${w}px`;
    frame.style.height = `${h}px`;
    frame.classList.toggle("is-tall", tall);
    return tall;
  };
  const fill = (piece) => {
    empty();
    name.textContent = piece.name;
    about.textContent = piece.about;
    facts.replaceChildren(
      ...[["Type", piece.line], ...(piece.facts || [])].map(([label, value]) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = label;
        dd.textContent = value;
        row.append(dt, dd);
        return row;
      }),
    );
    let media;
    if (piece.video) {
      media = document.createElement("video");
      Object.assign(media, {
        src: piece.video,
        poster: piece.image,
        muted: true,
        loop: true,
        playsInline: true,
        controls: still,
      });
      media.setAttribute("aria-label", piece.name);
      if (!still) media.play().catch(() => {});
    } else {
      media = new Image();
      media.src = (still && piece.still) || piece.image;
      media.alt = `${piece.name}. ${piece.about}`;
      media.draggable = false;
    }
    frame.append(media);
    if (piece.lottie && !still) {
      import("lottie-web/build/player/lottie_light").then(({ default: player }) => {
        if (!media.isConnected) return;
        const box = document.createElement("div");
        box.setAttribute("role", "img");
        box.setAttribute("aria-label", media.alt);
        vector = player.loadAnimation({
          container: box,
          renderer: "svg",
          loop: true,
          autoplay: true,
          path: piece.lottie,
        });
        vector.addEventListener("DOMLoaded", () => media.isConnected && media.replaceWith(box));
      });
    }
    const tall = size(piece);
    frame.scrollTop = 0;
    if (tall) {
      frame.tabIndex = 0;
      frame.setAttribute("role", "region");
      frame.setAttribute("aria-label", `${piece.name}, scroll to see all of it`);
      cue = document.createElement("span");
      cue.className = "pg-cue";
      cue.textContent = "Scroll to see all of it";
      show.append(cue);
    } else {
      ["tabindex", "role", "aria-label"].forEach((a) => frame.removeAttribute(a));
    }
    text.classList.remove("is-in");
    void text.offsetWidth;
    text.classList.add("is-in");
  };
  on(frame, "scroll", () => frame.scrollTop > 20 && cue?.classList.add("is-off"));

  // The piece grows from its place on the board, and goes back there.
  const fly = (it, back) => {
    if (still) return null;
    const r = board.getBoundingClientRect();
    const f = frame.getBoundingClientRect();
    const { x, y, z } = it.now;
    const dx = r.left + vw / 2 + x - (it.w * z) / 2 - f.left;
    const dy = r.top + vh / 2 + y - (it.h * z) / 2 - f.top;
    const small = {
      transform: `translate(${dx}px, ${dy}px) rotate(${it.tilt}deg) scale(${(it.w * z) / f.width})`,
    };
    const large = { transform: "none" };
    return frame.animate(back ? [large, small] : [small, large], {
      duration: back ? 420 : 620,
      easing: "cubic-bezier(.3, .85, .2, 1)",
      fill: back ? "forwards" : "none",
    });
  };
  const open = (it) => {
    opened = it;
    touch();
    goal = null;
    speed.x = speed.y = 0;
    window.__lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, behavior: "instant" });
    view.scrollTop = 0;
    fill(it.piece);
    draw(performance.now());
    view.classList.add("is-open");
    sec.classList.add("has-open");
    board.inert = true;
    fly(it);
    view.focus({ preventScroll: true });
  };
  const close = () => {
    if (!opened) return;
    const it = opened;
    const flight = fly(it, true);
    opened = null;
    view.classList.remove("is-open");
    sec.classList.remove("has-open");
    board.inert = false;
    if (flight) {
      flight.finished
        .then(() => {
          flight.cancel();
          if (!opened) empty();
        })
        .catch(() => {});
    } else {
      empty();
    }
    it.button.focus({ preventScroll: true });
    go();
  };
  const step = (by) => {
    const list = items.filter(shown);
    const it = list[(list.indexOf(opened) + by + list.length) % list.length];
    Object.assign(cam, held(place(it).x, place(it).y));
    opened = it;
    draw(performance.now());
    view.scrollTop = 0;
    fill(it.piece);
    if (!still) {
      frame.animate(
        [
          { opacity: 0, transform: `translateX(${by * 36}px)` },
          { opacity: 1, transform: "none" },
        ],
        { duration: 450, easing: "cubic-bezier(.3, .85, .2, 1)" },
      );
    }
  };
  items.forEach((it) => {
    on(it.button, "focus", () => {
      if (!sec.classList.contains("by-tab")) return;
      touch();
      goal = { ...held(place(it).x, place(it).y), z: cam.z };
      go();
    });
    on(it.button, "click", (e) => {
      // The end of a drag is not a click. A key press has no detail.
      if (travel > 6 && e.detail) return;
      open(it);
    });
  });
  on(one(".pg-back", view), "click", close);
  all(".pg-step button").forEach((b) => on(b, "click", () => step(Number(b.dataset.step))));
  on(view, "keydown", (e) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });

  const startZoom = () => Math.max(zoomMin, isPhone() ? 0.92 : clamp(vw / 1500, 0.95, 1.3));
  const layout = () => {
    const w = board.offsetWidth;
    const h = board.offsetHeight;
    if (!w || !h || (w === vw && h === vh)) return;
    const first = !vw;
    // A phone's address bar changes the height while scrolling: keep the place then.
    const sameWidth = w === vw;
    vw = w;
    vh = h;
    measure();
    scatter();
    area = kind ? gather() : full;
    if (first) {
      cam = { x: 0, y: -area.up, z: kind ? area.z : startZoom() };
      items.forEach((it) => {
        const p = place(it);
        const x = (p.x - cam.x) * cam.z;
        const y = (p.y - cam.y) * cam.z;
        it.from = { x: x * 0.55, y: y * 0.55, z: cam.z * 0.7, o: 0 };
        it.now = it.from;
        it.delay = Math.min(380, Math.hypot(x, y) * 0.45);
      });
      moveStart = still ? 0 : performance.now();
    } else if (kind && !sameWidth) {
      cam = { x: 0, y: -area.up, z: area.z };
    }
    cam.z = clamp(cam.z, lowest(), zoomMax);
    if (opened) {
      size(opened.piece);
      draw(performance.now());
    }
    zoomState();
    go();
  };
  setTabs();
  const resize = new ResizeObserver(layout);
  resize.observe(board);
  layout();
  const watch = new IntersectionObserver((list) => {
    inView = list[0].isIntersecting;
    go();
  });
  watch.observe(board);
  on(document, "visibilitychange", go);
  off.push(() => {
    resize.disconnect();
    watch.disconnect();
  });
}
