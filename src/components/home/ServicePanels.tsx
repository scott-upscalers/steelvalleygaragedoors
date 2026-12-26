import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PANELS, type Panel } from "@/content/home";
import { PHOTOS } from "@/content/photos";
import { servicesBySlug } from "@/content/services";
import Rollie from "../Rollie";
import { PixelEye } from "../icons";

const CARD_SIZES = "(max-width: 760px) 90vw, 45vw";

/** Tall service panels that stack over each other as the page scrolls. */
export default function ServicePanels() {
  return (
    <section className="services" aria-label="What we do">
      {PANELS.map((panel, i) => (
        <article key={panel.title} className="svc" data-theme={panel.theme} style={{ "--i": i } as CSSProperties}>
          <div className="svc__inner">
            <header className="svc__head">
              <h2 className="svc__title">{panel.title}</h2>
              <span className="svc__num" aria-hidden="true">
                /{String(i + 1).padStart(2, "0")}
              </span>
            </header>
            <p className="svc__desc">{panel.text}</p>
            <div className="svc__cards">
              {panel.cards.map((card) => (
                <PanelCard key={card.service} card={card} />
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

function PanelCard({ card }: { card: Panel["cards"][number] }) {
  const [service] = servicesBySlug([card.service]);
  return (
    <Link href={`/services/${service.slug}`} className="scard" aria-label={service.title}>
      {card.photo === "rollie" ? (
        <Rollie sizes="320px" className="scard__rollie" />
      ) : (
        <Image className="scard__img" src={PHOTOS[card.photo].image} alt="" fill sizes={CARD_SIZES} placeholder="blur" />
      )}
      <span className="scard__eye">
        <span className="scard__eye-circle">
          <PixelEye />
        </span>
      </span>
      <span className="scard__tags">
        {card.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </span>
    </Link>
  );
}
