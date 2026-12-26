import type { ReactNode } from "react";
import { BUSINESS } from "@/content/business";

/** The business name, linked to its Google Business Profile wherever it appears as text. */
export default function BusinessName({ children = BUSINESS.name, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <a
      href={BUSINESS.googleBusinessUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`business-name ${className}`.trim()}
    >
      {children}
    </a>
  );
}
