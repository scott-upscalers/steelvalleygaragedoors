import type { Metadata } from "next";
import CtaBlock from "@/components/CtaBlock";
import JsonLd from "@/components/JsonLd";
import CardGrid from "@/components/inner/CardGrid";
import PageHero from "@/components/inner/PageHero";
import ServiceLinks from "@/components/inner/ServiceLinks";
import { serviceCard } from "@/components/inner/cards";
import { CORE_SERVICES, MORE_SERVICES, SERVICES_OFFERED } from "@/content/services";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Garage Door Services in Northeast Ohio",
  description:
    "All garage door services in one place: repair, springs, cables, rollers, panels, openers, maintenance, new doors and 24-hour help across Northeast Ohio.",
  alternates: { canonical: "/services" },
};

const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
];

export default function ServicesPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema(CRUMBS)} />
      <PageHero
        title="Our Services"
        subtitle="Everything a garage door can need, from a squeaky roller to a new custom door."
        crumbs={CRUMBS}
      />
      <CardGrid cards={CORE_SERVICES.map(serviceCard)} title="What we do" numbered />
      <ServiceLinks title="Services offered" links={SERVICES_OFFERED} />
      <CardGrid cards={MORE_SERVICES.map(serviceCard)} title="Parts, tracks and commercial" />
      <CtaBlock />
    </main>
  );
}
