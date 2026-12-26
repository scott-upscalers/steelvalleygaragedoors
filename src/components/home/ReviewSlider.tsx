"use client";

import { useEffect, useRef, useState } from "react";
import { BUSINESS } from "@/content/business";
import type { Review } from "@/content/reviews";
import BusinessName from "../BusinessName";
import LinkedText from "../LinkedText";
import Reveal from "../Reveal";
import Rollie from "../Rollie";
import { Chevron } from "../icons";

const FADE_MS = 300;

/** Customer reviews, one at a time, with Rollie beside them. */
export default function ReviewSlider({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const move = (step: number) => {
    if (fading) return;
    setFading(true);
    timer.current = setTimeout(() => {
      setIndex((index + step + reviews.length) % reviews.length);
      setFading(false);
    }, FADE_MS);
  };

  const review = reviews[index];

  return (
    <section id="reviews" className="video-testimonial" aria-label="Customer reviews">
      <Reveal>
        <div className="video-testimonial__panel">
          <div className="vt-slider">
            <button type="button" className="vt-slider__btn" aria-label="Previous review" onClick={() => move(-1)}>
              <Chevron direction="left" />
            </button>

            <div className="vt-slider__center">
              <div className={`review-card ${fading ? "is-fading" : ""}`.trim()} aria-live="polite">
                <figure className="review-card__body">
                  <div className="review-card__stars" role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <blockquote className="review-card__text">
                    <LinkedText>{review.text}</LinkedText>
                  </blockquote>
                  <figcaption className="review-card__author">
                    {review.author}
                    <span>
                      Google review of <BusinessName>{BUSINESS.shortName}</BusinessName>
                    </span>
                  </figcaption>
                </figure>
                <Rollie sizes="260px" className="review-card__rollie" />
              </div>
            </div>

            <button type="button" className="vt-slider__btn" aria-label="Next review" onClick={() => move(1)}>
              <Chevron direction="right" />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
