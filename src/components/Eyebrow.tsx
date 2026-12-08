import { Signature } from "./Logo";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <Signature />
      {children}
    </p>
  );
}
