import type { ReactNode } from "react";
import { BUSINESS, FULL_ADDRESS } from "@/content/business";
import BusinessName from "../BusinessName";

export type LegalSection = { id: string; title: string; body: ReactNode };

type LegalPageProps = { title: string; updated: string; sections: LegalSection[] };

/** Long-form page with a sticky table of contents. Adds the contact section to every page. */
export default function LegalPage({ title, updated, sections }: LegalPageProps) {
  const contact: LegalSection = {
    id: "contact",
    title: "Contact",
    body: (
      <>
        <p>Questions about this page? Reach us here:</p>
        <address className="legal-page__address">
          <strong>
            <BusinessName />
          </strong>
          <br />
          {FULL_ADDRESS}
          <br />
          Email: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          <br />
          Phone: <a href={BUSINESS.phone.href}>{BUSINESS.phone.display}</a>
        </address>
      </>
    ),
  };
  const all = [...sections, contact];

  return (
    <main className="legal-page">
      <div className="legal-page__container">
        <header className="legal-header">
          <span className="legal-header__kicker">Legal</span>
          <h1 className="legal-page__title">{title}</h1>
          <p className="legal-page__date">Last updated: {updated}</p>
        </header>
        <div className="legal-layout">
          <aside className="legal-sidebar">
            <p className="legal-sidebar__title">On this page</p>
            <nav className="legal-sidebar__nav" aria-label="On this page">
              {all.map((section, i) => (
                <a key={section.id} href={`#${section.id}`} className="legal-sidebar__link">
                  {i + 1}. {section.title}
                </a>
              ))}
            </nav>
          </aside>
          <div className="legal-content">
            {all.map((section, i) => (
              <section key={section.id} id={section.id} className="legal-card">
                <h2>
                  <span className="legal-card__num">{i + 1}.</span>
                  {section.title}
                </h2>
                {section.body}
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
