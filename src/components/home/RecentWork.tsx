import Image from "next/image";
import Link from "next/link";
import { RECENT_WORK } from "@/content/home";
import { PHOTOS } from "@/content/photos";
import { servicesBySlug } from "@/content/services";
import { Check, PixelEye } from "../icons";

/** Endless strip of job photos. The second copy only closes the loop, so it is hidden from assistive tech. */
export default function RecentWork() {
  return (
    <section className="cases" aria-labelledby="recent-work">
      <div className="cases__head">
        <div>
          <h2 id="recent-work" className="cases__heading">
            Real Doors. Real Garages.
          </h2>
          <p className="cases__sub">Photos from our own jobs. No stock pictures.</p>
        </div>
      </div>

      <div className="cases__track">
        <div className="cases__marquee">
          <WorkCards />
          <WorkCards duplicate />
        </div>
      </div>
    </section>
  );
}

function WorkCards({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="cases__marquee-group" aria-hidden={duplicate || undefined}>
      {RECENT_WORK.map((item, i) => {
        const photo = PHOTOS[item.photo];
        const [service] = servicesBySlug([item.service]);
        return (
          <article key={item.title} className="cs-card" data-theme={i % 2 ? "light" : "dark"}>
            <Link href={`/services/${service.slug}`} className="cs-card__media" tabIndex={duplicate ? -1 : undefined}>
              <Image className="cs-card__img" src={photo.image} alt={photo.alt} fill sizes="(max-width: 768px) 80vw, 540px" placeholder="blur" />
              <span className="cs-card__eye">
                <span className="cs-card__eye-circle">
                  <PixelEye />
                </span>
              </span>
            </Link>
            <div className="cs-card__body">
              <h3 className="cs-card__name">{item.title}</h3>
              <p className="cs-card__meta">{service.title}</p>
              <ul className="cs-card__results">
                {item.features.map((feature) => (
                  <li key={feature}>
                    <Check />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
}
