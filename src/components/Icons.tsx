type IconProps = { size?: number; className?: string };

export function ArrowRight({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowLeft({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M14 8H3M7 4L3 8l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronDown({ size = 12, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true" className={className}>
      <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon({ size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon({ size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function CheckIcon({ size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Icônes de la barre compacte mobile (en-tête après défilement). */
const stroke = { stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function BriefcaseIcon({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" {...stroke} />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" {...stroke} />
    </svg>
  );
}

export function AppsIcon({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.8" {...stroke} />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" {...stroke} />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" {...stroke} />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" {...stroke} />
    </svg>
  );
}

export function NewsIcon({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 4h11a1 1 0 0 1 1 1v14a1 1 0 0 0 1 1H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1Z" {...stroke} />
      <path d="M17 9h2a1 1 0 0 1 1 1v8a2 2 0 0 1-2 2M8 8h5M8 12h5M8 16h3" {...stroke} />
    </svg>
  );
}

export function MailIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="2" {...stroke} />
      <path d="m4 7 8 6 8-6" {...stroke} />
    </svg>
  );
}

/* Logos des réseaux sociaux (formes simplifiées, une couleur). */
export function LinkedInIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z" />
    </svg>
  );
}

export function FacebookIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.86.24-1.45 1.48-1.45H16.5V4.47A20 20 0 0 0 14.3 4.35c-2.2 0-3.7 1.34-3.7 3.8v2.35H8.1v3h2.5V21h2.9Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function XIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.75 3.5h3.07l-6.7 7.66L22 20.5h-6.17l-4.83-6.32-5.53 6.32H2.4l7.17-8.2L2 3.5h6.33l4.37 5.77 5.05-5.77Zm-1.08 15.2h1.7L7.4 5.2H5.58l11.09 13.5Z" />
    </svg>
  );
}

export function TikTokIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3.1a7.3 7.3 0 0 1-3.8-1.2v6.2a5.8 5.8 0 1 1-5.8-5.8c.3 0 .6 0 .9.1v3.2a2.7 2.7 0 1 0 1.9 2.6V3h2.9Z" />
    </svg>
  );
}

export function ThreadsIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.19 21.5h-.01c-2.86-.02-5.06-.96-6.54-2.8C4.33 17.07 3.66 14.8 3.63 12v-.01c.03-2.8.7-5.07 2.01-6.7C7.12 3.46 9.32 2.52 12.18 2.5h.01c2.19.02 4.03.58 5.45 1.68 1.34 1.03 2.29 2.5 2.81 4.37l-1.64.46c-.89-3.16-3.13-4.77-6.63-4.8-2.32.02-4.07.75-5.21 2.17-1.07 1.33-1.62 3.25-1.64 5.72.02 2.47.57 4.39 1.64 5.72 1.14 1.42 2.89 2.15 5.21 2.17 2.09-.02 3.48-.51 4.63-1.64 1.32-1.29 1.3-2.88.87-3.85-.25-.57-.7-1.05-1.31-1.41-.15 1.08-.5 1.95-1.03 2.61-.71.88-1.72 1.37-3 1.44-.97.05-1.9-.18-2.62-.66-.86-.56-1.36-1.42-1.41-2.42-.1-1.97 1.46-3.39 3.89-3.53.86-.05 1.67-.01 2.42.11-.1-.6-.3-1.08-.6-1.42-.41-.47-1.05-.71-1.9-.72h-.02c-.68 0-1.6.19-2.19 1.07l-1.41-.95c.79-1.17 2.07-1.81 3.6-1.81h.04c2.56.02 4.08 1.6 4.24 4.35.09.04.17.08.26.12 1.21.57 2.09 1.42 2.56 2.48.65 1.46.71 3.85-1.24 5.75-1.49 1.46-3.29 2.12-5.84 2.14Zm.8-9.25c-.19 0-.39 0-.59.02-1.47.08-2.38.76-2.33 1.72.05 1.01 1.16 1.48 2.24 1.42.99-.05 2.28-.44 2.5-3.01-.58-.1-1.18-.15-1.82-.15Z" />
    </svg>
  );
}
