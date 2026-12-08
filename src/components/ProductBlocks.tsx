import Image from "next/image";
import Link from "next/link";
import type { Product, ProductTile } from "@/content/products";
import { href } from "@/lib/site";
import { ArrowUpRight } from "./Icons";

/** Capture d'écran présentée dans un cadre de téléphone. */
export function Phone({ src, alt, sizes = "280px", priority = false }: { src: string; alt: string; sizes?: string; priority?: boolean }) {
  return (
    <div className="phone">
      <div className="phone__screen">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}

export function ProductIcon({ product, size = 56 }: { product: Product; size?: number }) {
  return (
    <Image
      className="product-icon"
      src={product.icon}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
    />
  );
}

/** Grand visuel : trois téléphones sur le dégradé du produit, ou sa photo. */
export function Showcase({ product, priority = false }: { product: Product; priority?: boolean }) {
  const style = { "--g1": product.gradient[0], "--g2": product.gradient[1] } as React.CSSProperties;
  if (product.showcase && product.showcase.length >= 3) {
    return (
      <div className="showcase" style={style}>
        <div className="showcase__phones">
          {product.showcase.slice(0, 3).map((s, i) => (
            <div key={s} className={`showcase__phone showcase__phone--${i}`}>
              <Phone src={s} alt="" sizes="(max-width: 720px) 40vw, 300px" priority={priority} />
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="showcase showcase--photo" style={style}>
      <Image src={product.image} alt={product.imageAlt} fill sizes="100vw" priority={priority} />
    </div>
  );
}

/** Tuile pastel : petite étiquette, texte centré, visuel facultatif, flèche. */
export function Tile({ product, tile }: { product: Product; tile: ProductTile }) {
  return (
    <Link href={href(`/produits/${product.slug}#${tile.anchor}`)} className={`tile tile--${tile.tone}`} data-reveal>
      {tile.screen && (
        <div className="tile__visual tile__visual--screen">
          <Phone src={tile.screen} alt={tile.alt ?? ""} sizes="220px" />
        </div>
      )}
      {tile.illustration && (
        <div className="tile__visual tile__visual--illustration">
          <Image src={tile.illustration} alt={tile.alt ?? ""} width={200} height={200} />
        </div>
      )}
      <span className="tile__label">{tile.label}</span>
      <p className="tile__text">{tile.text}</p>
      <ArrowUpRight size={18} className="tile__arrow" />
    </Link>
  );
}

/**
 * Mosaïque de tuiles en deux colonnes. Les tuiles sont réparties
 * alternativement à gauche et à droite, comme une colonne de magazine.
 */
export function TileMosaic({ product }: { product: Product }) {
  const left = product.tiles.filter((_, i) => i % 2 === 0);
  const right = product.tiles.filter((_, i) => i % 2 === 1);
  return (
    <div className="tile-mosaic">
      <div className="tile-mosaic__col">
        {left.map((t) => (
          <Tile key={t.label} product={product} tile={t} />
        ))}
      </div>
      <div className="tile-mosaic__col">
        {right.map((t) => (
          <Tile key={t.label} product={product} tile={t} />
        ))}
      </div>
    </div>
  );
}
