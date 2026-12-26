"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before the block starts to rise. */
  delay?: number;
  /** Set on the last block of the page, which can never scroll clear of the screen's bottom edge. */
  atPageEnd?: boolean;
};

/** Fades and lifts its content into place each time it scrolls into view. */
export default function Reveal({ children, className = "", delay, atPageEnd = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.1,
      rootMargin: atPageEnd ? "0px" : "0px 0px -8% 0px",
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [atPageEnd]);

  return (
    <div
      ref={ref}
      className={`reveal-up ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={delay === undefined ? undefined : ({ "--reveal-delay": `${delay}s` } as CSSProperties)}
    >
      {children}
    </div>
  );
}
