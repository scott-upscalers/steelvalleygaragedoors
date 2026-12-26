"use client";

import { useRef, type PointerEvent } from "react";
import { BUSINESS } from "@/content/business";
import type { Crumb } from "@/lib/schema";
import BusinessName from "../BusinessName";
import Rollie from "../Rollie";
import { Breadcrumbs } from "./PageHero";

const DAMPING = 30;

/** Dark opening panel where Rollie's card leans with the pointer. */
export default function AboutHero({ crumbs }: { crumbs: Crumb[] }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - (box.left + box.width / 2)) / DAMPING;
    const y = (event.clientY - (box.top + box.height / 2)) / DAMPING;
    card.style.transition = "none";
    card.style.transform = `translate3d(${x}px, ${y}px, 0) rotateY(${x * 0.5}deg) rotateX(${-y * 0.5}deg)`;
  };
  const onPointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transition = "";
    cardRef.current.style.transform = "";
  };

  return (
    <section className="about-hero" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="about-hero__glow-1" />
      <div className="about-hero__glow-2" />
      <div className="about-hero__inner">
        <div className="about-hero__text">
          <Breadcrumbs crumbs={crumbs} className="about-hero__breadcrumbs" />
          <h1 className="about-hero__title">{BUSINESS.yearsOfExperience} years of honest work.</h1>
          <p className="about-hero__subtitle">
            <BusinessName /> repairs and installs garage doors across Northeast Ohio, and treats every customer like family and friends.
          </p>
        </div>
        <div className="about-hero__visual">
          <div className="about-hero__card" ref={cardRef}>
            <div className="about-hero__card-glow" />
            <Rollie alt={`${BUSINESS.mascot} the penguin, the ${BUSINESS.shortName} mascot`} sizes="320px" className="about-hero__3d-img" eager />
          </div>
        </div>
      </div>
    </section>
  );
}
