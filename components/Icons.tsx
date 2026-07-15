type P = { className?: string };
const s = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const IconPhone = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} {...s}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />
  </svg>
);

export const IconChat = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} {...s}>
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.9-.9L3 20l1.1-3.5A8.4 8.4 0 1 1 21 11.5Z" />
  </svg>
);

export const IconArrow = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} {...s}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconInstagram = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} {...s}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconBlog = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} {...s}>
    <path d="M4 4h16v13H8l-4 3V4Z" />
    <path d="M8 9h8M8 13h5" />
  </svg>
);

export const IconYoutube = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} {...s}>
    <rect x="3" y="5" width="18" height="14" rx="4" />
    <path d="M11 9.2v5.6l4.5-2.8-4.5-2.8Z" fill="currentColor" stroke="none" />
  </svg>
);

export const IconPlay = ({ className }: P) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" className={className} {...s}>
    <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none" />
  </svg>
);
