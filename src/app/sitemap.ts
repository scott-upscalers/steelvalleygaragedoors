import type { MetadataRoute } from "next";
import { AREAS } from "@/content/areas";
import { BUSINESS } from "@/content/business";
import { ALL_SERVICES } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...ALL_SERVICES.map((service) => `/services/${service.slug}`),
    "/service-areas",
    ...AREAS.map((area) => `/service-areas/${area.slug}`),
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return paths.map((path) => ({ url: new URL(path, BUSINESS.siteUrl).toString() }));
}
