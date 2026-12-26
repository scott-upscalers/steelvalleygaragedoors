import { PHOTOS } from "@/content/photos";
import type { DetailSection } from "@/content/types";
import LinkedText from "../LinkedText";
import Reveal from "../Reveal";
import { Check } from "../icons";
import TiltPhoto from "./TiltPhoto";

/** Numbered text-and-photo rows that alternate sides. */
export default function DetailRows({ sections }: { sections: DetailSection[] }) {
  return (
    <section className="service-detail" aria-label="Details">
      {sections.map((section, i) => (
        <Reveal key={section.title} className={`service-detail__row service-detail__row--${i % 2 ? "right" : "left"}`}>
          <div className="service-detail__text">
            <span className="service-detail__number" aria-hidden="true">
              /{String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="service-detail__title">{section.title}</h2>
            <p className="service-detail__desc">
              <LinkedText>{section.body}</LinkedText>
            </p>
            <ul className="service-detail__benefits">
              {section.points.map((point) => (
                <li key={point}>
                  <Check className="service-detail__check" />
                  <span>
                    <LinkedText>{point}</LinkedText>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <TiltPhoto photo={PHOTOS[section.photo]} />
        </Reveal>
      ))}
    </section>
  );
}
