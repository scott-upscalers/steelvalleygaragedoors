import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CtaBlock from "@/components/CtaBlock";
import JsonLd from "@/components/JsonLd";
import CardGrid from "@/components/inner/CardGrid";
import DetailRows from "@/components/inner/DetailRows";
import FaqList from "@/components/inner/FaqList";
import PageHero from "@/components/inner/PageHero";
import RollieTip from "@/components/inner/RollieTip";
import ServiceLinks from "@/components/inner/ServiceLinks";
import { areaCard, serviceCard } from "@/components/inner/cards";
import { AREAS, findArea } from "@/content/areas";
import { PHOTOS } from "@/content/photos";
import { ALL_SERVICES, servicesBySlug } from "@/content/services";
import { areaSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

export function generateStaticParams() {
  return AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[slug]">): Promise<Metadata> {
  const area = findArea((await params).slug);
  if (!area) return {};
  return {
    title: `Garage Door Repair in ${area.city}, Ohio`,
    description: area.metaDescription,
    alternates: { canonical: `/service-areas/${area.slug}` },
    openGraph: { images: [PHOTOS[area.photo].image.src] },
  };
}

export default async function AreaPage({ params }: PageProps<"/service-areas/[slug]">) {
  const area = findArea((await params).slug);
  if (!area) notFound();

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Service Areas", href: "/service-areas" },
    { label: area.city, href: `/service-areas/${area.slug}` },
  ];

  return (
    <main>
      <JsonLd data={areaSchema(area)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(area.faqs)} />
      <PageHero title={`Garage Doors in ${area.city}, Ohio`} subtitle={area.subtitle} crumbs={crumbs} />
      <DetailRows sections={area.sections} />
      <RollieTip tip={area.tip} />
      <CardGrid cards={servicesBySlug(area.services).map(serviceCard)} title={`Often needed in ${area.city}`} />
      <ServiceLinks
        title={`Every service we offer in ${area.city}`}
        links={ALL_SERVICES.map((service) => ({ label: service.title, slug: service.slug }))}
      />
      <div className="about-page">
        <FaqList faqs={area.faqs} />
      </div>
      <CardGrid cards={AREAS.filter((other) => other.slug !== area.slug).map(areaCard)} title="Nearby cities we serve" />
      <CtaBlock title={`Need us in ${area.city}?`} />
    </main>
  );
}
