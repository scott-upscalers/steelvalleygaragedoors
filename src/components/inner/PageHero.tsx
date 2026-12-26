import Link from "next/link";
import type { Crumb } from "@/lib/schema";
import LinkedText from "../LinkedText";
import Reveal from "../Reveal";
import Rollie from "../Rollie";

type PageHeroProps = { title: string; subtitle: string; crumbs: Crumb[] };

/** Heading block for inner pages, with Rollie standing on its bottom edge on wide screens. */
export default function PageHero({ title, subtitle, crumbs }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="page-hero__inner">
        <div>
          <Breadcrumbs crumbs={crumbs} className="page-hero__breadcrumbs" />
          <h1 className="page-hero__title">{title}</h1>
          <Reveal>
            <p className="page-hero__subtitle">
              <LinkedText>{subtitle}</LinkedText>
            </p>
          </Reveal>
        </div>
        <Rollie sizes="(max-width: 1023px) 0px, 240px" className="page-hero__rollie" />
      </div>
    </section>
  );
}

export function Breadcrumbs({ crumbs, className }: { crumbs: Crumb[]; className: string }) {
  return (
    <nav className={className} aria-label="Breadcrumb">
      <ol>
        {crumbs.map((crumb, i) => (
          <li key={crumb.href}>
            {i === crumbs.length - 1 ? <span aria-current="page">{crumb.label}</span> : <Link href={crumb.href}>{crumb.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
