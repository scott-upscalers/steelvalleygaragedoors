"use client";

import { useEffect, useRef } from "react";

const DURATION_MS = 2000;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Counts every number inside `value` up from zero when it scrolls into view ("24/7", "60 mi"). */
export default function CounterNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const show = (progress: number) => {
      element.textContent = value.replace(/\d+/g, (digits) => String(Math.round(Number(digits) * progress)));
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const elapsed = Math.min((now - start) / DURATION_MS, 1);
          show(easeOutExpo(elapsed));
          if (elapsed < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    show(0);
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className="counter-number">
      {value}
    </span>
  );
}
