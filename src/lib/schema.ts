/** Builders for the JSON-LD structured data, all fed from src/content. */
import { BUSINESS } from "@/content/business";
import { AREAS, type Area } from "@/content/areas";
import { ALL_SERVICES, type Service } from "@/content/services";
import type { Faq } from "@/content/types";

export type Crumb = { label: string; href: string };

const absolute = (path: string) => new URL(path, BUSINESS.siteUrl).toString();
const BUSINESS_ID = absolute("/#business");
const METERS_PER_MILE = 1609.344;

const city = (area: Area) => ({ "@type": "City", name: `${area.city}, Ohio` });

const hoursFor = (dayOfWeek: string[]) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek,
  opens: "00:00",
  closes: "23:59",
});

const EVERY_DAY = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** Sitewide local business entity; the other schemas point to it by @id. */
export function localBusinessSchema() {
  const { serviceRadius } = BUSINESS;
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    legalName: BUSINESS.name,
    description: BUSINESS.promise,
    url: absolute("/"),
    telephone: BUSINESS.phone.e164,
    email: BUSINESS.email,
    image: absolute("/images/brand/share.jpg"),
    logo: absolute("/images/brand/logo.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: "US",
    },
    contactPoint: [BUSINESS.phone, BUSINESS.altPhone].map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.e164,
      contactType: "customer service",
      areaServed: "US-OH",
      hoursAvailable: hoursFor(EVERY_DAY),
    })),
    hasMap: BUSINESS.googleBusinessUrl,
    sameAs: [BUSINESS.googleBusinessUrl],
    areaServed: [
      ...AREAS.map(city),
      {
        "@type": "GeoCircle",
        geoMidpoint: { "@type": "GeoCoordinates", latitude: serviceRadius.latitude, longitude: serviceRadius.longitude },
        geoRadius: Math.round(serviceRadius.miles * METERS_PER_MILE),
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Garage door services",
      itemListElement: ALL_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.title, url: absolute(`/services/${service.slug}`) },
      })),
    },
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: absolute(`/services/${service.slug}`),
    provider: { "@id": BUSINESS_ID },
    areaServed: AREAS.map(city),
  };
}

export function areaSchema(area: Area) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Garage door service in ${area.city}, Ohio`,
    serviceType: "Garage door repair and installation",
    description: area.metaDescription,
    url: absolute(`/service-areas/${area.slug}`),
    provider: { "@id": BUSINESS_ID },
    areaServed: city(area),
  };
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: absolute(crumb.href),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
