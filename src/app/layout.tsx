import type { Metadata, Viewport } from "next";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import type { MenuItem } from "@/components/layout/SiteMenu";
import { AREAS } from "@/content/areas";
import { BUSINESS } from "@/content/business";
import { ALL_SERVICES } from "@/content/services";
import { localBusinessSchema } from "@/lib/schema";

const DESCRIPTION =
  "Garage door repair, springs, openers and new doors in Akron, Canton, Cleveland and Youngstown, Ohio. 30 years of experience, upfront pricing, 24/7 emergency service.";

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: "Garage Door Repair & Installation in Akron, OH | Steel Valley",
    template: "%s | Steel Valley",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: BUSINESS.name,
    locale: "en_US",
    images: [{ url: "/images/brand/share.jpg", width: 1200, height: 630, alt: `${BUSINESS.mascot} the penguin beside the ${BUSINESS.shortName} logo and phone number` }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#e00000" };

const MENU: MenuItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: ALL_SERVICES.map((service) => ({ label: service.title, href: `/services/${service.slug}` })),
  },
  {
    label: "Service Areas",
    href: "/service-areas",
    children: AREAS.map((area) => ({ label: `${area.city}, Ohio`, href: `/service-areas/${area.slug}` })),
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Cached so the prerendered pages can include it; refreshed with each deploy. */
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const year = await currentYear();
  return (
    <html lang="en">
      <body>
        <JsonLd data={localBusinessSchema()} />
        <SmoothScroll />
        <Header menu={MENU} year={year} />
        {children}
        <Footer year={year} />
      </body>
    </html>
  );
}
