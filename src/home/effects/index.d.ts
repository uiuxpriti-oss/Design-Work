import type { Kind, Piece } from "../../work/data";

/** Starts every effect on the home page. Returns a function that stops them all. */
export function startHomeEffects(root: HTMLElement): () => void;

/** Starts the footer's light bars and email button. Returns a function that stops them. */
export function startFooterEffects(root: HTMLElement): () => void;

/** Starts the case study cards. Returns a function that stops them. */
export function startCasesEffects(root: HTMLElement): () => void;

/** Starts the board on the Work page, opened with a filter. Returns a function that stops it. */
export function startPlaygroundEffects(
  root: HTMLElement,
  pieces: Piece[],
  kind: Kind | "",
): () => void;

/** Starts the icon menu in the header. Returns a function that stops it. */
export function startHeaderEffects(root: HTMLElement): () => void;

/** Starts the mountains and the "right now" list on the About page. Returns a function that stops them. */
export function startAboutEffects(root: HTMLElement): () => void;
