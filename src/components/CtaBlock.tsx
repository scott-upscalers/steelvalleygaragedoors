"use client";

import { useEffect, useRef } from "react";
import { BUSINESS } from "@/content/business";
import { useFrameWhileVisible } from "@/hooks/useFrameWhileVisible";
import { clamp, lerp } from "@/lib/math";
import Rollie from "./Rollie";
import { ArrowUpRight } from "./icons";

/** The button starts to follow the pointer from this far outside its edges. */
const MAGNET_REACH_PX = 90;
const MAGNET_PULL = 0.4;
const MAGNET_MAX_PX = 26;

/** Closing call to action: a dark panel that tightens as it scrolls in, with a magnetic call button. */
export default function CtaBlock({ title = "Let's get your door moving." }: { title?: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const pull = useRef({ x: 0, y: 0, scale: 1, targetX: 0, targetY: 0, targetScale: 1 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onPointerMove = (event: PointerEvent) => {
      const button = buttonRef.current;
      if (!button) return;
      const box = button.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const near = Math.abs(dx) < box.width / 2 + MAGNET_REACH_PX && Math.abs(dy) < box.height / 2 + MAGNET_REACH_PX;
      const state = pull.current;
      state.targetX = near ? clamp(dx * MAGNET_PULL, -MAGNET_MAX_PX, MAGNET_MAX_PX) : 0;
      state.targetY = near ? clamp(dy * MAGNET_PULL, -MAGNET_MAX_PX, MAGNET_MAX_PX) : 0;
      state.targetScale = near ? 1.05 : 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrameWhileVisible(sectionRef, () => {
    const section = sectionRef.current;
    const button = buttonRef.current;
    const label = labelRef.current;
    if (!section || !button || !label) return;

    const progress = clamp((window.innerHeight - section.getBoundingClientRect().top) / (window.innerHeight * 0.8), 0, 1);
    section.style.setProperty("--cta-progress", progress.toFixed(4));

    const state = pull.current;
    state.x = lerp(state.x, state.targetX, 0.18);
    state.y = lerp(state.y, state.targetY, 0.18);
    state.scale = lerp(state.scale, state.targetScale, 0.18);
    button.style.transform = `translate(${state.x}px, ${state.y}px) scale(${state.scale})`;
    label.style.transform = `translate(${state.x * 0.22}px, ${state.y * 0.22}px)`;
  });

  return (
    <section ref={sectionRef} className="cta" aria-label="Call us">
      <div className="cta__inner">
        <div className="cta__content">
          <h2 className="cta__title">{title}</h2>
          <a ref={buttonRef} href={BUSINESS.phone.href} className="cta__btn">
            <span ref={labelRef} className="cta__btn-label">
              Call {BUSINESS.phone.display}
              <ArrowUpRight />
            </span>
          </a>
        </div>
        <div className="cta__art" aria-hidden="true">
          <div className="cta__art-spring" />
          <div className="cta__art-object">
            <Rollie sizes="(max-width: 760px) 200px, 420px" />
          </div>
        </div>
      </div>
    </section>
  );
}
