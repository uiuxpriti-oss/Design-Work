/** Starts every effect on the home page. Returns a function that stops them all. */
export function startHomeEffects(root: HTMLElement): () => void;

/** Starts the footer's light bars and email button. Returns a function that stops them. */
export function startFooterEffects(root: HTMLElement): () => void;

/** Starts the case study cards. Returns a function that stops them. */
export function startCasesEffects(root: HTMLElement): () => void;

/** Starts the globe on the Work page. Returns a function that stops it. */
export function startPlaygroundEffects(root: HTMLElement): () => void;
