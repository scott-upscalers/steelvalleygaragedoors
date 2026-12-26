import Image from "next/image";
import rollie from "../../public/images/brand/rollie.webp";
import rollieHead from "../../public/images/brand/rollie-head.webp";

type RollieProps = {
  view?: "full" | "head";
  /** Leave empty where Rollie is decoration and the text beside him says it all. */
  alt?: string;
  sizes: string;
  className?: string;
  eager?: boolean;
};

/** Rollie the penguin, the Steel Valley mascot. */
export default function Rollie({ view = "full", alt = "", sizes, className, eager = false }: RollieProps) {
  return (
    <Image
      src={view === "head" ? rollieHead : rollie}
      alt={alt}
      sizes={sizes}
      className={className}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
