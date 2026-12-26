import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CtaBlock from "@/components/CtaBlock";
import JsonLd from "@/components/JsonLd";
import Blueprint from "@/components/inner/Blueprint";
import CardGrid from "@/components/inner/CardGrid";
import DetailRows from "@/components/inner/DetailRows";
import FaqList from "@/components/inner/FaqList";
import OpenerBrands from "@/components/inner/OpenerBrands";
import PageHero from "@/components/inner/PageHero";
import RollieTip from "@/components/inner/RollieTip";
import { serviceCard } from "@/components/inner/cards";
import { PHOTOS } from "@/content/photos";
import { PROCESSES } from "@/content/processes";
import { ALL_SERVICES, findService, servicesBySlug } from "@/content/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

export function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) return {};
  return {
    title: `${service.title} in Akron, OH`,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { images: [PHOTOS[service.photo].image.src] },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title, href: `/services/${service.slug}` },
  ];

  return (
    <main>
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(service.faqs)} />
      <PageHero title={service.title} subtitle={service.subtitle} crumbs={crumbs} />
      <DetailRows sections={service.sections} />
      {service.showOpenerBrands && <OpenerBrands />}
      <RollieTip tip={service.tip} />
      <div className="about-page">
        <Blueprint key={service.slug} eyebrow="How it works" title="From call to done" steps={PROCESSES[service.process]} />
        <FaqList faqs={service.faqs} />
      </div>
      <CardGrid cards={servicesBySlug(service.related).map(serviceCard)} title="Related services" />
      <CtaBlock />
    </main>
  );
}
