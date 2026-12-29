import { hero } from "./hero.js";
import { work } from "./work.js";
import { approach } from "./approach.js";
import { skills } from "./skills.js";
import { awards } from "./awards.js";
import { brands } from "./brands.js";
import { footer } from "./footer.js";
import { cases } from "./cases.js";
import { playground } from "./playground.js";
import { header } from "./header.js";
import { mountains, rightNow } from "./mountains.js";

// Runs `start` with a kit of helpers for `root`. Returns a function that stops everything it started.
function run(root, start) {
  const off = [];
  let alive = true;
  const kit = {
    off,
    still: matchMedia("(prefers-reduced-motion: reduce)").matches,
    all: (s, el) => [...(el || root).querySelectorAll(s)],
    one: (s, el) => (el || root).querySelector(s),
    clamp: (v, a, b) => Math.max(a, Math.min(b, v)),
    isDark: () => document.documentElement.classList.contains("dark"),
    on(el, ev, fn, opt) {
      el.addEventListener(ev, fn, opt);
      off.push(() => el.removeEventListener(ev, fn, opt));
    },
    later(fn, ms) {
      const t = setTimeout(() => alive && fn(), ms);
      off.push(() => clearTimeout(t));
      return t;
    },
    // A frame loop that runs only while fn returns true.
    loop(fn) {
      let id = 0;
      const frame = (t) => {
        id = 0;
        if (alive && fn(t)) id = requestAnimationFrame(frame);
      };
      off.push(() => cancelAnimationFrame(id));
      return () => {
        if (!id) id = requestAnimationFrame(frame);
      };
    },
    // Runs fn after the light or dark theme changes.
    onTheme(fn) {
      const mo = new MutationObserver(() => fn());
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      off.push(() => mo.disconnect());
    },
  };

  start(kit);

  return () => {
    alive = false;
    off.forEach((f) => f());
  };
}

export const startHomeEffects = (root) =>
  run(root, (kit) => {
    hero(kit);
    work(kit.one(".wk"), kit);
    approach(kit.one(".hw"), kit);
    skills(kit.one(".wh"), kit);
    awards(kit.one(".aw"), kit);
    brands(kit.one(".wall"), kit);
  });

export const startFooterEffects = (root) => run(root, (kit) => footer(kit.one(".ft"), kit));

// The focus outline is for people moving with the Tab key, never after a click.
const outlineOnTab = (sec, { on }) => {
  on(window, "keydown", (e) => e.key === "Tab" && sec.classList.add("by-tab"));
  on(window, "pointerdown", () => sec.classList.remove("by-tab"));
};

export const startCasesEffects = (root) =>
  run(root, (kit) => {
    const sec = kit.one(".cq");
    outlineOnTab(sec, kit);
    cases(sec, kit);
  });

export const startPlaygroundEffects = (root, pieces, kind) =>
  run(root, (kit) => {
    const sec = kit.one(".pg");
    outlineOnTab(sec, kit);
    playground(sec, kit, pieces, kind);
  });

export const startHeaderEffects = (root) =>
  run(root, (kit) => {
    outlineOnTab(root, kit);
    header(root, kit);
  });

export const startAboutEffects = (root) =>
  run(root, (kit) => {
    mountains(kit.one(".ab-hero"), kit);
    rightNow(kit.one(".ab-list"), kit);
  });
