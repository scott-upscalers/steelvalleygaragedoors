"use client";

import { useEffect, useRef } from "react";
import { BUSINESS } from "@/content/business";
import { useFrameWhileVisible } from "@/hooks/useFrameWhileVisible";
import { clamp } from "@/lib/math";
import BusinessName from "../BusinessName";

/** Font size used only to measure how wide the word is naturally. */
const MEASURE_PX = 1000;

/** Giant business name, sized to fill the footer's width and faded in on scroll. */
export default function FooterWordmark() {
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;
    const fit = () => {
      text.style.fontSize = `${MEASURE_PX}px`;
      const naturalWidth = text.offsetWidth;
      if (naturalWidth) text.style.fontSize = `${(box.clientWidth / naturalWidth) * MEASURE_PX}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useFrameWhileVisible(boxRef, () => {
    const box = boxRef.current;
    if (!box) return;
    const shown = clamp((window.innerHeight - box.getBoundingClientRect().top) / (window.innerHeight * 0.45), 0, 1);
    box.style.opacity = shown.toFixed(3);
    box.style.transform = `translate3d(0, ${16 * (1 - shown)}px, 0)`;
  });

  return (
    <div className="footer__wordmark" ref={boxRef}>
      <BusinessName>
        <span ref={textRef}>{BUSINESS.shortName}</span>
      </BusinessName>
    </div>
  );
}
