import Link from "next/link";
import type { CSSProperties } from "react";
import { AREAS } from "@/content/areas";
import { AGENCY, BUSINESS, FULL_ADDRESS } from "@/content/business";
import { servicesBySlug } from "@/content/services";
import BusinessName from "../BusinessName";
import Reveal from "../Reveal";
import { ArrowRight, ArrowUpRight, Plus } from "../icons";
import FooterWordmark from "./FooterWordmark";

const NAV = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Service areas", href: "/service-areas" },
  { label: "Contact", href: "/contact" },
];

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

const POPULAR_SERVICES = servicesBySlug([
  "garage-door-repair-service",
  "garage-door-spring-repair",
  "garage-door-installation",
  "garage-door-opener-repair",
]);

const textDelay = (seconds: number) => ({ "--text-delay": `${seconds}s` }) as CSSProperties;

export default function Footer({ year }: { year: number }) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <FooterWordmark />

        <div className="footer__grid">
          <Reveal delay={0} className="footer__cell">
            <nav className="footer__card footer__nav" aria-label="Footer">
              <div className="footer__nav-links">
                {NAV.map((link, i) => (
                  <Link key={link.href} href={link.href} className="footer__nav-link" style={textDelay(0.08 + i * 0.06)}>
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="footer__nav-legal-wrap">
                {LEGAL.map((link, i) => (
                  <Link key={link.href} href={link.href} className="footer__nav-legal" style={textDelay(0.46 + i * 0.06)}>
                    {link.label}
                    <ArrowRight />
                  </Link>
                ))}
              </div>
            </nav>
          </Reveal>

          <Reveal delay={0.25} className="footer__cell footer__mid">
            <a href={`mailto:${BUSINESS.email}`} className="footer__card footer__contact" style={textDelay(0.08)}>
              <Plus className="footer__plus" />
              {BUSINESS.email}
            </a>
            <a href={BUSINESS.phone.href} className="footer__card footer__contact" style={textDelay(0.16)}>
              <Plus className="footer__plus" />
              {BUSINESS.phone.display}
            </a>
            <div className="footer__card footer__contact footer__address-card" style={textDelay(0.24)}>
              <Plus className="footer__plus" />
              <dl className="footer__facts">
                <div>
                  <dt>Address</dt>
                  <dd>{FULL_ADDRESS}</dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>
                    {BUSINESS.hours.emergency}. Regular visits {BUSINESS.hours.regular}. {BUSINESS.hours.sunday}.
                  </dd>
                </div>
                <div>
                  <dt>Second number</dt>
                  <dd>
                    <a href={BUSINESS.altPhone.href}>{BUSINESS.altPhone.display}</a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.5} className="footer__cell">
            <div className="footer__card footer__eco">
              <h2 style={textDelay(0.08)}>Where we work</h2>
              <ul>
                {AREAS.map((area, i) => (
                  <li key={area.slug} style={textDelay(0.14 + i * 0.06)}>
                    <Link href={`/service-areas/${area.slug}`}>{area.city}, Ohio</Link>
                  </li>
                ))}
              </ul>
              <h2 className="footer__eco-sub" style={textDelay(0.4)}>
                Often needed
              </h2>
              <ul>
                {POPULAR_SERVICES.map((service, i) => (
                  <li key={service.slug} style={textDelay(0.46 + i * 0.06)}>
                    <Link href={`/services/${service.slug}`}>{service.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} atPageEnd>
          <div className="footer__utility">
            <p className="footer__credit">
              © {year} <BusinessName />. All rights reserved.
            </p>
            <a href={AGENCY.url} target="_blank" rel="noopener" className="footer__built">
              <span>
                Built by <strong>{AGENCY.name}</strong>
              </span>
              <ArrowUpRight />
            </a>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
