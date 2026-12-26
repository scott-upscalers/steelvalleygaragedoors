import type { Metadata } from "next";
import BusinessName from "@/components/BusinessName";
import JsonLd from "@/components/JsonLd";
import Rollie from "@/components/Rollie";
import ContactCards from "@/components/inner/ContactCards";
import { Breadcrumbs } from "@/components/inner/PageHero";
import QuoteForm from "@/components/inner/QuoteForm";
import { BUSINESS } from "@/content/business";
import { ALL_SERVICES } from "@/content/services";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us for a Free Estimate",
  description:
    "Call 330-459-6522 or send the form for a free garage door estimate in Akron, Canton, Cleveland or Youngstown, Ohio. Emergency service is available 24/7.",
  alternates: { canonical: "/contact" },
};

const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "Contact", href: "/contact" },
];

export default function ContactPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema(CRUMBS)} />
      <section className="contact-hero">
        <div className="contact-hero__glow" />
        <div className="contact-hero__inner">
          <Breadcrumbs crumbs={CRUMBS} className="contact-hero__breadcrumbs" />
          <h1 className="contact-hero__title">Let&apos;s fix that door.</h1>
          <p className="contact-hero__subtitle">
            Tell <BusinessName>{BUSINESS.shortName}</BusinessName> what is going on and get a free estimate. For an emergency, call{" "}
            <a href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a> at any hour.
          </p>
          <Rollie sizes="(max-width: 1023px) 0px, 260px" className="contact-hero__rollie" />
        </div>
      </section>
      <section className="contact-page" aria-label="Estimate request">
        <QuoteForm serviceNames={ALL_SERVICES.map((service) => service.title)}>
          <ContactCards />
        </QuoteForm>
      </section>
    </main>
  );
}
