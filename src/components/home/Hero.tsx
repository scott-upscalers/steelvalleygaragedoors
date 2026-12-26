"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BUSINESS } from "@/content/business";
import type { Photo } from "@/content/photos";
import { useFrameWhileVisible } from "@/hooks/useFrameWhileVisible";
import { clamp, lerp } from "@/lib/math";
import BusinessName from "../BusinessName";
import Rollie from "../Rollie";
import { ArrowUpRight } from "../icons";

const PHRASE_REPEATS = 3;
/** Vertical start of each photo pair, in viewport heights; all begin below the fold. */
const PAIR_TOPS_VH = [126, 184, 242];
const COLUMNS = ["6%", "52%"];
const FIRST_TOP_VH = PAIR_TOPS_VH[0];
const DEFAULT_TRAVEL_VH = 230;

/** The text band runs this much faster while the page is being scrolled. */
const MARQUEE_BOOST = 50 / 22;
const MARQUEE_IDLE_MS = 150;

type HeroProps = { phrases: string[]; photos: Photo[] };

/** Pinned opening screen: Rollie floats in the middle while job photos rise past him. */
export default function Hero({ phrases, photos }: HeroProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const motion = useRef({ progress: 0, x: 0, y: 0, targetX: 0, targetY: 0, travelVh: DEFAULT_TRAVEL_VH });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const state = motion.current;

    // The stylesheet sets a shorter travel on smaller screens.
    const readTravel = () => {
      state.travelVh = parseFloat(getComputedStyle(stage).getPropertyValue("--travel-vh")) || DEFAULT_TRAVEL_VH;
    };
    const onPointerMove = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      state.targetX = (event.clientX - box.left) / box.width - 0.5;
      state.targetY = (event.clientY - box.top) / box.height - 0.5;
    };
    const onPointerLeave = () => {
      state.targetX = 0;
      state.targetY = 0;
    };
    let idleTimer: ReturnType<typeof setTimeout> | undefined;
    const setMarqueeRate = (rate: number) => marqueeRef.current?.getAnimations().forEach((animation) => animation.updatePlaybackRate(rate));
    const onScroll = () => {
      if (idleTimer === undefined) setMarqueeRate(MARQUEE_BOOST);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        idleTimer = undefined;
        setMarqueeRate(1);
      }, MARQUEE_IDLE_MS);
    };

    readTravel();
    window.addEventListener("resize", readTravel, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
    return () => {
      clearTimeout(idleTimer);
      window.removeEventListener("resize", readTravel);
      window.removeEventListener("scroll", onScroll);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  useFrameWhileVisible(wrapRef, () => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const tilt = tiltRef.current;
    if (!wrap || !track || !tilt) return;
    const state = motion.current;
    const viewHeight = window.innerHeight;
    const scrollLength = Math.max(1, wrap.offsetHeight - viewHeight);

    state.progress = lerp(state.progress, clamp(window.scrollY / scrollLength, 0, 1), 0.2);
    track.style.transform = `translate3d(0, ${-state.progress * state.travelVh}vh, 0)`;

    // Photos come up at half strength and are solid by the middle of the screen.
    for (const card of track.children as HTMLCollectionOf<HTMLElement>) {
      const cardY = card.offsetTop - (state.progress * state.travelVh * viewHeight) / 100;
      const distanceBelow = clamp((cardY - viewHeight * 0.45) / (viewHeight * 0.6), 0, 1);
      card.style.opacity = (1 - distanceBelow * 0.5).toFixed(3);
    }

    state.x = lerp(state.x, state.targetX, 0.06);
    state.y = lerp(state.y, state.targetY, 0.06);
    tilt.style.transform = `rotateX(${-state.y * 10}deg) rotateY(${state.x * 10}deg) translate3d(${state.x * 36}px, ${state.y * 24}px, 0)`;

    setScrolled(state.progress > 0.03);
  });

  const scrollToWork = () => {
    const wrap = wrapRef.current;
    if (wrap) window.scrollTo({ top: (wrap.offsetHeight - window.innerHeight) * 0.35, behavior: "smooth" });
  };

  const marqueeHalf = (
    <span>
      {Array.from({ length: PHRASE_REPEATS }).flatMap((_, repeat) =>
        phrases.map((phrase) => (
          <span key={`${repeat}-${phrase}`}>
            {phrase}
            <i className="marquee__star">✦</i>
          </span>
        )),
      )}
    </span>
  );

  return (
    <div className="hero-wrap" ref={wrapRef}>
      <section ref={stageRef} className={`hero ${scrolled ? "is-scrolled" : ""}`.trim()} aria-label="Introduction">
        <div className="hero__intro">
          <h1>
            {BUSINESS.category}.
            <br />
            <span className="muted">Akron, Canton, Cleveland &amp; Youngstown, Ohio.</span>
          </h1>
        </div>

        <div className="hero__bottom">
          <p className="hero__support">
            <BusinessName /> treats every customer like family and friends, with fair, upfront and honest pricing.
          </p>
          <div className="hero__cta">
            <a href={BUSINESS.phone.href} className="hero__btn hero__btn--primary">
              Call {BUSINESS.phone.display}
              <ArrowUpRight />
            </a>
            <button type="button" className="hero__btn hero__btn--ghost" onClick={scrollToWork}>
              See Our Work
            </button>
          </div>
        </div>

        <div className="hero__marquee" aria-hidden="true">
          <div className="marquee__inner" ref={marqueeRef}>
            {marqueeHalf}
            {marqueeHalf}
          </div>
        </div>

        <div className="hero__cards">
          <div className="cards__parallax" ref={tiltRef}>
            <div className="cards__scroll" ref={trackRef}>
              {photos.map((photo, i) => {
                const pair = Math.floor(i / 2);
                const style = {
                  "--i": i,
                  left: COLUMNS[i % 2],
                  top: `calc(${FIRST_TOP_VH}vh + ${PAIR_TOPS_VH[pair] - FIRST_TOP_VH}vh * var(--y-spread, 1))`,
                } as CSSProperties;
                return (
                  <div key={photo.alt} className="card" style={style}>
                    <div className="card__media">
                      <Image className="card__fill" src={photo.image} alt={photo.alt} sizes="(max-width: 768px) 90vw, 520px" placeholder="blur" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="hero__object">
          <div className="hero__object-inner">
            <Rollie alt={`${BUSINESS.mascot} the penguin, the ${BUSINESS.shortName} mascot, giving a thumbs up`} sizes="(max-width: 768px) 300px, 460px" eager />
          </div>
        </div>

        <button type="button" className="hero__top-btn" aria-label="Back to top" tabIndex={scrolled ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </section>
    </div>
  );
}
