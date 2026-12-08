/**
 * GOBLAIRE monogram: an open "G" whose crossbar is made of three segments,
 * one for each business (Tech, Travel, Digital).
 */
export function LogoMark({ className = "logo__mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M24.5 7.5A12 12 0 1 0 28 16"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M16 16h3" stroke="#2F5BFF" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M21 16h2" stroke="#E2742E" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M25.5 16h2.5" stroke="#7A4DF5" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <>
      <LogoMark />
      <span className="logo__word">
        <span className="logo__name">GOBLAIRE</span>
        <span className="logo__sub">GROUP</span>
      </span>
    </>
  );
}

export function Signature({ large = false }: { large?: boolean }) {
  return (
    <span className={large ? "signature signature--lg" : "signature"} aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}
