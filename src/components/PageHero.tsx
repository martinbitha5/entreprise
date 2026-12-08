import Image from "next/image";
import { Eyebrow } from "./Eyebrow";
import { Breadcrumb, type Crumb } from "./Breadcrumb";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  image?: string;
  imageAlt?: string;
  crumbs?: Crumb[];
  crumbLabel?: string;
  children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, lead, image, imageAlt = "", crumbs, crumbLabel = "Breadcrumb", children }: Props) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          {crumbs && <Breadcrumb items={crumbs} label={crumbLabel} />}
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="h1">{title}</h1>
          {lead && <p className="lead page-hero__lead">{lead}</p>}
          {children}
        </div>
        {image && (
          <div className="page-hero__image">
            <div className="media">
              <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1408px) 100vw, 1280px" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
