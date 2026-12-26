import type { Metadata } from "next";
import Image from "next/image";
import pinkLogo from "../../../public/images/brand/logo-pink-ribbon.webp";
import CtaBlock from "@/components/CtaBlock";
import CounterNumber from "@/components/CounterNumber";
import JsonLd from "@/components/JsonLd";
import BusinessName from "@/components/BusinessName";
import Reveal from "@/components/Reveal";
import AboutHero from "@/components/inner/AboutHero";
import Blueprint from "@/components/inner/Blueprint";
import RollieTip from "@/components/inner/RollieTip";
import { BUSINESS } from "@/content/business";
import { PHOTOS } from "@/content/photos";
import { PROCESSES } from "@/content/processes";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Us: 30 Years of Garage Door Experience",
  description:
    "Meet Steel Valley Garage Door Service LLC and Rollie the penguin. 30 years of experience, fair and upfront pricing, based in Youngstown and serving Northeast Ohio.",
  alternates: { canonical: "/about" },
};

const CRUMBS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];

const METRICS = [
  { value: String(BUSINESS.yearsOfExperience), label: "Years of experience", text: "Repairing, replacing and installing garage doors." },
  { value: "24/7", label: "Emergency service", text: "Day or night, every day of the week." },
  { value: `${BUSINESS.serviceRadius.miles} mi`, label: "Service radius", text: `Around ${BUSINESS.serviceRadius.center}, for homes and businesses.` },
];

const VALUES = [
  { title: "Like family and friends", text: "We talk to you the way we would talk to a neighbor, and we look at the door the way we would look at a friend's." },
  { title: "Fair, upfront, honest", text: "You know the price before we pick up a tool. If a repair will do, we won't sell you a door." },
  { title: "Reliable work", text: "Every job ends with the door balanced, the safety reverse tested and you trying it yourself." },
];

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema(CRUMBS)} />
      <AboutHero crumbs={CRUMBS} />

      <div className="about-page">
        <Reveal>
          <section className="about-page__story">
            <div className="about-page__story-text">
              <span className="about-page__section-tag">Who we are</span>
              <h2>Garage doors, done properly</h2>
              <p>
                <BusinessName /> is based in Youngstown and works on garage doors across Northeast Ohio. We repair, replace and install them for homes and
                businesses in Akron, Canton, Cleveland, Youngstown and the towns between.
              </p>
              <p>
                What we believe is simple: fair, upfront and honest pricing, and reliable work. After {BUSINESS.yearsOfExperience} years of experience,
                most of what goes wrong with a garage door is familiar to us. We would rather explain it than just hand you a bill.
              </p>
            </div>
            <div className="about-page__story-visual">
              <Image src={PHOTOS.truck.image} alt={PHOTOS.truck.alt} fill sizes="(max-width: 768px) 92vw, 460px" placeholder="blur" />
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="about-page__metrics-row about-page__metrics-grid" aria-label="In numbers">
            {METRICS.map((metric) => (
              <div key={metric.label} className="about-page__metric-card">
                <div className="about-page__metric-card-glow" />
                <span className="about-page__metric-val">
                  <CounterNumber value={metric.value} />
                </span>
                <span className="about-page__metric-label">{metric.label}</span>
                <p className="about-page__metric-desc">{metric.text}</p>
              </div>
            ))}
          </section>
        </Reveal>

        <Blueprint eyebrow="How we work" title="Our Blueprint" steps={PROCESSES.repair} />

        <Reveal>
          <section>
            <h2 className="about-page__values-title">What You Can Count On</h2>
            <div className="about-page__values-grid">
              {VALUES.map((value, i) => (
                <div key={value.title} className="about-page__value-card">
                  <span className="about-page__value-num">0{i + 1}</span>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      </div>

      <section className="pink-logo" aria-labelledby="pink-logo-title">
        <Reveal>
          <div className="pink-logo__card">
            <Image src={pinkLogo} alt="Steel Valley Garage Door Services logo in pink with a pink ribbon" sizes="(max-width: 768px) 80vw, 380px" />
            <div>
              <h2 id="pink-logo-title">Our logo in pink</h2>
              <p>This version wears the pink ribbon, the symbol of breast cancer awareness.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <RollieTip tip="I'm Rollie, and I look after the garage doors around here. Look for my tips on every service page." />
      <CtaBlock />
    </main>
  );
}
