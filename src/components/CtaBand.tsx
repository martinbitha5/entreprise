import Link from "next/link";
import { ArrowRight } from "./Icons";

type Props = {
  title: string;
  text: string;
  cta: string;
  href: string;
  variant?: "dark" | "light";
};

export function CtaBand({ title, text, cta, href, variant = "dark" }: Props) {
  return (
    <div className={variant === "light" ? "cta-band cta-band--light" : "cta-band"} data-reveal>
      <div className="cta-band__text">
        <h2 className="h2">{title}</h2>
        <p className="lead">{text}</p>
      </div>
      <Link href={href} className={variant === "light" ? "btn btn--primary" : "btn btn--light"}>
        {cta}
        <ArrowRight />
      </Link>
    </div>
  );
}
