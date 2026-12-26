import type { Metadata } from "next";
import CtaBlock from "@/components/CtaBlock";
import JsonLd from "@/components/JsonLd";
import CardGrid from "@/components/inner/CardGrid";
import PageHero from "@/components/inner/PageHero";
import RollieTip from "@/components/inner/RollieTip";
import { areaCard } from "@/components/inner/cards";
import { AREAS } from "@/content/areas";
import { BUSINESS } from "@/content/business";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Garage Door Service Areas in Northeast Ohio",
  description:
    "Garage door repair and installation within 60 miles of Akron, Ohio, including Canton, Cleveland and Youngstown. Call 330-459-6522 to check your address.",
  alternates: { canonical: "/service-areas" },
};

const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Service Areas", href: "/service-areas" },
];

export default function ServiceAreasPage() {
  const { miles, center } = BUSINESS.serviceRadius;
  return (
    <main>
      <JsonLd data={breadcrumbSchema(CRUMBS)} />
      <PageHero title="Service Areas" subtitle={`We work within ${miles} miles of ${center}. Pick your city to see how we can help.`} crumbs={CRUMBS} />
      <CardGrid cards={AREAS.map(areaCard)} />
      <RollieTip tip={`Not sure if you're inside our ${miles} miles? Call ${BUSINESS.phone.display} with your ZIP code and we'll tell you.`} />
      <CtaBlock />
    </main>
  );
}
