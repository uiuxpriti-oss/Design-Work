const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const LockIcon = () => (
  <svg {...stroke} strokeWidth={2.2} className="lock">
    <rect x="5" y="11" width="14" height="9" rx="2.5" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);
export const OpenIcon = () => (
  <svg {...stroke}>
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
);
export const CloseIcon = () => (
  <svg {...stroke}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);
export const BackIcon = () => (
  <svg {...stroke}>
    <path d="m15 5-7 7 7 7" />
  </svg>
);
export const NextIcon = () => (
  <svg {...stroke}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);
