// Awards: one sentence. Each underlined name shows its certificate, and opens it on click.
export function awards(sec, { all, one, on, later, loop, still, clamp }) {
  const at = (e, el) => {
      const r = el.getBoundingClientRect(),
        k = r.width / el.offsetWidth || 1;
      return [(e.clientX - r.left) / k, (e.clientY - r.top) / k];
    },
    sm = () => sec.offsetWidth < 761;
  const btn = all("[data-a]", sec),
    v = one(".vwr", sec),
    fr = one(".fr", v),
    cap = one("p", v),
    shut = one(".x", v),
    name = [
      "Best Performer of the Quarter, Lumenore, 2026",
      "Digital Skills: User Experience, Accenture on FutureLearn, 2022",
      "User Experience Design Essentials, Udemy, 2022",
      "Emotional Well Being with EaR, EHAC and SSISM, 2021",
    ],
    alt = [
      "Trophy and certificate for Best Performer of the Quarter, January to March 2026",
      "Certificate of Achievement from Accenture on FutureLearn",
      "Certificate of Completion from Udemy",
      "Certificate of Participation from EHAC and SSISM",
    ],
    src = {};
  all("img", sec).forEach((m) => {
    src[m.dataset.i] = m;
  });
  let from = null;
  const open = (i, b) => {
      from = b;
      const m = src[i].cloneNode();
      m.className = "";
      m.removeAttribute("style");
      m.alt = alt[i];
      fr.replaceChildren(m);
      cap.textContent = name[i];
      v.style.setProperty("--vh", Math.max(260, sec.offsetHeight - 170) + "px");
      v.hidden = false;
      void v.offsetWidth;
      v.classList.add("on");
      shut.focus({ preventScroll: true });
    },
    close = () => {
      if (v.hidden) return;
      v.classList.remove("on");
      later(
        () => {
          v.hidden = true;
        },
        still ? 0 : 350,
      );
      if (from) from.focus({ preventScroll: true });
    };
  on(shut, "click", close);
  on(v, "click", (e) => {
    if (e.target === v) close();
  });
  on(v, "keydown", (e) => {
    if (e.key === "Escape") close();
    if (e.key === "Tab") {
      e.preventDefault();
      shut.focus();
    }
  });
  let last = 0;
  const ease = (step) => {
    const run = loop((n) => {
      const dt = Math.min(0.05, Math.max(0.001, (n - last) / 1000));
      last = n;
      return step(dt);
    });
    return () => {
      last = performance.now();
      run();
    };
  };
  const flo = one(".flo", sec),
    pic = all("img", flo);
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    r = 0,
    cur = -1;
  const go = ease((dt) => {
    const c = still ? 1 : 1 - Math.exp(-dt * 9),
      dx = tx - x;
    x += dx * c;
    y += (ty - y) * c;
    r += (clamp(dx * 0.06, -9, 9) - r) * c;
    flo.style.transform =
      "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + r.toFixed(2) + "deg)";
    return Math.abs(dx) + Math.abs(ty - y) + Math.abs(r) > 0.3;
  });
  const show = (i) => {
    cur = i;
    pic.forEach((p, j) => p.classList.toggle("on", j === i));
    btn.forEach((b, j) => b.classList.toggle("on", j === i));
    sec.classList.toggle("hot", i >= 0 && !sm());
  };
  const low = () => {
      const p = one(".big", sec);
      return p.offsetTop + p.offsetHeight + (sm() ? 164 : 188);
    },
    dock = () => {
      tx = sec.offsetWidth / 2;
      ty = low();
      if (!y) {
        x = tx;
        y = ty;
      }
      go();
    },
    room = (mx) => {
      const w = pic[Math.max(0, cur)].offsetWidth / 2 + 16;
      tx = clamp(mx, w, sec.offsetWidth - w);
      ty = low();
    };
  const idle = () => {
    show(0);
    sec.classList.remove("hot");
    btn[0].classList.remove("on");
    dock();
  };
  btn.forEach((b, i) => {
    on(b, "pointerenter", (e) => {
      if (e.pointerType !== "mouse" || sm()) return;
      show(i);
      room(at(e, sec)[0]);
      go();
    });
    on(b, "pointerleave", () => {
      if (!sm()) idle();
    });
    on(b, "focus", () => {
      if (sm() || !b.matches(":focus-visible")) return;
      const q = b.getBoundingClientRect(),
        s = sec.getBoundingClientRect(),
        k = s.width / sec.offsetWidth || 1;
      show(i);
      room((q.left + q.width / 2 - s.left) / k);
      go();
    });
    on(b, "blur", () => {
      if (!sm()) idle();
    });
    on(b, "click", () => {
      if (sm() && cur !== i) {
        show(i);
        return;
      }
      open(i, b);
    });
  });
  on(sec, "pointermove", (e) => {
    if (sec.classList.contains("hot") && e.pointerType === "mouse") {
      room(at(e, sec)[0]);
      go();
    }
  });
  const fit = () => {
    if (sm()) {
      show(Math.max(0, cur));
      dock();
    } else idle();
  };
  fit();
  on(window, "resize", fit);
  later(fit, 600);
}
