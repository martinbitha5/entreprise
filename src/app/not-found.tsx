import Link from "next/link";
import { getDictionary } from "@/i18n/dictionaries";
import { ArrowRight } from "@/components/Icons";
import SiteLayout from "./(site)/layout";

export default function NotFound() {
  const t = getDictionary().notFound;

  return (
    <SiteLayout>
    <section className="section">
      <div className="container">
        <div className="not-found">
          <p className="not-found__code" aria-hidden="true">
            404
          </p>
          <h1 className="h2">{t.title}</h1>
          <p className="lead">{t.text}</p>
          <Link href="/" className="btn btn--primary">
            {t.cta}
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
    </SiteLayout>
  );
}
