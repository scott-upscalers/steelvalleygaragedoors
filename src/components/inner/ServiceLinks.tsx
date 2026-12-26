import Link from "next/link";

type ServiceLinksProps = { title: string; links: { label: string; slug: string }[] };

/** Compact row of links to service pages. */
export default function ServiceLinks({ title, links }: ServiceLinksProps) {
  return (
    <section className="service-links" aria-labelledby="service-links-title">
      <h2 id="service-links-title">{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <Link href={`/services/${link.slug}`}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
