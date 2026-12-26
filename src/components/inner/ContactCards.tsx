import type { ReactNode } from "react";
import { BUSINESS, FULL_ADDRESS } from "@/content/business";
import { Clock, Mail, Phone, Pin } from "../icons";

type ContactCard = { title: string; value: string; icon: ReactNode; href?: string; hint?: string; external?: boolean };

const { phone, altPhone, email, hours, googleBusinessUrl } = BUSINESS;

const CARDS: ContactCard[] = [
  { title: "Call us", value: phone.display, icon: <Phone />, href: phone.href, hint: "Tap to call" },
  { title: "Second number", value: altPhone.display, icon: <Phone />, href: altPhone.href, hint: "Tap to call" },
  { title: "Email", value: email, icon: <Mail />, href: `mailto:${email}`, hint: "Write to us" },
  { title: "Address", value: FULL_ADDRESS, icon: <Pin />, href: googleBusinessUrl, hint: "Open in Google Maps", external: true },
  { title: "Hours", value: `${hours.emergency}. Regular visits ${hours.regular}. ${hours.sunday}.`, icon: <Clock /> },
];

export default function ContactCards() {
  return (
    <div className="contact-page__info-grid">
      {CARDS.map((card) => {
        const body = (
          <>
            <span className="contact-page__info-icon">{card.icon}</span>
            <span className="contact-page__info-content">
              <span className="contact-page__info-title">{card.title}</span>
              <span className="contact-page__info-val contact-page__info-val--link">
                {card.value}
                {card.hint && <span className="contact-page__copy-tooltip">{card.hint}</span>}
              </span>
            </span>
          </>
        );
        return card.href ? (
          <a key={card.title} href={card.href} className="contact-page__info-card" {...(card.external && { target: "_blank", rel: "noopener noreferrer" })}>
            {body}
          </a>
        ) : (
          <div key={card.title} className="contact-page__info-card">
            {body}
          </div>
        );
      })}
    </div>
  );
}
