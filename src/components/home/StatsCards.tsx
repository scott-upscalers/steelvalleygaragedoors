"use client";

import Image from "next/image";
import { useRef } from "react";
import { BUSINESS } from "@/content/business";
import type { Photo } from "@/content/photos";
import { useFrameWhileVisible } from "@/hooks/useFrameWhileVisible";
import { clamp, lerp } from "@/lib/math";
import CounterNumber from "../CounterNumber";
import Rollie from "../Rollie";

/** A card starts to appear near the bottom of the screen and is solid by the middle. */
const START_AT = 0.95;
const SOLID_AT = 0.45;

type StatsCardsProps = { serviceNames: string[]; photo: Photo };

export default function StatsCards({ serviceNames, photo }: StatsCardsProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const progress = useRef<number[]>([]);

  useFrameWhileVisible(gridRef, () => {
    const cards = (gridRef.current?.children ?? []) as HTMLCollectionOf<HTMLElement>;
    Array.from(cards).forEach((card, i) => {
      const position = card.getBoundingClientRect().top / window.innerHeight;
      const target = clamp((START_AT - position) / (START_AT - SOLID_AT), 0, 1);
      progress.current[i] = lerp(progress.current[i] ?? 0, target, 0.15);
      card.style.setProperty("--card-progress", progress.current[i].toFixed(4));
    });
  });

  return (
    <section className="stats" aria-label="In numbers">
      <div className="stats__grid" ref={gridRef}>
        <article className="stat stat--card-2 stat--full" data-theme="light">
          <div className="stat__content">
            <div className="stat__tags-marquee">
              {["first", "second"].map((copy) => (
                <div key={copy} className="stat__tags-group" aria-hidden={copy === "second" || undefined}>
                  {serviceNames.map((name) => (
                    <span key={name} className="stat__tag-pill">
                      {name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div className="stat__text">
              <div className="stat__num">
                <CounterNumber value={String(BUSINESS.yearsOfExperience)} />
              </div>
              <p className="stat__label">Years of experience repairing, replacing and installing garage doors.</p>
            </div>
          </div>
          <Rollie sizes="340px" className="stat__rollie" />
        </article>

        <article className="stat stat--card-3 stat--wide" data-theme="dark">
          <div className="stat__content">
            <div className="stat__title">Emergency Service</div>
            <div className="stat__text">
              <div className="stat__num">
                <CounterNumber value="24/7" />
              </div>
              <p className="stat__label">Regular visits run Monday to Saturday, Sundays by special appointment. Emergencies any time.</p>
            </div>
          </div>
        </article>

        <article className="stat stat--card-4 stat--narrow" data-theme="light">
          <div className="stat__media-wrap" aria-hidden="true">
            <div className="stat__media-img-container stat__media-img-container--web">
              <Rollie view="head" sizes="90px" className="stat__media-img" />
            </div>
            <div className="stat__media-img-container stat__media-img-container--gbp">
              <Image src={photo.image} alt="" sizes="120px" className="stat__media-img" />
            </div>
          </div>
          <div className="stat__content">
            <div className="stat__title">Service Radius</div>
            <div className="stat__text">
              <div className="stat__num">
                <CounterNumber value={`${BUSINESS.serviceRadius.miles} mi`} />
              </div>
              <p className="stat__label">Around {BUSINESS.serviceRadius.center}, including Canton, Cleveland and Youngstown.</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
