import Image from "next/image";
import logo from "../../public/images/brand/logo.webp";

type LogoProps = {
  /** Leave empty inside a link or beside text that already names the business. */
  alt?: string;
  sizes: string;
  className?: string;
  eager?: boolean;
};

/** The client's steel name plate, cut out of the artwork they supplied. */
export default function Logo({ alt = "", sizes, className, eager = false }: LogoProps) {
  return <Image src={logo} alt={alt} sizes={sizes} className={className} loading={eager ? "eager" : "lazy"} />;
}
