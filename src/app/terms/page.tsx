import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/inner/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you use this website or request an estimate.",
  alternates: { canonical: "/terms" },
};

const SECTIONS: LegalSection[] = [
  { id: "acceptance", title: "Using this website", body: <p>By using this website you agree to these terms. If you do not agree with them, please do not use the site.</p> },
  {
    id: "estimates",
    title: "Estimates and work",
    body: (
      <>
        <p>Information on this website is general and is not a quote.</p>
        <ul>
          <li>Sending the form asks for an estimate. It does not book or commit you to any work.</li>
          <li>Prices are given to you before work starts and depend on the door, the parts and the site.</li>
          <li>Any agreement for work is made directly between you and us.</li>
        </ul>
      </>
    ),
  },
  {
    id: "safety",
    title: "Safety information",
    body: (
      <div className="legal-page__callout">
        <p>
          The tips on this site are general advice. Garage door springs and cables are under high tension and can cause serious injury. Do not try to repair
          them yourself.
        </p>
      </div>
    ),
  },
  {
    id: "content",
    title: "Photos and content",
    body: <p>The text, photos, logo and Rollie mascot on this website belong to us or are used with permission. Please ask before you reuse them.</p>,
  },
  {
    id: "links",
    title: "Links to other sites",
    body: <p>We link to other websites, such as Google Maps, for your convenience. We are not responsible for their content.</p>,
  },
  {
    id: "liability",
    title: "Liability",
    body: <p>This website is provided as is. As far as the law allows, we are not liable for losses that come from using it or from it being unavailable.</p>,
  },
  { id: "law", title: "Governing law", body: <p>These terms are governed by the laws of the State of Ohio.</p> },
  { id: "changes", title: "Changes", body: <p>If these terms change, the new version will be posted on this page with a new date.</p> },
];

export default function TermsPage() {
  return <LegalPage title="Terms of Service" updated="December 26, 2026" sections={SECTIONS} />;
}
