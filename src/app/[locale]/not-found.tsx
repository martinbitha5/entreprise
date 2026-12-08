"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { ArrowRight } from "@/components/Icons";

export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = isLocale(params?.locale) ? params.locale : "en";
  const t = getDictionary(locale).notFound;

  return (
    <section className="section">
      <div className="container">
        <div className="not-found">
          <p className="not-found__code" aria-hidden="true">
            404
          </p>
          <h1 className="h2">{t.title}</h1>
          <p className="lead">{t.text}</p>
          <Link href={`/${locale}`} className="btn btn--primary">
            {t.cta}
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
