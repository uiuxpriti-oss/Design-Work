// The film on the About page plays in view. A click on the chai is a break: the film stops, and goes on with the next click.
export function photo(sec, { one, on, off, still, clamp, loop }) {
  const box = one(".ab-photo", sec);
  const film = one("video", box);
  const chai = one(".ab-chai", sec);
  let held = still;
  let seen = false;
  const update = () => {
    if (seen && !held) film.play().catch(() => {});
    else film.pause();
    chai.setAttribute("aria-label", held ? "Play the film" : "Pause the film");
  };
  update();
  const view = new IntersectionObserver((r) => {
    seen = r[0].isIntersecting;
    update();
  });
  view.observe(box);
  off.push(() => view.disconnect());
  on(chai, "click", () => {
    held = !held;
    update();
  });
  if (still || !matchMedia("(hover: hover)").matches) return;
  const to = { x: 0, y: 0 };
  const now = { x: 0, y: 0 };
  const drift = loop(() => {
    now.x += (to.x - now.x) * 0.05;
    now.y += (to.y - now.y) * 0.05;
    sec.style.setProperty("--dx", now.x.toFixed(3));
    sec.style.setProperty("--dy", now.y.toFixed(3));
    return Math.hypot(to.x - now.x, to.y - now.y) > 0.002;
  });
  on(sec, "pointermove", (e) => {
    const r = sec.getBoundingClientRect();
    to.x = clamp((e.clientX - r.left) / r.width - 0.5, -0.5, 0.5) * -1.6;
    to.y = clamp((e.clientY - r.top) / r.height - 0.5, -0.5, 0.5) * -1.6;
    drift();
  });
  on(sec, "pointerleave", () => {
    to.x = to.y = 0;
    drift();
  });
}

// "Right now": the things I'm working on, one after the other.
export function rightNow(box, { all, on, still, off }) {
  const items = all("li", box);
  let at = 0,
    held = false;
  const show = (i) => {
    items.forEach((el, k) => {
      el.classList.toggle("is-on", k === i);
      el.classList.toggle("is-gone", k === at && k !== i);
    });
    at = i;
  };
  show(0);
  if (still) return;
  on(box, "pointerenter", () => {
    held = true;
  });
  on(box, "pointerleave", () => {
    held = false;
  });
  const id = setInterval(() => !held && show((at + 1) % items.length), 2800);
  off.push(() => clearInterval(id));
}
