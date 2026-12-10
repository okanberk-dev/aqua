import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size = 16): SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
});

export const IconChevronRight = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M9.5 6l6 6-6 6" />
  </svg>
);
export const IconChevronDown = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M6 9.5l6 6 6-6" />
  </svg>
);
export const IconArrowRight = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);
export const IconArrowLeft = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M20 12H4M10 6l-6 6 6 6" />
  </svg>
);
export const IconArrowDown = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 4v15M7 14l5 5 5-5" />
  </svg>
);
export const IconArrowLong = ({ size, ...p }: P) => (
  <svg {...base(size)} viewBox="0 0 32 24" width={size ? size * 1.33 : 21} {...p}>
    <path d="M2 12h26M22 7l6 5-6 5M17 7l6 5-6 5" />
  </svg>
);
export const IconClose = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const IconMenu = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M7 9.5h10M7 14.5h10" />
  </svg>
);
export const IconList = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M7 8h10M7 12h10M7 16h10" />
  </svg>
);
export const IconPhone = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M6.6 4.5h2.6l1.3 3.6-1.8 1.2a10 10 0 005.9 5.9l1.2-1.8 3.6 1.3v2.6c0 1-.8 1.8-1.8 1.8C10.8 19.1 4.9 13.2 4.8 6.3c0-1 .8-1.8 1.8-1.8z" />
    <path d="M14.5 4.8a5 5 0 014.7 4.7M14.3 7.6a2.4 2.4 0 012.1 2.1" />
  </svg>
);
export const IconMail = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <rect x="4" y="6" width="16" height="12" rx="1.5" fill="currentColor" stroke="none" />
    <path d="M4.5 7l7.5 6 7.5-6" stroke="#fff" />
  </svg>
);
export const IconPin = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path
      d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"
      fill="currentColor"
      stroke="none"
    />
    <circle cx="12" cy="10" r="2.3" fill="#fff" stroke="none" />
  </svg>
);
export const IconHeart = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path
      d="M12 19.5s-7.5-4.6-7.5-10A4.2 4.2 0 0112 7.1a4.2 4.2 0 017.5 2.4c0 5.4-7.5 10-7.5 10z"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);
export const IconDownload = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14" />
  </svg>
);
export const IconExpand = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M4.5 9V4.5H9M15 4.5h4.5V9M19.5 15v4.5H15M9 19.5H4.5V15" />
  </svg>
);
export const IconPercent = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M18 6L6 18" />
    <circle cx="7.5" cy="7.5" r="2" />
    <circle cx="16.5" cy="16.5" r="2" />
  </svg>
);
export const IconQuestion = ({ size, ...p }: P) => (
  <svg {...base(size)} strokeWidth={1.2} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.7 9.4a2.4 2.4 0 014.6.9c0 1.6-2.3 1.9-2.3 3.4M12 16.8v.2" />
  </svg>
);
export const IconCheck = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const IconPlay = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}>
    <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" />
  </svg>
);
