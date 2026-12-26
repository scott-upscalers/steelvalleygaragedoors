import { useEffect, useEffectEvent, type RefObject } from "react";

/**
 * Calls `onFrame` on every animation frame, but only while the element is on
 * (or just outside) the screen, so finished sections cost nothing.
 */
export function useFrameWhileVisible(ref: RefObject<HTMLElement | null>, onFrame: () => void) {
  const tick = useEffectEvent(onFrame);

  useEffect(() => {
    if (!ref.current) return;
    let frame = 0;
    const loop = () => {
      tick();
      frame = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) frame = requestAnimationFrame(loop);
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}
