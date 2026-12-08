import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { href } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { products } from "@/content/products";
import { divisions } from "@/content/divisions";
import { ChipNav } from "@/components/ChipNav";
import { ProductIcon, Showcase, TileMosaic } from "@/components/ProductBlocks";
import { ArrowUpRight } from "@/components/Icons";

export function generateMetadata(): Metadata {
  const t = getDictionary().products;
  return pageMetadata({ path: "/produits", title: t.title, description: t.heroLead, image: "/images/zola-intentions.webp" });
}

const shortcuts = [
  { title: "Télécharger Zola", path: "/produits/zola#telecharger", image: "/images/zola/profil-photo.webp", alt: "Un profil sur Zola" },
  { title: "La sécurité sur Zola", path: "/produits/zola#confiance", image: "/images/zola/leopard-verifie.webp", alt: "Le léopard de Zola" },
  { title: "Être informé des lancements", path: "/contact?topic=product", image: "/images/team-laptops.jpg", alt: "Une équipe au travail" },
  { title: "Devenir partenaire", path: "/contact?topic=partnership", image: "/images/zola/soiree.webp", alt: "Trois amies en soirée" },
];

export default function ProductsPage() {
  const dict = getDictionary();
  const t = dict.products;
  const [featured] = products;

  return (
    <>
      {/* Icônes des produits et titre */}
      <section className="pp-head">
        <div className="container">
          <div className="pp-head__icons" aria-hidden="true">
            {products.map((p) => (
              <ProductIcon key={p.slug} product={p} size={48} />
            ))}
          </div>
          <h1 className="pp-head__title">{t.pageTitle}</h1>
        </div>
      </section>

      <ChipNav
        label={t.title}
        items={[...products.map((p) => ({ id: p.slug, label: p.shortName })), { id: "tous", label: t.allTitle }]}
      />

      {/* Grand visuel du produit phare */}
      {featured && (
        <div className="pp-visual">
          <Showcase product={featured} priority />
        </div>
      )}

      {/* Raccourcis */}
      <section className="pp-shortcuts" aria-label={t.shortcutsLabel}>
        <div className="container pp-shortcuts__grid">
          {shortcuts.map((s) => (
            <Link key={s.title} href={href(s.path)} className="shortcut">
              <span className="shortcut__text">
                <span className="shortcut__title">{s.title}</span>
                <ArrowUpRight size={18} className="shortcut__arrow" />
              </span>
              <span className="shortcut__media">
                <Image src={s.image} alt={s.alt} fill sizes="120px" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Une section par produit */}
      {products.map((p, i) => (
        <section key={p.slug} id={p.slug} className={`pp-product${i % 2 === 1 ? " pp-product--alt" : ""}`}>
          <div className="container">
            <div className="pp-product__head" data-reveal>
              <ProductIcon product={p} size={56} />
              <h2 className="pp-product__title">{p.headline}</h2>
              <p className="pp-product__lead">{p.tagline}</p>
              <Link href={href(`/produits/${p.slug}`)} className="pill pill--filled">
                {p.cta}
              </Link>
            </div>
            <TileMosaic product={p} />
          </div>
        </section>
      ))}

      {/* Tous les produits et activités du groupe */}
      <section id="tous" className="pp-all">
        <div className="container">
          <h2 className="pp-all__title">{t.allTitle}</h2>
          <div className="pp-all__grid">
            {products.map((p) => (
              <Link key={p.slug} href={href(`/produits/${p.slug}`)} className="pp-all__item">
                <ProductIcon product={p} size={28} />
                <span>{p.name}</span>
                <ArrowUpRight size={16} className="pp-all__arrow" />
              </Link>
            ))}
            {divisions.map((d) => (
              <Link key={d.slug} href={href(`/activites/${d.slug}`)} className="pp-all__item">
                <span className="pp-all__dot" style={{ background: d.color }} aria-hidden="true" />
                <span>{d.name}</span>
                <ArrowUpRight size={16} className="pp-all__arrow" />
              </Link>
            ))}
          </div>
          <p className="pp-all__note">{t.note}</p>
        </div>
      </section>
    </>
  );
}
