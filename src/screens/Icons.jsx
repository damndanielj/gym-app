// Icone disegnate a mano in SVG (niente librerie): prendono il colore del testo (currentColor).
const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const IconPalette = () => (
  <svg {...base}>
    <path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A4.7 4.7 0 0 0 21 9.7C21 6 17 3 12 3z" />
    <circle cx="7.5" cy="11" r="1" />
    <circle cx="10.5" cy="7" r="1" />
    <circle cx="15.5" cy="7.5" r="1" />
  </svg>
)
export const IconSun = () => (
  <svg {...base}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
)
export const IconMoon = () => (
  <svg {...base}>
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
  </svg>
)
export const IconFlame = () => (
  <svg {...base} width={18} height={18}>
    <path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z" />
  </svg>
)
export const IconUser = () => (
  <svg {...base}>
    <circle cx="12" cy="7" r="4" />
    <path d="M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7" />
  </svg>
)
export const IconDumbbell = () => (
  <svg {...base}>
    <path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12" />
  </svg>
)
export const IconChart = () => (
  <svg {...base}>
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </svg>
)
export const IconClose = () => (
  <svg {...base} width={20} height={20}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)
export const IconBack = () => (
  <svg {...base} width={20} height={20}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
)
export const IconPlus = () => (
  <svg {...base} width={18} height={18}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)
export const IconWarning = () => (
  <svg {...base} width={20} height={20}>
    <path d="M12 3l10 18H2z" />
    <path d="M12 10v5M12 18h.01" />
  </svg>
)
export const IconRotate = () => (
  <svg {...base} width={14} height={14}>
    <path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 3v5h-5" />
  </svg>
)

export const IconTimer = () => (
  <svg {...base} width={18} height={18}>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2.5M9 2h6" />
  </svg>
)

export const IconCheck = () => (
  <svg {...base}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)
export const IconRadio = () => (
  <svg {...base}>
    <rect x="3" y="8" width="18" height="12" rx="2" />
    <path d="M7 8l10-5M15 14h2M7 12v4" />
    <circle cx="10.5" cy="14" r="2" />
  </svg>
)
export const IconSwap = () => (
  <svg {...base}>
    <circle cx="9" cy="7" r="3" />
    <path d="M3 20v-1a5 5 0 0 1 5-5h2M16 11l3 3-3 3M22 14h-6" />
  </svg>
)
