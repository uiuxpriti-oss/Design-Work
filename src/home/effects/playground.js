// The playground: films play in view, the picture leans to the pointer, a tile opens with its details.
export function playground(sec, { all, one, on, off, clamp, still, loop }, pieces) {
  const rows = () => one(".pg-rows");
  const view = one(".pg-view");
  const frame = one(".pg-frame");
  const show = one(".pg-show");
  const isPhone = () => innerWidth <= 760;
  let opened = null; // the tile

  const pieceOf = (el) => pieces.find((p) => p.name === el.dataset.name);
  const tiles = () => all(".pg-tile", rows());

  // Rows rise in once, and films play only while they are in view.
  const visible = new Set();
  const films = () =>
    all("video", rows()).forEach((v) => {
      if (visible.has(v) && !opened && !still && !document.hidden) v.play().catch(() => {});
      else v.pause();
    });
  const rise = new IntersectionObserver(
    (list) =>
      list.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        rise.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  const play = new IntersectionObserver((list) => {
    list.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    films();
  });
  const scan = () => {
    visible.clear();
    all(".pg-row", rows()).forEach((r) => rise.observe(r));
    all("video", rows()).forEach((v) => play.observe(v));
  };
  scan();
  // Another filter puts new rows on the page.
  const change = new MutationObserver(scan);
  change.observe(one(".pg-page"), { childList: true });
  on(document, "visibilitychange", films);
  off.push(() => [rise, play, change].forEach((o) => o.disconnect()));

  // A soft light follows the pointer over a tile, and its picture leans a little.
  if (!still && matchMedia("(hover: hover)").matches) {
    let tile = null;
    const to = { x: 0.5, y: 0.5 };
    const at = { x: 0.5, y: 0.5 };
    const lean = loop(() => {
      if (!tile) return false;
      at.x += (to.x - at.x) * 0.09;
      at.y += (to.y - at.y) * 0.09;
      tile.style.setProperty("--x", at.x.toFixed(4));
      tile.style.setProperty("--y", at.y.toFixed(4));
      return Math.hypot(to.x - at.x, to.y - at.y) > 0.001;
    });
    on(sec, "pointermove", (e) => {
      const next = e.target.closest?.(".pg-tile") || null;
      if (next !== tile) {
        tile?.style.removeProperty("--x");
        tile?.style.removeProperty("--y");
        tile = next;
        at.x = at.y = 0.5;
      }
      if (!tile) return;
      const r = tile.getBoundingClientRect();
      to.x = clamp((e.clientX - r.left) / r.width, 0, 1);
      to.y = clamp((e.clientY - r.top) / r.height, 0, 1);
      lean();
    });
  }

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
    const roomH = isPhone() ? Math.max(260, innerHeight * 0.56) : show.clientHeight;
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

  // The piece grows from its tile, and goes back there.
  const fly = (tile, back) => {
    if (still) return null;
    const pic = one(".pg-pic", tile).getBoundingClientRect();
    const f = frame.getBoundingClientRect();
    const small = {
      transform: `translate(${pic.left - f.left}px, ${pic.top - f.top}px) scale(${pic.width / f.width})`,
    };
    const large = { transform: "none" };
    return frame.animate(back ? [large, small] : [small, large], {
      duration: back ? 420 : 620,
      easing: "cubic-bezier(.3, .85, .2, 1)",
      fill: back ? "forwards" : "none",
    });
  };
  const page = one(".pg-page");
  let from = null; // what was pressed, to give the focus back
  const lock = (locked) => {
    document.documentElement.classList.toggle("pg-locked", locked);
    if (locked) window.__lenis?.stop();
    else window.__lenis?.start();
  };
  off.push(() => lock(false));
  const open = (tile, button) => {
    opened = tile;
    from = button;
    view.scrollTop = 0;
    lock(true);
    fill(pieceOf(tile));
    films();
    view.classList.add("is-open");
    page.inert = true;
    fly(tile);
    view.focus({ preventScroll: true });
  };
  const close = () => {
    if (!opened) return;
    const flight = fly(opened, true);
    opened = null;
    view.classList.remove("is-open");
    page.inert = false;
    lock(false);
    films();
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
    from.focus({ preventScroll: true });
  };
  const step = (by) => {
    const list = tiles();
    opened = list[(list.indexOf(opened) + by + list.length) % list.length];
    from = opened;
    // The page behind follows, so Back returns to this piece.
    opened.scrollIntoView({ block: "center", behavior: "instant" });
    view.scrollTop = 0;
    fill(pieceOf(opened));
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
  on(page, "click", (e) => {
    const button = e.target.closest("button[data-name]");
    if (button) open(tiles().find((t) => t.dataset.name === button.dataset.name), button);
  });
  on(one(".pg-back", view), "click", close);
  all(".pg-step button").forEach((b) => on(b, "click", () => step(Number(b.dataset.step))));
  on(view, "keydown", (e) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });
  on(window, "resize", () => opened && size(pieceOf(opened)));
}
