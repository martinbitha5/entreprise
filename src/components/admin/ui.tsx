import Link from "next/link";

export function PageHeader({
  title,
  text,
  actions,
  back,
}: {
  title: string;
  text?: string;
  actions?: React.ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <header className="adm-page-head">
      <div>
        {back && (
          <Link href={back.href} className="adm-back">
            ← {back.label}
          </Link>
        )}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
      {actions && <div className="adm-page-head__actions">{actions}</div>}
    </header>
  );
}

export function Card({ children, title, actions }: { children: React.ReactNode; title?: string; actions?: React.ReactNode }) {
  return (
    <section className="adm-card">
      {(title || actions) && (
        <div className="adm-card__head">
          {title && <h2>{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export type Tone = "neutral" | "blue" | "green" | "orange" | "red" | "purple";

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: Tone }) {
  return <span className={`adm-badge adm-badge--${tone}`}>{children}</span>;
}

export function Empty({ children }: { children: React.ReactNode }) {
  return <p className="adm-empty">{children}</p>;
}

export function Notice({ tone = "info", children }: { tone?: "info" | "ok" | "error"; children: React.ReactNode }) {
  return (
    <p className={`adm-alert adm-alert--${tone}`} role={tone === "error" ? "alert" : "status"}>
      {children}
    </p>
  );
}

const dateFormat = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric" });
const dateTimeFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Kinshasa",
});

export function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  const d = value.length === 10 ? new Date(`${value}T12:00:00Z`) : new Date(value);
  return dateFormat.format(d);
}

export function formatDateTime(value: string) {
  return dateTimeFormat.format(new Date(value));
}

export function formatMoney(amount: number, currency: string) {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency, minimumFractionDigits: 2 }).format(amount);
}
