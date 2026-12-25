import type { MouseEvent } from "react";

/** Moves inside the app on a plain click. Ctrl, Cmd, Shift and middle clicks stay with the browser. */
export const inApp = (go: () => void) => (e: MouseEvent) => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  go();
};
