import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/inner/LegalPage";
import { BUSINESS } from "@/content/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What information this website collects, how it is used, and how to have it removed.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS: LegalSection[] = [
  {
    id: "collect",
    title: "What we collect",
    body: (
      <>
        <p>We only collect what you choose to send us through the estimate form, by phone, by text or by email:</p>
        <ul>
          <li>Your name, phone number and email address</li>
          <li>Your city or ZIP code</li>
          <li>The service you need and any details you write about your door</li>
        </ul>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use it",
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>Reply to your request and prepare an estimate</li>
          <li>Schedule and carry out the work</li>
          <li>Follow up about a job we have done for you</li>
        </ul>
        <div className="legal-page__callout">
          <p>We do not sell your information, and we do not pass your phone number to anyone for marketing.</p>
        </div>
      </>
    ),
  },
  {
    id: "messages",
    title: "Calls, texts and emails",
    body: (
      <p>
        By sending the form you agree that we may contact you by phone, text or email about your request. Message and data rates may apply. You can ask us to
        stop at any time by replying STOP to a text or by calling {BUSINESS.phone.display}.
      </p>
    ),
  },
  {
    id: "services",
    title: "Other companies involved",
    body: (
      <p>
        The form is delivered to our inbox by FormSubmit, a form-to-email service. Links to Google Maps and other websites open pages run by those
        companies, which have their own privacy policies.
      </p>
    ),
  },
  {
    id: "choices",
    title: "Your choices",
    body: <p>You can ask us what information we hold about you, have it corrected or have it deleted. Contact us with the details below.</p>,
  },
  {
    id: "changes",
    title: "Changes",
    body: <p>If this policy changes, the new version will be posted on this page with a new date.</p>,
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="December 26, 2026" sections={SECTIONS} />;
}
