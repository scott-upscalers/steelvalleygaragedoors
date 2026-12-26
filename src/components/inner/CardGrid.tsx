import Link from "next/link";
import Reveal from "../Reveal";
import { ArrowUpRight } from "../icons";

export type GridCard = { href: string; title: string; text: string; tags: string[] };

/** Card colours in order, set so that no two neighbours match in a three-column grid. */
const THEMES = ["red", "dark", "light", "dark", "light", "red", "light", "red", "dark"] as const;

type CardGridProps = { cards: GridCard[]; title?: string; numbered?: boolean };

export default function CardGrid({ cards, title, numbered = false }: CardGridProps) {
  return (
    <section className="services-hub">
      {title && <h2 className="services-hub__heading">{title}</h2>}
      <ol className="services-hub__grid">
        {cards.map((card, i) => (
          <li key={card.href}>
            <Reveal className="services-hub__cell">
              <Link href={card.href} className={`services-hub__card services-hub__card--${THEMES[i % THEMES.length]}`}>
                {numbered && (
                  <span className="services-hub__card-number" aria-hidden="true">
                    /{String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <h3 className="services-hub__card-title">{card.title}</h3>
                <p className="services-hub__card-desc">{card.text}</p>
                <span className="services-hub__card-tags">
                  {card.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
                <span className="services-hub__card-arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
