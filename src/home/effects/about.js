// The photo on the About page: the camera takes you to the next one, and the things around it follow the pointer.
export function photo(sec, { all, one, on, still, clamp, loop }) {
  const box = one(".ab-photo", sec);
  const photos = all("img", box);
  let at = 0;
  on(one(".ab-camera", sec), "click", () => {
    photos[at].classList.remove("is-on");
    photos[at].setAttribute("aria-hidden", "true");
    at = (at + 1) % photos.length;
    photos[at].classList.add("is-on");
    photos[at].removeAttribute("aria-hidden");
    if (still) return;
    box.classList.remove("is-flash");
    void box.offsetWidth;
    box.classList.add("is-flash");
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
