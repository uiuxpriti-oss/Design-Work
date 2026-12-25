// Brands: the point where the four tiles meet moves away from the pointer, so the tile under it opens up.
export function brands(el, { on, loop, still, clamp }) {
  let x = 0.5,
    y = 0.4,
    tx = 0.5,
    ty = 0.4;
  const set = () => {
    el.style.setProperty("--sx", x.toFixed(4));
    el.style.setProperty("--sy", y.toFixed(4));
  };
  const run = loop(() => {
    x += (tx - x) * 0.09;
    y += (ty - y) * 0.09;
    const end = Math.abs(tx - x) + Math.abs(ty - y) < 0.0008;
    if (end) {
      x = tx;
      y = ty;
    }
    set();
    return !end;
  });
  const to = (a, b) => {
    tx = a;
    ty = b;
    if (still) {
      x = a;
      y = b;
      set();
    } else run();
  };
  on(el, "pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect(),
      a = (e.clientX - r.left) / r.width,
      b = (e.clientY - r.top) / r.height;
    to(
      0.5 + clamp((0.5 - a) * 1.5, -0.5, 0.5) * 0.32,
      0.4 + clamp((0.4 - b) * 1.6, -0.5, 0.5) * 0.26,
    );
  });
  on(el, "pointerleave", () => {
    to(0.5, 0.4);
  });
}
